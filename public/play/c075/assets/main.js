(() => {
  const [q, ye, U, O, ke, ze] = [
      [
        {
          name: "写人",
          desc: "写出人物特点",
          hint: "最熟悉的人也有值得放大的一瞬间。",
          ask: "他做了什么，比“他很热心”更能打动你？",
          topics: [
            [
              ["我的好朋友", "写出你们常在一起做的一件事。"],
              ["爱笑的家人", "想想他笑起来的小动作。"],
              ["我的同桌", "让读者一听就知道你在写谁。"],
            ],
            [
              ["我们班的热心人", "选一件他主动帮忙的小事，写出他怎样做。"],
              ["家里的故事大王", "记住讲故事时的声音和神情。"],
              ["我眼中的老师", "找一个课上或课间的小片段，写出老师的特点。"],
            ],
            [
              ["藏在细节里的爱", "从一个不起眼的动作中读出关心。"],
              ["一位不平凡的普通人", "选一个让你改变看法的瞬间。"],
              ["我的“漫画”老师", "用有趣的细节放大老师最鲜明的特点。"],
            ],
          ],
          fields: [
            ["写谁", "你最想介绍谁？你们是什么关系？", "同桌小禾，大家都叫她“小帮手”。"],
            ["小事", "发生了什么？哪件小事让你记住了这个人？", "我的水杯打翻了，本子全湿了。"],
            ["我的感受", "你有什么感受？后来你怎么做了？", "我也想悄悄帮她一次。"],
            ["动作和语言", "他说了什么、做了什么？试着写一句原话。", "她边用纸巾吸水边说：“一页一页来。”"],
            ["前后变化", "这件事前后，你对他的看法变了吗？", "我原以为她只爱管闲事。"],
          ],
          steps: ["人物亮相", "难忘的小事", "说说心里话", "一个动作或一句话", "我原来的印象"],
          check: [
            "我写清楚了这个人是谁。",
            "我用一件小事写出了人物特点。",
            "我写了能让人看见或听见的细节。",
            "人物前后的表现与我要表达的特点一致。",
          ],
        },
        {
          name: "记事",
          desc: "讲清事情经过",
          hint: "把最难忘的一刻写得像慢镜头。",
          ask: "如果只能留住十秒钟，你想把哪十秒写下来？",
          topics: [
            [
              ["第一次做家务", "写清做了什么、是怎么做的。"],
              ["快乐的课间", "和谁玩了什么？哪一刻最开心？"],
              ["一个小惊喜", "收到惊喜时，你有什么反应？"],
            ],
            [
              ["一次难忘的尝试", "把遇到的困难和解决的办法写清楚。"],
              ["操场上的加油声", "听听周围的声音，再看看场上的动作。"],
              ["我学会了做一道菜", "选一个最难的步骤仔细写。"],
            ],
            [
              ["那一刻，我长大了", "写出让自己改变的一次选择。"],
              ["一次特别的班级活动", "既写全场的气氛，也写一个人的表现。"],
              ["误会解开了", "写清误会怎样发生，又怎样出现转机。"],
            ],
          ],
          fields: [
            ["起因", "什么时候，在哪儿？事情是怎么开始的？", "星期天，我第一次独自放风筝。"],
            ["经过", "接下来发生了什么？最难忘的是哪一步？", "风筝栽进草地，试了三次还是飞不起来。"],
            ["结果", "最后怎么样？你的心情如何？", "风筝终于飞了起来，我跑得满头大汗。"],
            ["关键瞬间", "当时你做了哪几个动作，听见了什么？", "我迎着风，收一下线，退一步，再慢慢放线。"],
            ["心情变化", "开始和结束时，你的想法有什么不同？", "从急着追上别人，到静下心感受风向。"],
          ],
          steps: ["事情的开端", "事情的经过", "结果和感受", "最关键的一刻", "心里的变化"],
          check: [
            "我交代了谁在什么时候做了什么。",
            "事情的前后顺序很清楚。",
            "关键的地方有动作、语言或心情。",
            "我把重要的部分写得更细，次要的部分简略交代。",
          ],
        },
        {
          name: "写景",
          desc: "描绘眼前风景",
          hint: "跟着眼睛走，让景物慢慢变化。",
          ask: "先选一个观察位置，再换个方向看看有什么不同。",
          topics: [
            [
              ["窗外的早晨", "从窗外找两样有趣的景物。"],
              ["雨后的校园", "看看雨停后地上、树上有什么。"],
              ["公园里的春天", "找一找春天的颜色。"],
            ],
            [
              ["我最喜欢的校园一角", "按一定顺序写出这里最吸引你的地方。"],
              ["家乡的小河", "从远到近，写出河边的景物。"],
              ["晚霞变变变", "按时间顺序观察云彩的颜色和形状。"],
            ],
            [
              ["日落即景", "选几个时刻，写清光影的细微变化。"],
              ["沿着小路去看秋天", "随着脚步变化，选几个地点重点描绘。"],
              ["雨中的城市", "让远近的声音和画面一起烘托心情。"],
            ],
          ],
          fields: [
            ["地点和时间", "什么时候、在哪儿看到这片风景？", "雨停了，我站在教室门口。"],
            ["最美的画面", "先看到了什么？它有什么颜色和形状？", "操场的水洼里有一小块蓝天。"],
            ["感受", "你最舍不得离开哪儿，为什么？", "我踮着脚走，怕踩碎水里的天空。"],
            ["声音和变化", "走近一点、闭上眼睛，你又发现了什么？", "滴答一声，水里的白云一圈圈散开。"],
            ["观察路线", "你打算按时间、位置还是行走路线写？", "先看远处的树，再低头看脚边的水洼。"],
          ],
          steps: ["把读者带到这里", "第一幅画面", "留住感受", "画面里的变化", "观察的顺序"],
          check: [
            "我写清楚了在哪儿看风景。",
            "我写出了一处景物的样子。",
            "读者能跟着时间或视线移动。",
            "我写出了景物的变化，让感受藏在景物里。",
          ],
        },
        {
          name: "状物",
          desc: "观察事物特征",
          hint: "从颜色、样子、习性中找到独特之处。",
          ask: "哪一个小细节，能让人一下认出它？",
          topics: [
            [
              ["我喜欢的玩具", "挑一个你常玩的玩具，说说它的样子。"],
              ["可爱的小动物", "它做什么动作时最有趣？"],
              ["我的小书包", "看看书包有哪些藏东西的地方。"],
            ],
            [
              ["我的动物朋友", "从一次相处中写出它的特别之处。"],
              ["窗台上的小植物", "记录一次新发现和自己的感受。"],
              ["文具盒里的宝贝", "观察它的样子，再试试它的用处。"],
            ],
            [
              ["旧物里的时光", "通过一件旧物的变化，串起一段回忆。"],
              ["给小发明写份说明", "依次说清外形、结构和使用方法。"],
              ["一株植物的成长记录", "挑几次有明显变化的观察，写出发现。"],
            ],
          ],
          fields: [
            ["观察对象", "你想写什么？在哪里见到它？", "家里的小兔子，叫雪球。"],
            ["外形特点", "它长什么样？选最特别的一处。", "两只耳朵一只竖着，一只向前折。"],
            ["喜欢的理由", "它带给你什么感受，或帮了什么忙？", "它一歪头，我就忍不住笑。"],
            ["习性或用途", "它会做什么？你怎样与它相处？", "听到菜袋响，它就一路小跳跑过来。"],
            ["观察发现", "再看一次，你发现了什么变化或规律？", "放着青草不动，先把胡萝卜叼走。"],
          ],
          steps: ["介绍它", "最醒目的特点", "我的发现或感受", "相处或使用的细节", "再次观察"],
          check: [
            "读者知道我写的是什么。",
            "我抓住了它的一两个特点。",
            "我用具体的观察或经历来说明特点。",
            "各部分的顺序清楚，观察和猜想分得开。",
          ],
        },
        {
          name: "想象",
          desc: "编个有趣故事",
          hint: "给主角一个愿望，让故事发生转折。",
          ask: "如果有一条奇妙的规则，主角会怎样利用它？",
          topics: [
            [
              ["小雨滴去旅行", "让一滴雨遇见一位新朋友。"],
              ["会说话的铅笔", "听听它最想对你说什么。"],
              ["小兔借月亮", "想想小兔为什么需要月亮。"],
            ],
            [
              ["假如我会飞", "想一个飞起来以后才会遇到的难题。"],
              ["文具盒里的争吵", "让不同文具说出各自的理由。"],
              ["藏在树洞里的门", "门后是什么世界？你带回了什么？"],
            ],
            [
              ["十年后的家乡", "用一次见闻串起生活中的新变化。"],
              ["当时间停了五分钟", "想好谁能活动，谁不能活动。"],
              ["一封来自海底的信", "从来信开始一场奇遇，让结尾回应来信。"],
            ],
          ],
          fields: [
            ["主角和愿望", "故事里有谁？它想做什么？", "小云朵想给山坡上的花浇水。"],
            ["遇到的难题", "什么事情让主角犯了难？", "风总把它吹到山的另一边。"],
            ["故事结局", "最后愿望实现了吗？有意外吗？", "水滴在山谷里汇成小溪，流到花丛边。"],
            ["奇妙的办法", "主角怎样动脑筋？谁帮了它？", "小云朵跟着溪水找到了另一条路。"],
            ["世界的规则", "这个世界有什么特别的规则？", "云朵只能顺着风走，水滴却能顺着山坡滚。"],
          ],
          steps: ["愿望出现", "麻烦来了", "故事的结尾", "想出办法", "奇妙的规则"],
          check: [
            "我写出了主角和它的愿望。",
            "故事里有一个难题和一个结局。",
            "解决办法与前面的难题有关。",
            "奇妙的设定前后一致，结局有前面的铺垫。",
          ],
        },
        {
          name: "应用文",
          desc: "把事情说清楚",
          hint: "先想读者，再选合适的格式和语气。",
          ask: "对方读完后，能明白你的心意或知道该怎么做吗？",
          topics: [
            [
              ["给妈妈的留言条", "写清放学后你去了哪里、几点回家。"],
              ["给同桌的留言条", "告诉同桌在哪里可以取回借给你的书。"],
              ["给老师的留言条", "写清谁来找过老师，留下了什么话。"],
            ],
            [
              ["给远方朋友的一封信", "分享学校里的一件趣事，再问问近况。"],
              ["写给家人的感谢信", "用一件具体的事表达感谢。"],
              ["给未来的自己写信", "记下现在的一件小事和一个心愿。"],
            ],
            [
              ["爱护图书倡议书", "写清爱护图书的理由，提出可实行的办法。"],
              ["节约用水倡议书", "从校园里的真实现象出发，提出具体行动。"],
              ["光盘行动倡议书", "说明为什么珍惜粮食，提出适合大家的做法。"],
            ],
          ],
          fields: [
            ["称呼", "写给谁？怎么称呼合适？", "亲爱的安安："],
            ["主要内容", "你最想让对方知道什么？", "我们班刚办了一场旧书交换会。"],
            ["署名和日期", "写下你的署名和日期。练习时可用笔名。", "小禾　6月1日"],
            ["补充细节", "补充一件具体的事或一个清楚的做法。", "我把一本童话书换成了恐龙图鉴。"],
            ["发出号召", "你想邀请大家从哪一步做起？", "从今天起，一起给图书角的书找好家吧！"],
          ],
          steps: ["称呼", "正文", "署名和日期", "补充细节", "结束语"],
          check: [
            "我写清楚了这段话是给谁的。",
            "对方能明白我要说的事情。",
            "我检查了称呼、正文、署名和日期。",
            "我的语气适合读者，建议具体可行。",
          ],
        },
      ],
      [
        [
          "我的好朋友",
          "小雨是我的好朋友。",
          "她跑得很快。可每次放学，她总在路口停下来等我。",
          "我一追上她，我们就手拉手走回家。",
        ],
        [
          "第一次擦桌子",
          "今天我帮爸爸擦桌子。",
          "我把抹布叠成一个小方块，从这头擦到那头。",
          "阳光照在桌面上，亮得像一面镜子！",
        ],
        [
          "窗外的早晨",
          "我推开窗，风钻进袖子里。",
          "树枝上站着两只小麻雀。它们一边跳，一边叫。",
          "我也跟它们说了一声早上好。",
        ],
        [
          "我的玩具熊",
          "我有一只浅棕色的小熊。",
          "它的大肚子软绵绵的，鼻子像一粒黑豆。",
          "每天睡觉，我都把小熊搂在怀里。",
        ],
        [
          "小雨滴去旅行",
          "小雨滴落在一片荷叶上。",
          "“别走呀！”一只小蚂蚁跳上来，把荷叶当成小船。",
          "风儿一吹，它们一起去看池塘里的月亮了。",
        ],
        ["留言条", "妈妈：", "　　我和爸爸去楼下的小花园散步，晚上七点回家。", "小禾", "6月3日下午六点"],
        [
          "小小修补匠",
          "同桌阿宁的笔袋鼓鼓的，里面总藏着些小东西。",
          "一次，我的图画本散了架。他拉开拉链，摸出一截棉线和两枚回形针。",
          "“别急，先把小孔对齐。”他把线穿过小孔，手指一绕，打了个漂亮的蝴蝶结。",
          "现在，每当我翻开图画本，那只小蝴蝶就冲我点点头。",
        ],
        [
          "风筝听话了",
          "春风一吹，我抱着新风筝跑到了草地上。",
          "我一口气放出好长的线。风筝刚离开地面，又一头扎进草丛。",
          "我学着姐姐的样子，先迎风退两步，等线绷紧了，才把线轴松开一点。手里的线轻轻颤起来。",
          "抬头一看，我的小鱼已经游进了蓝天。",
        ],
        [
          "校园里的小水塘",
          "教学楼后面有一个小水塘。我最爱在雨后去看它。",
          "远远望去，睡莲的叶子像一把把撑开的小伞。伞面上还躺着几粒亮晶晶的水珠。",
          "我刚一走近，水里便响起“扑通”一声。几圈波纹追到岸边，青蛙却不见了。",
          "我屏住气，等它再出来跟我打招呼。",
        ],
        [
          "雪球的耳朵",
          "我家的小兔子叫雪球。它最特别的地方是那一对耳朵。",
          "平时，一只耳朵站得笔直，另一只却懒洋洋地往前搭着。",
          "只要我捏响菜袋，那只搭着的耳朵就“噌”地立了起来。接着，两个小雪球似的前爪已经扒住了我的裤脚。",
          "我还没开口，它就知道开饭啦！",
        ],
        [
          "会飞的鞋子",
          "我穿上一双会飞的鞋，准备去云朵上打个滚。",
          "刚一抬脚，两只鞋就往不同方向飞。左脚要去看海，右脚想去爬山。",
          "我赶忙蹲下，把鞋带系在一起，拿出地图指了指海边的一座山。",
          "这回两只鞋一起点了点头。出发！",
        ],
        [
          "给安安的一封信",
          "亲爱的安安：",
          "　　你好！你送我的那几颗种子，今天终于发芽啦。",
          "　　早晨，我在花盆里发现一顶绿色的小帽子。走近一看，原来小芽还顶着半片种皮。你那一盆长得怎么样了？",
          "　　祝你天天开心！",
          "小禾",
          "4月12日",
        ],
        [
          "偏向我的那一边",
          "小时候，我不喜欢和爸爸共撑一把伞。他总让我走在里边，好多有趣的水坑都踩不到。",
          "那场大雨里，我照旧贴着墙走。到了路口，他忽然停下，换了只手撑伞。",
          "我这才看见，他右边的衣袖颜色比左边深得多。水正顺着他的指尖，一滴一滴落进水坑。",
          "我悄悄往他那边靠了靠，把伞柄往中间推了一点。",
          "那天我们都没提起这件事，回家的脚步却比往常慢了许多。",
        ],
        [
          "我来试试",
          "校庆那天，负责报幕的同学忽然哑了嗓子。老师望向我们，我把头埋进节目单。",
          "台下的掌声渐渐停了。身旁的同学用手捂着喉咙，一遍又一遍地试着出声。",
          "“让我来。”话一出口，我自己都吓了一跳。",
          "第一句话读得很轻。我攥紧纸角，看到她隔着幕布向我伸出大拇指，才把第二句稳稳地送到最后一排。",
          "演出结束后，那张被攥皱的节目单一直夹在我的日记里。",
        ],
        [
          "小巷的黄昏",
          "太阳还挂在屋脊上的时候，巷子里只铺着一条窄窄的影子。",
          "我坐在门槛上，看那条影子越过青石板的缝，慢慢爬上对面的白墙。",
          "墙头的橘猫先是通身金黄，后来只剩耳朵尖亮着。它打了个哈欠，最后一点金色也不见了。",
          "这时，锅铲碰到了铁锅，窗格里亮起一盏又一盏小灯。",
          "太阳下班了，巷子却热闹起来。",
        ],
        [
          "旧书包上的线",
          "换书包时，我把旧书包翻了个底朝天。一小段蓝线从夹层里探出来。",
          "三年级那年，书包带突然开了线。外婆戴上眼镜，一针一针把它缝好。家里没有黑线，她便用了蓝线。",
          "那时我总把蓝线翻到里面，生怕同学看见。",
          "如今我用手指摸过去，针脚密密的，每一针都贴着前一针。",
          "我把旧书包挂回书桌旁，让蓝色的那一面朝外。",
        ],
        [
          "时间停下来的五分钟",
          "午后两点，墙上的钟打了个喷嚏。教室里的一切都停住了，只有我和影子还能动。",
          "窗外，一只被风卷走的纸飞机停在树梢。那是同桌刚刚折好、还没来得及送给我的礼物。",
          "影子拍拍我的鞋尖，指向地上那棵树的影子。我把它送到树影旁，它便顺着树影爬了上去。",
          "秒针挪动的那一刻，纸飞机轻轻落在我手里。",
          "我低头一看，影子正偷偷把一架小小的黑飞机藏进口袋。",
        ],
        [
          "让每本书都有家倡议书",
          "同学们：",
          "　　这周整理图书角时，我们发现几本书卷了角，还有两本书找不到原来的位置。为让大家都能读到整洁的图书，我们发出以下倡议。",
          "　　一、读书时使用书签，不折书角。",
          "　　二、还书时看清标签，把书放回原来的位置。",
          "　　三、发现破损，及时告诉图书管理员，一起修补。",
          "　　让我们从今天归还的第一本书做起吧！",
          "六年级图书小组",
          "5月8日",
        ],
      ],
      [
        [
          "小猫吃得很香。",
          "小猫低下头，舔得小碗叮叮响。",
          "我家有一只小猫。",
          "小猫看起来很开心。",
          "“舔”和“叮叮响”让人看到动作，也听见了声音。",
        ],
        [
          "弟弟很着急。",
          "弟弟踮起脚，扒着窗台不停地往外看。",
          "弟弟今天穿新衣服。",
          "弟弟非常非常着急。",
          "踮脚、扒窗台、往外看，三个动作写出了着急。",
        ],
        [
          "风真大。",
          "风把我的帽子一下子卷到树上去了。",
          "今天有风。",
          "我在公园里玩。",
          "写帽子被卷到树上，读者就知道风有多大。",
        ],
        [
          "小狗很喜欢我。",
          "我一开门，它就摇着尾巴扑过来。",
          "它的毛是白色的。",
          "它有四条腿。",
          "看见你就扑过来，最能表现它对你的喜爱。",
        ],
        [
          "奶奶爱种花。",
          "她每天早晨都给花浇水。",
          "她喜欢唱歌。",
          "她有一顶红帽子。",
          "“每天早晨”说明奶奶常常照顾花。",
        ],
        [
          "小雨乐于助人。",
          "同桌的笔掉了，她弯腰帮忙捡起来。",
          "她的笔袋很漂亮。",
          "她在操场上跑步。",
          "帮助同桌的小动作，直接表现了热心。",
        ],
        [
          "一颗种子",
          "我把种子种进土里。",
          "过了几天，土里钻出一个小芽。",
          "小芽越长越高，长出了两片绿叶。",
          "先播种，再发芽，最后长叶。",
        ],
        [
          "过马路",
          "我走到路口，红灯还亮着。",
          "我在路边等了一会儿，绿灯亮了。",
          "我看清左右，沿着斑马线走了过去。",
          "注意红灯、绿灯和过马路的先后顺序。",
        ],
        [
          "堆雪人",
          "我滚了一个大雪球当身体。",
          "我又滚了一个小雪球，放在身体上当头。",
          "最后，我给雪人装上鼻子和眼睛。",
          "先有身体和头，才能添上五官。",
        ],
        [
          "我上台时很紧张。",
          "我刚握住话筒，手心就冒出了汗，第一句话在喉咙里打了个结。",
          "今天轮到我上台。",
          "站在台上，我又紧张又不安。",
          "手心的汗和说不出话的感觉，让紧张变得具体。",
        ],
        [
          "老师批改得很认真。",
          "她用笔尖沿着每一行字慢慢移动，不时停下来，在页边写上两句。",
          "老师每天都来学校。",
          "老师是一位很认真的老师。",
          "移动、停下、写这几个动作，能让读者看见老师怎样批改。",
        ],
        [
          "雨后的荷叶很美。",
          "一颗颗水珠在荷叶上打滚，叶尖轻轻一低，水珠就跳进池塘。",
          "我觉得荷叶特别特别美。",
          "池塘边的石头很多。",
          "叶尖和水珠的动作写出了雨后荷叶的生机。",
        ],
        [
          "文章要表现“爸爸做事很有耐心”。",
          "我总也学不会系鞋带，爸爸把动作拆开，一遍遍慢慢教我。",
          "爸爸喜欢穿运动鞋。",
          "周日爸爸跑完了五公里。",
          "“一遍遍慢慢教”比鞋子的样式更能突出耐心。",
        ],
        [
          "这段要写“课间的操场很热闹”。",
          "跳绳声、笑声和加油声挤在一起，连树上的麻雀都探出了头。",
          "教学楼刚刷过白漆。",
          "晚上的操场空荡荡的。",
          "几种声音同时出现，读者仿佛也站在操场上。",
        ],
        [
          "介绍我家小猫的好奇心。",
          "纸箱刚放下，它就探头闻了闻，又伸爪拨了拨胶带。",
          "小猫眼睛是绿色的。",
          "小猫喜欢晒太阳。",
          "从闻到拨，写出它怎样探究新东西。",
        ],
        [
          "找回小钥匙",
          "一摸口袋，我的钥匙不见了。",
          "我沿着来路找，在花坛边看见一点银光。",
          "拨开那里的落叶，钥匙正躺在下面！",
          "“那里”指前一句的花坛边，先发现银光才去拨叶子。",
        ],
        [
          "放风筝",
          "我举着纸燕子，等一阵风来。",
          "风来了，我松开手，飞快地往前跑。",
          "线绷紧了，纸燕子飞过了树梢。",
          "从等风、松手到飞起，动作环环相扣。",
        ],
        [
          "观察毛毛虫",
          "一只小虫爬到叶子边，停了下来。",
          "它低下头，慢慢啃出一个小月牙。",
          "过了一会儿，小月牙变成了一个大缺口。",
          "抓住“小月牙”从出现到变大的变化。",
        ],
        [
          "我终于松了一口气。",
          "听见自己的名字，我才发现，手里那张报名表已经被我攥出了好几道褶。",
          "我轻松了很多，感到无比轻松。",
          "台上站着许多人。",
          "用报名表上的褶皱反衬先前的紧张，让“放松”有了分量。",
        ],
        [
          "清晨的车站很安静。",
          "站牌下没有人说话，连长椅上翻过一页报纸的沙沙声都听得清。",
          "清晨的车站一点也不吵。",
          "这座车站去年才建好。",
          "把极轻的声音写出来，能反衬四周的安静。",
        ],
        [
          "我舍不得离开母校。",
          "我把抽屉摸了一遍又一遍，明知道里面早就空了。",
          "我们马上就要离校了。",
          "离校是一件很难忘的事情。",
          "明知抽屉空了还反复去摸，动作里藏着留恋。",
        ],
        [
          "围绕“沉默的关心”，哪件事最适合详写？",
          "父亲没有叫醒趴在桌边的我，只把台灯挪远，又给我披了件外套。",
          "父亲在年会上讲了一个笑话。",
          "父亲给我讲过许多道理。",
          "细小、无声的举动同时扣住了“沉默”和“关心”。",
        ],
        [
          "中心是“合作让我们走出困境”，哪段最关键？",
          "有人稳住底座，有人重新量距离，歪斜的模型终于立起来了。",
          "模型比赛在体育馆举行。",
          "颁奖时我站在最前面。",
          "分工怎样解决困难，才是这篇文章最该细写的部分。",
        ],
        [
          "描写“老街的新变化”，哪组材料最合适？",
          "从前吱呀作响的旧木门旁，现在多了一间可以借书的街角书屋。",
          "古桥传说已经流传了很多年。",
          "我在老街上买了一盒点心。",
          "让老街的过去与今天同框，读者能够直接看出变化。",
        ],
        [
          "那张旧照片",
          "整理书柜时，一张照片从旧书里滑了出来。",
          "照片上那件打着补丁的球衣，把我带回了第一次比赛的下午。",
          "那天下午，我穿着它跑完了最后一圈。",
          "我把照片夹回书里，耳边仿佛还有当年的加油声。",
          "发现照片引出回忆，写完比赛再回到眼前。",
        ],
        [
          "云层后的光",
          "起初，厚厚的云把整座山遮得严严实实。",
          "忽然，云层裂开一道细缝。",
          "一道金光顺着那条缝落下来，点亮了山腰。",
          "没过多久，整片山坡都亮了。",
          "先有云缝，再有透过缝的光，最后从局部写到整体。",
        ],
        [
          "改变主意",
          "报名表传到手里，我在“参加”旁画了个问号。",
          "看见这个问号，同桌把上次练习的录音递给我。",
          "听完录音，我发现自己已经能流畅地读完那段绕口令了。",
          "我擦掉问号，郑重地打了个勾。",
          "问号引出录音，录音促成改变，最后的勾回应开头。",
        ],
      ],
      [
        "先选一种作文类型，再挑一个题目。也能自己出题。",
        "想想当时的画面，记下几个关键词，留住有趣的细节。",
        "把素材排排队。先写什么，接着写什么，最后怎么收尾？",
        "照着提纲，把关键词写成句子，再连成段落。",
        "读一遍作品，改一改不顺口的地方，检查标点。",
        "写人，选一件小事，让读者从动作和语言里认识这个人。",
        "记事，写清起因、经过和结果。精彩处慢慢写。",
        "写景，选好观察顺序，留心光影、颜色和声音的变化。",
        "状物，仔细观察它的样子和特点，再写写你们之间的故事。",
        "想象，给主角一个愿望，再给它一点小麻烦。",
        "应用文，先想想写给谁，再把事情说清楚。",
        "先说一说，再写几句完整的话。记得给句子加上标点。",
        "试着把内容写清楚，挑一个细节展开写。",
        "围绕一个中心选择材料。重要的地方写细些，其他地方简要写。",
        "给句子添细节，选出最能让人看到画面的一句。",
        "找一找，哪份素材和这次要写的中心最贴近？",
        "句子打乱了。按顺序点选，把故事拼起来。",
      ],
      [
        "dd0c750a48",
        "f41d53cd0d",
        "9b5d544af8",
        "b77c686e20",
        "8037ec1595",
        "85622e5efc",
        "ac607e6b1e",
        "80d1270985",
        "477ff52ec8",
        "c8764c8408",
        "eee9cda99a",
        "b092607462",
        "8f58d5e0c3",
        "d2dc27ec06",
        "a741d9fcd2",
        "0df4abda70",
        "358050e682",
      ],
      [
        ["写动作", "一听见{什么声音或消息}，{谁}就{做了什么}。", "一听见下课铃，小乐就冲出教室。"],
        ["写神态", "“{一句原话}”{谁}说着，{神情或动作}。", "“我来帮你！”小禾说着，轻轻抬起了桌角。"],
        [
          "用细节写心情",
          "{谁}嘴上说着“{一句原话}”，手却{一个小动作}。",
          "爷爷嘴上说着“别急”，手却不停地搓着衣角。",
        ],
        ["写过程", "我先{第一步}，再{第二步}。", "我先把纸折成小船，再给它画上两扇窗。"],
        [
          "写转折",
          "我正要{原来的打算}，突然，{意外的事情}。",
          "我正要收起风筝，突然，一阵大风把它托了起来。",
        ],
        [
          "给瞬间一个特写",
          "就在{关键时刻}，我听见{一个声音}，心里{真实感受}。",
          "就在接棒的那一刻，我听见有人叫我的名字，心里一下子踏实了。",
        ],
        ["写颜色和形状", "{景物}是{颜色或样子}的，像{相似的东西}。", "池塘是碧绿的，像一块翡翠。"],
        ["让视线移动", "远处，{远景}；近处，{近景}。", "远处，山峰藏在云里；近处，水珠挂在叶尖。"],
        [
          "描绘变化",
          "起初，{最初的样子}。渐渐地，{后来的样子}。",
          "起初，水面上只有一线微光。渐渐地，整条河都亮了。",
        ],
        ["写外形", "{事物}有{一个特征}，还有{另一个特征}。", "小兔有两只长耳朵，还有一条短尾巴。"],
        [
          "写观察",
          "每当{一个时刻}，{观察对象}就会{具体的动作或变化}。",
          "每当我摇一摇菜袋，雪球就会竖起耳朵。",
        ],
        [
          "比较两次发现",
          "上次观察时，{最初的发现}；这一次，{新的变化}。",
          "上次观察时，种子刚裂开一道缝；这一次，白色的小根已经向下伸了。",
        ],
        ["给主角一个心愿", "{故事主角}想要{愿望}，于是{采取的行动}。", "小雨滴想要看海，于是跳进了小溪。"],
        ["给故事添麻烦", "正当{主角正在做的事}时，{意外情况}。", "正当小猫准备开门时，门把手长出了翅膀。"],
        [
          "写出规则和代价",
          "在{想象中的地点}，只要{达成的条件}，就会{特别的结果}。",
          "在云朵城，只要说一句谎话，就会变成一团雾。",
        ],
        [
          "交代去向",
          "我和{一起出门的人}去{地点和事情}，{什么时候}回来。",
          "我和爸爸去公园散步，晚上七点回来。",
        ],
        [
          "分享消息",
          "最近，{一件事}。我特别想告诉你，{最想分享的细节}。",
          "最近，我参加了合唱队。我特别想告诉你，我已经敢站在第一排了。",
        ],
        [
          "提出具体倡议",
          "为了{希望达到的目标}，我们倡议大家{具体做法}。",
          "为了节约用水，我们倡议大家洗手后随手关紧水龙头。",
        ],
      ],
    ],
    getById = (e) => document.getElementById(e),
    R = getById("app"),
    f = getById("pop"),
    W = getById("voice"),
    T = getById("fx"),
    Me = {
      pencil: "M4 20l1-5L17 3q1-1 2 0l2 2q1 1 0 2L9 19zM15 6l4 4M14 20h7",
      flash: "M9 18h6M10 21h4M15 15c0-2 4-3 4-7a7 7 0 1 0-14 0c0 4 4 5 4 7h6zM10 9l2 2 2-2M12 11v4",
      folder: "M2 6q0-2 2-2h6l2 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2zM3 10h18",
      audio: "M3 9h4l5-5v16l-5-5H3zM16 8q3.5 4 0 8m3-12q7 8 0 16",
      mute: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6",
      down: "M6 9l6 6 6-6",
      up: "M6 15l6-6 6 6",
      arrow: "M3 12h17m-7-7 7 7-7 7",
      prev: "M20 12H4m7-7-7 7 7 7",
      check: "M4 12l5 5L20 6",
      close: "M5 5l14 14M19 5L5 19",
      book: "M12 6Q8 3 2 4v15q5-1 10 2 5-3 10-2V4q-6-1-10 2v15",
      plus: "M12 5v14M5 12h14",
      print: "M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1",
      reset: "M20 5v5h-5M4 19v-5h5M20 10A8.3 8.3 0 0 0 5 7M4 14a8.3 8.3 0 0 0 15 3",
      delete: "M3 6h18M6 7l1 14h10l1-14M9 6V3h6v3M10 10v7m4-7v7",
      copy: "M9 8h11v13H9zM15 8V3H4v13h5",
      download: "M12 3v12M6 9l6 6 6-6M4 15v5h16v-5",
      list: "M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1",
      pause: "M8 5v14m8-14v14",
      target: "M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l7-7M17 7V3l2-2v4h4l-2 2h-4Z",
      layers: "M3 7l9-5 9 5-9 5-9-5M3 12l9 5 9-5M3 17l9 5 9-5",
      star: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",
    };
  function c(e, t = 20) {
    return `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${e === "pause" ? 4 : 1.9}"><path d="${Me[e]}"/></svg>`;
  }
  const r = (e) =>
      String(e ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;"),
    l = (e, t, i = "", a = "", d = "") =>
      `<button data-do="${e}" data-i="${a}" class="${i}" ${d}>${t}</button>`,
    C = (e, t, i, a = "", d = "") => l(e, c(t, 18), "ib", a, `aria-label="${i}" title="${i}" ${d}`),
    V = (e, t = "") =>
      l(
        "play",
        c("audio", 17) + t,
        "play" + (t ? " named" : ""),
        e,
        `aria-label="播放引导　${O[e]}" title="${O[e]}"`,
      ),
    J = (e) => `<img src="./assets/g${e}.webp" alt="" width="250" height="250" draggable="false">`,
    Re = (e) => {
      const t = [...e];
      for (let i = t.length - 1; i > 0; i--) {
        const a = Math.floor(Math.random() * (i + 1));
        [t[a], t[i]] = [t[i], t[a]];
      }
      return t;
    },
    Ve = ["写作训练", "专项练习", "我的作品"],
    je = ["选题立意", "收集素材", "搭建提纲", "连段成文", "修改定稿"],
    $ = ["一二年级", "三四年级", "五六年级"],
    de = ["句子变生动", "挑出好素材", "段落排排队"],
    ce = "tbl.scribble.2026.1",
    o = {
      grade: 1,
      muted: false,
      list: [],
      active: "",
      scores: [],
    };
  try {
    let e = JSON.parse(localStorage.getItem(ce));
    e && Array.isArray(e.list) && Object.assign(o, e);
  } catch {}
  function I(e = 0) {
    return {
      uid: "",
      band: o.grade,
      g: e,
      t: 0,
      title: "",
      focus: "",
      notes: ["", "", "", "", ""],
      outline: [],
      body: "",
      checks: [],
      stage: 0,
      final: false,
      updated: 0,
    };
  }
  let s = o.list.find((e) => e.uid === o.active) || I(),
    Y = 0,
    v = null,
    le,
    b = null,
    K = -1,
    N = true,
    j = 0,
    Q = null;
  o.grade = s.band;
  const g = () => q[s.g],
    re = () => g().topics[s.band][s.t],
    X = () => {
      var e;
      return s.title.trim() || ((e = re()) == null ? undefined : e[0]) || "";
    },
    ue = () => {
      var e;
      return ((e = re()) == null ? undefined : e[1]) || g().hint;
    },
    G = () => $[o.grade],
    D = (e) => Array.from(e.replace(/[\s，。！？、；：“”‘’（）【】《》…—,.!?;:"'()]/gu, "")).length,
    y = (e) => o.list.find((t) => t.uid === e),
    Z = (e) =>
      e
        .split(/\r?\n/)
        .map((t) => t.trim())
        .filter(Boolean);
  const _ = () =>
      s.band === 0
        ? [0, 1, 2]
        : s.band === 1
          ? [0, 1, 3, 2]
          : s.g === 2
            ? [0, 4, 1, 3, 2]
            : s.g === 4
              ? [0, 4, 1, 3, 2]
              : [0, 1, 3, 4, 2],
    B = () => (s.band === 0 ? ["选个题目", "找找素材", "排排顺序", "写几句话", "读读改改"] : je);
  function m(e) {
    getById("toast").textContent = e;
    getById("toast").classList.add("on");
    clearTimeout(le);
    le = setTimeout(() => getById("toast").classList.remove("on"), 2400);
  }
  function k() {
    try {
      localStorage.setItem(ce, JSON.stringify(o));
      N = true;
    } catch {
      N && m("浏览器无法保存，请导出作品留存。");
      N = false;
    }
  }
  function w(e = true) {
    s.uid ||
      ((s.uid = Date.now().toString(36) + Math.random().toString(36).slice(2, 7)),
      (s.updated = Date.now()),
      o.list.unshift(s));
    o.active = s.uid;
    e && ((s.updated = Date.now()), (s.final = false));
    k();
    getById("saved") && (getById("saved").textContent = pe());
  }
  function pe() {
    return N ? (s.final ? "已定稿" : "已存到本机") : "仅本次可用，请导出";
  }
  function M(e) {
    o.muted || ((T.src = "./audio/" + e + ".mp3"), (T.volume = 0.32), T.play().catch(() => {}));
  }
  function ee() {
    document.querySelectorAll("[data-do=play]").forEach((e) => {
      let t = +e.dataset.i === K;
      e.classList.toggle("speaking", t);
      e.setAttribute("aria-pressed", String(t));
      e.querySelector("svg").outerHTML = c(t ? "pause" : "audio", 17);
    });
  }
  function x() {
    W.pause();
    K = -1;
    ee();
  }
  function Ye(e) {
    const t = K === e;
    x();
    !t &&
      ((K = e),
      ee(),
      (W.src = "./audio/" + ke[e] + ".mp3"),
      W.play().catch((i) => {
        i.name !== "AbortError" && (x(), m("音频无法播放，请检查网页文件。"));
      }));
  }
  W.onended = x;
  window.addEventListener("pagehide", x);
  function H() {
    f.open && (f.close ? f.close() : f.removeAttribute("open"));
    f.innerHTML = "";
    Q = null;
    x();
  }
  function E(e, t) {
    x();
    f.innerHTML = `<div class="dlgtitle"><h2 id="dlgTitle">${r(e)}</h2>${C("close", "close", "关闭")}</div>${t}`;
    f.open || (f.showModal ? f.showModal() : f.setAttribute("open", ""));
    f.scrollTop = 0;
  }
  function L(e, t, i, a = "确定") {
    E(
      e,
      `<p>${r(t)}</p><div class="flex end">${l("close", "取消", "light")}${l("confirm", a, "primary")}</div>`,
    );
    Q = i;
  }
  function fe() {
    getById("band").value = o.grade;
    getById("sound").innerHTML = c(o.muted ? "mute" : "audio", 21);
    getById("sound").title = o.muted ? "打开操作音效" : "关闭操作音效";
    getById("sound").setAttribute("aria-pressed", String(!o.muted));
    getById("tabs").innerHTML = Ve.map((t, i) =>
      l(
        "nav",
        c(["pencil", "flash", "folder"][i], 19) + t,
        i === Y ? "active" : "",
        i,
        i === Y ? 'aria-current="page"' : "",
      ),
    ).join("");
    const e = Y === 0 && s.stage === 0;
    getById("hero").hidden = !e;
    getById("greeting").innerHTML = e
      ? `<h1>作文<span>构建</span>训练</h1><p>从一个小点子，<wbr>写成一篇好作文。</p>${V(11 + o.grade, "听写作提示")}`
      : "";
  }
  function he() {
    return `<nav class="trail" aria-label="写作步骤">${B()
      .map((e, t) =>
        l(
          "step",
          `<i>${t < s.stage ? c("check", 18) : t + 1}</i>${e}`,
          t === s.stage ? "current" : t < s.stage ? "past" : "",
          t,
          t === s.stage ? 'aria-current="step"' : "",
        ),
      )
      .join("<hr>")}</nav>`;
  }
  function F(e, t = "pencil", i = "") {
    return `<div class="section"><h2>${c(t, 21)}${r(e)}</h2>${i}</div>`;
  }
  const ve = (e) => l("step", e + c("arrow", 19), "primary", s.stage + 1),
    qe = () => l("step", c("prev", 18) + "上一步", "light", s.stage - 1);
  function me() {
    return `<div class="workspace home">
 <section class="panel types">${F("选择作文类型", "layers", V(0, "听步骤"))}
 <div class="typeset">${q.map((e, t) => l("genre", `${J(t)}<b>${e.name}</b><small>${e.desc}</small><i>${c("check", 16)}</i>`, "kind k" + t + (t === s.g ? " picked" : ""), t, `aria-pressed="${t === s.g}"`)).join("")}</div></section>
 <section class="panel topics">${F("选一个题目", "pencil", V(s.g + 5, "听技巧"))}
 <div class="choices">${[...g().topics[s.band], ["自己出题"]].map(([e], t) => l("topic", `<i></i>${e}`, s.t === t ? "choice checked" : "choice", t, `aria-pressed="${s.t === t}"`)).join("")}</div>
 ${s.t === 3 ? `<input class="entry" id="custom" aria-label="自拟题目" maxlength="65" value="${r(s.title)}" placeholder="写下自己的题目">` : ""}
 <div class="idea">${c("flash", 19)}<span>${ue()}</span></div>
 ${ve(s.band ? "下一步，收集素材" : "下一步，找找素材")}</section></div>`;
  }
  function te(e) {
    const t = g().fields[e].slice();
    s.g === 5 &&
      (!s.band && e === 0 && (t[2] = "妈妈："),
      !s.band && e === 1 && (t[2] = "我和爸爸去楼下散步，七点回来。"),
      s.band === 2 &&
        (e === 0 && (t[2] = "亲爱的同学们："),
        e === 1 &&
          t.splice(
            0,
            3,
            "提出的理由",
            "你发现了什么情况？为什么要提出倡议？",
            "图书角里，几本故事书卷起了角。",
          ),
        e === 3 &&
          t.splice(0, 3, "具体行动", "列出大家可以做的两三件事情。", "读书时使用书签，还书时按标签摆放。")));
    return t;
  }
  function Je() {
    return `<div class="fields"><label class="field focus"><b>${s.band === 0 ? "我想写什么？" : "我最想表达的意思"}</b><small>${ue()}</small><input id="focus" maxlength="180" value="${r(s.focus)}" placeholder="用一句话写下自己的想法"></label>
 ${_()
   .map((e, t) => {
     let [i, a, d] = te(e);
     return `<label class="field"><b><i>${t + 1}</i>${i}</b><small>${a}</small><textarea data-note="${e}" rows="2" placeholder="例如，${d}">${r(s.notes[e])}</textarea></label>`;
   })
   .join("")}</div>`;
  }
  function Ee() {
    s.outline.length ||
      (s.outline = _().map((e) => ({
        k: e,
        label: g().steps[e],
        text: s.notes[e],
        from: s.notes[e],
      })));
  }
  function Ce() {
    return `<p class="explain">${ge() ? "素材已经放到对应位置。" : "可以直接写提纲，也可以回到上一步收集素材。"}用箭头调整顺序，想一想哪一处要写得更详细。</p><div class="outline">
 ${s.outline
   .map(
     (
       t,
       i,
     ) => `<section class="block"><div class="flex"><i>${i + 1}</i><input aria-label="第${i + 1}部分小标题" data-label="${i}" maxlength="40" value="${r(t.label)}"><div class="tools">${C("up", "up", "向上移", i, i ? "" : "disabled")}${C("down", "down", "向下移", i, i === s.outline.length - 1 ? "disabled" : "")}${C("remove", "delete", "移除这一部分", i, s.outline.length <= 1 ? "disabled" : "")}</div></div>
 <textarea rows="2" data-block="${i}" aria-label="第${i + 1}部分内容" placeholder="${t.k === -1 ? "打算写些什么？" : te(t.k)[1]}">${r(t.text)}</textarea>
 ${t.k >= 0 && s.notes[t.k] && t.from !== s.notes[t.k] ? l("update", "用新素材更新这一段", "text", i) : ""}</section>`,
   )
   .join("")}</div>
 ${l("add", c("plus", 18) + "加一部分", "dashed")}`;
  }
  function ge() {
    return s.outline
      .map((e) => e.text.trim())
      .filter(Boolean)
      .join(
        s.band === 0 && s.g !== 5
          ? ""
          : `
`,
      );
  }
  function Le() {
    const e = s.stage,
      t = g();
    return `<aside class="panel coach"><div class="coachhead">${J(s.g)}<div><b>${t.name}小窍门</b>${V(5 + s.g)}</div></div>
 <p>${e === 1 ? t.hint : O[s.g + 5]}</p>
 ${s.focus.trim() && e > 1 ? `<h3>我的中心</h3><p>${r(s.focus)}</p>` : ""}
 ${
   e === 2
     ? `<h3>我的素材</h3>${
         _()
           .filter((i) => s.notes[i])
           .map((i) => `<p><strong>${te(i)[0]}</strong>　${r(s.notes[i])}</p>`)
           .join("") || "<p>上一步记录的素材会显示在这里。</p>"
       }`
     : ""
 }
 ${e >= 3 ? `<h3>我的提纲</h3><ol>${s.outline.map((i) => `<li><b>${r(i.label)}</b>${r(i.text)}</li>`).join("")}</ol>` : ""}
 <div class="coachfoot">${l("example", c("book", 17) + "读一篇示例", "light")}${e === 3 ? l("step", "调整提纲", "text", 2) : ""}</div></aside>`;
  }
  function Oe() {
    const [e, ...t] = ye[s.band * 6 + s.g];
    E(
      "写作示例",
      `<div class="gradeNote">${G()} · ${g().name}　${g().desc}</div><div class="sample ${s.g === 5 ? "letter" : ""}"><h2>${e}</h2>${t.map((i) => `<p>${i}</p>`).join("")}</div><div class="idea">${c("flash")}${g().ask}</div>${l("close", "回到自己的作文", "primary whole")}`,
    );
  }
  function we() {
    let e = s.body.trim(),
      t = Z(e),
      i = [];
    if (!e) return "写下第一句话，就能看到检查提示。";
    const a = /[。！？.!?…：:；;”’」』））》]$/;
    if (
      (s.g !== 5 &&
        t.some((d) => !a.test(d)) &&
        i.push("有段落末尾没有句号、问号或感叹号，读一读是否需要补上。"),
      /[，。！？；：、,.?!]{2,}/.test(e) && i.push("发现连在一起的标点，看看是不是多按了一次。"),
      /[“”]|[《》]|[（）]/.test(e))
    )
      for (const [d, h] of [
        ["“", "”"],
        ["《", "》"],
        ["（", "）"],
      ])
        e.split(d).length !== e.split(h).length && i.push("检查一下" + d + " " + h + "是否成对。");
    s.band > 0 && t.length < 2 && D(e) > 80 && i.push("试着在时间、地点或内容变化时另起一段。");
    s.band > 0 &&
      e.split(/[。！？.!?]/).some((d) => D(d) > 65) &&
      i.push("有一句话比较长，可以试着拆成两句。");
    s.g === 5 && t.length < 3 && i.push("称呼、正文、署名和日期分行写了吗？");
    i.length || i.push("未发现明显的格式问题。再读一遍，看看内容是否扣题。");
    return i.map((d) => `<p>${d}</p>`).join("");
  }
  function be() {
    let e = Z(s.body).length;
    return D(s.body) + " 字 · " + e + (s.g === 5 ? " 行" : " 段");
  }
  let S = 0;
  function De() {
    const [e, t, i] = ze[s.g * 3 + s.band];
    S = getById("body").selectionEnd;
    const a = t.split(/[{}]/);
    E(
      "搭句子 · " + e,
      `<p class="gradeNote">想想自己的题目，把空白处填完整。</p><div class="pattern">${a.map((u, z) => (z % 2 ? `<input class="piece" placeholder="${u}" aria-label="${u}" maxlength="100" autocomplete="off">` : u)).join("")}</div>
 <div class="idea">${c("flash", 18)}<span>例句　${i}</span></div>
 <b>我的句子</b><p id="preview"></p><div class="flex end">${l("close", "取消", "light")}${l("place", "插入正文", "primary", "", "disabled")}</div>`,
    );
    const d = [...f.querySelectorAll(".piece")];
    function h() {
      const u = d.map((z) => z.value.trim());
      getById("preview").textContent = a.map((z, ie) => (ie % 2 ? u[(ie - 1) / 2] || "______" : z)).join("");
      f.querySelector("[data-do=place]").disabled = u.some((z) => !z);
    }
    d.forEach((u) => (u.oninput = h));
    h();
  }
  function He() {
    const e = getById("preview").textContent;
    H();
    let t = getById("body");
    t.setRangeText(e, S, S, "end");
    t.dispatchEvent(
      new Event("input", {
        bubbles: true,
      }),
    );
    t.focus();
    m("已经插入正文");
  }
  function Ae() {
    const e = s.stage === 4;
    return `<div class="compose"><input type="text" aria-label="作文标题" maxlength="65" id="headline" value="${r(X())}" placeholder="给文章起个题目">
 <div class="writingbar">${e ? "<b>边读边修改</b>" : l("insert", c("list", 17) + "用提纲起稿", "text") + l("sentence", c("pencil", 16) + "搭句子", "text")}${b !== null ? l("undo", c("reset", 16) + "撤回起稿", "text") : ""}<span id="count">${be()}</span></div>
 <textarea aria-label="作文正文" id="body" rows="9" placeholder="${s.band === 0 ? "先把想说的话念一遍，再写下来吧。" : "想想你最想写的那个画面，从第一句话开始吧。换段时按回车。"}">${r(s.body)}</textarea>
 ${e ? `<div class="audit"><b>标点和分段提醒</b><div id="reviewTips">${we()}</div></div><h3>我的检查单</h3><div class="checks">${[...g().check.slice(0, 2 + s.band), "我读了一遍，改好了错字和标点。"].map((t, i) => `<label><input type="checkbox" data-check="${i}" ${s.checks[i] ? "checked" : ""}>${t}</label>`).join("")}</div>` : ""}</div>`;
  }
  function Ie() {
    const e = s.stage,
      t = e < 4 ? ve("下一步，" + B()[e + 1]) : l("finish", c("check", 18) + "保存定稿", "primary");
    return `<div class="workbar"><div><span>${G()} · ${g().name}</span><strong id="wtitle">${r(X() || "未命名作文")}</strong></div><div><small id="saved">${pe()}</small>${l("new", c("plus", 16) + "新建", "light")}</div></div>
 <div class="workspace edit"><section class="panel">
 ${F(B()[e], ["target", "flash", "layers", "pencil", "check"][e], V(e, "听步骤"))}
 ${e === 1 ? Je() : e === 2 ? Ce() : Ae()}
 <div class="flex between actions">${qe()}${t}</div>
 </section>${Le()}</div>`;
  }
  function Xe(e) {
    var t, i;
    if (!(e === 0 && s.stage === 0)) {
      if (e > 0 && !X()) {
        (t = getById("custom")) == null || t.focus();
        (i = getById("headline")) == null || i.focus();
        m("先写一个题目吧");
        return;
      }
      if (e > 0 && s.t === 3 && !s.title.trim()) {
        m("给文章起个题目吧");
        return;
      }
      if ((e >= 2 && Ee(), e === 4 && !s.body.trim())) {
        if ((m("先写几句话，再来修改吧"), s.stage === 3)) {
          getById("body").focus();
          return;
        }
        e = 3;
      }
      s.stage = e;
      b = null;
      (s.uid || e > 0) && w(false);
      M("tap");
      p();
    }
  }
  function ae(e) {
    const t = s.notes.some(Boolean) || s.body || s.outline.some((i) => i.text) || s.focus || s.title.trim();
    s.uid && t
      ? L(
          "另起一篇作文",
          "当前内容会保留在“我的作品”里，新题目将使用一份空白草稿。",
          () => {
            s = I(s.g);
            e();
            o.active = "";
            k();
            p(false);
            s.t === 3 && getById("custom").focus();
          },
          "保留原稿并新建",
        )
      : (e(), s.uid && w(), (R.innerHTML = he() + me()), s.t === 3 && getById("custom").focus(), x());
  }
  function Ge() {
    const e = ge();
    if (!e) {
      m("提纲还没有内容，可以先去写提纲。");
      return;
    }
    if (s.body.trim() === e) {
      m("提纲内容已在草稿中。");
      return;
    }
    const t = () => {
      b = s.body;
      s.body = e;
      s.checks = [];
      w();
      p(false);
      getById("body").focus();
    };
    s.body.trim()
      ? L("用提纲重新起稿？", "正文将替换为当前提纲的内容。可以在本页撤回这次起稿。", t, "使用提纲")
      : t();
  }
  function Te() {
    if (!X() || !s.body.trim()) {
      m("请写好标题和正文。");
      return;
    }
    s.stage = 4;
    s.final = true;
    s.updated = Date.now();
    w(false);
    M("crown");
    xe(s.uid);
  }
  function xe(e) {
    var a;
    const t = y(e),
      i = t.title.trim() || ((a = q[t.g].topics[t.band][t.t]) == null ? undefined : a[0]) || "未命名作文";
    E(
      t.final ? "作品已定稿" : "预览草稿",
      `<div class="gradeNote">${$[t.band]} · ${q[t.g].name}　${D(t.body)} 字</div>
 <div class="sample own ${t.g === 5 ? "letter" : ""}"><h2>${r(i)}</h2>${
   Z(t.body)
     .map((d) => `<p>${r(d)}</p>`)
     .join("") || "<p>正文还没开始写。</p>"
 }</div>
 <div class="flex wrapline">${l("download", c("download", 17) + "导出文本", "primary", e)}${l("print", c("print", 17) + "打印", "light", e)}${l("copy", c("copy", 17) + "复制", "light", e)}</div>
 <div class="flex between">${l("open", "继续编辑", "text", e)}${l("new", c("plus", 16) + "再写一篇", "text")}</div>`,
    );
  }
  const A = (e) => {
    var t;
    return e.title.trim() || ((t = q[e.g].topics[e.band][e.t]) == null ? undefined : t[0]) || "未命名作文";
  };
  function P(e) {
    const t = y(e);
    let i = t.body.trim()
      ? t.body
      : [t.focus, ...(t.outline.length ? t.outline.map((a) => a.text) : t.notes)].filter(Boolean).join(`
`);
    return (
      A(t) +
      `

` +
      i
    );
  }
  function Ne(e) {
    const t = document.createElement("a"),
      i = URL.createObjectURL(
        new Blob(["\uFEFF" + P(e)], {
          type: "text/plain;charset=utf-8",
        }),
      );
    t.href = i;
    t.download = A(y(e)).replace(/[\/\\:*?"<>|]/g, "-") + ".txt";
    document.body.append(t);
    t.click();
    t.remove();
    setTimeout(() => URL.revokeObjectURL(i), 5e3);
  }
  async function We(e) {
    try {
      await navigator.clipboard.writeText(P(e));
      m("已复制作品");
    } catch {
      E(
        "复制作品",
        `<textarea rows="10" id="tocopy" readonly>${r(P(e))}</textarea><p>请长按选中文字，使用浏览器的复制功能。</p>`,
      );
      getById("tocopy").select();
    }
  }
  function Ke() {
    const e = o.list
      .filter((t) => !j || (j === 1 ? !t.final : t.final))
      .slice()
      .sort((t, i) => i.updated - t.updated);
    return `<div class="pageTitle"><div><h1>我的作品</h1><p>作品保存在这个浏览器里。更换设备或清理缓存前，请先导出。</p></div>${l("new", c("plus", 20) + "新建作文", "primary")}</div>
 <div class="filters">${["全部", "草稿", "已定稿"].map((t, i) => l("filter", t, j === i ? "active" : "", i)).join("")}</div>
 ${e.length ? `<div class="archive">${e.map((t) => `<section class="panel work"><div class="flex between"><div class="flex">${J(t.g)}<div><small>${$[t.band]} · ${q[t.g].name} · ${t.final ? "已定稿" : "草稿"}</small><h2>${r(A(t))}</h2></div></div>${C("delete", "delete", "删除作品", t.uid)}</div><p>${r(t.body || t.focus || t.notes.find(Boolean) || "从提纲开始，一步一步写。")}</p><small>${new Date(t.updated).toLocaleDateString("zh-CN")}　${D(t.body)} 字</small><div class="flex end">${t.body.trim() ? l("preview", "预览与导出", "light", t.uid) : l("download", "导出素材", "light", t.uid)}${l("open", t.final ? "修改作品" : "继续写作", "primary", t.uid)}</div></section>`).join("")}</div>` : `<div class="panel empty">${J(5)}<h2>${j ? "这里暂时没有作品" : "第一篇作文，等你来写"}</h2>${l("nav", "去写作" + c("arrow", 17), "primary", 0)}</div>`}`;
  }
  function Fe() {
    return v
      ? Qe()
      : `<div class="pageTitle"><div><h1>专项练习</h1><p>${G()} · 每组 3 题，练一练，再把方法用进作文里。</p></div></div>
 <div class="drills">${de
   .map((e, t) => {
     let i = [0, 1, 2].filter((a) => o.scores.includes(o.grade * 9 + t * 3 + a)).length;
     return `<section class="panel drill">${J([3, 1, 4][t])}<h2>${e}</h2><p>${O[14 + t]}</p><div class="flex between"><small>已答对 ${i} / 3 题</small>${V(14 + t)}</div>${l("quiz", i === 3 ? "再练一轮" : "开始练习", "primary whole", t)}</section>`;
   })
   .join("")}</div>`;
  }
  function ne() {
    const e = v;
    e.index = o.grade * 9 + e.type * 3 + e.pos;
    e.answers = U[e.index].slice(1, -1);
    let t = e.answers.map((i, a) => a);
    do e.order = Re(t);
    while (e.type === 2 && e.order.every((i, a) => i === a));
    e.choice = [];
    e.marked = false;
  }
  function Qe() {
    let e = v,
      [t] = U[e.index],
      i = e.type === 2;
    if (e.pos >= 3)
      return `<div class="panel result">${J([3, 1, 4][e.type])}<h1>${e.good === 3 ? "全部答对啦！" : "练习完成"}</h1><p>本轮答对 ${e.good} / 3 题。${e.good < 3 ? "再练一遍，留意每题的解析。" : "现在试着把方法用到作文中。"}</p><div class="flex center">${l("quiz", "再练一轮", "light", e.type)}${l("nav", "去写作", "primary", 0)}</div>${l("nav", "返回专项练习", "text", 1)}</div>`;
    const a = i ? e.choice.every((d, h) => e.order[d] === h) : e.order[e.choice[0]] === 0;
    return `<section class="panel quiz">${F(de[e.type], "flash", V(e.type + 14, "听题意"))}
 <div class="flex between"><small>${G()}</small><small>第 ${e.pos + 1} / 3 题</small></div>
 <h3>${t}</h3><p>${O[e.type + 14]}</p>
 <div class="answers">${e.order
   .map((d, h) => {
     let u = e.choice.indexOf(h);
     return l(
       "answer",
       `<i>${i ? (u < 0 ? "·" : u + 1) : "ABC"[h]}</i>${e.answers[d]}`,
       "option " +
         (u >= 0 ? "on " : "") +
         (e.marked
           ? i
             ? u === d
               ? "correct"
               : "wrong"
             : d === 0
               ? "correct"
               : u === 0
                 ? "wrong"
                 : ""
           : ""),
       h,
       e.marked ? "disabled" : "",
     );
   })
   .join("")}</div>
 ${e.marked ? `<div class="feedback"><b>${a ? "答对了！" : "看看这个思路"}</b>${i && !a ? "<p>推荐顺序：" + e.answers.join("") + "</p>" : ""}<p>${U[e.index].at(-1)}</p></div>` : ""}
 <div class="flex between actions">${l("nav", c("prev", 17) + "返回练习", "text", 1)}
 ${e.marked ? l("qnext", e.pos === 2 ? "查看成绩" : "下一题", "primary") : `<div class="flex">${i ? l("clear", "重排", "light") : ""}${l("judge", "提交答案", "primary")}</div>`}</div></section>`;
  }
  function Ze() {
    let e = v;
    if (e.choice.length !== (e.type === 2 ? e.order.length : 1)) {
      m("请先完成选择。");
      return;
    }
    e.marked = true;
    let t = e.choice.every((i, a) => e.order[i] === a);
    t && (e.good++, o.scores.includes(e.index) || o.scores.push(e.index), k());
    M(t ? "star" : "retry");
    p(false);
    document.querySelector(".feedback").scrollIntoView({
      block: "nearest",
    });
  }
  function p(e = true) {
    x();
    fe();
    R.innerHTML = Y === 0 ? he() + (s.stage ? Ie() : me()) : Y === 1 ? Fe() : Ke();
    e && window.scrollTo(0, 0);
  }
  function se(e) {
    H();
    v = null;
    j = 0;
    Y = e;
    p();
  }
  function Ue(e) {
    s = y(e);
    o.grade = s.band;
    o.active = e;
    b = null;
    k();
    se(0);
  }
  function Be(e = 0) {
    s = I(e);
    o.active = "";
    b = null;
    k();
    se(0);
  }
  function oe(e, t) {
    let i = e + t;
    i < 0 ||
      i >= s.outline.length ||
      (([s.outline[e], s.outline[i]] = [s.outline[i], s.outline[e]]),
      w(),
      p(false),
      R.querySelectorAll(".block")[i].scrollIntoView({
        block: "nearest",
      }));
  }
  function Se() {
    E(
      "使用说明",
      `<p>选好年级，挑选一个题目或自己出题。跟着五个步骤记录想法、调整提纲、完成正文，再逐项检查。需要时可以直接点步骤切换。</p><p>提纲会带入素材。改过的段落会保留，你可以自己决定是否用新素材替换。点击“用提纲起稿”把内容放进正文。</p><p>“听步骤”和小喇叭播放预先录制的语音。顶部声音按钮只控制操作音效。专项练习按年级切换。检查功能只提供简单的标点和分段提醒。</p><p>作品只保存在当前浏览器。建议定期导出文本，尤其是使用共用设备或隐私浏览时。定稿后可从“我的作品”继续编辑或打印。</p>${l("close", "知道了", "primary whole")}`,
    );
  }
  const Pe = {
    nav: se,
    sound: () => {
      o.muted = !o.muted;
      T.pause();
      k();
      fe();
      ee();
      M("tap");
      m(o.muted ? "操作音效已关闭，点读仍可用" : "操作音效已开启");
    },
    play: Ye,
    step: Xe,
    help: Se,
    example: Oe,
    insert: Ge,
    close: H,
    sentence: De,
    place: He,
    confirm: () => {
      let e = Q;
      H();
      e && e();
    },
    genre: (e) => {
      s.g !== e &&
        ae(() => {
          s.g = e;
          s.t = 0;
          s.title = "";
          M("tap");
        });
    },
    topic: (e) => {
      s.t !== e
        ? ae(() => {
            s.t = e;
            s.title = "";
            M("tap");
          })
        : e === 3 && getById("custom").focus();
    },
    up: (e) => oe(e, -1),
    down: (e) => oe(e, 1),
    add: () => {
      s.outline.push({
        label: "补充内容",
        k: -1,
        from: "",
        text: "",
      });
      w();
      p(false);
      let e = R.querySelectorAll("[data-label]");
      e[e.length - 1].select();
    },
    remove: (e) => {
      let t = () => {
        s.outline.splice(e, 1);
        w();
        p(false);
      };
      s.outline[e].text ? L("移除这部分提纲？", "原始素材和正文会保留。", t, "移除") : t();
    },
    update: (e) => {
      let t = s.outline[e];
      L(
        "更新这段提纲？",
        "将替换为刚刚修改的素材，正文保持原样。",
        () => {
          t.from = t.text = s.notes[t.k];
          w();
          p(false);
        },
        "更新",
      );
    },
    undo: () => {
      s.body = b;
      b = null;
      w();
      p(false);
    },
    finish: Te,
    download: Ne,
    copy: We,
    print: (e) => {
      getById("printout").innerHTML = `<h1>${r(A(y(e)))}</h1><div class="${y(e).g === 5 ? "letter" : ""}">${Z(
        y(e).body,
      )
        .map((t) => `<p>${r(t)}</p>`)
        .join("")}</div>`;
      window.print();
    },
    preview: xe,
    open: Ue,
    new: () => Be(),
    filter: (e) => {
      j = e;
      p(false);
    },
    delete: (e) =>
      L(
        "删除作品？",
        "《" + A(y(e)) + "》会从这个浏览器中移除，删除后无法找回。",
        () => {
          o.list = o.list.filter((t) => t.uid !== e);
          e === s.uid && ((s = I()), (o.active = ""));
          k();
          p(false);
        },
        "删除作品",
      ),
    quiz: (e) => {
      v = {
        type: e,
        pos: 0,
        good: 0,
      };
      ne();
      p();
    },
    answer: (e) => {
      if (v.type === 2) {
        let t = v.choice;
        t.includes(e) ? t.splice(t.indexOf(e), 1) : t.push(e);
      } else v.choice = [e];
      p(false);
    },
    clear: () => {
      v.choice = [];
      p(false);
    },
    judge: Ze,
    qnext: () => {
      v.pos++;
      v.pos < 3 ? ne() : v.good === 3 && M("crown");
      p();
    },
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-do]");
    if (!t || t.disabled) return;
    const i = t.dataset.i;
    Pe[t.dataset.do](i && /^\d+$/.test(i) ? +i : i);
  });
  getById("band").addEventListener("change", (e) => {
    let t = Number(e.target.value);
    if (o.grade === t) return;
    o.grade = t;
    const i = s.uid;
    s = I(s.g);
    o.active = "";
    b = null;
    v = null;
    k();
    p();
    m(G() + (i ? " · 原稿已保留在我的作品" : " · 已切换写作难度"));
  });
  R.addEventListener("input", (e) => {
    var d;
    const t = e.target,
      i = t.dataset,
      a = t.value;
    if (t.id === "custom") s.title = a;
    else if (t.id === "focus") s.focus = a;
    else if (t.id === "headline")
      ((s.t = 3), (s.title = a), (getById("wtitle").textContent = X() || "未命名作文"));
    else if (t.id === "body")
      ((s.body = a),
        b !== null && ((b = null), (d = R.querySelector("[data-do=undo]")) == null || d.remove()),
        (getById("count").textContent = be()),
        getById("reviewTips") && (getById("reviewTips").innerHTML = we()),
        s.checks.some(Boolean) &&
          ((s.checks = []), R.querySelectorAll("[data-check]").forEach((h) => (h.checked = false))));
    else if (i.note !== undefined) {
      let h = +i.note;
      s.notes[h] = a;
      for (const u of s.outline) u.k === h && u.text === u.from && (u.from = u.text = a);
    } else if (i.label !== undefined) s.outline[+i.label].label = a;
    else if (i.block !== undefined) s.outline[+i.block].text = a;
    else if (i.check !== undefined) s.checks[+i.check] = t.checked;
    else return;
    w();
  });
  f.addEventListener("click", (e) => {
    if (e.target === f) {
      let t = f.getBoundingClientRect();
      (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && H();
    }
  });
  f.addEventListener("cancel", () => {
    Q = null;
    x();
  });
  getById("grade").insertAdjacentHTML("beforeend", c("down", 15));
  p();
})();
