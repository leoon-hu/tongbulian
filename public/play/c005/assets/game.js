"use strict";

(() => {
  const u = [
      [
        "抓耳挠腮",
        ["zhuā", "ěr", "náo", "sāi"],
        "一只手抓抓耳朵，另一只手挠挠脸，急得团团转。",
        "形容焦急、苦恼或高兴得不知怎么办。",
        0,
      ],
      [
        "金鸡独立",
        ["jīn", "jī", "dú", "lì"],
        "张开双臂保持平衡，轻轻抬起一只脚。",
        "指用一只脚站立的姿势。",
        3,
      ],
      [
        "手舞足蹈",
        ["shǒu", "wǔ", "zú", "dǎo"],
        "笑着挥动双手，双脚交替轻轻踏步。",
        "高兴得手脚都舞动起来。",
        11,
      ],
      [
        "蹑手蹑脚",
        ["niè", "shǒu", "niè", "jiǎo"],
        "踮起脚尖，轻轻迈步，再示意大家别出声。",
        "走路时脚步放得很轻。",
        17,
      ],
      ["东张西望", ["dōng", "zhāng", "xī", "wàng"], "抬手搭个凉棚，先往左看，再往右瞧。", "向四处看。", -1],
      [
        "摇头晃脑",
        ["yáo", "tóu", "huàng", "nǎo"],
        "装作读书，慢慢摇着头，跟着节奏晃脑袋。",
        "形容得意或自得其乐的样子。",
        -1,
      ],
      [
        "指手画脚",
        ["zhǐ", "shǒu", "huà", "jiǎo"],
        "一会儿指这里，一会儿比画那里，摆出指挥人的样子。",
        "边说边做手势，也指随意指点别人。",
        -1,
      ],
      [
        "大步流星",
        ["dà", "bù", "liú", "xīng"],
        "挺胸抬头，摆动双臂，原地迈大步。",
        "形容脚步大，走得快。",
        -1,
      ],
      [
        "左顾右盼",
        ["zuǒ", "gù", "yòu", "pàn"],
        "转头看左边，再往右边瞧，好像在找朋友。",
        "向左右两边看。",
        -1,
      ],
      [
        "昂首挺胸",
        ["áng", "shǒu", "tǐng", "xiōng"],
        "抬起头，挺起胸，摆出很有精神的样子。",
        "形容精神振奋、充满自信。",
        -1,
      ],
      [
        "手忙脚乱",
        ["shǒu", "máng", "jiǎo", "luàn"],
        "假装一边接电话、一边捡东西，越忙越乱。",
        "慌忙得不知怎样做才好。",
        -1,
      ],
      [
        "大摇大摆",
        ["dà", "yáo", "dà", "bǎi"],
        "把手背在身后，挺起肚子，神气地晃着走。",
        "走路很神气，一副满不在乎的样子。",
        -1,
      ],
      [
        "交头接耳",
        ["jiāo", "tóu", "jiē", "ěr"],
        "用手遮住嘴，凑向想象中的同桌说悄悄话。",
        "靠得很近，低声交谈。",
        -1,
      ],
      [
        "健步如飞",
        ["jiàn", "bù", "rú", "fēi"],
        "原地轻快摆臂，小步快走，像飞起来一样。",
        "脚步轻快有力，走得很快。",
        -1,
      ],
      [
        "上蹿下跳",
        ["shàng", "cuān", "xià", "tiào"],
        "手指上方再指下方，用手掌演一只小猴上下蹦。",
        "形容到处跳动，也指四处忙乱活动。",
        -1,
      ],
      [
        "自言自语",
        ["zì", "yán", "zì", "yǔ"],
        "看看四周没人，用手指自己，嘴巴无声地动一动。",
        "自己跟自己说话。",
        -1,
      ],
      [
        "摩拳擦掌",
        ["mó", "quán", "cā", "zhǎng"],
        "握起拳头再搓搓手，兴奋地准备上场。",
        "形容做事前精神振奋、跃跃欲试。",
        -1,
      ],
      [
        "大快朵颐",
        ["dà", "kuài", "duǒ", "yí"],
        "摆出一桌美食，拿起想象中的筷子尽情享用。",
        "痛痛快快地吃一顿。",
        -1,
      ],
      [
        "细嚼慢咽",
        ["xì", "jiáo", "màn", "yàn"],
        "假装咬下一小口食物，慢慢咀嚼，再慢慢咽下。",
        "慢慢嚼碎食物，慢慢咽下去。",
        -1,
      ],
      [
        "埋头苦干",
        ["mái", "tóu", "kǔ", "gàn"],
        "低头假装不停地写字，擦擦汗，继续专心做。",
        "一心一意努力工作。",
        -1,
      ],
      [
        "爱不释手",
        ["ài", "bù", "shì", "shǒu"],
        "捧起想象中的宝贝，反复欣赏，舍不得放下。",
        "喜欢得舍不得放手。",
        -1,
      ],
      ["笨手笨脚", ["bèn", "shǒu", "bèn", "jiǎo"], "假装系鞋带，却把两只手缠在了一起。", "动作不灵巧。", -1],
      [
        "争先恐后",
        ["zhēng", "xiān", "kǒng", "hòu"],
        "原地做赛跑动作，左右张望，努力往前赶。",
        "争着向前，怕落在别人后面。",
        -1,
      ],
      [
        "一动不动",
        ["yī", "dòng", "bù", "dòng"],
        "摆个夸张的姿势，像一尊雕像一样停住。",
        "身体或物体完全静止。",
        -1,
      ],
      [
        "大汗淋漓",
        ["dà", "hàn", "lín", "lí"],
        "原地摆臂跑几步，装作汗水从额头流到衣服上。",
        "出了很多汗，汗水不断往下流。",
        -1,
      ],
      [
        "开怀畅饮",
        ["kāi", "huái", "chàng", "yǐn"],
        "捧起大杯子，笑着假装痛快地喝果汁。",
        "心情舒畅，尽情地喝。",
        -1,
      ],
      [
        "翩翩起舞",
        ["piān", "piān", "qǐ", "wǔ"],
        "双臂轻轻展开，脚下小步移动，优雅地跳舞。",
        "轻快优美地跳起舞来。",
        -1,
      ],
      [
        "振臂高呼",
        ["zhèn", "bì", "gāo", "hū"],
        "举起手臂挥一挥，张大嘴做出大声号召的样子。",
        "举起手臂大声呼喊。",
        -1,
      ],
      [
        "伸头缩颈",
        ["shēn", "tóu", "suō", "jǐng"],
        "先好奇地探头张望，再害怕地缩回脖子。",
        "形容小心探看或胆怯的样子。",
        -1,
      ],
      [
        "扶老携幼",
        ["fú", "lǎo", "xié", "yòu"],
        "一手搀扶想象中的老人，一手牵着小朋友。",
        "搀扶老人，带着小孩。",
        -1,
      ],
      [
        "捧腹大笑",
        ["pěng", "fù", "dà", "xiào"],
        "双手捂着肚子，张大嘴，笑得直不起腰。",
        "笑得用手捧住肚子，形容十分好笑。",
        4,
      ],
      ["目瞪口呆", ["mù", "dèng", "kǒu", "dāi"], "猛地睁大眼睛，张开嘴，定住几秒。", "形容因吃惊而发愣。", 9],
      [
        "泪如雨下",
        ["lèi", "rú", "yǔ", "xià"],
        "做出伤心的表情，两手从眼角向下划出许多道泪水。",
        "眼泪像雨点一样不停地流。",
        10,
      ],
      [
        "眉开眼笑",
        ["méi", "kāi", "yǎn", "xiào"],
        "先指指眉毛，再让眉毛舒展开，把眼睛笑成月牙。",
        "形容高兴愉快的样子。",
        -1,
      ],
      [
        "愁眉苦脸",
        ["chóu", "méi", "kǔ", "liǎn"],
        "眉头皱成一团，嘴角向下，托着下巴叹气。",
        "形容发愁、苦恼的神情。",
        -1,
      ],
      [
        "垂头丧气",
        ["chuí", "tóu", "sàng", "qì"],
        "装作比赛输了，头低下去，肩膀也耷拉下来。",
        "因失败或不顺利而情绪低落。",
        -1,
      ],
      [
        "喜出望外",
        ["xǐ", "chū", "wàng", "wài"],
        "打开想象中的礼盒，先一愣，再开心地拍手。",
        "遇到意料之外的好事而特别高兴。",
        -1,
      ],
      ["哈哈大笑", ["hā", "hā", "dà", "xiào"], "张大嘴，露出牙齿，肩膀随着笑声起伏。", "开怀地大声笑。", -1],
      [
        "怒气冲冲",
        ["nù", "qì", "chōng", "chōng"],
        "皱眉瞪眼，双手叉腰，气呼呼地原地走两步。",
        "形容非常生气的样子。",
        -1,
      ],
      [
        "哭笑不得",
        ["kū", "xiào", "bù", "dé"],
        "想笑又想哭，最后摊开手，无奈地耸肩。",
        "遇到尴尬的事，不知道该哭还是该笑。",
        -1,
      ],
      [
        "大惊失色",
        ["dà", "jīng", "shī", "sè"],
        "突然看见可怕的东西，双手捧脸，惊得向后一缩。",
        "害怕得连脸色都变了。",
        -1,
      ],
      [
        "洋洋得意",
        ["yáng", "yáng", "dé", "yì"],
        "假装拿到奖杯，扬起下巴，骄傲地向大家展示。",
        "十分得意，显得很满足。",
        -1,
      ],
      [
        "心花怒放",
        ["xīn", "huā", "nù", "fàng"],
        "双手放在心口，笑着把十指慢慢展开成一朵花。",
        "心里高兴极了。",
        -1,
      ],
      [
        "若有所思",
        ["ruò", "yǒu", "suǒ", "sī"],
        "摸摸下巴，眼睛望向远方，停下来想一想。",
        "好像正在思考什么。",
        -1,
      ],
      [
        "恍然大悟",
        ["huǎng", "rán", "dà", "wù"],
        "先挠头犯难，再睁大眼睛，突然举起一根手指。",
        "一下子明白过来。",
        -1,
      ],
      [
        "目不转睛",
        ["mù", "bù", "zhuǎn", "jīng"],
        "盯着一个地方，手在旁边晃动时视线也不移开。",
        "形容看得非常专注。",
        -1,
      ],
      [
        "半信半疑",
        ["bàn", "xìn", "bàn", "yí"],
        "先点点头，又摇摇头，歪着脑袋露出怀疑的神色。",
        "有些相信，又有些怀疑。",
        -1,
      ],
      [
        "大吃一惊",
        ["dà", "chī", "yī", "jīng"],
        "打开想象中的盒子，忽然张大嘴，把手放在胸口。",
        "对意外的事情感到很惊讶。",
        -1,
      ],
      [
        "偷偷摸摸",
        ["tōu", "tōu", "mō", "mō"],
        "缩起肩膀，左右查看，悄悄地藏起一样东西。",
        "做事瞒着别人，怕人发现。",
        -1,
      ],
      [
        "心急如焚",
        ["xīn", "jí", "rú", "fén"],
        "不停看手表，再指指心口，双手比出火苗。",
        "心里急得像着了火。",
        -1,
      ],
      [
        "依依不舍",
        ["yī", "yī", "bù", "shě"],
        "向远处挥手告别，走一步又回头看一眼。",
        "非常留恋，舍不得分开。",
        -1,
      ],
      [
        "津津有味",
        ["jīn", "jīn", "yǒu", "wèi"],
        "捧着想象中的书，看得入迷，边看边点头。",
        "特别有兴趣，或吃得很有滋味。",
        -1,
      ],
      [
        "惊慌失措",
        ["jīng", "huāng", "shī", "cuò"],
        "慌张地四处张望，想往左又想往右，不知怎么办。",
        "因惊慌而不知道该怎么办。",
        -1,
      ],
      [
        "有气无力",
        ["yǒu", "qì", "wú", "lì"],
        "像没睡醒一样耷拉着胳膊，想抬手又垂下。",
        "形容没有精神、没有力气。",
        -1,
      ],
      [
        "神气十足",
        ["shén", "qì", "shí", "zú"],
        "双手叉腰，挺胸昂头，做出很了不起的样子。",
        "显得非常得意、自信。",
        -1,
      ],
      [
        "火冒三丈",
        ["huǒ", "mào", "sān", "zhàng"],
        "气得皱起眉，双手从头顶向上比画大火。",
        "形容十分愤怒。",
        -1,
      ],
      [
        "胸有成竹",
        ["xiōng", "yǒu", "chéng", "zhú"],
        "先用两手比出一节节竹子，再指指胸口，自信地点头。",
        "做事前已经有了完整的打算。",
        -1,
      ],
      [
        "面红耳赤",
        ["miàn", "hóng", "ěr", "chì"],
        "假装很害羞，双手扇扇脸，又摸摸耳朵。",
        "脸和耳朵都红了，常形容害羞或着急。",
        -1,
      ],
      [
        "欢呼雀跃",
        ["huān", "hū", "què", "yuè"],
        "两手高高举起，做欢呼状，脚尖轻轻弹动。",
        "高兴得又叫又跳。",
        -1,
      ],
      [
        "哄堂大笑",
        ["hōng", "táng", "dà", "xiào"],
        "先指向四周的人，再用双手比画大家一起笑。",
        "满屋子的人同时大笑。",
        -1,
      ],
      [
        "狼吞虎咽",
        ["láng", "tūn", "hǔ", "yàn"],
        "先学狼和老虎张嘴，再假装大口大口地吃饭。",
        "形容吃东西又猛又急。",
        8,
      ],
      [
        "鸡飞狗跳",
        ["jī", "fēi", "gǒu", "tiào"],
        "双臂拍动学鸡飞，再把手放在头边当狗耳朵。",
        "形容场面十分混乱。",
        -1,
      ],
      [
        "呆若木鸡",
        ["dāi", "ruò", "mù", "jī"],
        "用手在头顶做鸡冠，瞪着眼睛，像木头一样不动。",
        "因惊讶或害怕而发愣。",
        -1,
      ],
      [
        "鹤立鸡群",
        ["hè", "lì", "jī", "qún"],
        "弯腰学小鸡啄米，再站直伸长脖子学鹤。",
        "比喻一个人在众人中格外突出。",
        -1,
      ],
      [
        "胆小如鼠",
        ["dǎn", "xiǎo", "rú", "shǔ"],
        "两只手比出小圆耳朵，害怕地缩成一团。",
        "胆子小得像老鼠。",
        -1,
      ],
      [
        "如鱼得水",
        ["rú", "yú", "dé", "shuǐ"],
        "双手合拢学鱼，先在岸上挣扎，再开心地游动。",
        "比喻找到了很适合自己的环境或帮手。",
        -1,
      ],
      [
        "活蹦乱跳",
        ["huó", "bèng", "luàn", "tiào"],
        "像小兔子一样竖起耳朵，原地轻快地蹦两下。",
        "形容活泼、充满生气。",
        -1,
      ],
      [
        "生龙活虎",
        ["shēng", "lóng", "huó", "hǔ"],
        "先用胳膊比画游龙，再张开双手学老虎扑跃。",
        "形容精力旺盛，活力十足。",
        -1,
      ],
      [
        "龙飞凤舞",
        ["lóng", "fēi", "fèng", "wǔ"],
        "一只手比画龙在天上飞，双手再学凤凰舞动翅膀。",
        "形容气势奔放，也形容书法洒脱有力。",
        -1,
      ],
      [
        "张牙舞爪",
        ["zhāng", "yá", "wǔ", "zhǎo"],
        "露出牙齿，把双手弯成爪子，在空中挥舞。",
        "形容凶猛或吓唬人的样子。",
        -1,
      ],
      [
        "摇头摆尾",
        ["yáo", "tóu", "bǎi", "wěi"],
        "摆动脑袋，再把一只手放在身后当尾巴摇。",
        "形容动物摇动头尾，也形容人得意轻浮。",
        -1,
      ],
      [
        "狗急跳墙",
        ["gǒu", "jí", "tiào", "qiáng"],
        "做小狗耳朵，着急地回头，再用手演小狗越过墙。",
        "比喻走投无路时不顾一切地行动。",
        -1,
      ],
      [
        "鱼贯而入",
        ["yú", "guàn", "ér", "rù"],
        "双手合拢学游鱼，用手指排队穿过另一只手做的门。",
        "像游鱼一样一个接一个地进入。",
        -1,
      ],
      [
        "鸟语花香",
        ["niǎo", "yǔ", "huā", "xiāng"],
        "两手学小鸟拍翅膀，再捧起想象中的花闻一闻。",
        "鸟儿鸣叫，花儿飘香，形容美好的景色。",
        -1,
      ],
      [
        "走马观花",
        ["zǒu", "mǎ", "guān", "huā"],
        "原地做骑马动作，一路匆匆地看身旁的花。",
        "比喻粗略地看，没有仔细观察。",
        -1,
      ],
      [
        "快马加鞭",
        ["kuài", "mǎ", "jiā", "biān"],
        "双手像握着缰绳，原地加快脚步，一只手向上扬。",
        "比喻加快速度，努力向前。",
        -1,
      ],
      [
        "一马当先",
        ["yī", "mǎ", "dāng", "xiān"],
        "假装骑马，指指自己在队伍最前方。",
        "比喻走在前面，带头行动。",
        -1,
      ],
      [
        "万马奔腾",
        ["wàn", "mǎ", "bēn", "téng"],
        "伸手比画一大群马，再用双手轮流轻拍大腿模拟奔跑。",
        "许多马一起奔跑，形容声势浩大。",
        -1,
      ],
      [
        "鼠目寸光",
        ["shǔ", "mù", "cùn", "guāng"],
        "做老鼠的胡须，再用手指比出只能看见一点点远。",
        "比喻眼光短浅，缺少长远打算。",
        -1,
      ],
      [
        "虎头蛇尾",
        ["hǔ", "tóu", "shé", "wěi"],
        "先用双手比出威风的虎头，再伸出一根手指学小蛇尾巴。",
        "比喻开头声势大，结尾却草草了事。",
        -1,
      ],
      [
        "蜻蜓点水",
        ["qīng", "tíng", "diǎn", "shuǐ"],
        "双臂张开学蜻蜓，一根手指轻轻点一下水面就离开。",
        "比喻只做表面功夫，没有深入。",
        -1,
      ],
      [
        "鸦雀无声",
        ["yā", "què", "wú", "shēng"],
        "双手做鸟嘴，一开一合，再示意周围完全安静。",
        "形容非常安静，一点声音也没有。",
        -1,
      ],
      [
        "飞蛾扑火",
        ["fēi", "é", "pū", "huǒ"],
        "手指做跳动的火苗，另一只手扇动着靠近它。",
        "比喻自取灭亡。",
        -1,
      ],
      [
        "抱头鼠窜",
        ["bào", "tóu", "shǔ", "cuàn"],
        "双手护着头，弯腰假装一只慌张逃走的老鼠。",
        "形容狼狈逃跑的样子。",
        -1,
      ],
      [
        "蛛丝马迹",
        ["zhū", "sī", "mǎ", "jì"],
        "用手指牵出细细的丝，再低头寻找地上的蹄印。",
        "比喻可以用来追查事情的细小线索。",
        -1,
      ],
      [
        "顺手牵羊",
        ["shùn", "shǒu", "qiān", "yáng"],
        "经过一只想象中的羊，随手牵起绳子把它带走。",
        "比喻乘机拿走别人的东西。",
        -1,
      ],
      [
        "九牛一毛",
        ["jiǔ", "niú", "yī", "máo"],
        "用手指比出九，再学牛角，最后捏起一根细毛。",
        "比喻极大数量中微不足道的一点。",
        -1,
      ],
      [
        "龙腾虎跃",
        ["lóng", "téng", "hǔ", "yuè"],
        "手臂向上盘旋学飞龙，再学猛虎向前一跃。",
        "形容动作矫健或气氛热烈。",
        -1,
      ],
      [
        "井底之蛙",
        ["jǐng", "dǐ", "zhī", "wā"],
        "蹲低一点，学青蛙从圆圆的井口向上看。",
        "比喻见识狭窄的人。",
        6,
      ],
      [
        "狐假虎威",
        ["hú", "jiǎ", "hǔ", "wēi"],
        "先学狐狸神气地走，再转身学身后威风的老虎。",
        "比喻借别人的威势吓唬人。",
        16,
      ],
      [
        "掩耳盗铃",
        ["yǎn", "ěr", "dào", "líng"],
        "一只手捂住耳朵，另一只手悄悄去摘想象中的铃铛。",
        "比喻自己欺骗自己，以为别人也不知道。",
        1,
      ],
      [
        "对牛弹琴",
        ["duì", "niú", "tán", "qín"],
        "用手比出一对牛角，再坐好假装弹琴给牛听。",
        "比喻对不懂道理的人讲道理，或说话不看对象。",
        2,
      ],
      [
        "守株待兔",
        ["shǒu", "zhū", "dài", "tù"],
        "先扮小兔撞上树桩，再坐到树旁一直等待。",
        "比喻不主动努力，想靠碰运气得到好处。",
        5,
      ],
      [
        "拔苗助长",
        ["bá", "miáo", "zhù", "zhǎng"],
        "低头看小苗嫌它太矮，一棵棵往上拔，再看它们枯萎。",
        "比喻违背事物的发展规律，急于求成反而坏事。",
        7,
      ],
      [
        "闻鸡起舞",
        ["wén", "jī", "qǐ", "wǔ"],
        "先用手做鸡冠学公鸡报晓，再起身做晨练动作。",
        "听到鸡叫就起来练习，比喻有志气的人勤奋努力。",
        12,
      ],
      [
        "画蛇添足",
        ["huà", "shé", "tiān", "zú"],
        "手指在空中画一条弯弯的蛇，又给它添上几只脚。",
        "比喻多做了不必要的事，反而弄糟了。",
        13,
      ],
      [
        "凿壁偷光",
        ["záo", "bì", "tōu", "guāng"],
        "在想象中的墙上轻轻凿个小洞，再借着透来的光读书。",
        "形容在艰苦的环境中勤奋读书。",
        14,
      ],
      [
        "画龙点睛",
        ["huà", "lóng", "diǎn", "jīng"],
        "在空中画一条龙，最后郑重地点上眼睛。",
        "比喻在关键处加上一笔，让内容更精彩。",
        15,
      ],
      [
        "亡羊补牢",
        ["wáng", "yáng", "bǔ", "láo"],
        "数羊时发现少了一只，赶紧把羊圈的缺口修好。",
        "出了问题及时补救，可以避免继续受损失。",
        -1,
      ],
      [
        "愚公移山",
        ["yú", "gōng", "yí", "shān"],
        "比画一座大山，再一筐筐地搬走土石，擦汗继续。",
        "比喻坚持不懈地克服困难。",
        -1,
      ],
      [
        "望梅止渴",
        ["wàng", "méi", "zhǐ", "kě"],
        "假装口渴，指着远方的梅树，想到酸梅咽了咽口水。",
        "比喻用空想来安慰自己或别人。",
        -1,
      ],
      [
        "盲人摸象",
        ["máng", "rén", "mō", "xiàng"],
        "假装闭着眼，分别摸大象的长鼻子、大耳朵和粗腿。",
        "比喻只看到事物的一部分，就以为了解了全部。",
        -1,
      ],
      [
        "叶公好龙",
        ["yè", "gōng", "hào", "lóng"],
        "欣赏墙上的龙画，突然发现真龙来了，吓得赶快躲开。",
        "比喻嘴上说喜欢，实际却并不喜欢。",
        -1,
      ],
      [
        "滥竽充数",
        ["làn", "yú", "chōng", "shù"],
        "假装跟大家一起吹奏，却发不出声，轮到独奏就躲开。",
        "比喻没有本领的人混在行家中凑数。",
        -1,
      ],
      [
        "自相矛盾",
        ["zì", "xiāng", "máo", "dùn"],
        "先保证一样东西什么都能挡住，再夸另一样什么都能穿过。",
        "指说话或做事前后互相抵触。",
        -1,
      ],
      [
        "坐井观天",
        ["zuò", "jǐng", "guān", "tiān"],
        "双手围成圆圈当井口，坐下仰望，只看到一点点天。",
        "比喻眼界小，见识有限。",
        -1,
      ],
      [
        "邯郸学步",
        ["hán", "dān", "xué", "bù"],
        "先模仿别人走路，再忘了自己原本怎么走。",
        "比喻模仿不成，反而丢掉了自己原有的本领。",
        -1,
      ],
      [
        "刻舟求剑",
        ["kè", "zhōu", "qiú", "jiàn"],
        "在船上失落东西，赶紧在船边做记号，靠岸后再按记号找。",
        "比喻不懂得事情会变化，办事死板。",
        -1,
      ],
      [
        "杯弓蛇影",
        ["bēi", "gōng", "shé", "yǐng"],
        "端起杯子，误以为杯里的影子是小蛇，吓得连忙放下。",
        "比喻疑神疑鬼，自己吓自己。",
        -1,
      ],
      [
        "掩人耳目",
        ["yǎn", "rén", "ěr", "mù"],
        "双手在眼前和耳边虚挡一下，再把东西悄悄藏到背后。",
        "用假象蒙蔽别人，让人看不到真实情况。",
        -1,
      ],
      [
        "雪中送炭",
        ["xuě", "zhōng", "sòng", "tàn"],
        "先抱臂发抖，再把暖和的炭火送给想象中的朋友。",
        "比喻在别人最需要帮助的时候给予帮助。",
        -1,
      ],
      [
        "锦上添花",
        ["jǐn", "shàng", "tiān", "huā"],
        "展开漂亮的布，再在上面放一朵花，开心地欣赏。",
        "比喻使美好的事物更加美好。",
        -1,
      ],
      [
        "半途而废",
        ["bàn", "tú", "ér", "fèi"],
        "假装走向远处的目标，走到一半就停下不走了。",
        "事情没有做完就放弃。",
        -1,
      ],
      [
        "水滴石穿",
        ["shuǐ", "dī", "shí", "chuān"],
        "一只拳头当石头，另一只手指反复当水滴，最后比出小洞。",
        "比喻坚持下去，微小的力量也能办成大事。",
        -1,
      ],
      [
        "缘木求鱼",
        ["yuán", "mù", "qiú", "yú"],
        "先学小鱼游水，再假装爬上树四处找鱼。",
        "比喻方向或办法不对，无法达到目的。",
        -1,
      ],
      [
        "南辕北辙",
        ["nán", "yuán", "běi", "zhé"],
        "先指向自己的目的地，再假装驾车往相反方向走。",
        "比喻行动与目的正好相反。",
        -1,
      ],
      [
        "三顾茅庐",
        ["sān", "gù", "máo", "lú"],
        "比出三根手指，三次走到想象中的小草屋前敲门。",
        "比喻诚心诚意地多次拜访，邀请有才能的人。",
        -1,
      ],
      [
        "负荆请罪",
        ["fù", "jīng", "qǐng", "zuì"],
        "做出背着东西的样子，走到人前，诚恳鞠躬认错。",
        "主动向别人承认错误，请求原谅。",
        -1,
      ],
      [
        "囫囵吞枣",
        ["hú", "lún", "tūn", "zǎo"],
        "假装拿起一颗枣，还没嚼就咽下去，摊手表示不知味道。",
        "比喻读书或学习时不加分析地全部接受。",
        -1,
      ],
      [
        "铁杵成针",
        ["tiě", "chǔ", "chéng", "zhēn"],
        "先比画一根粗铁棒，不断磨它，最后捏起一根细针。",
        "比喻只要坚持努力，难事也能做成。",
        -1,
      ],
    ],
    l = (e) => document.querySelector(e),
    $ = (e) => [...document.querySelectorAll(e)],
    W = l("#game"),
    _ = l("#hall"),
    o = l("#modal"),
    B = l("#fx"),
    ge = {
      gear: "M10 2h4l.6 2.6 2 .9 2.5-1.2 2.1 3.4-2 1.9.1 2.6 2.1 1.7-1.7 3.6-2.7-.5-2.1 1.6-.4 3.1h-5l-.6-3-2-1.6-2.8.7L2.4 14l2.3-1.7V9.7L2.6 8l2.2-3.6 2.5 1.1 2.1-.9zM15.3 12a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 0 1 6.6 0",
      sound: "M2 9h4l6-5v16l-6-5H2ZM16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12",
      mute: "M2 9h4l6-5v16l-6-5H2ZM16 10l6 6m0-6-6 6",
      help: "M6.7 7a5.3 5.3 0 1 1 8 4.6Q12 13 12 15m0 5v-.7",
      play: "M6 4q0-1.5 1.5-.6L21 11q1.6 1 0 2L7.5 20.6Q6 21.5 6 20Z",
      team: "M11.7 7.5a4.2 4.2 0 1 1-8.4 0 4.2 4.2 0 0 1 8.4 0ZM.5 19.8C.5 11 14.5 11 14.5 19.8q0 1-1 1h-12q-1 0-1-1ZM14 4.2C21 1.5 22 12 14 11q3-3.1 0-6.8M14.5 13c6-1.4 9 3 9 6q0 1-.8 1H17Q17.6 16.5 14.5 13",
      home: "M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9",
      close: "M5 5l14 14M19 5 5 19",
      pause: "M8 5v14m8-14v14",
      check: "M4 13l5 5L20 6",
      next: "M8 5l7 7-7 7",
      skip: "M5 5l8 7-8 7m13-14v14",
      star: "M12 2l3.1 6.1 6.8 1-5 4.9 1.2 6.9-6.1-3.3-6.1 3.3L7 14 2 9.1l6.9-1z",
      tip: "M9 17c0-4-4-3-4-9a7 7 0 1 1 14 0c0 6-4 5-4 9ZM10 21h4",
      eye: "M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
      repeat: "M4 10a8.4 8.4 0 1 1 1 7M4 4v6h6",
    };
  function d(e) {
    const a = ["team", "play", "star"].includes(e);
    return (
      '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
      (a ? "currentColor" : "none") +
      '" stroke="currentColor" stroke-width="' +
      (e === "pause" ? 4 : e === "help" ? 3.4 : a ? 0.5 : 2.35) +
      '" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      ge[e] +
      '"/></svg>'
    );
  }
  $("[data-icon]").forEach((e) => (e.outerHTML = d(e.dataset.icon)));
  const r = (e, a, s = "", i = "") =>
      '<button data-do="' + e + '" data-v="' + i + '" class="' + s + '">' + a + "</button>",
    ee = (e) =>
      Array.from(
        {
          length: e,
        },
        (a, s) => s,
      ),
    ve = (e) => e[~~(Math.random() * e.length)];
  function A(e) {
    let a = e.slice();
    for (let s = a.length - 1; s > 0; s--) {
      let i = ~~(Math.random() * (s + 1));
      [a[s], a[i]] = [a[i], a[s]];
    }
    return a;
  }
  const z = ["全部成语", "动作模仿", "表情神态", "动物天地", "故事成语"],
    U = {
      coop: "合作挑战",
      team: "分组比赛",
      solo: "看图猜",
      retry: "再练一次",
    },
    te = ee(u.length),
    ae = te.filter((e) => u[e][4] >= 0),
    se = "xxl:actit:1",
    n = {
      sound: true,
      amount: 5,
      limit: 60,
      cat: 0,
      stars: [],
      again: [],
      history: [],
      times: 0,
    };
  try {
    let e = JSON.parse(localStorage.getItem(se));
    e && Array.isArray(e.history) && Object.assign(n, e);
  } catch {}
  let t = null,
    v = null,
    x = 0,
    I = 0,
    N = true,
    k = 0,
    g = "",
    ie = 0,
    D = "library",
    ye = -1;
  function O(e) {
    const a = l("#toast");
    a.textContent = e;
    clearTimeout(I);
    a.classList.add("show");
    I = setTimeout(() => a.classList.remove("show"), 1850);
  }
  function ne() {
    let e = l("#sound");
    e.innerHTML = d(n.sound ? "sound" : "mute");
    e.setAttribute("aria-label", n.sound ? "关闭音效" : "开启音效");
    e.setAttribute("aria-pressed", n.sound);
  }
  function w() {
    try {
      localStorage.setItem(se, JSON.stringify(n));
    } catch {
      N && O("当前浏览器无法保存记录");
      N = false;
    }
  }
  function p(e) {
    n.sound &&
      ((B.volume = e === "clock" ? 0.27 : 0.6), (B.src = "./audio/" + e + ".mp3"), B.play().catch(() => {}));
  }
  function R() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let e = l("#fireworks");
    for (let a = 0; a < 40; a++) {
      let s = document.createElement("i");
      s.style.cssText =
        "left:" +
        Math.random() * 99 +
        "%;background:" +
        ve(["#fede49", "#47f2e3", "#f84876", "#fdf7c2", "#907aff"]);
      e.appendChild(s);
      s.animate(
        [
          {
            transform: "translateY(-14px)",
          },
          {
            transform: "translate(" + (Math.random() * 170 - 85) + "px,110vh) rotate(730deg)",
          },
        ],
        {
          duration: 900 + Math.random() * 1100,
          delay: Math.random() * 350,
        },
      ).onfinish = () => s.remove();
    }
  }
  function m(e, a, s = "", i = "dismiss") {
    we();
    o.className = s;
    o.innerHTML =
      '<div class="cap"><h2 id="modalTitle">' +
      e +
      '</h2><button class="x" data-do="' +
      i +
      '" aria-label="关闭">' +
      d("close") +
      "</button></div>" +
      a;
    o.open || o.showModal();
    o.scrollTop = 0;
  }
  function E() {
    o.open && o.close();
    ce();
  }
  function Z() {
    const e = (a, s, i) =>
      '<div class="choices ' +
      a +
      '">' +
      s.map(([c, b]) => r(a, b, c === i ? "selected" : "", c)).join("") +
      "</div>";
    m(
      "游戏设置",
      "<h3>表演题库</h3>" +
        e(
          "cat",
          z.map((a, s) => [s, a]),
          v.cat,
        ) +
        "<h3>每队题数</h3>" +
        e(
          "amount",
          [3, 5, 8, 10].map((a) => [a, a + " 题"]),
          v.amount,
        ) +
        '<p class="note">适用于合作挑战和分组比赛。看图猜每局 6 题。</p>' +
        r("apply", "保存设置", "primary wide"),
    );
  }
  function be() {
    m(
      "玩法说明",
      '<div class="guide"><h3>合作挑战</h3><p>一人表演，其他人猜。猜词的人先转身，表演者看完题卡，点“藏好题卡，开始表演”。只能用动作和表情，不能说出或写出答案里的字。</p><p>猜中就点“猜对了”，得 1 分。跳过不加分，揭晓后可改判。点“回看”前请让猜词的人先转身。</p><h3>分组比赛</h3><p>红蓝两队轮流表演，各队猜自己的题。两队题数相同，最后得分高的一队获胜。</p><h3>看图猜</h3><p>观察插图，从四个成语中选一个。答完可以查看拼音、意思和表演方法。</p><h3>成语库</h3><p>可以查词、收藏和重练没猜中的题。表演时留出空间，动作只需比画，不用实物。</p></div>' +
        r("dismiss", "知道了", "primary wide"),
    );
  }
  function Q() {
    y();
    t = null;
    E();
    _.hidden = false;
    W.hidden = true;
    W.replaceChildren();
    l("#status").textContent = "";
    l("#back").hidden = true;
    l("#setup").hidden = false;
    l("#world").classList.remove("playing");
    l("#fireworks").replaceChildren();
    window.scrollTo(0, 0);
  }
  function F(e) {
    return e === 5 ? n.stars : e === 6 ? n.again : te.filter((a) => !e || ~~(a / 30) === e - 1);
  }
  function P(e) {
    return e
      .normalize("NFD")
      .replace(/[\u0300-\u036f\s]/g, "")
      .toLowerCase();
  }
  function S() {
    m(
      "成语库",
      '<div class="find"><select aria-label="词卡分类" id="filter">' +
        [...z, "我的收藏", "待练习"]
          .map(
            (e, a) =>
              '<option value="' +
              a +
              '" ' +
              (k === a ? "selected" : "") +
              ">" +
              e +
              "（" +
              F(a).length +
              "）</option>",
          )
          .join("") +
        '</select><input id="search" aria-label="搜索成语" type="search" placeholder="搜成语或拼音"></div><div id="shelf"></div>',
      "lib",
    );
    l("#search").value = g;
    H();
  }
  function H() {
    const e = F(k).filter((a) => u[a][0].includes(g.trim()) || P(u[a][1].join("")).includes(P(g)));
    l("#shelf").innerHTML =
      (k === 6 && e.length
        ? r("rehearse", "重练这些题 · " + Math.min(10, e.length) + " 题", "primary wide")
        : "") +
      '<div class="wordlist">' +
      e.map((a) => r("view", u[a][0] + (n.stars.includes(a) ? d("star") : ""), "word", a)).join("") +
      "</div>" +
      (e.length
        ? ""
        : '<p class="note">' +
          (g
            ? "没找到这个词，换个字试试。"
            : k === 5
              ? "打开词卡点收藏，就能在这里找到它。"
              : "目前没有待练习的成语。") +
          "</p>");
    return e;
  }
  function M(e) {
    const [a, s] = u[e];
    return (
      '<div class="idiom" aria-label="' +
      a +
      '">' +
      [...a].map((i, c) => "<span><small>" + s[c] + "</small>" + i + "</span>").join("") +
      "</div>"
    );
  }
  function T(e) {
    return '<div class="coach">' + d("tip") + "<span>" + u[e][2] + "</span></div>";
  }
  function re(e) {
    return '<img class="scene" src="./art/scene' + u[e][4] + '.webp" draggable="false" alt="成语情景插画">';
  }
  function J(e) {
    return r(
      "star",
      d("star") + (n.stars.includes(e) ? "已收藏" : "收藏"),
      "fav" + (n.stars.includes(e) ? " marked" : ""),
      e,
    );
  }
  function j(e, a) {
    a === "library" && (ie = o.scrollTop);
    D = a;
    ye = e;
    m(
      z[1 + ~~(e / 30)],
      '<div class="inside">' +
        (u[e][4] >= 0 ? re(e) : "") +
        M(e) +
        "<p>" +
        u[e][3] +
        "</p>" +
        T(e) +
        '<div class="buttons">' +
        J(e) +
        r("out", a === "library" ? "回到成语库" : "返回成绩", "primary") +
        "</div></div>",
      "detail",
      "out",
    );
  }
  function Be() {
    const e = n.history
      .map((a, s) =>
        r(
          "past",
          "<span>" + U[a.mode] + "<small>" + a.date + "</small></span><b>" + K(a) + "</b>" + d("next"),
          "row",
          s,
        ),
      )
      .join("");
    m(
      "成绩单",
      '<div class="summary"><b>完成 ' +
        n.times +
        " 局</b><b>待练 " +
        n.again.length +
        " 题</b></div>" +
        (n.again.length ? r("redo", "去重练", "primary wide") : "") +
        (e ? "<h3>最近 12 局</h3>" + e : "<p>完成第一局游戏后，就能在这里看到成绩。</p>") +
        '<p class="note">成绩和收藏保存在当前浏览器中。</p>',
    );
  }
  function le(e, a) {
    return (
      '<div class="history">' +
      e.log
        .map(([s, i], c) =>
          r(
            a,
            (e.mode === "team"
              ? '<em class="' + (c % 2 ? "b" : "r") + '">' + (c % 2 ? "蓝" : "红") + "</em>"
              : "") +
              "<strong>" +
              u[s][0] +
              "</strong><small>" +
              (i ? "猜对" : "待练") +
              "</small>" +
              d("next"),
            i ? "ok" : "miss",
            s,
          ),
        )
        .join("") +
      "</div>"
    );
  }
  let oe;
  function V(e) {
    oe = e;
    m(
      U[e.mode],
      "<h3>" + K(e) + "</h3>" + le(e, "previous") + r("record", "返回成绩单", "soft wide"),
      "",
      "record",
    );
  }
  function y() {
    clearInterval(x);
    x = 0;
  }
  function we() {
    x && ((t.left = Math.max(0, t.deadline - performance.now())), y());
  }
  function ce() {
    x ||
      !t ||
      t.phase !== "act" ||
      !t.limit ||
      o.open ||
      document.hidden ||
      ((t.deadline = performance.now() + t.left), (x = setInterval(X, 85)), X());
  }
  function X() {
    if (!t || t.phase !== "act") return;
    let e = Math.max(0, t.deadline - performance.now()),
      a = Math.ceil(e / 1e3);
    if (!e) {
      y();
      t.left = 0;
      f("timeout");
      p("ding");
      return;
    }
    t.sec !== a &&
      ((t.sec = a),
      (l("#time").textContent = a),
      l(".clock").classList.toggle("last", a <= 5),
      a <= 5 && p("clock"));
    l(".clock").style.setProperty("--angle", (360 * e) / (t.limit * 1e3) + "deg");
  }
  function C(e, a = null) {
    y();
    o.open && o.close();
    let s = e === "solo",
      i = e === "team",
      c = a || (s ? ae : F(n.cat)),
      b = a ? c.length : s ? 6 : n.amount * (i ? 2 : 1);
    if (!c.length) {
      Q();
      return;
    }
    t = {
      mode: e,
      team: i,
      solo: s,
      limit: 0,
      deck: A(c).slice(0, b),
      idx: 0,
      log: [],
      pool: a ? c.slice() : null,
      phase: null,
    };
    _.hidden = true;
    W.hidden = false;
    l("#world").classList.add("playing");
    l("#setup").hidden = true;
    l("#back").hidden = false;
    de();
    p("open");
  }
  const h = () => t.deck[t.idx];
  function de() {
    if (
      ((t.tip = false), (t.left = t.limit * 1e3), (t.sec = -1), (t.choice = null), (t.extra = false), t.solo)
    ) {
      const e = h(),
        a = A(ae.filter((i) => i !== e)).slice(0, 3);
      t.answers = A([e, ...a]);
      f("quiz");
      let s = t.deck[t.idx + 1];
      if (s != null) {
        let i = new Image();
        i.fetchPriority = "low";
        i.src = "./art/scene" + u[s][4] + ".webp";
      }
    } else f("ready");
  }
  function K(e) {
    const a = (s) => e.log.filter(([, i], c) => i && (s == null || c % 2 === s)).length;
    return e.mode === "team"
      ? "红队 " + a(0) + " : " + a(1) + " 蓝队"
      : a(null) + " / " + e.log.length + " 题";
  }
  function ue() {
    let e = t.log.slice();
    (t.phase === "answer" || (t.solo && t.choice !== null)) && e.push([h(), t.good]);
    return (
      '<div class="tagline">' +
      (t.team
        ? K({
            log: e,
            mode: "team",
          })
        : "已猜对 " + e.filter((a) => a[1]).length + " 题") +
      "</div>"
    );
  }
  function Y() {
    return t.team ? (t.idx % 2 ? "蓝队" : "红队") : "小演员";
  }
  function We() {
    let e = h(),
      a = t.phase,
      s =
        '<div class="team ' +
        (t.team ? (t.idx % 2 ? "ocean" : "coral") : "") +
        '">' +
        (t.team ? Y() + "上场" : U[t.mode]) +
        "</div>",
      i = "";
    a === "ready"
      ? (i =
          s +
          '<div class="secret" aria-hidden="true"><i>?</i></div><h2>猜词的小伙伴请转身</h2><p>只让表演者看题卡，藏好后再回头。</p>' +
          r("read", d("eye") + "查看题卡", "primary wide") +
          '<small class="hint">' +
          (t.pool ? "重练题库" : z[n.cat]) +
          "</small>")
      : a === "cue"
        ? (i =
            s +
            "<p>表演者专属题卡</p>" +
            M(e) +
            (t.tip ? T(e) : r("hint", d("tip") + "怎么演？", "link")) +
            r("act", d("play") + "藏好题卡，开始表演", "primary wide") +
            '<small class="hint">用动作和表情表演，不能说出题目里的字。</small>')
        : a === "act"
          ? (i =
              s +
              '<div class="secret" aria-hidden="true"><i>?</i></div><h2>看动作，猜成语！</h2><div class="minis">' +
              r("peek", d("eye") + "回看题卡", "link") +
              '</div><div class="buttons">' +
              r("pass", d("skip") + "跳过", "soft") +
              r("right", d("check") + "猜对了", "primary") +
              "</div>")
          : a === "timeout"
            ? (i =
                s +
                '<h2>时间到！</h2><p>最后一刻猜出来了吗？</p><div class="buttons">' +
                r("pass", "没猜中", "soft") +
                r("right", "猜对了", "primary") +
                "</div>" +
                (t.extra ? "" : r("extra", d("repeat") + "加时 15 秒", "link")))
            : a === "answer" &&
              (i =
                '<div class="team ' +
                (t.good ? "correct" : "missed") +
                '">' +
                (t.good ? Y() + " +1 分" : "本题未得分") +
                "</div>" +
                M(e) +
                '<p class="meaning">' +
                u[e][3] +
                "</p>" +
                T(e) +
                '<div class="minis">' +
                r("amend", d("repeat") + (t.good ? "改为跳过" : "改为猜对"), "link") +
                J(e) +
                "</div>" +
                pe());
    return '<div class="board ' + a + '">' + i + "</div>" + ue();
  }
  function pe() {
    return r(
      "next",
      (t.idx === t.deck.length - 1
        ? "查看成绩"
        : t.team
          ? "换" + (t.idx % 2 ? "红队" : "蓝队") + "上场"
          : "下一题") + d("next"),
      "primary wide",
    );
  }
  function xe() {
    let e = h(),
      a = t.choice !== null,
      s = t.answers
        .map((i, c) =>
          r(
            "pick",
            "<small>" + "ABCD"[c] + "</small>" + u[i][0],
            "option" + (a ? (i === e ? " yes" : i === t.choice ? " no" : " dull") : ""),
            i,
          ),
        )
        .join("");
    return (
      '<div class="board solo' +
      (a ? " revealed" : "") +
      '"><div class="frame">' +
      re(e) +
      '</div><div class="question">' +
      (a
        ? '<h2 class="' +
          (t.good ? "yesText" : "noText") +
          '">' +
          (t.good ? "猜对啦！" : "答案是") +
          "</h2>" +
          M(e) +
          "<p>" +
          u[e][3] +
          "</p>" +
          T(e) +
          pe()
        : '<h2>这是哪个成语？</h2><div class="opts">' + s + "</div>") +
      "</div></div>" +
      ue()
    );
  }
  function f(e) {
    y();
    t.phase = e;
    l("#status").textContent = t.team
      ? "第 " + (1 + ~~(t.idx / 2)) + " / " + t.deck.length / 2 + " 轮"
      : (t.solo ? "看图猜 · " : "第 ") + (t.idx + 1) + " / " + t.deck.length + " 题";
    W.innerHTML = t.solo ? xe() : We();
    window.scrollTo(0, 0);
    ce();
  }
  function q(e) {
    t.good = e;
    f("answer");
    p(e ? "right" : "pass");
    e && R();
  }
  function Me() {
    const e = h();
    t.log.push([e, t.good]);
    t.good ? (n.again = n.again.filter((a) => a !== e)) : n.again.includes(e) || n.again.push(e);
    w();
  }
  function fe() {
    !t ||
      (t.phase !== "answer" && !(t.solo && t.choice !== null)) ||
      (Me(), ++t.idx === t.deck.length ? Te() : de());
  }
  function Te() {
    y();
    t.phase = "end";
    const e = {
      mode: t.mode,
      log: t.log.slice(),
      date: new Date().toLocaleDateString("zh-CN"),
    };
    n.history.unshift(e);
    n.history = n.history.slice(0, 12);
    n.times++;
    w();
    const a = t.log.filter((c) => !c[1]).length,
      s = t.log.reduce((c, [, b], ke) => c + (b ? (ke % 2 ? -1 : 1) : 0), 0),
      i = t.team
        ? s === 0
          ? "两队平局！"
          : (s > 0 ? "红队" : "蓝队") + "获胜！"
        : a === 0
          ? "全部猜对！"
          : "挑战完成！";
    l("#status").textContent = U[t.mode];
    W.innerHTML =
      '<div class="board summaryBoard"><div class="cup"></div><h2>' +
      i +
      '</h2><strong class="total">' +
      K(t) +
      '</strong><div class="buttons">' +
      r("exit", "返回大厅", "soft") +
      r("again", "再来一局", "primary") +
      "</div>" +
      (a ? r("retry", "再练没猜中的 " + a + " 题", "link") : "") +
      '<p class="hint">点成语看释义和表演方法</p>' +
      le(t, "review") +
      "</div>";
    window.scrollTo(0, 0);
    p("win");
    R();
  }
  function me() {
    if (!t || t.phase === "end") return Q();
    m(
      "返回大厅？",
      '<p>本局将提前结束，不会计入成绩单。</p><div class="buttons">' +
        r("exit", "结束本局", "soft") +
        r("dismiss", "继续游戏", "primary") +
        "</div>",
    );
  }
  function L(e, a) {
    switch (e) {
      case "sound":
        n.sound = !n.sound;
        ne();
        w();
        n.sound ? p("tap") : B.pause();
        O(n.sound ? "音效已开启" : "音效已关闭");
        break;
      case "setup":
        v = {
          cat: n.cat,
          amount: n.amount,
          limit: n.limit,
        };
        Z();
        break;
      case "amount":
      case "limit":
      case "cat":
        v[e] = a;
        Z();
        p("tap");
        break;
      case "apply":
        Object.assign(n, v);
        w();
        E();
        p("tap");
        O("设置已保存");
        break;
      case "dismiss":
        E();
        break;
      case "help":
        be();
        break;
      case "exit":
        Q();
        break;
      case "back":
        me();
        break;
      case "library":
        g = "";
        k = 0;
        S();
        break;
      case "view":
        j(a, "library");
        break;
      case "review":
        j(a, "end");
        break;
      case "previous":
        j(a, "history");
        break;
      case "star": {
        n.stars.includes(a) ? (n.stars = n.stars.filter((i) => i !== a)) : n.stars.unshift(a);
        w();
        p("tap");
        $('.fav[data-v="' + a + '"]').forEach((i) => (i.outerHTML = J(a)));
        break;
      }
      case "out":
        D === "library" ? (S(), (o.scrollTop = ie)) : D === "history" ? V(oe) : E();
        break;
      case "record":
        Be();
        break;
      case "past":
        V(n.history[a]);
        break;
      case "redo":
        g = "";
        k = 6;
        S();
        break;
      case "rehearse":
        C("retry", A(H()).slice(0, 10));
        break;
      case "retry":
        C(
          "retry",
          t.log.filter((s) => !s[1]).map((s) => s[0]),
        );
        break;
      case "again":
        C(t.mode, t.pool);
        break;
      case "coop":
      case "team":
      case "solo":
        C(e);
        break;
      case "read":
        f("cue");
        p("reveal");
        break;
      case "hint":
        t.tip = true;
        f("cue");
        p("tap");
        break;
      case "act":
        f("act");
        p("open");
        break;
      case "peek":
        m(
          "请猜词的人先转身",
          "<p>确认只有表演者能看到屏幕后再打开。</p>" + r("check", "查看题卡", "primary wide"),
        );
        break;
      case "check":
        m("表演者专属", M(h()) + T(h()) + r("dismiss", "藏好题卡，继续", "primary wide"));
        break;
      case "right":
      case "pass":
        q(e === "right");
        break;
      case "extra":
        t.left = 15e3;
        t.sec = -1;
        t.extra = true;
        f("act");
        break;
      case "amend":
        q(!t.good);
        break;
      case "next":
        fe();
        break;
      case "pick":
        if (!t.solo || t.choice !== null || !t.answers.includes(a)) return;
        t.choice = a;
        t.good = a === h();
        f("quiz");
        t.good && R();
        p(t.good ? "right" : "pass");
        break;
    }
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("button[data-do]");
    a && !a.disabled && L(a.dataset.do, Number(a.dataset.v));
  });
  document.addEventListener("input", (e) => {
    e.target.id === "search" && ((g = e.target.value), H());
  });
  document.addEventListener("change", (e) => {
    e.target.id === "filter" && ((k = +e.target.value), H());
  });
  o.addEventListener("cancel", (e) => {
    e.preventDefault();
    l(".x").click();
  });
  o.addEventListener("click", (e) => {
    if (e.target !== o) return;
    let a = o.getBoundingClientRect();
    (e.clientX < a.left || e.clientX > a.right || e.clientY < a.top || e.clientY > a.bottom) &&
      l(".x").click();
  });
  function he() {
    B.pause();
    t &&
      (o.open && o.querySelector("[data-do=dismiss].primary") && o.querySelector(".idiom") && o.close(),
      t.phase === "cue" && !o.open && f("ready"));
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && he();
  });
  window.addEventListener("pagehide", he);
  document.addEventListener("keydown", (e) => {
    if (!(e.repeat || e.metaKey || e.ctrlKey || e.altKey || o.open || !t)) {
      if (e.key === "Escape") {
        e.preventDefault();
        me();
        return;
      }
      if (t.solo && t.choice === null && t.phase === "quiz" && /^[1-4]$/.test(e.key)) {
        L("pick", t.answers[+e.key - 1]);
        return;
      }
      t.phase === "act" || t.phase === "timeout"
        ? ((e.key === "ArrowRight" || e.key === "ArrowLeft") &&
            (e.preventDefault(), q(e.key === "ArrowRight")))
        : e.key === "Enter" &&
          document.activeElement === document.body &&
          (t.phase === "ready" ? L("read") : t.phase === "cue" ? L("act") : fe());
    }
  });
  l(".sparkles").innerHTML = ee(18)
    .map(
      (e) =>
        '<i style="left:' +
        (13 + ((e * 17) % 76)) +
        "%;top:" +
        (11 + ((e * 23) % 55)) +
        "%;animation-delay:-" +
        e * 0.39 +
        's"></i>',
    )
    .join("");
  ne();
})();
