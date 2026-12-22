(() => {
  const q = [
      [
        "老虎的屁股",
        "摸不得",
        "老虎可不会老老实实站着让人摸。",
        "拿老虎的屁股打比方，形容人脾气大，听不得批评。",
        "故事里的大王听到一句批评就发火，真是~。",
      ],
      [
        "兔子的尾巴",
        "长不了",
        "想想小兔子身后那个小毛球。",
        "兔子的尾巴本来就短。“长不了”也指某种情况持续不了多久。",
        "靠运气猜对几题，这样的好成绩怕是~。",
      ],
      [
        "热锅上的蚂蚁",
        "团团转",
        "脚底下烫得站不住，会怎么跑？",
        "蚂蚁在热锅上急得到处跑。形容人着急得不知怎么办。",
        "马上要上场了，却找不到舞鞋，我就像~。",
      ],
      [
        "老鼠过街",
        "人人喊打",
        "旧时老鼠偷吃粮食，大家会欢迎它吗？",
        "老鼠常偷吃粮食，跑到大街上人人都想赶走它。比喻坏事受到大家痛恨。",
        "破坏环境的行为，真是~。",
      ],
      [
        "老鼠钻风箱",
        "两头受气",
        "风箱一推一拉，两边都有风。",
        "风箱里的老鼠躲不开两头吹来的气。比喻在两边都受埋怨。",
        "我去给两个吵架的朋友劝架，结果两人都怪我，真是~。",
      ],
      [
        "黄鼠狼给鸡拜年",
        "没安好心",
        "黄鼠狼平时惦记着什么？",
        "黄鼠狼想捉鸡，却装得很客气。比喻表面热情，背后另有坏主意。",
        "故事里的狐狸请小鸡吃饭，原来是~。",
      ],
      [
        "秋后的蚂蚱",
        "蹦跶不了几天",
        "天越来越冷，蚂蚱还活跃得起来吗？",
        "秋天过后天气转冷，蚂蚱活跃不了多久。比喻某种势头维持不了多久。",
        "冷空气一来，这阵暑气就是~了。",
      ],
      [
        "蚂蚁搬家",
        "大家动手",
        "一只蚂蚁可搬不完整个家。",
        "蚂蚁搬家时齐心协力。比喻大家一起出力。",
        "收拾图书角，咱们来个~！",
      ],
      [
        "鸭子走路",
        "大摇大摆",
        "想一想鸭子左右摇晃的步子。",
        "鸭子走路时身体左右摇摆。形容走路时很神气、毫不在意的样子。",
        "小公鸡昂着头走进院子，那模样真是~。",
      ],
      [
        "肉包子打狗",
        "有去无回",
        "狗叼走了香喷喷的包子，还会送回来吗？",
        "狗得到肉包子，很可能就吃掉了。比喻东西送出去再也收不回来。",
        "玩具车一滑进排水沟，就成了~。",
      ],
      [
        "猴子捞月亮",
        "白忙一场",
        "水中那个亮亮的圆盘是真的吗？",
        "水里的月亮只是倒影，再怎么捞也捞不到。比喻花了力气却没收获。",
        "我们挖了半天，才发现藏宝图拿反了，真是~。",
      ],
      [
        "井底的青蛙",
        "见识短浅",
        "从井口往上看，能看到多大的天？",
        "一直待在井底，只能看见一小片天。比喻知道的事情很有限。",
        "参观科技馆后，我才发现自己以前像~。",
      ],
      [
        "竹篮打水",
        "一场空",
        "篮子底下有许多小缝。",
        "水从竹篮的缝里全漏光了。比喻费了力气却什么也没得到。",
        "辛苦录了一场表演，才发现没按录像键，真是~。",
      ],
      [
        "小和尚念经",
        "有口无心",
        "嘴里念着，心思却跑远了。",
        "嘴上念着经文，心里却没有想。也比喻话虽说了，心里并不是那样想的。",
        "他刚才说话没多想，真是~，请别介意。",
      ],
      [
        "打破砂锅",
        "问到底",
        "砂锅裂开，裂纹能一直延伸到哪里？",
        "砂锅裂开，纹路直到底。“纹”和“问”同音，比喻追着问题问个明白。",
        "妹妹总想知道星星为什么会发光，非得~。",
      ],
      [
        "泥菩萨过河",
        "自身难保",
        "没烧过的泥塑碰上水会怎样？",
        "泥塑遇水容易散，连自己都保不住，更不用说帮助别人了。",
        "小纸船自己都快散了，还想救大船，真是~。",
      ],
      [
        "芝麻开花",
        "节节高",
        "花朵沿着茎从下往上开放。",
        "芝麻一节一节往上开花，比喻成绩、生活等越来越好。",
        "坚持每天练习，她的跳绳成绩真是~。",
      ],
      [
        "大海捞针",
        "没处寻",
        "一根细针掉进大海，有多难找？",
        "海那么大，针那么小，几乎无处可找。比喻寻找非常困难。",
        "在满山落叶里找回昨天那一片，简直是~。",
      ],
      [
        "骑驴看唱本",
        "走着瞧",
        "驴在走，骑驴的人在看书。",
        "边走边看就是“走着瞧”。常表示事情会怎样，等着看结果吧。",
        "两支球队谁能赢？咱们~！",
      ],
      [
        "门缝里看人",
        "把人看扁了",
        "细窄的门缝只让你看见一小条。",
        "从窄缝里看不全一个人。“看扁”在这里指小看别人。",
        "别以为个子小就跳不高，你可别~。",
      ],
      [
        "滚雪球",
        "越滚越大",
        "雪团滚过雪地，会粘上新的雪。",
        "雪球滚动时不断粘上雪，比喻事物在发展中越来越大。",
        "起初只有三个人参加，后来队伍像~。",
      ],
      [
        "竹筒倒豆子",
        "干干脆脆",
        "竹筒一倾斜，豆子就全滚出来了。",
        "豆子顺着直筒一下倒出，形容说话或做事爽快，不拖拉。",
        "老师一问，他就把经过说了出来，真是~。",
      ],
      [
        "六月里穿皮袄",
        "乱套",
        "大热天还往身上套厚衣服。",
        "把衣服乱往身上套，借指事情失去条理，变得混乱。这是同一个词的两种用法。",
        "号码牌被风吹散，排好的队伍一下子~。",
      ],
      [
        "茶壶里煮饺子",
        "有嘴倒不出",
        "饺子很大，壶嘴却很小。",
        "壶嘴太细，饺子倒不出来。比喻心里明白，却说不出来。",
        "答案明明在心里，我一紧张却成了~。",
      ],
      [
        "十五个吊桶打水",
        "七上八下",
        "一共十五个桶，七个在上，几个在下？",
        "七个上，八个下，合起来是十五个。形容心里不安，忽上忽下。",
        "等着公布比赛结果，我心里像~。",
      ],
      [
        "八仙过海",
        "各显神通",
        "八位神仙各有自己的看家本领。",
        "传说八仙各用自己的法宝渡海，比喻大家各自拿出本领。",
        "才艺展示会上，同学们真是~。",
      ],
      [
        "三个臭皮匠",
        "顶个诸葛亮",
        "三个人一起想办法，能比得上哪位智者？",
        "诸葛亮以善于谋划闻名。比喻普通人集思广益，也能想出好办法。",
        "大家一商量就解开了难题，真是~。",
      ],
      [
        "三个指头捏田螺",
        "十拿九稳",
        "用三根手指捏住小小的田螺，牢不牢？",
        "手指从几面捏住田螺，很难让它滑走。比喻做事很有把握。",
        "他训练时每次都能达标，这回通过测试是~。",
      ],
      [
        "一口吃个胖子",
        "办不到",
        "长身体需要时间，哪能只吃一口？",
        "人不可能只吃一口就变胖。比喻想一下子做成大事并不现实。",
        "想一天学会所有泳姿，那是~。",
      ],
      [
        "丈二和尚",
        "摸不着头脑",
        "和尚个子太高，伸手也够不到他的头。",
        "“丈二”指一丈二尺。够不着头，借指弄不清是怎么回事。",
        "他没头没尾地说了一句，我听得是~。",
      ],
      [
        "七窍通了六窍",
        "一窍不通",
        "七个孔通了六个，还有几个没通？",
        "七减六剩一，恰好有一窍不通。借这个巧合说对一件事完全不懂。",
        "刚开始学编程时，我对这些符号是~。",
      ],
      [
        "一根线穿两根针",
        "对不上眼",
        "两根针的小孔要怎样才能对齐？",
        "两个针眼很难正好对齐。借“对不上眼”表示彼此不合意。",
        "故事里那两个小伙伴刚认识时总是~，后来却成了好朋友。",
      ],
      [
        "一条扁担挑两头",
        "双重负担",
        "扁担的两端都挂着东西。",
        "两头的重量落在同一个肩上，比喻一个人同时承担两份责任。",
        "她既要编剧又要导演，真是~。",
      ],
      [
        "百米赛跑",
        "分秒必争",
        "一眨眼就可能分出胜负。",
        "短跑中每一秒都很关键。形容抓紧每一点时间。",
        "离交稿只剩十分钟了，我们得像~。",
      ],
      [
        "三天打鱼，两天晒网",
        "不能持久",
        "刚做了几天，就歇上好几天。",
        "打鱼三天就停下两天晒网，形容做事断断续续，不能坚持。",
        "练琴最怕~。",
      ],
      [
        "八月十五的月亮",
        "正大光明",
        "中秋夜的月亮又圆又亮。",
        "月亮大而明亮，借“正大光明”形容做事坦荡，没有私心。",
        "他凭自己的实力获胜，真是~。",
      ],
      [
        "孙悟空翻跟头",
        "十万八千里",
        "传说一个筋斗能翻出多远？",
        "故事里孙悟空一个筋斗能翻很远。常借来形容距离远或差距大。",
        "我的棋艺跟爷爷比，还差着~呢！",
      ],
      [
        "猪八戒照镜子",
        "里外不是人",
        "镜子里和镜子外都是谁？",
        "故事中八戒是猪头模样，镜里镜外都一样。借指夹在两方之间，两边都不讨好。",
        "我替两队分场地，两边都不满意，弄得我~。",
      ],
      [
        "唐僧取经",
        "千辛万苦",
        "从长安到西天，路上遇到多少困难？",
        "唐僧师徒一路上历经磨难。形容经历了很多艰难困苦。",
        "为了找到走失的小狗，我们走遍了大街小巷，真是~。",
      ],
      [
        "孙悟空拔毫毛",
        "变化多端",
        "故事里一把毫毛能变成各种东西。",
        "毫毛能变成许多模样。比喻变化很多，让人难以预料。",
        "天边的云朵忽而像马，忽而像鱼，真是~。",
      ],
      [
        "猪八戒吃人参果",
        "全不知滋味",
        "一口吞下去，来得及细细品尝吗？",
        "八戒吃得太快，没尝出味道。比喻做事太匆忙，没体会到其中的妙处。",
        "好书一口气翻完却什么也没记住，成了~。",
      ],
      [
        "孙悟空大闹天宫",
        "慌了神",
        "天宫里住的都是神仙。",
        "一闹天宫，神仙们慌了。“慌了神”也指人紧张起来，不知道怎么办。",
        "轮到我上台却忘了开场白，我一下子~。",
      ],
      [
        "刘备请诸葛亮",
        "三顾茅庐",
        "刘备去草庐拜访了好几次。",
        "“顾”是拜访。刘备多次登门请诸葛亮出山，后来指诚心诚意地邀请。",
        "为了请老师傅教竹编，我们几次登门，真是~。",
      ],
      [
        "诸葛亮用空城计",
        "化险为夷",
        "想想故事里那座空城最后有没有脱险。",
        "故事里诸葛亮让对方起疑退去。“夷”指平安，意思是从危险转为平安。",
        "小船眼看要撞上礁石，船长及时转向，真是~。",
      ],
      [
        "周瑜打黄盖",
        "一个愿打，一个愿挨",
        "故事里两个人事先商量好了一出苦肉计。",
        "这是故事中双方约好的计策。借指双方都自愿，常带玩笑意味。",
        "哥哥爱出难题，妹妹偏爱猜，两人一个出一个猜，真是~。",
      ],
      [
        "包公断案",
        "铁面无私",
        "包公判案会偏袒自己的亲友吗？",
        "包公是民间故事中公正的形象。形容办事公正，不讲私情。",
        "给好友的犯规照样扣分，这位小裁判真是~。",
      ],
      [
        "姜太公钓鱼",
        "愿者上钩",
        "传说他的鱼钩是直的。",
        "传说姜太公用直钩钓鱼，鱼儿得自己愿意才行。借指自愿参加或主动上当。",
        "社团招新不勉强，咱们就来个~。",
      ],
      [
        "鲁班门前耍大斧",
        "班门弄斧",
        "鲁班是传说中很有本领的木匠。",
        "在高手面前卖弄本领，容易显得不自量力。也可用来表示自己的谦虚。",
        "在书法家面前展示我的习字作业，真有点~。",
      ],
      [
        "小葱拌豆腐",
        "一清（青）二白",
        "小葱的颜色与“清楚”的“清”读音相同。",
        "葱是青的，豆腐是白的。“青”和“清”同音，表示清楚明白，也能指人清白。",
        "每笔班费都记在本子上，查起来真是~。",
      ],
      [
        "孔夫子搬家",
        "净是输（书）",
        "读书人搬家，箱子里装的是什么？",
        "孔夫子书多，搬的净是书。“书”和“输”同音，用来打趣总是输。",
        "我和爸爸下了五盘棋，一盘没赢，真是~。",
      ],
      [
        "四月的冰河",
        "开动（冻）了",
        "天气暖了，河面的冰开始融化。",
        "冰河解冻，也叫开冻。“冻”和“动”同音，借指开始行动。",
        "午饭端上桌，弟弟高兴地说：“~！”",
      ],
      [
        "咸菜烧豆腐",
        "有言（盐）在先",
        "做咸菜时，早早就放进了调味品。",
        "咸菜里已经有盐。“盐”和“言”同音，意思是事先已把话说明白。",
        "咱们可是~，借了书就要按时还。",
      ],
      [
        "飞机上挂暖壶",
        "高水平（瓶）",
        "暖壶也叫暖水瓶，飞机飞得很高。",
        "水瓶挂得高。“瓶”和“平”同音，借来称赞本领高。",
        "你居然能蒙着眼睛复原魔方，真是~！",
      ],
      [
        "荷花池里着火",
        "偶然（藕燃）",
        "荷花的地下茎叫什么？烧起来又叫什么？",
        "莲藕燃烧，合起来是“藕燃”，和“偶然”同音。指事先没有料到，碰巧发生。",
        "我在外地遇见了老同学，真是~。",
      ],
      [
        "梁山泊的军师",
        "无（吴）用",
        "这位军师姓吴，名用。",
        "故事里的军师叫吴用，名字和“无用”同音。这里借指某个办法不起作用。",
        "想靠捂住耳朵解决问题，这办法是~。",
      ],
      [
        "隔着窗户吹喇叭",
        "名（鸣）声在外",
        "屋里吹喇叭，声音传到了哪里？",
        "喇叭鸣响的声音传到了外面。“鸣”和“名”同音，比喻名气传得很远。",
        "爷爷做的豆沙包连邻村的人都来买，真是~。",
      ],
      [
        "老虎拉车",
        "谁敢（赶）",
        "老虎在前面，谁愿意去赶车？",
        "赶车的“赶”和勇敢的“敢”同音。用反问表示没有人敢。",
        "要大家去摸故事里那只大怪兽的鼻子，那可是~？",
      ],
      [
        "腊月里的萝卜",
        "动（冻）了心",
        "萝卜在严寒中，连里面也冻住了。",
        "“冻”和“动”同音。“动了心”表示受到吸引，产生了想法。",
        "听说合唱团要去演出，妹妹也是~。",
      ],
      [
        "外甥打灯笼",
        "照旧（舅）",
        "外甥提着灯笼去照妈妈的兄弟。",
        "灯笼照着舅舅，是“照舅”。“舅”和“旧”同音，意思是跟从前一样。",
        "换了座位，他还是每天第一个到，真是~。",
      ],
      [
        "高山上敲鼓",
        "四面闻名（鸣）",
        "鼓声从山顶传到了四面八方。",
        "鼓在高处鸣响，四面都听得到。“鸣”和“名”同音，形容名气很大。",
        "家乡的蜜桃又香又甜，早已是~。",
      ],
    ],
    f5 = {},
    m5 = {
      sound:
        '<path d="M4 14H9L18 6V30L9 23H4Z" fill="#51c9fa"/><path d="M23 12Q29 18 23 24M28 7Q38 18 28 29" fill="none"/>',
      quiet: '<path d="M4 14H9L18 6V30L9 23H4Z" fill="#ff9c9b"/><path d="M25 14L33 23M33 14L25 23"/>',
      ask: '<path d="M10 12C10 0 32 3 26 15Q24 18 20 19Q18 20 18 23" fill="none" stroke-width="5"/><circle cx="18" cy="30" r="2"/>',
      star: '<path d="M16 4Q18 0 20 4L24 11L32 13Q36 14 33 17L27 23L28 31Q28 35 24 33L18 29L10 33Q6 35 7 30L8 23L2 17Q0 14 4 13L12 11Z" fill="#ffd339"/><path d="M8 16L14 14L17 9" stroke="#fff7a5" fill="none"/><path d="M10 29L18 25L25 30" fill="#ffae22" stroke="#ffaf2c" stroke-width="1.6"/>',
      mode: '<path d="M6 13Q10 1 23 5L29 10M22 12L30 11L29 3M30 23Q26 35 13 31L7 26M14 24L6 25L7 33" fill="none" stroke-width="4" stroke="#2e9cc0"/><circle cx="18" cy="18" r="6.5" fill="#ffe254"/><path d="M13.5 16Q18 21 23 19" fill="none" stroke-width="2"/>',
      album:
        '<path d="M6 7H31V33H7Q3 33 3 29V10Z" fill="#ffbd44"/><path d="M5 22H29V29H5Z" fill="white"/><path d="M8 3H30V25H8Q4 25 4 29V7Q4 3 8 3Z" fill="#63dcbb"/><path d="M10 4V24" stroke="#397764"/><path d="M20 7L22 11L27 12L24 15L25 20L20 18L16 20L16 15L13 12L18 11Z" stroke-width="1.6" fill="#ffea64"/>',
      errors:
        '<rect x="6" y="4" width="25" height="29" rx="4" fill="#ff94ae"/><path d="M3 10H9M3 18H9M3 26H9"/><path d="M12 10H26V23H12Z" stroke-width="1.8" fill="#fff6d7"/><path d="M19 13V17M19 20V20.3"/>',
      spin: '<path d="M29 11A13 13 0 1 0 31 22M30 3V13H20" stroke-width="4.8" fill="none"/>',
      close: '<path d="M9 9L27 27M27 9L9 27" stroke-width="4.5"/>',
      left: '<path d="M23 6L11 18L23 30" stroke-width="4.5" fill="none"/>',
      right: '<path d="M13 7L24 18L13 29" stroke-width="4.5" fill="none"/>',
      ok: '<path d="M5 19L13 27L31 9" fill="none" stroke-width="5"/>',
      bulb: '<path d="M13 25Q13 22 10 19A11 11 0 1 1 26 19Q23 22 23 25Z" fill="#ffda35"/><path d="M13 29H23M16 33H20M16 10L13 13"/>',
      stop: '<rect x="7" y="7" width="22" height="22" rx="5" fill="#ff9285"/>',
      like: '<path d="M18 31Q-3 17 6 8Q12 2 18 10Q24 2 30 8Q39 17 18 31Z" fill="currentColor"/>',
      down: '<path d="M7 13L18 24L29 13" fill="none" stroke-width="4.5"/>',
      search: '<circle cx="15" cy="15" r="10"/><path d="M23 23L32 32" stroke-width="4"/>',
    },
    y = (i, a = 24) =>
      '<svg aria-hidden="true" width="' +
      a +
      '" height="' +
      a +
      '" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">' +
      m5[i] +
      "</svg>",
    Q = (i, a = 42) =>
      '<svg width="' +
      a +
      '" height="' +
      a +
      '" viewBox="-43 -43 86 86" aria-hidden="true"><use href="#b' +
      (i % 6) +
      '" transform="rotate(-23)"/></svg>',
    M5 = matchMedia("(prefers-reduced-motion:reduce)");
  function K5(i, a) {
    const L = s("#lever"),
      o = s("#drop"),
      t = F("[data-ball]").map((I) => {
        const [r, Y, C] = I.dataset.ball.split(",").map(Number);
        return {
          x: r,
          y: Y,
          r: C,
          speed: Math.random() * 1.2 + 0.65,
          delay: Math.random() * 0.12,
          side: (280 - r) / 11 + Math.random() * 15 - 7,
          e: I,
        };
      });
    s("#fallen").setAttribute("href", "#b" + i);
    let u = performance.now();
    function w(I) {
      const r = Math.min(1, Math.max(0, (I - u) / 1060)),
        Y = Math.min(1, r / 0.67);
      L.setAttribute("transform", "rotate(" + (360 * (1 - (1 - Y) ** 1.9) - 25) + ")");
      for (const C of t) {
        let p = Math.min(1, Math.max(0, (r - C.delay) / 0.55)),
          d = p < 0.67 ? p / 0.67 : (p - 0.67) / 0.33;
        const b = 4 * d * (1 - d) * (p < 0.67 ? 1 : 0.27),
          c5 = C.x + C.side * b,
          Z5 = C.y - b * C.speed * Math.max(0, Math.min(34, C.y - 99)),
          w5 = C.r + C.speed * b * (C.side > 0 ? 24 : -24);
        C.e.setAttribute("transform", "translate(" + c5 + " " + Z5 + ") rotate(" + w5 + ")");
      }
      if (r > 0.49) {
        const C = (r - 0.49) / 0.51,
          p = C < 0.5 ? C * 2 : (C - 0.5) * 2;
        o.setAttribute(
          "transform",
          "translate(352 " +
            (C < 0.5 ? 303 + 66 * p * p : 369 - 44 * p * (1 - p)) +
            ") rotate(" +
            180 * C +
            ")",
        );
      }
      r < 1 ? requestAnimationFrame(w) : a();
    }
    M5.matches
      ? (o.setAttribute("transform", "translate(352 369)"), setTimeout(a, 80))
      : requestAnimationFrame(w);
  }
  const s = (i) => document.querySelector(i),
    F = (i) => Array.from(document.querySelectorAll(i)),
    c = (i, a) => {
      s(i).innerHTML = a;
    },
    _ = s("#box"),
    A = s("#overlay"),
    E = s("#speech"),
    h = s("#fx"),
    K = ["动物乐园", "生活妙喻", "数字小铺", "故事人物", "谐音工坊"],
    N = ["猜下句", "猜上句", "情境题"],
    u5 = [
      "看前半句，选出合适的后半句。",
      "根据后半句，找出它的前半句。",
      "读一读生活小场景，选出最合适的歇后语。",
    ],
    R = q.map((i, a) => a),
    r5 = "tbl.gachawords.1",
    p5 = (i) => String(i + 1).padStart(2, "0"),
    n = (i) => Math.floor(i / 12),
    e5 = (i) => i[Math.floor(Math.random() * i.length)],
    q5 = (i) => i.replace(/（[^）]*）/g, ""),
    x = () => Object.keys(e.pass).length,
    $ = () => Object.keys(e.bad).length;
  let e = {
      pass: {},
      bad: {},
      likes: {},
      played: {},
      mode: 0,
      group: -1,
      sound: true,
    },
    B = true,
    o5,
    n5,
    g,
    P = false,
    W = null,
    L5 = -1,
    l = false,
    f = 0,
    S = -1,
    k = "",
    H = 0,
    m = {},
    J = -1,
    i5 = -1;
  try {
    const i = JSON.parse(localStorage.getItem(r5));
    i != null && i.pass && i != null && i.bad && i != null && i.played && i != null && i.likes && (e = i);
  } catch {
    B = false;
  }
  function G(i) {
    clearTimeout(o5);
    s("#status").textContent = i;
    s("#status").classList.add("on");
    o5 = setTimeout(() => s("#status").classList.remove("on"), 2100);
  }
  function U() {
    try {
      localStorage.setItem(r5, JSON.stringify(e));
    } catch {
      B && G("当前浏览器无法保存，下次打开将重新开始");
      B = false;
    }
  }
  const Y5 = (i) => f5[i] || "./audio/" + i + ".mp3";
  function M(i) {
    var a;
    !e.sound || !E.paused || (h.pause(), (h.src = Y5(i)), (a = h.play()) == null || a.catch(() => {}));
  }
  function D() {
    F("[data-say]").forEach((i) => {
      const a = +i.dataset.say === J;
      i.setAttribute("aria-pressed", a);
      i.setAttribute("aria-label", (a ? "停止朗读" : "朗读") + q[+i.dataset.say][0]);
      i.innerHTML = y(a ? "stop" : "sound", 21) + (i.dataset.wide != null ? (a ? "停止朗读" : "听整句") : "");
    });
  }
  function Z() {
    J = -1;
    E.pause();
    D();
  }
  function O5(i) {
    var L;
    const a = J === i;
    Z();
    !a &&
      (h.pause(),
      (J = i),
      (E.src = Y5("v" + p5(i))),
      D(),
      (L = E.play()) == null ||
        L.catch((o) => {
          o.name !== "AbortError" && J === i && (Z(), G("朗读未能播放，请检查音频文件"));
        }));
  }
  E.addEventListener("ended", Z);
  const d5 = (i, a = false) =>
    '<button class="listen" data-say="' +
    i +
    '" ' +
    (a ? "data-wide" : "") +
    ' aria-label="朗读' +
    q[i][0] +
    '">' +
    y("sound", 21) +
    (a ? "听整句" : "") +
    "</button>";
  function j() {
    c("#stars", y("star", 33) + x() + "<span>/ 60</span>");
    s("#stars").setAttribute("aria-label", "已收集 " + x() + " 颗星，共 60 颗。查看进度");
    c("#sound", y(e.sound ? "sound" : "quiet", 26));
    s("#sound").setAttribute("aria-pressed", e.sound);
    s("#sound").setAttribute("aria-label", e.sound ? "关闭游戏音效" : "开启游戏音效");
    c("#help", y("ask", 24));
    c("#mode", y("mode") + N[e.mode] + y("down", 14));
    s("#mode").setAttribute("aria-label", "切换玩法和主题，当前" + N[e.mode] + (K[e.group] || "全部主题"));
    c("#album", y("album") + "图鉴");
    c("#errors", y("errors") + "错题本" + ($() ? "<em>" + $() + "</em>" : ""));
    c("#spin", y("spin", 34) + "扭一扭");
  }
  function O(i, a, L = "", o = "", t = "") {
    Z();
    A.hidden && (g = document.activeElement);
    A.hidden = false;
    document.body.classList.add("locked");
    _.className = L;
    _.innerHTML =
      '<div class="head">' +
      (o ? '<button id="' + o + '" aria-label="返回">' + y("left", 20) + "</button>" : "") +
      '<h2 id="modalTitle">' +
      i +
      "</h2>" +
      t +
      '<button id="dismiss" aria-label="关闭">' +
      y("close", 21) +
      "</button></div>" +
      a;
    s("#dismiss").focus({
      preventScroll: true,
    });
    D();
  }
  function v() {
    Z();
    A.hidden = true;
    document.body.classList.remove("locked");
    _.innerHTML = "";
    s("#drop").setAttribute("transform", "translate(352 305)");
    g != null &&
      g.isConnected &&
      g.focus({
        preventScroll: true,
      });
  }
  function t5(i) {
    i = [...i];
    for (let a = i.length - 1; a > 0; a--) {
      const L = Math.floor(Math.random() * (a + 1));
      [i[a], i[L]] = [i[L], i[a]];
    }
    return i;
  }
  const S5 = () => R.filter((i) => e.group === -1 || n(i) === e.group);
  function W5() {
    const i = S5(),
      a = i.filter((u) => u !== L5),
      L = (u) => e.played[u + "_" + e.mode] || 0,
      o = Math.min(...a.map(L)),
      t = a.filter((u) => L(u) === o);
    return e5(t.filter((u) => !e.pass[u])) ?? e5(t);
  }
  function T() {
    if (P) return;
    A.hidden || v();
    P = true;
    l = false;
    const i = W5();
    s("#machine").classList.add("busy");
    s("#spin").setAttribute("aria-busy", "true");
    M("turn");
    K5(n(i), () => {
      P = false;
      s("#machine").classList.remove("busy");
      s("#spin").removeAttribute("aria-busy");
      z(i, e.mode);
    });
  }
  function b5(i, a) {
    const [L, o] = q[i];
    return a === 0 ? o : a === 1 ? L : L + "——" + o;
  }
  function z(i, a) {
    L5 = i;
    const [L, o, t, , u] = q[i],
      w = [
        [10, 12],
        [10, 17],
        [12, 17],
        [15, 1],
        [4, 37],
        [48, 35],
        [55, 59],
        [16, 20],
        [14, 18],
        [14, 29],
        [24, 2],
        [30, 13],
        [23, 13],
        [44, 46],
        [8, 56],
        [22, 50],
        [28, 29],
        [11, 30],
        [20, 16],
        [4, 32],
        [16, 35],
        [28, 30],
        [28, 17],
        [2, 41],
        [20, 39],
        [25, 39],
        [7, 25],
        [42, 26],
        [6, 1],
      ],
      I = R.filter((d) => d !== i && !w.some((b) => b.includes(d) && b.includes(i))),
      r = I.filter((d) => n(i) === n(d)),
      Y = t5(r.length >= 2 ? r : I),
      C = t5([i, Y[0], Y[1]]);
    W = {
      i,
      m: a,
      opts: C,
      answered: false,
    };
    const p =
      a === 0
        ? L + '<span class="blank">——？</span>'
        : a === 1
          ? '<span class="blank">？——</span>' + o
          : u.replace("~", '<span class="blank">（　　）</span>');
    O(
      ["猜猜下半句", "猜猜上半句", "情境挑战"][a],
      '<div class="sheet"><div class="question"><div class="category">' +
        Q(n(i), 33) +
        K[n(i)] +
        '</div><h3 class="' +
        (a === 2 ? "scene" : "") +
        '">' +
        p +
        '</h3></div><div id="tip"><button class="tip" id="hint">' +
        y("bulb", 21) +
        '给我一点提示</button></div><div class="choices ' +
        (a === 2 ? "long" : "") +
        '">' +
        C.map(
          (d, b) =>
            '<button data-choice="' + b + '"><b>' + "ABC"[b] + "</b><span>" + b5(d, a) + "</span></button>",
        ).join("") +
        "</div></div>",
      "quiz",
      l ? "backWrong" : "",
      l ? "<small>错题重练</small>" : "",
    );
  }
  function l5(i) {
    return (
      '<button class="heart" data-like="' +
      i +
      '" aria-label="' +
      (e.likes[i] ? "取消收藏" : "加入收藏") +
      '" aria-pressed="' +
      !!e.likes[i] +
      '">' +
      y("like", 23) +
      "</button>"
    );
  }
  function I5(i) {
    const [a, L, o, t, u] = q[i];
    return (
      '<div class="category">' +
      Q(n(i), 32) +
      K[n(i)] +
      " · 第 " +
      p5(i) +
      ' 条</div><div class="pair">' +
      a +
      "<span>——" +
      L +
      '</span></div><div class="speak row">' +
      d5(i, true) +
      l5(i) +
      '</div><div class="fact"><b>为什么这样说？</b>' +
      t +
      '</div><div class="fact"><b>生活中怎么用？</b>' +
      u.replace("~", "<mark>" + a + "——" + q5(L) + "</mark>") +
      "</div>"
    );
  }
  function h5(i) {
    if (!W || W.answered) return;
    W.answered = true;
    const { i: a, opts: L, m: o } = W,
      t = L[i],
      u = t === a,
      w = !e.pass[a],
      I = e.bad[a] != null;
    u
      ? ((e.pass[a] = 1), delete e.bad[a])
      : (e.bad[a] = {
          m: o,
          t: Date.now(),
        });
    const r = a + "_" + o;
    e.played[r] = (e.played[r] || 0) + 1;
    U();
    j();
    const Y = u && w && x() === 60,
      C = l && !$(),
      p = u
        ? Y
          ? "集齐 60 颗星啦！"
          : C
            ? "错题全部过关！"
            : I
              ? "改对啦！"
              : w
                ? "答对啦！"
                : "又答对了！"
        : "记住这一条",
      d = u
        ? '<div class="correct">' +
          y("star", 23) +
          (w ? "收集到一颗星　" + x() + " / 60" : I ? "已从错题本移除" : "复习成功，记得真牢！") +
          "</div>"
        : '<div class="wrong">你选了“' + b5(t, o) + "”，已记入错题本</div>",
      b =
        '<div class="row control"><button class="bubble" id="' +
        (l ? "backWrong" : "home") +
        '">' +
        (l ? "错题本" : "回首页") +
        '</button><button class="gold big" id="' +
        (l && !C ? "redoNext" : Y ? "progress" : "more") +
        '">' +
        (l && !C ? "下一道错题" : Y ? "查看成果" : "再扭一颗") +
        y("right", 19) +
        "</button></div>";
    O(p, '<div class="sheet">' + d + I5(a) + "</div>" + b, "result");
    M(u ? (Y || C ? "finish" : "win") : "retry");
  }
  function a5(i = true) {
    i && ((f = 0), (S = -1), (k = ""), (H = 0));
    O(
      "歇后语图鉴",
      '<div class="filter"><div class="row">' +
        ["全部", "已点亮", "未点亮", "收藏"]
          .map(
            (a, L) =>
              '<button data-tab="' + L + '" class="' + (L === f ? "selected" : "") + '">' + a + "</button>",
          )
          .join("") +
        '</div><div class="find"><input type="search" id="search" placeholder="搜前半句或后半句" aria-label="搜索歇后语"><select id="filter" aria-label="筛选主题">' +
        ["全部主题", ...K]
          .map(
            (a, L) =>
              '<option value="' + (L - 1) + '" ' + (S === L - 1 ? "selected" : "") + ">" + a + "</option>",
          )
          .join("") +
        '</select></div></div><div class="list"></div>',
      "shelf",
      "",
      '<small id="found"></small>',
    );
    s("#search").value = k;
    X();
    s(".list").scrollTop = H;
  }
  function X() {
    const i = k.trim().replace(/[， ？—]/g, ""),
      a = R.filter(
        (L) =>
          (S < 0 || n(L) === S) &&
          [true, !!e.pass[L], !e.pass[L], !!e.likes[L]][f] &&
          [q[L][0], q[L][1], q5(q[L][1])].some((o) => o.replace(/[， ]/g, "").includes(i)),
      );
    c("#found", a.length + " 条");
    c(
      ".list",
      a.length
        ? a
            .map(
              (L) =>
                '<div class="card"><button data-card="' +
                L +
                '">' +
                (e.pass[L] ? y("star", 31) : Q(n(L), 31)) +
                "<span>" +
                q[L][0] +
                "<small>" +
                q[L][1] +
                "</small></span>" +
                y("right", 16) +
                "</button>" +
                d5(L) +
                "</div>",
            )
            .join("")
        : '<div class="empty">' +
            y("album", 44) +
            "<p>" +
            (i || S >= 0
              ? "没有匹配的歇后语，换个条件看看。"
              : f === 3
                ? "点开卡片，按爱心就可以收藏。"
                : f === 2
                  ? "所有卡片都已点亮！"
                  : "答对一道题，就能点亮一张卡。") +
            "</p></div>",
    );
    s(".list").scrollTop = 0;
    D();
  }
  function C5(i, a = "backAlbum") {
    i5 = i;
    n5 = a;
    O(
      "歇后语卡片",
      '<div class="sheet">' +
        I5(i) +
        '</div><div class="row control"><button id="practice" class="gold big">练一练' +
        y("right", 19) +
        "</button></div>",
      "single",
      a,
    );
  }
  function s5() {
    const i = Object.keys(e.bad)
      .sort((a, L) => e.bad[L].t - e.bad[a].t)
      .map(Number);
    O(
      "错题本",
      i.length
        ? '<div class="list"><p class="count">点开查看解析，重做答对后会自动移出。</p>' +
            i
              .map(
                (a) =>
                  '<div class="card"><button data-review="' +
                  a +
                  '">' +
                  Q(n(a), 36) +
                  "<span>" +
                  q[a][0] +
                  "<small>" +
                  K[n(a)] +
                  " · " +
                  N[e.bad[a].m] +
                  '</small></span></button><button class="again" data-redo="' +
                  a +
                  '">重做</button></div>',
              )
              .join("") +
            "</div>"
        : '<div class="sheet empty">' +
            y("star", 68) +
            '<h3>错题本是空的</h3><p>答错的歇后语会记在这里，随时可以再练。</p><button class="big gold" id="more">去扭一颗</button></div>',
      "review",
      "",
      "<small>" + i.length + " 条</small>",
    );
  }
  function y5() {
    const i = Object.values(e.played).reduce((a, L) => a + L, 0);
    O(
      "我的星星",
      '<div class="sheet"><div class="correct">' +
        y("star", 26) +
        "已点亮 " +
        x() +
        " / 60 · 累计答题 " +
        i +
        " 次</div>" +
        K.map(
          (a, L) =>
            '<button class="card" style="width:100%;margin:9px 0" data-scope="' +
            L +
            '">' +
            Q(L, 38) +
            "<span>" +
            a +
            "</span><small>" +
            R.filter((o) => n(o) === L && e.pass[o]).length +
            " / 12</small>" +
            y("right", 18) +
            "</button>",
        ).join("") +
        '<p class="count">每条歇后语首次答对得一颗星。点主题可看图鉴。</p></div>',
    );
  }
  function v5() {
    O(
      "玩法和主题",
      '<div class="sheet settings"><h3>选个玩法</h3><div class="modes">' +
        N.map(
          (i, a) =>
            '<button class="setting ' +
            (m.mode === a ? "selected" : "") +
            '" data-mode="' +
            a +
            '">' +
            i +
            "</button>",
        ).join("") +
        "</div><p>" +
        u5[m.mode] +
        '</p><h3>选择主题</h3><div class="modes">' +
        ["全部主题", ...K]
          .map(
            (i, a) =>
              '<button class="setting ' +
              (m.group === a - 1 ? "selected" : "") +
              '" data-group="' +
              (a - 1) +
              '">' +
              i +
              "</button>",
          )
          .join("") +
        '</div><button class="big gold" id="saveMode">确定</button></div>',
    );
  }
  function A5() {
    O(
      "怎么玩？",
      '<div class="sheet help"><h3>先扭一颗，再猜一猜</h3><p>点机器或“扭一扭”，随机抽一条歇后语。歇后语一般分两部分，前面像谜面，后面点明意思。</p><div class="note">比如“芝麻开花——节节高”，芝麻花一节一节往上开，用来比喻越来越好。</div><h3>收集 60 颗星</h3><p>每条首次答对就能点亮一颗星。答错也有解释和例句，去错题本再练就好。</p><p>点左下角换玩法和主题。图鉴可以查找、收藏、听整句。右上角开关只控制游戏音效。</p><p class="count">进度只保存在当前设备的浏览器里。</p><div class="row control"><button class="big gold" id="more">扭一颗试试</button></div></div>',
    );
  }
  const V = {
    machine: T,
    spin: T,
    more: T,
    home: v,
    dismiss: v,
    help: A5,
    album: () => a5(),
    stars: y5,
    errors: s5,
    backWrong: s5,
    backAlbum: () => a5(false),
    progress: y5,
    sound() {
      e.sound = !e.sound;
      h.pause();
      j();
      U();
      G(e.sound ? "音效已开启" : "音效已关闭，仍可听整句");
      M("tap");
    },
    mode() {
      m = {
        mode: e.mode,
        group: e.group,
      };
      v5();
    },
    saveMode() {
      Object.assign(e, m);
      U();
      j();
      v();
      G((K[e.group] || "全部主题") + " · " + N[e.mode]);
      M("open");
    },
    hint() {
      c("#tip", '<div class="note">' + q[W.i][2] + "</div>");
      M("tap");
    },
    practice() {
      l = n5 === "backWrong";
      z(i5, l ? e.bad[i5].m : e.mode);
    },
    redoNext() {
      const i = Object.keys(e.bad).map(Number),
        a = i.find((L) => L !== L5) ?? i[0];
      z(a, e.bad[a].m);
    },
  };
  document.addEventListener("click", (i) => {
    var o;
    if (P) return;
    if (i.target === A) {
      v();
      return;
    }
    const a = i.target.closest("button");
    if (!a || a.disabled) return;
    const L = a.dataset;
    if (L.choice != null) {
      h5(+L.choice);
      return;
    }
    if (L.say != null) {
      O5(+L.say);
      return;
    }
    if (L.like != null) {
      const t = +L.like;
      e.likes[t] ? delete e.likes[t] : (e.likes[t] = 1);
      U();
      a.outerHTML = l5(t);
      G(e.likes[t] ? "已收藏到图鉴" : "已取消收藏");
      M("tap");
      return;
    }
    if (L.mode != null || L.group != null) {
      const t = L.mode != null ? "mode" : "group";
      m[t] = +L[t];
      F("[data-" + t + "]").forEach((u) => u.classList.toggle("selected", +u.dataset[t] === m[t]));
      s(".settings p").textContent = u5[m.mode];
      M("tap");
      return;
    }
    if (L.tab != null) {
      Z();
      f = +L.tab;
      F("[data-tab]").forEach((t) => t.classList.toggle("selected", +t.dataset.tab === f));
      X();
      return;
    }
    if (L.card != null) {
      H = s(".list").scrollTop;
      C5(+L.card);
      return;
    }
    if (L.review != null) {
      C5(+L.review, "backWrong");
      return;
    }
    if (L.redo != null) {
      l = true;
      z(+L.redo, e.bad[L.redo].m);
      return;
    }
    if (L.scope != null) {
      S = +L.scope;
      H = f = 0;
      k = "";
      a5(false);
      return;
    }
    ["album", "mode", "errors", "help", "stars"].includes(a.id) && M("tap");
    (o = V[a.id]) == null || o.call(V);
  });
  document.addEventListener("input", (i) => {
    i.target.id === "search" && ((k = i.target.value), Z(), X());
  });
  document.addEventListener("change", (i) => {
    i.target.id === "filter" && ((S = +i.target.value), Z(), X());
  });
  document.addEventListener("keydown", (i) => {
    if (!A.hidden) {
      if (i.key === "Escape") {
        v();
        return;
      }
      if (i.key === "Tab") {
        const a = F("#box button,#box input,#box select"),
          L = a.indexOf(document.activeElement),
          o = a.length - 1;
        (L < 0 || (L === 0 && i.shiftKey) || (L === o && !i.shiftKey)) &&
          (i.preventDefault(), a[i.shiftKey ? o : 0].focus());
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (Z(), h.pause());
  });
  j();
  B || G("当前浏览器仅支持本次游戏记录");
})();
