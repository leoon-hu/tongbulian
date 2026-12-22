"use strict";

(() => {
  const si = [
      [
        ["画龙", "点睛", "比喻在关键处加上精彩的一笔，让整体更生动。"],
        ["井底", "之蛙", "坐在井里看天的青蛙，比喻眼界狭窄的人。"],
        ["守株", "待兔", "守在树桩旁等兔子来撞，比喻不去努力，只想碰运气。"],
        ["亡羊", "补牢", "羊丢了再修羊圈，比喻出了问题及时补救，还不算晚。"],
        ["对牛", "弹琴", "比喻说话不看对象，对方根本听不懂。"],
        ["狐假", "虎威", "狐狸借老虎的威风吓人，比喻借别人的威势欺压人。"],
        ["画蛇", "添足", "蛇已经画好了还给它加脚，比喻多做了没必要的事，反而弄坏了。"],
        ["掩耳", "盗铃", "捂住自己的耳朵去偷铃，比喻自己欺骗自己。"],
        ["拔苗", "助长", "把禾苗往上拔来帮它生长，比喻急于求成反而有害。"],
        ["刻舟", "求剑", "在船上刻记号找掉进水里的剑，比喻拘泥旧办法，不知变通。"],
        ["一心", "一意", "心思集中在一件事上，没有别的念头。"],
        ["三心", "二意", "心思不专一，一会儿想这样，一会儿想那样。"],
        ["四面", "八方", "指周围各个方向或各个地方。"],
        ["五颜", "六色", "形容颜色很多，很好看。"],
        ["七上", "八下", "形容心里不安，像一会儿升起，一会儿落下。"],
        ["百发", "百中", "每次都命中目标，比喻很有把握。"],
        ["千军", "万马", "形容军队数目很多，声势浩大。"],
        ["千家", "万户", "形容有很多很多人家。"],
        ["一声", "不响", "一直没有说话，也没有发出声音。"],
        ["一模", "一样", "外表或样子完全相同。"],
        ["鸟语", "花香", "小鸟鸣叫，花儿飘香，形容春天的美好景象。"],
        ["风和", "日丽", "微风轻轻吹，阳光明亮，形容天气晴好。"],
        ["春暖", "花开", "春天气候暖和，各种花儿开放。"],
        ["山清", "水秀", "山水清丽秀美，形容自然风景好。"],
        ["冰天", "雪地", "到处是冰和雪，形容天气非常寒冷。"],
        ["万里", "无云", "辽阔的天空没有一片云，形容天气晴朗。"],
        ["春回", "大地", "春天重新来到，万物开始恢复生机。"],
        ["百花", "齐放", "许多花在同一时节开放，也比喻多种形式的事物一起发展。"],
        ["秋高", "气爽", "形容秋天天空晴朗，空气清新凉爽。"],
        ["草长", "莺飞", "小草生长，黄莺飞舞，描绘春天生机勃勃的景象。"],
        ["大惊", "小怪", "遇到平常的小事却表现得特别惊讶。"],
        ["自言", "自语", "自己跟自己说话。"],
        ["东张", "西望", "向这边看看，又向那边看看。"],
        ["手忙", "脚乱", "形容做事慌张，没有条理。"],
        ["欢天", "喜地", "形容非常欢喜。"],
        ["哈哈", "大笑", "张开嘴，发出响亮的笑声。"],
        ["目不", "转睛", "眼珠一动不动，形容看得特别专注。"],
        ["一动", "不动", "身体或物体静止着，丝毫没有移动。"],
        ["争先", "恐后", "争着往前，唯恐落在后面。"],
        ["成群", "结队", "许多人或动物聚在一起，组成一群群、一队队。"],
        ["昂首", "挺胸", "抬起头，挺起胸，形容精神饱满的样子。"],
        ["张牙", "舞爪", "露出牙齿，挥动爪子，形容凶猛或凶恶的样子。"],
        ["摇头", "晃脑", "脑袋左右摇动，常形容自得其乐的样子。"],
        ["蹑手", "蹑脚", "形容走路时动作很轻，尽量不发出声音。"],
        ["手舞", "足蹈", "两手挥舞，双脚跳动，形容高兴到了极点。"],
        ["大步", "流星", "形容步子迈得大，走得快。"],
        ["狼吞", "虎咽", "形容吃东西又猛又急。"],
        ["健步", "如飞", "步子轻快有力，走得非常快。"],
        ["东奔", "西跑", "形容到处奔走，十分忙碌。"],
        ["目瞪", "口呆", "眼睛直盯着，嘴巴张着，形容因惊讶而发愣的样子。"],
        ["迫不", "及待", "急迫得不能再等。"],
        ["恍然", "大悟", "一下子完全明白过来。"],
        ["津津", "有味", "形容特别有兴趣，或吃得很有滋味。"],
        ["依依", "不舍", "十分留恋，不愿意离开。"],
        ["小心", "翼翼", "形容举动十分谨慎，一点也不敢疏忽。"],
        ["安然", "无恙", "平平安安，没有受到损伤。"],
        ["豁然", "开朗", "眼前突然变得开阔明亮，也比喻思路一下子打开。"],
        ["心旷", "神怡", "心情舒畅，精神愉快。"],
        ["心花", "怒放", "心里像花儿盛开一样，形容非常高兴。"],
        ["垂头", "丧气", "低着头，没精神，形容因失望而情绪低落。"],
      ],
      [
        ["举头望明月", "低头思故乡", "唐·李白《静夜思》"],
        ["夜来风雨声", "花落知多少", "唐·孟浩然《春晓》"],
        ["欲穷千里目", "更上一层楼", "唐·王之涣《登鹳雀楼》"],
        ["白毛浮绿水", "红掌拨清波", "唐·骆宾王《咏鹅》"],
        ["谁知盘中餐", "粒粒皆辛苦", "唐·李绅《悯农（其二）》"],
        ["飞流直下三千尺", "疑是银河落九天", "唐·李白《望庐山瀑布》"],
        ["小荷才露尖尖角", "早有蜻蜓立上头", "宋·杨万里《小池》"],
        ["两岸青山相对出", "孤帆一片日边来", "唐·李白《望天门山》"],
        ["过江千尺浪", "入竹万竿斜", "唐·李峤《风》"],
        ["野火烧不尽", "春风吹又生", "唐·白居易《赋得古原草送别（节选）》"],
        ["不知细叶谁裁出", "二月春风似剪刀", "唐·贺知章《咏柳》"],
        ["谁言寸草心", "报得三春晖", "唐·孟郊《游子吟》"],
        ["窗含西岭千秋雪", "门泊东吴万里船", "唐·杜甫《绝句》"],
        ["接天莲叶无穷碧", "映日荷花别样红", "宋·杨万里《晓出净慈寺送林子方》"],
        ["春风又绿江南岸", "明月何时照我还", "宋·王安石《泊船瓜洲》"],
        ["儿童散学归来早", "忙趁东风放纸鸢", "清·高鼎《村居》"],
        ["停车坐爱枫林晚", "霜叶红于二月花", "唐·杜牧《山行》"],
        ["春色满园关不住", "一枝红杏出墙来", "宋·叶绍翁《游园不值》"],
        ["泥融飞燕子", "沙暖睡鸳鸯", "唐·杜甫《绝句》"],
        ["不解藏踪迹", "浮萍一道开", "唐·白居易《池上》"],
        ["春潮带雨晚来急", "野渡无人舟自横", "唐·韦应物《滁州西涧》"],
        ["姑苏城外寒山寺", "夜半钟声到客船", "唐·张继《枫桥夜泊》"],
        ["孤舟蓑笠翁", "独钓寒江雪", "唐·柳宗元《江雪》"],
        ["南朝四百八十寺", "多少楼台烟雨中", "唐·杜牧《江南春》"],
        ["日出江花红胜火", "春来江水绿如蓝", "唐·白居易《忆江南》"],
        ["晓看红湿处", "花重锦官城", "唐·杜甫《春夜喜雨》"],
        ["两岸猿声啼不住", "轻舟已过万重山", "唐·李白《早发白帝城》"],
        ["孤帆远影碧空尽", "唯见长江天际流", "唐·李白《黄鹤楼送孟浩然之广陵》"],
        ["四海无闲田", "农夫犹饿死", "唐·李绅《悯农（其一）》"],
        ["采得百花成蜜后", "为谁辛苦为谁甜", "唐·罗隐《蜂》"],
        ["只在此山中", "云深不知处", "唐·贾岛《寻隐者不遇》"],
        ["意欲捕鸣蝉", "忽然闭口立", "清·袁枚《所见》"],
        ["遥知不是雪", "为有暗香来", "宋·王安石《梅花》"],
        ["春去花还在", "人来鸟不惊", "佚名《画》"],
        ["借问酒家何处有", "牧童遥指杏花村", "唐·杜牧《清明》"],
        ["桃花潭水深千尺", "不及汪伦送我情", "唐·李白《赠汪伦》"],
        ["莫愁前路无知己", "天下谁人不识君", "唐·高适《别董大》"],
        ["遥知兄弟登高处", "遍插茱萸少一人", "唐·王维《九月九日忆山东兄弟》"],
        ["洛阳亲友如相问", "一片冰心在玉壶", "唐·王昌龄《芙蓉楼送辛渐》"],
        ["劝君更尽一杯酒", "西出阳关无故人", "唐·王维《送元二使安西》"],
        ["羌笛何须怨杨柳", "春风不度玉门关", "唐·王之涣《凉州词》"],
        ["醉卧沙场君莫笑", "古来征战几人回", "唐·王翰《凉州词》"],
        ["但使龙城飞将在", "不教胡马度阴山", "唐·王昌龄《出塞》"],
        ["桃花一簇开无主", "可爱深红爱浅红", "唐·杜甫《江畔独步寻花》"],
        ["遥望洞庭山水翠", "白银盘里一青螺", "唐·刘禹锡《望洞庭》"],
        ["如今直上银河去", "同到牵牛织女家", "唐·刘禹锡《浪淘沙（其一）》"],
        ["路人借问遥招手", "怕得鱼惊不应人", "唐·胡令能《小儿垂钓》"],
        ["君看一叶舟", "出没风波里", "宋·范仲淹《江上渔者》"],
        ["少壮不努力", "老大徒伤悲", "汉乐府《长歌行》"],
        ["千门万户曈曈日", "总把新桃换旧符", "宋·王安石《元日》"],
        ["欲把西湖比西子", "淡妆浓抹总相宜", "宋·苏轼《饮湖上初晴后雨》"],
        ["不识庐山真面目", "只缘身在此山中", "宋·苏轼《题西林壁》"],
        ["至今思项羽", "不肯过江东", "宋·李清照《夏日绝句》"],
        ["王师北定中原日", "家祭无忘告乃翁", "宋·陆游《示儿》"],
        ["问渠那得清如许", "为有源头活水来", "宋·朱熹《观书有感（其一）》"],
        ["暖风熏得游人醉", "直把杭州作汴州", "宋·林升《题临安邸》"],
        ["乡村四月闲人少", "才了蚕桑又插田", "宋·翁卷《乡村四月》"],
        ["不要人夸好颜色", "只留清气满乾坤", "元·王冕《墨梅》"],
        ["粉骨碎身浑不怕", "要留清白在人间", "明·于谦《石灰吟》"],
        ["千磨万击还坚劲", "任尔东西南北风", "清·郑燮《竹石》"],
      ],
      [
        ["静夜思", "李白", "唐·李白 · 举头望明月，低头思故乡。"],
        ["春晓", "孟浩然", "唐·孟浩然 · 夜来风雨声，花落知多少。"],
        ["咏柳", "贺知章", "唐·贺知章 · 不知细叶谁裁出，二月春风似剪刀。"],
        ["悯农", "李绅", "唐·李绅 · 谁知盘中餐，粒粒皆辛苦。"],
        ["江雪", "柳宗元", "唐·柳宗元 · 孤舟蓑笠翁，独钓寒江雪。"],
        ["山行", "杜牧", "唐·杜牧 · 停车坐爱枫林晚，霜叶红于二月花。"],
        ["赠汪伦", "李白", "唐·李白 · 桃花潭水深千尺，不及汪伦送我情。"],
        ["泊船瓜洲", "王安石", "宋·王安石 · 春风又绿江南岸，明月何时照我还。"],
        ["饮湖上初晴后雨", "苏轼", "宋·苏轼 · 欲把西湖比西子，淡妆浓抹总相宜。"],
        ["忆江南", "白居易", "唐·白居易 · 日出江花红胜火，春来江水绿如蓝。"],
        ["九月九日忆山东兄弟", "王维", "唐·王维 · 遥知兄弟登高处，遍插茱萸少一人。"],
        ["出塞", "王昌龄", "唐·王昌龄 · 但使龙城飞将在，不教胡马度阴山。"],
        ["望天门山", "李白", "唐·李白 · 两岸青山相对出，孤帆一片日边来。"],
        ["梅花", "王安石", "宋·王安石 · 遥知不是雪，为有暗香来。"],
        ["题西林壁", "苏轼", "宋·苏轼 · 不识庐山真面目，只缘身在此山中。"],
        ["池上", "白居易", "唐·白居易 · 不解藏踪迹，浮萍一道开。"],
        ["鹿柴", "王维", "唐·王维 · 返景入深林，复照青苔上。"],
        ["晓出净慈寺送林子方", "杨万里", "宋·杨万里 · 接天莲叶无穷碧，映日荷花别样红。"],
        ["望庐山瀑布", "李白", "唐·李白 · 飞流直下三千尺，疑是银河落九天。"],
        ["元日", "王安石", "宋·王安石 · 千门万户曈曈日，总把新桃换旧符。"],
        ["清明", "杜牧", "唐·杜牧 · 借问酒家何处有，牧童遥指杏花村。"],
        ["春夜喜雨", "杜甫", "唐·杜甫 · 晓看红湿处，花重锦官城。"],
        ["六月二十七日望湖楼醉书", "苏轼", "宋·苏轼 · 卷地风来忽吹散，望湖楼下水如天。"],
        ["塞下曲", "卢纶", "唐·卢纶 · 欲将轻骑逐，大雪满弓刀。"],
        ["早发白帝城", "李白", "唐·李白 · 两岸猿声啼不住，轻舟已过万重山。"],
        ["三衢道中", "曾几", "宋·曾几 · 绿阴不减来时路，添得黄鹂四五声。"],
        ["题临安邸", "林升", "宋·林升 · 暖风熏得游人醉，直把杭州作汴州。"],
        ["蜂", "罗隐", "唐·罗隐 · 采得百花成蜜后，为谁辛苦为谁甜。"],
        ["滁州西涧", "韦应物", "唐·韦应物 · 春潮带雨晚来急，野渡无人舟自横。"],
        ["村居", "高鼎", "清·高鼎 · 儿童散学归来早，忙趁东风放纸鸢。"],
        ["咏鹅", "骆宾王", "唐·骆宾王 · 白毛浮绿水，红掌拨清波。"],
        ["赋得古原草送别", "白居易", "唐·白居易 · 野火烧不尽，春风吹又生。"],
        ["墨梅", "王冕", "元·王冕 · 不要人夸好颜色，只留清气满乾坤。"],
        ["夏日绝句", "李清照", "宋·李清照 · 至今思项羽，不肯过江东。"],
        ["风", "李峤", "唐·李峤 · 过江千尺浪，入竹万竿斜。"],
        ["望洞庭", "刘禹锡", "唐·刘禹锡 · 遥望洞庭山水翠，白银盘里一青螺。"],
        ["江上渔者", "范仲淹", "宋·范仲淹 · 君看一叶舟，出没风波里。"],
        ["登鹳雀楼", "王之涣", "唐·王之涣 · 欲穷千里目，更上一层楼。"],
        ["寻隐者不遇", "贾岛", "唐·贾岛 · 只在此山中，云深不知处。"],
        ["小儿垂钓", "胡令能", "唐·胡令能 · 路人借问遥招手，怕得鱼惊不应人。"],
        ["乡村四月", "翁卷", "宋·翁卷 · 乡村四月闲人少，才了蚕桑又插田。"],
        ["游园不值", "叶绍翁", "宋·叶绍翁 · 春色满园关不住，一枝红杏出墙来。"],
        ["渔歌子", "张志和", "唐·张志和 · 西塞山前白鹭飞，桃花流水鳜鱼肥。"],
        ["枫桥夜泊", "张继", "唐·张继 · 姑苏城外寒山寺，夜半钟声到客船。"],
        ["示儿", "陆游", "宋·陆游 · 王师北定中原日，家祭无忘告乃翁。"],
        ["别董大", "高适", "唐·高适 · 莫愁前路无知己，天下谁人不识君。"],
        ["书湖阴先生壁", "王安石", "宋·王安石 · 一水护田将绿绕，两山排闼送青来。"],
        ["游子吟", "孟郊", "唐·孟郊 · 谁言寸草心，报得三春晖。"],
        ["江畔独步寻花", "杜甫", "唐·杜甫 · 桃花一簇开无主，可爱深红爱浅红。"],
        ["黄鹤楼送孟浩然之广陵", "李白", "唐·李白 · 孤帆远影碧空尽，唯见长江天际流。"],
        ["芙蓉楼送辛渐", "王昌龄", "唐·王昌龄 · 洛阳亲友如相问，一片冰心在玉壶。"],
        ["竹石", "郑燮", "清·郑燮 · 千磨万击还坚劲，任尔东西南北风。"],
        ["己亥杂诗", "龚自珍", "清·龚自珍 · 我劝天公重抖擞，不拘一格降人材。"],
        ["江南春", "杜牧", "唐·杜牧 · 南朝四百八十寺，多少楼台烟雨中。"],
        ["小池", "杨万里", "宋·杨万里 · 小荷才露尖尖角，早有蜻蜓立上头。"],
        ["早春呈水部张十八员外", "韩愈", "唐·韩愈 · 最是一年春好处，绝胜烟柳满皇都。"],
        ["石灰吟", "于谦", "明·于谦 · 粉骨碎身浑不怕，要留清白在人间。"],
        ["所见", "袁枚", "清·袁枚 · 意欲捕鸣蝉，忽然闭口立。"],
        ["送元二使安西", "王维", "唐·王维 · 劝君更尽一杯酒，西出阳关无故人。"],
        ["惠崇春江晚景", "苏轼", "宋·苏轼 · 蒌蒿满地芦芽短，正是河豚欲上时。"],
      ],
      [
        ["快乐", "开心", ""],
        ["美丽", "漂亮", ""],
        ["迅速", "快速", ""],
        ["仔细", "认真", ""],
        ["喜爱", "喜欢", ""],
        ["马上", "立刻", ""],
        ["宽广", "广阔", ""],
        ["温暖", "暖和", ""],
        ["安静", "宁静", ""],
        ["经常", "常常", ""],
        ["清楚", "明白", ""],
        ["伙伴", "同伴", ""],
        ["聪明", "聪慧", ""],
        ["美好", "美妙", ""],
        ["勇敢", "英勇", ""],
        ["渐渐", "慢慢", ""],
        ["忽然", "突然", ""],
        ["赶紧", "连忙", ""],
        ["忧愁", "苦恼", ""],
        ["茂盛", "茂密", ""],
        ["新奇", "新鲜", ""],
        ["珍贵", "宝贵", ""],
        ["注视", "凝视", ""],
        ["平常", "普通", ""],
        ["观赏", "欣赏", ""],
        ["保护", "爱护", ""],
        ["特别", "特殊", ""],
        ["激动", "兴奋", ""],
        ["宽阔", "开阔", ""],
        ["准备", "预备", ""],
        ["端详", "打量", ""],
        ["帮助", "协助", ""],
        ["寻找", "寻觅", ""],
        ["惊讶", "吃惊", ""],
        ["高大", "魁梧", ""],
        ["温和", "温柔", ""],
        ["梦想", "理想", ""],
        ["奇特", "独特", ""],
        ["寂静", "沉寂", ""],
        ["勤劳", "勤快", ""],
        ["用心", "专心", ""],
        ["赞美", "称赞", ""],
        ["仿佛", "好像", ""],
        ["准确", "精确", ""],
        ["著名", "有名", ""],
        ["本领", "本事", ""],
        ["隐藏", "躲藏", ""],
        ["展开", "舒展", ""],
        ["坚定", "坚决", ""],
        ["疼爱", "怜爱", ""],
        ["清晨", "早晨", ""],
        ["欢乐", "欢快", ""],
        ["艰难", "困难", ""],
        ["节省", "节约", ""],
        ["壮丽", "壮美", ""],
        ["啼叫", "鸣叫", ""],
        ["翠绿", "碧绿", ""],
        ["希望", "盼望", ""],
        ["良久", "许久", ""],
        ["繁忙", "忙碌", ""],
      ],
      [
        ["高大", "矮小", ""],
        ["白天", "黑夜", ""],
        ["开始", "结束", ""],
        ["上升", "下降", ""],
        ["快乐", "悲伤", ""],
        ["前进", "后退", ""],
        ["寒冷", "炎热", ""],
        ["美丽", "丑陋", ""],
        ["成功", "失败", ""],
        ["复杂", "简单", ""],
        ["宽阔", "狭窄", ""],
        ["轻松", "紧张", ""],
        ["安全", "危险", ""],
        ["安静", "喧闹", ""],
        ["认真", "马虎", ""],
        ["光明", "黑暗", ""],
        ["笔直", "弯曲", ""],
        ["保护", "破坏", ""],
        ["勇敢", "胆小", ""],
        ["整齐", "凌乱", ""],
        ["节约", "浪费", ""],
        ["诚实", "虚伪", ""],
        ["进步", "退步", ""],
        ["过去", "未来", ""],
        ["粗心", "细心", ""],
        ["高兴", "难过", ""],
        ["清楚", "模糊", ""],
        ["坚硬", "柔软", ""],
        ["容易", "困难", ""],
        ["干燥", "潮湿", ""],
        ["谦虚", "骄傲", ""],
        ["表扬", "批评", ""],
        ["勤劳", "懒惰", ""],
        ["团结", "分裂", ""],
        ["出现", "消失", ""],
        ["希望", "失望", ""],
        ["聪明", "愚笨", ""],
        ["贫穷", "富裕", ""],
        ["迅速", "缓慢", ""],
        ["热情", "冷淡", ""],
        ["坚强", "软弱", ""],
        ["新鲜", "腐烂", ""],
        ["陌生", "熟悉", ""],
        ["详细", "简略", ""],
        ["幼稚", "成熟", ""],
        ["承认", "否认", ""],
        ["赞成", "反对", ""],
        ["浅显", "深奥", ""],
        ["增加", "减少", ""],
        ["真实", "虚假", ""],
        ["丰收", "歉收", ""],
        ["暂时", "永久", ""],
        ["陈旧", "崭新", ""],
        ["清澈", "浑浊", ""],
        ["慌张", "镇定", ""],
        ["充实", "空虚", ""],
        ["集中", "分散", ""],
        ["果断", "犹豫", ""],
        ["朴素", "华丽", ""],
        ["严厉", "慈祥", ""],
      ],
    ],
    hi = {
      bubble: "audio/bubble.mp3?v=70b05be04c",
      count: "audio/count.mp3?v=b9abe8677a",
      go: "audio/go.mp3?v=6d796e7721",
      hint: "audio/hint.mp3?v=04f7c2ae39",
      miss: "audio/miss.mp3?v=62c5dbef23",
      r0: "audio/r0.mp3?v=af89420a9b",
      r1: "audio/r1.mp3?v=420aeba361",
      r10: "audio/r10.mp3?v=5ba47a1d49",
      r100: "audio/r100.mp3?v=040b840bfd",
      r101: "audio/r101.mp3?v=e7d5172d09",
      r102: "audio/r102.mp3?v=9c086c73ad",
      r103: "audio/r103.mp3?v=f12760745b",
      r104: "audio/r104.mp3?v=51d676b23c",
      r105: "audio/r105.mp3?v=7e983c0f9f",
      r106: "audio/r106.mp3?v=acebd542ee",
      r107: "audio/r107.mp3?v=752738a6e3",
      r108: "audio/r108.mp3?v=6cdccf94ed",
      r109: "audio/r109.mp3?v=20a4d9be42",
      r11: "audio/r11.mp3?v=d22e0aa88e",
      r110: "audio/r110.mp3?v=f6fa9aaab1",
      r111: "audio/r111.mp3?v=849c90a922",
      r112: "audio/r112.mp3?v=8d6c334b9c",
      r113: "audio/r113.mp3?v=0de6c48794",
      r114: "audio/r114.mp3?v=adda2cd500",
      r115: "audio/r115.mp3?v=e94873e6c5",
      r116: "audio/r116.mp3?v=50f0e64f15",
      r117: "audio/r117.mp3?v=7ff89b2ea4",
      r118: "audio/r118.mp3?v=7c52a0cd7c",
      r119: "audio/r119.mp3?v=326ba5d86a",
      r12: "audio/r12.mp3?v=d5b39d5dff",
      r120: "audio/r120.mp3?v=24d1f40682",
      r121: "audio/r121.mp3?v=8c0528ddda",
      r122: "audio/r122.mp3?v=6ef86e9473",
      r123: "audio/r123.mp3?v=a944396f42",
      r124: "audio/r124.mp3?v=54fc6ace47",
      r125: "audio/r125.mp3?v=f8098f37dd",
      r126: "audio/r126.mp3?v=63f93c3e76",
      r127: "audio/r127.mp3?v=452e18f768",
      r128: "audio/r128.mp3?v=73e7dd2ab6",
      r129: "audio/r129.mp3?v=f123facb93",
      r13: "audio/r13.mp3?v=bbb3ca4886",
      r130: "audio/r130.mp3?v=aa907ec29a",
      r131: "audio/r131.mp3?v=33e5fb62ee",
      r132: "audio/r132.mp3?v=e4e1cd2630",
      r133: "audio/r133.mp3?v=4fbdfeeb05",
      r134: "audio/r134.mp3?v=e17d85aea2",
      r135: "audio/r135.mp3?v=9ab044b4de",
      r136: "audio/r136.mp3?v=59179baed1",
      r137: "audio/r137.mp3?v=0669750988",
      r138: "audio/r138.mp3?v=c13347ac65",
      r139: "audio/r139.mp3?v=cf854e9402",
      r14: "audio/r14.mp3?v=a492203c31",
      r140: "audio/r140.mp3?v=6ed29071a4",
      r141: "audio/r141.mp3?v=72a20ef5f7",
      r142: "audio/r142.mp3?v=d09bff1b7a",
      r143: "audio/r143.mp3?v=58a623de58",
      r144: "audio/r144.mp3?v=e9de755a14",
      r145: "audio/r145.mp3?v=47d92317e2",
      r146: "audio/r146.mp3?v=8d770b76e5",
      r147: "audio/r147.mp3?v=3177f4ca1b",
      r148: "audio/r148.mp3?v=64515e24f6",
      r149: "audio/r149.mp3?v=ce4450c732",
      r15: "audio/r15.mp3?v=29520996d7",
      r150: "audio/r150.mp3?v=edde8f493e",
      r151: "audio/r151.mp3?v=73c21fee37",
      r152: "audio/r152.mp3?v=911d72b76b",
      r153: "audio/r153.mp3?v=821643c760",
      r154: "audio/r154.mp3?v=cdec08b42d",
      r155: "audio/r155.mp3?v=70f8b4e911",
      r156: "audio/r156.mp3?v=02a4567987",
      r157: "audio/r157.mp3?v=775f8fe9ac",
      r158: "audio/r158.mp3?v=240fb04f7f",
      r159: "audio/r159.mp3?v=405001cb43",
      r16: "audio/r16.mp3?v=d368aa3933",
      r160: "audio/r160.mp3?v=3cc3e0efbb",
      r161: "audio/r161.mp3?v=8ab1e7d42c",
      r162: "audio/r162.mp3?v=b7f036702d",
      r163: "audio/r163.mp3?v=bba07767ce",
      r164: "audio/r164.mp3?v=da4fa5ed26",
      r165: "audio/r165.mp3?v=34de77bcfa",
      r166: "audio/r166.mp3?v=1553ab47a0",
      r167: "audio/r167.mp3?v=da6186717c",
      r168: "audio/r168.mp3?v=ef110c3541",
      r169: "audio/r169.mp3?v=2756b8eaa5",
      r17: "audio/r17.mp3?v=d12199ee23",
      r170: "audio/r170.mp3?v=60df77b597",
      r171: "audio/r171.mp3?v=bb41f69658",
      r172: "audio/r172.mp3?v=890d38d828",
      r173: "audio/r173.mp3?v=fa40f4d741",
      r174: "audio/r174.mp3?v=52a5a28bca",
      r175: "audio/r175.mp3?v=25de90cb1d",
      r176: "audio/r176.mp3?v=621407f518",
      r177: "audio/r177.mp3?v=6f3453d8a3",
      r178: "audio/r178.mp3?v=45c7c9103a",
      r179: "audio/r179.mp3?v=6d25dce7ae",
      r18: "audio/r18.mp3?v=08efcd3e05",
      r180: "audio/r180.mp3?v=587dc2a6ff",
      r181: "audio/r181.mp3?v=8785904998",
      r182: "audio/r182.mp3?v=6af258303f",
      r183: "audio/r183.mp3?v=954d72e493",
      r184: "audio/r184.mp3?v=1e5115ac81",
      r185: "audio/r185.mp3?v=5e086fa817",
      r186: "audio/r186.mp3?v=60f1ca610b",
      r187: "audio/r187.mp3?v=0bbb78b7ad",
      r188: "audio/r188.mp3?v=a0d1bb09f0",
      r189: "audio/r189.mp3?v=d4f3630c71",
      r19: "audio/r19.mp3?v=d2d519cfd9",
      r190: "audio/r190.mp3?v=b55c90b534",
      r191: "audio/r191.mp3?v=2d6ead39cb",
      r192: "audio/r192.mp3?v=be811f437f",
      r193: "audio/r193.mp3?v=d8a8417067",
      r194: "audio/r194.mp3?v=7a6627fb1f",
      r195: "audio/r195.mp3?v=b46b208224",
      r196: "audio/r196.mp3?v=bd94c24a07",
      r197: "audio/r197.mp3?v=bfc9abc19a",
      r198: "audio/r198.mp3?v=cec14c0616",
      r199: "audio/r199.mp3?v=618298685d",
      r2: "audio/r2.mp3?v=6c930603b5",
      r20: "audio/r20.mp3?v=3b441d0482",
      r200: "audio/r200.mp3?v=5603e46bd1",
      r201: "audio/r201.mp3?v=b5ab240479",
      r202: "audio/r202.mp3?v=744b42de6b",
      r203: "audio/r203.mp3?v=b4d5d4e6a0",
      r204: "audio/r204.mp3?v=f6b41aa3aa",
      r205: "audio/r205.mp3?v=fdcc2952fe",
      r206: "audio/r206.mp3?v=b92b174e68",
      r207: "audio/r207.mp3?v=1a81ed7058",
      r208: "audio/r208.mp3?v=44e9ae86dd",
      r209: "audio/r209.mp3?v=575a884336",
      r21: "audio/r21.mp3?v=54e8432869",
      r210: "audio/r210.mp3?v=646470e25f",
      r211: "audio/r211.mp3?v=3418a17574",
      r212: "audio/r212.mp3?v=bae7f0f027",
      r213: "audio/r213.mp3?v=21d1c42aad",
      r214: "audio/r214.mp3?v=4ee159af37",
      r215: "audio/r215.mp3?v=04b6fcabdc",
      r216: "audio/r216.mp3?v=a8cddcc9fe",
      r217: "audio/r217.mp3?v=219c3042bb",
      r218: "audio/r218.mp3?v=e7bdf4dadf",
      r219: "audio/r219.mp3?v=26e55c14ab",
      r22: "audio/r22.mp3?v=79b23c132c",
      r220: "audio/r220.mp3?v=c0d2e3a508",
      r221: "audio/r221.mp3?v=7ed991ae81",
      r222: "audio/r222.mp3?v=9bcf9bbe08",
      r223: "audio/r223.mp3?v=508bd6c6d7",
      r224: "audio/r224.mp3?v=a43285721d",
      r225: "audio/r225.mp3?v=d71c0cbcd3",
      r226: "audio/r226.mp3?v=a8dbc07e55",
      r227: "audio/r227.mp3?v=dd85983428",
      r228: "audio/r228.mp3?v=6607075a20",
      r229: "audio/r229.mp3?v=0ce4877383",
      r23: "audio/r23.mp3?v=b50cf93565",
      r230: "audio/r230.mp3?v=5567832885",
      r231: "audio/r231.mp3?v=cf8555a00b",
      r232: "audio/r232.mp3?v=a5633e17fc",
      r233: "audio/r233.mp3?v=14eedc220f",
      r234: "audio/r234.mp3?v=9a945e547a",
      r235: "audio/r235.mp3?v=59ade6d902",
      r236: "audio/r236.mp3?v=1e83ede500",
      r237: "audio/r237.mp3?v=8f797f0eb3",
      r238: "audio/r238.mp3?v=b5456af4e9",
      r239: "audio/r239.mp3?v=965094f8aa",
      r24: "audio/r24.mp3?v=82ab518d11",
      r240: "audio/r240.mp3?v=3e3f3559cc",
      r241: "audio/r241.mp3?v=4d3d3bd521",
      r242: "audio/r242.mp3?v=2fcdc6b54e",
      r243: "audio/r243.mp3?v=1ded8fcdf3",
      r244: "audio/r244.mp3?v=3d4c10466f",
      r245: "audio/r245.mp3?v=1e78f3c142",
      r246: "audio/r246.mp3?v=5eab6e3dba",
      r247: "audio/r247.mp3?v=ff6ae94e72",
      r248: "audio/r248.mp3?v=bf5916e938",
      r249: "audio/r249.mp3?v=80da2f4cba",
      r25: "audio/r25.mp3?v=46e378187b",
      r250: "audio/r250.mp3?v=14a5a3be89",
      r251: "audio/r251.mp3?v=17c829500b",
      r252: "audio/r252.mp3?v=281d5bb628",
      r253: "audio/r253.mp3?v=8615f71b6e",
      r254: "audio/r254.mp3?v=2c77f000c5",
      r255: "audio/r255.mp3?v=6ac15064a7",
      r256: "audio/r256.mp3?v=a1ed36481b",
      r257: "audio/r257.mp3?v=26e2534c2b",
      r258: "audio/r258.mp3?v=71f0a0ed7c",
      r259: "audio/r259.mp3?v=025e7702e8",
      r26: "audio/r26.mp3?v=e79f06c3a3",
      r260: "audio/r260.mp3?v=89e2eb2945",
      r261: "audio/r261.mp3?v=b2e42b94a2",
      r262: "audio/r262.mp3?v=6fc80c18df",
      r263: "audio/r263.mp3?v=678f4da122",
      r264: "audio/r264.mp3?v=dc19a1d030",
      r265: "audio/r265.mp3?v=9aeea3d6ae",
      r266: "audio/r266.mp3?v=892b86bc70",
      r267: "audio/r267.mp3?v=321f38c5a5",
      r268: "audio/r268.mp3?v=c91a8367ae",
      r269: "audio/r269.mp3?v=edd8791fe9",
      r27: "audio/r27.mp3?v=d22e9b81f6",
      r270: "audio/r270.mp3?v=cb9b624daa",
      r271: "audio/r271.mp3?v=d7cb1a5fd7",
      r272: "audio/r272.mp3?v=9c75ccb76f",
      r273: "audio/r273.mp3?v=05a9e6c31c",
      r274: "audio/r274.mp3?v=960e858e5b",
      r275: "audio/r275.mp3?v=447456d46d",
      r276: "audio/r276.mp3?v=31d1781227",
      r277: "audio/r277.mp3?v=26ab468ba7",
      r278: "audio/r278.mp3?v=e2aecdda2c",
      r279: "audio/r279.mp3?v=35cad78156",
      r28: "audio/r28.mp3?v=b5a4f566d2",
      r280: "audio/r280.mp3?v=328d209ce8",
      r281: "audio/r281.mp3?v=fd1d62de3d",
      r282: "audio/r282.mp3?v=34dfef769e",
      r283: "audio/r283.mp3?v=fa9e5cb7f9",
      r284: "audio/r284.mp3?v=21d2458382",
      r285: "audio/r285.mp3?v=71030b29c3",
      r286: "audio/r286.mp3?v=d647d6c17e",
      r287: "audio/r287.mp3?v=9f9e8c1899",
      r288: "audio/r288.mp3?v=198736d26c",
      r289: "audio/r289.mp3?v=5397627efa",
      r29: "audio/r29.mp3?v=f958a51a32",
      r290: "audio/r290.mp3?v=c0c1642313",
      r291: "audio/r291.mp3?v=b92fc096ce",
      r292: "audio/r292.mp3?v=f93930bc46",
      r293: "audio/r293.mp3?v=7a5fffe518",
      r294: "audio/r294.mp3?v=2306f822ae",
      r295: "audio/r295.mp3?v=2fb40dccec",
      r296: "audio/r296.mp3?v=1b089f6a26",
      r297: "audio/r297.mp3?v=2b02f8ffdb",
      r298: "audio/r298.mp3?v=32bd9e205e",
      r299: "audio/r299.mp3?v=b2d71210be",
      r3: "audio/r3.mp3?v=1c1eb81667",
      r30: "audio/r30.mp3?v=b4509f8197",
      r31: "audio/r31.mp3?v=27d6484e4e",
      r32: "audio/r32.mp3?v=eeed6e98a8",
      r33: "audio/r33.mp3?v=47e9943a75",
      r34: "audio/r34.mp3?v=ceb7142a39",
      r35: "audio/r35.mp3?v=0dac79f292",
      r36: "audio/r36.mp3?v=194f110b33",
      r37: "audio/r37.mp3?v=bf9c621e6f",
      r38: "audio/r38.mp3?v=df82db131e",
      r39: "audio/r39.mp3?v=687cc07b09",
      r4: "audio/r4.mp3?v=5b0a1f3577",
      r40: "audio/r40.mp3?v=c5ede9fb72",
      r41: "audio/r41.mp3?v=2fad6b4592",
      r42: "audio/r42.mp3?v=7c2e10ed08",
      r43: "audio/r43.mp3?v=269f81550d",
      r44: "audio/r44.mp3?v=2e9f4da8cf",
      r45: "audio/r45.mp3?v=512b41c478",
      r46: "audio/r46.mp3?v=f969a1dfa4",
      r47: "audio/r47.mp3?v=1894f87b18",
      r48: "audio/r48.mp3?v=e9874af1fa",
      r49: "audio/r49.mp3?v=b5d3251d47",
      r5: "audio/r5.mp3?v=904f03a205",
      r50: "audio/r50.mp3?v=2e8afa1db2",
      r51: "audio/r51.mp3?v=92c40293af",
      r52: "audio/r52.mp3?v=ee3f16d297",
      r53: "audio/r53.mp3?v=51542d9751",
      r54: "audio/r54.mp3?v=4f7fe14cec",
      r55: "audio/r55.mp3?v=80a44d7d22",
      r56: "audio/r56.mp3?v=9298120afc",
      r57: "audio/r57.mp3?v=6706f4beb0",
      r58: "audio/r58.mp3?v=3fd21b200e",
      r59: "audio/r59.mp3?v=a431f2e1bb",
      r6: "audio/r6.mp3?v=9a4c6f7fe9",
      r60: "audio/r60.mp3?v=30f30026b2",
      r61: "audio/r61.mp3?v=dd7232e176",
      r62: "audio/r62.mp3?v=b85a8ac804",
      r63: "audio/r63.mp3?v=ca1e486211",
      r64: "audio/r64.mp3?v=5a4ffca456",
      r65: "audio/r65.mp3?v=29706fce7b",
      r66: "audio/r66.mp3?v=ecfc4f1987",
      r67: "audio/r67.mp3?v=c0e8d7544e",
      r68: "audio/r68.mp3?v=85124fd5aa",
      r69: "audio/r69.mp3?v=2b20f7d6da",
      r7: "audio/r7.mp3?v=86133ce336",
      r70: "audio/r70.mp3?v=ca34116879",
      r71: "audio/r71.mp3?v=b22ee62306",
      r72: "audio/r72.mp3?v=762455b324",
      r73: "audio/r73.mp3?v=037cd92caa",
      r74: "audio/r74.mp3?v=efc4191b9b",
      r75: "audio/r75.mp3?v=7626e05669",
      r76: "audio/r76.mp3?v=f1940b8fcd",
      r77: "audio/r77.mp3?v=d8c2d96127",
      r78: "audio/r78.mp3?v=ada7241afa",
      r79: "audio/r79.mp3?v=c24de7ee3a",
      r8: "audio/r8.mp3?v=1a48f99366",
      r80: "audio/r80.mp3?v=e6448cca5d",
      r81: "audio/r81.mp3?v=adb95abeff",
      r82: "audio/r82.mp3?v=f51701dbd8",
      r83: "audio/r83.mp3?v=170af7a70c",
      r84: "audio/r84.mp3?v=dcaa31c28b",
      r85: "audio/r85.mp3?v=9bfbd43377",
      r86: "audio/r86.mp3?v=2ec2ad1608",
      r87: "audio/r87.mp3?v=acb7e7c11c",
      r88: "audio/r88.mp3?v=ad41038b2e",
      r89: "audio/r89.mp3?v=3e437d6f85",
      r9: "audio/r9.mp3?v=6e3d35ac26",
      r90: "audio/r90.mp3?v=8378459ca3",
      r91: "audio/r91.mp3?v=138815b7bd",
      r92: "audio/r92.mp3?v=e8063cf8a7",
      r93: "audio/r93.mp3?v=a7037fcaaf",
      r94: "audio/r94.mp3?v=1e426b2b6d",
      r95: "audio/r95.mp3?v=c5e4cf5c5a",
      r96: "audio/r96.mp3?v=bba0d63080",
      r97: "audio/r97.mp3?v=6f5e90c2c4",
      r98: "audio/r98.mp3?v=e2bf9d4c65",
      r99: "audio/r99.mp3?v=9496446b0f",
      run: "audio/run.mp3?v=53709b8f22",
      select: "audio/select.mp3?v=c40cffcbe7",
      win: "audio/win.mp3?v=6113da50b8",
    },
    d = (i) => document.querySelector(i),
    M = (i) => [...document.querySelectorAll(i)],
    Fi = {
      book: '<path d="M12 6Q8 3 2 4.5v15Q8 18 12 21q4-3 10-1.5v-15Q16 3 12 6v15M5 9l4 .6M15 9.6l4-.6"/>',
      edit: '<path d="M12 4H5c-1 0-2 1-2 2v13c0 1 1 2 2 2h13a2 2 0 0 0 2-2v-7M16 4l4 4M8 16l4-1 10-10-3-3L9 12Z"/>',
      star: '<path fill="#ffca31" stroke="#e88a16" stroke-width="1.45" d="M11 3q1-2.2 2 0l2.5 5.1 5.5.8q2.2.3.6 1.9l-4.1 4 .98 5.6q.35 2-1.5.98L12 18.7 7 21.4q-2 1-1.5-1l1-5.6-4.1-4q-1.6-1.6.6-1.9l5.5-.8Z"/><path d="m11.8 6-2 4-3 .3" stroke="#fff1a2" stroke-width="1.7"/>',
      on: '<path d="M3 9v6h4l5 5V4L7 9Z" fill="currentColor"/><path d="M16 9q3 3 0 6m3-9q6 6 0 12"/>',
      off: '<path d="M3 9v6h4l5 5V4L7 9Z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      help: '<path d="M8 8a4 4 0 1 1 6.5 3.2Q12 12.6 12 15" stroke-width="3"/><circle cx="12" cy="19.2" r="1.55" fill="currentColor" stroke="none"/>',
      check: '<path d="m4 13 5 5L20 6" stroke-width="3.3"/>',
      play: '<path fill="currentColor" d="M5 4c0-1.8 1.6-2.4 3-1.6l13 8q1.9 1.6 0 3.2l-13 8c-1.4.8-3 .2-3-1.6Z" stroke="none"/>',
      duo: '<g fill="currentColor" stroke="none"><circle cx="9" cy="7.4" r="4.45"/><path d="M1 19q.4-6 8-6t8 6q0 2-2 2H3q-2 0-2-2M15 4a4 4 0 1 1 0 7q2-4 0-7M15 13q8-.8 9 5 0 2-2 2h-3q0-5-4-7"/></g>',
      close: '<path d="m5 5 14 14M19 5 5 19"/>',
      prev: '<path d="m15 5-7 7 7 7"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      grid: '<g stroke="none" fill="currentColor"><rect x="2" y="2" width="9" height="9" rx="2"/><rect x="13" y="2" width="9" height="9" rx="2"/><rect x="2" y="13" width="9" height="9" rx="2"/><rect x="13" y="13" width="9" height="9" rx="2"/></g>',
      home: '<path d="m2.5 11 9.5-8 9.5 8-2 .4V21H15v-7H9v7H4.5v-9.6Z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
      hint: '<path d="M9 16c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8ZM9 19h6M11 22h2"/>',
      pause: '<path d="M8 5v14m8-14v14" stroke-width="4.4"/>',
      replay: '<path d="M3 11a9 9 0 1 1 2.2 7M2 5v6h6"/>',
      file: '<path d="M4 3h16v18H4zM4 9h16M4 15h16M12 9v12"/>',
      download: '<path d="M12 3v12m5-5-5 5-5-5M3 16v5h18v-5"/>',
      plus: '<path d="M4 12h16M12 4v16"/>',
      flip: '<path d="M4 9a8 8 0 0 1 14-2l2 2m-5 0h5V4M20 15a8 8 0 0 1-14 2l-2-2m5 0H4v5"/>',
      flag: '<path d="M5 21V3q3-2 7 0t7 .5v10q-3 1-7-.5t-7 0"/>',
    };
  function L(i) {
    return (
      '<svg class="i i-' +
      i +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.15" aria-hidden="true">' +
      Fi[i] +
      "</svg>"
    );
  }
  M("[data-icon]").forEach((i) => (i.outerHTML = L(i.dataset.icon)));
  function h(i) {
    return String(i).replace(
      /[&<>"']/g,
      (e) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[e],
    );
  }
  function m(i, e, a = "", r = "", u = "") {
    return '<button class="' + a + '" data-a="' + i + '" data-n="' + r + '" ' + u + ">" + e + "</button>";
  }
  function li(i) {
    return '<span aria-hidden="true" class="item item' + i + '"></span>';
  }
  function Ci(i) {
    return (
      '<span class="stars" aria-label="' +
      i +
      '颗星">' +
      [0, 1, 2].map((e) => '<span class="' + (e < i ? "" : "gray") + '">' + L("star") + "</span>").join("") +
      "</span>"
    );
  }
  const Li = new TextEncoder(),
    ri = new TextDecoder();
  function gi(i) {
    let e = 4294967295;
    for (const a of i) {
      e ^= a;
      for (let r = 0; r < 8; r++) e = (e >>> 1) ^ (e & 1 ? 3988292384 : 0);
    }
    return (e ^ 4294967295) >>> 0;
  }
  function zi(i) {
    const e = [],
      a = [],
      r = (l, n = 2) => {
        const t = new Uint8Array(n);
        for (let I = 0; I < n; I++) t[I] = (l >>> (I * 8)) & 255;
        return t;
      };
    let u = 0,
      o = 0;
    for (const [l, n] of Object.entries(i)) {
      let t = Li.encode(n),
        I = Li.encode(l),
        O = t.length;
      const q = [r(20), r(0), r(0), r(0), r(33), r(gi(t), 4), r(O, 4), r(O, 4), r(I.length), r(0)];
      e.push(r(67324752, 4), ...q, I, t);
      a.push(r(33639248, 4), r(20), ...q, r(0), r(0), r(0), r(0, 4), r(u, 4), I);
      u += I.length + 30 + O;
      o += I.length + 46;
    }
    const s = Object.keys(i).length;
    return new Blob([...e, ...a, r(101010256, 4), r(0, 4), r(s), r(s), r(o, 4), r(u, 4), r(0)], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
  }
  function Ti(i) {
    const e = "http://schemas.openxmlformats.org/",
      a = e + "spreadsheetml/2006/main",
      r = e + "officeDocument/2006/relationships",
      u = e + "package/2006/relationships",
      o = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
      s = [["内容一", "内容二"], ...i]
        .map(
          (l, n) =>
            '<row r="' +
            (n + 1) +
            '">' +
            l
              .slice(0, 2)
              .map(
                (t, I) =>
                  '<c r="' +
                  (I ? "B" : "A") +
                  (n + 1) +
                  '" t="inlineStr"><is><t xml:space="preserve">' +
                  h(t) +
                  "</t></is></c>",
              )
              .join("") +
            "</row>",
        )
        .join("");
    return zi({
      "[Content_Types].xml":
        o +
        '<Types xmlns="' +
        e +
        'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
      "_rels/.rels":
        o +
        '<Relationships xmlns="' +
        u +
        '"><Relationship Id="rId1" Type="' +
        r +
        '/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      "xl/workbook.xml":
        o +
        '<workbook xmlns="' +
        a +
        '" xmlns:r="' +
        r +
        '"><sheets><sheet name="配对题库" sheetId="1" r:id="rId1"/></sheets></workbook>',
      "xl/_rels/workbook.xml.rels":
        o +
        '<Relationships xmlns="' +
        u +
        '"><Relationship Id="rId1" Type="' +
        r +
        '/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
      "xl/worksheets/sheet1.xml":
        o +
        '<worksheet xmlns="' +
        a +
        '"><cols><col min="1" max="2" width="38" customWidth="1"/></cols><sheetData>' +
        s +
        "</sheetData></worksheet>",
    });
  }
  function vi(i, e) {
    const a = URL.createObjectURL(Ti(i)),
      r = document.createElement("a");
    r.download = e.replace(/[\\/:*?"<>|]/g, "-") + ".xlsx";
    r.href = a;
    document.body.append(r);
    r.click();
    r.remove();
    setTimeout(() => URL.revokeObjectURL(a), 3e4);
  }
  async function Ei(i) {
    const e = new DataView(i),
      a = (b) => e.getUint16(b, true),
      r = (b) => e.getUint32(b, true);
    let u = i.byteLength - 22,
      o = new Map();
    for (; u >= 0 && u > i.byteLength - 65560 && r(u) !== 101010256;) u--;
    if (u < 0 || r(u) !== 101010256) throw Error("无法识别此表格，请另存为 .xlsx 再导入");
    let s = a(u + 10),
      l = r(u + 16);
    if (s > 2048) throw Error("工作簿太大，请单独保存第一张表");
    for (let b = 0; b < s; b++) {
      if (r(l) !== 33639248) throw Error("表格结构不完整");
      let v = ri.decode(new Uint8Array(i, l + 46, a(l + 28)));
      o.set(v, {
        m: a(l + 10),
        start: r(l + 42),
        size: r(l + 24),
        len: r(l + 20),
        crc: r(l + 16),
      });
      l += 46 + a(l + 28) + a(l + 30) + a(l + 32);
    }
    const n = (b, v) => [...b.getElementsByTagNameNS("*", v)];
    async function t(b) {
      const v = o.get(b);
      if (!v || v.size > 6e6) throw Error("请使用普通的两列 Excel 表格，第一张表需小于 6 MB");
      const k = v.start + 30 + a(v.start + 26) + a(v.start + 28);
      let g = new Uint8Array(i, k, v.len);
      if (v.m === 8) {
        let Z;
        try {
          Z = new Blob([g]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
        } catch {
          throw Error("浏览器无法解压此表格。请从 Excel 复制两列，在这里点“粘贴两列”。");
        }
        const H = new Uint8Array(v.size);
        let ii = 0;
        for (;;) {
          const U = await Z.read();
          if (U.done) break;
          if (ii + U.value.length > H.length) throw (Z.cancel(), Error("表格大小异常"));
          H.set(U.value, ii);
          ii += U.value.length;
        }
        g = H;
      } else if (v.m !== 0) throw Error("请使用没有密码保护的 .xlsx 文件");
      if (gi(g) !== v.crc) throw Error("表格校验失败");
      const T = ri.decode(g);
      if (/<!DOCTYPE/i.test(T)) throw Error("文件格式不支持");
      const A = new DOMParser().parseFromString(T, "application/xml");
      if (n(A, "parsererror").length) throw Error("文件内容不完整");
      return A;
    }
    let I = "xl/worksheets/sheet1.xml";
    if (o.has("xl/workbook.xml") && o.has("xl/_rels/workbook.xml.rels")) {
      let b = n(await t("xl/workbook.xml"), "sheet")[0],
        v =
          b?.getAttribute("r:id") ||
          b?.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id"),
        k = n(await t("xl/_rels/workbook.xml.rels"), "Relationship")
          .find((g) => g.getAttribute("Id") === v)
          ?.getAttribute("Target");
      k && (I = k.startsWith("/") ? k.slice(1) : "xl/" + k.replace(/^\.\//, ""));
    }
    const O = (b) =>
        n(b, "t")
          .filter((v) => v.parentNode.localName !== "rPh")
          .map((v) => v.textContent)
          .join(""),
      q = o.has("xl/sharedStrings.xml") ? n(await t("xl/sharedStrings.xml"), "si").map(O) : [],
      $ = n(await t(I), "row"),
      ci = [];
    for (const b of $) {
      const v = ["", ""];
      let k = 0;
      for (let g of n(b, "c")) {
        const T = g.getAttribute("r")?.replace(/[0-9]/g, ""),
          A = T ? ["A", "B"].indexOf(T) : k;
        if ((k++, A !== 0 && A !== 1)) continue;
        let Z = g.getAttribute("t"),
          H = n(g, "v")[0]?.textContent ?? "";
        if (n(g, "f").length || Z === "e") throw Error("请把公式和错误值换成文字后再导入");
        v[A] = Z === "inlineStr" ? O(g) : Z === "s" ? q[+H] || "" : H;
      }
      ci.push(v);
    }
    return ci;
  }
  function Oi(i) {
    if (((i = i.replace(/^\uFEFF/, "").trim()), !i)) return [];
    let e = i.split(/[\r\n]/)[0],
      a = ["	", "|", ",", "，", "；", ";"].find((l) => e.includes(l));
    if (!a) return i.split(/\r?\n/).map((l) => l.trim().split(/\s+/));
    const r = [];
    let u = [],
      o = "",
      s = false;
    for (let l = 0; l < i.length; l++) {
      const n = i[l];
      n === '"' && s && i[l + 1] === '"'
        ? ((o += '"'), l++)
        : n === '"' && (s || o === "")
          ? (s = !s)
          : !s &&
              (n === a ||
                n ===
                  `
` ||
                n === "\r")
            ? (u.push(o),
              (o = ""),
              n !== a &&
                (r.push(u),
                (u = []),
                n === "\r" &&
                  i[l + 1] ===
                    `
` &&
                  l++))
            : (o += n);
    }
    if (s) throw Error("有未闭合的引号，请检查后再试");
    u.push(o);
    r.push(u);
    return r;
  }
  const Pi = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function wi(i) {
    const e = i.slice();
    for (let a = e.length - 1; a >= 1; a--) {
      const r = Math.floor(Math.random() * (a + 1));
      [e[a], e[r]] = [e[r], e[a]];
    }
    return e;
  }
  function Q(i) {
    const e = Math.floor(i / 1e3);
    return String(Math.floor(e / 60)).padStart(2, "0") + ":" + String(e % 60).padStart(2, "0");
  }
  function ki(i) {
    const e = i.kind === 5 && i.rows.some((r) => r.slice(0, 2).some((u) => Array.from(u).length > 12)),
      a = K(i).slice(0, e ? 3 : 6);
    a.length === 1 &&
      a.push(...wi(i.rows.map((r, u) => u).filter((r) => !a.includes(r))).slice(0, e ? 1 : 3));
    return a;
  }
  function yi(i, e = false) {
    if (Pi || !i.animate) return;
    const a = i.getBoundingClientRect();
    for (let r = 0; r < (e ? 58 : 10); r++) {
      const u = document.createElement("span"),
        o = Math.random() * Math.PI * 2,
        s = 25 + Math.random() * 60;
      u.className = r % 2 ? "spark" : "spark dot";
      u.style.cssText =
        "left:" +
        (e ? Math.random() * innerWidth : a.left + a.width / 2) +
        "px;top:" +
        (e ? -14 : a.top + a.height / 2) +
        "px;background:" +
        ["#ffa724", "#ffe64b", "#26dfab", "#ff817f", "#4bdcff"][r % 5];
      d("#particles").append(u);
      const l = e ? (Math.random() - 0.5) * 240 : Math.cos(o) * s,
        n = e ? innerHeight + 70 : Math.sin(o) * s;
      u.animate(
        [
          {
            transform: "scale(.8)",
          },
          {
            opacity: 1,
            offset: 0.63,
          },
          {
            transform: "translate(" + l + "px," + n + "px) rotate(390deg) scale(.8)",
            opacity: 0,
          },
        ],
        {
          duration: e ? 1200 + Math.random() * 1e3 : 510,
          delay: e ? Math.random() * 340 : 0,
          easing: e ? "ease-in" : "ease-out",
          fill: "both",
        },
      ).onfinish = () => u.remove();
    }
  }
  function Ui(i, e, a) {
    const r = i.ids.flatMap((t) => i.d.rows[t].slice(0, 2)),
      o = Math.max(...r.map((t) => Array.from(t).length)) > 4 || i.d.kind === 1 || i.d.kind === 2,
      l = wi(
        i.ids.flatMap((t) =>
          [0, 1].map((I) => ({
            i: t,
            side: I,
          })),
        ),
      )
        .map(({ i: t, side: I }, O) =>
          m(
            "card",
            "<span>" + h(i.d.rows[t][I]) + "</span>",
            "tile " + (I ? "jade" : "cream"),
            t,
            'data-side="' + I + '" data-player="' + a + '"',
          ),
        )
        .join(""),
      n = i.vs;
    return (
      '<section class="player p' +
      a +
      (n && i.flipped && !a ? " flipped" : "") +
      '" data-k="' +
      a +
      '"><div class="phead"><b>' +
      (n ? (a ? "蓝队" : "红队") : L("flag") + "配对进度") +
      '</b><div class="gauge"><div></div></div><strong>0 / ' +
      i.ids.length +
      '</strong></div><div class="board ' +
      (o ? "deep" : "") +
      " n" +
      i.ids.length +
      '" style="--pairs:' +
      i.ids.length +
      '">' +
      l +
      "</div>" +
      (n
        ? ""
        : '<div class="statusline"><div class="report" role="status">' +
          h(Bi[i.d.kind]) +
          "</div>" +
          m("hint", L("hint") + "提示", "hint") +
          "</div>") +
      "</section>"
    );
  }
  function Si() {
    M(".tile span").forEach((i) => {
      const e = i.parentElement;
      if (!e.clientWidth) return;
      let a = Math.min(36, Math.floor(e.clientHeight * 0.48), Math.max(16, Math.round(e.clientWidth * 0.23)));
      const r = Array.from(i.textContent).length;
      if (r >= 4 && r <= 12) {
        const u = Math.floor((e.clientWidth - 8) / (r * 1.035));
        u >= 14 && r <= 7
          ? (a = Math.min(a, u))
          : (a = Math.min(a, Math.floor((e.clientWidth - 8) / (Math.ceil(r / 2) * 1.03))));
      }
      for (
        a = Math.max(10, a), i.style.fontSize = a + "px";
        a > 10 && (i.scrollHeight > e.clientHeight - 6 || i.scrollWidth > e.clientWidth - 6);
      )
        i.style.fontSize = --a + "px";
    });
  }
  function F(i, e, a = false, r = null, u = false) {
    f && clearInterval(f.timer);
    z();
    ti();
    const o = r || x(i)[e];
    if (!o?.length) return Ii();
    const s = (f = {
      d: i,
      lv: e,
      vs: a,
      review: !!r,
      ids: o,
      flipped: u,
      phase: a ? "ready" : "play",
      start: performance.now(),
      acc: 0,
      used: 0,
      errors: 0,
      fail: new Set(),
      hints: 0,
      players: Array.from(
        {
          length: a ? 2 : 1,
        },
        () => ({
          sel: null,
          done: 0,
          left: o.slice(),
          chain: 0,
          max: 0,
          lock: false,
        }),
      ),
    });
    Yi.hidden = true;
    E.hidden = false;
    const l = o.some((t) => i.rows[t].slice(0, 2).some((I) => Array.from(I).length > 12));
    d("#app").className = "playing" + (a ? " duel" : "") + (l ? " essay" : "");
    const n = r ? "错题复习" : a ? "双人对战" : "第 " + (e + 1) + " 关";
    E.innerHTML =
      '<header class="gameTop"><div>' +
      m("exit", L("home"), "circle", "", 'aria-label="返回首页"') +
      m("sound", "", "circle", "", 'aria-label="切换音效"') +
      '</div><div class="gameTitle"><strong>' +
      h(i.name) +
      "</strong><span>" +
      n +
      '</span></div><div>' +
      m("pause", L("pause"), "circle", "", 'aria-label="暂停"') +
      '</div></header><div class="arenas">' +
      s.players.map((t, I) => Ui(s, t, I)).join("") +
      "</div>" +
      (a ? '<div class="pkfooter">' + m("flip", L("flip") + "翻转红队", "paper") + "</div>" : "") +
      '<div id="countIn" hidden></div>';
    mi();
    Si();
    window.scrollTo(0, 0);
    a ? ji(s) : w("go");
  }
  function ji(i) {
    const e = d("#countIn");
    e.hidden = false;
    i.phase = "ready";
    const a = (i.round = (i.round || 0) + 1);
    function r(u) {
      if (!(f !== i || i.phase !== "ready" || i.round !== a)) {
        if (!u) {
          e.hidden = true;
          i.phase = "play";
          i.start = performance.now();
          w("go");
          return;
        }
        w("count");
        e.innerHTML = "<span>" + u + "</span><b>准备对战</b>";
        setTimeout(() => r(u - 1), 750);
      }
    }
    r(3);
  }
  function G(i = false) {
    const e = f;
    !e ||
      !["play", "ready"].includes(e.phase) ||
      (e.phase === "play" ? (e.acc += performance.now() - e.start) : (e.wasReady = true),
      (e.phase = "pause"),
      Y(
        "pause",
        i ? "要离开本局吗？" : "休息一下",
        '<div class="center pauseBox">' +
          li(e.d.kind) +
          "<p>" +
          (i ? "本局还没完成，退出后需要重新开始。" : "歇一歇，准备好了再继续。") +
          "</p>" +
          m("resume", L("play") + "继续游戏", "primary full") +
          m("again", L("replay") + "重新开始", "plain full") +
          m("home", L("home") + "返回首页", "plain full") +
          "</div>",
        "narrow",
      ));
  }
  function xi() {
    const i = f;
    z();
    i.wasReady ? ((i.wasReady = false), ji(i)) : ((i.start = performance.now()), (i.phase = "play"));
  }
  function qi(i, e) {
    if (i.vs) return;
    const a = i.d.id;
    e.forEach((r) => i.fail.add(r));
    c.mist[a] = [...new Set([...K(i.d), ...e])];
    D();
  }
  function Ji() {
    M(".glow").forEach((i) => i.classList.remove("glow"));
  }
  function Qi() {
    const i = f;
    if (!i || i.phase !== "play" || i.vs) return;
    const e = i.players[0];
    if (!e.left.length || e.lock) return;
    Ji();
    let a = e.sel ? +e.sel.dataset.n : e.left[0];
    e.left.includes(a) || (a = e.left[0]);
    const r = i.d.rows[a];
    for (let u = 0; u < 2; u++) {
      const o = M(".tile:not(:disabled)").find((s) => +s.dataset.side === u && s.textContent === r[u]);
      o && o.classList.add("glow");
    }
    qi(i, [a]);
    i.hints++;
    w("hint");
    d(".report").textContent = "找找两张闪光的卡片";
  }
  function Ki(i) {
    const e = f,
      a = +i.dataset.player,
      r = e?.players[a];
    if (!r || r.lock || e.phase !== "play" || i.disabled) return;
    const u = i.closest(".player"),
      o = r.sel;
    if ((o?.classList.remove("selected"), !o || o.dataset.side === i.dataset.side)) {
      r.sel = i === o ? null : i;
      r.sel?.classList.add("selected");
      w("select");
      return;
    }
    r.sel = null;
    Ji();
    const s = o.dataset.side === "0" ? [o, i] : [i, o],
      l = r.left.find((n) => e.d.rows[n][0] === s[0].textContent && e.d.rows[n][1] === s[1].textContent);
    if (l === undefined) {
      r.lock = true;
      r.chain = 0;
      e.errors++;
      const n = s.map((t, I) => r.left.find((O) => e.d.rows[O][I] === t.textContent));
      qi(e, n);
      w("miss");
      s.forEach((t) => t.classList.add("bad"));
      e.vs || (d(".report").textContent = "这两张不匹配，再试一次！");
      setTimeout(() => {
        s.forEach((t) => t.classList.remove("bad"));
        r.lock = false;
      }, 360);
      return;
    }
    r.done++;
    r.chain++;
    r.max = Math.max(r.max, r.chain);
    r.left = r.left.filter((n) => n !== l);
    for (const n of s) ((n.disabled = true), yi(n), n.classList.add("gone"));
    if (
      ((u.querySelector(".gauge div").style.width = (r.done / e.ids.length) * 100 + "%"),
      (u.querySelector(".phead strong").textContent = r.done + " / " + e.ids.length),
      w(r.chain > 1 ? "run" : "bubble"),
      !e.vs)
    ) {
      e.fail.has(l) || ((c.mist[e.d.id] = K(e.d).filter((I) => I !== l)), D());
      const [n, t] = e.d.rows[l];
      d(".report").textContent =
        (r.chain > 1 ? r.chain + " 连击！" : "配对成功！") + (e.d.kind === 0 ? n + t : "");
    }
    r.left.length || Gi(e, a);
  }
  function Gi(i, e) {
    i.phase = "done";
    i.used = i.acc + performance.now() - i.start;
    clearInterval(i.timer);
    const a = 1 + +!i.errors + +!i.hints,
      r = i.d,
      u = i.lv;
    if (!i.vs && !i.review) {
      const o = B(r, u);
      c.scores[r.id] || (c.scores[r.id] = {});
      c.scores[r.id][u] = [Math.max(a, o[0])];
      c.step[r.id] = Math.min(x(r).length - 1, u + 1);
      D();
    }
    setTimeout(() => {
      if (f !== i) return;
      const o = x(r).every((q, $) => B(r, $)[0] > 0),
        s = i.vs
          ? e
            ? "蓝队获胜！"
            : "红队获胜！"
          : i.review
            ? "复习完成！"
            : o
              ? "全部通关！"
              : a === 3
                ? "完美通关！"
                : "闯关成功！",
        l = i.vs
          ? '<p class="pkresult">红队 ' + i.players[0].done + " ︰ " + i.players[1].done + " 蓝队</p>"
          : '<div class="grade">' + Ci(a) + "</div>",
        n =
          '<p class="stat">' +
          h(r.name) +
          (i.vs ? "" : " · 最长 " + i.players[0].max + " 连击") +
          "</p>",
        t = i.review ? K(r).length : u < x(r).length - 1,
        I = i.vs
          ? m("again", "再战一局", "primary")
          : t
            ? m("next", i.review ? "继续复习" : "下一关" + L("next"), "primary")
            : m("home", "返回首页", "primary"),
        O = i.ids.map((q) => Xi(r, q, false, i.fail.has(q))).join("");
      Y(
        "end",
        s,
        l +
          n +
          '<div class="endBtns">' +
          (i.vs || (!t && !i.review && o)
            ? m(i.vs ? "home" : "again", i.vs ? "返回首页" : "再玩一次", "plain")
            : m("again", "再玩一次", "plain")) +
          I +
          '</div><div class="row recap"><h3>本局回顾</h3><small>' +
          (i.fail.size ? "浅橙色标出了需复习的题" : r.kind !== 5 ? "点喇叭听读音" : "") +
          "</small></div>" +
          O +
          (t && !i.vs ? m("home", "返回首页", "plain full") : ""),
      );
      w("win");
      yi(S, true);
    }, 440);
  }
  function Ni(i, e, a) {
    const r = f;
    switch (i) {
      case "pause":
        G();
        break;
      case "exit":
        G(true);
        break;
      case "hint":
        Qi();
        break;
      case "resume":
        xi();
        break;
      case "home":
        Ii();
        break;
      case "flip":
        r.flipped = !r.flipped;
        d(".p0").classList.toggle("flipped", r.flipped);
        a.innerHTML = L("flip") + (r.flipped ? "恢复方向" : "翻转红队");
        break;
      case "again":
        F(r.d, r.lv, r.vs, r.review ? r.ids : null, r.flipped);
        break;
      case "next":
        r.review ? F(r.d, 0, false, ki(r.d)) : F(r.d, r.lv + 1);
        break;
    }
  }
  const Yi = d("#hall"),
    E = d("#game"),
    ai = d("#layer"),
    S = d("#sheet"),
    _ = ["启蒙成语", "诗词名句", "高阶文豪", "近义词", "反义词", "自建题库"],
    Ri = ["拼成完整成语", "接上下一句", "作品配作者", "找到相近词", "找到相反词", "自由配对"],
    Bi = [
      "把两张卡拼成一个四字成语",
      "把诗词的上句和下句配成一对",
      "把作品名与作者配成一对",
      "找出意思相近的两个词",
      "找出意思相反的两个词",
      "找出老师设置的配对",
    ];
  let W = [],
    c = {
      sound: true,
      id: "0",
      scores: {},
      step: {},
      mist: {},
    },
    C = "",
    fi,
    ui,
    y,
    X = [],
    f = null,
    p = null,
    bi = false;
  function Zi(i) {
    try {
      return JSON.parse(localStorage.getItem("tbl-bamboo1-" + i));
    } catch {
      return null;
    }
  }
  const Wi = Zi("sets");
  Array.isArray(Wi) && (W = Wi);
  Object.assign(c, Zi("save") || {});
  function ni(i, e) {
    try {
      localStorage.setItem("tbl-bamboo1-" + i, JSON.stringify(e));
      return true;
    } catch {
      return false;
    }
  }
  function D() {
    !ni("save", c) && !bi && ((bi = true), j("本机存储不可用，进度只在本次打开时保留"));
  }
  function j(i) {
    clearTimeout(fi);
    const e = d("#toast");
    e.hidden = false;
    e.textContent = i;
    fi = setTimeout(() => (e.hidden = true), 2350);
  }
  function ti() {
    X.forEach((i) => i.pause());
    X = [];
    y && y.pause();
  }
  function w(i) {
    if (!c.sound) return;
    const e = new Audio(hi[i]);
    e.volume = i === "select" ? 0.34 : 0.56;
    X = X.filter((a) => !a.paused && !a.ended);
    X.length >= 6 && X.shift().pause();
    X.push(e);
    e.play().catch(() => {});
  }
  function Vi(i) {
    y && y.pause();
    y = new Audio(hi["r" + i]);
    y.onended = () => M(".speaking").forEach((e) => e.classList.remove("speaking"));
    y.play().catch((e) => {
      e.name !== "AbortError" && j("朗读未能播放，请检查音频文件");
    });
  }
  function mi() {
    M('[data-a="sound"]').forEach((i) => {
      i.innerHTML = L(c.sound ? "on" : "off");
      i.setAttribute("aria-pressed", String(c.sound));
      i.title = c.sound ? "关闭音效" : "开启音效";
    });
  }
  function N() {
    return [
      ...si.map((i, e) => ({
        id: String(e),
        name: _[e],
        rows: i,
        kind: e,
      })),
      ...W.map((i) => ({
        ...i,
        kind: 5,
      })),
    ];
  }
  function J(i = c.id) {
    return N().find((e) => e.id === i) || N()[0];
  }
  function x(i) {
    let a =
        i.kind === 5 && i.rows.some((o) => o.slice(0, 2).some((s) => Array.from(s).length > 12))
          ? Math.floor(i.rows.length / 2)
          : Math.ceil(i.rows.length / 6),
      r = [],
      u = 0;
    for (let o = a; o > 0; o--) {
      const s = Math.ceil((i.rows.length - u) / o);
      r.push(
        Array.from(
          {
            length: s,
          },
          (l, n) => u + n,
        ),
      );
      u += s;
    }
    return r;
  }
  function R(i) {
    return Math.max(0, Math.min(c.step[i.id] || 0, x(i).length - 1));
  }
  function B(i, e) {
    return c.scores[i.id]?.[e] || [0, 0];
  }
  function K(i) {
    return (c.mist[i.id] || []).filter((e) => i.rows[e]);
  }
  function Y(i, e, a, r = "", u = true) {
    ai.hidden &&
      ((ui = document.activeElement), (ai.hidden = false), document.body.classList.add("dialogOpen"));
    C = i;
    S.className = r;
    S.innerHTML =
      '<div class="sheetTop"><h2 id="dlgtitle">' +
      h(e) +
      "</h2>" +
      (u ? m("close", L("close"), "xbtn", "", 'aria-label="关闭"') : "") +
      "</div>" +
      a;
    S.scrollTop = 0;
    S.focus({
      preventScroll: true,
    });
  }
  function z() {
    y && y.pause();
    ai.hidden = true;
    C = "";
    S.innerHTML = "";
    document.body.classList.remove("dialogOpen");
    ui?.isConnected &&
      ui.focus({
        preventScroll: true,
      });
  }
  function P() {
    const i = J();
    c.id = i.id;
    const e = x(i),
      a = R(i),
      r = N().reduce((o, s) => o + K(s).length, 0);
    d("#red").hidden = !r;
    d("#red").textContent = r > 99 ? "99+" : r;
    d("#banks").innerHTML = _.map((o, s) => {
      const l = i.kind === s,
        n = s === 5 && W.length ? W.length + " 个题库" : Ri[s];
      return m(
        "bank",
        li(s) +
          '<span class="labels"><b>' +
          o +
          "</b><small>" +
          n +
          "</small></span>" +
          (l ? '<span class="chosen">' + L("check") + "</span>" : ""),
        "bank b" + s,
        s,
        'aria-pressed="' + l + '"',
      );
    }).join("");
    const u = e.reduce((o, s, l) => o + B(i, l)[0], 0);
    d("#progress").innerHTML =
      '<div class="collected">' +
      L("star") +
      "<b>" +
      u +
      "</b> / " +
      e.length * 3 +
      "</div>" +
      m(
        "levels",
        L("flag") +
          "<span>" +
          (i.kind === 5 ? h(i.name) + " · " : "") +
          "第 " +
          (a + 1) +
          " 关</span>" +
          L("next"),
        "levelpick",
      ) +
      '<span class="units">' +
      e[a].length +
      " 对卡片</span>";
    mi();
  }
  function _i() {
    const i = J();
    Y(
      "levels",
      i.name,
      '<p class="center muted">选择关卡 · 共 ' +
        x(i).length +
        ' 关</p><div class="levels">' +
        x(i)
          .map((e, a) => {
            const r = B(i, a);
            return m(
              "choose",
              "<b>第 " +
                (a + 1) +
                " 关</b>" +
                Ci(r[0]) +
                "<small>" +
                e.length +
                " 对卡片" +
                "</small>",
              a === R(i) ? "at" : "",
              a,
            );
          })
          .join("") +
        "</div>",
    );
  }
  function $i() {
    Y(
      "help",
      "怎么玩",
      '<div class="guide"><h3>单人闯关</h3><p>先点一张米黄色卡片，再点对应的青绿色卡片，也可以反过来。再点一次取消，点同色卡可以换选。所有卡片消除就过关。</p><h3>怎样拿到三星？</h3><p>过关得一星，没有配错再得一星，没有使用提示再得一星。点关卡编号可以自由选关。用过提示或配错的题会收入错题本，下次独立配对成功就能移出。</p><h3>双人对战</h3><p>两位玩家在同一屏幕上各玩一盘相同的题，先消完的获胜。手机竖屏可翻转上方棋盘，面对面玩。对战不改变个人闯关记录。</p><h3>教师题库</h3><p>支持自编、粘贴、导入 Excel，保存后在自建题库中选择。数据存在当前浏览器，可导出表格带到别的设备。</p></div>' +
        m("close", "知道了", "primary full"),
    );
  }
  function Xi(i, e, a = false, r = false) {
    const [u, o, s] = i.rows[e];
    return (
      '<div class="pairrow ' +
      (r ? "weak" : "") +
      '"><div><b>' +
      h(u) +
      "</b><span>" +
      (i.kind === 0 ? "＋" : i.kind === 4 ? " ↔ " : i.kind === 3 ? " ≈ " : " — ") +
      "</span><b>" +
      h(o) +
      "</b>" +
      (s ? "<small>" + h(s) + "</small>" : "") +
      "</div>" +
      (i.kind !== 5 ? m("speak", L("on"), "tiny", i.kind * 60 + e, 'aria-label="听读音"') : "") +
      "</div>"
    );
  }
  function ie() {
    const i = N().filter((e) => K(e).length);
    Y(
      "mistakes",
      "错题本",
      i.length
        ? '<p class="muted center">独立配对成功，错题会自动移出。</p>' +
            i
              .map(
                (e) =>
                  '<section class="mistgroup"><div class="row"><h3>' +
                  h(e.name) +
                  " · " +
                  K(e).length +
                  " 对</h3>" +
                  m("review", "开始复习", "primary sm", e.id) +
                  "</div>" +
                  K(e)
                    .map((a) => Xi(e, a, true))
                    .join("") +
                  "</section>",
              )
              .join("")
        : '<div class="empty">' +
            li(0) +
            "<b>暂时没有错题</b><p>闯关时配错或用过提示的题，会出现在这里。</p>" +
            m("close", "去闯关", "primary") +
            "</div>",
    );
  }
  function Ii() {
    z();
    ti();
    f && clearInterval(f.timer);
    f = null;
    E.innerHTML = "";
    Yi.hidden = false;
    E.hidden = true;
    d("#app").className = "";
    d("#particles").innerHTML = "";
    P();
    window.scrollTo(0, 0);
  }
  function pi(i) {
    c.id = i;
    D();
    z();
    P();
  }
  function ee(i, e, a) {
    switch (i) {
      case "bank":
        e === 5 ? V() : pi(String(e));
        break;
      case "help":
        $i();
        break;
      case "levels":
        _i();
        break;
      case "choose":
        c.step[c.id] = e;
        D();
        z();
        P();
        break;
      case "go":
        F(J(), R(J()), false);
        break;
      case "vs":
        F(J(), R(J()), true);
        break;
      case "mistakes":
        ie();
        break;
      case "review":
        F(J(a), 0, false, ki(J(a)));
        break;
      case "teacher":
        V();
        break;
      default:
        ae(i, e, a);
    }
  }
  function Mi() {
    if (C === "pause") {
      xi();
      return;
    }
    if (C === "end") {
      Ii();
      return;
    }
    if (C === "edit" && p) {
      if (p.dirty && !confirm("放弃还没有保存的题库修改？")) return;
      p = null;
      V();
      return;
    }
    if (C === "paste") {
      di();
      return;
    }
    z();
  }
  E.addEventListener(
    "touchend",
    (i) => {
      if (!(!f?.vs || C))
        for (const e of i.changedTouches) {
          const a = e.target.closest('[data-a="card"]');
          a &&
            a.contains(document.elementFromPoint(e.clientX, e.clientY)) &&
            (i.preventDefault(), (a.touchTime = performance.now()), Ki(a));
        }
    },
    {
      passive: false,
    },
  );
  document.addEventListener("click", (i) => {
    const e = i.target.closest("[data-a]");
    if (!e || e.disabled) return;
    const a = e.dataset.a,
      r = e.dataset.n,
      u = Number(r);
    if (a === "sound") {
      c.sound = !c.sound;
      mi();
      c.sound ? w("select") : ti();
      D();
      return;
    }
    if (a === "card") {
      (i.detail === 0 || !e.touchTime || performance.now() - e.touchTime > 650) && Ki(e);
      return;
    }
    if (a === "speak") {
      M(".speaking").forEach((o) => o.classList.remove("speaking"));
      e.classList.add("speaking");
      Vi(u);
      return;
    }
    if ((a !== "close" && a !== "go" && a !== "vs" && w("select"), a === "close")) {
      Mi();
      return;
    }
    f ? Ni(a, u, e) : ee(a, u, r);
  });
  document.addEventListener("keydown", (i) => {
    if ((i.key === "Escape" && (C ? Mi() : f && G()), i.key === "Tab" && C)) {
      const e = [...S.querySelectorAll("button:not(:disabled),input,textarea")].filter((a) => a.offsetWidth);
      if (!e.length) return;
      i.shiftKey && (document.activeElement === e[0] || document.activeElement === S)
        ? (i.preventDefault(), e.at(-1).focus())
        : !i.shiftKey && document.activeElement === e.at(-1) && (i.preventDefault(), e[0].focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && f && !C && G();
  });
  window.addEventListener("resize", () => {
    f && Si();
  });
  P();
  function V() {
    const i =
        '<p class="muted center">在本机创建题库，或导入 Excel 的前两列。</p><div class="editActions">' +
        m("new", L("plus") + "新建题库", "primary") +
        m("import", L("file") + "导入 Excel", "plain") +
        "</div>",
      e = W.map(
        (u, o) =>
          '<div class="setline"><div><b>' +
          h(u.name) +
          "</b><small>" +
          u.rows.length +
          " 对 · " +
          x(u).length +
          " 关</small></div>" +
          m("use", "选用", "primary sm", o) +
          m("edit", "编辑", "plain sm", o) +
          m("export", L("download"), "plain sm", o, 'aria-label="导出题库" title="导出题库"') +
          "</div>",
      ).join(""),
      a =
        '<div class="tip"><b>表格怎么填？</b><p>每行一对，A 列填内容一，B 列填内容二。支持 .xlsx、CSV 及复制粘贴。可保存多套题库，换设备前请先导出。</p>' +
        m("template", L("download") + "下载 Excel 模板", "link") +
        "</div>",
      r =
        '<details><summary>从内置题库复制一份来改</summary><div class="copies">' +
        si.map((u, o) => m("copy", _[o], "plain sm", o)).join("") +
        "</div></details>";
    Y("custom", "教师题库", i + e + a + r);
  }
  function ei(
    i = "",
    e = [
      ["", ""],
      ["", ""],
    ],
    a = "",
  ) {
    p = {
      name: i,
      rows: e.map(([r, u]) => [r, u]),
      dirty: false,
      id: a,
    };
    di();
  }
  function oi(i, e) {
    return (
      '<div class="entry"><span>' +
      (e + 1) +
      '</span><input aria-label="第' +
      (e + 1) +
      '行内容一" data-r="' +
      e +
      '" data-c="0" maxlength="60" placeholder="内容一" value="' +
      h(i[0]) +
      '"><input aria-label="第' +
      (e + 1) +
      '行内容二" data-r="' +
      e +
      '" data-c="1" maxlength="60" placeholder="内容二" value="' +
      h(i[1]) +
      '">' +
      m("rm", L("close"), "remove", e, 'aria-label="移除第' + (e + 1) + '行"') +
      "</div>"
    );
  }
  function di() {
    Y(
      "edit",
      p.id ? "编辑题库" : "新建题库",
      '<input id="setName" aria-label="题库名称" maxlength="20" placeholder="题库名称，如 一年级词语" value="' +
        h(p.name) +
        '"><div class="row importBtns">' +
        m("import", L("file") + "导入 Excel", "link") +
        m("paste", "粘贴两列", "link") +
        m("template", "下载模板", "link") +
        '</div><div id="entries">' +
        p.rows.map(oi).join("") +
        "</div>" +
        m("addRow", L("plus") + "添加一对", "plain full") +
        '<p class="muted miniNote">每套 2～300 对，每格最多 30 个字符。导入会追加到末尾。</p><div class="editorFoot">' +
        (p.id ? m("delete", "删除题库", "danger") : "") +
        m("save", "保存并选用", "primary") +
        "</div>",
      "editor",
    );
  }
  S.addEventListener("input", (i) => {
    const e = i.target;
    C === "edit" &&
      ((p.dirty = true),
      e.id === "setName"
        ? (p.name = e.value)
        : e.dataset.r !== undefined && (p.rows[+e.dataset.r][+e.dataset.c] = e.value));
  });
  function Di(i, e = false) {
    const a = [],
      r = new Set();
    let u = 0;
    for (const o of i) {
      u++;
      const s = o.slice(0, 2).map((I) =>
          String(I ?? "")
            .replace(/[\x00-\x1F]/g, " ")
            .trim(),
        ),
        [l, n] = s;
      if (
        (!l && !n) ||
        (e &&
          !a.length &&
          [
            "内容一|内容二",
            "左侧|右侧",
            "左列|右列",
            "题目|答案",
            "上句|下句",
            "前半句|后半句",
            "A|B",
            "内容A|内容B",
            "词语|反义词",
            "成语|释义",
          ].includes(l + "|" + n))
      )
        continue;
      if (!l || !n) throw Error("第 " + u + " 行缺少一项，请补全两列");
      if (Array.from(l).length > 30 || Array.from(n).length > 30)
        throw Error("第 " + u + " 行文字太长，每格最多 30 个字符");
      const t = JSON.stringify([l, n]);
      if ((r.has(t) || (r.add(t), a.push([l, n])), a.length > 300))
        throw Error("每套题库最多 300 对，请拆分为多套");
    }
    return a;
  }
  function Ai(i, e = "") {
    const a = Di(i, true);
    if (!a.length) throw Error("没有读到配对，请检查前两列");
    p ||
      (p = {
        id: "",
        name: "",
        rows: [],
      });
    const r = p.rows.filter((u) => u.some((o) => o.trim()));
    if (r.length + a.length > 300) throw Error("当前题库加上导入内容超过了 300 对");
    p.rows = [...r, ...a];
    p.name = p.name || e.slice(0, 20);
    p.dirty = true;
    di();
    j("已读入 " + a.length + " 对，请核对后保存");
  }
  d("#pick").addEventListener("change", async (i) => {
    const e = i.target.files[0];
    if (!e) return;
    const a = p,
      r = C;
    i.target.value = "";
    try {
      if (e.size > 5 * 1024 * 1024) throw Error("请选择小于 5 MB 的表格");
      const u = await e.arrayBuffer();
      let o;
      if (/\.xlsx$/i.test(e.name)) o = await Ei(u);
      else if (/\.(csv|txt|tsv)$/i.test(e.name)) {
        let s = ri.decode(u);
        s.includes("�") && (s = new TextDecoder("gb18030").decode(u));
        o = Oi(s);
      } else throw Error("请先将表格另存为 .xlsx 或 CSV");
      p === a && C === r && Ai(o, e.name.replace(/\.[^.]*$/, ""));
    } catch (u) {
      j(u instanceof RangeError ? "文件损坏，请重新导出表格" : u.message);
    }
  });
  function re() {
    try {
      const i = p.name.trim(),
        e = Di(p.rows),
        a = p.id || "u" + Date.now().toString(36);
      if (!i) throw Error("请填写题库名称");
      if (W.some((l) => l.id !== a && l.name === i)) throw Error("已经有同名题库，请换个名称");
      if (e.length < 2) throw Error("请至少填写两组不同的配对");
      const r = W.find((l) => l.id === a),
        u = r && JSON.stringify(r.rows) !== JSON.stringify(e);
      if (
        u &&
        (c.scores[a] || c.mist[a]?.length) &&
        !confirm("修改题目将重置这套题的通关和错题记录。确认保存？")
      )
        return;
      const o = {
          name: i,
          id: a,
          rows: e,
        },
        s = [o, ...W.filter((l) => l.id !== a)];
      if (!ni("sets", s)) throw Error("无法保存，请检查浏览器存储空间和权限");
      W = s;
      u && Hi(a);
      p = null;
      pi(a);
      j("已选用「" + i + "」");
    } catch (i) {
      j(i.message);
    }
  }
  function Hi(i) {
    delete c.scores[i];
    delete c.mist[i];
    delete c.step[i];
  }
  function ae(i, e) {
    switch (i) {
      case "copy":
        ei(_[e] + "练习", si[e]);
        break;
      case "new":
        ei();
        break;
      case "edit": {
        const a = W[e];
        ei(a.name, a.rows, a.id);
        break;
      }
      case "import":
        d("#pick").click();
        break;
      case "template":
        vi(
          [
            ["画龙", "点睛"],
            ["井底", "之蛙"],
            ["守株", "待兔"],
            ["亡羊", "补牢"],
          ],
          "语文消消乐-配对模板",
        );
        break;
      case "export":
        vi(W[e].rows, W[e].name);
        break;
      case "use":
        pi(W[e].id);
        break;
      case "save":
        re();
        break;
      case "rm": {
        let a = d("#entries").scrollTop;
        p.rows.splice(e, 1);
        p.dirty = true;
        d("#entries").innerHTML = p.rows.map(oi).join("");
        d("#entries").scrollTop = a;
        break;
      }
      case "addRow": {
        if (p.rows.length >= 300) {
          j("每套最多 300 对");
          return;
        }
        d("#entries").insertAdjacentHTML("beforeend", oi(["", ""], p.rows.length));
        p.rows.push(["", ""]);
        p.dirty = true;
        d("#entries").lastChild.querySelector("input").focus();
        break;
      }
      case "paste":
        Y(
          "paste",
          "粘贴两列",
          '<p class="muted">复制 Excel 中的两列粘贴到下方，或者每行用竖线分隔一对。</p><textarea id="pasteText" placeholder="春天 | 春暖花开&#10;夏天 | 烈日炎炎"></textarea>' +
            m("pasteOk", "加入题库", "primary full"),
        );
        break;
      case "pasteOk":
        try {
          Ai(Oi(d("#pasteText").value));
        } catch (a) {
          j(a.message);
        }
        break;
      case "delete": {
        if (!confirm("确定删除这套自建题库和它的练习记录吗？")) return;
        const a = p.id,
          r = W.filter((u) => u.id !== a);
        if (!ni("sets", r)) return j("未能保存变更");
        W = r;
        Hi(a);
        p = null;
        P();
        D();
        V();
        break;
      }
    }
  }
})();
