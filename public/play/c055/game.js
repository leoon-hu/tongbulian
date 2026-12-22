(() => {
  const [I, l] = [
      [
        "小笼包",
        "蛋炒饭",
        "香煎饺",
        "鲜汤面",
        "黄金春卷",
        "糖葫芦",
        "香糯粽",
        "芝麻球",
        "寿桃包",
        "主厨考核",
      ],
      [
        [
          "小葱拌豆腐",
          "一清（青）二白",
          "小葱的颜色与“清楚”的“清”读音相同。",
          "葱是青的，豆腐是白的。“青”和“清”同音，表示清楚明白，也能指人清白。",
          "f61c4dd329",
          "小虎把每天的收支都记得清清楚楚。",
          "每笔班费都记在本子上，查起来真是~。",
        ],
        [
          "芝麻开花",
          "节节高",
          "花朵沿着茎从下往上开放。",
          "芝麻一节一节往上开花，比喻成绩、生活等越来越好。",
          "bf4f795a27",
          "天天练习，我包饺子的速度一次比一次快。",
          "坚持每天练习，她的跳绳成绩真是~。",
        ],
        [
          "竹篮打水",
          "一场空",
          "篮子底下有许多小缝。",
          "水从竹篮的缝里全漏光了。比喻费了力气却什么也没得到。",
          "9e8be30235",
          "忙了半天才发现没开火，午饭计划落空了。",
          "辛苦录了一场表演，才发现没按录像键，真是~。",
        ],
        [
          "十五个吊桶打水",
          "七上八下",
          "一共十五个桶，七个在上，几个在下？",
          "七个上，八个下，合起来是十五个。形容心里不安，忽上忽下。",
          "f5dbf2a467",
          "快公布厨艺比赛结果了，我心里忐忑不安。",
          "等着公布比赛结果，我心里像~。",
        ],
        [
          "八仙过海",
          "各显神通",
          "八位神仙各有自己的看家本领。",
          "传说八仙各用自己的法宝渡海，比喻大家各自拿出本领。",
          "9b1208752a",
          "美食节上，大家纷纷亮出自己的拿手菜。",
          "才艺展示会上，同学们真是~。",
        ],
        [
          "热锅上的蚂蚁",
          "团团转",
          "脚底下烫得站不住，会怎么跑？",
          "蚂蚁在热锅上急得到处跑。形容人着急得不知怎么办。",
          "ca1ca56aee",
          "客人都到了，厨师还找不到菜单，急得直转圈。",
          "马上要上场了，却找不到舞鞋，我就像~。",
        ],
        [
          "蚂蚁搬家",
          "大家动手",
          "一只蚂蚁可搬不完整个家。",
          "蚂蚁搬家时齐心协力。比喻大家一起出力。",
          "312346e9d4",
          "厨房大扫除，全班一起出力。",
          "收拾图书角，咱们来个~！",
        ],
        [
          "竹筒倒豆子",
          "干干脆脆",
          "竹筒一倾斜，豆子就全滚出来了。",
          "豆子顺着直筒一下倒出，形容说话或做事爽快，不拖拉。",
          "4693994005",
          "小兔答应来帮厨，一声“好”就把事定下了。",
          "老师一问，他就把经过说了出来，真是~。",
        ],
        [
          "七窍通了六窍",
          "一窍不通",
          "七个孔通了六个，还有几个没通？",
          "七减六剩一，恰好有一窍不通。借这个巧合说对一件事完全不懂。",
          "aaa2211573",
          "我头一次进厨房，对做菜的门道完全不懂。",
          "刚开始学编程时，我对这些符号是~。",
        ],
        [
          "四月的冰河",
          "开动（冻）了",
          "天气暖了，河面的冰开始融化。",
          "冰河解冻，也叫开冻。“冻”和“动”同音，借指开始行动。",
          "cd5013b492",
          "热腾腾的饭菜上桌，大家说好要开始吃啦！",
          "午饭端上桌，弟弟笑着喊了声“~！”",
        ],
        [
          "孙悟空拔毫毛",
          "变化多端",
          "故事里一把毫毛能变成各种东西。",
          "毫毛能变成许多模样。比喻变化很多，让人难以预料。",
          "69d583c7b7",
          "师傅把面团捏成各式各样的小动物。",
          "天边的云朵忽而像马，忽而像鱼，真是~。",
        ],
        [
          "黄鼠狼给鸡拜年",
          "没安好心",
          "黄鼠狼平时惦记着什么？",
          "黄鼠狼想捉鸡，却装得很客气。比喻表面热情，背后另有坏主意。",
          "749dd511db",
          "狐狸给小鸡送点心，原来另有坏主意。",
          "故事里的狐狸请小鸡吃饭，原来是~。",
        ],
        [
          "茶壶里煮饺子",
          "有嘴倒不出",
          "饺子很大，壶嘴却很小。",
          "壶嘴太细，饺子倒不出来。比喻心里明白，却说不出来。",
          "0deaad4d52",
          "明明记得配方，可我一紧张就说不出来。",
          "答案明明在心里，我一紧张却成了~。",
        ],
        [
          "打破砂锅",
          "问到底",
          "砂锅裂开，裂纹能一直延伸到哪里？",
          "砂锅裂开，纹路直到底。“纹”和“问”读音相近，比喻追着问题问个明白。",
          "ac4666d520",
          "小虎非要弄清面团发起来的原因，追问不停。",
          "妹妹总想知道星星为什么会发光，非得~。",
        ],
        [
          "孔夫子搬家",
          "净是输（书）",
          "读书人搬家，箱子里装的是什么？",
          "孔夫子书多，搬的净是书。“书”和“输”同音，用来打趣总是输。",
          "08fb21c64b",
          "我连比了三场包饺子比赛，一场都没赢。",
          "我和爸爸下了五盘棋，一盘没赢，真是~。",
        ],
        [
          "肉包子打狗",
          "有去无回",
          "狗叼走了香喷喷的包子，还会送回来吗？",
          "狗得到肉包子，很可能就吃掉了。比喻东西送出去再也收不回来。",
          "71c1d26419",
          "我借出了好几把勺子，一把都没还回来。",
          "玩具车一滑进排水沟，就成了~。",
        ],
        [
          "三个臭皮匠",
          "顶个诸葛亮",
          "三个人一起想办法，能比得上哪位智者？",
          "诸葛亮以善于谋划闻名。比喻普通人集思广益，也能想出好办法。",
          "970ce3e72a",
          "三个小厨师一起想出了妙招，赶上了大厨。",
          "大家一商量就解开了难题，真是~。",
        ],
        [
          "三个指头捏田螺",
          "十拿九稳",
          "用三根手指捏住小小的田螺，牢不牢？",
          "手指从几面捏住田螺，很难让它滑走。比喻做事很有把握。",
          "f4298fbab1",
          "这道菜练过百遍了，我对夺冠很有把握。",
          "他训练时每次都能达标，这回通过测试是~。",
        ],
        [
          "外甥打灯笼",
          "照旧（舅）",
          "外甥提着灯笼去照妈妈的兄弟。",
          "灯笼照着舅舅，是“照舅”。“舅”和“旧”同音，意思是跟从前一样。",
          "6fb2405e02",
          "换了新餐厅，招牌面的做法还是和以前一样。",
          "换了座位，他还是每天第一个到，真是~。",
        ],
        [
          "兔子的尾巴",
          "长不了",
          "想想小兔子身后那个小毛球。",
          "兔子的尾巴本来就短。“长不了”也指某种情况持续不了多久。",
          "9e1f8613dc",
          "只靠新鲜感吸引客人，这样的热闹撑不了多久。",
          "光凭运气拿的第一名，恐怕是~。",
        ],
        [
          "鸭子走路",
          "大摇大摆",
          "想一想鸭子左右摇晃的步子。",
          "鸭子走路时身体左右摇摆。形容走路时很神气、毫不在意的样子。",
          "f97f67ec7e",
          "小鸭当上主厨，昂着头神气地走进餐厅。",
          "小公鸡昂着头走进院子，那模样真是~。",
        ],
        [
          "大海捞针",
          "没处寻",
          "一根细针掉进大海，有多难找？",
          "海那么大，针那么小，几乎无处可找。比喻寻找非常困难。",
          "76615c1acb",
          "在整仓大米里找指定的一粒，简直没法找。",
          "在满山落叶里找回昨天那一片，简直是~。",
        ],
        [
          "一条扁担挑两头",
          "双重负担",
          "扁担的两端都挂着东西。",
          "两头的重量落在同一个肩上，比喻一个人同时承担两份责任。",
          "1feced7a2d",
          "今天我既要掌勺又要收银，一个人担两份活。",
          "她既要编剧又要导演，真是~。",
        ],
        [
          "包公断案",
          "铁面无私",
          "包公判案会偏袒自己的亲友吗？",
          "包公是民间故事中公正的形象。形容办事公正，不讲私情。",
          "18212a46f6",
          "比赛时，评委连自家孩子犯规也照扣分。",
          "给好友的犯规照样扣分，这位小裁判真是~。",
        ],
        [
          "咸菜烧豆腐",
          "有言（盐）在先",
          "做咸菜时，早早就放进了调味品。",
          "咸菜里已经有盐。“盐”和“言”同音，意思是事先已把话说明白。",
          "e6925d91e3",
          "说好了轮流洗碗，我们事先就讲清了规矩。",
          "咱们可是~，借了书就要按时还。",
        ],
        [
          "六月里穿皮袄",
          "乱套",
          "大热天还往身上套厚衣服。",
          "把衣服乱往身上套，借指事情失去条理，变得混乱。这是同一个词的两种用法。",
          "680ae18408",
          "订单被风吹散，出菜的顺序全乱了。",
          "号码牌都被风吹走了，这下可真是~了。",
        ],
        [
          "猪八戒吃人参果",
          "全不知滋味",
          "一口吞下去，来得及细细品尝吗？",
          "八戒吃得太快，没尝出味道。比喻做事太匆忙，没体会到其中的妙处。",
          "a6bc3b5b16",
          "哥哥一口吞下春卷，连什么馅儿都没尝出来。",
          "我一口气把书翻完了，却什么也没记住，真像~。",
        ],
        [
          "井底的青蛙",
          "见识短浅",
          "从井口往上看，能看到多大的天？",
          "一直待在井底，只能看见一小片天。比喻知道的事情很有限。",
          "55b580f2b5",
          "我以前只见过一种春卷，见识实在太少了。",
          "参观了科技馆，我才知道自己从前是~。",
        ],
        [
          "百米赛跑",
          "分秒必争",
          "一眨眼就可能分出胜负。",
          "短跑中每一秒都很关键。形容抓紧每一点时间。",
          "be288f24dd",
          "比赛只剩最后一分钟，大家抓紧每一秒。",
          "交稿前的十分钟就像~。",
        ],
        [
          "刘备请诸葛亮",
          "三顾茅庐",
          "刘备去草庐拜访了好几次。",
          "“顾”是拜访。刘备多次登门请诸葛亮出山，后来指诚心诚意地邀请。",
          "f03a6b47ad",
          "为了请老师傅来授课，小虎登门拜访了三次。",
          "为了请老师傅教竹编，我们登门三次，真像~。",
        ],
        [
          "腊月里的萝卜",
          "动（冻）了心",
          "萝卜在严寒中，连里面也冻住了。",
          "“冻”和“动”同音。“动了心”表示受到吸引，产生了想法。",
          "0f83366015",
          "看见红亮的糖葫芦，妹妹也想买一串了。",
          "听说合唱团要去演出，妹妹也是~。",
        ],
        [
          "老鼠钻风箱",
          "两头受气",
          "风箱一推一拉，两边都有风。",
          "风箱里的老鼠躲不开两头吹来的气。比喻在两边都受埋怨。",
          "5e53e0e981",
          "我帮两家小摊调解争执，结果双方都埋怨我。",
          "我去给两个吵架的朋友劝架，结果两人都怪我，真是~。",
        ],
        [
          "小和尚念经",
          "有口无心",
          "嘴里念着，心思却跑远了。",
          "嘴上念着经文，心里却没有想。也比喻话虽说了，心里并不是那样想的。",
          "815dfab009",
          "我随口说了句玩笑话，心里并没那样想。",
          "他刚才说话没多想，真是~，请别介意。",
        ],
        [
          "滚雪球",
          "越滚越大",
          "雪团滚过雪地，会粘上新的雪。",
          "雪球滚动时不断粘上雪，比喻事物在发展中越来越大。",
          "db8fab4a09",
          "来买糖葫芦的人不断增加，队伍越来越大。",
          "起初只有三个人参加，后来队伍像~。",
        ],
        [
          "孙悟空翻跟头",
          "十万八千里",
          "传说一个筋斗能翻出多远？",
          "故事里孙悟空一个筋斗能翻很远。常借来形容距离远或差距大。",
          "397854458e",
          "我的手艺和师傅相比，还差得太远了。",
          "我的棋艺跟爷爷比，还差着~呢！",
        ],
        [
          "诸葛亮用空城计",
          "化险为夷",
          "想想故事里那座空城最后有没有脱险。",
          "故事里诸葛亮让对方起疑退去。“夷”指平安，意思是从危险转为平安。",
          "17789850b2",
          "糖果塔眼看要倒，师傅扶稳底座，危机解除了。",
          "小船眼看要撞上礁石，船长及时转向，真是~。",
        ],
        [
          "隔着窗户吹喇叭",
          "名（鸣）声在外",
          "屋里吹喇叭，声音传到了哪里？",
          "喇叭鸣响的声音传到了外面。“鸣”和“名”同音，比喻名气传得很远。",
          "6ec8dd590e",
          "店里的粽子太有名了，外地客人也来排队。",
          "爷爷做的豆沙包连邻村的人都来买，真是~。",
        ],
        [
          "猴子捞月亮",
          "白忙一场",
          "水中那个亮亮的圆盘是真的吗？",
          "水里的月亮只是倒影，再怎么捞也捞不到。比喻花了力气却没收获。",
          "6b058c09d0",
          "包了半天才发现粽叶漏了，米全掉了出去。",
          "我们找了半天，才发现拿错了地图，真是~。",
        ],
        [
          "泥菩萨过河",
          "自身难保",
          "没烧过的泥塑碰上水会怎样？",
          "泥塑遇水容易散，连自己都保不住，更不用说帮助别人了。",
          "ed9d6abb3f",
          "我的小摊都快开不下去了，哪还有余力帮别家？",
          "小纸船快散架了，早已是~，怎么救得了小蚂蚁呢？",
        ],
        [
          "门缝里看人",
          "把人看扁了",
          "细窄的门缝只让你看见一小条。",
          "从窄缝里看不全一个人。“看扁”在这里指小看别人。",
          "ec6fcf36d7",
          "别因为我个子小，就小看我包粽子的本事。",
          "别以为个子小就跳不高，你可别~。",
        ],
        [
          "唐僧取经",
          "千辛万苦",
          "从长安到西天，路上遇到多少困难？",
          "唐僧师徒一路上历经磨难。形容经历了很多艰难困苦。",
          "856d9bd192",
          "一路翻山越岭，大家吃尽苦头才到了村子。",
          "为了找到走失的小狗，我们走遍了大街小巷，真是~。",
        ],
        [
          "姜太公钓鱼",
          "愿者上钩",
          "传说他的鱼钩是直的。",
          "传说姜太公用直钩钓鱼，鱼儿得自己愿意才行。借指自愿参加或主动上当。",
          "37c56a7bb3",
          "谁想学包粽子就主动报名，绝不勉强。",
          "社团招新不勉强，咱们就来个~。",
        ],
        [
          "飞机上挂暖壶",
          "高水平（瓶）",
          "暖壶也叫暖水瓶，飞机飞得很高。",
          "水瓶挂得高。“瓶”和“平”同音，借来称赞本领高。",
          "01491643e3",
          "奶奶做的芝麻球个个空心酥脆，手艺真高！",
          "你居然能蒙着眼睛复原魔方，真是~！",
        ],
        [
          "老虎的屁股",
          "摸不得",
          "老虎可不会老老实实站着让人摸。",
          "拿老虎的屁股打比方，形容人脾气大，听不得批评。",
          "6b76fbc394",
          "故事里的老虎大厨脾气大，半点批评也听不得。",
          "故事里的大王听到一句批评就发火，真是~。",
        ],
        [
          "骑驴看唱本",
          "走着瞧",
          "驴在走，骑驴的人在看书。",
          "边走边看就是“走着瞧”。常表示事情会怎样，等着看结果吧。",
          "f08c8b8e0a",
          "谁的点心最受欢迎？等客人吃过就知道了。",
          "两支球队谁能赢？咱们~！",
        ],
        [
          "丈二和尚",
          "摸不着头脑",
          "和尚个子太高，伸手也够不到他的头。",
          "“丈二”指一丈二尺。够不着头，借指弄不清是怎么回事。",
          "3c11c2661b",
          "只听到没头没尾的半句，我完全弄不明白。",
          "他只说了没头没尾的半句话，弄得我像个~。",
        ],
        [
          "三天打鱼，两天晒网",
          "不能持久",
          "刚做了几天，就歇上好几天。",
          "打鱼三天就停下两天晒网，形容做事断断续续，不能坚持。",
          "29508c3adb",
          "小熊学做菜练几天歇几天，总是坚持不下去。",
          "练琴最怕~。",
        ],
        [
          "周瑜打黄盖",
          "一个愿打，一个愿挨",
          "故事里两个人事先商量好了一出苦肉计。",
          "这是故事中双方约好的计策。借指双方都自愿，常带玩笑意味。",
          "2c2bc899dc",
          "哥哥爱做点心，弟弟爱试吃，双方都乐意。",
          "哥哥爱出难题，妹妹偏爱猜，两人一个出一个猜，真是~。",
        ],
        [
          "荷花池里着火",
          "偶然（藕燃）",
          "荷花的地下茎叫什么？烧起来又叫什么？",
          "莲藕燃烧，合起来是“藕燃”，和“偶然”同音。指事先没有料到，碰巧发生。",
          "7f5d842661",
          "我们没约好，却在外地同一家点心铺碰上了。",
          "没想到会在外地碰上老同学，真是~。",
        ],
        [
          "秋后的蚂蚱",
          "蹦跶不了几天",
          "天越来越冷，蚂蚱还活跃得起来吗？",
          "秋天过后天气转冷，蚂蚱活跃不了多久。比喻某种势头维持不了多久。",
          "ac7dd265d3",
          "天气一冷，那股暑气也快到头了。",
          "冷空气一来，这阵暑气就是~了。",
        ],
        [
          "一口吃个胖子",
          "办不到",
          "长身体需要时间，哪能只吃一口？",
          "人不可能只吃一口就变胖。比喻想一下子做成大事并不现实。",
          "542e11cc39",
          "想在一天之内精通所有面点，哪有这种本事！",
          "想一天学会所有泳姿，那是~。",
        ],
        [
          "八月十五的月亮",
          "正大光明",
          "中秋夜的月亮又圆又亮。",
          "月亮大而明亮，借“正大光明”形容做事坦荡，没有私心。",
          "8f6e9f8d3e",
          "小虎凭自己的手艺获胜，整个过程坦坦荡荡。",
          "他凭自己的实力获胜，真是~。",
        ],
        [
          "猪八戒照镜子",
          "里外不是人",
          "镜子里和镜子外都是谁？",
          "故事中八戒是猪头模样，镜里镜外都一样。借指夹在两方之间，两边都不讨好。",
          "a6509f0897",
          "我替两队分点心，两边都嫌少，弄得两头不讨好。",
          "我替两队分场地，两边都不满意，弄得我~。",
        ],
        [
          "鲁班门前耍大斧",
          "班门弄斧",
          "鲁班是传说中很有本领的木匠。",
          "在高手面前卖弄本领，容易显得不自量力。也可用来表示自己的谦虚。",
          "030cadf98a",
          "在面点大师面前炫耀捏花，我这是在行家前卖弄。",
          "在书法家面前展示我的习字作业，真有点~。",
        ],
        [
          "高山上敲鼓",
          "四面闻名（鸣）",
          "鼓声从山顶传到了四面八方。",
          "鼓在高处鸣响，四面都听得到。“鸣”和“名”同音，形容名气很大。",
          "c9a22bfaa2",
          "山顶茶馆的招牌糕点，四面八方的人都听说过。",
          "家乡的蜜桃又香又甜，早已是~。",
        ],
        [
          "老鼠过街",
          "人人喊打",
          "旧时老鼠偷吃粮食，大家会欢迎它吗？",
          "老鼠常偷吃粮食，跑到大街上人人都想赶走它。比喻坏事受到大家痛恨。",
          "72b2cb4e48",
          "比赛中偷偷调换别人作品的行为，大家都痛恨。",
          "破坏环境的行为，真是~。",
        ],
        [
          "一根线穿两根针",
          "对不上眼",
          "两根针的小孔要怎样才能对齐？",
          "两个针眼很难正好对齐。借“对不上眼”表示彼此不合意。",
          "ec9f8842bd",
          "故事里的锅和勺子一见面就互相看不顺眼。",
          "故事里那两个小伙伴刚认识时总是~，后来却成了好朋友。",
        ],
        [
          "孙悟空大闹天宫",
          "慌了神",
          "天宫里住的都是神仙。",
          "一闹天宫，神仙们慌了。“慌了神”也指人紧张起来，不知道怎么办。",
          "3621c84a19",
          "眼看就要上菜，厨师忽然找不到盘子，慌了。",
          "一上台就忘了开场白，这下我可真是~了。",
        ],
        [
          "梁山泊的军师",
          "无（吴）用",
          "这位军师姓吴，名用。",
          "故事里的军师叫吴用，名字和“无用”同音。这里借指某个办法不起作用。",
          "a3ba8d737f",
          "用漏勺盛汤，试了几次都不管用。",
          "想靠捂住耳朵解决问题，这办法是~。",
        ],
        [
          "老虎拉车",
          "谁敢（赶）",
          "老虎在前面，谁愿意去赶车？",
          "赶车的“赶”和勇敢的“敢”同音。用反问表示没有人敢。",
          "8de28ecd08",
          "谁敢给一头发怒的老虎送餐？大家都摇头。",
          "要大家去摸故事里那只大怪兽的鼻子，那可是~？",
        ],
      ],
    ],
    a = (e) => document.querySelector(e),
    D = (e) => e,
    c = (e, t = "") => `<svg class="ico ${t}" aria-hidden="true"><use href="#${e}"/></svg>`,
    y = (e) =>
      e == 9
        ? c("hat", "trophy")
        : `<img width="120" height="120" src="${D("assets/dish" + e + ".webp")}" draggable="false" alt="">`,
    R = ["接下句", "猜上句", "看情境"],
    $ = ["请接下半句", "请猜上半句", "哪句最贴切？"],
    M = "tbl-kitchen.v1";
  let s = {
      mode: 0,
      level: 0,
      runs: {},
      best: {},
      errors: [],
      sound: true,
      review: null,
    },
    T = true;
  try {
    let e = JSON.parse(localStorage.getItem(M));
    e != null && e.runs && e != null && e.best && Array.isArray(e == null ? undefined : e.errors) && (s = e);
  } catch {}
  function z() {
    try {
      localStorage.setItem(M, JSON.stringify(s));
    } catch {
      T && ((T = false), V("当前浏览器只能临时保存进度"));
    }
  }
  let C,
    v = null,
    u = null,
    h = null,
    k = "";
  function V(e) {
    clearTimeout(C);
    a("#toast").textContent = e;
    a("#toast").classList.add("show");
    C = setTimeout(() => a("#toast").classList.remove("show"), 2100);
  }
  function g(e) {
    s.sound && (u && u.pause(), (u = new Audio(D("audio/" + e + ".mp3"))), u.play().catch(() => {}));
  }
  function m() {
    v && (v.pause(), (v = null));
    h && ((h.innerHTML = c("on") + "听朗读"), h.setAttribute("aria-pressed", "false"), (h = null));
  }
  function _(e, t) {
    const n = t === h;
    if ((m(), n)) return;
    u && u.pause();
    const i = new Audio(D("audio/" + l[e][4] + ".mp3"));
    v = i;
    h = t;
    h.innerHTML = c("on") + "暂停";
    h.setAttribute("aria-pressed", "true");
    i.onended = () => {
      v === i && m();
    };
    i.play().catch(() => {
      v === i && (m(), V("没有找到录音，请检查音频文件"));
    });
  }
  function S() {
    const e = a("[data-do=sound]");
    e.innerHTML = c(s.sound ? "on" : "off");
    e.title = e.ariaLabel = s.sound ? "关闭音效" : "打开音效";
    e.setAttribute("aria-pressed", s.sound);
  }
  function Y(e) {
    let t = e.slice();
    for (let n = t.length - 1; n > 0; n--) {
      let i = Math.floor(Math.random() * (n + 1));
      [t[n], t[i]] = [t[i], t[n]];
    }
    return t;
  }
  function Z(e) {
    return Array.from(
      {
        length: 6,
      },
      (t, n) => e * 6 + n,
    );
  }
  function b(e = s.level, t = s.mode) {
    return e * 3 + t;
  }
  function x(e) {
    return {
      ids: e,
      at: 0,
      picks: [],
      options: null,
      hint: false,
    };
  }
  function P() {
    return s.review || (s.runs[b()] ??= x(Z(s.level)));
  }
  function j(e) {
    return e.ids[e.at];
  }
  function w(e) {
    return e.replace(/（[^）]*）/g, "");
  }
  function Q(e) {
    return "<span>" + l[e][0] + "</span><wbr>——<wbr><span>" + l[e][1] + "</span>";
  }
  function q(e) {
    return e.picks.reduce((t, n, i) => t + (n === e.ids[i]), 0);
  }
  function ee(e) {
    let t = 0;
    for (let n = e.picks.length - 1; n >= 0 && e.picks[n] === e.ids[n]; n--) t++;
    return t;
  }
  function J(e) {
    return [2, 4, 6].map((t) => c("star", t <= e ? "gold" : "")).join("");
  }
  function te() {
    let e = s.errors.length;
    a("#number").hidden = !e;
    a("#number").textContent = e;
  }
  function X() {
    return R[s.mode];
  }
  function E(e = false) {
    m();
    te();
    S();
    let { level: t, mode: n, review: i } = s,
      r = P(),
      o = j(r),
      d = o === undefined,
      p = r.picks.length > r.at;
    a("#stage").innerHTML = i
      ? c("again") + "返回闯关"
      : c("bell") + `<span>第 ${t + 1} 关<em> · ${I[t]}</em></span>` + c("down");
    a("#stage").dataset.do = i ? "back" : "levels";
    document
      .querySelectorAll("[data-mode]")
      .forEach((f) => f.setAttribute("aria-pressed", +f.dataset.mode === n));
    const G = d ? (i ? "错题回顾" : "第 " + (t + 1) + " 关 · " + I[t]) : $[n];
    let H = d ? (q(r) === r.ids.length ? "全部答对啦！" : "挑战完成！") : [l[o][0], w(l[o][1]), l[o][5]][n],
      B = n === 2 && !d;
    if (
      ((a("#bubble").className =
        "bubble " + (B ? "scene" : H.length > 7 ? "wide" : H.length > 6 ? "medium" : "")),
      (a("#bubble").innerHTML = `<span>${G}</span><h2 tabindex="-1">${H}</h2>`),
      d)
    )
      a("#desk").innerHTML = oe(r);
    else {
      if (!r.options) {
        let f =
          o === 0 && n === 0 && !i && !(b() in s.best)
            ? [1, 3]
            : Y(Z(Math.floor(o / 6)).filter((K) => K !== o)).slice(0, 2);
        r.options = o === 0 && n === 0 && !i && !(b() in s.best) ? [o, ...f] : Y([o, ...f]);
      }
      a("#desk").innerHTML = ne(r, p) + (p ? ie(r) : se(r));
    }
    if ((z(), e)) {
      let f = a(p && !d ? "#decision" : "#bubble h2");
      f == null ||
        f.focus({
          preventScroll: true,
        });
      (window.scrollY > document.querySelector(".toolbar").offsetTop ||
        a("#board").getBoundingClientRect().top < 0) &&
        window.scrollTo(0, 0);
    }
  }
  function ne(e, t) {
    const n = e.ids.length,
      i =
        n > 12
          ? `<div class="longbar"><i style="width:${(e.picks.length / n) * 100}%"></i></div>`
          : e.ids
              .map(
                (r, o) =>
                  `<i class="${o < e.picks.length ? (r === e.picks[o] ? "hit" : "miss") : o === e.at ? "now" : ""}"></i>`,
              )
              .join("");
    return `<div class="progress"><b>${s.review ? "错题" : "第"} <strong>${e.at + 1}</strong> / ${n}${s.review ? "" : " 题"}</b><div class="meter" aria-hidden="true">${i}</div><span>${c("fire")}连对 ${ee(e)}</span></div>`;
  }
  function se(e) {
    const t = j(e),
      n = s.mode;
    return `<div class="options ${n === 2 ? "complex" : ""}">${e.options
      .map((i, r) => {
        const [o, d] = l[i],
          p = n === 1 ? o : w(d),
          G = (Math.floor(t / 6) + e.at * 2 + r) % 9;
        return `<button class="plate" data-pick="${i}"><i>${"ABC"[r]}</i>${y(G)}<span class="${p.length > 7 ? "tiny" : p.length > 5 ? "smaller" : ""}">${n === 2 ? `<b>${o}</b><small>——${w(d)}</small>` : p}</span></button>`;
      })
      .join("")}</div>
 <div class="tools"><button data-do="hint" aria-expanded="${e.hint}">${c("tip")}${e.hint ? "收起提示" : "给点提示"}</button><button data-do="help">${c("help")}怎么玩</button></div>
 ${e.hint ? `<div class="hint" role="status">${l[t][2]}</div>` : ""}`;
  }
  function U(e) {
    let [t, n] = l[e];
    return (
      '<p class="example"><b>例句</b>' +
      l[e][6].replace("~", "<em>" + t + "——<span>" + w(n) + "</span></em>") +
      "</p>"
    );
  }
  function O(e) {
    return `<button class="listen" data-play="${e}" aria-pressed="false">${c("on")}听朗读</button>`;
  }
  function ie(e) {
    const t = j(e),
      n = e.picks[e.at],
      i = n === t,
      r = e.at + 1 === e.ids.length;
    let o = s.mode === 0 ? w(l[n][1]) : s.mode === 1 ? l[n][0] : l[n][0] + "——" + w(l[n][1]);
    return `<section class="response ${i ? "right" : "oops"}"><h3 id="decision" tabindex="-1">${c(i ? "yes" : "again")}${i ? "答对啦！" : "再记一记"}${i ? "" : `<small>你选了“${o}”</small>`}</h3>
 <div class="phrase">${Q(t)}</div><p>${l[t][3]}</p>
 ${U(t)}
 <div class="actions">${O(t)}<button class="primary" data-do="next">${r ? "看成绩" : "下一题"}${c("next")}</button></div></section>`;
  }
  function re(e) {
    var i;
    const t = P(),
      n = j(t);
    t.picks.length !== t.at ||
      !((i = t.options) != null && i.includes(e)) ||
      (t.picks.push(e),
      (t.hint = false),
      e === n
        ? (g("star"), (s.errors = s.errors.filter((r) => r !== n)))
        : (s.errors.includes(n) || s.errors.push(n), g("retry")),
      t.picks.length === t.ids.length && !s.review && (s.best[b()] = Math.max(q(t), s.best[b()] ?? 0)),
      E(true));
  }
  function oe(e) {
    const t = !!s.review,
      n = q(e),
      i = e.ids.length - n,
      r = s.level,
      o = r === 9,
      d = I.every((G, H) => (s.best[b(H)] ?? 0) >= 4);
    let p = t
      ? i
        ? "继续加油！"
        : "错题全答对了！"
      : n >= 4
        ? r === 9
          ? "获得主厨帽"
          : `成功做出${I[r]}！`
        : "再练一次，做出这道菜！";
    return `<section class="finish">${t ? c("hat", "trophy") : y(r)}<div>${t ? "" : `<div class="stars">${J(n)}</div>`}<h2>${p}</h2><p>本次答对 <strong>${n}</strong> / ${e.ids.length} 题${i ? " · 错题已收进错题本" : ""}</p>${!t && d ? `<p>你已经集齐了“${X()}”的全部奖励！</p>` : ""}</div></section>
 <div class="actions end">${t ? `<button data-do="back">返回闯关</button>${s.errors.length ? '<button data-do="review" class="primary">再练错题</button>' : '<button data-do="book" class="primary">查看图鉴</button>'}` : `<button data-do="redo">${c("again")}再练一次</button><button class="primary" data-do="${o ? "levels" : "forward"}">${o ? "查看菜单" : "下一关"}${c("next")}</button>`}</div>`;
  }
  function ae() {
    return `<p class="intro">${X()} · 每关答对 4 题可获得奖励，答对 6 题拿满星。</p><div class="grid">${I.map(
      (e, t) => {
        const n = b(t),
          i = s.best[n],
          r = s.runs[n];
        return `<button data-stage="${t}" class="dish ${t === s.level ? "selected" : ""}"><small>第 ${t + 1} 关</small>${y(t)}<b>${e}</b>${i === undefined ? `<span>${r != null && r.picks.length ? "已答 " + r.picks.length + "/6" : "未挑战"}</span>` : `<div class="stars" aria-label="最佳成绩 ${i} 题">${J(i)}</div>`}</button>`;
      },
    ).join("")}</div>`;
  }
  let A = [];
  function F(e = "") {
    const t = A.filter((n) => [...l[n].slice(0, 2), w(l[n][1]), l[n][3]].join("").includes(e.trim()));
    a(".entries").innerHTML = t.length
      ? t
          .map(
            (n) =>
              `<details><summary><span>${Q(n)}</span>${c("down")}</summary><p>${l[n][3]}</p>${U(n)}${O(n)}</details>`,
          )
          .join("")
      : '<p class="intro">没找到这条歇后语，试试别的字吧。</p>';
  }
  let N = null;
  function le(e) {
    m();
    k || (N = document.activeElement);
    k = e;
    const t = e === "wrong",
      n = s.errors.length;
    a("#heading").textContent = {
      levels: "闯关菜单",
      book: "歇后语图鉴 · 60 条",
      wrong: "错题本 · " + n + " 条",
      help: "怎么玩",
    }[e];
    const i = a(".mbody");
    e === "levels" && (i.innerHTML = ae());
    e === "help" &&
      (i.innerHTML = `<div class="rules"><h3>选一道菜，接一句歇后语</h3><p><b>接下句</b>　看小虎给出的上句，选出下句。</p><p><b>猜上句</b>　根据下句，倒过来找上句。</p><p><b>看情境</b>　读小故事，选最贴切的歇后语。</p>
 <h3>怎样当上大厨？</h3><p>每关 6 题，答对 2、4、6 题分别得 1、2、3 颗星。得到两颗星就能做出这道菜，第 10 关奖励主厨帽。点关卡名可以换关。</p><p>不会时可以看提示。答错的题会自动加入错题本，再次答对后就会移除。</p><p>三种玩法分别记录进度。音效开关只控制游戏音效，朗读需手动点播。</p><p>进度保存在这台设备的当前浏览器里。</p></div>`);
    (e === "book" || t) &&
      ((A = t ? s.errors.slice().reverse() : l.map((r, o) => o)),
      (i.innerHTML =
        t && !n
          ? `<div class="empty">${c("hat", "trophy")}<h3>错题本是空的</h3><p>答错的题会在这里等你来复习。</p><button class="primary" data-do="close">继续闯关</button></div>`
          : `<div class="filter">${t ? `<button data-do="review" class="primary">${c("again")}重练错题（${X()}）</button>` : '<input type="search" placeholder="搜索上句、下句或意思" aria-label="搜索歇后语">'} </div><div class="entries"></div>`),
      A.length && F());
    a("#cover").hidden = false;
    a(".wrap").setAttribute("inert", "");
    document.body.classList.add("locked");
    i.scrollTop = 0;
    a(".mtop button").focus({
      preventScroll: true,
    });
  }
  function W() {
    k &&
      (m(),
      (a("#cover").hidden = true),
      (a(".mbody").innerHTML = ""),
      a(".wrap").removeAttribute("inert"),
      document.body.classList.remove("locked"),
      (k = ""),
      N == null ||
        N.focus({
          preventScroll: true,
        }));
  }
  function ce(e) {
    let t = P();
    if (["book", "wrong", "levels", "help"].includes(e)) return le(e);
    if (e === "sound") {
      s.sound = !s.sound;
      u == null || u.pause();
      z();
      S();
      V("音效已" + (s.sound ? "打开" : "关闭"));
      s.sound && g("tap");
      return;
    }
    if (e === "close") return W();
    if (e === "hint") {
      t.hint = !t.hint;
      E();
      a("[data-do=hint]").focus({
        preventScroll: true,
      });
      t.hint &&
        a(".hint").scrollIntoView({
          block: "nearest",
        });
      return;
    }
    e === "next" &&
      t.at < t.picks.length &&
      ((t.options = null), t.at++, t.at === t.ids.length && g(q(t) === t.ids.length ? "crown" : "shore"));
    e === "forward" && ((s.level = Math.min(9, s.level + 1)), g("sail"));
    e === "redo" && (s.runs[b()] = x(Y(Z(s.level))));
    e === "review" && s.errors.length && ((s.review = x(Y(s.errors))), W());
    e === "back" && (s.review = null);
    E(true);
  }
  document.addEventListener("click", (e) => {
    if (e.target === a("#cover")) return W();
    const t = e.target.closest("button");
    if (!t) return;
    const { do: n, pick: i, play: r, mode: o, stage: d } = t.dataset;
    if (i != null) return re(+i);
    if (r != null) return _(+r, t);
    if ((["sound", "next", "forward", "close"].includes(n) || g("tap"), o != null)) {
      if (+o === s.mode) return;
      s.review && s.errors.length ? (s.review = x(Y(s.errors))) : (s.review = null);
      s.mode = +o;
      E(true);
      return;
    }
    if (d != null) {
      s.level = +d;
      s.review = null;
      W();
      E(true);
      return;
    }
    n && ce(n);
  });
  document.addEventListener("keydown", (e) => {
    if (k && e.key === "Escape") {
      W();
      return;
    }
    if (k && e.key === "Tab") {
      const t = [...a("#cover").querySelectorAll("button,input,summary")].filter(
        (n) => n.getClientRects().length,
      );
      document.activeElement === t[e.shiftKey ? 0 : t.length - 1] &&
        (e.preventDefault(), t[e.shiftKey ? t.length - 1 : 0].focus());
    }
  });
  document.addEventListener("input", (e) => {
    e.target.matches("input[type=search]") && (m(), F(e.target.value), (a(".mbody").scrollTop = 0));
  });
  document.addEventListener(
    "toggle",
    (e) => {
      e.target.matches("details") && !e.target.open && e.target.contains(h) && m();
    },
    true,
  );
  window.addEventListener("pagehide", () => {
    m();
    u == null || u.pause();
  });
  E();
})();
