"use strict";

(() => {
  const d = [
      [
        "乌鸦喝水",
        "乌鸦",
        "瓶子",
        "小石子",
        "一只乌鸦渴了，发现一个瓶子。瓶口小，水又少，它歪着头试了试，怎么也喝不到。",
        "乌鸦看见一堆小石子，就叼起石子，一颗接一颗地放进瓶里。",
        "水面升高了，乌鸦喝到了水。",
        "口渴却喝不到瓶里的水",
        "把小石子放进瓶里",
        "水面升高，喝到了水",
        "乌鸦歪着头",
        "乌鸦口渴却喝不到瓶里的水，就往瓶里放小石子。水面升高后，它终于喝到了水。",
        "遇到困难，可以仔细观察，想想身边有什么能用。",
        "“歪着头”可以省略。“放石子”和“水面升高”要连起来讲，这样才知道它为什么喝到了水。",
        [
          "wū yā hē shuǐ",
          "yì zhī wū yā kě le  fā xiàn yí gè píng zi  píng kǒu xiǎo  shuǐ yòu shǎo  tā wāi zhe tóu shì le shì  zěn me yě hē bú dào ",
          "wū yā kàn jiàn yì duī xiǎo shí zǐ  jiù diāo qǐ shí zǐ  yì kē jiē yì kē de fàng jìn píng lǐ ",
          "shuǐ miàn shēng gāo le  wū yā hē dào le shuǐ ",
        ],
      ],
      [
        "雨点儿",
        "大雨点儿和小雨点儿",
        "云彩和风",
        "红花和绿草",
        "许多雨点儿离开云彩，落向大地。两个雨点儿在半空中聊起了各自要去的地方。",
        "小雨点儿奔向有花草的地方，大雨点儿却去了没有花草的地方。",
        "雨停了，原来的花草更鲜艳了。那片光秃秃的地上，也冒出了绿草，开出了红花。",
        "雨点儿从云中落下",
        "大小雨点儿落到不同的地方",
        "花草长得更好，荒地也有了花草",
        "两个雨点儿在半空聊天",
        "小雨点儿落在有花草的地方，花草更美了。大雨点儿落在没有花草的地方，那里也长出了花草。",
        "雨水给大地带来了生机。",
        "两条线索可以并排写。说清两个雨点儿去了哪里、各有什么变化，就不用写聊天的过程了。",
        [
          "yǔ diǎnr _",
          "xǔ duō yǔ diǎnr _ lí kāi yún cǎi  luò xiàng dà dì  liǎng gè yǔ diǎnr _ zài bàn kōng zhōng liáo qǐ le gè zì yào qù de dì fang ",
          "xiǎo yǔ diǎnr _ bèn xiàng yǒu huā cǎo de dì fang  dà yǔ diǎnr _ què qù le méi yǒu huā cǎo de dì fang ",
          "yǔ tíng le  yuán lái de huā cǎo gèng xiān yàn le  nà piàn guāng tū tū de dì shàng  yě mào chū le lǜ cǎo  kāi chū le hóng huā ",
        ],
      ],
      [
        "小公鸡和小鸭子",
        "小公鸡和小鸭子",
        "小虫和小鱼",
        "草地和小河",
        "小公鸡和小鸭子结伴去玩。草地上，小鸭子捉不到虫，急得直哭，小公鸡就分给它吃。",
        "来到河边，小鸭子下水捉鱼。不会游泳的小公鸡悄悄跟了下去，很快在水中扑腾起来。",
        "小鸭子听见呼救声，赶紧游过去，背着小公鸡回到岸上。",
        "小公鸡把虫分给小鸭子",
        "小公鸡下水遇险",
        "小鸭子救小公鸡上岸",
        "小鸭子急得直哭",
        "小鸭子捉不到虫，小公鸡就分给它吃。后来小公鸡落水遇险，小鸭子又把它救上岸。",
        "好朋友可以用自己的长处互相帮助。",
        "两次帮助都要说到。“哭”只是小鸭子的反应，说清它为什么需要帮助就够了。",
        [
          "xiǎo gōng jī hé xiǎo yā zi",
          "xiǎo gōng jī hé xiǎo yā zi jié bàn qù wán  cǎo dì shàng  xiǎo yā zi zhuō bu dào chóng  jí de zhí kū  xiǎo gōng jī jiù fēn gěi tā chī ",
          "lái dào hé biān  xiǎo yā zi xià shuǐ zhuō yú  bú huì yóu yǒng de xiǎo gōng jī qiāo qiāo gēn le xià qù  hěn kuài zài shuǐ zhōng pū teng qǐ lái ",
          "xiǎo yā zi tīng jiàn hū jiù shēng  gǎn jǐn yóu guò qù  bēi zhe xiǎo gōng jī huí dào àn shàng ",
        ],
      ],
      [
        "小猴子下山",
        "小猴子",
        "小兔子",
        "桃树",
        "小猴子下山，看见地里的玉米又大又多，就掰了一根。",
        "它看到桃子就扔了玉米，见了西瓜又扔了桃子。忽然，一只小兔蹦了过去，它丢下西瓜去追。",
        "小兔钻进树林不见了，小猴子只好空着手回家。",
        "下山掰了一根玉米",
        "见到新东西就丢下手里的，最后去追兔子",
        "没追上兔子，空手回家",
        "地里的玉米又大又多",
        "小猴子下山后见一样喜欢一样，从玉米换到桃子，又换成西瓜，最后丢下西瓜去追小兔，结果兔子没追到，什么也没带回家。",
        "做事总是三心二意，可能什么也得不到。",
        "把几次“看见、扔掉”合成一句，就能说清小猴子为什么空手回家。",
        [
          "xiǎo hóu zi xià shān",
          "xiǎo hóu zi xià shān  kàn jiàn dì lǐ de yù mǐ yòu dà yòu duō  jiù bāi le yì gēn ",
          "tā kàn dào táo zi jiù rēng le yù mǐ  jiàn le xī guā yòu rēng le táo zi  hū rán  yì zhī xiǎo tù bèng le guò qù  tā diū xià xī guā qù zhuī ",
          "xiǎo tù zuān jìn shù lín bú jiàn le  xiǎo hóu zi zhǐ hǎo kōng zhe shǒu huí jiā ",
        ],
      ],
      [
        "小蝌蚪找妈妈",
        "一群小蝌蚪",
        "鲤鱼和乌龟",
        "一群小鲤鱼",
        "池塘里有一群甩着长尾巴的小蝌蚪。看见鲤鱼妈妈带着孩子，它们也想找妈妈。",
        "小蝌蚪向鲤鱼打听，又把乌龟错认成妈妈。听了它们的提示，它们游到了荷叶边。",
        "它们终于认出了青蛙妈妈。后来，它们的尾巴也不见了，变成了小青蛙。",
        "小蝌蚪想找妈妈",
        "向鲤鱼和乌龟打听妈妈的样子",
        "找到青蛙妈妈，长成小青蛙",
        "鲤鱼妈妈带着孩子",
        "小蝌蚪在鲤鱼和乌龟的指点下找到了青蛙妈妈，后来自己也长成了小青蛙。",
        "寻找妈妈的路上，小蝌蚪自己也在长大。",
        "用“在……的指点下”就能合并两次问路。别忘了故事最后还有小蝌蚪的变化。",
        [
          "xiǎo kē dǒu zhǎo mā ma",
          "chí táng lǐ yǒu yì qún shuǎi zhe cháng wěi ba de xiǎo kē dǒu  kàn jiàn lǐ yú mā ma dài zhe hái zi  tā men yě xiǎng zhǎo mā ma ",
          "xiǎo kē dǒu xiàng lǐ yú dǎ ting  yòu bǎ wū guī cuò rèn chéng mā ma  tīng le tā men de tí shì  tā men yóu dào le hé yè biān ",
          "tā men zhōng yú rèn chū le qīng wā mā ma  hòu lái  tā men de wěi ba yě bú jiàn le  biàn chéng le xiǎo qīng wā ",
        ],
      ],
      [
        "纸船和风筝",
        "松鼠和小熊",
        "小溪和山顶",
        "纸船和风筝",
        "山顶的松鼠和山脚的小熊互送纸船和风筝，成了好朋友。纸船里还放过一颗松果。一天，他们吵了架，谁也不好意思先开口。",
        "过了几天，松鼠把想和好的话写在纸船上，让它顺着小溪漂走。",
        "傍晚，一只风筝飞上了天。松鼠高兴得哭了，把积攒的纸船全放进了小溪。",
        "两个好朋友吵架后不再来往",
        "松鼠放纸船表示想和好",
        "小熊放起风筝，两人和好",
        "纸船里放过一颗松果",
        "松鼠和小熊吵架后都很难过。松鼠用纸船表达和好的愿望，小熊放风筝回应，两个朋友和好了。",
        "主动表达善意，能让友谊重新开始。",
        "纸船和风筝是传递心意的关键，里面装过什么小礼物只需略过。",
        [
          "zhǐ chuán hé fēng zheng",
          "shān dǐng de sōng shǔ hé shān jiǎo de xiǎo xióng hù sòng zhǐ chuán hé fēng zheng  chéng le hǎo péng you  zhǐ chuán lǐ hái fàng guò yì kē sōng guǒ  yì tiān  tā men chǎo le jià  shuí yě bù hǎo yì si xiān kāi kǒu ",
          "guò le jǐ tiān  sōng shǔ bǎ xiǎng hé hǎo de huà xiě zài zhǐ chuán shàng  ràng tā shùn zhe xiǎo xī piāo zǒu ",
          "bàng wǎn  yì zhī fēng zheng fēi shàng le tiān  sōng shǔ gāo xìng de kū le  bǎ jī zǎn de zhǐ chuán quán fàng jìn le xiǎo xī ",
        ],
      ],
      [
        "小马过河",
        "小马",
        "松鼠",
        "老牛",
        "小马替妈妈送麦子去磨坊，路上遇到一条河。河边有头老牛正在吃草。",
        "老牛说河水浅，松鼠却说河水深。小马拿不定主意，回去问妈妈。听了妈妈的话，它回到河边，小心地试着过河。",
        "小马走到了对岸。它发现河水对自己来说，既不像老牛说的那么浅，也不像松鼠说的那么深。",
        "送麦子时被河挡住",
        "听到两种说法，在妈妈鼓励下亲自试",
        "顺利过河，知道了实际的深浅",
        "老牛在河边吃草",
        "小马送麦子时遇到一条河，听到关于水深的两种不同说法。在妈妈的鼓励下，它亲自试了试，顺利过了河。",
        "别人的经验不一定适合自己，要结合实际判断。",
        "把老牛和松鼠的话合成“两种不同说法”，就能简明地写出小马犹豫的原因。",
        [
          "xiǎo mǎ guò hé",
          "xiǎo mǎ tì mā ma sòng mài zi qù mò fáng  lù shàng yù dào yì tiáo hé  hé biān yǒu tóu lǎo niú zhèng zài chī cǎo ",
          "lǎo niú shuō hé shuǐ qiǎn  sōng shǔ què shuō hé shuǐ shēn  xiǎo mǎ ná bu dìng zhǔ yi  huí qù wèn mā ma  tīng le mā ma de huà  tā huí dào hé biān  xiǎo xīn de shì zhe guò hé ",
          "xiǎo mǎ zǒu dào le duì àn  tā fā xiàn hé shuǐ duì zì jǐ lái shuō  jì bù xiàng lǎo niú shuō de nà me qiǎn  yě bù xiàng sōng shǔ shuō de nà me shēn ",
        ],
      ],
      [
        "蜘蛛开店",
        "蜘蛛",
        "长颈鹿",
        "河马",
        "蜘蛛每天守着网，觉得很无聊，就在小木屋外挂牌开店。它先决定卖口罩。",
        "河马的嘴太大，蜘蛛织了一整天。它改卖围巾，偏偏来了长颈鹿，又忙了好些天。它想，还是改卖袜子吧。",
        "蜈蚣来了。看着顾客那么多条腿，蜘蛛吓得赶快躲回了网上。",
        "蜘蛛觉得无聊，开店卖口罩",
        "给河马和长颈鹿织东西太累，改卖袜子",
        "看到蜈蚣，吓得躲回网上",
        "招牌挂在小木屋外",
        "蜘蛛开店卖口罩和围巾，给河马、长颈鹿织得十分辛苦。它改卖袜子，却被前来买袜子的蜈蚣吓跑了。",
        "做决定前要多想几种可能，不能只图眼前简单。",
        "店开在哪里可以省去。保留三位顾客，才能讲出蜘蛛为什么一再改主意。",
        [
          "zhī zhū kāi diàn",
          "zhī zhū měi tiān shǒu zhe wǎng  jué de hěn wú liáo  jiù zài xiǎo mù wū wài guà pái kāi diàn  tā xiān jué dìng mài kǒu zhào ",
          "hé mǎ de zuǐ tài dà  zhī zhū zhī le yì zhěng tiān  tā gǎi mài wéi jīn  piān piān lái le cháng jǐng lù  yòu máng le hǎo xiē tiān  tā xiǎng  hái shì gǎi mài wà zi ba ",
          "wú gōng lái le  kàn zhe gù kè nà me duō tiáo tuǐ  zhī zhū xià de gǎn kuài duǒ huí le wǎng shàng ",
        ],
      ],
      [
        "司马光",
        "司马光",
        "其他跑开的孩子",
        "落水的孩子",
        "几个孩子在院子里玩。一个孩子爬上大水瓮，不小心掉了进去，水没过了他的头。",
        "其他孩子都跑开了。司马光却搬起一块石头，用力砸破水瓮。",
        "水从破口流了出来，落水的孩子得救了。",
        "伙伴掉进水瓮",
        "司马光用石头砸破水瓮",
        "水流出来，伙伴得救",
        "孩子们在院子里玩",
        "一个孩子掉进水瓮，司马光用石头砸破瓮，让水流出来，救了落水的伙伴。",
        "司马光在紧急时刻想到了打破常规的办法。",
        "不用从大家在院子里玩说起。直接从落水写起，再说清司马光的做法和结果。",
      ],
      [
        "在牛肚子里旅行",
        "红头和青头",
        "大黄牛和小牛",
        "两只小蚂蚁",
        "两只蟋蟀吃过早饭玩捉迷藏。红头躲在草堆里，连同草一起被牛吞了下去。",
        "青头知道牛会把草送回嘴里再嚼，便鼓励红头坚持。等红头回到牛嘴边，青头又去蹭牛的鼻孔。",
        "牛打了个大喷嚏，红头跟着草一起被喷出来。两位朋友终于团聚了。",
        "红头不小心被牛吞下",
        "青头利用牛反刍的特点，设法让牛打喷嚏",
        "红头随草被喷出来，脱离危险",
        "两只蟋蟀刚吃过早饭",
        "红头被牛吞下，青头利用牛反刍的特点，等红头回到牛嘴边时让牛打了个喷嚏，救出了朋友。",
        "知识和临危不乱的勇气，能帮助我们解决难题。",
        "反刍就是牛把吞下去的草送回嘴里再嚼。保留这个关键条件，营救的经过才讲得通。",
      ],
      [
        "守株待兔",
        "种田人",
        "路过的兔子",
        "嘲笑他的宋国人",
        "宋国有个种田人，田里有个树桩。一天，一只奔跑的兔子撞上树桩死了，他白捡了一只兔子。",
        "种田人想再碰上这样的好事。他丢下农具，整天守着树桩等兔子来。",
        "他再也没等到兔子，反而成了人们的笑柄。",
        "偶然捡到一只撞死的兔子",
        "放下农活守着树桩等兔子",
        "没再得到兔子，还被人笑话",
        "种田人住在宋国",
        "一个种田人偶然捡到一只撞死在树桩上的兔子，便放下农活守着树桩等，结果一无所获，还被人嘲笑。",
        "把偶然的好运当成常有的事，就容易白白浪费时间。",
        "“偶然”点出了第一次得到兔子的原因，不能只写农夫后来一直在等。",
      ],
      [
        "鹿角和鹿腿",
        "鹿",
        "狮子",
        "池边的树",
        "林中有个清亮的池塘。鹿照着水面欣赏自己漂亮的角，却嫌四条细腿不好看。",
        "狮子扑来，鹿靠有力的腿飞快地跑，角却被树枝挂住了。鹿用力一挣，才把角挣脱。",
        "鹿跑到安全的地方，这才明白，自己嫌弃的腿救了命，得意的角反倒差点害了自己。",
        "鹿欣赏角却嫌弃腿",
        "逃跑时腿帮了忙，角却被挂住",
        "鹿脱险后改变了对角和腿的看法",
        "池塘里的水十分清亮",
        "鹿原先爱美丽的角，嫌腿太细。遇到狮子时，腿帮它逃命，角却险些害了它，鹿脱险后改变了看法。",
        "判断事物的价值，不能只看外表。",
        "把鹿逃命前后的看法放在一起，前后的反差能突出故事的转折。",
      ],
      [
        "盘古开天地",
        "盘古",
        "太阳和月亮",
        "风和云",
        "天地还没有分开，四周一片漆黑。沉睡了很久的盘古醒来，决定打破这片黑暗。",
        "盘古劈开混沌，轻清的东西上升成天，重浊的东西下沉成地。他怕天地合拢，就头顶天、脚踏地，撑了许多年。",
        "天地终于稳固下来。盘古累倒后，身体化成了太阳、月亮、山川和万物。",
        "盘古醒来，天地还混在一起",
        "劈开混沌，撑住天地",
        "天地成形，身体化为万物",
        "盘古曾沉睡很久",
        "盘古醒来后劈开混沌，又长久地撑住天地。天地稳固后，他累倒了，身体化成了世间万物。",
        "这个神话寄托了人们对创造和奉献的赞美。",
        "“劈开、撑住、化成”三个动词就是故事的骨架，万物的名称不用一一列出。",
      ],
      [
        "王戎不取道旁李",
        "王戎",
        "摘李子的伙伴们",
        "路边的行人",
        "七岁的王戎和伙伴们玩耍，看见路边一棵李树上结满了果实，枝条都压弯了。",
        "伙伴们纷纷去摘，王戎没动。他想，路边的李子若是甜的，早被人摘光了，怎么还会剩这么多呢？",
        "大家摘来一尝，李子果然是苦的。",
        "路旁李树上果实很多",
        "王戎推断李子苦，没有去摘",
        "伙伴们尝后证实了他的判断",
        "王戎当时七岁",
        "伙伴们抢着摘路边的李子，王戎却从果实仍然很多推断出李子是苦的，没去摘。大家一尝，果然如此。",
        "善于观察，还要能从现象中作出有根据的推断。",
        "王戎的年龄可以省略。他为什么不摘，尤其是判断的依据，必须讲清楚。",
      ],
      [
        "铁杵成针",
        "少年李白",
        "磨铁杵的老妇人",
        "山里的老师",
        "故事里，少年李白在山中读书，还没完成学业就想放弃。下山时，他经过一条小溪。",
        "溪边，一位老妇人正在石头上磨铁杵。李白好奇地打听，才知道她打算把粗大的铁杵磨成一根针。",
        "李白被这份坚持打动，回去继续读书，完成了学业。",
        "李白中途放弃学业",
        "看见老妇人要把铁杵磨成针，深受感动",
        "回去读书，完成学业",
        "李白下山时经过小溪",
        "李白读书半途而废，见一位老妇人立志把铁杵磨成针，受到触动，便回去完成了学业。",
        "只要目标明确并肯坚持，就有可能做成难事。",
        "沿着李白的变化来写。老妇人的行动是转折，溪水和山路可以略写。",
      ],
      [
        "巨人的花园",
        "巨人",
        "一棵桃树",
        "花园里的小鸟",
        "巨人的花园里有十二棵桃树。巨人回来后不许孩子们进来，还砌起高墙。从此，园子里一直像冬天一样寒冷。",
        "一天，孩子们从墙洞钻进来，树上又开了花。巨人明白自己太自私了。他把爬不上树的小男孩抱到树上，又拆了围墙。",
        "从那以后，孩子们常来玩，巨人也和他们一起享受花园的美好。",
        "巨人赶走孩子，花园陷入寒冬",
        "孩子们带回春天，巨人醒悟并拆墙",
        "巨人和孩子们共享花园",
        "园里种着十二棵桃树",
        "巨人赶走孩子后，花园只剩寒冬。看到孩子们回来时春天也回来了，他悔悟并拆掉围墙，从此和孩子们共享花园。",
        "愿意分享，自己也能收获快乐。",
        "把花园的季节变化和巨人的态度变化对应起来，比描写花园多美更能突出主线。",
      ],
      [
        "将相和",
        "蔺相如和廉颇",
        "秦王和赵王",
        "蔺相如的门客",
        "蔺相如完璧归赵，又在渑池会上维护了赵国的尊严，职位超过了廉颇。廉颇很不服气，扬言要让他难堪。",
        "蔺相如有意避让廉颇，连坐车遇上也让人绕路。他告诉门客，自己不愿让赵国内部失和，给秦国可乘之机。",
        "廉颇得知真相，背着荆条去请罪。两人消除隔阂，一起为赵国效力。",
        "蔺相如两次立功，职位超过廉颇，引起不满",
        "蔺相如为国家利益主动避让",
        "廉颇负荆请罪，将相和好",
        "蔺相如坐车时曾让人绕路",
        "蔺相如因完璧归赵和渑池会上的功劳，职位超过廉颇，引起廉颇不满。他顾全大局，主动避让。廉颇明白后负荆请罪，两人重归于好。",
        "顾全大局、知错能改，才能化解矛盾。",
        "用两个小标题合并前两件事，再重点交代“负荆请罪”的前因后果。",
      ],
      [
        "猎人海力布",
        "海力布",
        "龙王",
        "乡亲们",
        "海力布救了小白蛇，得到一颗能让他听懂动物说话的宝石。小白蛇再三叮嘱，若把听来的话告诉别人，他就会变成石头。",
        "一天，海力布听见鸟儿说大山要崩塌，洪水将淹没村庄。他赶紧劝乡亲们搬走，大家却不相信。为了救人，他只好讲出实情。",
        "话一说完，海力布就变成了石头。乡亲们连夜离开，躲过了灾难。",
        "海力布借宝石得知灾难将至",
        "乡亲们不肯搬走，他冒着变成石头的危险说出真相",
        "海力布化为石头，乡亲们得救",
        "小白蛇反复叮嘱了好几遍",
        "海力布借宝石听懂鸟语，得知灾难将至。为劝乡亲们搬走，他不惜说出秘密，自己变成了石头，乡亲们却得救了。",
        "海力布在个人安危和乡亲们的生命之间选择了后者。",
        "保留泄露秘密的代价，才能写出海力布的选择有多难。叮嘱的次数可以省去。",
      ],
      [
        "猴王出世",
        "石猴",
        "众猴中的长者",
        "山里的飞鸟",
        "花果山顶的仙石孕育出一只石猴。一天，群猴沿溪找到瀑布，约定谁能进去探明源头又平安回来，就拜谁为王。",
        "石猴纵身跃入瀑布，发现里面有一座石桥和一处适合安家的水帘洞。它又跳出瀑布，把好消息告诉大家。",
        "石猴带群猴进入洞中。众猴依照约定，拥它为王。",
        "仙石生出石猴，群猴约定探瀑称王",
        "石猴探明水帘洞并带群猴进去",
        "群猴依约拥立石猴",
        "洞里有一座石桥",
        "花果山的仙石孕育出石猴。石猴勇闯瀑布，找到水帘洞并带群猴入洞安家，群猴依约拜它为王。",
        "勇于探索又能为伙伴着想，才会赢得大家的信任。",
        "抓住“出世、探洞、称王”三件事。洞内陈设可以略去，称王的原因不能省。",
      ],
      [
        "刷子李",
        "刷子李和曹小三",
        "请人刷墙的主人",
        "围观的街坊",
        "曹小三第一次跟师傅刷子李出门做活。他听说师傅一身黑衣刷完屋子也不会沾上白浆，心里半信半疑。",
        "师傅每刷完一面墙都要歇一会儿。曹小三一直仔细打量，起初没见白点，后来却发现师傅裤子上有一处白斑，心里顿时失望了。",
        "刷子李提起裤子让他细看，原来是个小洞，露出了里面的白裤子。曹小三这才打心眼里佩服师傅。",
        "徒弟怀疑师傅刷墙不沾白浆的本领",
        "仔细观察后误把裤上的白点当成白浆",
        "白点真相揭开，徒弟信服",
        "师傅刷完一面墙要休息",
        "曹小三跟刷子李学艺，起初不信师傅刷墙不沾浆，后来又误把裤上的白点当成了白浆。得知那是小洞露出的白裤子后，他彻底信服了。",
        "真正的本领，经得住细心观察。",
        "用徒弟态度的变化串起情节，最后点明白点的真相，故事才完整。",
      ],
      [
        "桥",
        "老支书和他的儿子",
        "前来祭奠的老太太",
        "最先过桥的村民",
        "黎明时，山洪冲进村庄。通向安全地带的路只剩一座窄木桥。老支书站在桥头，组织惊慌的人们排队撤离。",
        "他要求党员排在后面，把一名插在队伍前头的小伙子揪了出来。村民都过桥后，两人又争着让对方先走。",
        "桥塌了，两人都被洪水吞没。几天后，一位老太太来祭奠，人们这才知道，老支书和小伙子原来是父子。",
        "山洪暴发，村民只能从窄桥撤离",
        "老支书让群众先走，把身为党员的儿子留在后面",
        "村民脱险，父子俩牺牲",
        "山洪在黎明时冲进村庄",
        "山洪来袭，老支书组织村民过桥，把身为党员的儿子留在后面。村民脱险了，父子俩却在桥塌时牺牲了。",
        "危急关头，老支书把群众的生命放在了自己和亲人之前。",
        "原作把父子关系留到结尾。概括时可以提前点明，让读者一下看清老支书的选择。",
      ],
      [
        "穷人",
        "桑娜和渔夫",
        "西蒙的两个孩子",
        "桑娜的五个孩子",
        "风暴之夜，渔夫出海还没回来。桑娜去探望生病的邻居西蒙，发现她已经去世，身边两个年幼的孩子还在熟睡。",
        "桑娜把孩子们抱回家。屋外海风呼啸，她想到自己家已有五个孩子，日子艰难，不知道丈夫回来会怎么想。",
        "渔夫回来，听说西蒙去世，主动提出收养两个孩子。桑娜拉开帐子，让丈夫看那两个熟睡的孩子。",
        "西蒙去世，留下两个年幼的孩子",
        "桑娜先把孩子抱回家，又担心丈夫不同意",
        "渔夫也主动提出收养孩子",
        "屋外的海风呼啸着",
        "邻居西蒙去世后，家境贫寒的桑娜把两个孤儿抱回家，忐忑地等丈夫回来。渔夫得知情况后，也主动提出收养他们。",
        "生活虽艰难，夫妻俩仍愿意为更困难的人伸出援手。",
        "把夫妻俩先后的决定都写出来。“家境贫寒”几个字能交代他们作出决定的不易。",
      ],
      [
        "腊八粥",
        "八儿",
        "八儿的哥哥",
        "邻家的孩子",
        "腊八这天，妈妈在灶上熬粥。锅里的粥咕嘟作响，馋得八儿在灶边转来转去，好几次问什么时候才能吃。",
        "等粥的时候，他盘算着一家人怎么分，又猜想锅里的栗子、枣子煮成了什么样。他央求妈妈抱他看锅里的粥。",
        "到了晚饭时，八儿终于吃上香甜的腊八粥，肚子撑得圆鼓鼓的。",
        "八儿盼着吃妈妈熬的腊八粥",
        "等粥时盘算分粥、猜粥、看粥",
        "八儿终于吃上粥，吃得很饱",
        "锅里的粥咕嘟作响",
        "腊八那天，八儿一心盼着吃粥，一边等一边盘算怎么分、猜想粥的样子，还让妈妈抱他看粥。晚饭时他终于吃了个饱。",
        "小孩子盼吃美食的种种举动，透出浓浓的家庭生活情趣。",
        "文章详写等粥，略写吃粥。把等待中的几个动作串在一起，别只剩一句“八儿吃了粥”。",
      ],
      [
        "学弈",
        "两个学棋的人",
        "弈秋和他的老师",
        "下棋的旁观者",
        "弈秋是全国闻名的下棋高手。两个人一起拜他为师，跟他学下棋。",
        "一个人全神贯注地听老师讲解。另一个人看似也在听，心里却总想着会不会有天鹅飞过。",
        "一同学习，第二个人的棋艺却远不如第一个人。差别并不在于谁更聪明。",
        "两个人跟同一位老师学棋",
        "一个专心听讲，另一个心不在焉",
        "分心的人学得不如专心的人",
        "弈秋的名气传遍全国",
        "两个人一同跟弈秋学棋，一个专心致志，另一个心不在焉，结果后者远不如前者。",
        "学习效果的差别，有时来自是否专心。",
        "先交代相同的学习条件，再对照两人的表现和结果，读者就能看出差别的原因。",
      ],
    ],
    L = (i) => document.querySelector(i),
    r5 = (i) => Array.from(document.querySelectorAll(i)),
    M = L("#read"),
    E = L("#work"),
    s = L("dialog"),
    v = L("#fx"),
    L5 = "一二三四五六",
    s5 = {
      book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
      notes: "M6 3h13v18H6zM3 7h4m-4 5h4m-4 5h4m4-10h4m-4 5h4",
      idea: "M9 16c0-2-4-4-4-8a7 7 0 0 1 14 0c0 4-4 6-4 8zM9 19h6m-5 3h4",
      audio: "M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",
      mute: "M3 9h4l5-4v14l-5-4H3zm13 0 6 6m-6 0 6-6",
      next: "M4 12h16m-6-6 6 6-6 6",
      more: "m9 5 7 7-7 7",
      back: "m15 5-7 7 7 7",
      close: "m5 5 14 14M19 5 5 19",
      ok: "m4 12 5 5L20 6",
      change: "M4 8a8 8 0 0 1 14-2l3 3m0-6v6h-6M3 21v-6h6m-6 0 3 3a8 8 0 0 0 14-2",
      pencil: "M4 20l1-6L17 2l5 5-12 12zm10-15 5 5M4 20h16",
      plus: "M5 12h14M12 5v14",
      star: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
      up: "m6 15 6-6 6 6",
      flag: "M5 22V3m0 1c6-4 9 4 15-1v10c-6 5-9-3-15 1",
      print: "M6 8V3h12v5M6 18H2V8h20v10h-4m-12-4h12v8H6zM17 11h1",
      save: "M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6",
      eye: "M2 12Q12-4 22 12 12 28 2 12M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
      font: "M3 19 9 4l6 15M5 14h8m3-5h6m-3-3v6",
      reset: "M4 11a8.3 8.3 0 1 1 1 6M4 5v6h6",
      search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
    },
    o = (i, e = 19) =>
      `<svg width="${e}" height="${e}" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" viewBox="0 0 24 24"><path d="${s5[i]}"/></svg>`,
    n = (i, e, u = "", I = "", m = "") =>
      `<button type="button" class="${u}" data-a="${i}" data-v="${I}" ${m}>${e}</button>`,
    k = (i) =>
      String(i ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;"),
    p5 = ["找主角", "理情节", "写概括", "对照改"],
    S = ["主角", "起因", "经过", "结果"],
    w = ["故事主要写谁？", "故事是怎样开始的？", "发生了什么重要的事？", "事情最后怎么样了？"],
    X = "tbl.story.room.v1",
    T = {
      id: 0,
      records: {},
      extra: {},
      audio: true,
      zoom: false,
      spell: false,
    };
  let a,
    l,
    r,
    p,
    J,
    b = true,
    W = 0,
    C = "",
    g = "",
    $ = false;
  try {
    a = Object.assign(T, JSON.parse(localStorage.getItem(X)) || {});
  } catch {
    a = T;
    b = false;
  }
  function y() {
    try {
      localStorage.setItem(X, JSON.stringify(a));
      b = true;
    } catch {
      b = false;
    }
    let i = L("#autosave");
    i && (i.textContent = b ? "已自动保存" : "仅本次有效，请下载保存");
  }
  function N(i) {
    clearTimeout(J);
    L("#toast").textContent = i;
    L("#toast").classList.add("show");
    J = setTimeout(() => L("#toast").classList.remove("show"), 2300);
  }
  function O(i = "tap") {
    var e;
    if (a.audio)
      try {
        v.pause();
        const u = K5(i);
        v.getAttribute("src") === u && !v.error ? (v.currentTime = 0) : (v.src = u);
        (e = v.play()) == null || e.catch(() => {});
      } catch {}
  }
  function Q() {
    for (const [i, e, u] of [
      ["library", "book", "课文库"],
      ["notes", "notes", "练习本"],
      ["guide", "idea", "方法卡"],
      ["audio", a.audio ? "audio" : "mute", ""],
    ]) {
      const I = L("nav [data-a=" + i + "]");
      I.innerHTML = o(e, 19) + u;
      I.setAttribute("aria-label", u || (a.audio ? "关闭音效" : "开启音效"));
      u || (I.title = I.getAttribute("aria-label"));
    }
  }
  const D = (i) =>
      typeof i == "number" ? L5[Math.floor(i / 4)] + "年级" + (i % 4 < 2 ? "上" : "下") + "册" : "自选课文",
    j = (i) => (typeof i == "number" ? d[i][0] : a.extra[i].title),
    k5 = (i) => {
      var e;
      return !!((e = a.records[i]) != null && e.final);
    },
    F = () => [...d.keys(), ...Object.keys(a.extra).reverse()],
    U = () =>
      F()
        .filter((i) => {
          var e;
          return (e = a.records[i]) == null ? undefined : e.started;
        })
        .sort((i, e) => a.records[e].time - a.records[i].time),
    A = (i) => {
      let e = [...i];
      for (let u = e.length - 1; u > 0; u--) {
        let I = Math.floor(Math.random() * (u + 1));
        [e[I], e[u]] = [e[u], e[I]];
      }
      return e;
    };
  function R() {
    let i = A([0, 1, 2, 3]);
    i.filter((e) => e !== 3).join("") === "012" && i.reverse();
    return {
      step: 0,
      cast: A([0, 1, 2]),
      order: i,
      ok: false,
      parts: 0,
      fields: ["", "", "", ""],
      draft: "",
      check: [false, false, false],
      final: "",
      started: false,
      time: 0,
    };
  }
  function H() {
    l.started = true;
    l.time = Date.now();
    y();
  }
  function f(i) {
    s.open && s.close();
    a.id = i;
    p = typeof i != "number";
    r = p ? a.extra[i] : d[i];
    l = a.records[i] || (a.records[i] = R());
    g = "";
    y();
    V();
    G();
    window.scrollTo(0, 0);
  }
  function x(i, e) {
    if (p || !a.spell || !r[14]) return k(i);
    let u = r[14][e].split(" ");
    return [...i]
      .map((I, m) =>
        u[m] === "_" ? "" : u[m] ? `<ruby>${I}${u[m + 1] === "_" ? "儿" : ""}<rt>${u[m]}</rt></ruby>` : I,
      )
      .join("");
  }
  function V() {
    let i = a.id;
    M.className = (a.zoom ? "large " : "") + (!p && r[14] && a.spell ? "pinyin" : "");
    const e = p
      ? r.story
          .trim()
          .split(/\n+/)
          .map((u) => `<p>${k(u)}</p>`)
          .join("")
      : r
          .slice(4, 7)
          .map((u, I) => `<p>${x(u, I + 1)}</p>`)
          .join("");
    M.innerHTML = `<div class="bar"><h2><b class="ib">${o("book", 20)}</b>读故事</h2>${n("library", o("change", 16) + "换一篇", "link")}</div>
 <div class="piece"><h3>${x(j(i), 0)}</h3><div class="meta">${D(i)}${p ? "" : "<i></i>练习改写"}</div><div class="text">${e}</div></div>
 <div class="tools">${!p && r[14] ? n("spell", "<strong>ā</strong> 拼音", a.spell ? "on" : "", "", 'aria-pressed="' + a.spell + '"') : ""}${n("zoom", o("font", 17) + "大字", a.zoom ? "on" : "", "", 'aria-pressed="' + a.zoom + '"')}
 ${p ? n("edit", o("pencil", 15) + "编辑课文", "link end") : n("model", o("eye", 17) + "看示范", "link end")}</div>`;
    _();
  }
  function _() {
    let i = d.reduce((e, u, I) => e + (k5(I) ? 1 : 0), 0);
    L(".below").innerHTML =
      `<div>${o("flag", 17)}课文进度 <b>${i} / 24</b><span class="meter"><i style="width:${(100 * i) / 24}%"></i></span></div>${n("add", o("plus", 16) + "自选课文", "link")}${n("print", o("print", 17) + "打印练习", "link")}`;
  }
  function t5() {
    return `<div class="bar"><h2><b class="ib orange">${o("pencil", 19)}</b>概括练习</h2>${n("guide", o("idea", 16) + "方法提示", "link amber")}</div>
 <div class="steps">${p5.map((i, e) => n("step", `<b>${l.step > e || l.step === 4 ? o("ok", 15) : e + 1}</b>${i}`, l.step === e ? "current" : l.step > e ? "past" : "", e, l.step <= e ? "disabled" : "")).join("")}</div>`;
  }
  function B() {
    return `<div class="outline">${(p ? l.fields : [r[1], ...r.slice(7, 10)]).map((e, u) => `<div><b>${S[u]}</b><span>${k(e)}</span></div>`).join("")}</div>`;
  }
  function O5() {
    return `${B()}<div class="sample"><h4>${o("book", 17)}主要内容</h4><p>${r[11]}</p></div><div class="note"><h4>${o("idea", 17)}这样概括的理由</h4><p>${r[13]}</p></div><h4>读后启发</h4><p>${r[12]}</p>`;
  }
  function h(i, e = false, u = "forward") {
    return `<div class="actions">${l.step > 0 ? n("step", o("back", 16) + "上一步", "soft", l.step - 1) : ""}${n(u, i + o("next", 19), "primary", "", e ? "disabled" : "")}</div>`;
  }
  function i5() {
    return `<div role="status" class="feedback ${g ? "warn" : ""}">${g ? o("idea", 17) + g : ""}</div>`;
  }
  function b5() {
    return p
      ? `<h3>${w[0]}</h3><p class="hint">想一想，谁的行动推动了故事？</p>${e5(0)}${h("下一步", !l.fields[0].trim())}`
      : `<h3>谁是这个故事的主角？</h3><p class="hint">想一想，故事主要围绕谁展开？</p>
 <div class="choices">${l.cast.map((i, e) => n("choose", `<b>${"ABC"[e]}</b><span>${r[1 + i]}</span>${l.ok && i === 0 ? o("ok") : ""}`, "choice " + (l.ok && i === 0 ? "correct" : l.bad === i ? "wrong" : ""), i, l.ok ? "disabled" : "")).join("")}</div>
 ${l.ok ? `<div class="feedback good">${o("ok", 16)}找对了！接下来看看主角经历了什么。</div>` : i5()}
 ${h("下一步 · 理情节", !l.ok)}`;
  }
  function e5(i) {
    return `<label class="field"><b>${S[i]}</b><input data-field="${i}" value="${k(l.fields[i])}" placeholder="${w[i]}" maxlength="100"></label>`;
  }
  function g5() {
    if (p)
      return `<h3>用短句理清故事的三个部分</h3>${[1, 2, 3].map(e5).join("")}${h(
        "去写概括",
        l.fields.some((u) => !u.trim()),
      )}`;
    let i = l.parts,
      e = i === 3;
    return `<h3>${e ? "故事的顺序理清啦！" : "选出" + S[i + 1] + " · " + w[i + 1]}</h3>
 <p class="hint">按顺序选出三个关键情节，留下一个小细节。</p>
 <div class="outline">${Array.from(
   {
     length: i,
   },
   (u, I) => `<div><b>${S[I + 1]}</b><span>${r[I + 7]}</span></div>`,
 ).join("")}</div>
 ${
   e
     ? `<div class="note"><h4>${o("idea", 18)}可以省去的细节</h4><p>${r[10]}。</p><p>${r[13]}</p></div>`
     : `<div class="choices">${l.order
         .filter((u) => u >= i)
         .map((u, I) =>
           n(
             "sort",
             `<b>${"ABCD"[I]}</b><span>${r[7 + u]}</span>`,
             "choice small " + (l.bad === u ? "wrong" : ""),
             u,
           ),
         )
         .join("")}</div>${i5()}`
 }
 ${h("写概括", !e)}`;
  }
  const Y = (i) => (i.match(/[一-鿿a-z0-9]/gi) || []).length;
  function u5() {
    const i = p
      ? "把起因、经过和结果连成一两句话"
      : a.id < 8
        ? "试着写 1～2 句话"
        : a.id < 16
          ? "把主要内容写成 2～3 句话"
          : "合并相关情节，突出关键转折";
    return `<label class="draft" for="draft">我的概括 <span id="counter">${Y(l.draft)} 字</span></label>
 <textarea id="draft" maxlength="460" rows="4" placeholder="${i}。">${k(l.draft)}</textarea><div class="writing"><small id="autosave">${b ? "已自动保存" : "仅本次有效，请下载保存"}</small>${n("template", o("idea", 15) + "句式提示", "link")}</div>`;
  }
  function v5() {
    return `<h3>用自己的话讲一讲</h3><p class="hint">把下面的要点连起来，删去不影响故事的细节。</p>${B()}${u5()}${h("对照修改", !Y(l.draft))}`;
  }
  function W5() {
    let i = ["写清了主要人物和起因", "经过、结果完整，顺序正确", "用了自己的话，删去了次要细节"];
    return `<h3>读一遍，再改一改</h3>${p ? B() : `<div class="sample"><h4>参考概括</h4><p>${r[11]}</p></div><details><summary>看看哪些细节可以省略</summary><p>${r[13]}</p></details>`}
 ${u5()}<fieldset><legend>自己检查，逐项打勾</legend>${i.map((e, u) => `<label><input type="checkbox" data-check="${u}" ${l.check[u] ? "checked" : ""}>${e}</label>`).join("")}</fieldset>
 ${h("完成练习", !Y(l.draft) || l.check.includes(false), "finish")}`;
  }
  function j5() {
    const i = p ? "再选一篇" : "下一篇";
    return `<div class="victory">${o("star", 33)}<h3>完成了《${k(j(a.id))}》</h3></div><div class="sample"><h4>我的概括</h4><p>${k(l.final)}</p></div>
 ${p ? "" : `<div class="note"><h4>读后启发</h4><p>${r[12]}</p></div>`}<p class="hint">${b ? "已收入本机练习本，可以随时回来修改。" : "此浏览器无法保存，请下载练习记录。"}</p><div class="actions">${n("download", o("save", 16) + "下载记录", "soft", a.id)}${n("another", i + o("next"), "primary")}</div><div class="again">${n("step", "修改概括", "link", 2)}${n("retry", o("reset", 16) + "再练一次", "link")}</div>`;
  }
  function G() {
    E.innerHTML = t5() + `<div id="task">${[b5, g5, v5, W5, j5][l.step]()}</div>`;
    _();
  }
  function q5() {
    const i = E.getBoundingClientRect().top;
    (i < 0 || i > window.innerHeight * 0.39) &&
      window.scrollTo({
        top: window.scrollY + i - 12,
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",
      });
  }
  function Z(i) {
    l.step = i;
    delete l.bad;
    g = "";
    H();
    G();
    q5();
  }
  function K(i, e) {
    s.innerHTML = `<div class="bar"><h2 id="mt">${k(i)}</h2>${n("close", o("close"), "x", "", 'aria-label="关闭"')}</div><div class="dialogbody">${e}</div>`;
    s.open || s.showModal();
    s.scrollTop = 0;
  }
  function c5() {
    K(
      "概括故事的四步法",
      `<div class="guide">${[
        ["找主角", "看谁遇到了问题，谁的行动推动了故事。"],
        ["理情节", "起因是事情为什么发生，经过是怎么做的，结果是最后怎样。"],
        ["写概括", "用自己的话把要点连起来。相似的事情可以合并，对话可以改成转述。"],
        ["对照改", "检查人物、顺序和结果。外貌、景色和重复动作，删去后不影响理解的可以不写。"],
      ]
        .map(([i, e], u) => `<section><b>${u + 1}</b><div><h4>${i}</h4><p>${e}</p></div></section>`)
        .join("")}</div>
 <div class="note"><h4>主要内容和启发有什么区别？</h4><p>“乌鸦往瓶里放小石子，水升高了，它喝到了水。”这是主要内容。</p><p>“遇到困难要动脑筋。”这是读后的启发。</p></div>${n("close", "我来试试", "primary")}`,
    );
  }
  const l5 = (i) => {
    const e = a.records[i],
      u = (e == null ? undefined : e.step) === 4 ? "已完成" : e != null && e.started ? "继续练习" : "";
    return n(
      "select",
      `<span><small>${D(i)}</small>${k(j(i))}</span><em>${u}${o("more", 16)}</em>`,
      "row",
      i,
    );
  };
  function a5() {
    let i = F().filter(
      (e) => (!W || (W === 7 && typeof e == "string") || Math.floor(e / 4) + 1 === W) && j(e).includes(C),
    );
    L("#list").innerHTML = i.length ? i.map(l5).join("") : '<p class="hint">这里还没有匹配的课文。</p>';
  }
  function z() {
    K(
      "课文库",
      `<div class="search">${o("search")}<input type="search" placeholder="搜索课文名" aria-label="搜索课文名" value="${k(C)}"></div>
 <div class="grades">${["全部", ..."一二三四五六", "自选"].map((i, e) => n("grade", i + (e > 0 && e < 7 ? "年级" : ""), W === e ? "active" : "", e)).join("")}</div>
 ${n("add", o("plus", 17) + "添加自选课文", "soft full")}<div id="list"></div><p class="hint">24 篇练习根据所提供教材中的故事改写。不同版本的课次可能有差异。</p>`,
    );
    a5();
  }
  function C5() {
    const i = U();
    K(
      "我的练习本",
      `<p class="hint">${b ? "进度只保存在本机当前浏览器中。清理浏览器数据前，建议下载记录。" : "未能写入浏览器，请及时下载记录。"}</p>
 ${i.length ? n("download", "下载全部记录 " + o("save", 17), "primary") + i.map((e) => l5(e) + (a.records[e].draft ? `<p class="preview">${k(a.records[e].draft)}</p>` : "")).join("") : '<div class="empty">还没有练习记录。<br>完成第一步，就能在这里接着练。</div>' + n("close", "去练习", "primary")}`,
    );
  }
  function P(i) {
    $ = i;
    K(
      i ? "编辑课文" : "添加自选课文",
      `<p class="hint">粘贴故事后，自己填写主角和情节，再练习概括。自选课文没有预设答案，内容保存在本机。</p>
 <form><label>课文名<input required maxlength="45" id="newtitle" placeholder="输入课文名" value="${i ? k(r.title) : ""}"></label><label>故事正文<textarea id="newstory" required rows="8" maxlength="8000" placeholder="在这里输入或粘贴故事">${i ? k(r.story) : ""}</textarea></label>
 <p class="hint" id="formtip">${i ? "保存会更新这篇课文，已写的概括仍会保留。" : "最多 8000 字"}</p><button type="submit" class="primary">${i ? "保存课文" : "开始练习"}</button></form>`,
    );
  }
  s.addEventListener("submit", (i) => {
    i.preventDefault();
    let e = L("#newtitle").value.trim(),
      u = L("#newstory").value.trim();
    if (!e || !u) {
      L("#formtip").textContent = "请填写课文名和正文。";
      return;
    }
    const I = $ ? a.id : "my" + Date.now();
    a.extra[I] = {
      title: e,
      story: u,
    };
    O("sail");
    f(I);
  });
  const I5 = (i) => (i.startsWith("my") ? i : Number(i));
  function S5(i) {
    const u = (i ? [I5(i)] : U()).map((t) => {
        let q = a.records[t],
          c = typeof t == "number" ? d[t] : null;
        const o5 = c ? [c[1], ...c.slice(7, 10)] : q.fields;
        return [
          "《" + j(t) + "》  " + D(t),
          ...o5.map((n5, m5) => S[m5] + "　" + n5),
          "我的概括　" + (q.draft || "还没有填写"),
          ...(q.final && q.final !== q.draft ? ["上次完成稿　" + q.final] : []),
          ...(c ? ["参考概括　" + c[11], "读后启发　" + c[12]] : []),
        ].join(`
`);
      }).join(`

`),
      I = URL.createObjectURL(
        new Blob(
          [
            "\uFEFF" +
              u +
              `

© 同步练`,
          ],
          {
            type: "text/plain;charset=utf-8",
          },
        ),
      ),
      m = document.createElement("a");
    m.href = I;
    m.download = "故事概括练习记录.txt";
    (s.open ? s : document.body).appendChild(m);
    m.click();
    m.remove();
    setTimeout(() => URL.revokeObjectURL(I), 2e4);
  }
  function h5() {
    var u;
    s.open && s.close();
    let i = document.createElement("section");
    i.id = "sheet";
    const e = p
      ? r.story
      : r.slice(4, 7).join(`
`);
    i.innerHTML = `<div class="sheetHead"><b>同步练 · 小学语文</b><span>故事概括练习单</span></div><h3>《${k(j(a.id))}》</h3><p>${D(a.id)} ${p ? "" : "· 练习改写"}　　　姓名 __________　 日期 __________</p><div class="original">${k(e)}</div><p class="guideprint">读一读，圈出主角和关键动作。先填要点，再用自己的话写几句话。</p>
 ${[...S, "我的概括", "读后启发"].map((I, m) => `<div class="blank"><b>${I}</b>${"<div></div>".repeat(m === 4 ? 4 : m === 5 || m === 2 ? 2 : 1)}</div>`).join("")}<p class="sheetFoot">© 同步练</p>`;
    (u = L("#sheet")) == null || u.remove();
    document.body.appendChild(i);
    window.print();
  }
  window.addEventListener("afterprint", () => {
    var i;
    return (i = L("#sheet")) == null ? undefined : i.remove();
  });
  document.addEventListener("input", (i) => {
    let e = i.target;
    if (e.matches(".search input")) {
      C = e.value.trim();
      a5();
      return;
    }
    if (e.hasAttribute("data-field")) {
      l.fields[+e.dataset.field] = e.value;
      H();
      L(".actions .primary").disabled = (l.step ? l.fields : [l.fields[0]]).some((u) => !u.trim());
      return;
    }
    if (e.id === "draft")
      ((l.draft = e.value),
        (L("#counter").textContent = Y(l.draft) + " 字"),
        (l.check = [false, false, false]),
        r5("[data-check]").forEach((u) => (u.checked = false)));
    else if (e.hasAttribute("data-check")) l.check[+e.dataset.check] = e.checked;
    else return;
    H();
    L(".actions .primary").disabled = !Y(l.draft) || (l.step === 3 && l.check.includes(false));
  });
  document.addEventListener("click", (i) => {
    const e = i.target.closest("button[data-a]");
    if (!e || e.disabled) return;
    const u = e.dataset.a,
      I = e.dataset.v,
      m = +I;
    switch ((["choose", "sort", "audio", "finish", "select", "forward"].includes(u) || O(), u)) {
      case "audio":
        a.audio = !a.audio;
        v.pause();
        Q();
        y();
        O();
        N(a.audio ? "音效已开启" : "音效已关闭");
        break;
      case "library":
        W = 0;
        C = "";
        z();
        break;
      case "grade":
        W = m;
        C = "";
        z();
        break;
      case "select":
        O("sail");
        f(I5(I));
        break;
      case "notes":
        C5();
        break;
      case "guide":
        c5();
        break;
      case "custom":
      case "add":
        P(false);
        break;
      case "edit":
        P(true);
        break;
      case "close":
        s.close();
        break;
      case "zoom":
      case "spell":
        a[u] = !a[u];
        y();
        V();
        break;
      case "model":
        K("《" + j(a.id) + "》概括示范", O5() + n("close", "回到练习", "primary"));
        break;
      case "choose":
        l.ok = m === 0;
        l.bad = m;
        g = l.ok ? "" : "再想想，故事主要围绕谁的行动展开？";
        O(l.ok ? "star" : "retry");
        H();
        G();
        break;
      case "sort":
        m === l.parts
          ? (l.parts++, delete l.bad, (g = ""), O(l.parts === 3 ? "shore" : "star"))
          : ((l.bad = m),
            (g =
              m === 3
                ? "这是一个小细节，删掉它还能讲清故事。"
                : "这件事发生得更晚，先找一找前面发生了什么。"),
            O("retry"));
        H();
        G();
        break;
      case "forward":
        O("sail");
        Z(l.step + 1);
        break;
      case "step":
        Z(m);
        break;
      case "finish":
        l.final = l.draft.trim();
        O("crown");
        Z(4);
        break;
      case "another":
        p ? ((W = 0), (C = ""), z()) : f((a.id + 1) % d.length);
        break;
      case "retry": {
        let t = R();
        t.fields = l.fields;
        t.final = l.final;
        a.records[a.id] = l = t;
        Z(0);
        break;
      }
      case "template":
        K(
          "试试这些句式",
          `<div class="sample"><h4>遇到问题</h4><p>……遇到了……，于是……，最后……。</p></div><div class="note"><h4>前后有变化</h4><p>起初……，后来……，从此……。</p></div><h4>两个人物作对比</h4><p>……和……一起……，一个……，另一个……，结果……。</p><p class="hint">挑一种适合故事的说法，也可以自己组织语言。</p>${n("close", "继续写", "primary")}`,
        );
        break;
      case "download":
        S5(I);
        break;
      case "print":
        h5();
        break;
    }
  });
  typeof s.showModal != "function" &&
    ((s.showModal = () => s.setAttribute("open", "")),
    (s.close = () => s.removeAttribute("open")),
    s.classList.add("fallback"));
  Q();
  f(a.id);
  b || N("浏览器未允许保存，请下载练习记录");
  function K5(i) {
    return "./audio/" + i + ".mp3";
  }
})();
