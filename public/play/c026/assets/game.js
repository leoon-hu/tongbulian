(() => {
  const Oe = {},
    [N, o, R] = [
      [
        "自然风光",
        "情感表达",
        "身体部位",
        "交通工具",
        "美味食物",
        "可爱动物",
        "校园生活",
        "天气现象",
        "家庭称呼",
        "职业梦想",
        "运动健身",
        "音乐艺术",
      ],
      [
        ["高山", ["gāo", "shān"], "公路绕过了两座~。", "9ca67879bd"],
        ["河流", ["hé", "liú"], "这条~穿过了我的家乡。", "e6bad9f887"],
        ["太阳", ["tài", "yáng"], "清晨，~从东方升起来。", "f866db8e63"],
        ["小草", ["xiǎo", "cǎo"], "春雨过后，~钻出了地面。", "a3ace596c7"],
        ["花朵", ["huā", "duǒ"], "蜜蜂在~间飞来飞去。", "5f036a9959"],
        ["树林", ["shù", "lín"], "松鼠在~里找松果。", "00aa519676"],
        ["蓝天", ["lán", "tiān"], "风筝在~上摇摇摆摆。", "2b9f7644a2"],
        ["白云", ["bái", "yún"], "一朵~像只小绵羊。", "afe358931b"],
        ["湖泊", ["hú", "pō"], "群山之间藏着一个美丽的~。", "03e59d91f4"],
        ["瀑布", ["pù", "bù"], "~从山崖上飞流直下。", "714b33b561"],
        ["森林", ["sēn", "lín"], "这片~里住着许多小动物。", "b9b44443f3"],
        ["岩石", ["yán", "shí"], "海浪轻轻拍打岸边的~。", "d4e1051585"],
        ["竹子", ["zhú", "zi"], "风一吹，~就沙沙作响。", "ae16a62c1a"],
        ["大海", ["dà", "hǎi"], "小河一路唱着歌，奔向~。", "b6eb99ea2f"],
        ["田野", ["tián", "yě"], "秋天的~像一片金色的海洋。", "b61b9e40b5"],
        ["彩虹", ["cǎi", "hóng"], "雨停了，天边挂着一道~。", "ac1d2ea5e3"],
        ["沙滩", ["shā", "tān"], "我们在~上捡到一枚贝壳。", "a2cf5acf7b"],
        ["山谷", ["shān", "gǔ"], "清脆的鸟鸣在~里回荡。", "f0a6d45ac3"],
        ["溪水", ["xī", "shuǐ"], "清凉的~从石头边流过。", "74f8088e5f"],
        ["松树", ["sōng", "shù"], "冬天，~依然穿着绿衣裳。", "320454ac4b"],
        ["草原", ["cǎo", "yuán"], "羊群在辽阔的~上吃草。", "ce81ddd5da"],
        ["夕阳", ["xī", "yáng"], "~把天边的云染红了。", "6af21ae2fb"],
        ["星星", ["xīng", "xing"], "夜空中有许多闪亮的~。", "297404c4fd"],
        ["月亮", ["yuè", "liang"], "十五的~又大又圆。", "120967f472"],
        ["开心", ["kāi", "xīn"], "收到朋友的来信，我很~。", "7db585f226"],
        ["难过", ["nán", "guò"], "小狗走丢了，弟弟很~。", "95ae5963a3"],
        ["生气", ["shēng", "qì"], "妹妹弄坏了画，我有点~。", "abbb2d3569"],
        ["害怕", ["hài", "pà"], "有妈妈陪着，我不再~打雷了。", "0381b92e18"],
        ["喜欢", ["xǐ", "huan"], "我最~在窗边读故事。", "8d5ad3a3ad"],
        ["快乐", ["kuài", "lè"], "我们度过了一个~的周末。", "86d29e5107"],
        ["感动", ["gǎn", "dòng"], "同学们的关心让我很~。", "a0566826d6"],
        ["想念", ["xiǎng", "niàn"], "在外地读书的姐姐很~家人。", "6bd2c4e737"],
        ["紧张", ["jǐn", "zhāng"], "第一次上台，我有点~。", "fab7cc1d6f"],
        ["兴奋", ["xīng", "fèn"], "想到明天要春游，大家都很~。", "215aa3f47f"],
        ["着急", ["zháo", "jí"], "找不到钥匙，爸爸十分~。", "58302bf802"],
        ["失望", ["shī", "wàng"], "没能看见流星，我有些~。", "9079919ae7"],
        ["好奇", ["hào", "qí"], "我对星空充满了~。", "00f851e3a8"],
        ["满意", ["mǎn", "yì"], "老师看了我的画，~地点点头。", "e43ca17542"],
        ["惊讶", ["jīng", "yà"], "看到会跳舞的机器人，我很~。", "ce48edaefa"],
        ["幸福", ["xìng", "fú"], "一家人围坐在一起，多么~！", "298b396fc2"],
        ["骄傲", ["jiāo", "ào"], "我为家乡的变化感到~。", "9c26701164"],
        ["害羞", ["hài", "xiū"], "小妹妹有些~，躲到了妈妈身后。", "2f29f3e0eb"],
        ["伤心", ["shāng", "xīn"], "心爱的玩具坏了，弟弟很~。", "9cc8abe5ea"],
        ["盼望", ["pàn", "wàng"], "我天天~着春天到来。", "64b0445840"],
        ["担忧", ["dān", "yōu"], "听说奶奶病了，我十分~。", "7d11f3db5c"],
        ["激动", ["jī", "dòng"], "接过奖杯，我的心情很~。", "3daa3e8769"],
        ["平静", ["píng", "jìng"], "几次深呼吸后，我的心情慢慢~下来。", "56b0699841"],
        ["勇敢", ["yǒng", "gǎn"], "妹妹第一次~地走上了舞台。", "e4ab323000"],
        ["眼睛", ["yǎn", "jing"], "读书时，要让~和书本保持合适的距离。", "1303f2301b"],
        ["耳朵", ["ěr", "duo"], "小兔子的~又长又软。", "9ea248dd97"],
        ["鼻子", ["bí", "zi"], "小象用长长的~卷起树枝。", "8015fa8946"],
        ["嘴巴", ["zuǐ", "ba"], "小鸟张开~等妈妈喂食。", "6cf880c6c9"],
        ["小手", ["xiǎo", "shǒu"], "妹妹举起两只~跟我打招呼。", "458552f045"],
        ["头发", ["tóu", "fa"], "爷爷的~已经花白了。", "bb527ef4b7"],
        ["肩膀", ["jiān", "bang"], "小鸟落在了稻草人的~上。", "dedca24855"],
        ["脚丫", ["jiǎo", "yā"], "妹妹光着~踩在沙滩上。", "de81bf7724"],
        ["手掌", ["shǒu", "zhǎng"], "一片花瓣落在我的~上。", "8d6e8928f7"],
        ["脸颊", ["liǎn", "jiá"], "春风轻轻吹过我的~。", "857cfef37f"],
        ["眉毛", ["méi", "mao"], "哥哥的~又黑又浓。", "009e6cd143"],
        ["牙齿", ["yá", "chǐ"], "每天早晚刷牙，能保护我们的~。", "7e7dad0373"],
        ["舌头", ["shé", "tou"], "小狗热得伸出了~。", "0f23143729"],
        ["胳膊", ["gē", "bo"], "我张开两只~，给妈妈一个拥抱。", "2bf014b9d5"],
        ["膝盖", ["xī", "gài"], "我坐在草地上，双手抱着~。", "c4ff74364c"],
        ["脚背", ["jiǎo", "bèi"], "一滴水落在我的~上。", "c3288aae0f"],
        ["指甲", ["zhǐ", "jia"], "我每周都会修剪~。", "dfab76517f"],
        ["脖子", ["bó", "zi"], "长颈鹿的~真长呀！", "6b604b109e"],
        ["心脏", ["xīn", "zàng"], "跑完步，我能感到~跳得很快。", "48c5b80869"],
        ["腰部", ["yāo", "bù"], "做操时，我们轻轻转动~。", "e310d23c83"],
        ["额头", ["é", "tóu"], "运动后，我的~上满是汗珠。", "a45690858a"],
        ["睫毛", ["jié", "máo"], "妹妹的~像两把小扇子。", "8fa4cfa027"],
        ["手腕", ["shǒu", "wàn"], "姐姐的~上戴着一块手表。", "7e8877f704"],
        ["脚踝", ["jiǎo", "huái"], "浅浅的河水刚好没过我的~。", "25226665f1"],
        ["汽车", ["qì", "chē"], "一辆蓝色的~停在路边。", "a74d2385c7"],
        ["火箭", ["huǒ", "jiàn"], "~带着卫星飞向太空。", "f70d5ebb02"],
        ["轮船", ["lún", "chuán"], "一艘~缓缓驶离码头。", "e0877f3a75"],
        ["飞机", ["fēi", "jī"], "~在蓝天上飞行。", "6260880ac0"],
        ["地铁", ["dì", "tiě"], "我们坐~去博物馆。", "d92e85a326"],
        ["巴士", ["bā", "shì"], "一辆双层~开过了大桥。", "f4e2e29cf8"],
        ["单车", ["dān", "chē"], "爸爸骑着~沿湖边前进。", "7a2ee781c2"],
        ["帆船", ["fān", "chuán"], "白色的~乘风向前。", "c654c377c6"],
        ["卡车", ["kǎ", "chē"], "大~运来了一车沙子。", "0c67b1555d"],
        ["游艇", ["yóu", "tǐng"], "一艘白色的~停在港湾里。", "5c3aebb6ce"],
        ["高铁", ["gāo", "tiě"], "我们坐~去外婆家。", "a89ae579bf"],
        ["客机", ["kè", "jī"], "一架~平稳地降落在机场。", "8baa9a2a76"],
        ["货船", ["huò", "chuán"], "这艘~装满了新鲜水果。", "a4039a77a5"],
        ["火车", ["huǒ", "chē"], "一列~穿过山洞。", "80d7e659a6"],
        ["竹筏", ["zhú", "fá"], "游客坐在~上欣赏山水。", "01080cc173"],
        ["电车", ["diàn", "chē"], "有轨~沿着街道缓缓驶来。", "5867f81931"],
        ["马车", ["mǎ", "chē"], "小马拉着~走过石桥。", "7b151fc47a"],
        ["渡轮", ["dù", "lún"], "我们搭乘~到河对岸。", "167b88bd76"],
        ["轿车", ["jiào", "chē"], "一辆红色的~驶出车库。", "2dc3459d28"],
        ["快艇", ["kuài", "tǐng"], "~飞驰而过，留下长长的白浪。", "4996338abd"],
        ["列车", ["liè", "chē"], "开往上海的~就要进站了。", "8100afd47e"],
        ["飞艇", ["fēi", "tǐng"], "巨大的~在空中缓缓移动。", "0504613d19"],
        ["雪橇", ["xuě", "qiāo"], "小朋友坐着~滑过雪地。", "116d596846"],
        ["缆车", ["lǎn", "chē"], "坐上~，我们从空中看到了群山。", "10ad5378b7"],
        ["面包", ["miàn", "bāo"], "刚出炉的~散发着麦香。", "a85246eed7"],
        ["米饭", ["mǐ", "fàn"], "妈妈盛了一碗热腾腾的~。", "4cd89fd659"],
        ["牛奶", ["niú", "nǎi"], "早饭时，我喝了一杯~。", "aaaa76ab4b"],
        ["苹果", ["píng", "guǒ"], "树上的红~成熟了。", "98bf71724e"],
        ["鸡蛋", ["jī", "dàn"], "母鸡今天下了一个~。", "25c0a6aa06"],
        ["西瓜", ["xī", "guā"], "切开的~露出红红的瓜瓤。", "7632cc843e"],
        ["饺子", ["jiǎo", "zi"], "过年了，我们围坐在一起包~。", "24006c7f1a"],
        ["蛋糕", ["dàn", "gāo"], "生日~上插着八根蜡烛。", "7a8533b0ad"],
        ["香蕉", ["xiāng", "jiāo"], "弯弯的~像月牙。", "93f486bca7"],
        ["葡萄", ["pú", "tao"], "一串串紫色的~挂在架子上。", "502d8b7eb6"],
        ["饼干", ["bǐng", "gān"], "我把两块小熊~放进盘子里。", "002c2a9c98"],
        ["面条", ["miàn", "tiáo"], "爸爸在厨房里煮~。", "262db59e17"],
        ["豆腐", ["dòu", "fu"], "这块~又白又嫩。", "801c5a2d9e"],
        ["土豆", ["tǔ", "dòu"], "我们从泥土里挖出几个大~。", "0f2b532fd9"],
        ["酸奶", ["suān", "nǎi"], "妹妹喜欢喝原味~。", "8986543931"],
        ["玉米", ["yù", "mǐ"], "地里的~长出了长长的胡须。", "92762fd452"],
        ["汤圆", ["tāng", "yuán"], "元宵节，我们一起吃~。", "cdd4659bbf"],
        ["馒头", ["mán", "tou"], "蒸笼里摆着白白胖胖的~。", "f2002f52b5"],
        ["草莓", ["cǎo", "méi"], "红红的~上有许多小点点。", "b0213953cc"],
        ["黄瓜", ["huáng", "guā"], "爷爷摘了一根脆嫩的~。", "981ed7e14c"],
        ["白菜", ["bái", "cài"], "菜园里的大~长得真好。", "1d0c33d70c"],
        ["鱼肉", ["yú", "ròu"], "清蒸的~十分鲜美。", "b35f20c64b"],
        ["桃子", ["táo", "zi"], "果园里的~熟了。", "5b246b3fe3"],
        ["果汁", ["guǒ", "zhī"], "爸爸用橙子榨了一杯~。", "56f383b2fd"],
        ["熊猫", ["xióng", "māo"], "大~最爱吃竹子。", "ce068162c2"],
        ["兔子", ["tù", "zi"], "草地上有一只白色的~。", "e09751ee40"],
        ["小狗", ["xiǎo", "gǒu"], "我家的~正追着皮球跑。", "eb1f11032e"],
        ["老虎", ["lǎo", "hǔ"], "~身上有黑色的条纹。", "68a132ab03"],
        ["大象", ["dà", "xiàng"], "~的耳朵像两把大扇子。", "bd8d18e033"],
        ["狮子", ["shī", "zi"], "草原上，一只~正在树下休息。", "803ea04f7a"],
        ["金鱼", ["jīn", "yú"], "两条小~在水草间游动。", "006a2617b1"],
        ["蝴蝶", ["hú", "dié"], "一只~停在花瓣上。", "7bbed25da2"],
        ["狐狸", ["hú", "li"], "小~有一条蓬松的大尾巴。", "51d92a8846"],
        ["鹦鹉", ["yīng", "wǔ"], "这只~会学人说话。", "3b37e7c042"],
        ["松鼠", ["sōng", "shǔ"], "~抱着松果跳上了树枝。", "f50e362b02"],
        ["蜗牛", ["wō", "niú"], "一只~背着壳慢慢爬。", "dc6fc6fcb8"],
        ["孔雀", ["kǒng", "què"], "美丽的~展开了尾羽。", "ca7a290d2e"],
        ["河马", ["hé", "mǎ"], "一头~从水里露出脑袋。", "7dc29c3296"],
        ["海豚", ["hǎi", "tún"], "两只~跃出了海面。", "0c2612f56e"],
        ["斑马", ["bān", "mǎ"], "~身上的条纹黑白相间。", "40afccfeef"],
        ["乌龟", ["wū", "guī"], "小~把脑袋缩进了壳里。", "c65164b4b3"],
        ["刺猬", ["cì", "wei"], "~身上长满了尖尖的刺。", "0e24128b1d"],
        ["袋鼠", ["dài", "shǔ"], "小~躲在妈妈的育儿袋里。", "abd8d7fc58"],
        ["海狮", ["hǎi", "shī"], "一只~趴在海边的石头上晒太阳。", "ef4ae9f389"],
        ["猴子", ["hóu", "zi"], "~在树枝间荡来荡去。", "d1b73ab118"],
        ["蜜蜂", ["mì", "fēng"], "勤劳的~在花丛里采蜜。", "828194e348"],
        ["青蛙", ["qīng", "wā"], "一只~蹲在荷叶上。", "1af93ab836"],
        ["蝌蚪", ["kē", "dǒu"], "小~甩着尾巴游来游去。", "355e995980"],
        ["老师", ["lǎo", "shī"], "~带我们读了一首古诗。", "009b2756c4"],
        ["同学", ["tóng", "xué"], "新来的~坐在我旁边。", "2b15dedc9b"],
        ["书包", ["shū", "bāo"], "我把文具盒放进~里。", "c71418a0b5"],
        ["铅笔", ["qiān", "bǐ"], "我用~画了一座小桥。", "7b6208115b"],
        ["课桌", ["kè", "zhuō"], "我的~上摆着一本书。", "be4bebdb6e"],
        ["橡皮", ["xiàng", "pí"], "~能擦掉铅笔写的字。", "1fc154a291"],
        ["黑板", ["hēi", "bǎn"], "~上写着今天的日期。", "4f814ce129"],
        ["操场", ["cāo", "chǎng"], "我们在~上做早操。", "28b499327c"],
        ["校园", ["xiào", "yuán"], "春天的~开满了鲜花。", "38a42ba697"],
        ["教室", ["jiào", "shì"], "阳光透过窗户照进~。", "f04b441f1c"],
        ["语文", ["yǔ", "wén"], "今天的~课上，我们学了一个故事。", "27851f7aa5"],
        ["数学", ["shù", "xué"], "这道~题有两种解法。", "43d73a6a47"],
        ["美术", ["měi", "shù"], "我在~课上学会了调颜色。", "86e8000180"],
        ["作业", ["zuò", "yè"], "放学后，我先完成了~。", "daa0efbd4c"],
        ["尺子", ["chǐ", "zi"], "我用~量了量铅笔的长度。", "257ecc62a8"],
        ["课本", ["kè", "běn"], "请把~翻到第十页。", "2e154bb799"],
        ["升旗", ["shēng", "qí"], "星期一，全校同学参加~仪式。", "54bc6b5462"],
        ["早读", ["zǎo", "dú"], "~时，教室里传来朗朗的读书声。", "15cf92e129"],
        ["听讲", ["tīng", "jiǎng"], "上课认真~，有问题就举手。", "ed9cd5344d"],
        ["下课", ["xià", "kè"], "~铃响了，同学们走出教室。", "a7add8af74"],
        ["值日", ["zhí", "rì"], "今天轮到我们小组~。", "ab83fe2685"],
        ["排队", ["pái", "duì"], "大家~走进图书馆。", "4aa227a511"],
        ["运动", ["yùn", "dòng"], "我每天都到操场上~。", "4428f64440"],
        ["考试", ["kǎo", "shì"], "~前，我把学过的知识复习了一遍。", "587435c996"],
        ["下雨", ["xià", "yǔ"], "外面正在~，记得带伞。", "e8985bcee6"],
        ["刮风", ["guā", "fēng"], "外面一~，小风车就转个不停。", "862ebe78d4"],
        ["晴天", ["qíng", "tiān"], "明天是个~，我们去郊游吧！", "06c748cbfa"],
        ["乌云", ["wū", "yún"], "大片~遮住了太阳。", "618a24a983"],
        ["闪电", ["shǎn", "diàn"], "一道~划过夜空。", "f15abf9b1c"],
        ["打雷", ["dǎ", "léi"], "远处开始~了。", "cf6abbc332"],
        ["雪花", ["xuě", "huā"], "一片~落在我的手心。", "2f2eaafc06"],
        ["大雾", ["dà", "wù"], "清晨的~遮住了远处的山。", "c534e92305"],
        ["气温", ["qì", "wēn"], "今天的~比昨天高。", "076502fddd"],
        ["微风", ["wēi", "fēng"], "一阵~吹过，湖面泛起波纹。", "8139ce8cdf"],
        ["阳光", ["yáng", "guāng"], "温暖的~洒满窗台。", "7ba4cf78fd"],
        ["露珠", ["lù", "zhū"], "草尖上挂着晶莹的~。", "8a8f619819"],
        ["冰雹", ["bīng", "báo"], "天空突然下起了~。", "ca3105d177"],
        ["彩霞", ["cǎi", "xiá"], "傍晚的~像一条彩带。", "f10cd7ab1d"],
        ["浓雾", ["nóng", "wù"], "太阳升起，~渐渐散了。", "0304f5e237"],
        ["小雨", ["xiǎo", "yǔ"], "窗外飘着蒙蒙~。", "413f9f98f8"],
        ["寒潮", ["hán", "cháo"], "~过后，气温下降了许多。", "ff11a875af"],
        ["暴雪", ["bào", "xuě"], "一场~把小镇变成了白色世界。", "f1d9f44625"],
        ["台风", ["tái", "fēng"], "~来临前，渔船回到了港口。", "7a8a1c2c6c"],
        ["雷雨", ["léi", "yǔ"], "夏天的午后下了一场~。", "c9495957b5"],
        ["气压", ["qì", "yā"], "气象员每天都要记录温度和~。", "7b750d3cc0"],
        ["霜冻", ["shuāng", "dòng"], "爷爷给菜苗盖上薄膜，防止~。", "59b73201bd"],
        ["阴天", ["yīn", "tiān"], "今天是~，看不到太阳。", "a3a7d78244"],
        ["闷热", ["mēn", "rè"], "一场雨赶走了午后的~。", "21d9f4162c"],
        ["爸爸", ["bà", "ba"], "~教我骑自行车。", "78d996bae9"],
        ["妈妈", ["mā", "ma"], "我和~一起做晚饭。", "be63b284d7"],
        ["哥哥", ["gē", "ge"], "~把足球传给了我。", "f26cb6a228"],
        ["姐姐", ["jiě", "jie"], "~给我编了一条小辫子。", "9deffb90a0"],
        ["弟弟", ["dì", "di"], "我教~搭积木。", "a3845672c3"],
        ["妹妹", ["mèi", "mei"], "~抱着她的小布熊。", "e579be14d8"],
        ["爷爷", ["yé", "ye"], "~坐在院子里下棋。", "527450ecba"],
        ["奶奶", ["nǎi", "nai"], "~给我织了一双手套。", "068f4f0ed6"],
        ["外公", ["wài", "gōng"], "~是妈妈的爸爸。", "ecab98dc7e"],
        ["姥姥", ["lǎo", "lao"], "我和~一起去买菜。", "22f107355d"],
        ["叔叔", ["shū", "shu"], "爸爸的弟弟是我的~。", "a995a305e8"],
        ["阿姨", ["ā", "yí"], "妈妈的妹妹是我的~。", "9c80120d6d"],
        ["姑姑", ["gū", "gu"], "爸爸的姐妹是我的~。", "21c90b967d"],
        ["舅舅", ["jiù", "jiu"], "妈妈的兄弟是我的~。", "edb498afc0"],
        ["伯伯", ["bó", "bo"], "爸爸的哥哥是我的~。", "6a24792e31"],
        ["婶婶", ["shěn", "shen"], "叔叔的妻子是我的~。", "07c4d2af7e"],
        ["父亲", ["fù", "qīn"], "爸爸是我的~。", "6e9bb95f19"],
        ["母亲", ["mǔ", "qīn"], "妈妈是我的~。", "eab1c175bb"],
        ["儿子", ["ér", "zi"], "小明是王叔叔的~。", "a282815e27"],
        ["女儿", ["nǚ", "ér"], "小红是李阿姨的~。", "619e04c911"],
        ["表哥", ["biǎo", "gē"], "舅舅家比我大的男孩是我的~。", "05211a8122"],
        ["堂姐", ["táng", "jiě"], "伯伯家比我大的女孩是我的~。", "b9fe60dc7c"],
        ["孙子", ["sūn", "zi"], "小刚是他爷爷的~。", "f307aaed0d"],
        ["侄女", ["zhí", "nǚ"], "哥哥的女儿是我的~。", "33758498d2"],
        ["医生", ["yī", "shēng"], "~耐心地询问我的身体情况。", "8302731cb9"],
        ["教师", ["jiào", "shī"], "长大后，我想成为一名~。", "7095330c66"],
        ["司机", ["sī", "jī"], "公交车~把车稳稳地停在站台边。", "d46ff929d3"],
        ["画家", ["huà", "jiā"], "~用彩笔画下美丽的春天。", "95de90edf2"],
        ["警察", ["jǐng", "chá"], "路口的交通~正在指挥车辆。", "b72434a097"],
        ["厨师", ["chú", "shī"], "~端出一道美味的菜。", "d2e33499f7"],
        ["农民", ["nóng", "mín"], "~正在田里插秧。", "246c08d0d6"],
        ["护士", ["hù", "shì"], "~轻声安慰生病的小朋友。", "9534536925"],
        ["演员", ["yǎn", "yuán"], "舞台上的~演得真好。", "62210e79b4"],
        ["记者", ["jì", "zhě"], "小~正在采访运动员。", "d8d8f34106"],
        ["歌手", ["gē", "shǒu"], "这位~唱了一首欢快的歌。", "cc172d9caf"],
        ["园丁", ["yuán", "dīng"], "~把花园照料得很好。", "a67271f441"],
        ["法官", ["fǎ", "guān"], "~在法庭上认真听取发言。", "5e2d7b6ca5"],
        ["工人", ["gōng", "rén"], "建筑~正在建造新楼。", "1a21e46e86"],
        ["作家", ["zuò", "jiā"], "这位~写了很多童话故事。", "5d727c67ab"],
        ["船长", ["chuán", "zhǎng"], "~带领船员驶向远方。", "736f507fd2"],
        ["教练", ["jiào", "liàn"], "游泳~教我怎样换气。", "ad65a34887"],
        ["店员", ["diàn", "yuán"], "书店的~帮我找到了那本书。", "1762f82408"],
        ["导游", ["dǎo", "yóu"], "~给大家介绍古城的历史。", "1873a682bf"],
        ["兽医", ["shòu", "yī"], "~给小狗检查身体。", "f598b55a49"],
        ["校长", ["xiào", "zhǎng"], "~在开学典礼上讲话。", "42bdeaea3d"],
        ["裁缝", ["cái", "feng"], "~为我量好尺寸，准备做新衣服。", "c9f22e1b6b"],
        ["木匠", ["mù", "jiang"], "~用木头做了一把小椅子。", "5ca754d164"],
        ["保安", ["bǎo", "ān"], "学校门口的~向我们微笑。", "5906330360"],
        ["足球", ["zú", "qiú"], "我们约好周末一起踢~。", "20971e8b58"],
        ["跑步", ["pǎo", "bù"], "我每天早上去公园~。", "7b58c8c911"],
        ["跳绳", ["tiào", "shéng"], "妹妹一分钟能~一百下。", "088fc7b5a8"],
        ["游泳", ["yóu", "yǒng"], "夏天，我喜欢在泳池里~。", "c699b11252"],
        ["篮球", ["lán", "qiú"], "他把~投进了篮筐。", "493c1076e6"],
        ["体操", ["tǐ", "cāo"], "运动员正在做一套漂亮的~动作。", "f548159641"],
        ["爬山", ["pá", "shān"], "我们周末一起去~。", "b622dc9596"],
        ["滑冰", ["huá", "bīng"], "哥哥穿上冰鞋去~。", "192279728b"],
        ["排球", ["pái", "qiú"], "同学们在体育馆里打~。", "08dc0e314c"],
        ["赛跑", ["sài", "pǎo"], "小兔和乌龟又开始~了。", "438f35adfe"],
        ["跳高", ["tiào", "gāo"], "她在~比赛中越过了横杆。", "ff1afa3083"],
        ["骑车", ["qí", "chē"], "我学会了~，可以和爸爸一起去公园了。", "19008cfb7f"],
        ["滑雪", ["huá", "xuě"], "我们去雪场学~。", "7280ca05b1"],
        ["拔河", ["bá", "hé"], "两队同学正在操场上~。", "9bd26c6a09"],
        ["拳击", ["quán", "jī"], "运动员戴着拳套练习~。", "acc8060674"],
        ["跳远", ["tiào", "yuǎn"], "我在沙坑前练习立定~。", "b8dcc30955"],
        ["滑板", ["huá", "bǎn"], "这个~下面有四个小轮子。", "31047d94fa"],
        ["网球", ["wǎng", "qiú"], "姐姐用球拍把~打过了球网。", "c3e0ec7ea9"],
        ["长跑", ["cháng", "pǎo"], "~时，我注意保持自己的节奏。", "fe23f62c06"],
        ["划船", ["huá", "chuán"], "湖面上有人正在~。", "c489f23acb"],
        ["晨练", ["chén", "liàn"], "每天清晨，爷爷都去公园~。", "e02c7e206b"],
        ["散步", ["sàn", "bù"], "晚饭后，我们沿着河边~。", "df806194b1"],
        ["接力", ["jiē", "lì"], "我们班参加了四人~赛。", "cbab3a9db5"],
        ["热身", ["rè", "shēn"], "比赛开始前，队员们正在做~运动。", "0ab7611af1"],
        ["唱歌", ["chàng", "gē"], "小鸟在枝头~。", "be34b60414"],
        ["跳舞", ["tiào", "wǔ"], "妹妹跟着音乐~。", "fd69ce4847"],
        ["钢琴", ["gāng", "qín"], "姐姐正在练习弹~。", "a64b2ecd6d"],
        ["画笔", ["huà", "bǐ"], "我用~画出彩色的云。", "f4e5d95dd7"],
        ["小鼓", ["xiǎo", "gǔ"], "他敲响了手里的~。", "e03acb1f96"],
        ["吉他", ["jí", "tā"], "哥哥弹着~给我们伴奏。", "9c3738e55f"],
        ["音符", ["yīn", "fú"], "五线谱上跳动着一个个~。", "d2e5c1bce1"],
        ["笛子", ["dí", "zi"], "爷爷吹响了竹制的~。", "ec9f0e7be0"],
        ["油画", ["yóu", "huà"], "这幅~画的是秋天的田野。", "d100229e3d"],
        ["书法", ["shū", "fǎ"], "我用毛笔练习~。", "fd46cfacb4"],
        ["剪纸", ["jiǎn", "zhǐ"], "奶奶教我用红纸做~。", "5d06093922"],
        ["二胡", ["èr", "hú"], "爷爷拉了一段动听的~。", "fefc5ecb67"],
        ["合唱", ["hé", "chàng"], "全班同学一起~校歌。", "da9d49d9ea"],
        ["乐曲", ["yuè", "qǔ"], "这首~轻快活泼。", "35d4633675"],
        ["表演", ["biǎo", "yǎn"], "同学们正在台上~节目。", "f65f921000"],
        ["舞台", ["wǔ", "tái"], "灯光照亮了整个~。", "2a5b17a61d"],
        ["颜色", ["yán", "sè"], "彩虹有七种~。", "5d1d4679da"],
        ["旋律", ["xuán", "lǜ"], "这首歌的~真优美。", "a606ddac06"],
        ["节奏", ["jié", "zòu"], "我们跟着鼓点的~拍手。", "06583586a4"],
        ["欣赏", ["xīn", "shǎng"], "大家安静地~这幅画。", "824aee19f2"],
        ["演奏", ["yǎn", "zòu"], "乐队为大家~了一支曲子。", "ec39990ef9"],
        ["指挥", ["zhǐ", "huī"], "乐团的~举起了双手。", "6ee5f7b2b1"],
        ["画展", ["huà", "zhǎn"], "周末，我们去美术馆看~。", "c0af39d29c"],
        ["掌声", ["zhǎng", "shēng"], "演出结束，台下响起热烈的~。", "d46a66d67f"],
      ],
      [
        [
          "白天",
          "白花",
          "小花",
          "小河",
          "小山",
          "小树",
          "山河",
          "山林",
          "山花",
          "云朵",
          "流云",
          "河山",
          "花草",
          "花白",
          "天河",
        ],
        ["竹林", "大田", "大湖", "石子", "石林", "石竹", "竹海", "林子", "林海"],
        ["山水", "山溪", "水草", "水星", "星月"],
        [
          "欢乐",
          "喜乐",
          "乐感",
          "生动",
          "动心",
          "心动",
          "心想",
          "感想",
          "感念",
          "心念",
          "心气",
          "想开",
          "动气",
          "过气",
          "欢心",
          "生怕",
        ],
        ["好意", "幸好", "着意", "失意", "意兴", "惊奇", "张望"],
        ["担心", "心静", "心动", "动心", "伤害", "静心", "忧伤", "忧心", "动静"],
        ["小脚", "小嘴", "手脚", "肩头", "手头", "鼻头", "丫头"],
        ["手背", "手头", "眉头", "盖头"],
        ["手指", "指头", "心头", "手心", "头部", "手部", "脚部", "手头"],
        ["火车", "飞车", "机车", "飞船", "汽船", "车轮", "铁轮", "车船", "飞轮", "单机"],
        ["客车", "货车", "客船", "机车", "电机", "货机", "火电", "车船", "游船", "船艇"],
        ["快车", "飞车", "车轮", "飞马", "飞雪", "雪车", "飞轮", "飞快"],
        ["面子", "米糕", "米面", "瓜子", "果子", "包子"],
        ["香干", "豆干", "奶香", "豆饼", "豆奶", "香米"],
        [
          "圆子",
          "果子",
          "鱼头",
          "鱼汤",
          "黄鱼",
          "菜汤",
          "瓜子",
          "鱼子",
          "果肉",
          "白鱼",
          "白桃",
          "肉汤",
          "白头",
          "草鱼",
          "肉圆",
          "白肉",
          "桃汁",
        ],
        [
          "小猫",
          "小兔",
          "小鱼",
          "小象",
          "小虎",
          "小熊",
          "大小",
          "大狗",
          "大熊",
          "大鱼",
          "老猫",
          "金子",
          "老大",
        ],
        ["海马", "海牛"],
        ["海龟", "狮子", "袋子", "青海"],
        ["同桌", "书桌", "黑笔", "皮包", "书皮", "包场", "板书"],
        [
          "学校",
          "文学",
          "文本",
          "校本",
          "作文",
          "美文",
          "术语",
          "教学",
          "学术",
          "课文",
          "课业",
          "教本",
          "美学",
          "学子",
          "本校",
          "园子",
          "学业",
          "本子",
        ],
        ["听课", "讲课", "试读", "试讲", "队旗"],
        [
          "大雨",
          "大雪",
          "大风",
          "下雪",
          "雷电",
          "雪天",
          "雨云",
          "雷雨",
          "风雨",
          "风雪",
          "雨雪",
          "风云",
          "雨雾",
          "雨天",
          "风雷",
          "下风",
          "天雷",
        ],
        ["雨珠", "雨雾", "雨露", "风光", "风气", "风雨", "光彩", "彩光", "雾气", "霞光", "珠光", "冰雨"],
        [
          "寒风",
          "热风",
          "暴风",
          "暴雨",
          "雨雪",
          "冻雨",
          "天台",
          "热气",
          "闷气",
          "闷雷",
          "阴雨",
          "阴风",
          "雪天",
          "雨天",
          "天气",
          "热天",
          "潮气",
          "热潮",
          "雷暴",
          "风寒",
          "风暴",
          "风气",
          "风潮",
          "风雨",
          "风雪",
          "风雷",
          "风霜",
          "霜雪",
          "寒气",
        ],
        ["爸妈", "姐妹", "姐弟", "弟妹"],
        ["阿公", "叔伯", "舅公"],
        [
          "父母",
          "父女",
          "父子",
          "母子",
          "母女",
          "表姐",
          "表亲",
          "堂哥",
          "亲子",
          "侄儿",
          "侄子",
          "孙女",
          "孙儿",
          "侄孙",
          "女子",
          "儿孙",
          "子女",
        ],
        ["医护", "生机", "医师", "农家", "民生", "家教", "警民", "画师"],
        [
          "家长",
          "人家",
          "家人",
          "家园",
          "人员",
          "员工",
          "官员",
          "船员",
          "长官",
          "手工",
          "工长",
          "家法",
          "园长",
          "船工",
          "长者",
          "手法",
        ],
        ["校医", "店长", "长安", "教员", "教导"],
        ["山体", "冰球", "球体"],
        ["赛车", "跑车", "雪球", "高远", "雪车", "击球"],
        ["跑步", "船长", "船身", "晨跑", "身长"],
        ["钢笔", "歌舞", "鼓舞"],
        ["合法", "书画", "合演", "舞曲", "画纸"],
        ["指节", "节律"],
      ],
    ],
    i = (e) => document.querySelector(e),
    z = (e) => [...document.querySelectorAll(e)],
    M = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    S = (e) => Oe[e] || "./" + e,
    J = (e) => S("art/t" + e + ".webp"),
    se = i("#hall"),
    ne = i("#game"),
    h = i("#modal"),
    q = i("#voice"),
    X = i("#fx"),
    Qe = {
      star: "M12 1.7l3.2 6.6 7.3 1-5.3 5.1 1.3 7.3L12 18.3l-6.5 3.4 1.3-7.3-5.3-5.1 7.3-1Z",
      book: "M12 6C9 4 6 4 2 4v15q6 0 10 2 4-2 10-2V4q-6 0-10 2v15",
      sound: "M2 9h4l6-5v16l-6-5H2ZM16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12",
      mute: "M2 9h4l6-5v16l-6-5H2ZM16 10l6 6m0-6-6 6",
      help: "M6.7 7a5.3 5.3 0 1 1 8 4.6Q12 13 12 15m0 5v-.7",
      down: "M5 9l7 7 7-7",
      back: "M15 5l-7 7 7 7",
      next: "M9 5l7 7-7 7",
      check: "M4 13l5 5L20 6",
      close: "M5 5l14 14M19 5 5 19",
      bulb: "M9 17c0-4-4-3-4-9a7 7 0 1 1 14 0c0 6-4 5-4 9ZM10 21h4",
      shuffle: "M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 4-3h3m-3-3 3 3-3 3",
      bag: "M6 7h12q4 0 4 4l-2 8q0 2-3 2H7q-3 0-3-2l-2-8q0-4 4-4Zm2 2V6a4 4 0 1 1 8 0v3M7 14h10",
      target: "M20 12a8 8 0 1 1-8-8M16 12a4 4 0 1 1-4-4m0 4 8-8M17 7V4l3-3v3h3l-3 3z",
      replay: "M4 10a8.4 8.4 0 1 1 1 7M4 4v6h6",
    };
  function w(e) {
    return (
      '<svg class="' +
      e +
      '" width="22" height="22" viewBox="0 0 24 24" fill="' +
      (e === "star" ? "currentColor" : "none") +
      '" stroke="currentColor" stroke-width="' +
      (e === "help" ? 3.4 : e === "star" ? 1.5 : 2.25) +
      '" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' +
      Qe[e] +
      '"/></svg>'
    );
  }
  z("[data-icon]").forEach((e) => (e.outerHTML = w(e.dataset.icon)));
  const u = (e, t, s = "", a = "", l = "") =>
    '<button data-go="' + e + '" data-v="' + a + '" class="' + s + '" ' + l + ">" + t + "</button>";
  function W(e) {
    e = e.slice();
    for (let t = e.length - 1; t > 0; t--) {
      let s = ~~(Math.random() * (t + 1));
      [e[t], e[s]] = [e[s], e[t]];
    }
    return e;
  }
  const ae = "tbl.wordland.v1",
    n = {
      sound: true,
      py: false,
      stars: [],
      found: [],
      bonus: [],
      again: [],
      listens: 0,
      sessions: {},
      last: -1,
    };
  try {
    let e = JSON.parse(localStorage.getItem(ae));
    e && Array.isArray(e.stars) && Object.assign(n, e);
  } catch {}
  let $,
    _ = true,
    d = null,
    r = null,
    v = null;
  function C(e) {
    let t = i("#toast");
    t.textContent = e;
    t.classList.add("show");
    clearTimeout($);
    $ = setTimeout(() => t.classList.remove("show"), 1900);
  }
  function K(e, t) {
    e.includes(t) || e.push(t);
  }
  function I() {
    i("#count").textContent = n.stars.length;
    try {
      localStorage.setItem(ae, JSON.stringify(n));
    } catch {
      _ && C("本次可继续玩，浏览器暂时无法保存");
      _ = false;
    }
  }
  function ie() {
    const e = i("[data-go=sound]");
    e.innerHTML = w(n.sound ? "sound" : "mute");
    e.setAttribute("aria-label", n.sound ? "关闭音效和自动朗读" : "开启音效和自动朗读");
    e.setAttribute("aria-pressed", n.sound);
  }
  function m(e) {
    n.sound &&
      ((X.volume = e === "tap" ? 0.39 : 0.54), (X.src = S("audio/" + e + ".mp3")), X.play().catch(() => {}));
  }
  function T(e, t = false) {
    (!n.sound && !t) ||
      ((q.src = S("audio/" + o[e][3] + ".mp3")),
      q.play().catch((s) => {
        s.name !== "AbortError" && C("播放失败，请检查音频");
      }));
  }
  function O(e, t, s = "", a = "close") {
    h.className = s;
    h.innerHTML =
      '<div class="cap"><h2 id="caption">' +
      e +
      '</h2><button data-go="' +
      a +
      '" class="x" aria-label="关闭">' +
      w("close") +
      "</button></div>" +
      t;
    h.open || h.showModal();
    h.scrollTop = 0;
  }
  function F() {
    h.open && h.close();
    h.replaceChildren();
    q.pause();
    v = null;
  }
  function le() {
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
      for (let e = 0; e < 36; e++) {
        let t = document.createElement("i");
        i(".confetti").append(t);
        t.style.cssText =
          "left:" +
          Math.random() * 98 +
          "%;background:" +
          ["#fdda33", "#fa6d6b", "#ffac27", "#0ecebb", "#f4ffea"][e % 5];
        t.animate(
          [
            {
              transform: "translateY(-15px)",
            },
            {
              transform: "translate(" + (Math.random() * 120 - 60) + "px,110vh) rotate(550deg)",
            },
          ],
          {
            duration: 900 + Math.random() * 950,
            delay: Math.random() * 350,
          },
        ).onfinish = () => t.remove();
      }
  }
  function re() {
    i("#themes").innerHTML = N.map((e, t) => {
      const s = M(3).map((b) => t * 3 + b);
      let a = s
          .map(
            (b) =>
              '<i class="' +
              (n.stars.includes(b) ? "on" : n.sessions[b] ? "part" : "") +
              '">' +
              w("star") +
              "</i>",
          )
          .join(""),
        l = s.filter((b) => n.stars.includes(b)).length;
      return u(
        "theme",
        '<span class="cover"><img draggable="false" alt="" src="' +
          J(t) +
          '"></span><span class="caption"><b>' +
          e +
          '</b><span class="stars">' +
          a +
          "</span></span>",
        "theme t" + t,
        t,
        'aria-label="' + e + "，已完成 " + l + ' 关，共 3 关"',
      );
    }).join("");
    i("#count").textContent = n.stars.length;
  }
  function qe() {
    F();
    A();
    d = null;
    r = null;
    i("#page").classList.remove("playing");
    i("#home").hidden = true;
    i(".stat").hidden = false;
    se.hidden = false;
    ne.hidden = true;
    i("#tiles").replaceChildren();
    re();
    window.scrollTo(0, 0);
  }
  function Ie() {
    const e = n.last,
      t = e >= 0 && n.sessions[e] ? e : M(36).find((s) => !n.stars.includes(s));
    O(
      "我的足迹",
      '<div class="numbers"><span><b>' +
        n.stars.length +
        "</b>闯关星星</span><span><b>" +
        n.found.length +
        "</b>收获词语</span><span><b>" +
        n.bonus.length +
        "</b>发现彩蛋</span></div><h3>彩蛋词 · " +
        n.bonus.length +
        " / " +
        new Set(R.flat()).size +
        '</h3><div class="bonus">' +
        (n.bonus.length
          ? n.bonus
              .slice()
              .reverse()
              .map((s) => "<span>" + s + "</span>")
              .join("")
          : "<p>试试目标以外的搭配。比如在自然风光第一关，把“白”和“天”连起来。</p>") +
        "</div><p>听音答对 " +
        n.listens +
        " 次，待复习 " +
        n.again.length +
        " 个。记录保存在本浏览器。</p>" +
        u("stage", t == null ? "从头再玩" : "继续挑战", "main wide", t ?? 0) +
        u("book", "打开词语本", "light wide"),
    );
  }
  function xe() {
    O(
      "怎么玩？",
      "<article><h3>找出 8 个词</h3><p>选择一个场景，点两个字，或从一个字拖到另一个字。字卡不必相邻，顺序反了也会帮你排好。两个字相同时，要选两张卡。</p><h3>听一听，读一读</h3><p>拼对就能听读音、看例句。点收获的词可以重听。声音按钮控制音效和自动朗读，手动点读仍可使用。</p><h3>线索和星星</h3><p>点提示看例句，再点一次会亮出搭档。拼音能帮你认字，洗牌只打乱剩余的字。发现彩蛋词不会消耗字卡。每过一关点亮一颗星。</p><p>每个场景有 3 关。点击游戏里的场景名称可以换关。词语本里还能听音选词。</p></article>" +
        u("close", "我知道了", "main wide"),
    );
  }
  function oe() {
    let e = ~~(d / 3);
    O(
      N[e],
      '<img class="poster" src="' +
        J(e) +
        '" alt="">' +
        M(3)
          .map((t) => {
            let s = 3 * e + t,
              a = n.sessions[s];
            return u(
              "stage",
              w("star") +
                "第 " +
                (t + 1) +
                " 关<small>" +
                (a
                  ? "已找到 " + a.words.length + " / 8"
                  : n.stars.includes(s)
                    ? "已通关 · 重玩"
                    : "8 组词语") +
                "</small>" +
                w("next"),
              "level" + (n.stars.includes(s) ? " won" : "") + (d === s ? " focus" : ""),
              s,
            );
          })
          .join("") +
        u("home", "切换场景", "light wide"),
    );
  }
  function Ne(e) {
    let t = M(3).map((a) => 3 * e + a),
      s =
        t.includes(n.last) && n.sessions[n.last]
          ? n.last
          : (t.find((a) => n.sessions[a]) ?? t.find((a) => !n.stars.includes(a)));
    if (s === undefined) {
      d = t[0];
      oe();
      d = null;
      return;
    }
    he(s);
  }
  const k = i("#tiles"),
    ce = i("#wire"),
    ze = i("#line"),
    y = (e) => k.children[e];
  let L = -1,
    f = null,
    j = false,
    de,
    g = null,
    E = 0,
    P = -1,
    x = [];
  const ue = () => M(8).map((e) => d * 8 + e),
    be = () => ue().filter((e) => !r.words.includes(e)),
    B = (e, t) => t.replace("~", "<strong>" + e + "</strong>");
  function Ae(e, t) {
    if (e === null) return '<div class="empty">' + w("check") + "</div>";
    let [s, a] = e;
    return (
      '<button class="tile" data-idx="' +
      t +
      '" aria-label="' +
      s +
      '"><small>' +
      a +
      "</small><b>" +
      s +
      "</b></button>"
    );
  }
  function he(e) {
    F();
    A();
    clearTimeout(de);
    d = e;
    L = -1;
    j = false;
    g = null;
    E = 0;
    P = -1;
    x = [];
    n.sessions[e] ||
      (n.sessions[e] = {
        words: [],
        tiles: W(ue().flatMap((t) => [...o[t][0]].map((s, a) => [s, o[t][1][a]]))),
      });
    r = n.sessions[e];
    n.last = e;
    I();
    se.hidden = true;
    ne.hidden = false;
    i("#page").classList.add("playing");
    i(".stat").hidden = true;
    i("#home").hidden = false;
    i("#name").textContent = N[~~(e / 3)];
    i("#stage").textContent = "第 " + ((e % 3) + 1) + " 关";
    i("#banner").src = J(~~(e / 3));
    V();
    G();
    window.scrollTo(0, 0);
    m("open");
  }
  function G() {
    i("#message").className = "card message";
    i("#message").innerHTML = "<b>点选或连起两个字</b><p>找出 8 个词，点亮这关的星星。</p>";
  }
  function V() {
    k.innerHTML = r.tiles.map(Ae).join("");
    pe();
    let e = r.words.length;
    i("#fraction").textContent = "已找到 " + e + " / 8";
    i("#fill").style.width = e * 12.5 + "%";
    i("#chain").textContent = E >= 2 ? E + " 连对" : "";
    i("#found").innerHTML = M(8)
      .map((t) =>
        t < e
          ? u("read", o[r.words[t]][0], r.words[t] === P ? "harvest active" : "harvest", r.words[t])
          : "<span>· ·</span>",
      )
      .join("");
  }
  function pe() {
    k.classList.toggle("pinyin", n.py);
    i("[data-go=py]").setAttribute("aria-pressed", n.py);
  }
  function fe(e, t = false) {
    P = e;
    const [s, a, l] = o[e];
    z(".harvest").forEach((b) => b.classList.toggle("active", +b.dataset.v === e));
    i("#message").className = "card message";
    i("#message").innerHTML =
      u("pronounce", "<b>" + s + "</b> " + a.join(" ") + w("sound"), "pronounce", e) +
      "<p>" +
      B(s, l) +
      "</p>";
    T(e, t);
  }
  function U() {
    var e;
    L !== -1 && ((e = y(L)) == null || e.classList.remove("chosen"));
    L = -1;
  }
  function H() {
    x.forEach((e) => {
      var t;
      return (t = y(e)) == null ? undefined : t.classList.remove("lit");
    });
    x = [];
    g = null;
  }
  function we(e) {
    if (!(d == null || j || r.tiles[e] == null || h.open)) {
      if (L === e) {
        U();
        g || G();
        return;
      }
      if (L !== -1) {
        ke(L, e);
        return;
      }
      L = e;
      y(e).classList.add("chosen");
      m("tap");
      g ||
        ((i("#message").className = "card message"),
        (i("#message").innerHTML =
          "<b>和“" + r.tiles[e][0] + "”组词</b><p>再选一个字，或再点一次取消。</p>"));
    }
  }
  function me(e) {
    const t = y(e).getBoundingClientRect();
    return [t.left + t.width / 2, t.top + t.height / 2];
  }
  function ge(e, t, s, a = "") {
    let [l, b] = me(e),
      c = k.getBoundingClientRect();
    ce.setAttribute("class", a + " visible");
    for (const [p, Ue] of Object.entries({
      x1: ((l - c.left) / c.width) * 100,
      y1: ((b - c.top) / c.height) * 100,
      x2: ((t - c.left) / c.width) * 100,
      y2: ((s - c.top) / c.height) * 100,
    }))
      ze.setAttribute(p, Ue);
  }
  const ve = () => ce.setAttribute("class", "");
  function ke(e, t) {
    if (j || e === t || !r.tiles[e] || !r.tiles[t]) return;
    U();
    H();
    j = true;
    const s = r.tiles[e][0] + r.tiles[t][0],
      a = s[1] + s[0],
      l = be().find((p) => o[p][0] === s || o[p][0] === a),
      b = R[d].includes(s) ? s : R[d].find((p) => p === a);
    let c = l != null ? "ok" : b ? "extra" : "wrong";
    if ((ge(e, ...me(t), c), y(e).classList.add(c), y(t).classList.add(c), l != null))
      (E++,
        (P = l),
        r.words.push(l),
        (r.tiles[e] = r.tiles[t] = null),
        K(n.found, l),
        (n.again = n.again.filter((p) => p !== l)),
        r.words.length === 8 && (K(n.stars, d), delete n.sessions[d]),
        I(),
        m("right"),
        fe(l));
    else {
      let p = i("#message");
      b
        ? (K(n.bonus, b),
          I(),
          m("reveal"),
          (p.className = "card message special"),
          (p.innerHTML = "<b>发现彩蛋词 · " + b + "！</b><p>字卡留着，接着找本关的目标词吧。</p>"))
        : ((E = 0),
          m("pass"),
          (p.className = "card message retry"),
          (p.innerHTML = "<b>试试别的搭配</b><p>“" + s + "”不在本关的目标词里。</p>"));
    }
    de = setTimeout(
      () => {
        ve();
        j = false;
        V();
        r.words.length === 8 && Ee();
      },
      l != null ? 270 : 375,
    );
  }
  function Xe() {
    if (!j) {
      if (g == null) {
        let e = be();
        if (!e.length) return;
        const t = L < 0 ? "" : r.tiles[L][0],
          s = e.find((c) => o[c][0].includes(t)) ?? e[0],
          a = o[s][0],
          l = r.tiles.findIndex((c) => (c == null ? undefined : c[0]) === a[0] && c[1] === o[s][1][0]),
          b = r.tiles.findIndex(
            (c, p) => (c == null ? undefined : c[0]) === a[1] && p !== l && c[1] === o[s][1][1],
          );
        g = {
          i: s,
          a: l,
          b,
        };
        U();
        x = [l];
        y(l).classList.add("lit");
        i("#message").className = "card message clue";
        i("#message").innerHTML = "<b>给“" + a[0] + "”找搭档</b><p>" + B(a[0] + "□", o[s][2]) + "</p>";
      } else
        (U(),
          (x = [g.a, g.b]),
          x.forEach((e) => y(e).classList.add("lit")),
          (i("#message").innerHTML = "<b>连起发光的两张字卡</b><p>" + B(o[g.i][0], o[g.i][2]) + "</p>"));
      m("reveal");
    }
  }
  function We() {
    if (j) return;
    H();
    U();
    const e = M(16).filter((a) => r.tiles[a]);
    let t = e.map((a) => r.tiles[a]),
      s = W(t);
    s.every((a, l) => a[0] === t[l][0]) && s.push(s.shift());
    e.forEach((a, l) => (r.tiles[a] = s[l]));
    V();
    I();
    G();
    m("open");
    z(".tile").forEach((a) => a.classList.add("dealt"));
  }
  function Ee() {
    const e = n.stars.length === 36,
      t = d < 35 ? d + 1 : M(36).find((l) => !n.stars.includes(l)),
      s = e ? "回到场景" : d === 35 ? "继续挑战" : d % 3 === 2 ? "下个场景" : "下一关",
      a = e ? "36 颗星星全部点亮，收获了 288 个词！" : "找齐 8 个词啦！点词语听读音。";
    O(
      e ? "全部通关！" : "恭喜通关！",
      '<div class="award">' +
        w("star") +
        "</div><h3>" +
        N[~~(d / 3)] +
        " · 第 " +
        ((d % 3) + 1) +
        " 关</h3><p>" +
        a +
        '</p><div class="finished">' +
        r.words.map((l) => u("pronounce", o[l][0], "", l)).join("") +
        '</div><div class="rowbtn">' +
        u("stage", "再玩一次", "light", d) +
        u(e ? "home" : "stage", s + w("next"), "main", t) +
        "</div>" +
        (e ? "" : u("home", "返回场景", "plain wide")),
      "win",
      "home",
    );
    m("win");
    le();
  }
  function A() {
    var e;
    f && ((e = y(f.a)) == null || e.classList.remove("press"), (f = null));
    z(".over").forEach((t) => t.classList.remove("over"));
    ve();
  }
  function Le(e) {
    var s;
    let t = (s = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : s.closest(".tile");
    return t && k.contains(t) ? Number(t.dataset.idx) : -1;
  }
  k.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".tile");
    if (!t || !e.isPrimary || e.button !== 0 || f || j) return;
    let s = +t.dataset.idx;
    k.setPointerCapture(e.pointerId);
    f = {
      a: s,
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      moved: false,
    };
    t.classList.add("press");
  });
  k.addEventListener("pointermove", (e) => {
    const t = f;
    if (!t || t.id !== e.pointerId || (!t.moved && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 10)) return;
    t.moved || ((t.moved = true), U());
    const s = Le(e);
    z(".over").forEach((a) => a.classList.remove("over"));
    s !== -1 && s !== t.a && y(s).classList.add("over");
    ge(t.a, e.clientX, e.clientY);
  });
  k.addEventListener("pointerup", (e) => {
    let t = f;
    if (!t || t.id !== e.pointerId) return;
    let s = Le(e);
    A();
    s !== -1 && s !== t.a ? ke(t.a, s) : t.moved || we(t.a);
  });
  for (let e of ["pointercancel", "lostpointercapture"])
    k.addEventListener(e, (t) => {
      (f == null ? undefined : f.id) === t.pointerId && A();
    });
  k.addEventListener("click", (e) => {
    let t = e.target.closest(".tile");
    t && e.detail === 0 && we(+t.dataset.idx);
  });
  let Q = 0,
    Z = "",
    je = 0;
  const ee = (e) =>
      e
        .normalize("NFD")
        .replace(/[\u0300-\u036f\s]/g, "")
        .toLowerCase(),
    Be = ["全部词语", ...N, "我的收获", "待复习"];
  function ye() {
    return (
      Q === 13
        ? n.found.slice().reverse()
        : Q === 14
          ? n.again
          : M(o.length).filter((t) => !Q || ~~(t / 24) === Q - 1)
    ).filter((t) => o[t][0].includes(Z.trim()) || ee(o[t][1].join("")).includes(ee(Z)));
  }
  function Y() {
    q.pause();
    v = null;
    O(
      "词语本",
      '<div class="filter"><select id="filter" aria-label="选择主题">' +
        Be.map(
          (e, t) => '<option value="' + t + '" ' + (t === Q ? "selected" : "") + ">" + e + "</option>",
        ).join("") +
        '</select><input id="search" type="search" aria-label="搜索" placeholder="搜汉字或拼音"></div><div class="lineup"><span id="number"></span>' +
        u("quiz", w("sound") + "听音选词", "main") +
        '</div><div class="wordlist"></div>',
      "bookview",
    );
    i("#search").value = Z;
    D();
  }
  function D() {
    const e = ye();
    i("#number").textContent = "共 " + e.length + " 个词";
    i("[data-go=quiz]").disabled = !e.length;
    i(".wordlist").innerHTML =
      e
        .map((t) =>
          u(
            "word",
            "<small>" + o[t][1].join(" ") + "</small><b>" + o[t][0] + "</b>",
            n.found.includes(t) ? "known" : "",
            t,
          ),
        )
        .join("") || "<p>这里暂时没有词语。</p>";
  }
  function Ze(e) {
    je = h.scrollTop;
    const [t, s, a] = o[e];
    O(
      N[~~(e / 24)],
      '<div class="bigword"><small>' +
        s.join(" ") +
        "</small><b>" +
        t +
        "</b></div><p>" +
        B(t, a) +
        '</p><div class="rowbtn">' +
        u("backbook", "返回词语本", "light") +
        u("pronounce", w("sound") + "再听一次", "main", e) +
        "</div>",
      "detail",
      "backbook",
    );
    T(e, true);
  }
  function te(e) {
    let t = e || ye();
    t.length &&
      ((v = {
        pool: t,
        ids: W(t).slice(0, 6),
        pos: 0,
        error: [],
        show: false,
      }),
      Me());
  }
  function Me() {
    const e = v,
      t = e.ids[e.pos];
    e.show = false;
    const s = W(
      M(24)
        .map((a) => ~~(t / 24) * 24 + a)
        .filter((a) => a !== t),
    ).slice(0, 3);
    e.options = W([t, ...s]);
    O(
      "听音选词 · " + (e.pos + 1) + " / " + e.ids.length,
      u("pronounce", w("sound") + "再听一次", "soundbtn", t) +
        '<div class="opts">' +
        e.options.map((a) => u("answer", o[a][0], "light", a)).join("") +
        '</div><div id="check"><p>选出你听到的词语。</p></div>',
      "quiz",
      "bookreturn",
    );
    T(t, true);
  }
  function Ke(e) {
    const t = v;
    if (!t || t.show) return;
    t.show = true;
    let s = t.ids[t.pos],
      a = e === s;
    a ? (n.listens++, (n.again = n.again.filter((l) => l !== s))) : (K(n.again, s), t.error.push(s));
    I();
    z("[data-go=answer]").forEach((l) => {
      l.disabled = true;
      +l.dataset.v === s ? l.classList.add("yes") : +l.dataset.v === e && l.classList.add("no");
    });
    i("#check").innerHTML =
      "<h3>" +
      (a ? "答对啦！" : "再听听看") +
      " " +
      o[s][1].join(" ") +
      "</h3><p>" +
      B(o[s][0], o[s][2]) +
      "</p>" +
      u("quiznext", t.pos + 1 === t.ids.length ? "看成绩" : "下一题", "main wide");
    m(a ? "right" : "pass");
  }
  function Te() {
    if (!v || !v.show) return;
    const e = v;
    if (++e.pos < e.ids.length) {
      Me();
      return;
    }
    q.pause();
    O(
      "听音成绩",
      '<div class="total">' +
        (e.ids.length - e.error.length) +
        " / " +
        e.ids.length +
        "</div><p>" +
        (e.error.length ? "点下面的词再听一遍，试着跟读。" : "全答对了，真棒！") +
        '</p><div class="finished">' +
        e.error.map((t) => u("pronounce", o[t][0], "", t)).join("") +
        "</div>" +
        u("quizrepeat", e.error.length ? "重练没听出的词" : "再来一局", "main wide") +
        u("bookreturn", "返回词语本", "light wide"),
      "quiz",
      "bookreturn",
    );
    e.error.length === 0 && (m("win"), le());
  }
  function Pe(e, t) {
    if (!(j && e !== "sound"))
      switch (e) {
        case "theme":
          Ne(t);
          break;
        case "home":
          qe();
          break;
        case "stats":
          Ie();
          break;
        case "stage":
          he(t);
          break;
        case "levels":
          oe();
          break;
        case "book":
          Z = "";
          Q = d == null ? 0 : ~~(d / 3) + 1;
          Y();
          break;
        case "word":
          Ze(t);
          break;
        case "backbook":
          Y();
          h.scrollTop = je;
          break;
        case "bookreturn":
          Y();
          break;
        case "quiz":
          te();
          break;
        case "quizrepeat":
          te(v.error.length ? v.error : v.pool);
          break;
        case "quiznext":
          Te();
          break;
        case "answer":
          Ke(t);
          break;
        case "sound":
          n.sound = !n.sound;
          I();
          ie();
          n.sound ? m("tap") : (q.pause(), X.pause());
          C(n.sound ? "音效和自动朗读已开启" : "已静音，仍可手动点读");
          break;
        case "help":
          xe();
          break;
        case "close":
          F();
          break;
        case "read":
          H();
          U();
          fe(t, true);
          break;
        case "pronounce":
          T(t, true);
          break;
        case "hint":
          Xe();
          break;
        case "py":
          n.py = !n.py;
          I();
          pe();
          m("tap");
          break;
        case "mix":
          We();
          break;
      }
  }
  document.addEventListener("click", (e) => {
    let t = e.target.closest("button[data-go]");
    !t || t.disabled || f || Pe(t.dataset.go, Number(t.dataset.v));
  });
  document.addEventListener("input", (e) => {
    e.target.id === "search" && ((Z = e.target.value), D());
  });
  document.addEventListener("change", (e) => {
    e.target.id === "filter" && ((Q = +e.target.value), D());
  });
  h.addEventListener("cancel", (e) => {
    e.preventDefault();
    i(".x").click();
  });
  h.addEventListener("click", (e) => {
    if (e.target !== h) return;
    const t = h.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) &&
      i(".x").click();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (q.pause(), X.pause(), f && A());
  });
  document.addEventListener("keydown", (e) => {
    !h.open && d != null && !j && e.key === "Escape" && (U(), H(), f && A(), G());
  });
  ie();
  re();
})();
