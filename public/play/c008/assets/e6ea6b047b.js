"use strict";

(() => {
  const r = (i) => document.querySelector(i),
    ii = (i) => [...document.querySelectorAll(i)],
    O = r("#modal"),
    g = r("#fx"),
    ei = {
      sound: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
      off: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      help: '<path d="M8 8a4.1 4 0 1 1 6.6 3.1Q12 13 12 14.5M12 18.7v.1" stroke-width="2.8"/>',
      star: '<path d="M10.4 3q1.6-2.8 3.2 0L16 7.5l5 .8q2.8.4 1 2.7l-4 3.8.8 5q.3 2.4-2 1.5L12 19l-4.8 2.3q-2.3 1-2-1.5l.8-5L2 11Q.2 8.7 3 8.3l5-.8z" stroke="#ed9d25" stroke-width="1.45" fill="#ffcc41"/><path d="m11 8 1-2" stroke="#fff6ca"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      down: '<path d="m6 9 6 6 6-6"/>',
      hint: '<path d="M9 16c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8z" stroke="#d68920" fill="#ffdb5b"/><path d="M9 19h6m-5 3h4"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      undo: '<path d="m10 5-7 6 7 6M3 11h11q7 0 7 8"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="3"/>',
      grid: '<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',
      book: '<path d="M12 6q-5-3-10-1v14q5-1 10 1 5-2 10-1V5q-5-2-10 1v14"/>',
      note: '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 8h4m-4 4h4m-4 4h4m4-8h5m-5 4h3"/>',
      pen: '<path d="M4 20l2-6L17 3l4 4-11 11-6 2m11-15 4 4"/>',
      puzzle: '<path d="M4 5h6a2.5 2.5 0 1 1 5 0h5v6a2.5 2.5 0 1 0 0 5v4H4v-4a2.5 2.5 0 1 0 0-5z"/>',
      flag: '<path d="M5 21V3m0 1c6-4 9 4 15-1v10c-6 5-9-3-15 1z"/>',
      restart: '<path d="M4 11a8.3 8.3 0 1 1 1 6M4 5v6h6"/>',
    },
    t = (i, e = 19) =>
      `<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${ei[i]}</svg>`,
    c = [
      [
        "井底之蛙",
        "坐在井里看天的青蛙，比喻眼界狭窄的人。",
        "多出去走走，别做只知道家乡风景的井底之蛙。",
        "jǐng dǐ zhī wā",
      ],
      [
        "画蛇添足",
        "蛇已经画好了还给它加脚，比喻多做了没必要的事，反而弄坏了。",
        "这幅画已经很美了，再画一个太阳就是画蛇添足。",
        "huà shé tiān zú",
      ],
      [
        "守株待兔",
        "守在树桩旁等兔子来撞，比喻不去努力，只想碰运气。",
        "想提高成绩就得练习，不能守株待兔。",
        "shǒu zhū dài tù",
      ],
      [
        "七上八下",
        "形容心里不安，像一会儿升起，一会儿落下。",
        "轮到我上台时，我心里七上八下的。",
        "qī shàng bā xià",
      ],
      [
        "一心一意",
        "心思集中在一件事上，没有别的念头。",
        "她一心一意地给小狗搭窝，连点心都忘了吃。",
        "yī xīn yī yì",
      ],
      ["五颜六色", "形容颜色很多，很好看。", "花坛里开满了五颜六色的小花。", "wǔ yán liù sè"],
      ["四面八方", "指周围各个方向或各个地方。", "游客从四面八方赶来看花灯。", "sì miàn bā fāng"],
      ["大惊小怪", "遇到平常的小事却表现得特别惊讶。", "小猫打了个喷嚏，你别大惊小怪。", "dà jīng xiǎo guài"],
      [
        "对牛弹琴",
        "比喻说话不看对象，对方根本听不懂。",
        "给刚学数数的弟弟讲方程，简直是对牛弹琴。",
        "duì niú tán qín",
      ],
      ["鸟语花香", "小鸟鸣叫，花儿飘香，形容春天的美好景象。", "春天的校园里鸟语花香。", "niǎo yǔ huā xiāng"],
      ["自言自语", "自己跟自己说话。", "他翻着书包自言自语：“笔呢？”", "zì yán zì yǔ"],
      [
        "东张西望",
        "向这边看看，又向那边看看。",
        "他在车站东张西望，寻找来接他的舅舅。",
        "dōng zhāng xī wàng",
      ],
      ["手忙脚乱", "形容做事慌张，没有条理。", "第一次独自下厨，我忙得手忙脚乱。", "shǒu máng jiǎo luàn"],
      [
        "开门见山",
        "比喻说话或写文章直接讲主题。",
        "班长开门见山地提出了今天要讨论的问题。",
        "kāi mén jiàn shān",
      ],
      ["半途而废", "事情做到一半就停下，没能坚持到底。", "练琴遇到困难，千万不要半途而废。", "bàn tú ér fèi"],
      [
        "亡羊补牢",
        "羊丢了再修羊圈，比喻出了问题及时补救，还不算晚。",
        "丢了两只羊后，他赶快修好围栏，真是亡羊补牢。",
        "wáng yáng bǔ láo",
      ],
      [
        "掩耳盗铃",
        "捂住自己的耳朵去偷铃，比喻自己欺骗自己。",
        "把错题遮起来就当自己全会了，真是掩耳盗铃。",
        "yǎn ěr dào líng",
      ],
      [
        "拔苗助长",
        "把禾苗往上拔来帮它生长，比喻急于求成反而有害。",
        "为了让幼苗快长而天天施浓肥，无异于拔苗助长。",
        "bá miáo zhù zhǎng",
      ],
      [
        "狐假虎威",
        "狐狸借老虎的威风吓人，比喻借别人的威势欺压人。",
        "故事里的小跟班仗着大王的势力狐假虎威。",
        "hú jiǎ hǔ wēi",
      ],
      [
        "画龙点睛",
        "比喻在关键处加上精彩的一笔，让整体更生动。",
        "结尾那句话为整篇文章起到了画龙点睛的作用。",
        "huà lóng diǎn jīng",
      ],
      ["一模一样", "外表或样子完全相同。", "这两把小伞长得一模一样。", "yī mú yī yàng"],
      [
        "风和日丽",
        "微风轻轻吹，阳光明亮，形容天气晴好。",
        "星期天风和日丽，我们决定去野餐。",
        "fēng hé rì lì",
      ],
      [
        "春暖花开",
        "春天气候暖和，各种花儿开放。",
        "每到春暖花开的时节，我们都会去公园写生。",
        "chūn nuǎn huā kāi",
      ],
      ["山清水秀", "山水清丽秀美，形容自然风景好。", "奶奶住在一个山清水秀的小村庄。", "shān qīng shuǐ xiù"],
      ["冰天雪地", "到处是冰和雪，形容天气非常寒冷。", "企鹅在冰天雪地里排着队前进。", "bīng tiān xuě dì"],
      ["欢天喜地", "形容非常欢喜。", "听说要去春游，同学们欢天喜地地收拾起背包。", "huān tiān xǐ dì"],
      ["哈哈大笑", "张开嘴，发出响亮的笑声。", "弟弟的鬼脸逗得大家哈哈大笑。", "hā hā dà xiào"],
      [
        "目不转睛",
        "眼珠一动不动，形容看得特别专注。",
        "同学们目不转睛地看着破壳的小鸡。",
        "mù bù zhuǎn jīng",
      ],
      [
        "一动不动",
        "身体或物体静止着，丝毫没有移动。",
        "小猫趴在草丛里一动不动，等着蝴蝶飞来。",
        "yī dòng bù dòng",
      ],
      ["争先恐后", "争着往前，唯恐落在后面。", "大家争先恐后地举手回答问题。", "zhēng xiān kǒng hòu"],
      ["千军万马", "形容军队数目很多，声势浩大。", "鼓声一响，仿佛有千军万马奔腾而来。", "qiān jūn wàn mǎ"],
      [
        "成群结队",
        "许多人或动物聚在一起，组成一群群、一队队。",
        "大雁成群结队地向南飞去。",
        "chéng qún jié duì",
      ],
      [
        "百发百中",
        "每次都命中目标，比喻很有把握。",
        "他投沙包的本领真好，几乎百发百中。",
        "bǎi fā bǎi zhòng",
      ],
      [
        "水落石出",
        "水退了，石头露出来了，比喻事情的真相显露出来。",
        "经过仔细调查，丢失钥匙的事终于水落石出。",
        "shuǐ luò shí chū",
      ],
      [
        "因小失大",
        "为了小利益，反而失去更大的利益。",
        "为了省几分钟而漏掉检查，真是因小失大。",
        "yīn xiǎo shī dà",
      ],
      [
        "三心二意",
        "心思不专一，一会儿想这样，一会儿想那样。",
        "做作业时别三心二意，一会儿玩笔，一会儿看窗外。",
        "sān xīn èr yì",
      ],
      ["一声不响", "一直没有说话，也没有发出声音。", "小兔一声不响地躲在树后。", "yī shēng bù xiǎng"],
      ["人山人海", "人多得像山和海一样，形容人非常多。", "节日的广场上人山人海。", "rén shān rén hǎi"],
      ["千家万户", "形容有很多很多人家。", "夜幕降临，千家万户亮起了灯。", "qiān jiā wàn hù"],
      [
        "万里无云",
        "辽阔的天空没有一片云，形容天气晴朗。",
        "今天万里无云，天蓝得像一块宝石。",
        "wàn lǐ wú yún",
      ],
      [
        "胸有成竹",
        "画竹子前心里已有完整的竹子，比喻做事前已有充分把握。",
        "上台前他已经练习多次，此刻显得胸有成竹。",
        "xiōng yǒu chéng zhú",
      ],
      [
        "刻舟求剑",
        "在船上刻记号找掉进水里的剑，比喻拘泥旧办法，不知变通。",
        "道路已经改了，还按旧地图找路，无异于刻舟求剑。",
        "kè zhōu qiú jiàn",
      ],
      [
        "滥竽充数",
        "不会吹竽却混在乐队里，比喻没有本领却混在行家中。",
        "合唱要人人开口，谁也不能滥竽充数。",
        "làn yú chōng shù",
      ],
      [
        "杯弓蛇影",
        "把杯中弓的影子当成蛇，比喻疑神疑鬼，自己吓自己。",
        "把窗外的树影看成怪物，真是杯弓蛇影。",
        "bēi gōng shé yǐng",
      ],
      [
        "叶公好龙",
        "嘴上说喜欢龙，真龙来了却害怕，比喻表面喜爱，实际并不喜爱。",
        "他说喜欢探险，刚到洞口就要回去，真是叶公好龙。",
        "yè gōng hào lóng",
      ],
      [
        "闻鸡起舞",
        "听到鸡叫就起来练剑，形容有志气的人勤奋苦练。",
        "他每天清晨都到操场训练，颇有闻鸡起舞的劲头。",
        "wén jī qǐ wǔ",
      ],
      [
        "愚公移山",
        "比喻认定目标，不怕困难，坚持不懈地做下去。",
        "几代人发扬愚公移山的精神，把荒坡变成了树林。",
        "yú gōng yí shān",
      ],
      [
        "完璧归赵",
        "把宝玉完整地送还赵国，比喻把原物完整地归还主人。",
        "借来的画册我已经看完，今天就完璧归赵。",
        "wán bì guī zhào",
      ],
      [
        "负荆请罪",
        "背着荆条去认错，表示诚恳地向人道歉。",
        "他知道自己误会了朋友，便主动登门负荆请罪。",
        "fù jīng qǐng zuì",
      ],
      [
        "三顾茅庐",
        "三次去拜访住在草庐里的贤才，比喻诚心诚意地邀请人。",
        "为了请老工匠来授课，校长三顾茅庐。",
        "sān gù máo lú",
      ],
      [
        "望梅止渴",
        "想到梅子的酸味就能解渴，比喻用想象来安慰自己。",
        "旅途中没有冰水，我只好看看饮料图片，望梅止渴。",
        "wàng méi zhǐ kě",
      ],
      [
        "纸上谈兵",
        "只在纸上谈论用兵，比喻只讲理论，解决不了实际问题。",
        "讨论了半天还没动手做实验，终究是纸上谈兵。",
        "zhǐ shàng tán bīng",
      ],
      [
        "惊弓之鸟",
        "受过惊吓的鸟，形容受过惊吓后遇到一点动静就害怕的人。",
        "被狗追过一次后，他像惊弓之鸟，听到叫声就躲。",
        "jīng gōng zhī niǎo",
      ],
      ["井井有条", "形容做事有条理，丝毫不乱。", "她把班级图书角整理得井井有条。", "jǐng jǐng yǒu tiáo"],
      ["专心致志", "把心思全部集中在一件事上。", "同学们专心致志地听老师讲解。", "zhuān xīn zhì zhì"],
      [
        "聚精会神",
        "集中全部精神，形容注意力很集中。",
        "观众聚精会神地看着魔术师的双手。",
        "jù jīng huì shén",
      ],
      [
        "废寝忘食",
        "顾不上睡觉，忘记吃饭，形容非常专心努力。",
        "为了修好古钟，师傅几乎到了废寝忘食的地步。",
        "fèi qǐn wàng shí",
      ],
      ["持之以恒", "长久地坚持做一件事情。", "学习书法需要持之以恒，不能只练几天。", "chí zhī yǐ héng"],
      [
        "熟能生巧",
        "一件事做得熟练了，就能找到巧妙的办法。",
        "她闭着眼也能打出漂亮的绳结，这就是熟能生巧。",
        "shú néng shēng qiǎo",
      ],
      [
        "举一反三",
        "从一件事类推，懂得其他同类的事情。",
        "老师只讲了一个例子，她就能举一反三。",
        "jǔ yī fǎn sān",
      ],
      ["迫不及待", "急切得不能再等。", "新书一到，我就迫不及待地翻开了第一页。", "pò bù jí dài"],
      ["恍然大悟", "一下子完全明白过来。", "看完图解，我才恍然大悟，原来机关藏在底下。", "huǎng rán dà wù"],
      [
        "意味深长",
        "话语或动作包含深刻含义，值得细细体会。",
        "老师意味深长地说：“答案也许就在你的问题里。”",
        "yì wèi shēn cháng",
      ],
      ["异口同声", "许多人不约而同地说出同样的话。", "大家异口同声地喊道：“准备好了！”", "yì kǒu tóng shēng"],
      [
        "津津有味",
        "形容特别有兴趣，或吃得很有滋味。",
        "这本童话我读了三遍，仍然读得津津有味。",
        "jīn jīn yǒu wèi",
      ],
      ["依依不舍", "十分留恋，不愿意离开。", "夏令营结束了，我们依依不舍地告别。", "yī yī bù shě"],
      [
        "小心翼翼",
        "形容举动十分谨慎，一点也不敢疏忽。",
        "他小心翼翼地托起那枚薄薄的蛋壳。",
        "xiǎo xīn yì yì",
      ],
      ["安然无恙", "平平安安，没有受到损伤。", "大风过后，树上的鸟巢依然安然无恙。", "ān rán wú yàng"],
      [
        "豁然开朗",
        "眼前突然变得开阔明亮，也比喻思路一下子打开。",
        "走出狭窄的山洞，眼前豁然开朗。",
        "huò rán kāi lǎng",
      ],
      ["心旷神怡", "心情舒畅，精神愉快。", "山顶的清风和美景令人心旷神怡。", "xīn kuàng shén yí"],
      [
        "栩栩如生",
        "形容艺术作品中的形象生动得像活的一样。",
        "木匠把这只小松鼠刻得栩栩如生。",
        "xǔ xǔ rú shēng",
      ],
      ["惟妙惟肖", "形容描写或模仿得非常逼真。", "她把小猫伸懒腰的样子模仿得惟妙惟肖。", "wéi miào wéi xiào"],
      ["络绎不绝", "形容来往的人或车马前后相接，连续不断。", "来参观科技展的人络绎不绝。", "luò yì bù jué"],
      [
        "应接不暇",
        "景物太多看不过来，或事务太多来不及应付。",
        "窗外美景不断变换，令人应接不暇。",
        "yìng jiē bù xiá",
      ],
      ["美不胜收", "美好的东西太多，一时欣赏不过来。", "春天的江南处处是景，美不胜收。", "měi bù shèng shōu"],
      [
        "千钧一发",
        "千钧的重量系在一根头发上，比喻情况极其危急。",
        "在千钧一发之际，消防员拉住了孩子。",
        "qiān jūn yī fà",
      ],
      [
        "雪中送炭",
        "下雪时给人送去炭火，比喻在别人急需时给予帮助。",
        "我正愁没带伞，你送来的雨衣真是雪中送炭。",
        "xuě zhōng sòng tàn",
      ],
      [
        "锦上添花",
        "在美丽的织锦上再加鲜花，比喻使好事更好。",
        "这段配乐为本就精彩的表演锦上添花。",
        "jǐn shàng tiān huā",
      ],
      ["同心协力", "大家心往一处想，劲往一处使。", "同学们同心协力，很快布置好了教室。", "tóng xīn xié lì"],
      ["取长补短", "吸取别人的长处，弥补自己的不足。", "小组成员相互学习，取长补短。", "qǔ cháng bǔ duǎn"],
      [
        "温故知新",
        "温习旧知识，从中得到新的理解和体会。",
        "重读旧笔记时我有了新的发现，真是温故知新。",
        "wēn gù zhī xīn",
      ],
      [
        "不耻下问",
        "不以向地位或学问不如自己的人请教为耻。",
        "老教授不耻下问，向年轻学徒请教竹编的技巧。",
        "bù chǐ xià wèn",
      ],
      [
        "循序渐进",
        "按照一定的步骤，逐渐深入或提高。",
        "练习长跑要循序渐进，逐步增加距离。",
        "xún xù jiàn jìn",
      ],
      [
        "融会贯通",
        "把多方面的知识或道理联系起来，得到全面透彻的理解。",
        "她把历史与地理知识融会贯通，解释了古城选址的原因。",
        "róng huì guàn tōng",
      ],
      [
        "触类旁通",
        "掌握一类事物的规律，就能推知同类其他事物。",
        "掌握比喻的原理后，他能触类旁通，读懂陌生的诗句。",
        "chù lèi páng tōng",
      ],
      [
        "坚持不懈",
        "坚持到底，一点也不松懈。",
        "经过坚持不懈的努力，队员们终于完成了挑战。",
        "jiān chí bù xiè",
      ],
      ["锲而不舍", "不停地雕刻，比喻有恒心、有毅力。", "他用锲而不舍的钻研精神解决了难题。", "qiè ér bù shě"],
      [
        "一丝不苟",
        "连最细小的地方也不马虎，形容做事非常认真。",
        "校对员一丝不苟，连标点都逐一核对。",
        "yī sī bù gǒu",
      ],
      [
        "精益求精",
        "已经很好了，还要求做得更好。",
        "工程师精益求精，又把误差缩小了一半。",
        "jīng yì qiú jīng",
      ],
      [
        "见贤思齐",
        "见到有德才的人，就想向他学习、看齐。",
        "读人物传记时，我们应当见贤思齐。",
        "jiàn xián sī qí",
      ],
      [
        "舍本逐末",
        "放弃根本、主要的东西，追求次要的东西。",
        "只顾装饰封面而忽略文章内容，这是舍本逐末。",
        "shě běn zhú mò",
      ],
      [
        "本末倒置",
        "把主要和次要、根本和枝节的位置弄颠倒。",
        "让形式压过内容，难免本末倒置。",
        "běn mò dào zhì",
      ],
      [
        "南辕北辙",
        "想往南去却把车赶向北，比喻行动和目的相反。",
        "想提高效率却不断增加重复劳动，真是南辕北辙。",
        "nán yuán běi zhé",
      ],
      [
        "缘木求鱼",
        "爬到树上找鱼，比喻方向或方法不对，无法达到目的。",
        "从不练习口语却想说得流利，无异于缘木求鱼。",
        "yuán mù qiú yú",
      ],
      ["刻不容缓", "形势紧迫，片刻也不能拖延。", "暴雨将至，转移低洼地带的居民刻不容缓。", "kè bù róng huǎn"],
      [
        "未雨绸缪",
        "趁还没下雨先修好门窗，比喻事先做好准备。",
        "趁旱季修好排水沟，是为了未雨绸缪。",
        "wèi yǔ chóu móu",
      ],
      [
        "居安思危",
        "处在安定的环境中也想到可能出现的危险。",
        "即使多年没有灾情，我们也要居安思危。",
        "jū ān sī wēi",
      ],
      [
        "防微杜渐",
        "在坏事刚露出苗头时就加以制止，防止它发展。",
        "小毛病也应及时纠正，做到防微杜渐。",
        "fáng wēi dù jiàn",
      ],
      [
        "见微知著",
        "看到细小的迹象，就能推知事物的发展趋势或实质。",
        "研究者见微知著，从花期的变化发现了气候趋势。",
        "jiàn wēi zhī zhù",
      ],
      [
        "明察秋毫",
        "连秋天鸟兽新长的细毛都能看清，形容观察非常细致。",
        "修复师明察秋毫，很快发现了画面上的细微裂纹。",
        "míng chá qiū háo",
      ],
      [
        "断章取义",
        "不顾上下文，孤立地截取一段话来曲解原意。",
        "引用他人的观点应联系全文，不能断章取义。",
        "duàn zhāng qǔ yì",
      ],
      [
        "望文生义",
        "只看字面就胡乱猜测词义，没有弄清确切含义。",
        "把“走马观花”理解成步行赏花，就是望文生义。",
        "wàng wén shēng yì",
      ],
      [
        "人云亦云",
        "别人怎么说，自己也跟着怎么说，没有主见。",
        "讨论问题要独立判断，不能人云亦云。",
        "rén yún yì yún",
      ],
      [
        "随波逐流",
        "像跟着波浪漂流一样，比喻缺乏主见，盲目跟从潮流。",
        "面对跟风消费的现象，他没有随波逐流。",
        "suí bō zhú liú",
      ],
      [
        "别出心裁",
        "独创一格，想出与众不同的办法。",
        "她别出心裁，用落叶拼成了一张校园地图。",
        "bié chū xīn cái",
      ],
      [
        "独具匠心",
        "在技艺或艺术构思上具有独到的巧思。",
        "借窗框把远山引入庭院，这个设计独具匠心。",
        "dú jù jiàng xīn",
      ],
      [
        "妙笔生花",
        "比喻笔法高妙，写出的文字非常精彩。",
        "作者妙笔生花，把普通的雨夜写得引人入胜。",
        "miào bǐ shēng huā",
      ],
      [
        "入木三分",
        "原形容书法笔力强劲，后比喻见解或描写深刻。",
        "这篇评论对人物心理的分析入木三分。",
        "rù mù sān fēn",
      ],
      [
        "抑扬顿挫",
        "形容声音高低起伏，停顿转折富有节奏。",
        "他朗诵得抑扬顿挫，把诗的情感表现了出来。",
        "yì yáng dùn cuò",
      ],
      [
        "言简意赅",
        "语言简练，意思却表达得完整。",
        "这则说明言简意赅，几句话就交代了规则。",
        "yán jiǎn yì gāi",
      ],
      [
        "鞠躬尽瘁",
        "恭敬谨慎，竭尽心力去做事。",
        "老校长为乡村教育鞠躬尽瘁，深受师生爱戴。",
        "jū gōng jìn cuì",
      ],
      [
        "先人后己",
        "先为别人着想，再考虑自己。",
        "她把靠窗的位置让给同学，体现了先人后己的品质。",
        "xiān rén hòu jǐ",
      ],
      [
        "当仁不让",
        "遇到应该做的好事就主动承担，不推辞。",
        "面对救助流浪动物的任务，他当仁不让地站了出来。",
        "dāng rén bù ràng",
      ],
      ["义不容辞", "从道义上讲，不能推辞。", "保护校园环境，是我们义不容辞的责任。", "yì bù róng cí"],
      [
        "相得益彰",
        "两方面互相配合，彼此的长处更能显现。",
        "画面和音乐相得益彰，让这段短片更加动人。",
        "xiāng dé yì zhāng",
      ],
      [
        "相辅相成",
        "两种事物互相补充、互相促进，缺一不可。",
        "观察和思考相辅相成，共同推动探究。",
        "xiāng fǔ xiāng chéng",
      ],
      [
        "因地制宜",
        "根据当地实际情况，制定合适的办法。",
        "村民因地制宜，在坡地上种植了茶树。",
        "yīn dì zhì yí",
      ],
      [
        "因材施教",
        "根据学习者不同的特点，用不同的方法进行教育。",
        "老师因材施教，为每位同学设计了不同的阅读任务。",
        "yīn cái shī jiào",
      ],
      [
        "厚积薄发",
        "经过长期充分的积累，才逐步显露出才能和成果。",
        "他多年默默练笔，如今厚积薄发，接连发表了好作品。",
        "hòu jī bó fā",
      ],
      [
        "饮水思源",
        "喝水时想到水的来源，比喻得到帮助后不忘本。",
        "毕业多年，她仍饮水思源，常回母校帮助学弟学妹。",
        "yǐn shuǐ sī yuán",
      ],
    ],
    w = ["小学基础", "小学进阶", "中学提升"],
    G = ["释义拼字", "例句选词", "成语辨义"],
    ui = ["根据意思，拼出成语", "读一读，选词填空", "哪个解释最合适？"],
    A = "tbl.idiom.v1",
    X = {
      g: 0,
      m: 0,
      audio: true,
      turn: 0,
      tracks: {},
      seen: {},
      review: {},
      last: [],
    };
  let o,
    Y = true,
    n,
    u;
  let K;
  try {
    if (((o = JSON.parse(localStorage.getItem(A)) || X), !o.tracks)) throw Error();
  } catch {
    o = X;
    Y = false;
  }
  function y(i) {
    clearTimeout(K);
    r("#toast").textContent = i;
    r("#toast").classList.add("show");
    K = setTimeout(() => r("#toast").classList.remove("show"), 2200);
  }
  function v() {
    try {
      localStorage.setItem(A, JSON.stringify(o));
    } catch {
      Y = false;
      y("当前浏览器无法保存进度");
    }
  }
  function L(i) {
    var l;
    if (!o.audio) return;
    const e = "./audio/" + i + ".mp3";
    try {
      g.pause();
      g.getAttribute("src") === e && !g.error ? (g.currentTime = 0) : (g.src = pi(e, i));
      (l = g.play()) == null || l.catch(() => {});
    } catch {}
  }
  function P() {
    r("#sound").innerHTML = t(o.audio ? "sound" : "off", 20);
    r("#sound").setAttribute("aria-label", o.audio ? "关闭音效" : "开启音效");
    r("#sound").setAttribute("aria-pressed", o.audio);
  }
  function h(i) {
    i = i.slice();
    for (let e = i.length - 1; e > 0; e--) {
      const l = Math.floor(Math.random() * (e + 1));
      [i[e], i[l]] = [i[l], i[e]];
    }
    return i;
  }
  const p = (i, e = 0) =>
      Array.from(
        {
          length: i,
        },
        (l, s) => s + e,
      ),
    li = (i, e) => p(5, i * 40 + e * 5),
    E = (i) => Math.floor(i / 40),
    q = () =>
      Object.keys(o.review)
        .map(Number)
        .sort(
          (i, e) =>
            Number(C(e)) - Number(C(i)) ||
            o.review[i].date - o.review[e].date ||
            o.review[i].turn - o.review[e].turn,
        ),
    C = (i) => o.review[i] && (Date.now() >= o.review[i].date || o.turn >= o.review[i].turn),
    F = () => Object.values(o.seen).filter((i) => i.star).length,
    N = (i = o.g, e = o.m) => i + "_" + e;
  function $(i) {
    return {
      level: i,
      order: li(o.g, i),
      n: 0,
      right: 0,
      scores: [],
      active: null,
    };
  }
  function b() {
    const i = N();
    return (o.tracks[i] ??= $(0));
  }
  function Z(i) {
    const e = b();
    o.tracks[N()] = {
      ...$(i),
      scores: e.scores,
    };
    j();
  }
  function j(i = null) {
    if (
      (O.close(),
      i
        ? (n = {
            review: true,
            order: i.slice(0, 5),
            n: 0,
            right: 0,
            active: null,
          })
        : (n = b()),
      n.n === n.order.length)
    ) {
      R();
      return;
    }
    z();
  }
  const ni = [
    [0, 44],
    [4, 54, 55],
    [45, 46, 56, 57, 85, 86, 118],
    [70, 71],
    [64, 68, 69, 65],
    [35, 54],
    [67, 68],
    [72, 73, 74],
    [33, 61],
    [58, 59, 83, 84],
    [90, 91],
    [92, 93],
    [94, 75],
    [95, 96, 97],
    [98, 99],
    [102, 103],
    [104, 105],
    [114, 115],
    [112, 113],
    [110, 111],
    [116, 117],
    [27, 55],
    [34, 90],
    [10, 36],
    [49, 48],
    [6, 7],
    [9, 21, 22, 23, 39],
    [24, 21, 39],
    [11, 12],
    [53, 87],
    [62, 109],
    [88, 57],
    [119, 110],
  ];
  function oi(i, e) {
    const l = new Set(ni.filter((I) => I.includes(i)).flat()),
      s = p(40, E(i) * 40).filter((I) => I !== i && !l.has(I));
    return h([i, ...h(s).slice(0, e === 2 ? 2 : 3)]);
  }
  function Q(i, e) {
    let l = [...c[i][0]];
    const s = h(
      [
        ...new Set(
          "风水日心虎木千青鸟秋山画目天守月海言花春气雨火望之三兔足长上下井声马笔石学云梦忆光明".split(""),
        ),
      ].filter((a) => !l.includes(a)),
    ).slice(0, 4);
    let I = h(l.concat(s));
    i === 0 && o.turn === 0 && (I = [..."蛙云底鸟井天水之"]);
    return {
      id: i,
      mode: e,
      tiles: I,
      selected: [],
      choices: oi(i, e),
      eliminated: [],
      hinted: false,
      wrong: false,
      solved: false,
      bonus: false,
    };
  }
  function z() {
    clearTimeout(K);
    r("#toast").classList.remove("show");
    const i = n.order[n.n];
    if (!n.active) {
      const e =
          !n.review &&
          q().find((I) => C(I) && E(I) === o.g && I !== i && !n.order.slice(n.n).includes(I) && !n.interrupt),
        l = e !== false && e !== undefined ? e : i;
      n.interrupt = l !== i;
      let s = (n.review || n.interrupt) && o.review[l] ? (o.review[l].mode + 1) % 3 : o.m;
      n.active = Q(l, s);
    }
    u = n.active;
    v();
    k();
  }
  function B() {
    r("#group").innerHTML = t("book") + w[o.g] + t("down", 15);
    r("#stars").innerHTML = t("star", 23) + "<b>" + F() + "</b>";
    r("#meter").innerHTML =
      `<button data-a="levels">${n.review ? "复习" : n.interrupt ? "回顾题" : "第 " + (n.level + 1) + " 关"} <span>${n.n + 1} / ${n.order.length}</span></button><div>${n.order.map((i, e) => `<i class="${e < n.n || (e === n.n && u.solved && !n.interrupt) ? "passed" : e === n.n ? "here" : ""}"></i>`).join("")}</div>`;
    r("#review").innerHTML = t("note") + "复习本" + (q().length ? "<b>" + q().length + "</b>" : "");
    ii("nav button").forEach((i, e) => {
      i.setAttribute("aria-pressed", u.mode === e);
      i.innerHTML = t(["puzzle", "pen", "book"][e], 17) + G[e];
    });
  }
  function k() {
    B();
    const [i, e, l, s] = c[u.id];
    r("#question").innerHTML = (n.interrupt || n.review ? "复习 · " : "") + ui[u.mode];
    r("#riddle").innerHTML =
      u.mode === 0
        ? e
        : u.mode === 1
          ? l.replace(i, '<span class="blank">（　　）</span>')
          : `<span class="bigword">${i}</span><small>${s}</small>`;
    r(".scene").classList.toggle("isword", u.mode === 2);
    r("#feedback").textContent = "";
    r("#feedback").className = "";
    const I = r("#board");
    if (u.solved) {
      I.innerHTML = `<div class="fact"><div class="right">${t("check", 17)} ${u.hinted || u.wrong ? "记住啦，稍后再练" : u.bonus ? "答对啦！点亮一颗星" : "答对啦！"}</div><div class="answer">${[...i].map((a, m) => `<div><small>${s.split(" ")[m]}</small>${a}</div>`).join("")}</div><p><b>释义</b>${e}</p><p><b>例句</b>${l.replace(i, "<strong>" + i + "</strong>")}</p></div>`;
      r(".actions").innerHTML =
        `<button class="primary wide" data-a="next">${n.n === n.order.length - 1 && !n.interrupt ? "查看成绩" : n.interrupt ? "继续闯关" : "下一题"} ${t("next")}</button>`;
      return;
    }
    u.mode === 0
      ? (I.innerHTML = `<div class="slots">${p(4)
          .map(
            (a) =>
              `<button data-slot="${a}" aria-label="第${a + 1}个字，${u.selected[a] != null ? "点按取回" : "待填写"}" class="han ${u.selected[a] != null ? "filled" : a === u.selected.length ? "focus" : ""}">${u.selected[a] != null ? u.tiles[u.selected[a]] : "<i></i>"}</button>`,
          )
          .join(
            "",
          )}</div><div class="tiles">${u.tiles.map((a, m) => `<button data-pick="${m}" class="han" ${u.selected.includes(m) ? "disabled" : ""}>${a}</button>`).join("")}</div>`)
      : (I.innerHTML = `<div class="opts mode${u.mode}">${u.choices.map((a, m) => `<button class="opt" data-choice="${a}" ${u.eliminated.includes(a) ? "disabled" : ""}><i>${"ABCD"[m]}</i>${c[a][u.mode === 1 ? 0 : 1]}</button>`).join("")}</div>`);
    r("#feedback").textContent =
      u.mode === 0
        ? "依次点击下方汉字，拼出四字成语"
        : u.mode === 1
          ? "选择填入括号最合适的成语"
          : "选出这个成语的正确意思";
    r(".actions").innerHTML =
      `<button data-a="hint">${t("hint", 19)}提示</button>${u.mode ? "" : '<button data-a="undo" ' + (u.selected.length ? "" : "disabled") + ">" + t("undo", 18) + "撤回</button>"}<button data-a="reveal">看答案 ${t("next", 15)}</button>`;
  }
  function J(i, e = true) {
    r("#feedback").textContent = i;
    r("#feedback").className = e ? "oops" : "tip";
  }
  function x() {
    if (u.solved) return;
    u.solved = true;
    const i = u.id,
      e = u.wrong || u.hinted,
      l = (o.seen[i] ??= {
        tries: 0,
        star: false,
      });
    l.tries++;
    u.bonus = !e && !l.star;
    e || ((l.star = true), n.interrupt || n.right++);
    o.turn++;
    const s = o.review[i];
    if (e || s) {
      const I = e ? 0 : s.step + 1;
      I >= 4
        ? delete o.review[i]
        : (o.review[i] = {
            step: I,
            turn: o.turn + [3, 15, 40, 80][I],
            date: Date.now() + [6e5, 864e5, 2592e5, 6048e5][I],
            mode: u.mode,
          });
    }
    v();
    k();
    L(e ? "tap" : "star");
  }
  function Ii() {
    if (u.selected.length !== 4) {
      v();
      k();
      return;
    }
    const i = u.selected.map((s) => u.tiles[s]).join(""),
      e = c[u.id][0];
    if (i === e) {
      x();
      return;
    }
    u.wrong = true;
    let l = 0;
    for (; i[l] === e[l];) l++;
    u.selected = u.selected.slice(0, l);
    v();
    k();
    L("retry");
    J(l ? "前 " + l + " 个字对了，从第 " + (l + 1) + " 个字再试试" : "顺序或选字有误，再试一次！");
  }
  function T(i) {
    u.solved || u.selected.includes(i) || (u.selected.push(i), u.selected.length < 4 && L("tap"), Ii());
  }
  function ai() {
    const [i, e, l, s] = c[u.id];
    if (((u.hinted = true), u.mode)) {
      let I = u.choices.find((a) => a !== u.id && !u.eliminated.includes(a));
      I != null && u.eliminated.push(I);
      v();
      k();
      J(u.mode === 1 ? "首字读 " + s.split(" ")[0] + "，再想一想" : l, false);
    } else {
      let I = 0;
      for (; I < u.selected.length && u.tiles[u.selected[I]] === i[I];) I++;
      u.selected = u.selected.slice(0, I);
      T(u.tiles.findIndex((a, m) => a === i[I] && !u.selected.includes(m)));
      u.solved || J("第 " + (I + 1) + " 个字读 " + s.split(" ")[I], false);
    }
  }
  function ri(i) {
    u.solved ||
      u.eliminated.includes(i) ||
      (i === u.id
        ? x()
        : ((u.wrong = true),
          u.eliminated.push(i),
          v(),
          k(),
          J("换个选项试试，注意语境和关键词。"),
          L("retry")));
  }
  function W(i, e) {
    O.innerHTML = `<article><div class="head"><h2 id="heading">${i}</h2><button class="round" data-a="close" aria-label="关闭">${t("close")}</button></div>${e}</article>`;
    O.open || O.showModal();
    O.scrollTop = 0;
  }
  function si() {
    W(
      "选关 · " + w[o.g],
      `<p>${G[o.m]}　每关 5 个成语，最高分会保留。</p><div class="grid">${p(8)
        .map(
          (i) =>
            `<button data-level="${i}" class="${b().level === i ? "chosen" : ""}">第 ${i + 1} 关 <small>${b().scores[i] != null ? "独立答对 " + b().scores[i] + " / 5" : b().level === i ? "当前关卡" : "开始挑战"}</small></button>`,
        )
        .join("")}</div><button data-a="restart" class="outline wide">${t("restart")}重新开始本关</button>`,
    );
  }
  function ti() {
    W(
      "选择成语库",
      `<p>每组 40 个成语，进度分别保存。</p><div class="groupList">${w
        .map(
          (i, e) =>
            `<button data-group="${e}" class="${e === o.g ? "chosen" : ""}"><span>${i}<small>${["生活用语与常见寓言", "典故、人物与情景表达", "词义辨析与阅读积累"][e]}</small></span><b>${
              p(40, e * 40).filter((l) => {
                var s;
                return (s = o.seen[l]) == null ? undefined : s.star;
              }).length
            } / 40</b>${t("next", 16)}</button>`,
        )
        .join("")}</div>`,
    );
  }
  function H(i) {
    return (
      i
        .map((e) => {
          var m;
          const [l, s, I, a] = c[e];
          return `<details><summary>${l}<small>${o.review[e] ? (C(e) ? "待复习" : "复习中") : (m = o.seen[e]) != null && m.star ? "已点亮" : ""}</small>${t("down", 16)}</summary><div class="definition"><b>${a}</b><p>${s}</p><p>例句　${I}</p><button data-keep="${e}">${o.review[e] ? "移出复习本" : "＋ 加入复习本"}</button></div></details>`;
        })
        .join("") || "<p>没有匹配的成语。</p>"
    );
  }
  function mi() {
    W(
      "成语卡",
      `<button class="primary flashopen" data-a="flash">翻卡自测 · ${w[o.g]} ${t("next", 16)}</button><input id="search" type="search" placeholder="在 120 条成语中搜索字词或意思" aria-label="搜索成语"><div id="cards">${H(p(120))}</div>`,
    );
    r("#search").oninput = (i) => {
      r("#cards").innerHTML = H(p(120).filter((e) => c[e].some((l) => l.includes(i.target.value.trim()))));
    };
  }
  let d = [],
    S = 0;
  function f(i = false) {
    const e = d[S],
      [l, s, I, a] = c[e],
      m = `<div class="front"><small>读一读，想想它的意思</small><strong>${l}</strong><b>${a}</b><span>点击翻面，核对答案</span></div>`,
      _ = `<div class="back"><h3>${l}</h3><p><b>意思　</b>${s}</p><p><b>例句　</b>${I}</p></div>`;
    W(
      "翻卡自测 · " + (S + 1) + " / " + d.length,
      `<button data-a="${i ? "front" : "flip"}" class="flip">${i ? _ : m}</button>${i ? '<div class="flashbuttons"><button class="outline" data-a="later">还要再练</button><button class="primary" data-a="remember">记住了</button></div>' : ""}<p class="footnote">选“还要再练”会加入复习本。翻卡不计星，已在复习本里的成语仍可继续练习。</p>`,
    );
  }
  function M(i) {
    const e = d[S];
    i &&
      ((o.review[e] = {
        step: 0,
        date: 0,
        turn: 0,
        mode: 2,
      }),
      v(),
      B());
    L(i ? "tap" : "star");
    S++;
    S < d.length
      ? f()
      : W(
          "本轮自测完成",
          `<p>已翻看 ${d.length} 张卡片。接下来试试不看答案，自己把成语拼出来。</p><button class="primary wide" data-a="review">查看复习本</button><button class="outline wide" data-a="close">继续闯关</button>`,
        );
  }
  function U() {
    const i = q();
    W(
      "我的复习本",
      i.length
        ? `<p>共 ${i.length} 条，${i.filter(C).length} 条到期。先练到期的，也可提前复习。每次最多练 5 条。</p><button class="primary wide" data-a="practice">开始复习 ${t("next")}</button><div id="revList">${H(i)}</div>`
        : `<div class="empty">${t("book", 52)}<h3>复习本还是空的</h3><p>答错、看过提示或答案的成语会自动加入。也可以从成语卡中挑选。</p><button data-a="library" class="primary wide">去看成语卡</button></div>`,
    );
  }
  function R() {
    const i = n.right === n.order.length;
    n.review || ((n.scores[n.level] = Math.max(n.scores[n.level] || 0, n.right)), v());
    const e = n.review ? "back" : n.level === 7 ? "levels" : "advance";
    W(
      n.review ? "复习结束" : "本关完成",
      `<div class="result">${t("star", 42)}<strong>${n.right} / ${n.order.length}</strong>独立答对</div><p>点开成语，看看它的读音、意思和用法。</p>${H(n.order)}<button class="primary wide" data-a="${e}">${n.review ? "回到闯关" : n.level === 7 ? "选择关卡" : "下一关"} ${t("next")}</button><button class="outline wide" data-a="${n.review ? "practice" : "restart"}">${n.review ? "再练一组" : "再玩一次"}</button>`,
    );
    L(i ? "crown" : "shore");
  }
  function V() {
    if (u.solved) {
      if (!n.interrupt) {
        if (n.n + 1 === n.order.length) {
          R();
          return;
        }
        n.n++;
      }
      n.active = null;
      z();
    }
  }
  function Li(i) {
    if (n.review || n.interrupt) {
      if (u.solved) {
        y("请先点下一题");
        return;
      }
      if (i === u.mode) return;
      const e = u;
      n.active = Q(u.id, i);
      n.active.hinted = e.hinted;
      n.active.wrong = e.wrong;
      z();
      return;
    }
    i !== o.m && ((o.m = i), j(), L("tap"));
  }
  function vi() {
    W(
      "怎么玩",
      '<div class="rules"><h3>每关练 5 个成语</h3><p>点上方字库切换难度。拼字时按顺序选字，点已填的字可以取回。另两种玩法可以练习选词和辨义。</p><h3>想不起来怎么办？</h3><p>点“提示”补一个字或排除一个选项。看过提示、答案或答错的成语，完成题目后会进入复习本。</p><h3>怎样记得更久？</h3><p>同一字库答完另外 3 题或过 10 分钟后，游戏会在新题间穿插回顾。独立答对后再隔 15、40、80 题或 1、3、7 天复习，先到为准。连续独立答对 4 次会移出复习本。</p><p>每个成语首次独立答对得到一颗星。进度仅保存在当前浏览器。</p><button class="primary wide" data-a="close">知道啦</button></div>',
    );
  }
  function Oi() {
    W(
      "学习足迹",
      `<div class="result">${t("star", 39)}<strong>${F()} / 120</strong></div><p>每个成语独立答对就能点亮一颗星，重复练习不重复计星。</p>${w
        .map(
          (i, e) =>
            `<div class="stat">${i}<b>${
              p(40, e * 40).filter((l) => {
                var s;
                return (s = o.seen[l]) == null ? undefined : s.star;
              }).length
            } / 40</b></div>`,
        )
        .join("")}<button class="primary wide" data-a="review">复习本 · ${q().length} 条</button>`,
    );
  }
  const D = {
    flash: () => {
      d = h(p(40, o.g * 40)).slice(0, 10);
      S = 0;
      f();
    },
    flip: () => f(true),
    front: () => f(),
    later: () => M(true),
    remember: () => M(false),
    next: V,
    undo: () => {
      u.selected.pop();
      v();
      k();
      L("tap");
    },
    hint: ai,
    reveal: () => {
      u.hinted = true;
      x();
    },
    levels: si,
    groups: ti,
    library: mi,
    review: U,
    rules: vi,
    report: Oi,
    close: () => O.close(),
    advance: () => Z(n.level + 1),
    back: () => j(),
    practice: () => {
      const i = q();
      if (!i.length) {
        j();
        y("复习本已清空，继续闯关吧");
        return;
      }
      j(i);
      L("sail");
    },
    restart: () => Z(b().level),
  };
  r("#sound").onclick = () => {
    o.audio = !o.audio;
    g.pause();
    v();
    P();
    L("tap");
    y(o.audio ? "已开启音效" : "已关闭音效");
  };
  for (const [i, e] of Object.entries({
    group: "groups",
    stars: "report",
    help: "rules",
    levels: "levels",
    library: "library",
    review: "review",
  }))
    r("#" + i).dataset.a = e;
  r("#help").innerHTML = t("help", 24);
  r("#levels").innerHTML = t("grid", 18) + "选关";
  r("#library").innerHTML = t("book", 20) + "成语卡";
  document.addEventListener("click", (i) => {
    var s, I;
    const e = i.target.closest("button");
    if (!e || e.disabled) return;
    const l = e.dataset;
    if (l.a) {
      (s = D[l.a]) == null || s.call(D);
      return;
    }
    if (l.mode != null) return Li(+l.mode);
    if (l.group != null) {
      o.g = +l.group;
      j();
      L("tap");
      return;
    }
    if (l.level != null) {
      +l.level === b().level ? j() : Z(+l.level);
      L("sail");
      return;
    }
    if (l.pick != null) return T(+l.pick);
    if (l.choice != null) return ri(+l.choice);
    if (l.slot != null) {
      u.selected.length > +l.slot && (u.selected.splice(+l.slot, 1), v(), k(), L("tap"));
      return;
    }
    if (l.keep != null) {
      const a = +l.keep;
      if (
        (o.review[a]
          ? delete o.review[a]
          : (o.review[a] = {
              step: 0,
              date: 0,
              turn: 0,
              mode: 2,
            }),
        v(),
        B(),
        r("#revList"))
      )
        return U();
      e.textContent = o.review[a] ? "移出复习本" : "＋ 加入复习本";
      e.closest("details").querySelector("small").textContent = o.review[a]
        ? "待复习"
        : (I = o.seen[a]) != null && I.star
          ? "已点亮"
          : "";
    }
  });
  O.addEventListener("click", (i) => {
    if (i.target === O) {
      const e = O.getBoundingClientRect();
      (i.clientY < e.top || i.clientY > e.bottom || i.clientX < e.left || i.clientX > e.right) && O.close();
    }
  });
  document.addEventListener("keydown", (i) => {
    if (!(O.open || i.altKey || i.ctrlKey || i.metaKey)) {
      if (u.solved && i.key === "Enter") {
        i.preventDefault();
        V();
        return;
      }
      !u.solved &&
        u.mode === 0 &&
        (i.key === "Backspace" ? (i.preventDefault(), D.undo()) : /^[1-8]$/.test(i.key) && T(+i.key - 1));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && g.pause();
  });
  P();
  j();
  Y || y("当前浏览器无法保存进度");
  function pi(i) {
    return i;
  }
})();
