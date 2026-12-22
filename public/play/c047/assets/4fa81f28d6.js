"use strict";

(() => {
  const p = (i) => document.querySelector(i);
  const h = p("#fx"),
    u5 = {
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
    I = (i, e = 19) =>
      `<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${u5[i]}</svg>`,
    t5 = {
      days: [
        [
          "春游出发啦",
          "今天风和日丽，小虎和伙伴们欢天喜地，一路唱着歌来到山谷。五颜六色的野花挤满了小路，树上传来清脆的歌声。小虎深吸一口气，说：“这就是鸟语花香呀！”",
        ],
        [
          "小队长的背包",
          "第一次当队长，小虎心里七上八下的。他站在路口东张西望，嘴里自言自语：“我的地图呢？”他手忙脚乱地翻遍背包，松鼠却指了指他的帽檐。原来地图就夹在那里！",
        ],
        [
          "池塘里的秘密",
          "天空万里无云，一群小蝌蚪在池塘里成群结队地游动。荷叶上，一只青蛙趴着一动不动。小虎目不转睛地盯着它，忽然，一条长舌头卷走了蚊子！",
        ],
        [
          "星光集市",
          "傍晚，村民们从四面八方赶来，集市上人山人海。猜灯谜的摊子前，孩子们争先恐后地举手。小虎猜中了最后一道谜语，捧着花灯回家时，千家万户都亮起了灯。",
        ],
        [
          "投壶小能手",
          "两只陶壶长得一模一样，怎么偏偏投不中左边的呢？原来小虎总是三心二意，投的时候还偷看别人的分数。他静下心来，一心一意地练了好几天，终于能百发百中了。",
        ],
        [
          "雪地里的黑影",
          "电影里，北风把村庄变成了一片冰天雪地。被狼追过的小兔像惊弓之鸟，一见黑影就跑。走近一看，原来是棵树！“真是杯弓蛇影！”小兔笑了，“下次可别为一棵树大惊小怪啦。”",
        ],
        [
          "寓言猜猜看",
          "小虎给大家出谜语：“谁把井口当成了整片天？”“井底之蛙！”“谁想靠运气白捡兔子？”“守株待兔！”小兔又画了一条长脚的蛇和一头听琴的牛，大家抢着喊：“画蛇添足！对牛弹琴！”",
        ],
        [
          "小小菜园",
          "豆苗刚发芽，松鼠就想拉一拉。小虎忙拦住他：“可别拔苗助长！”后来，兔子钻进来啃掉了几株豆苗。大家没有半途而废，赶紧修好篱笆，算是亡羊补牢。他们持之以恒地照料菜园，终于收获了一篮豆子。",
        ],
        [
          "森林小剧场",
          "狐狸借着老虎的威风赶走了小兽，《狐假虎威》演完了。接着，小熊捂住耳朵去偷铃，演的是《掩耳盗铃》。小虎在《叶公好龙》里扮真龙，最后又拿着一支不会吹的竽，混进乐队演《滥竽充数》。",
        ],
        [
          "彩笔去哪儿了",
          "小兔以为松鼠拿走了彩笔。直到小虎从画架背后找出笔盒，事情才水落石出。小兔恍然大悟：“是我自己放错了！”他赶紧去向松鼠负荆请罪。小虎举起笔盒说：“你的宝贝现在完璧归赵啦！”",
        ],
        [
          "树上的新家",
          "工坊里，木片和工具摆放得井井有条。小虎迫不及待地打开图纸，跟老师做了个鸟屋。老师小心翼翼地把它固定在树上。一场大风过后，小虎跑去一看，鸟屋安然无恙，门口还多了根羽毛。",
        ],
        [
          "给鱼儿点眼睛",
          "画鱼前，水獭爷爷观察了好几天，落笔时已经胸有成竹。大家聚精会神地看着他挥动画笔。最后，他给鱼眼添了一点亮光。这画龙点睛的一笔，让整条鱼都显得栩栩如生。",
        ],
        [
          "绳结变魔术",
          "大家专心致志地跟老师学打绳结。小虎练了几十次，手指一绕就能打好，真是熟能生巧！松鼠举一反三，用同样的办法编了个提手。他俩互相教对方自己的拿手本领，一起取长补短。",
        ],
        [
          "树下故事会",
          "小熊讲起了小猫钓鱼的故事，大家听得津津有味。他把小猫打哈欠的样子学得惟妙惟肖。故事刚讲完，伙伴们便异口同声地说：“再讲一个吧！”直到月亮升起，大家才依依不舍地道别。",
        ],
        [
          "山谷的另一边",
          "穿过窄窄的石门，眼前豁然开朗。清风带着草木的香气，让人心旷神怡。远处的瀑布、近处的花田，处处美不胜收。难怪每天到这里写生的人都络绎不绝！",
        ],
        [
          "会说话的画",
          "山道旁有四幅壁画。第一幅里，祖逖听见鸡叫就起来练剑，这是闻鸡起舞。第二幅里，老爷爷带着家人挖山，这是愚公移山。小虎认出了第三幅里的刘备和诸葛亮，喊道：“三顾茅庐！”最后一幅画着一队口渴的士兵，听说前方有梅林，嘴里就有了口水。小兔猜出了画名：“望梅止渴！”",
        ],
        [
          "迷路的小虎",
          "河道改了，小虎还照着旧地图找桥。河狸说：“这不是刻舟求剑吗？咱们别只在屋里纸上谈兵，去看看吧。”小虎为省几步路，抄小路却多走了一个小时，真是因小失大。再一看指南针，想往南却往北走，简直南辕北辙！",
        ],
        [
          "风中的帐篷",
          "风把帐篷吹得快要翻过去了。千钧一发之际，老师一把拉住绳子。邻居送来了急需的地钉，真是雪中送炭！大家同心协力，重新搭好了帐篷。雨停后，小虎又挂上一串彩灯，给漂亮的帐篷锦上添花。",
        ],
        [
          "树叶做的地图",
          "松鼠别出心裁，要用落叶拼一幅营地地图。他找叶子找得几乎废寝忘食。小虎一丝不苟地核对每条小路。地图已经很漂亮了，松鼠还想精益求精，又用细细的叶脉拼出了小桥的栏杆。",
        ],
        [
          "旧笔记的新发现",
          "分享会上，小虎开门见山地问：“怎样才能学好成语？”老师指着旧笔记，意味深长地说：“老朋友也会带来新发现。”小虎重读旧故事，果然懂得了新的道理。他把温故知新写在第一页，决定从读懂到会用，循序渐进地练习。",
        ],
        [
          "山顶毕业礼",
          "毕业礼上，鼓声隆隆，仿佛千军万马奔腾而来。杂技、舞蹈、皮影戏接连上演，让人应接不暇。最后，小虎用抑扬顿挫的声音朗诵了自己写的诗。他把诗送给一路帮助过他的老师和伙伴，感谢大家的陪伴。这就是饮水思源。",
        ],
      ],
      words: [
        [
          "风和日丽",
          "微风轻轻吹，阳光明亮，形容天气晴好。",
          "今天微风轻拂，阳光明媚，正是风和日丽的好天气。",
          "fēng hé rì lì",
        ],
        ["欢天喜地", "形容非常欢喜。", "听说比赛得了第一名，同学们欢天喜地，拍起手来。", "huān tiān xǐ dì"],
        ["五颜六色", "形容颜色很多，很好看。", "花坛里开满了五颜六色的小花。", "wǔ yán liù sè"],
        [
          "鸟语花香",
          "小鸟鸣叫，花儿飘香，形容春天的美好景象。",
          "走进公园，耳边是清脆的鸣叫，鼻尖是淡淡的芬芳，真是鸟语花香。",
          "niǎo yǔ huā xiāng",
        ],
        [
          "七上八下",
          "形容心里不安，像一会儿升起，一会儿落下。",
          "轮到我上台时，我心里七上八下的。",
          "qī shàng bā xià",
        ],
        [
          "东张西望",
          "向这边看看，又向那边看看。",
          "他在车站东张西望，寻找来接他的舅舅。",
          "dōng zhāng xī wàng",
        ],
        ["自言自语", "自己跟自己说话。", "他翻着书包自言自语：“笔呢？”", "zì yán zì yǔ"],
        [
          "手忙脚乱",
          "形容做事慌张，没有条理。",
          "第一次独自下厨，我一会儿找盐，一会儿关火，弄得手忙脚乱。",
          "shǒu máng jiǎo luàn",
        ],
        [
          "万里无云",
          "辽阔的天空没有一片云，形容天气晴朗。",
          "今天万里无云，天蓝得像一块宝石。",
          "wàn lǐ wú yún",
        ],
        [
          "成群结队",
          "许多人或动物聚在一起，组成一群群、一队队。",
          "大雁成群结队地向南飞去。",
          "chéng qún jié duì",
        ],
        [
          "一动不动",
          "身体或物体静止着，丝毫没有移动。",
          "小猫趴在草丛里一动不动，连尾巴尖也没晃一下。",
          "yī dòng bù dòng",
        ],
        [
          "目不转睛",
          "眼珠一动不动，形容看得特别专注。",
          "小鸡快破壳了，我目不转睛地盯着蛋壳，连眼都没眨一下。",
          "mù bù zhuǎn jīng",
        ],
        ["四面八方", "指周围各个方向或各个地方。", "游客从四面八方赶来看花灯。", "sì miàn bā fāng"],
        ["人山人海", "人多得像山和海一样，形容人非常多。", "节日的广场上人山人海。", "rén shān rén hǎi"],
        ["争先恐后", "争着往前，唯恐落在后面。", "大家争先恐后地举手回答问题。", "zhēng xiān kǒng hòu"],
        ["千家万户", "形容有很多很多人家。", "夜幕降临，千家万户亮起了灯。", "qiān jiā wàn hù"],
        ["一模一样", "外表或样子完全相同。", "这两把小伞长得一模一样。", "yī mú yī yàng"],
        [
          "三心二意",
          "心思不专一，一会儿想这样，一会儿想那样。",
          "做作业时别三心二意，一会儿玩笔，一会儿看窗外。",
          "sān xīn èr yì",
        ],
        [
          "一心一意",
          "心思集中在一件事上，没有别的念头。",
          "她一心一意地给小狗搭窝，连点心都忘了吃。",
          "yī xīn yī yì",
        ],
        [
          "百发百中",
          "每次都命中目标，比喻很有把握。",
          "他投沙包的本领真好，几乎百发百中。",
          "bǎi fā bǎi zhòng",
        ],
        [
          "冰天雪地",
          "到处是冰和雪，形容天气非常寒冷。",
          "在南极的冰天雪地里，企鹅排着队前进。",
          "bīng tiān xuě dì",
        ],
        [
          "惊弓之鸟",
          "受过惊吓的鸟，形容受过惊吓后遇到一点动静就害怕的人。",
          "被狗追过一次后，他像惊弓之鸟，听到叫声就躲。",
          "jīng gōng zhī niǎo",
        ],
        [
          "杯弓蛇影",
          "把杯中弓的影子当成蛇，比喻疑神疑鬼，自己吓自己。",
          "把窗外的树影看成怪物，真是杯弓蛇影。",
          "bēi gōng shé yǐng",
        ],
        [
          "大惊小怪",
          "遇到平常的小事却表现得特别惊讶。",
          "小猫只是打了个喷嚏，你别大惊小怪，吓得大家都跑过来。",
          "dà jīng xiǎo guài",
        ],
        [
          "井底之蛙",
          "坐在井里看天的青蛙，比喻眼界狭窄的人。",
          "多出去走走，别做只知道家乡风景的井底之蛙。",
          "jǐng dǐ zhī wā",
        ],
        [
          "守株待兔",
          "守在树桩旁等兔子来撞，比喻不去努力，只想碰运气。",
          "捡过一次球，就天天坐在原地等球滚来，这不是守株待兔吗？",
          "shǒu zhū dài tù",
        ],
        [
          "画蛇添足",
          "蛇已经画好了还给它加脚，比喻多做了没必要的事，反而弄坏了。",
          "这幅画已经很美了，再画一个太阳就是画蛇添足。",
          "huà shé tiān zú",
        ],
        [
          "对牛弹琴",
          "比喻说话不看对象，白费口舌。",
          "给刚学数数的弟弟讲方程，简直是对牛弹琴。",
          "duì niú tán qín",
        ],
        [
          "拔苗助长",
          "把禾苗往上拔来帮它生长，比喻急于求成反而有害。",
          "为了让幼苗快长而天天施浓肥，无异于拔苗助长。",
          "bá miáo zhù zhǎng",
        ],
        [
          "半途而废",
          "事情做到一半就停下，没能坚持到底。",
          "练琴遇到困难，千万不要半途而废。",
          "bàn tú ér fèi",
        ],
        [
          "亡羊补牢",
          "羊丢了再修羊圈，比喻出了问题及时补救，还不算晚。",
          "丢了两只羊后，他赶快修好围栏，真是亡羊补牢。",
          "wáng yáng bǔ láo",
        ],
        ["持之以恒", "长久地坚持做一件事情。", "学习书法需要持之以恒，不能只练几天。", "chí zhī yǐ héng"],
        [
          "狐假虎威",
          "狐狸借老虎的威风吓人，比喻借别人的威势欺压人。",
          "故事里的小跟班仗着大王的势力狐假虎威。",
          "hú jiǎ hǔ wēi",
        ],
        [
          "掩耳盗铃",
          "捂住自己的耳朵去偷铃，比喻自己欺骗自己。",
          "把错题遮起来就当自己全会了，真是掩耳盗铃。",
          "yǎn ěr dào líng",
        ],
        [
          "叶公好龙",
          "嘴上说喜欢龙，真龙来了却害怕，比喻表面喜爱，实际并不喜爱。",
          "他说喜欢探险，刚到洞口就要回去，真是叶公好龙。",
          "yè gōng hào lóng",
        ],
        [
          "滥竽充数",
          "不会吹竽却混在乐队里，比喻没有本领却混在行家中。",
          "合唱要人人开口，谁也不能滥竽充数。",
          "làn yú chōng shù",
        ],
        [
          "水落石出",
          "水退了，石头露出来了，比喻事情的真相显露出来。",
          "经过仔细调查，丢失钥匙的事终于水落石出。",
          "shuǐ luò shí chū",
        ],
        ["恍然大悟", "一下子完全明白过来。", "看完图解，我才恍然大悟，原来机关藏在底下。", "huǎng rán dà wù"],
        [
          "负荆请罪",
          "背着荆条去认错，表示诚恳地向人道歉。",
          "他知道自己误会了朋友，便主动登门负荆请罪。",
          "fù jīng qǐng zuì",
        ],
        [
          "完璧归赵",
          "把宝玉完整地送还赵国，比喻把原物完整地归还主人。",
          "借来的画册我已经看完，今天就完璧归赵。",
          "wán bì guī zhào",
        ],
        ["井井有条", "形容做事有条理，丝毫不乱。", "她把班级图书角整理得井井有条。", "jǐng jǐng yǒu tiáo"],
        ["迫不及待", "急切得不能再等。", "这本书我等了一个月，一收到就迫不及待地读了起来。", "pò bù jí dài"],
        [
          "小心翼翼",
          "形容举动十分谨慎，一点也不敢疏忽。",
          "生怕蛋壳碎了，他小心翼翼地把它放进铺了棉花的盒子。",
          "xiǎo xīn yì yì",
        ],
        ["安然无恙", "平平安安，没有受到损伤。", "大风过后，树上的鸟巢依然安然无恙。", "ān rán wú yàng"],
        [
          "胸有成竹",
          "画竹子前心里已有完整的竹子，比喻做事前已有充分把握。",
          "上台前他已经练习多次，此刻显得胸有成竹。",
          "xiōng yǒu chéng zhú",
        ],
        [
          "聚精会神",
          "集中全部精神，形容注意力很集中。",
          "观众聚精会神地看着魔术师的双手。",
          "jù jīng huì shén",
        ],
        [
          "画龙点睛",
          "比喻在关键处加上精彩的一笔，让整体更生动。",
          "结尾那句话为整篇文章起到了画龙点睛的作用。",
          "huà lóng diǎn jīng",
        ],
        [
          "栩栩如生",
          "形容艺术作品中的形象生动得像活的一样。",
          "木匠把这只小松鼠刻得栩栩如生。",
          "xǔ xǔ rú shēng",
        ],
        ["专心致志", "把心思全部集中在一件事上。", "同学们专心致志地听老师讲解。", "zhuān xīn zhì zhì"],
        [
          "熟能生巧",
          "一件事做得熟练了，就能找到巧妙的办法。",
          "起初她穿针要好几分钟，现在一下就能穿过，真是熟能生巧。",
          "shú néng shēng qiǎo",
        ],
        [
          "举一反三",
          "从一件事类推，懂得其他同类的事情。",
          "老师只讲了一个例子，她就能举一反三。",
          "jǔ yī fǎn sān",
        ],
        ["取长补短", "吸取别人的长处，弥补自己的不足。", "小组成员相互学习，取长补短。", "qǔ cháng bǔ duǎn"],
        [
          "津津有味",
          "形容特别有兴趣，或吃得很有滋味。",
          "这本童话我读了三遍，仍然读得津津有味。",
          "jīn jīn yǒu wèi",
        ],
        [
          "惟妙惟肖",
          "形容描写或模仿得非常逼真。",
          "她把小猫伸懒腰的样子模仿得惟妙惟肖。",
          "wéi miào wéi xiào",
        ],
        ["异口同声", "不同的人说出同样的话。", "大家异口同声地喊道：“准备好了！”", "yì kǒu tóng shēng"],
        ["依依不舍", "十分留恋，不愿意离开。", "夏令营结束了，我们依依不舍地告别。", "yī yī bù shě"],
        [
          "豁然开朗",
          "眼前突然变得开阔明亮，也比喻思路一下子打开。",
          "走出狭窄的山洞，眼前豁然开朗。",
          "huò rán kāi lǎng",
        ],
        ["心旷神怡", "心情舒畅，精神愉快。", "山顶的清风和美景令人心旷神怡。", "xīn kuàng shén yí"],
        [
          "美不胜收",
          "美好的东西太多，一时欣赏不过来。",
          "春天的江南，桃红柳绿，碧水如镜，真是美不胜收。",
          "měi bù shèng shōu",
        ],
        [
          "络绎不绝",
          "形容来往的人或车马前后相接，连续不断。",
          "来参观科技展的游客络绎不绝，门口的队伍一直没断过。",
          "luò yì bù jué",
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
          "刻舟求剑",
          "在船上刻记号找掉进水里的剑，比喻拘泥旧办法，不知变通。",
          "道路已经改了，还按旧地图找路，无异于刻舟求剑。",
          "kè zhōu qiú jiàn",
        ],
        [
          "纸上谈兵",
          "只在纸上谈论用兵，比喻只讲理论，解决不了实际问题。",
          "讨论了半天还没动手做实验，终究是纸上谈兵。",
          "zhǐ shàng tán bīng",
        ],
        [
          "因小失大",
          "为了小利益，反而失去更大的利益。",
          "为了省一元车费，结果错过了比赛，真是因小失大。",
          "yīn xiǎo shī dà",
        ],
        [
          "南辕北辙",
          "想往南去却把车赶向北，比喻行动和目的相反。",
          "想提高效率却不断增加重复劳动，真是南辕北辙。",
          "nán yuán běi zhé",
        ],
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
        ["同心协力", "大家心往一处想，劲往一处使。", "同学们同心协力，很快布置好了教室。", "tóng xīn xié lì"],
        [
          "锦上添花",
          "在美丽的织锦上再加鲜花，比喻使好事更好。",
          "这段配乐为本就精彩的表演锦上添花。",
          "jǐn shàng tiān huā",
        ],
        [
          "别出心裁",
          "独创一格，想出与众不同的办法。",
          "别人把贺卡画在纸上，她却别出心裁，把祝福写在贝壳上。",
          "bié chū xīn cái",
        ],
        [
          "废寝忘食",
          "顾不上睡觉，忘记吃饭，形容非常专心努力。",
          "为了修好古钟，师傅几乎到了废寝忘食的地步。",
          "fèi qǐn wàng shí",
        ],
        [
          "一丝不苟",
          "连最细小的地方也不马虎，形容做事非常认真。",
          "校对员一丝不苟，连标点都逐一核对。",
          "yī sī bù gǒu",
        ],
        [
          "精益求精",
          "已经很好了，还要求做得更好。",
          "模型已经得了金奖，工程师仍精益求精，把误差又缩小了一半。",
          "jīng yì qiú jīng",
        ],
        [
          "开门见山",
          "比喻说话或写文章直接讲主题。",
          "班长开门见山地提出了今天要讨论的问题。",
          "kāi mén jiàn shān",
        ],
        [
          "意味深长",
          "话语或动作包含深刻含义，值得细细体会。",
          "老师意味深长地说：“答案也许就在你的问题里。”",
          "yì wèi shēn cháng",
        ],
        [
          "温故知新",
          "温习旧知识，从中得到新的理解和体会。",
          "重读旧笔记时我有了新的发现，真是温故知新。",
          "wēn gù zhī xīn",
        ],
        [
          "循序渐进",
          "按照一定的步骤，逐渐深入或提高。",
          "练习长跑要循序渐进，逐步增加距离。",
          "xún xù jiàn jìn",
        ],
        ["千军万马", "形容军队数目很多，声势浩大。", "鼓声一响，仿佛有千军万马奔腾而来。", "qiān jūn wàn mǎ"],
        [
          "应接不暇",
          "景物太多看不过来，或事务太多来不及应付。",
          "小摊上玩具太多，我看了这件又看那件，眼睛都应接不暇了。",
          "yìng jiē bù xiá",
        ],
        [
          "抑扬顿挫",
          "形容声音高低起伏，停顿转折富有节奏。",
          "他朗诵得抑扬顿挫，把诗的情感表现了出来。",
          "yì yáng dùn cuò",
        ],
        [
          "饮水思源",
          "喝水时想到水的来源，比喻得到帮助后不忘本。",
          "毕业多年，她仍饮水思源，常回母校帮助学弟学妹。",
          "yǐn shuǐ sī yuán",
        ],
      ],
    };
  Object.assign(u5, {
    camp: '<path d="m9 2 12 18h-7l-2-5-3 5H2L15 2" fill="#ffbe54" stroke="#b36a2b"/><path d="M2 20h20" stroke="#438955"/>',
    medal:
      '<path d="m8 12-3 10 7-3 7 3-3-10" fill="#ff7958" stroke="#ed6841"/><circle cx="12" cy="9" r="8" fill="#ffcf50" stroke="#ec9d2b"/><path d="m9 9 2 2 4-4" stroke="#fff"/>',
    album:
      '<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1Z" fill="#b9e9ff" stroke="#429bc8"/><path d="M12 6v15M5 9l3 1m8 0 3-1" stroke="#429bc8"/>',
    memo: '<rect x="5" y="4" width="15" height="18" rx="3" fill="#ffe798" stroke="#d89b40"/><path d="M3 9h4m-4 7h4" stroke="#b97a30"/><path d="m11 15 7-10 3 2-7 10-4 2Z" stroke="#19a783" fill="#80dbad"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h1m5 0h1"/>',
    back: '<path d="m14 5-7 7 7 7"/>',
    arrow: '<path d="M3 12h17m-7-7 7 7-7 7" stroke-width="2.8"/>',
    heart: '<path d="M12 21 3 12C-2 5 6-1 12 6c6-7 14-1 9 6z"/>',
    pink: '<path d="M12 21 3 12C-2 5 6-1 12 6c6-7 14-1 9 6z" fill="#ff8067" stroke="#ff8067"/>',
    search: '<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',
  });
  const { days: d, words: v } = t5,
    P = p("#main"),
    W = p("dialog"),
    b5 = p("#days"),
    g5 = p("#shell"),
    j5 = p("nav"),
    l5 = "tbl.camp.21.v1",
    y = (i) => [0, 1, 2, 3].map((e) => 4 * i + e),
    c = (i) => Object.keys(i).map(Number),
    c5 = v.map((i, e) => e),
    k = (i) => {
      let e = i.slice();
      for (let u = e.length - 1; u > 0; u--) {
        let l = Math.floor(Math.random() * (u + 1));
        [e[u], e[l]] = [e[l], e[u]];
      }
      return e;
    },
    X = () => {
      const i = new Date();
      return Date.UTC(i.getFullYear(), i.getMonth(), i.getDate()) / 864e5;
    },
    U = () => c(a.plan).filter((i) => a.plan[i].due <= X() && !a.bad[i]),
    $ = () => [...c(a.bad), ...U()];
  let a = {
      day: 0,
      done: {},
      bad: {},
      plan: {},
      fav: {},
      runs: {},
      audio: true,
      corrected: 0,
    },
    B = false;
  try {
    Object.assign(a, JSON.parse(localStorage.getItem(l5)) || {});
  } catch {
    B = true;
  }
  let i5,
    g = "home",
    w = "all",
    o = null,
    C = Math.floor(a.day / 7),
    H = "";
  function n5(i) {
    clearTimeout(i5);
    p("#toast").textContent = i;
    p("#toast").classList.add("show");
    i5 = setTimeout(() => p("#toast").classList.remove("show"), 2200);
  }
  function D() {
    try {
      localStorage.setItem(l5, JSON.stringify(a));
    } catch {
      B || n5("浏览器未允许保存，进度仅在本次打开时有效");
      B = true;
    }
  }
  function j(i = "tap") {
    var u;
    if (!a.audio) return;
    const e = "./audio/" + i + ".mp3";
    try {
      h.pause();
      const l = K5(e, i);
      h.getAttribute("src") === l && !h.error ? (h.currentTime = 0) : (h.src = l);
      (u = h.play()) == null || u.catch(() => {});
    } catch {}
  }
  function o5() {
    p("#sound").innerHTML = I(a.audio ? "sound" : "off", 20);
    p("#sound").setAttribute("aria-label", a.audio ? "关闭音效" : "开启音效");
  }
  p("#sound").onclick = () => {
    a.audio = !a.audio;
    h.pause();
    D();
    o5();
    j();
  };
  p("#help").innerHTML = I("help", 20);
  p("#help").onclick = () => {
    j();
    R(
      "训练营指南",
      '<div class="info"><b>每天一篇故事，四个成语</b><p>点击彩色成语就能看读音、意思和例句。读完故事，拼好 4 个成语，再完成 4 道选词题。</p><b>答完 8 题，完成一次打卡</b><p>每关只记一次打卡，重练会保留最好成绩。21 关可以自由选择。</p><b>复习能让记忆更牢</b><p>答错或用过提示的词会进入复习本。第一次通关后，新词隔 1 天复习，答对后再隔 3 天、7 天复习。</p><small>进度保存在当前设备的浏览器里。清理数据或更换设备后，记录可能会丢失。拼音按词典本调标注。</small></div>',
    );
  };
  function s(i, e, u = "", l = "", n = "") {
    return `<button class="${u}" data-go="${i}" data-id="${l}" ${n}>${e}</button>`;
  }
  const k5 = () => s("close", I("close", 21), "circle", "", 'aria-label="关闭"');
  function R(i, e) {
    W.innerHTML = `<div class="bar"><h2 id="modalTitle">${i}</h2>${k5()}</div><div class="inside">${e}</div>`;
    W.open || W.showModal();
    W.scrollTop = 0;
  }
  W.addEventListener("click", (i) => {
    if (i.target === W) {
      let e = W.getBoundingClientRect();
      (i.clientX < e.left || i.clientX > e.right || i.clientY < e.top || i.clientY > e.bottom) && W.close();
    }
  });
  const x = (i) => {
      let [e, , , u] = v[i];
      return `<span class="zi">${u
        .split(" ")
        .map((l, n) => `<span><small class="${l.length > 4 ? "long" : ""}">${l}</small>${e[n]}</span>`)
        .join("")}</span>`;
    },
    h5 = (i) =>
      `<div class="info"><b>意思</b><p>${v[i][1]}</p><b>例句</b><p>${v[i][2].replace(v[i][0], `<em>${v[i][0]}</em>`)}</p></div>`,
    I5 = (i) => s("fav", I(a.fav[i] ? "pink" : "heart") + (a.fav[i] ? "已收藏" : "收藏成语"), "soft fav", i);
  function q5(i) {
    R(
      "第 " + (1 + Math.floor(i / 4)) + " 天 · 成语卡",
      `<div class="big">${x(i)}</div>${h5(i)}<div class="row">${I5(i)}${s("close", "记住啦", "primary mini")}</div>`,
    );
  }
  const T = () => c(a.done).length,
    S5 = [
      ["home", "camp", "训练营"],
      ["book", "album", "成语库"],
      ["review", "memo", "复习本"],
      ["badges", "medal", "我的徽章"],
    ];
  function s5() {
    j5.innerHTML = S5.map(([i, e, u]) =>
      s(
        i,
        I(e, 26) + u + (i === "review" && $().length ? `<sup>${$().length}</sup>` : ""),
        "",
        i,
        g === i ? 'aria-current="page"' : "",
      ),
    ).join("");
  }
  function Y(i) {
    g5.className = g;
    P.innerHTML = i;
    s5();
    window.scrollTo(0, 0);
  }
  function r5(i, e = false) {
    const u = i in a.done,
      l = a.day === i;
    return s(
      "day",
      e
        ? `<strong>第 ${i + 1} 天</strong><span>${d[i][0]}</span>${u ? I("check") : a.runs[i] ? "继续" : I("next", 16)}`
        : `<span>${u ? I("check", 17) : i + 1}</span>`,
      (l ? "current " : "") + (u ? "done " : "") + (a.runs[i] ? "part" : ""),
      i,
      `aria-label="第 ${i + 1} 天 ${d[i][0]} ${u ? "已打卡" : ""}"`,
    );
  }
  function m5() {
    b5.innerHTML = `<div class="bar"><h3>${I("flag", 20)}打卡进度</h3><span class="score"><strong>${T()}</strong> / 21 天</span></div>
 <div class="rail">${s("week", I("back", 18), "", -1, 'aria-label="上一周" ' + (C === 0 ? "disabled" : ""))}${Array.from(
   {
     length: 7,
   },
   (i, e) => r5(e + C * 7),
 ).join("")}${s("week", I("next", 18), "", 1, 'aria-label="下一周" ' + (C === 2 ? "disabled" : ""))}</div>
 <div class="week">${["第一周 · 初到营地", "第二周 · 森林探秘", "第三周 · 勇攀高峰"][C]}</div>`;
  }
  function E() {
    g = "home";
    C = Math.floor(a.day / 7);
    m5();
    const i = a.day,
      e = a.runs[i],
      u = i in a.done,
      l = [...d.keys()].map((n) => (n + i + 1) % 21).find((n) => !(n in a.done));
    Y(`<div class="daytop"><b>第 ${i + 1} 天</b><h2>${d[i][0]}</h2>${s("calendar", I("cal", 16) + "选关", "pick")}</div>
 <div class="grid">${y(i)
   .map((n, m) => s("word", x(n), "tile tile" + m, n))
   .join("")}</div>
 <div class="route">${I("book", 16)}读故事<i></i>${I("puzzle", 16)}拼成语<i></i>${I("pen", 16)}选词填空</div>
 ${s("start", (e ? "继续训练 · " + (e.at + 1) + "/8" : u ? "再练一次" : "开始训练") + I("arrow", 22), "primary")}
 ${u ? `<div class="best">本关最好成绩 · ${a.done[i]} / 8 ${l != null ? s("day", "去第 " + (l + 1) + " 天" + I("next", 14), "", l) : s("badges", "查看徽章")}</div>` : ""}`);
  }
  function C5() {
    var i;
    R(
      "21 天训练计划",
      [0, 1, 2]
        .map(
          (e) =>
            `<h3 class="group">${["第一周 · 初到营地", "第二周 · 森林探秘", "第三周 · 勇攀高峰"][e]}</h3><div class="plan">${Array.from(
              {
                length: 7,
              },
              (u, l) => r5(e * 7 + l, true),
            ).join("")}</div>`,
        )
        .join(""),
    );
    (i = W.querySelector(".current")) == null ||
      i.scrollIntoView({
        block: "nearest",
      });
  }
  function z(i, e = "home", u = "") {
    return `<div class="bar top">${s(e, I("back", 20), "circle", "", 'aria-label="返回"')}<h2>${i}</h2>${u || '<span class="spacer"></span>'}</div>`;
  }
  function d5() {
    g = "play";
    let i = a.day,
      e = d[i][1];
    for (let u of y(i)) e = e.replace(v[u][0], s("word", v[u][0], "mark", u));
    Y(
      `${z("第 " + (i + 1) + " 天 · 读故事")}<div class="tale"><div class="paper">${I("book", 32)}<h2>${d[i][0]}</h2><p>${e}</p></div><p class="tip">${I("hint", 18)}点绿色的成语，看拼音、意思和例句</p></div>${s("begin", "读完了，去拼成语" + I("arrow", 21), "primary")}`,
    );
  }
  function L5(i, e = "day") {
    o = {
      queue: i,
      kind: e,
      at: 0,
      score: 0,
      miss: [],
      q: null,
    };
    e === "day" ? (a.runs[a.day] = o) : (a.round = o);
    q();
  }
  const M = () => o.queue[o.at];
  function y5() {
    const [i, e] = M(),
      u = v[i][0],
      l = Math.floor(i / 4),
      n = k([0, 1, 2, 3]).slice(0, 2).sort(),
      m = k(y(l).filter((b) => b !== i)),
      t = k([
        ...new Set(
          m
            .map((b) => v[b][0])
            .join("")
            .split("")
            .filter((b) => !u.includes(b)),
        ),
      ]),
      L = k([u[n[0]], u[n[1]], ...t.slice(0, 3)]),
      r = {
        0: 3,
        3: 0,
        10: 11,
        11: 10,
        22: 23,
        23: 22,
        41: 42,
        42: 41,
        44: 45,
        45: 44,
        57: 58,
        58: 57,
        74: 75,
        75: 74,
        76: 77,
        77: 76,
      },
      K = k([i, ...m.filter((b) => e !== 1 || b !== r[i]).slice(0, 2)]);
    return {
      blank: n,
      rack: L,
      opts: K,
      chosen: [],
      answer: null,
      hint: false,
    };
  }
  function q(i = true) {
    g = "play";
    const [e, u] = M(),
      [l, n, m, t] = v[e],
      L = o.q || (o.q = y5()),
      r = L.answer !== null,
      K = o.queue.length,
      b = o.kind !== "day",
      p5 = b ? "记忆复习" : "第 " + (a.day + 1) + " 天",
      O5 = u === 0 ? "看意思，补全成语" : u === 1 ? "选一选，哪个成语合适？" : "读成语，选出正确的意思";
    let Z = "";
    if (u === 0) {
      const O = L.chosen.map((f) => L.rack[f]),
        G = [...l]
          .map((f, J) => {
            let S = L.blank.indexOf(J);
            return S < 0
              ? `<span>${f}</span>`
              : s(
                  "erase",
                  O[S] || "",
                  "hole " + (r ? (O[S] === f ? "right" : "wrong") : O[S] ? "used" : "blank"),
                  S,
                  `aria-label="第 ${J + 1} 个字，${O[S] || "空白"}" ${r || !O[S] ? "disabled" : ""}`,
                );
          })
          .join("");
      Z = `<p class="prompt">${n}</p><div class="slots">${G}</div>`;
      r ||
        (Z += `<div class="hints">${L.hint ? t : s("hint", I("hint", 18) + "看拼音", "hint")}</div><div class="rack">${L.rack.map((f, J) => s("pick", f, "", J, L.chosen.includes(J) ? "disabled" : "")).join("")}</div><p class="tip">依次点字填空，点已填的字可以撤回</p>`);
    } else
      ((Z =
        u === 1
          ? `<p class="prompt">${m.replace(l, '<span class="line">　　　</span>')}</p>`
          : `<div class="big">${x(e)}</div>`),
        (Z += `<div class="options">${L.opts.map((O, G) => s("answer", `<b>${"ABC"[G]}</b><span>${v[O][u === 1 ? 0 : 1]}</span>${r && O === e ? I("check") : r && L.selected === O ? I("close") : ""}`, "option " + (r ? (e === O ? "right" : L.selected === O ? "wrong" : "") : "") + (u === 2 ? " meaning" : ""), O, r ? "disabled" : "")).join("")}</div>`));
    const A = L.answer && !L.hint,
      v5 = A ? ["答对啦！", "真棒！", "完全正确！"][o.at % 3] : L.answer ? "借助提示答对了" : "再记一次吧",
      W5 = r
        ? `<div class="feed ${A ? "hit" : "miss"}" role="status"><h3>${I(A ? "star" : "hint", 23)}${v5}<small>${A ? "" : "已加入复习本"}</small></h3><div class="pron">${l}<small>${t}</small></div><p>${u === 0 ? m : n}</p></div>${s("next", o.at === K - 1 ? "查看成绩" : (!b && o.at === 3 ? "去选词填空" : "下一题") + I("arrow", 20), "primary")}`
        : "",
      _ = `${z(p5 + " · " + ["拼成语", "选词填空", "辨词义"][u], b ? "review" : "home", '<span class="num">' + (o.at + 1) + " / " + K + "</span>")}<div class="progress"><i style="width:${((o.at + (r ? 1 : 0)) / K) * 100}%"></i></div><div class="quiz"><h2>${O5}</h2>${Z}</div>${W5}`;
    if ((i ? Y(_) : (P.innerHTML = _), D(), r)) {
      const O = P.querySelector(".primary");
      O.getBoundingClientRect().bottom > window.innerHeight &&
        O.scrollIntoView({
          block: "end",
        });
    }
  }
  function F(i, e) {
    e > 2
      ? delete a.plan[i]
      : (a.plan[i] = {
          step: e,
          due: X() + [1, 3, 7][e],
        });
  }
  function e5(i) {
    const e = o.q,
      [u] = M();
    if (e.answer !== null) return;
    e.answer = i;
    const l = i && !e.hint,
      n = o.kind === "review";
    l
      ? (o.score++,
        n &&
          (a.bad[u]
            ? (delete a.bad[u], a.corrected++, F(u, 0))
            : a.plan[u] && a.plan[u].due <= X() && F(u, a.plan[u].step + 1)))
      : (o.miss.includes(u) || o.miss.push(u), (a.bad[u] = (a.bad[u] || 0) + 1), delete a.plan[u]);
    j(i ? "star" : "retry");
    q(false);
  }
  function Y5() {
    const i = o.kind === "day",
      e = a.day,
      u = o.queue.length,
      l = o.score === u;
    i
      ? (e in a.done ||
          y(e).forEach((r) => {
            !a.bad[r] && !a.plan[r] && F(r, 0);
          }),
        (a.done[e] = Math.max(a.done[e] || 0, o.score)),
        delete a.runs[e])
      : delete a.round;
    D();
    j(l ? "crown" : "shore");
    let n = [...d.keys()].map((r) => (r + e + 1) % 21).find((r) => !(r in a.done)),
      m =
        i && n != null
          ? s("day", "去第 " + (n + 1) + " 天" + I("arrow"), "primary", n)
          : s("home", "回到训练营", "primary"),
      t = o.miss.length,
      L = $().length;
    g = "result";
    Y(`<div class="finish"><div class="award">${I(l ? "medal" : "camp", 68)}</div><h2>${i ? (T() === 21 ? "21 天全部打卡！" : "第 " + (e + 1) + " 天打卡成功！") : "本轮复习完成！"}</h2><div class="total"><strong>${o.score}</strong> / ${u}</div><p>${l ? "全部独立答对，小虎为你喝彩！" : "独立答对 " + o.score + " 题，" + t + " 个成语需要再练。"}</p><div class="chips">${[...new Set(o.queue.map((r) => r[0]))].map((r) => s("word", v[r][0], o.miss.includes(r) ? "oops" : "", r)).join("")}</div></div>
 ${L ? s("practice", "去复习 · " + L + " 个成语", "primary") + s("home", "回到训练营", "textbtn") : m}`);
  }
  function a5() {
    g = "book";
    Y(`${z("成语库")}<label class="search">${I("search")}<input id="find" type="search" autocomplete="off" placeholder="搜成语、拼音或意思" aria-label="搜成语、拼音或意思"></label>
 <div class="tabs">${[
   ["all", "全部 84"],
   ["learnt", "已学 " + T() * 4],
   ["fav", "收藏 " + c(a.fav).length],
 ]
   .map(([i, e]) => s("sub", e, w === i ? "active" : "", i))
   .join("")}</div><div id="found"></div>`);
    p("#find").value = H;
    p("#find").oninput = (i) => {
      H = i.target.value;
      N();
    };
    N();
  }
  function Q(i) {
    return i
      .map((e) =>
        s(
          "word",
          x(e) +
            `<span>${a.fav[e] ? I("pink", 15) : ""}第 ${Math.floor(e / 4) + 1} 天 ${I("next", 16)}</span>`,
          "item",
          e,
        ),
      )
      .join("");
  }
  function N() {
    const i = (u) =>
      u
        .normalize("NFD")
        .replace(/[\u0300-\u036f\s]/g, "")
        .toLowerCase();
    let e = c5.filter(
      (u) =>
        (w === "all" || (w === "fav" ? a.fav[u] : Math.floor(u / 4) in a.done)) &&
        i(v[u].join("")).includes(i(H)),
    );
    p("#found").innerHTML = e.length
      ? Q(e)
      : `<div class="empty">${I("album", 48)}<h3>${H ? "没有找到，换个词试试" : w === "fav" ? "点开成语卡，收藏喜欢的词" : "完成训练，来这里回顾吧"}</h3></div>`;
  }
  function V() {
    const i = c(a.bad),
      e = U(),
      u = i.length + e.length,
      l = Math.min(
        ...c(a.plan)
          .map((m) => a.plan[m].due - X())
          .filter((m) => m > 0),
      ),
      n = c(a.done).flatMap(y);
    g = "review";
    Y(`${z("复习本")}<div class="summary"><div><strong>${i.length}</strong>待巩固</div><div><strong>${e.length}</strong>到期复习</div><div><strong>${a.corrected}</strong>已订正次数</div></div>
 ${!u && !a.round ? `<div class="empty">${I("memo", 50)}<h3>${n.length ? "今天的复习都完成啦" : "暂时没有要复习的成语"}</h3><p>${n.length ? (Number.isFinite(l) ? "下一轮复习在 " + l + " 天后，现在也可以随机练习。" : "可以随机练习已经学过的成语。") : "训练时答错或用过提示的成语，会自动收在这里。"}</p></div>` : '<p class="tip">独立答对就能过关，每轮最多练 8 个成语。</p>'}
 ${a.round || u || n.length ? s("practice", a.round ? "继续复习 · " + (a.round.at + 1) + "/" + a.round.queue.length : u ? "开始复习 · " + Math.min(8, u) + " 题" : "随机练习 · " + Math.min(8, n.length) + " 题", "primary") : s("home", "回训练营学成语", "primary")}
 ${i.length ? '<h3 class="group">待巩固</h3>' + Q(i) : ""}${e.length ? '<h3 class="group">到期复习</h3>' + Q(e) : ""}`);
  }
  function f5() {
    const i = T(),
      e = Object.values(a.done).filter((l) => l === 8).length,
      u = [
        ["camp", "初次扎营", "完成第 1 次打卡", i > 0],
        ["star", "满分小将", "独立答对整关 8 题", e > 0],
        ["memo", "错题克星", "复习时订正 1 次", a.corrected > 0],
        ["album", "森林探险家", "累计打卡 7 天", i >= 7],
        ["flag", "登山小勇士", "累计打卡 14 天", i >= 14],
        ["medal", "成语小达人", "全部 21 天打卡", i === 21],
      ];
    g = "badges";
    Y(
      `${z("我的徽章")}<div class="summary"><div><strong>${i}</strong>打卡天数</div><div><strong>${4 * i}</strong>学过的成语</div><div><strong>${e}</strong>满分关卡</div></div><div class="medals">${u.map(([l, n, m, t]) => `<div class="${t ? "earned" : ""}"><span>${I(l, 39)}</span><h3>${n}</h3><small>${m}</small>${t ? I("check", 16) : ""}</div>`).join("")}</div><p class="tip">进度只保存在当前浏览器里</p>`,
    );
  }
  function w5() {
    if (a.round) {
      o = a.round;
      q();
      return;
    }
    let i = [...k(c(a.bad)), ...k(U())];
    if ((i.length || (i = k(c(a.done).flatMap(y))), !i.length)) {
      V();
      return;
    }
    L5(
      i.slice(0, 8).map((e) => [e, a.bad[e] ? 0 : Math.random() < 0.5 ? 2 : 1]),
      "review",
    );
  }
  document.addEventListener("click", (i) => {
    let e = i.target.closest("button[data-go]");
    if (!e || e.disabled) return;
    let u = e.dataset.go,
      l = +e.dataset.id;
    switch ((["pick", "answer", "next", "start", "begin", "practice"].includes(u) || j(), u)) {
      case "home":
        E();
        break;
      case "book":
        H = "";
        w = "all";
        a5();
        break;
      case "sub":
        w = e.dataset.id;
        a5();
        break;
      case "review":
        V();
        break;
      case "badges":
        f5();
        break;
      case "close":
        W.close();
        break;
      case "calendar":
        C5();
        break;
      case "word":
        q5(l);
        break;
      case "fav":
        a.fav[l] ? delete a.fav[l] : (a.fav[l] = true);
        D();
        e.outerHTML = I5(l);
        g === "book" &&
          ((document.querySelector('[data-id="fav"]').textContent = "收藏 " + c(a.fav).length), N());
        break;
      case "week":
        C = Math.max(0, Math.min(2, C + l));
        m5();
        break;
      case "day":
        a.day = l;
        D();
        W.close();
        E();
        break;
      case "start":
        j("sail");
        o = a.runs[a.day];
        o ? q() : d5();
        break;
      case "begin":
        j("sail");
        L5([0, 1].flatMap((n) => k(y(a.day)).map((m) => [m, n])));
        break;
      case "practice":
        j("sail");
        w5();
        break;
      case "hint":
        o.q.hint = true;
        q(false);
        break;
      case "pick": {
        let n = o.q;
        if (n.answer !== null || n.chosen.includes(l)) break;
        n.chosen.push(l);
        n.chosen.length === 2
          ? e5(n.chosen.every((m, t) => n.rack[m] === v[M()[0]][0][n.blank[t]]))
          : (j(), q(false));
        break;
      }
      case "erase":
        o.q.chosen.splice(l, 1);
        q(false);
        break;
      case "answer":
        o.q.selected = l;
        e5(l === M()[0]);
        break;
      case "next":
        o.at + 1 === o.queue.length ? Y5() : (j(), o.at++, (o.q = null), q());
        break;
    }
  });
  o5();
  E();
  B && n5("浏览器未允许保存，进度仅在本次打开时有效");
  document.addEventListener("visibilitychange", () => {
    document.hidden ? h.pause() : g === "review" && !W.open ? V() : s5();
  });
  function K5(i) {
    return i;
  }
})();
