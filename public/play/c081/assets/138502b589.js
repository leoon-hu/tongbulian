(() => {
  const hi = [
      ["妈", "mā", "ma1", "妈妈"],
      ["麻", "má", "ma2", "麻花"],
      ["马", "mǎ", "ma3", "马儿"],
      ["骂", "mà", "ma4", "骂人"],
      ["八", "bā", "ba1", "八个"],
      ["拔", "bá", "ba2", "拔萝卜"],
      ["把", "bǎ", "ba3", "一把"],
      ["爸", "bà", "ba4", "爸爸"],
      ["衣", "yī", "yi1", "衣服"],
      ["姨", "yí", "yi2", "小姨"],
      ["椅", "yǐ", "yi3", "椅子"],
      ["翼", "yì", "yi4", "机翼"],
      ["屋", "wū", "wu1", "茅屋"],
      ["无", "wú", "wu2", "无云"],
      ["五", "wǔ", "wu3", "五个"],
      ["雾", "wù", "wu4", "浓雾"],
      ["滴", "dī", "di1", "水滴"],
      ["笛", "dí", "di2", "竹笛"],
      ["底", "dǐ", "di3", "水底"],
      ["弟", "dì", "di4", "弟弟"],
      ["七", "qī", "qi1", "七个"],
      ["旗", "qí", "qi2", "红旗"],
      ["起", "qǐ", "qi3", "起立"],
      ["气", "qì", "qi4", "气球"],
      ["狮", "shī", "shi1", "狮子"],
      ["石", "shí", "shi2", "石头"],
      ["驶", "shǐ", "shi3", "驾驶"],
      ["柿", "shì", "shi4", "柿子"],
      ["突", "tū", "tu1", "突然"],
      ["图", "tú", "tu2", "插图"],
      ["土", "tǔ", "tu3", "泥土"],
      ["兔", "tù", "tu4", "白兔"],
      ["穿", "chuān", "chuan1", "穿衣"],
      ["船", "chuán", "chuan2", "纸船"],
      ["喘", "chuǎn", "chuan3", "喘气"],
      ["串", "chuàn", "chuan4", "一串"],
      ["溜", "liū", "liu1", "溜冰"],
      ["流", "liú", "liu2", "流水"],
      ["柳", "liǔ", "liu3", "柳条"],
      ["六", "liù", "liu4", "六个"],
      ["蛙", "wā", "wa1", "青蛙"],
      ["娃", "wá", "wa2", "娃娃"],
      ["瓦", "wǎ", "wa3", "瓦片"],
      ["袜", "wà", "wa4", "袜子"],
      ["搭", "dā", "da1", "搭建"],
      ["答", "dá", "da2", "回答"],
      ["打", "dǎ", "da3", "打鼓"],
      ["大", "dà", "da4", "大小"],
      ["鸡", "jī", "ji1", "小鸡"],
      ["级", "jí", "ji2", "一级"],
      ["挤", "jǐ", "ji3", "拥挤"],
      ["寄", "jì", "ji4", "寄信"],
      ["星", "xīng", "xing1", "星星"],
      ["形", "xíng", "xing2", "圆形"],
      ["醒", "xǐng", "xing3", "醒来"],
      ["杏", "xìng", "xing4", "杏花"],
      ["汪", "wāng", "wang1", "汪汪"],
      ["王", "wáng", "wang2", "国王"],
      ["网", "wǎng", "wang3", "渔网"],
      ["望", "wàng", "wang4", "眺望"],
      ["枝", "zhī", "zhi1", "树枝"],
      ["植", "zhí", "zhi2", "植树"],
      ["纸", "zhǐ", "zhi3", "白纸"],
      ["制", "zhì", "zhi4", "制作"],
      ["书", "shū", "shu1", "书本"],
      ["熟", "shú", "shu2", "成熟"],
      ["鼠", "shǔ", "shu3", "老鼠"],
      ["树", "shù", "shu4", "大树"],
      ["鸭", "yā", "ya1", "鸭子"],
      ["牙", "yá", "ya2", "牙齿"],
      ["哑", "yǎ", "ya3", "沙哑"],
      ["亚", "yà", "ya4", "亚洲"],
      ["居", "jū", "ju1", "居住"],
      ["菊", "jú", "ju2", "雏菊"],
      ["举", "jǔ", "ju3", "举起"],
      ["巨", "jù", "ju4", "巨大"],
      ["温", "wēn", "wen1", "温暖"],
      ["蚊", "wén", "wen2", "蚊子"],
      ["吻", "wěn", "wen3", "亲吻"],
      ["问", "wèn", "wen4", "提问"],
      ["些", "xiē", "xie1", "这些"],
      ["鞋", "xié", "xie2", "草鞋"],
      ["写", "xiě", "xie3", "写字"],
      ["蟹", "xiè", "xie4", "螃蟹"],
      ["灰", "huī", "hui1", "灰雀"],
      ["回", "huí", "hui2", "回家"],
      ["毁", "huǐ", "hui3", "冲毁"],
      ["绘", "huì", "hui4", "绘画"],
      ["掰", "bāi", "bai1", "掰开"],
      ["白", "bái", "bai2", "雪白"],
      ["百", "bǎi", "bai3", "一百"],
      ["败", "bài", "bai4", "失败"],
      ["猜", "cāi", "cai1", "猜想"],
      ["财", "cái", "cai2", "财宝"],
      ["采", "cǎi", "cai3", "采莲"],
      ["菜", "cài", "cai4", "蔬菜"],
      ["西", "xī", "xi1", "西边"],
      ["习", "xí", "xi2", "复习"],
      ["洗", "xǐ", "xi3", "洗手"],
      ["戏", "xì", "xi4", "游戏"],
      ["锅", "guō", "guo1", "铁锅"],
      ["国", "guó", "guo2", "中国"],
      ["果", "guǒ", "guo3", "水果"],
      ["过", "guò", "guo4", "走过"],
      ["晕", "yūn", "yun1", "晕倒"],
      ["云", "yún", "yun2", "白云"],
      ["允", "yǔn", "yun3", "允许"],
      ["运", "yùn", "yun4", "运送"],
      ["鸳", "yuān", "yuan1", "鸳鸯"],
      ["圆", "yuán", "yuan2", "圆形"],
      ["远", "yuǎn", "yuan3", "远方"],
      ["院", "yuàn", "yuan4", "庭院"],
      ["敲", "qiāo", "qiao1", "敲鼓"],
      ["桥", "qiáo", "qiao2", "石桥"],
      ["巧", "qiǎo", "qiao3", "巧手"],
      ["俏", "qiào", "qiao4", "俏丽"],
      ["弯", "wān", "wan1", "弯腰"],
      ["玩", "wán", "wan2", "玩耍"],
      ["碗", "wǎn", "wan3", "饭碗"],
      ["万", "wàn", "wan4", "万里"],
      ["遮", "zhē", "zhe1", "遮阳"],
      ["折", "zhé", "zhe2", "折断"],
      ["者", "zhě", "zhe3", "旅行者"],
      ["这", "zhè", "zhe4", "这个"],
      ["区", "qū", "qu1", "园区"],
      ["渠", "qú", "qu2", "沟渠"],
      ["取", "qǔ", "qu3", "取出"],
      ["去", "qù", "qu4", "回去"],
      ["棵", "kē", "ke1", "一棵"],
      ["壳", "ké", "ke2", "贝壳"],
      ["渴", "kě", "ke3", "口渴"],
      ["课", "kè", "ke4", "上课"],
      ["家", "jiā", "jia1", "回家"],
      ["颊", "jiá", "jia2", "脸颊"],
      ["甲", "jiǎ", "jia3", "龟甲"],
      ["架", "jià", "jia4", "书架"],
      ["猪", "zhū", "zhu1", "小猪"],
      ["竹", "zhú", "zhu2", "竹子"],
      ["煮", "zhǔ", "zhu3", "煮粥"],
      ["柱", "zhù", "zhu4", "石柱"],
      ["餐", "cān", "can1", "早餐"],
      ["蚕", "cán", "can2", "蚕宝宝"],
      ["惨", "cǎn", "can3", "惨淡"],
      ["灿", "càn", "can4", "灿烂"],
      ["青", "qīng", "qing1", "青山"],
      ["晴", "qíng", "qing2", "晴天"],
      ["请", "qǐng", "qing3", "请进"],
      ["庆", "qìng", "qing4", "庆祝"],
      ["披", "pī", "pi1", "披风"],
      ["皮", "pí", "pi2", "树皮"],
      ["匹", "pǐ", "pi3", "一匹"],
      ["僻", "pì", "pi4", "偏僻"],
      ["帆", "fān", "fan1", "帆船"],
      ["烦", "fán", "fan2", "烦恼"],
      ["返", "fǎn", "fan3", "返回"],
      ["饭", "fàn", "fan4", "米饭"],
      ["仙", "xiān", "xian1", "神仙"],
      ["闲", "xián", "xian2", "悠闲"],
      ["险", "xiǎn", "xian3", "危险"],
      ["线", "xiàn", "xian4", "红线"],
      ["掏", "tāo", "tao1", "掏出"],
      ["桃", "táo", "tao2", "桃子"],
      ["讨", "tǎo", "tao3", "讨厌"],
      ["套", "tào", "tao4", "外套"],
      ["包", "bāo", "bao1", "书包"],
      ["雹", "báo", "bao2", "冰雹"],
      ["宝", "bǎo", "bao3", "宝石"],
      ["抱", "bào", "bao4", "拥抱"],
      ["吃", "chī", "chi1", "吃饭"],
      ["池", "chí", "chi2", "池塘"],
      ["尺", "chǐ", "chi3", "尺子"],
      ["翅", "chì", "chi4", "翅膀"],
      ["逼", "bī", "bi1", "逼迫"],
      ["鼻", "bí", "bi2", "鼻子"],
      ["笔", "bǐ", "bi3", "毛笔"],
      ["壁", "bì", "bi4", "壁虎"],
      ["烧", "shāo", "shao1", "燃烧"],
      ["勺", "sháo", "shao2", "勺子"],
      ["少", "shǎo", "shao3", "多少"],
      ["哨", "shào", "shao4", "口哨"],
      ["生", "shēng", "sheng1", "生长"],
      ["绳", "shéng", "sheng2", "绳子"],
      ["省", "shěng", "sheng3", "省城"],
      ["胜", "shèng", "sheng4", "胜地"],
      ["香", "xiāng", "xiang1", "花香"],
      ["翔", "xiáng", "xiang2", "飞翔"],
      ["想", "xiǎng", "xiang3", "想念"],
      ["象", "xiàng", "xiang4", "大象"],
      ["昌", "chāng", "chang1", "昌盛"],
      ["尝", "cháng", "chang2", "品尝"],
      ["厂", "chǎng", "chang3", "工厂"],
      ["唱", "chàng", "chang4", "唱歌"],
      ["微", "wēi", "wei1", "显微镜"],
      ["围", "wéi", "wei2", "围墙"],
      ["尾", "wěi", "wei3", "尾巴"],
      ["喂", "wèi", "wei4", "喂食"],
      ["鹰", "yīng", "ying1", "雄鹰"],
      ["迎", "yíng", "ying2", "迎接"],
      ["影", "yǐng", "ying3", "影子"],
      ["映", "yìng", "ying4", "倒映"],
      ["千", "qiān", "qian1", "一千"],
      ["钱", "qián", "qian2", "钱包"],
      ["浅", "qiǎn", "qian3", "浅水"],
      ["欠", "qiàn", "qian4", "哈欠"],
      ["悠", "yōu", "you1", "悠闲"],
      ["游", "yóu", "you2", "游泳"],
      ["友", "yǒu", "you3", "朋友"],
      ["右", "yòu", "you4", "右手"],
      ["街", "jiē", "jie1", "街道"],
      ["节", "jié", "jie2", "节日"],
      ["姐", "jiě", "jie3", "姐姐"],
      ["借", "jiè", "jie4", "借书"],
      ["出", "chū", "chu1", "出门"],
      ["厨", "chú", "chu2", "厨师"],
      ["楚", "chǔ", "chu3", "清楚"],
      ["触", "chù", "chu4", "接触"],
      ["须", "xū", "xu1", "必须"],
      ["徐", "xú", "xu2", "徐徐"],
      ["许", "xǔ", "xu3", "许多"],
      ["序", "xù", "xu4", "顺序"],
      ["方", "fāng", "fang1", "正方形"],
      ["房", "fáng", "fang2", "房子"],
      ["仿", "fǎng", "fang3", "模仿"],
      ["放", "fàng", "fang4", "放飞"],
      ["央", "yāng", "yang1", "中央"],
      ["羊", "yáng", "yang2", "绵羊"],
      ["养", "yǎng", "yang3", "喂养"],
      ["样", "yàng", "yang4", "样子"],
      ["音", "yīn", "yin1", "声音"],
      ["银", "yín", "yin2", "银子"],
      ["引", "yǐn", "yin3", "指引"],
      ["印", "yìn", "yin4", "脚印"],
      ["呼", "hū", "hu1", "呼喊"],
      ["壶", "hú", "hu2", "茶壶"],
      ["虎", "hǔ", "hu3", "老虎"],
      ["护", "hù", "hu4", "爱护"],
      ["烟", "yān", "yan1", "冒烟"],
      ["岩", "yán", "yan2", "岩石"],
      ["眼", "yǎn", "yan3", "眼睛"],
      ["雁", "yàn", "yan4", "大雁"],
      ["喵", "miāo", "miao1", "喵喵"],
      ["苗", "miáo", "miao2", "禾苗"],
      ["秒", "miǎo", "miao3", "秒针"],
      ["庙", "miào", "miao4", "庙会"],
      ["欢", "huān", "huan1", "欢迎"],
      ["环", "huán", "huan2", "圆环"],
      ["缓", "huǎn", "huan3", "缓慢"],
      ["换", "huàn", "huan4", "换衣"],
      ["夫", "fū", "fu1", "农夫"],
      ["浮", "fú", "fu2", "上浮"],
      ["斧", "fǔ", "fu3", "斧头"],
      ["父", "fù", "fu4", "父亲"],
      ["圈", "quān", "quan1", "圆圈"],
      ["泉", "quán", "quan2", "山泉"],
      ["犬", "quǎn", "quan3", "小犬"],
      ["劝", "quàn", "quan4", "劝告"],
      ["酣", "hān", "han1", "酣睡"],
      ["寒", "hán", "han2", "寒冷"],
      ["喊", "hǎn", "han3", "呼喊"],
      ["汗", "hàn", "han4", "汗珠"],
      ["浇", "jiāo", "jiao1", "浇水"],
      ["嚼", "jiáo", "jiao2", "细嚼"],
      ["饺", "jiǎo", "jiao3", "饺子"],
      ["叫", "jiào", "jiao4", "叫声"],
      ["窗", "chuāng", "chuang1", "窗户"],
      ["床", "chuáng", "chuang2", "木床"],
      ["闯", "chuǎng", "chuang3", "闯入"],
      ["创", "chuàng", "chuang4", "创作"],
      ["眯", "mī", "mi1", "眯眼"],
      ["迷", "mí", "mi2", "迷路"],
      ["米", "mǐ", "mi3", "大米"],
      ["蜜", "mì", "mi4", "蜜蜂"],
      ["抛", "pāo", "pao1", "抛球"],
      ["袍", "páo", "pao2", "长袍"],
      ["跑", "pǎo", "pao3", "奔跑"],
      ["泡", "pào", "pao4", "泡泡"],
      ["踢", "tī", "ti1", "踢球"],
      ["提", "tí", "ti2", "提水"],
      ["体", "tǐ", "ti3", "身体"],
      ["替", "tì", "ti4", "代替"],
      ["腰", "yāo", "yao1", "弯腰"],
      ["摇", "yáo", "yao2", "摇篮"],
      ["咬", "yǎo", "yao3", "咬住"],
      ["药", "yào", "yao4", "草药"],
      ["汤", "tāng", "tang1", "菜汤"],
      ["糖", "táng", "tang2", "糖浆"],
      ["躺", "tǎng", "tang3", "躺下"],
      ["烫", "tàng", "tang4", "烫手"],
      ["通", "tōng", "tong1", "通道"],
      ["铜", "tóng", "tong2", "铜钟"],
      ["桶", "tǒng", "tong3", "水桶"],
      ["痛", "tòng", "tong4", "疼痛"],
      ["摘", "zhāi", "zhai1", "采摘"],
      ["宅", "zhái", "zhai2", "住宅"],
      ["窄", "zhǎi", "zhai3", "狭窄"],
      ["寨", "zhài", "zhai4", "山寨"],
      ["渣", "zhā", "zha1", "面包渣"],
      ["闸", "zhá", "zha2", "水闸"],
      ["眨", "zhǎ", "zha3", "眨眼"],
      ["榨", "zhà", "zha4", "榨汁"],
      ["抽", "chōu", "chou1", "抽出"],
      ["绸", "chóu", "chou2", "丝绸"],
      ["丑", "chǒu", "chou3", "丑小鸭"],
      ["臭", "chòu", "chou4", "臭味"],
      ["扑", "pū", "pu1", "扑向"],
      ["葡", "pú", "pu2", "葡萄"],
      ["普", "pǔ", "pu3", "普通"],
      ["瀑", "pù", "pu4", "瀑布"],
      ["滩", "tān", "tan1", "沙滩"],
      ["弹", "tán", "tan2", "弹琴"],
      ["坦", "tǎn", "tan3", "平坦"],
      ["探", "tàn", "tan4", "探索"],
      ["拖", "tuō", "tuo1", "拖动"],
      ["驼", "tuó", "tuo2", "骆驼"],
      ["妥", "tuǒ", "tuo3", "妥善"],
      ["拓", "tuò", "tuo4", "开拓"],
      ["舟", "zhōu", "zhou1", "小舟"],
      ["轴", "zhóu", "zhou2", "线轴"],
      ["帚", "zhǒu", "zhou3", "扫帚"],
      ["昼", "zhòu", "zhou4", "白昼"],
    ],
    ji = [],
    qi = [],
    Xi = {},
    wi = [],
    select = (i) => document.querySelector(i),
    F = (i) => Array.from(document.querySelectorAll(i)),
    Yi = {
      book: '<path fill="#50b9fc" stroke="#2682dc" d="M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6Z"/><path d="M12 7V19M5 9l4 1m6 0 4-1" stroke="#fff"/>',
      notes:
        '<rect x="4" y="4" width="16" height="18" rx="3" fill="#ff9964" stroke="#fa7047"/><path stroke="#fff" d="M8 12h8m-8 4h5"/><path stroke="#ff6943" stroke-width="3" d="M9 3h6"/>',
      sound:
        '<path fill="currentColor" d="M3 9H6L12 4V20L6 15H3Z"/><path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/>',
      muted: '<path fill="currentColor" d="M3 9H6L12 4V20L6 15H3Z"/><path d="M16 9L22 15M16 15L22 9"/>',
      music:
        '<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><rect x="2" y="11" width="5" height="9" rx="2" fill="currentColor"/><rect x="17" y="11" width="5" height="9" rx="2" fill="currentColor"/>',
      photo:
        '<rect x="2" y="3.5" rx="4" width="20" height="17"/><circle cx="8" cy="9" r="1.2" fill="currentColor"/><path d="m3 17 5-4 3 3 5-6 6 7"/>',
      pieces: '<path d="M4 3h6c-2 6 6 6 4 0h6v6c5-2 5 6 0 4v7h-6c2-6-6-6-4 0H4v-7c-5 2-5-6 0-4Z"/>',
      down: '<path d="m6 9 6 6 6-6"/>',
      left: '<path d="m15 5-7 7 7 7"/>',
      right: '<path d="m9 5 7 7-7 7"/>',
      arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
      flag: '<path d="M4 3V22" stroke="#a96b30"/><path d="M5 4c6-5 9 4 17 0l-2 5 2 5c-8 4-11-5-17 0Z" stroke="#ff785a" fill="#ff8358"/>',
      close: '<path d="M6 6l12 12M18 6 6 18"/>',
      ok: '<path stroke-width="3" d="M4 12l5 5 11-11"/>',
      tip: '<path d="M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8Z" fill="#ffd239" stroke="#f39520"/><path d="M10 21h4" stroke="#c47b21"/><path stroke="white" d="M9 9q0-2 2-3"/>',
      star: '<path fill="#ffce39" stroke="#ffac19" d="M11 2Q12 0 13 2L16 8L22 9Q24 9 22 11L18 15L19 21Q19 23 17 22L12 19L6 22Q4 23 5 21L6 15L2 11Q0 9 2 9L8 8Z"/>',
      pen: '<path d="M4 15 16 3q2-2 5 1 2 2 0 4L9 20l-6 1Z"/><path d="m14 6 4 4M5 15l4 4"/>',
      abc: '<g transform="rotate(-9 12 12)"><rect x="2" y="2" height="20" width="20" rx="5" fill="#60adff" stroke="#4998f0"/><path d="m7 17 5-11 5 11m-8-3h6" stroke="#fff"/></g>',
      han: '<g transform="rotate(7 12 12)"><rect x="2" y="2" height="20" width="20" rx="5" fill="#3ed3ac" stroke="#2ac09a"/><path d="M12 5.7V7M6.5 10V8H17.5V10M9 11H15L12 13V18H10M6 14H18" stroke-width="1.7" stroke="#fff"/></g>',
      play: '<path fill="currentColor" d="M6 4v16l14-8Z"/>',
      pause: '<path stroke-width="4" d="M8 5v14M16 5v14"/>',
      search: '<circle cx="10" cy="10" r="7"/><path d="M15 15 21 21"/>',
      redo: '<path d="M4 3v6h6M5 8a8 8 0 1 1 0 8"/>',
    };
  function u(i) {
    return (
      '<svg aria-hidden="true" class="ico ' +
      i +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">' +
      Yi[i] +
      "</svg>"
    );
  }
  F("i[data-icon]").forEach((i) => (i.outerHTML = u(i.dataset.icon)));
  const ni = ["一声", "二声", "三声", "四声"],
    Ti = ["起音高，平平地读。", "从中间起，向上扬。", "先往下降，再扬上来。", "从高处快速落下来。"],
    Hi = ["M12 10H110", "M12 37Q54 34 110 7", "M12 33Q34 74 55 50T110 17", "M12 6 110 57"],
    yi = "learnzi-80-q2",
    Ei = hi.length,
    w = (i) => hi[i],
    Gi = (i) => ji[i] || "./assets/" + i + ".webp",
    ti = (i) => '<img alt="" src="' + Gi(i) + '" draggable="false">';
  function Wi(i) {
    for (let s = i.length - 1; s > 0; s--) {
      let I = Math.floor(Math.random() * (s + 1));
      [i[I], i[s]] = [i[s], i[I]];
    }
    return i;
  }
  const A = (i, s) =>
    Array.from(
      {
        length: s,
      },
      (I, n) => i + n,
    );
  function Si(i, s, I = false) {
    const n = Wi(A(i * 8, 8));
    if (!i && I) {
      const t = n.indexOf([0, 2, 1][s]);
      [n[0], n[t]] = [n[t], n[0]];
    }
    return {
      l: i,
      m: s,
      ids: n,
      k: 0,
      marks: [],
      bad: [],
      assist: false,
    };
  }
  let o = {
    mode: 0,
    fx: true,
    win: {},
    wrong: {},
    passed: [{}, {}, {}],
    runs: [0, 1, 2].map((i) => Si(0, i, true)),
  };
  var bi;
  try {
    let i = JSON.parse(localStorage.getItem(yi));
    i &&
      ((bi = i.runs) == null ? undefined : bi.length) === 3 &&
      i.runs.every((s) => s.ids.length === 8 && s.k >= 0 && s.k < 8) &&
      (o = i);
  } catch {}
  let m = null,
    fi = [],
    pi,
    R,
    Ii,
    p,
    $,
    g = null,
    q = null;
  const h = () => m || o.runs[o.mode],
    Y = () => h().ids[h().k],
    y = () => (m ? m.modes[m.k] : o.mode),
    K = () => !!h().marks[h().k],
    D = (i) => A(4 * Math.floor(i / 4), 4);
  function W(i, s = 1750) {
    let I = select("#toast");
    clearTimeout(pi);
    I.textContent = i;
    I.classList.toggle("show", !!i);
    pi = setTimeout(() => I.classList.remove("show"), s);
  }
  function U() {
    try {
      localStorage.setItem(yi, JSON.stringify(o));
    } catch {
      W("本次进度仅在当前页面保留");
    }
  }
  function E() {
    Ii && Ii.pause();
    p == null || p.classList.remove("playing");
  }
  function Q(i, s) {
    E();
    let I = (Ii ??= new Audio());
    p = s || select("#listen");
    I.src = qi[i] || "./audio/" + w(i)[2] + ".mp3";
    p == null || p.classList.add("playing");
    I.onended = () => (p == null ? undefined : p.classList.remove("playing"));
    I.play().catch((n) => {
      n.name !== "AbortError" && (p == null || p.classList.remove("playing"), W("读音暂时无法播放，请重试"));
    });
  }
  function O(i) {
    if (!o.fx) return;
    let s = (R ??= new Audio());
    s.src = Xi[i] || "./audio/fx/" + i + ".mp3";
    s.volume = 0.58;
    s.play().catch(() => {});
  }
  const ai = (i, s = "listen") =>
      '<button id="' + s + '" class="listen" aria-label="听生字读音">' + u("sound") + "</button>",
    _ = (i, s = false) => {
      let [I, , , n] = w(i);
      return n.replace(I, s ? '<i aria-label="空格"></i>' : "<strong>" + I + "</strong>");
    };
  function oi() {
    const i = Object.keys(o.win).length;
    [A(0, 80).filter((n) => D(n * 4).every((t) => o.win[t])).length, i].forEach((n, t) => {
      const l = t ? 320 : 80,
        L = select(t ? "#hzCount" : "#pyCount");
      L.innerHTML = "<strong>" + n + "</strong> / " + l;
      L.nextElementSibling.firstElementChild.style.width = (100 * n) / l + "%";
    });
    let I = Object.keys(o.wrong).length;
    select("#badge").hidden = !I;
    select("#badge").textContent = I;
    select("#sound").innerHTML = u(o.fx ? "sound" : "muted");
    select("#sound").setAttribute("aria-pressed", o.fx);
    select("#sound").title = o.fx ? "关闭音效" : "开启音效";
  }
  function zi() {
    const i = Y(),
      s = y(),
      [I, n] = w(i),
      t = h(),
      l =
        n.length > 5
          ? "long"
          : n.length === 5
            ? "med five"
            : n.length === 4
              ? "med"
              : n.length === 3
                ? "trio"
                : "";
    select(".hero").classList.toggle("compact", s === 2 || (s === 0 && n.length > 2));
    const L =
        s === 0
          ? '<span lang="zh-Latn-pinyin" class="py">' + n + "</span>"
          : ti(i) + (s === 2 ? '<span class="blank">' + _(i, true) + "</span>" : ""),
      C = ["看拼音，选词语", "看图片，选生字", "选个字，补全词语"][s];
    select("#task").innerHTML =
      '<div id="cue">' +
      C +
      '</div><div class="prompt ' +
      (s === 0 ? l : s === 2 ? "withWord " + (w(i)[3].length > 2 ? "three" : "") : "withPic") +
      '">' +
      L +
      ai(i) +
      "</div>";
    select("#listen").onclick = (d) => Q(i, d.currentTarget);
    select("#lv").textContent = m ? "退出复习" : "第 " + (t.l + 1) + " 关";
    select("#level").classList.toggle("review", !!m);
    F(".modes button").forEach((d) => d.setAttribute("aria-pressed", +d.dataset.mode === s));
  }
  function ii() {
    const i = h(),
      s = Y(),
      I = K();
    if (I) {
      const t = ["点词语，比较四声", "点词语，听读音", "点词语，听读音"][y()];
      select("#cue").textContent = t;
      y() === 2 && (select(".blank").innerHTML = _(s));
    }
    select("#choices").classList.toggle("answered", I);
    select("#choices").innerHTML = fi
      .map((t, l) => {
        let [L, C, , d] = w(t),
          S = i.bad.includes(t) && !I,
          J = s === t && I,
          Z =
            y() === 0 || I
              ? '<div class="pic ' +
                (t > 3 ? "old" : "") +
                '">' +
                ti(t) +
                '</div><span class="word">' +
                _(t) +
                "</span>"
              : '<span class="letter">' + L + "</span>";
        return (
          '<button class="card' +
          (S ? " miss" : "") +
          (J ? " hit" : "") +
          '" data-id="' +
          t +
          '" aria-label="' +
          "ABCD"[l] +
          " " +
          (y() && !I ? L : d) +
          (I ? " 点读 " + L + " " + C : "") +
          '"><span class="tag">' +
          (S ? u("close") : "ABCD"[l]) +
          "</span>" +
          Z +
          (I
            ? '<span class="tone">' +
              u("sound") +
              '<span class="py">' +
              C +
              "</span> " +
              ni[t % 4] +
              "</span>"
            : "") +
          (J ? '<span class="badgeOk">' + u("ok") + "</span>" : "") +
          "</button>"
        );
      })
      .join("");
    const n = select("#tip");
    n.classList.toggle("study", I);
    n.innerHTML = I ? u("pen") + "练写" + w(s)[0] : u("tip") + "提示";
    select("#next").innerHTML = (I ? (i.k === i.ids.length - 1 ? "看成绩" : "下一题") : "跳过") + u("arrow");
    select("#meter").innerHTML = I
      ? '<span class="success">' +
        u(i.marks[i.k] === 3 ? "notes" : "star") +
        ["", "答对啦！", "答对啦，记得复习", "已跳过"][i.marks[i.k]] +
        "</span>"
      : (i.ids.length <= 8
          ? '<span class="dots">' +
            i.ids
              .map(
                (t, l) =>
                  '<i class="' +
                  (l === i.k ? "now" : i.marks[l] === 1 ? "done" : i.marks[l] ? "later" : "") +
                  '"></i>',
              )
              .join("") +
            "</span>"
          : "") +
        "<span>" +
        (m ? "复习 " : "") +
        (i.k + 1) +
        " / " +
        i.ids.length +
        "</span>";
    oi();
  }
  function G(i = false) {
    E();
    W("");
    zi();
    const s = Y(),
      I = h();
    I.order || (I.order = i ? D(s) : Wi(D(s)));
    fi = I.order;
    ii();
    U();
  }
  function li() {
    let i = Y();
    o.wrong[i] = y();
    delete o.win[i];
    h().assist = true;
    U();
    oi();
  }
  function Ni(i, s) {
    let I = h(),
      n = Y();
    if (K()) {
      Q(i, s);
      return;
    }
    E();
    i !== n
      ? (I.bad.includes(i) || I.bad.push(i),
        li(),
        ii(),
        O("retry"),
        W(y() ? "再想想，点小喇叭听读音" : "“" + w(i)[0] + "”读 " + w(i)[1] + "，再试试！"))
      : (W(""),
        (I.marks[I.k] = I.assist ? 2 : 1),
        I.assist || ((o.win[n] = 1), delete o.wrong[n]),
        O("star"),
        ii(),
        U());
  }
  function Mi() {
    const i = h();
    if (
      (E(),
      W(""),
      K() || (li(), (i.marks[i.k] = 3), W("已加入错题本，稍后可以再练")),
      i.k === i.ids.length - 1)
    )
      return (ii(), vi());
    i.k++;
    i.order = null;
    i.assist = false;
    i.bad = [];
    O("sail");
    let s = i.marks[i.k - 1] === 3;
    G();
    s && W("已加入错题本，稍后可以再练");
  }
  function Di(i) {
    (!m && i === o.mode) || ((m = null), (o.mode = i), O("tap"), G());
  }
  function ei(i) {
    m = null;
    o.runs[o.mode] = Si(i, o.mode);
    v();
    O("tap");
    G();
  }
  function xi(i, s) {
    const I = i || Object.keys(o.wrong).map(Number);
    I.length &&
      ((m = {
        ids: I,
        modes: I.map((n) => s ?? o.wrong[n] ?? o.mode),
        k: 0,
        marks: [],
        bad: [],
        assist: false,
      }),
      v(),
      O("tap"),
      G());
  }
  function ki() {
    m = null;
    v();
    G();
  }
  select("#choices").onclick = (i) => {
    const s = i.target.closest("button");
    s && Ni(+s.dataset.id, s);
  };
  select("#next").onclick = Mi;
  select("#tip").onclick = () => (K() ? X(Y()) : Qi());
  select(".modes").onclick = (i) => {
    const s = i.target.closest("button");
    s && Di(+s.dataset.mode);
  };
  select("#level").onclick = () => (m ? ki() : gi());
  select("#book").onclick = () => Li(false);
  select("#errors").onclick = () => Li(true);
  select("#sound").onclick = () => {
    o.fx = !o.fx;
    o.fx || R == null || R.pause();
    oi();
    U();
    O("tap");
    W(o.fx ? "音效已开启" : "已关闭音效，仍可点读生字");
  };
  function B(i, s, I) {
    const n = select("#overlay");
    n.hidden && (($ = document.activeElement), document.body.classList.add("modalOpen"));
    E();
    W("");
    g == null || g();
    g = null;
    select("#title").textContent = i;
    select("#content").innerHTML = s;
    q = I || null;
    select("#back").hidden = !q;
    n.hidden = false;
    select("#content").scrollTop = 0;
    select("#close").focus({
      preventScroll: true,
    });
  }
  function v() {
    g == null || g();
    g = null;
    E();
    W("");
    select("#overlay").hidden = true;
    select("#content").innerHTML = "";
    document.body.classList.remove("modalOpen");
    $ == null ||
      $.focus({
        preventScroll: true,
      });
  }
  select("#close").onclick = v;
  select("#back").onclick = () => (q == null ? undefined : q());
  select("#overlay").onclick = (i) => {
    i.target === select("#overlay") && v();
  };
  document.addEventListener("keydown", (i) => {
    var I;
    if (!select("#overlay").hidden) {
      if ((i.key === "Escape" && (q ? q() : v()), i.key === "Tab")) {
        let n = F(".dialog button:not([hidden]):not(:disabled),.dialog input").filter((l) => l.offsetParent),
          t = n.indexOf(document.activeElement);
        ((t === 0 && i.shiftKey) || (t === n.length - 1 && !i.shiftKey)) &&
          (i.preventDefault(), n[i.shiftKey ? n.length - 1 : 0].focus());
      }
      return;
    }
    if (i.altKey || i.ctrlKey || i.metaKey || i.repeat) return;
    let s = "abcd".indexOf(i.key.toLowerCase());
    s < 0 && (s = "1234".indexOf(i.key));
    s >= 0 && ((I = F(".card")[s]) == null || I.click());
    i.key === "ArrowRight" && K() && Mi();
  });
  function Qi() {
    const i = Y(),
      s = i % 4;
    B(
      "小提示",
      '<div class="center hint"><div class="toneInfo"><div class="py">' +
        w(i)[1] +
        "</div>" +
        ai(i, "hintAudio") +
        '</div><svg class="chart" viewBox="0 0 122 66"><path stroke="#b7d9f5" stroke-dasharray="3 4" d="M0 9H122M0 21H122M0 33H122M0 45H122M0 57H122"/><path fill="none" stroke="#f88539" stroke-width="6" stroke-linecap="round" d="' +
        Hi[s] +
        '"/></svg><h3>' +
        ni[s] +
        " · " +
        Ti[s] +
        "</h3><p>" +
        (y() === 0 ? "注意词语中彩色字的读音。" : "看一看图，再听一遍读音。") +
        '</p><button id="more" class="soft">看看答案</button> <button class="primary" id="try">再试一次</button></div>',
    );
    select("#hintAudio").onclick = (I) => Q(i, I.currentTarget);
    y() === 0 &&
      (select(".hint p").insertAdjacentHTML(
        "afterend",
        '<div class="compare">' +
          D(i)
            .map(
              (I, n) =>
                '<button class="' +
                (i === I ? "wanted" : "") +
                '" data-say="' +
                I +
                '"><span class="py">' +
                w(I)[1] +
                "</span><span>" +
                ["一声平", "二声扬", "三声拐弯", "四声降"][n] +
                "</span></button>",
            )
            .join("") +
          "</div>",
      ),
      (select(".hint p").textContent = "点下面的拼音听四声，注意词里彩色字的读音。"),
      (select(".compare").onclick = (I) => {
        const n = I.target.closest("button");
        n && Q(+n.dataset.say, n);
      }));
    select("#try").onclick = v;
    select("#more").onclick = () => {
      li();
      X(i);
    };
  }
  function gi() {
    const i = h(),
      s = y();
    B(
      "选择关卡",
      '<p class="caption">每关 2 组拼音，8 个生字。选一个关卡开始吧！</p><div id="levels">' +
        A(0, 40)
          .map((t) => {
            let l = o.passed[s][t],
              L = i.l === t,
              C = [0, 4].map((d) => w(t * 8 + d)[2].slice(0, -1)).join(" · ");
            return (
              '<button class="lvCard ' +
              (L ? "current" : "") +
              '" data-level="' +
              t +
              '"><b>第 ' +
              (t + 1) +
              ' 关</b><span class="py">' +
              C +
              "</span><small>" +
              (l != null ? u("star") + l + "/8" : L ? "当前关卡" : "开始") +
              "</small></button>"
            );
          })
          .join("") +
        "</div>",
    );
    select("#levels").onclick = (t) => {
      let l = t.target.closest("button");
      if (l) {
        let L = +l.dataset.level;
        L === i.l && i.marks.length < 8 ? v() : ei(L);
      }
    };
    const I = select("#content"),
      n = select(".lvCard.current");
    n.offsetTop > I.clientHeight - 120 && (I.scrollTop = n.offsetTop - 90);
  }
  function Li(i = false, s = "", I = 0) {
    const n = i ? Object.keys(o.wrong).map(Number) : A(0, Ei);
    if (
      (B(
        (i ? "错题本" : "生字本") + " · " + n.length + " 字",
        n.length
          ? (i
              ? '<div class="reviewIntro"><p>独立答对后，生字会移出错题本。</p><button class="primary" id="revise">开始复习</button></div>'
              : '<label id="filter">' +
                u("search") +
                '<input type="search" id="find" placeholder="搜生字、词语或拼音" maxlength="20" autocomplete="off" aria-label="搜索生字"></label><p class="caption">每组四个字都答对，点亮一组拼音。点字可练笔顺。</p>') +
              '<div id="hits"></div>'
          : '<div class="center empty">' +
              u("star") +
              '<h3>错题本空空的</h3><p>答错、跳过或看过答案的字，会收在这里。</p><button id="resume" class="primary">继续学习</button></div>',
      ),
      !n.length)
    ) {
      select("#resume").onclick = v;
      return;
    }
    let t = n;
    function l() {
      var C;
      const L = (((C = select("#find")) == null ? undefined : C.value) || "").trim().toLowerCase();
      t = n.filter((d) => [...w(d)].some((S) => S.includes(L)));
      select("#hits").innerHTML =
        t
          .map(
            (d) =>
              '<button data-open="' +
              d +
              '" class="' +
              (o.win[d] ? "known" : "") +
              '"><span class="py">' +
              w(d)[1] +
              "</span><b>" +
              w(d)[0] +
              "</b>" +
              (o.win[d] ? u("ok") : "") +
              "</button>",
          )
          .join("") || '<p class="noResult">没找到这个字，换个词试试吧。</p>';
    }
    i
      ? (select("#revise").onclick = () => xi())
      : ((select("#find").value = s), (select("#find").oninput = l));
    l();
    select("#content").scrollTop = I;
    select("#hits").onclick = (L) => {
      var J;
      let C = L.target.closest("button");
      if (!C) return;
      const d = select("#content").scrollTop,
        S = ((J = select("#find")) == null ? undefined : J.value) || "";
      X(+C.dataset.open, () => Li(i, S, d), t);
    };
  }
  function vi() {
    const i = h(),
      s = i.ids.length,
      I = i.marks.filter((l) => l === 1).length,
      n = i.ids.filter((l, L) => i.marks[L] !== 1);
    if (!m) {
      const l = o.passed[y()];
      l[i.l] = Math.max(l[i.l] || 0, I);
    }
    U();
    const t = m ? "复习完成" : "第 " + (i.l + 1) + " 关完成";
    B(
      t,
      '<div class="center end"><div class="award">' +
        u("star") +
        u("star") +
        u("star") +
        "</div><h3>" +
        (I === s ? "全对，真棒！" : "完成啦，继续加油！") +
        "</h3><p>独立答对 <b>" +
        I +
        " / " +
        s +
        '</b> 题</p><div class="results">' +
        i.ids
          .map(
            (l, L) =>
              '<button data-study="' +
              l +
              '" class="' +
              (i.marks[L] === 1 ? "yes" : "again") +
              '">' +
              w(l)[0] +
              "</button>",
          )
          .join("") +
        "</div><p>" +
        (n.length ? "橙色字还需要练习，点字看笔顺。" : "点一个字，复习它的读音和笔顺。") +
        '</p><div class="resultActions">' +
        (n.length
          ? '<button id="repeat" class="soft">再练错题</button>'
          : m
            ? ""
            : '<button id="repeat" class="soft">再玩一次</button>') +
        '<button class="primary" id="advance">' +
        (m ? "返回练习" : i.l === 39 ? "选择关卡" : "下一关") +
        u("arrow") +
        "</button></div></div>",
    );
    O("crown");
    select("#advance").onclick = () => (m ? ki() : i.l === 39 ? gi() : ei(i.l + 1));
    select("#repeat") && (select("#repeat").onclick = () => (n.length ? xi(n) : ei(i.l)));
    select(".results").onclick = (l) => {
      let L = l.target.closest("button");
      L && X(+L.dataset.study, vi, i.ids);
    };
  }
  const V = {},
    Ji = {};
  function Ai(i) {
    const s = i >> 4;
    return wi.length
      ? Promise.resolve(wi[i])
      : (V[s] ||
          (V[s] = new Promise((I, n) => {
            let t = document.createElement("script");
            t.onload = () => {
              Ji[s] = window["learnGlyph" + s];
              t.remove();
              I();
            };
            t.onerror = () => {
              t.remove();
              delete V[s];
              n();
            };
            t.src = "./glyphs/g" + s + ".js";
            document.head.appendChild(t);
          })),
        V[s].then(() => Ji[s][i % 16]));
  }
  function X(i, s = null, I = D(i)) {
    const [n, t, , l] = w(i),
      L = I.indexOf(i);
    B(
      "生字练习",
      '<div class="study"><div class="model">' +
        ti(i) +
        '<div><div class="py">' +
        t +
        " · " +
        ni[i % 4] +
        '</div><div class="word">' +
        _(i) +
        "</div></div>" +
        ai(i, "readChar") +
        '</div><div class="switch"><button id="demo" aria-pressed="true">笔顺演示</button><button id="trace" aria-pressed="false">我来描红</button></div><div id="sheet"><svg class="grid" viewBox="0 0 100 100" aria-hidden="true"><path d="M0 50H100M50 0V100M0 0L100 100M0 100L100 0" stroke="#efada1" stroke-dasharray="2 2" stroke-width=".4"/></svg><svg id="ink" viewBox="0 0 1024 1024" aria-label="' +
        n +
        '的笔顺"></svg><canvas id="canvas" width="720" height="720" hidden aria-label="描红练习区"></canvas></div><p id="step">正在准备笔顺…</p><div class="strokeBtns"><button id="prevStep" class="soft">上一笔</button><button class="primary" id="play">' +
        u("pause") +
        '暂停</button><button id="nextStep" class="soft">下一笔</button></div><div class="drawBtns" hidden><button id="undo" class="soft">撤销一笔</button><button id="clear" class="soft">清空重写</button></div><div class="neighbors" ' +
        (I.length <= 1 ? "hidden" : "") +
        '><button id="prev">' +
        u("left") +
        '上个字</button><button id="after">下个字' +
        u("right") +
        "</button></div></div>",
      s,
    );
    let C = false,
      d,
      S = 0,
      J = false,
      Z = false,
      c = 0,
      z = null,
      T = [],
      si = -1;
    g = () => {
      C = true;
      cancelAnimationFrame(d);
    };
    select("#readChar").onclick = (r) => Q(i, r.currentTarget);
    select("#prev").onclick = () => X(I[(L + I.length - 1) % I.length], s, I);
    select("#after").onclick = () => X(I[(L + 1) % I.length], s, I);
    const j = select("#canvas"),
      M = j.getContext("2d");
    function P() {
      M.clearRect(0, 0, 720, 720);
      M.lineWidth = 20;
      M.lineCap = M.lineJoin = "round";
      M.strokeStyle = "#1c5aae";
      for (let r of T) {
        M.beginPath();
        M.moveTo(...r[0]);
        for (let x of r) M.lineTo(...x);
        M.stroke();
      }
    }
    function ui(r) {
      let x = j.getBoundingClientRect();
      return [((r.clientX - x.left) * 720) / x.width, ((r.clientY - x.top) * 720) / x.height];
    }
    j.onpointerdown = (r) => {
      !Z || z !== null || r.button !== 0 || ((z = r.pointerId), j.setPointerCapture(z), T.push([ui(r)]), P());
    };
    j.onpointermove = (r) => {
      r.pointerId === z && (T[T.length - 1].push(ui(r)), P());
    };
    j.onlostpointercapture = () => (z = null);
    select("#undo").onclick = () => {
      T.pop();
      P();
    };
    select("#clear").onclick = () => {
      T = [];
      P();
    };
    const N = select("#play"),
      di = select("#step"),
      Fi = select("#ink");
    F(".switch button,.strokeBtns button").forEach((r) => (r.disabled = true));
    Ai(i)
      .then(([r, x]) => {
        if (C) return;
        const k = r.length,
          Oi = x.map((a) => {
            let f = 0;
            for (let b = 1; b < a.length; b++) f += Math.hypot(a[b][0] - a[b - 1][0], a[b][1] - a[b - 1][1]);
            return Math.min(1300, 380 + f * 0.73);
          });
        Fi.innerHTML =
          '<g transform="translate(0 900) scale(1 -1)">' +
          r
            .map(
              (a, f) =>
                '<path class="stroke" d="' +
                a +
                '"/><clipPath id="cut' +
                f +
                '"><path d="' +
                a +
                '"/></clipPath><path class="writing" d="M' +
                x[f].map((b) => b.join(" ")).join("L") +
                '" clip-path="url(#cut' +
                f +
                ')" stroke="#f45a43" stroke-width="164" stroke-linecap="round" stroke-linejoin="round" fill="none" pathLength="1" stroke-dasharray="1 1"/>',
            )
            .join("") +
          "</g>";
        const Zi = F(".stroke"),
          ri = F(".writing");
        F(".switch button,.strokeBtns button").forEach((a) => (a.disabled = false));
        function ci() {
          let a = Math.floor(c);
          si !== a &&
            ((si = a),
            Zi.forEach((f, b) => {
              f.setAttribute("fill", Z ? "#f4b1ab" : b < a ? "#233854" : "#d1dbe6");
              ri[b].style.display = !Z && b === a ? "" : "none";
            }),
            (di.textContent = Z
              ? "照着浅红色的字，用手指或鼠标描一描"
              : (a === k ? "演示完成" : !J && !c ? "准备书写" : "第 " + (J || c !== a ? a + 1 : a) + " 笔") +
                " · 共 " +
                k +
                " 笔"),
            (select("#prevStep").disabled = !J && c <= 0),
            (select("#nextStep").disabled = a >= k));
          a < k && ri[a].setAttribute("stroke-dashoffset", 1 - Math.min(1, (c - a) * 1.19));
        }
        function mi(a) {
          if (!J || C) return;
          const f = Math.floor(c);
          c = Math.min(k, c + Math.max(0, Math.min(64, a - S)) / Oi[f]);
          S = a;
          ci();
          c >= k ? H(false) : (d = requestAnimationFrame(mi));
        }
        function H(a) {
          cancelAnimationFrame(d);
          a && c === k && (c = 0);
          J = a;
          si = -1;
          N.innerHTML = a
            ? u("pause") + "暂停"
            : c === k
              ? u("redo") + "重播"
              : u("play") + (c ? "继续" : "播放");
          ci();
          a && ((S = performance.now()), (d = requestAnimationFrame(mi)));
        }
        N.onclick = () => H(!J);
        select("#prevStep").onclick = () => {
          c = Math.max(0, Math.ceil(c) - 1);
          H(false);
        };
        select("#nextStep").onclick = () => {
          c = Math.min(k, Math.floor(c) + 1);
          H(false);
        };
        function Ci(a) {
          Z = a;
          j.hidden = !a;
          select(".strokeBtns").hidden = a;
          select(".drawBtns").hidden = !a;
          select("#demo").setAttribute("aria-pressed", !a);
          select("#trace").setAttribute("aria-pressed", a);
          c = 0;
          H(!a);
        }
        select("#trace").onclick = () => Ci(true);
        select("#demo").onclick = () => Ci(false);
        H(true);
      })
      .catch(() => {
        C ||
          ((di.textContent = "笔顺加载失败"),
          (N.disabled = false),
          (N.textContent = "重试"),
          (N.onclick = () => X(i, s, I)));
      });
  }
  G(!o.runs[o.mode].order && o.runs[o.mode].ids[0] === 0);
})();
