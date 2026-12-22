(() => {
  const O = (i) => document.querySelector(i),
    j = (i) => Array.from(document.querySelectorAll(i)),
    [r, ne] = [
      [
        {
          name: "写人作文",
          keys: "人物 特点 外貌 语言 神态 动作 性格 老师 同学 细节",
          points: [
            ["抓住特点", "先选一个特点，比如耐心、风趣或细心。"],
            ["选好事例", "选一件最能看出这个特点的小事，把关键一刻写细。"],
            ["写活人物", "记下他说的一句话、做的一个动作，留意当时的神情。"],
          ],
          tip: "盖住文中的“他很细心”，读者还能从小事里看出他细心吗？如果能，你就把人写活了。",
          hints: [
            "谁让你印象深刻？你们是什么关系？",
            "哪件小事最能看出这个特点？记下动作和一句原话。",
            "这个人带给你什么变化？试着用一个小细节收尾。",
          ],
          check: [
            "我写清了人物最突出的特点。",
            "我写了一件能表现这个特点的小事。",
            "我用动作、语言或神态写出了人物的样子。",
          ],
          chal: [
            "她很关心我。",
            "哪一句能让人从动作中看出老师的关心？",
            "她把我的湿袖口往上折了两道，又把自己的手帕塞进我手心。",
            "她是一位非常非常关心学生的好老师。",
            "她穿着一件浅蓝色的外套，戴着一副眼镜。",
            "“折了两道”“塞进手心”能让读者看到她是怎样关心人的。",
          ],
          model: {
            title: "我的老师",
            short: "我的老师",
            body: [
              "陈老师的蓝围裙上有一块洗不掉的黄颜料。我们问她怎么不换一条，她低头瞧了瞧，说：“好好的一颗小太阳，为什么要换掉？”",
              "我原以为她只是爱开玩笑。直到那节美术课，我才知道，她还真有把污点变成太阳的本事。",
              "那天我画了一艘小船。就差给帆描边了，笔尖却掉下一大滴黑墨，正落在浅蓝的天空里。我赶紧拿纸去擦。糟了，黑点拖出一条长尾巴，像只踩扁了的虫子。我把画纸揉起一角，悄悄去抽第二张。",
              "一只沾着白颜料的手轻轻按住了纸角。“先别忙。”陈老师弯下腰，把画转过来，又转过去。她眯起一只眼睛，食指在半空绕了个圈。“这么大的海，只有一艘小船，船上的人会不会有点寂寞？”",
              "我盯着那条黑尾巴。咦，添一边翅膀，再点一个尖嘴，不就是一只燕子吗？我蘸了点墨，又在它旁边添了两只小的。陈老师一句也没催，一直等到三只燕子全飞起来，才把画纸的角抚平。",
              "现在，每回不小心画错一笔，我都把纸转个方向瞧瞧。说不定，那里正藏着一颗小太阳呢。",
            ],
            focus: 3,
            notes: [
              "开头",
              "蓝围裙上的黄颜料是一个小谜题。读者会想，这位老师为什么舍不得换围裙？",
              "特写",
              "按住纸角、转动画纸、眯眼提问，老师没有直接替“我”改画，她的耐心藏在动作里。",
              "结尾",
              "“小太阳”再次出现，还写出“我”学会了换个角度看问题。",
            ],
          },
          topics: [
            [
              "我的老师",
              "选一件课堂上或课间的小事，写一位给你留下深刻印象的老师。把最能表现老师特点的动作或话语写具体。",
              "想想那一刻，老师的手在做什么，眼睛在看哪里。",
            ],
            [
              "我们班的热心人",
              "班里有一位爱帮助别人的同学。请写清他在什么时候发现了谁的难处，又是怎样帮忙的。",
              "少写几件好事，把最能体现热心的一次写透。",
            ],
            [
              "家里的“变色龙”",
              "选一位家人，写他在不同情境中表现出的两种模样，让读者从反差中认识他。",
              "同一双眼睛，高兴和严肃时有什么不同？",
            ],
            [
              "那位陌生人",
              "写一位只见过一两次却让你记住的人。交代相遇的场景，写清你为什么一直记得他。",
              "不必知道姓名，可以用当时留意到的一个细节来称呼他。",
            ],
          ],
        },
        {
          name: "记事作文",
          keys: "叙事 经历 活动 经过 转折 顺序 起因 心理 第一次 成长",
          points: [
            ["交代起因", "谁在什么情况下，要做什么？开头一两句就能说清。"],
            ["放慢经过", "遇到麻烦时，把动作、心里的想法和周围的声音写出来。"],
            ["写清变化", "结果怎样？把事情前后的心情放在一起比一比。"],
          ],
          tip: "给最重要的十秒钟多留几行。试着把“我试了几次”换成最难的那一次，你做了哪几个动作？",
          hints: [
            "故事从哪件事开始？你原本打算怎么做？",
            "最意外或最困难的时刻是什么？你怎么想、怎么做？",
            "事情最后怎样了？你和之前有什么不同？",
          ],
          check: [
            "我交代了起因、经过和结果。",
            "最重要的那一刻写得比其他部分细。",
            "我写出了事情前后的心情变化。",
          ],
          chal: [
            "我特别紧张。",
            "哪一句把上台前的紧张写具体了？",
            "主持人刚念到我的名字，我就把手里的稿纸捏出了一排小褶子。",
            "马上要上台了，我感到特别紧张，十分紧张。",
            "上台前我准备得很仔细，表演也很顺利。",
            "用一个捏稿纸的动作，读者就能猜到“我”有多紧张。",
          ],
          model: {
            title: "松开的那只手",
            short: "松开的那只手",
            body: [
              "学骑车的第三天，我一走进小广场，先回头检查爸爸的手。很好，五根手指都牢牢地扣在后座上。",
              "“千万别松！”我说。“看前面的小树！”爸爸答非所问。",
              "我踩了两圈脚踏板，车把就开始左右摇摆。地上的白线明明是直的，怎么老往我的轮子底下钻？我忙着扭车把，一脚踩空，只好撑住地面。",
              "爸爸让我把眼睛从车轮上搬到远处。我深吸一口气，盯住小树枝上那根红飘带。左脚用力一蹬，右脚跟上。飘带越来越近，耳边的风呼呼地响。我正想夸爸爸这回扶得稳，忽然听见他在很远的地方喊：“好啦，慢慢刹车！”",
              "我捏住车闸，双脚落地。回头一看，爸爸还站在那条白线旁边，隔着大半个广场朝我挥手。我低头瞧瞧自己的脚，又看看身后空空的后座，忍不住笑出了声。",
              "“再来一圈？”爸爸追过来，手刚伸向后座，我就抢先蹬了出去。这回我只顾着看前面，连头也没回。",
            ],
            focus: 3,
            notes: [
              "开头",
              "一上来先检查爸爸的手，比直接说“我怕摔”更有趣。",
              "转折",
              "从盯车轮到盯飘带，声音也由近到远。这些细节为发现爸爸松手埋下了线索。",
              "结尾",
              "开头总回头，结尾没回头。动作的变化就是这次经历的收获。",
            ],
          },
          topics: [
            [
              "我学会了____",
              "补全题目，写一次学习本领的经历。交代起初哪里做不好，如何调整，写清楚进步发生的关键时刻。",
              "把“练了好多次”拆开，找出和前面不一样的一次。",
            ],
            [
              "教室里的掌声",
              "教室里为什么会突然响起掌声？按事情发展的顺序写下来，写出一位同学的反应。",
              "掌声前教室里是什么声音？掌声后又有什么变化？",
            ],
            [
              "一次小误会",
              "选择一件亲身经历的小事，写清误会怎样发生、如何解开，以及你的心情变化。",
              "找出真相揭开时，自己最想说又没说出口的一句话。",
            ],
            [
              "我为自己点个赞",
              "选一件你为自己的选择感到自豪的事。重点写你为什么犹豫，最后又是怎么做的。",
              "抓住作出决定前的短短几秒，把两种想法都写出来。",
            ],
          ],
        },
        {
          name: "写景作文",
          keys: "风景 景物 远近 游记 感官 顺序 比喻 拟人 校园 观察 时间",
          points: [
            ["找准顺序", "可以由远到近，也可以跟着时间或脚步的变化来写。"],
            ["挑出亮点", "选两三处最吸引你的景物，写清它们的颜色、形状和动静。"],
            ["调动感官", "除了眼睛看到的，还能写听到的声音、闻到的气味。"],
          ],
          tip: "用手指在脑海里画一条路线。每换一个观察点，就给读者一个提示，如“走过小桥”“再往前看”。",
          hints: [
            "你站在哪里？先看到怎样的一幅景象？",
            "按什么顺序写？哪两处最有意思？听到了什么？",
            "最后一个画面是什么？你想留住怎样的感觉？",
          ],
          check: [
            "我的观察顺序清楚，读者能跟着我看。",
            "我挑出了最值得细写的景物。",
            "我写出了景物的变化或自己真实的感受。",
          ],
          chal: [
            "雨后的校园真美。",
            "哪一句让人既能看见又能听见雨后的校园？",
            "风一吹，叶尖的水珠一颗颗滚下来，嗒嗒地敲着车棚的蓝铁皮。",
            "雨后的校园真是太美了，让人觉得特别美。",
            "我在校园里见过许多美丽的植物。",
            "“滚”写出水珠的动静，“嗒嗒”让读者听见水珠落下来的声音。",
          ],
          model: {
            title: "雨后的校园",
            short: "雨后的校园",
            body: [
              "最后一阵雨脚从窗玻璃上滑下去，下课铃恰好响了。我们挤出教学楼，校园好像刚刚从水里捞上来。",
              "远处的教学楼洗得格外干净。红墙亮了，白窗框也亮了，楼顶还挂着一条窄窄的白云。风推着白云慢慢走，把一小片蓝天让了出来。",
              "操场边的香樟树倒还在下雨。几个男生打树下经过，头一个刚过去，后面的就嚷了起来。原来一只麻雀落到枝头，枝条一颤，叶尖上的水珠噼里啪啦掉了一阵。树下的人抱着脑袋笑，枝头的麻雀歪着头瞧。",
              "我的鞋尖前还有一座教学楼。它倒着站在小水洼里，连白云都带来了。我蹲下去，刚想数一数水里有几扇窗，一滴水落在楼顶。圆圈一层层往外推，笔直的窗框跟着扭起了腰。",
              "上课铃响了。我绕开小水洼跑上台阶，又回头看了一眼。风停了，水里的教学楼也坐端正了，像在等老师来上课。",
            ],
            focus: 3,
            notes: [
              "开头",
              "雨停和铃响碰到一起，读者自然跟着“我”走到室外。",
              "观察",
              "先看远处的楼，再看操场边的树，最后低头看鞋尖。用水洼里的倒影写活了近景。",
              "结尾",
              "铃声照应开头，把恢复平静的倒影想成坐好的同学，带着校园的味道。",
            ],
          },
          topics: [
            [
              "雨后的校园",
              "把雨停后的校园介绍给一位没来过的朋友。选择两三处景物，按一定顺序写出它们的特点。",
              "从远到近找三个观察点，听一听哪里还在“下雨”。",
            ],
            [
              "窗外的十分钟",
              "选一个清晨或傍晚，写出十分钟内窗外同一处风景的变化。",
              "盯着同一个物体，记录光线、颜色或声音的变化。",
            ],
            [
              "沿着小路看春天",
              "沿着你熟悉的一条小路走一走，选两三处能代表春天的景物，按游览顺序介绍。",
              "用“走出”“经过”“拐过”等词告诉读者你到了哪里。",
            ],
            [
              "夜色里的小区",
              "写写夜幕降临后你居住的地方。留心灯光和声音，写出你对这里的感受。",
              "先写远处的灯火，再写身边能听到的声音。",
            ],
          ],
        },
        {
          name: "状物作文",
          keys: "物品 玩具 植物 动物 小动物 观察 特征 说明 习性",
          points: [
            ["整体到局部", "先说大小、形状和颜色，再挑最特别的部位仔细写。"],
            ["写出动态", "动物可以写习性，植物可以写生长，物品可以写用法。"],
            ["讲一段相处", "想想你和它之间的一件事，让读者知道你为什么在意它。"],
          ],
          tip: "把名字暂时藏起来，读给同学猜。越是别的东西没有的小特点，越值得写在文中。",
          hints: [
            "它是什么？远看像什么？",
            "什么部位最特别？它动起来、长大或用起来是什么样？",
            "你们之间发生过什么？它对你有什么意义？",
          ],
          check: [
            "我的描写能让人认出这个事物。",
            "我写了外形以外的习性、变化或用途。",
            "我借一段相处的经历写出了感情。",
          ],
          chal: [
            "小乌龟吃东西很有趣。",
            "哪一句最能写出小乌龟吃东西的过程？",
            "它盯住小鱼干，脖子一点点伸长，忽然一口咬住，扭头就往石头底下钻。",
            "我的乌龟特别可爱，也特别机灵。",
            "这种小乌龟最喜欢的食物是小鱼干。",
            "“盯”“伸”“咬”“钻”连在一起，就像一段小录像。",
          ],
          model: {
            title: "我家的小石头",
            short: "我家的小石头",
            body: [
              "我家有块会走路的石头。它最爱趴在缸里的大石头上晒太阳。两块石头挨在一起，常常要等上好一会儿，你才能看出哪块是真的。",
              "会走路的那一块，是我的小乌龟。我就叫它“小石头”。它的壳是深绿色的，中间一块块花纹像拼好的小地砖。那颗小脑袋探出来时，两只黑豆似的眼睛先往两边瞧瞧，接着，四只带着小爪子的脚才慢吞吞地跟出来。",
              "它也有快的时候。我把一粒龟粮放在水面上，它的鼻尖刚动了动，后脚就在石头上一蹬，扑通一声滑进水里。龟粮绕着水草漂，它也绕着水草追。追上了，脖子往前一弹，水面只剩下一个小泡泡。",
              "有一天，我把脸凑近缸壁。它游过来，一只前爪贴上玻璃。我也伸出食指，隔着玻璃点了点它的爪心。它没躲。我屏住气，我们就那样碰了一会儿手。",
              "放学回来，我总要先到缸边报到。有时候它正晒太阳，我就坐在旁边，陪它安静地当一会儿石头。",
            ],
            focus: 2,
            notes: [
              "开头",
              "“会走路的石头”让读者先猜一猜，接着才点出小乌龟。",
              "动作",
              "蹬、滑、追、弹，几个动词连起来，把平时慢吞吞的小乌龟写出了另一面。",
              "结尾",
              "“陪它当石头”这一件小事，比说“我特别喜欢它”更有自己的味道。",
            ],
          },
          topics: [
            [
              "我的动物朋友",
              "写一只你观察过的小动物。抓住外形和一种习性，再写写你们相处的一个有趣片段。",
              "它最安静和最活跃时，动作有什么不同？",
            ],
            [
              "书桌上的老朋友",
              "给大家介绍一件常用的文具。写清样子和用途，还要讲一件和它有关的事。",
              "磨旧的边角、褪色的图案，可能藏着一个故事。",
            ],
            [
              "一盆会报信的花",
              "选一盆你熟悉的植物，写出它在不同时间、天气或季节里的变化。",
              "用前后两个画面，让人看出这盆花带来什么消息。",
            ],
            [
              "家乡的一种美味",
              "写一种你熟悉的食物。把它的外形、气味和吃第一口的感觉写具体，再说说你喜欢它的原因。",
              "想想端上桌时、夹起来时和入口时，各有什么新发现。",
            ],
          ],
        },
        {
          name: "想象作文",
          keys: "童话  幻想 奇遇 科幻 未来 梦想 愿望 故事 想象力 魔法",
          points: [
            ["设定规则", "大胆想一个“假如”，再想清这个世界里有什么特别的规则。"],
            ["制造难题", "让主角有个想实现的愿望，半路却遇到一个意外。"],
            ["巧妙解决", "让主角用前面出现过的本领或物品解决问题，结尾回应开头。"],
          ],
          tip: "检查结尾。把前面的奇特设定拿掉，故事还能照样发生吗？想办法让那条规则真正派上用场。",
          hints: [
            "有什么奇妙的本领或规则？谁想做什么？",
            "出了什么意外？第一次尝试为什么没成功？",
            "怎样用故事里的规则解决难题？发生了什么变化？",
          ],
          check: [
            "读者能明白我的想象世界有什么规则。",
            "主角有愿望，故事中有困难和尝试。",
            "结尾的办法和前面的设定能对上。",
          ],
          chal: [
            "我得到了一支神笔。",
            "如果神笔只能画出蓝色的东西，哪种办法符合这条规则？",
            "小树渴得耷拉着脑袋。我挥了挥笔，给它画来一小片蓝色的雨云。",
            "我挥了挥笔，立刻画出了一轮金色的太阳。",
            "神笔忽然什么颜色都能画了，我也不知道为什么。",
            "让神笔画蓝色雨云，既遵守了规则，又解决了小树口渴的问题。",
          ],
          model: {
            title: "会飞的书",
            short: "会飞的书",
            body: [
              "睡前，我刚把故事书翻到最后一页，书脊就打了个喷嚏。两叠书页扑扇了几下，把我托上了窗台。",
              "“快坐好！”书说，“我有个脾气，听见问句就往上飞，听见答案就往下降。”",
              "“真的吗？”话音刚落，我们就穿过了楼顶的晾衣绳。“月亮上有没有秋千？星星睡不睡觉？”我越问越起劲。等我一口气问到第十个问题，脚下的城市已经缩成了一把发亮的芝麻。",
              "一阵冷风吹来，我抱紧了书脊。糟糕，刚才那些问题我一个也答不上来。我翻到目录找答案，可这本书里只住着三只小猪和一头狼。",
              "“盖砖房的是哪只小猪？”我试着问。书又往上蹿了一下。“第三只！”书往下落了一下，正好回到原处。我急得直跺脚，忽然想起，我一开始到底问了什么。",
              "“是真的！你真的能飞！”书往下一沉。对啦，我可以回答以前问过的问题！一想到那三只小猪，我忽然有了主意。我打开故事书，从第一页开始，把白天妹妹问我的十几个问题，一个一个答给它听。",
              "落到枕头上时，书打了个哈欠。我赶紧捂住嘴，把那句“明晚还飞吗”留到了明晚。",
            ],
            focus: 4,
            notes: [
              "开头",
              "用一个喷嚏把普通的睡前阅读变成奇遇，再交代飞行规则。",
              "尝试",
              "现问现答只会回到原处。写一次失败，后面想到的办法才显得巧。",
              "结尾",
              "最后一个问题忍住没问，读者知道它一问出口又会怎样。",
            ],
          },
          topics: [
            [
              "会飞的书",
              "某天，你打开一本书，书页忽然像翅膀一样扇动。编一个故事，写清飞行的规则和一次意外。",
              "给这本书一个特别的脾气，最后解决困难时正好用得上。",
            ],
            [
              "假如我只有拇指大",
              "假如醒来后你变得只有拇指那么大，你怎样完成一件平常容易做到的事？",
              "把熟悉的东西换个大小来看，一条毛巾可能变成一片森林。",
            ],
            [
              "影子请假了",
              "一天早上，影子给你留下一张请假条。它去了哪里？你们是怎样重新见面的？",
              "先想清楚影子为什么要走，让这个原因和结尾有关。",
            ],
            [
              "开在云上的修理铺",
              "云上有一家特别的修理铺，专门修一样奇怪的东西。写出它接到的一笔难办的订单。",
              "顾客想修什么？第一次没修好，第二次为什么成功了？",
            ],
          ],
        },
        {
          name: "看图作文",
          keys: "看图写话 看图写作 多图 图片 观察 推想 故事 画面 时间 地点",
          points: [
            ["先看全图", "图里有哪些人或动物？在哪里？多幅图先找前后变化。"],
            ["寻找线索", "观察表情、姿势和周围的小物件，看看哪一处最能说明发生了什么。"],
            ["合理补白", "根据线索补上声音、对话和心情，让一幅幅画连成完整的故事。"],
          ],
          tip: "指着画面说一说“我是从哪里看出来的”。图中没画的事情也能写，但要和看得见的线索相配。",
          hints: [
            "第一眼看见谁在哪里？可能是一个什么样的日子？",
            "哪个细节引起你的注意？前后发生了什么变化？",
            "根据画面，你认为事情接下来会怎样？",
          ],
          check: [
            "我没有漏掉图里的主要人物和物件。",
            "我把几幅图或画面中的细节连成了故事。",
            "我补写的想法和对话能从画面里找到依据。",
          ],
          chal: [
            "图上有个孩子，还下着雨。",
            "图里孩子把伞朝小狗那边斜过去，哪句话有画面依据？",
            "他的左肩被雨点打湿了，可小狗身上的毛还是蓬松的。",
            "这条小狗一定刚从很远的城市搬来。",
            "明天一早，这个孩子就要坐飞机出发。",
            "伞偏向小狗，左肩可能被淋湿。其他两句在画面里找不到相应的线索。",
          ],
          model: {
            title: "树下的小客人",
            short: "树下的小客人",
            body: [
              "周六早上，阳光从大树的叶子缝里漏下来。小禾和乐乐正沿着小路走，忽然听见草丛里有细细的叫声。",
              "“在这儿！”乐乐停住脚。一只小鸟蹲在草叶间，尾巴短短的，翅膀上还翘着几根绒毛。它张开嘴巴，叫了一声，又朝前蹦了一小步。",
              "小禾抬头找了找，指着树枝说：“瞧，上面有个窝！”树枝上还站着一只大鸟。它跳到低一些的枝条上，又跳回去，眼睛始终朝着草丛这边。",
              "“我们离远一点，看看它们要干什么。”两个孩子轻轻退到小路的另一头，在长椅上坐下。他们没再出声，连乐乐那两只闲不住的脚也停了下来。",
              "等了一会儿，大鸟飞了下来。小鸟张大嘴巴，大鸟低下头，很快又飞上树枝。等它再飞回来，小鸟已经蹦到了另一簇草边。",
              "“刚才我们走过这里的时候，”小禾小声说，“差点错过一顿早饭呢！”两个孩子相视一笑，踮着脚尖离开了。",
            ],
            focus: 2,
            notes: [
              "开头",
              "先写听见叫声，自然引出小鸟。",
              "线索",
              "从图中的小鸟、鸟窝和树上的大鸟，想到孩子们可能说的话，为后面的想象找到了依据。",
              "结尾",
              "把大鸟喂小鸟想成“一顿早饭”，接住了前面等候的情节。",
            ],
          },
          topics: [
            [
              "树下的小客人",
              "仔细看图，草地上和树枝上分别有什么？想象两个孩子的对话，写一个有起因、经过和结果的故事。",
              "先观察孩子的视线和手指方向，再推想接下来会发生什么。",
            ],
            [
              "小猫闯祸了",
              "按画面顺序讲清阳台上发生的事情，重点写小猫的动作和小女孩发现后的反应。",
              "留意蝴蝶、花盆和小猫在四幅画里的位置。",
            ],
            [
              "向日葵长大了",
              "按时间顺序写一篇观察小记，写出小男孩看见的变化和等待中的心情。",
              "比较四幅图里向日葵的高度、叶子和花朵，选一次变化细写。",
            ],
            [
              "公园里的发现",
              "跟着图中的女孩逛公园，按她走过的路线写一篇游记，选一处景物展开描写。",
              "从大门到湖边，留心女孩在哪些地方停下了脚步。",
            ],
          ],
        },
        {
          name: "读后感作文",
          keys: "读书 感受 启发 感悟 联系生活 阅读 故事 读书笔记",
          points: [
            ["简要引出", "用一两句话交代读了什么，挑最有触动的一处来写。"],
            ["说清感受", "你佩服谁、赞成什么，或有什么疑问？说清为什么。"],
            ["联系生活", "想起自己经历过的哪件事？写出你现在的新想法或下一步行动。"],
          ],
          tip: "把复述故事的句子画上线。如果整篇几乎都画满了，就选一处停下来，补写“我也遇到过……”。",
          hints: [
            "读了哪篇故事？哪句话或哪个动作让你停了下来？",
            "你为什么在意它？它让你想起了自己哪段经历？",
            "再遇到相似的事情，你准备试着怎么做？",
          ],
          check: [
            "我简要交代了所读的故事。",
            "我的感想和原文的具体细节有联系。",
            "我用自己的经历或打算说明了感受。",
          ],
          chal: [
            "这个故事让我很受启发。",
            "读完《乌鸦喝水》，哪一句把感受和生活经历联系了起来？",
            "我也曾像乌鸦一样换了个办法，把总倒的积木塔底下换成了两块宽木板。",
            "乌鸦看见一个瓶子，瓶子里有水。",
            "我觉得这个故事很有意义，以后还想再读。",
            "用积木塔的事解释自己怎样换办法，读者就明白你从故事里想到了什么。",
          ],
          model: {
            title: "一颗一颗来——读《乌鸦喝水》有感",
            short: "乌鸦喝水读后感",
            body: [
              "读《乌鸦喝水》时，我最想知道的是，乌鸦把第一颗石子放进瓶里以后，低头看了几回？",
              "一颗小石子那么小，水面也许只动了一点点。要是我，很可能刚试两回就飞走了。乌鸦却一颗接一颗地放，终于喝到了水。我佩服它能想到这个办法，更佩服它肯再放一颗。",
              "这让我想起了上个月的跳绳练习。我总在第七八下踩住绳子。看着同桌一口气跳了六十多下，我把绳子往书包里一塞，接连几天都没有拿出来。",
              "昨天放学，我又站在了小院里。这回我给自己定了一个小目标，先比上一次多跳一下。第八下，绳子从鞋尖擦了过去。第九下，也过去了！第十下，我又踩住了绳子。奇怪，这一次我没有生气，反而赶紧把绳子理好，想再试一回。",
              "我在日历上写了一个小小的“九”。这个“九”离六十还很远，可我看着它，觉得瓶子里的水面好像已经高了一点点。",
            ],
            focus: 3,
            notes: [
              "开头",
              "从第一颗石子发问，读者马上知道这篇读后感关注哪个细节。",
              "联系",
              "“多跳一下”对应“再放一颗”，让跳绳经历和读到的故事真正连在一起。",
              "结尾",
              "把日历上的数字和瓶子里的水面连起来，写出了自己对进步的新理解。",
            ],
          },
          topics: [
            [
              "读《乌鸦喝水》有感",
              "阅读下面的寓言改写，选择让你最有感触的一个动作，联系自己的经历谈谈体会。题目可以自拟。",
              "找到你最在意的一个动作，想想自己遇到困难时有没有这样试过。",
              "乌鸦喝水",
              "一只口渴的乌鸦发现一个长颈瓶，瓶底有水。它伸长脖子，嘴尖还差一截才能碰到水。它看看四周，发现地上散着许多小石子。它衔起一颗小石子，放进瓶里，又衔来一颗。石子越积越多，水面慢慢升高。乌鸦终于喝到了水。",
            ],
            [
              "读《最后一把伞》有感",
              "读下面的校园小故事。你最想对谁说一句话？写出你这样想的理由和生活中相似的经历。",
              "注意纸条上的“下一位”，想想一件小事怎样影响第二个人。",
              "最后一把伞",
              "放学时突然下起大雨，门卫室只剩最后一把公用伞。小音撑开伞，发现伞柄上贴着一张纸条。“左边有个小洞，请把书包背在右边。”她照做了，作业本一点也没湿。第二天，小音和爸爸补好了那个洞。她还伞时，又贴了一张小纸条。“给下一位同学，左右两边都可以背书包啦！”",
            ],
            [
              "读《慢半拍》有感",
              "读完短文，你觉得这次“慢半拍”值得吗？请写清你的看法，结合故事细节和自己的经历说明理由。",
              "同一个停顿，在计时表上和在队友眼里，意义一样吗？",
              "慢半拍",
              "双人绑腿跑开始了。小言急着冲出去，左腿一抬，身边的小禾差点摔倒。别组已经跑出好几步，小言却停了下来。他轻声数着“一、二”，等到小禾也跟上了节拍，两个人才重新迈步。他们只拿了第三名。小禾把号码布叠好，认真地说：“明年我还想和你一组。”",
            ],
            [
              "读《空着的一格》有感",
              "阅读短文，想一想最后那一格为什么空着。联系一次学习或观察经历，写出你的理解。",
              "比较“猜到的”和“看到的”，想想什么时候你也需要分清它们。",
              "空着的一格",
              "小夏每天画一幅月亮，贴在日历上。月底的最后一晚，厚云遮住了天空。哥哥说：“照着昨天的样子改一改，谁也看不出来。”小夏拿起笔，又放下了。她在日历旁写了一句“今晚有云，没看见月亮”，把画月亮的格子留白。第二天，老师指着那一格，请她讲讲昨晚的天空。",
            ],
          ],
        },
      ],
      [
        "写人，选一件小事，让读者从动作和语言里认识这个人。",
        "记事，写清起因、经过和结果。精彩处慢慢写。",
        "写景，选好观察顺序，留心光影、颜色和声音的变化。",
        "状物，仔细观察它的样子和特点，再写写你们之间的故事。",
        "想象，给主角一个愿望，再给它一点小麻烦。",
        "先说一说，再写几句完整的话。记得给句子加上标点。",
        "围绕一个中心选择材料。重要的地方写细些，其他地方简要写。",
        "把素材排排队。先写什么，接着写什么，最后怎么收尾？",
        "照着提纲，把关键词写成句子，再连成段落。",
        "读一遍作品，改一改不顺口的地方，检查标点。",
      ],
    ],
    pi = null,
    z = (i) => (pi ? pi[i] : i),
    Zi = {
      book: '<path d="M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1ZM12 6v14"/>',
      timer: '<circle cx="12" cy="14" r="8"/><path d="M9 2h6m-3 0v3m0 9 3-4m3-2 2-2"/>',
      folder: '<path d="M2 7V5q0-1 1-1h6l3 3h9q1 0 1 1v11q0 1-1 1H3q-1 0-1-1ZM2 10h20"/>',
      star: '<path d="m12 2 3.1 6.45L22 9.5l-5 4.95 1.2 7L12 18l-6.2 3.45 1.2-7-5-4.95 6.9-1.05Z"/>',
      sound: '<path d="M3 9h4l5-4v14l-5-4H3Zm12.5-.4a5 5 0 0 1 0 6.8M18.2 6a8.7 8.7 0 0 1 0 12"/>',
      muted: '<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',
      search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
      x: '<path d="m6 6 12 12m-12 0L18 6"/>',
      check: '<path d="m4 13 5 5L20 6"/>',
      list: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1" stroke-width="2.4"/>',
      grid: '<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/>',
      user: '<circle cx="12" cy="7.4" r="4.4"/><path d="M4 21a8 7 0 0 1 16 0Z"/>',
      date: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3.5h2"/>',
      hill: '<path d="M2 20 9.5 6 14 14l3-5 6 11ZM7 11l2.5 2 2.4-2"/><circle cx="16" cy="4" r="1.5"/>',
      leaf: '<path d="M5 18C-1 3 14 7 20 3c2 13-4 21-15 15ZM3 22l12-12M8 17v-5"/>',
      magic:
        '<path d="m11 9 4 4-10 9-3-3ZM9 12l3 3M16 2l1.4 3.8L21 7l-3.6 1.2L16 12l-1.4-3.8L11 7l3.6-1.2ZM5 3v5M2.5 5.5h5M19 15v5m-2.5-2.5h5"/>',
      image:
        '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m3 17 5-5 3 3 4-5 6 7"/><circle cx="8" cy="8" r="1.3"/>',
      pen: '<path d="m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1ZM14 5l5 5M4 15l5 5"/>',
      bulb: '<path d="M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 21h4M12 17v-6l-2-2m2 2 2-2"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
      pause: '<path d="M9 5v14m6-14v14" stroke-width="3.5"/>',
      play: '<path d="M6 4v16l13-8Z" fill="currentColor"/>',
      stop: '<rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor"/>',
      dice: '<rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3" d="M8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1"/>',
      print: '<path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6ZM17.5 11h.5"/>',
      down: '<path d="M4 16v5h16v-5M12 3v12l-5-5m5 5 5-5"/>',
      trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
      save: '<path d="M4 3h13l4 4v14H3V3Zm4 0v6h8V3M7 21v-7h10v7"/>',
    },
    t = (i) =>
      '<svg class="ic i-' +
      i +
      '" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
      Zi[i] +
      "</svg>",
    ji = ["user", "date", "hill", "leaf", "magic", "image", "book"],
    p = (i) =>
      String(i ?? "").replace(
        /[&<>"']/g,
        (e) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[e],
      ),
    Z =
      typeof IntersectionObserver < "u"
        ? new IntersectionObserver(
            (i) => {
              for (const e of i)
                if (e.isIntersecting) {
                  const u = e.target;
                  u.src = z(u.dataset.pic);
                  Z.unobserve(u);
                }
            },
            {
              rootMargin: "80px",
            },
          )
        : null,
    T = (i, e = "", u = "", l = false) =>
      "<img " +
      (l && Z ? 'data-pic="img/p' + i + '.webp"' : 'src="' + z("img/p" + i + ".webp") + '"') +
      ' alt="' +
      p(u) +
      '" class="' +
      e +
      '" draggable="false">',
    o = (i, e, u = "light", l = "", a = "") =>
      '<button type="button" class="' +
      u +
      '" data-a="' +
      i +
      '" data-n="' +
      l +
      '"' +
      (a ? ' aria-label="' + a + '"' : "") +
      ">" +
      e +
      "</button>",
    hi = "tbl-exams-v1",
    E = O("#frame"),
    U = O("#view"),
    ki = O("#sidebar"),
    S = O("#query"),
    c = O("#pop");
  let s = {
      mute: false,
      fav: [],
      done: [],
      works: [],
    },
    k = false,
    Li,
    y = null,
    D = null,
    ni = {},
    oi = null,
    P,
    W = "home",
    w = -1,
    L = "",
    b = 0,
    q = 0,
    Si = "all",
    I = null,
    Wi = 1,
    Oi;
  let f = 0;
  try {
    let i = JSON.parse(localStorage.getItem(hi));
    i && [i.fav, i.done, i.works].every(Array.isArray) && (s = i);
  } catch {
    k = true;
  }
  function Y() {
    try {
      localStorage.setItem(hi, JSON.stringify(s));
      k = false;
    } catch {
      k || h("浏览器存储不可用，请及时导出作品。");
      k = true;
    }
    O("#saveHint") && (O("#saveHint").textContent = k ? "临时保存，请导出" : "已自动保存");
  }
  function h(i) {
    let e = O("#toast");
    clearTimeout(Li);
    e.textContent = i;
    e.hidden = false;
    Li = setTimeout(() => (e.hidden = true), 2500);
  }
  function A(i = "tap") {
    if (s.mute) return;
    let e = ni[i] || (ni[i] = new Audio(z("audio/" + i + ".mp3")));
    try {
      e.volume = 0.45;
      e.currentTime = 0;
      e.play().catch(() => {});
    } catch {}
  }
  function ci() {
    let i = O("#sound");
    i.innerHTML = t(s.mute ? "muted" : "sound");
    i.setAttribute("aria-label", s.mute ? "开启音效" : "关闭音效");
  }
  function wi() {
    s.mute = !s.mute;
    Y();
    ci();
    s.mute ? Object.values(ni).forEach((i) => i.pause()) : A("note");
    h(s.mute ? "已关闭提示音，仍可点读" : "已开启提示音");
  }
  const F = (i, e = "听技巧") => o("voice", t("sound") + "<span>" + e + "</span>", "read", i, e);
  function d() {
    y && (y.pause(), (y.onended = y.onerror = null), (y = null), D && (D.innerHTML = D.old), (D = null));
  }
  function zi(i, e) {
    let u = e === D;
    if ((d(), u)) return;
    let l = (y = new Audio(z("audio/t" + i + ".mp3")));
    D = e;
    e.old = e.innerHTML;
    e.innerHTML = t("stop") + "<span>停止</span>";
    l.onended = d;
    l.play().catch(() => {
      y === l && (d(), h("请检查音频文件是否完整。"));
    });
  }
  function J(i, e, u = "", l = null) {
    d();
    c.hidden &&
      ((P = document.activeElement),
      (O("#app").inert = true),
      (c.hidden = false),
      document.body.classList.add("cover"));
    oi = l;
    O("#dlgTitle").textContent = i;
    O("#dialog").className = u;
    O("#inside").innerHTML = e;
    O("#inside").scrollTop = 0;
    O("#dialog .bar button").focus({
      preventScroll: true,
    });
  }
  function N(i = true) {
    d();
    c.hidden = true;
    document.body.classList.remove("cover");
    O("#app").inert = false;
    O("#inside").innerHTML = "";
    let e = oi;
    oi = null;
    P != null &&
      P.isConnected &&
      P.focus({
        preventScroll: true,
      });
    i && e && e();
  }
  function Ti() {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }
  function B(i, e = true) {
    Z == null || Z.disconnect();
    c.hidden || N(false);
    d();
    W = i;
    let u = ["home", "faves"].includes(W);
    O("#hero").hidden = !u;
    ki.hidden = !u;
    E.className = u ? "study" : "other";
    O("body").classList.toggle("editing", i === "writing");
    j(".topbar [data-a]").forEach((l) => {
      let a = l.dataset.a;
      l.classList.toggle("current", a === W || (a === "practice" && i === "writing"));
    });
    e && Ti();
  }
  function Hi(i) {
    s.fav = s.fav.includes(i) ? s.fav.filter((e) => e !== i) : [i, ...s.fav];
    Y();
    Mi(i);
    h(s.fav.includes(i) ? "已加入我的收藏" : "已取消收藏");
    W === "faves" && !s.fav.includes(i) && c.hidden && H(false);
  }
  function qi(i) {
    return (
      '<button type="button" class="fav" data-a="fav" data-n="' +
      i +
      '" aria-pressed="' +
      s.fav.includes(i) +
      '" aria-label="' +
      (s.fav.includes(i) ? "取消收藏" : "收藏") +
      r[i].name +
      '">' +
      t("star") +
      "</button>"
    );
  }
  function Mi(i) {
    j('[data-a=fav][data-n="' + i + '"]').forEach((e) => {
      e.setAttribute("aria-pressed", s.fav.includes(i));
      e.setAttribute("aria-label", (s.fav.includes(i) ? "取消收藏" : "收藏") + r[i].name);
    });
  }
  function Pi() {
    let i = ["全部类型", ...r.map((e) => e.name)];
    return (
      "<h2>" +
      t("list") +
      '作文类型</h2><div class="filters">' +
      i
        .map(
          (e, u) =>
            '<button data-a="cat" data-n="' +
            (u - 1) +
            '" aria-pressed="' +
            (w === u - 1) +
            '" class="c' +
            (u - 1) +
            '">' +
            t(u ? ji[u - 1] : "grid") +
            e +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function H(i = true) {
    B(W === "faves" ? "faves" : "home", i);
    S.value = L;
    O("#clear").hidden = !L;
    ki.innerHTML = Pi();
    let u = (W === "faves" ? s.fav : r.map((a, n) => n)).filter(
        (a) =>
          (w < 0 || a === w) &&
          (!L ||
            Object.values(r[a])
              .flatMap((n) =>
                Array.isArray(n) ? n.flat() : typeof n == "object" ? Object.values(n).flat() : n,
              )
              .some((n) => String(n).toLowerCase().includes(L.toLowerCase()))),
      ),
      l =
        W === "faves" || L
          ? '<div class="resultTitle"><h2>' +
            (W === "faves" ? "我的收藏" : "搜索结果") +
            "<small>" +
            u.length +
            " 类</small></h2>" +
            o("home", "查看全部", "text") +
            "</div>"
          : "";
    U.innerHTML =
      l +
      (u.length
        ? u.map((a, n) => Xi(a, n)).join("")
        : di(
            W === "faves" && !s.fav.length ? "还没有收藏的攻略" : "暂时没有匹配的内容",
            W === "faves" && !s.fav.length
              ? "点作文标题旁的星星，把想再看的攻略放在这里。"
              : "试试搜“动作”“开头”或“雨后”。",
            o("home", "查看全部攻略", "primary"),
          ));
    j("[data-pic]").forEach((a) => Z.observe(a));
  }
  function di(i, e, u) {
    return '<div class="paper empty">' + T(7) + "<h2>" + i + "</h2><p>" + e + "</p>" + u + "</div>";
  }
  function Xi(i, e) {
    const u = r[i];
    let l = "";
    if (L) {
      let n = [
        u.model.title,
        ...u.topics.map((m) => m[0]),
        ...u.points.flat(),
        u.tip,
        ...u.model.body,
        ...u.chal,
        ...u.topics.flat(),
        ...u.hints,
        ...u.model.notes,
        ...u.check,
        u.keys,
      ].find((m) => m.includes(L));
      if (n) {
        let m = n.indexOf(L),
          v = Math.max(0, m - 18),
          g = u.topics.findIndex((vi) => vi.includes(n)),
          ai =
            u.model.title === n || u.model.body.includes(n) || u.model.notes.includes(n)
              ? o("model", "读范文" + t("next"), "text", i)
              : g >= 0
                ? o("jump", "去审题" + t("next"), "text", i * 4 + g)
                : u.chal.includes(n)
                  ? o("challenge", "练一练" + t("next"), "text", i)
                  : "";
        l =
          '<div class="match line"><span>' +
          (v ? "…" : "") +
          p(n.slice(v, m)) +
          "<mark>" +
          p(L) +
          "</mark>" +
          p(n.slice(m + L.length, m + L.length + 24)) +
          (n.length > m + L.length + 24 ? "…" : "") +
          "</span>" +
          ai +
          "</div>";
      }
    }
    return (
      '<article class="paper unit c' +
      i +
      '" id="type' +
      i +
      '"><div class="line unitHead"><h2><i class="square">' +
      t(ji[i]) +
      "</i>" +
      u.name +
      "</h2>" +
      F(i) +
      '<div class="push"></div>' +
      qi(i) +
      o("pick", t("pen") + "练一篇", "primary", i) +
      "</div>" +
      l +
      '<div class="lesson"><div class="points"><h3 class="heading">写作要点</h3>' +
      u.points
        .map(([a, n], m) => "<p><i>" + (m + 1) + "</i><span><b>" + a + "</b>" + n + "</span></p>")
        .join("") +
      "</div>" +
      T(i, "spot", u.model.title, e > 0) +
      '</div><div class="tip"><b>' +
      t("bulb") +
      "考场妙招</b><p>" +
      u.tip +
      '</p></div><div class="links">' +
      o(
        "challenge",
        t("magic") +
          "<b>句子升级</b><small>" +
          (s.done.includes(i) ? "已完成" : "试一试") +
          "</small>" +
          t("next"),
        "exercise",
        i,
      ) +
      o(
        "model",
        t("book") + "<b>范文赏析</b><small>《" + u.model.short + "》</small>" + t("next"),
        "sample",
        i,
      ) +
      "</div></article>"
    );
  }
  function Gi(i) {
    w = i;
    L = "";
    W === "faves" && (W = "home");
    H(false);
    (E.getBoundingClientRect().top < 0 || innerWidth <= 700) &&
      E.scrollIntoView({
        block: "start",
      });
  }
  function li() {
    L = S.value.trim();
    w = -1;
    H(false);
    L &&
      E.getBoundingClientRect().top < 0 &&
      E.scrollIntoView({
        block: "start",
      });
  }
  function Ei(i) {
    let { model: e } = r[i],
      u = e.body
        .map((l, a) => {
          let n = a === 0 ? 0 : a === e.focus ? 1 : a === e.body.length - 1 ? 2 : -1;
          return (
            "<p>" +
            l +
            "</p>" +
            (n >= 0
              ? '<aside class="annotation"><b>' + e.notes[n * 2] + "</b>" + e.notes[n * 2 + 1] + "</aside>"
              : "")
          );
        })
        .join("");
    J(
      "范文赏析",
      '<div class="line modeltools"><small>' +
        r[i].name +
        " · 正文 " +
        C(e.body.join("")) +
        " 字</small>" +
        o("notes", "隐藏赏析", "text") +
        qi(i) +
        '</div><div class="essay"><h2>' +
        e.title +
        "</h2>" +
        u +
        '</div><div class="actions">' +
        o("dismiss", "返回攻略") +
        o("pick", t("pen") + "练一篇同类作文", "primary", i) +
        "</div>",
      "reader",
      () => {
        W === "faves" && H(false);
      },
    );
  }
  function xi(i, e) {
    e.textContent = O(".essay").classList.toggle("plain") ? "显示赏析" : "隐藏赏析";
  }
  function Ni(i) {
    f = i;
    let [e, u, ...l] = r[i].chal;
    const a = [0, 1, 2];
    for (let n = 2; n; n--) {
      let m = Math.floor(Math.random() * (n + 1));
      [a[n], a[m]] = [a[m], a[n]];
    }
    J(
      "句子升级 · " + r[i].name,
      '<div class="before"><small>原句</small><p>' +
        e +
        '</p></div><h3 class="ask">' +
        u +
        '</h3><div class="options">' +
        a.map((n, m) => o("answer", "<i>" + "ABC"[m] + "</i>" + l[n], "choice", n)).join("") +
        '</div><div id="why" aria-live="polite"></div>',
      "quiz",
    );
  }
  function Fi(i, e) {
    let u = r[f],
      l = i === 0;
    if (
      ((e.disabled = true),
      e.classList.add(l ? "right" : "wrong"),
      (e.querySelector("i").innerHTML = t(l ? "check" : "x")),
      l)
    )
      (j(".choice").forEach((a) => (a.disabled = true)),
        s.done.includes(f) || (s.done.push(f), Y()),
        (O("#type" + f + " .exercise small").textContent = "已完成"),
        (O("#why").innerHTML =
          '<div class="success"><b>选对了！</b>' +
          u.chal[5] +
          '</div><div class="actions">' +
          o("dismiss", "完成") +
          o("model", "读范文" + t("arrow"), "primary", f) +
          "</div>"),
        A("win"));
    else {
      const a = [
        "留意老师亲手做了什么。",
        "看看哪句能从一个小动作中读出紧张。",
        "找出既有动作、又有声音的一句。",
        "想想这只乌龟是怎么吃到鱼干的。",
        "别忘了“只能画出蓝色的东西”这条规则。",
        "想一想伞斜过去后，谁可能被淋湿。",
        "找一找，哪一句写到了“我”自己做过的事？",
      ];
      O("#why").innerHTML = '<p class="warning">再想一想。' + a[f] + "</p>";
      A("retry");
    }
    O("#inside").scrollTop = O("#inside").scrollHeight;
  }
  const bi = () => r[b].topics[q];
  let x = "",
    mi = 0,
    Ii = 300;
  function Ci(i, e) {
    if (e < 0) return "";
    let u = r[i].topics[e];
    return i === 6
      ? '<div class="reading"><h3>' + u[3] + "</h3><p>" + u[4] + "</p></div>"
      : i !== 5
        ? ""
        : e
          ? '<div class="strip">' +
            [0, 1, 2, 3]
              .map((l) =>
                o(
                  "zoom",
                  '<img src="' +
                    z("img/story" + e + l + ".webp") +
                    '" alt="第' +
                    (l + 1) +
                    '幅"><i>' +
                    (l + 1) +
                    "</i>",
                  "",
                  e * 10 + l,
                ),
              )
              .join("") +
            "</div>"
          : o("zoom", T(5, "", "两个孩子正在树下观察小鸟"), "singleImage", 50);
  }
  function Qi(i) {
    J(
      "看图作文",
      i === 50
        ? T(5, "large", "树下的小客人")
        : '<img class="large" alt="图' +
            ((i % 10) + 1) +
            '" src="' +
            z("img/story" + i + ".webp") +
            '">' +
            (i === 50
              ? ""
              : '<div class="actions">' +
                o("zoom", t("back") + "上一幅", "light", i % 10 === 0 ? i + 3 : i - 1) +
                o("zoom", "下一幅" + t("arrow"), "primary", i % 10 === 3 ? i - 3 : i + 1) +
                "</div>"),
    );
  }
  function X(i = b, e = 0, u = true) {
    b = i;
    q = e;
    x = "";
    B("practice", u);
    let l = r[i];
    U.innerHTML =
      '<div class="pageHead"><h1>' +
      t("pen") +
      "作文实战</h1>" +
      o("random", t("dice") + "随机抽题", "light") +
      '</div><div class="paper choose"><div class="typeSwitch">' +
      r.map((a, n) => o("switch", a.name, "c" + n + (i === n ? " active" : ""), n)).join("") +
      '</div><div class="selectBody"><div class="topicList"><h3>选择考题</h3>' +
      l.topics
        .map((a, n) => o("topic", "<i>0" + (n + 1) + "</i><span>" + a[0] + "</span>" + t("next"), "topic", n))
        .join("") +
      o("topic", t("pen") + "自己出题", "topic custom", -1) +
      '</div><div class="task"><div id="brief"></div><div class="settings"><label>练习时间<select id="minutes">' +
      [0, 15, 20, 30, 40, 45, 60]
        .map(
          (a) =>
            '<option value="' +
            a +
            '" ' +
            (mi === a ? "selected" : "") +
            ">" +
            (a ? a + " 分钟" : "不限时") +
            "</option>",
        )
        .join("") +
      '</select></label><label>目标字数<select id="goal">' +
      [100, 150, 200, 250, 300, 350, 400, 450, 500, 600, 0]
        .map(
          (a) =>
            '<option value="' +
            a +
            '" ' +
            (Ii === a ? "selected" : "") +
            ">" +
            (a ? a + " 字" : "不限字数") +
            "</option>",
        )
        .join("") +
      '</select></label></div><p class="sub">可按老师的要求调整，不限时就慢慢写。提纲和正文都能随时保存。</p><div class="actions">' +
      o("printBlank", t("print") + "打印练习纸") +
      o("begin", "开始实战" + t("arrow"), "primary") +
      "</div></div></div></div>";
    Yi(e, false);
    O("#minutes").onchange = (a) => (mi = +a.target.value);
    O("#goal").onchange = (a) => (Ii = +a.target.value);
  }
  function Yi(i, e = true) {
    q = i;
    j("button.topic").forEach((a) => a.setAttribute("aria-pressed", +a.dataset.n === i));
    let u = r[b],
      l = bi();
    O("#brief").innerHTML =
      i < 0
        ? '<label class="customTitle">自己出题<textarea maxlength="240" id="custom" placeholder="写下老师布置的题目和具体要求…">' +
          p(x) +
          "</textarea></label>"
        : "<h2>" +
          l[0] +
          "</h2><p>" +
          l[1] +
          "</p>" +
          Ci(b, i) +
          '<p class="focus"><b>审题提示</b>' +
          l[2] +
          "</p>";
    i < 0 && (O("#custom").oninput = (a) => (x = a.target.value));
    e &&
      innerWidth <= 760 &&
      O("#brief").scrollIntoView({
        block: "start",
      });
  }
  function _i() {
    const i = (b * 4 + Math.max(q, 0) + 1 + Math.floor(Math.random() * 27)) % 28;
    X(Math.floor(i / 4), i % 4, false);
    A("note");
    innerWidth <= 760 &&
      O("#brief").scrollIntoView({
        block: "start",
      });
  }
  function fi() {
    if (q < 0 && !x.trim()) {
      O("#custom").focus();
      h("请先写下题目。");
      return;
    }
    return {
      n: b,
      k: q,
      t: q < 0 ? x.trim() : bi()[0],
      duration: mi * 60,
      goal: Ii,
    };
  }
  function C(i) {
    return (i.match(/[\p{L}\p{N}]/gu) || []).length;
  }
  function V(i) {
    return i.split(/\n/).filter((e) => e.trim().length);
  }
  function yi(i, e = 1) {
    I = {
      ...i,
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      when: Date.now(),
      flags: [],
      elapsed: 0,
      finished: false,
      notified: false,
    };
    s.works.unshift(I);
    $();
    ui(e);
  }
  function Ri() {
    const i = fi();
    i &&
      yi({
        ...i,
        plan: ["", "", ""],
        title: "",
        body: "",
      });
  }
  function Q(i) {
    return String(i).padStart(2, "0");
  }
  function G(i) {
    return Q(Math.floor(i / 60)) + ":" + Q(i % 60);
  }
  function Ki() {
    return Math.max(0, Math.round((I.elapsed + (I.start ? Math.max(0, Date.now() - I.start) : 0)) / 1e3));
  }
  function $() {
    clearInterval(Oi);
    I.start = Date.now();
    Oi = setInterval(ei, 350);
    Y();
  }
  function ii() {
    clearInterval(Oi);
    !(!I || !I.start) && ((I.elapsed += Math.max(0, Date.now() - I.start)), (I.start = 0), Y());
  }
  function ei() {
    if (W !== "writing" || !O("#clock")) return;
    let i = Ki(),
      e = I.duration - i,
      u = I.duration > 0 && e <= 0;
    O("#clock").textContent = I.duration ? (u ? "超时 " + G(-e) : "剩余 " + G(e)) : "用时 " + G(i);
    O("#clock").classList.toggle("red", !!I.duration && e <= 60);
    u &&
      !I.notified &&
      ((I.notified = true), Y(), A("bell"), h("练习时间到了，已保留原稿，可以继续写完或自查。"));
  }
  function Ui() {
    ii();
    J(
      "练习已暂停",
      '<div class="empty compact">' +
        T(7) +
        "<h3>已用时 " +
        G(Ki()) +
        '</h3><p>关掉这个窗口可以继续练习。</p><div class="actions">' +
        o("exit", "保存并退出") +
        o("dismiss", t("play") + "继续练习", "primary") +
        "</div></div>",
      "",
      () => {
        $();
        ei();
      },
    );
  }
  function K() {
    const i = Date.now();
    I.start && ((I.elapsed += Math.max(0, i - I.start)), (I.start = i));
    I.when = i;
    Y();
  }
  function ti(i, e = true) {
    const u = r[i.n],
      l = u.topics[i.k];
    return (
      "<h3>" +
      p(i.t) +
      "</h3>" +
      (l
        ? "<p>" + l[1] + "</p>" + Ci(i.n, i.k) + (e ? '<p class="focus"><b>审题提示</b>' + l[2] + "</p>" : "")
        : "")
    );
  }
  function _(i) {
    let e = C(i.body),
      u = V(i.body).length;
    return "<b>" + e + "</b>" + (i.goal ? " / " + i.goal : "") + " 字 · " + u + " 段";
  }
  function ui(i) {
    let e = I,
      u = r[e.n];
    Wi = i;
    e.stage = i;
    K();
    B("writing");
    let l =
        '<div class="workHead">' +
        o("exit", t("back") + "保存退出", "text") +
        "<h2>" +
        u.name +
        "</h2>" +
        (e.duration
          ? '<div class="timer" role="timer">' +
            t("timer") +
            '<span id="clock"></span></div>' +
            o("pause", t("pause") + "暂停", "light")
          : "") +
        "</div>",
      a =
        '<div class="steps">' +
        ["列提纲", "写正文", "交卷自查"]
          .map((v, g) => o("step", "<i>" + (g + 1) + "</i>" + v, Wi === g + 1 ? "active" : "", g + 1))
          .join("") +
        "</div>";
    const n =
      '<aside class="paper question"><h2 class="heading">本次考题</h2>' +
      ti(e) +
      (i !== 1
        ? "<details " +
          (i === 2 ? "open" : "") +
          "><summary>我的提纲</summary><ol>" +
          e.plan.map((v) => "<li>" + p(v.trim() || "未填写") + "</li>").join("") +
          "</ol></details>"
        : "") +
      "</aside>";
    let m = "";
    i === 1 &&
      (m =
        '<div class="line"><h2>先搭好文章的架子</h2>' +
        F(7, "听提示") +
        '</div><p class="sub">写几个关键词就行。也可以直接写正文。</p>' +
        u.hints
          .map(
            (v, g) =>
              '<label class="plan"><b>' +
              "开头|中间|结尾".split("|")[g] +
              "</b><span>" +
              v +
              '</span><textarea maxlength="550" data-plan="' +
              g +
              '" rows="2" placeholder="记下你的想法…">' +
              p(e.plan[g]) +
              "</textarea></label>",
          )
          .join(""));
    i === 2 &&
      (m =
        '<div class="line"><h2>我的作文</h2>' +
        F(8, "听提示") +
        '</div><input id="titleText" maxlength="80" placeholder="请写作文标题" aria-label="作文标题" value="' +
        p(e.title) +
        '"><textarea id="bodyText" placeholder="从这里开始写正文，换段请按回车…" aria-label="作文正文" spellcheck="false">' +
        p(e.body) +
        '</textarea><div class="line"><div id="stat">' +
        _(e) +
        "</div><small>字数不含标题、标点和空格</small></div>");
    i === 3 && (m = Bi(e));
    U.innerHTML =
      l +
      a +
      '<div class="writeLayout">' +
      n +
      '<div class="paper pad">' +
      m +
      '<div class="actions writerActions"><small id="saveHint">' +
      (k ? "临时保存，请导出" : "已自动保存") +
      "</small>" +
      (i === 1 ? "" : o("step", i === 3 ? "返回修改" : "改提纲", "light", i - 1)) +
      (i !== 3
        ? o("step", (i === 1 ? "写正文" : "去自查") + t("arrow"), "primary", i + 1)
        : o("submit", t("check") + "交卷", "primary")) +
      "</div></div></div>";
    j("[data-plan]").forEach(
      (v) =>
        (v.oninput = () => {
          e.plan[+v.dataset.plan] = v.value;
          K();
        }),
    );
    i === 2 &&
      ((O("#titleText").oninput = (v) => {
        e.title = v.target.value;
        e.flags = [];
        K();
      }),
      (O("#bodyText").oninput = (v) => {
        e.body = v.target.value;
        e.flags = [];
        O("#stat").innerHTML = _(e);
        K();
      }));
    j("[data-flag]").forEach(
      (v) =>
        (v.onchange = () => {
          e.flags = j("[data-flag]:checked").map((g) => +g.dataset.flag);
          K();
        }),
    );
    innerWidth <= 760 &&
      i !== 1 &&
      (O(".question").outerHTML =
        '<details class="paper question mobileQ"><summary>查看题目与提纲</summary>' +
        O(".question").innerHTML +
        "</details>");
    ei();
  }
  function Bi(i) {
    let e = C(i.body),
      u = V(i.body),
      l = [];
    i.title.trim() || l.push("还没写标题。");
    e
      ? (i.goal &&
          e < i.goal &&
          l.push("离你设置的目标还差 " + (i.goal - e) + " 字，可以把最重要的一处展开写。"),
        e >= 120 && u.length === 1 && l.push("正文目前只有一段，看看哪里可以分段。"),
        /[。！？!?….”’」』]$/u.test(i.body.trim()) || l.push("检查最后一句是否有结束标点。"))
      : l.push("还没有正文。");
    return (
      '<div class="line"><h2>交卷前读一遍</h2>' +
      F(9, "听提示") +
      "</div><small>" +
      _(i) +
      '</small><div class="proof"><h3>' +
      p(i.title || "还没写标题") +
      "</h3>" +
      u.map((a) => "<p>" + p(a) + "</p>").join("") +
      "</div>" +
      (l.length ? '<div class="warning">' + l.join(" ") + "</div>" : "") +
      "<h3>逐项自查</h3>" +
      [...r[i.n].check, "我又读了一遍，检查了错别字、标点和不通顺的句子。"]
        .map(
          (a, n) =>
            '<label class="ck"><input type="checkbox" data-flag="' +
            n +
            '" ' +
            (i.flags.includes(n) ? "checked" : "") +
            ">" +
            a +
            "</label>",
        )
        .join("") +
      '<p class="sub">勾选表示你已检查过。字数和分段统计仅供参考，内容需要自己或老师评阅。</p>'
    );
  }
  function Vi() {
    let i = I;
    if (!C(i.body) || !i.title.trim()) {
      h("请补全标题和正文，再交卷。");
      ui(2);
      return;
    }
    J(
      "确认交卷",
      "<p>《" +
        p(i.title) +
        "》正文共 " +
        C(i.body) +
        " 字，已自查 " +
        i.flags.length +
        ' / 4 项。交卷后会保留这篇原稿，还能另存修改稿。</p><div class="actions">' +
        o("dismiss", "再看看") +
        o("finish", "确认交卷", "primary") +
        "</div>",
    );
  }
  function $i() {
    if (!I || I.finished) return;
    ii();
    I.finished = true;
    K();
    A("bell");
    const i = I;
    I = null;
    R();
    Ji(i, true);
  }
  function M(i) {
    ii();
    I = null;
    i === "practice" ? X() : i === "home" || i === "faves" ? ((W = i), (w = -1), (L = ""), H()) : R();
    k && h("浏览器未能保存，关闭前请到“我的作文”导出文本。");
  }
  function Ai(i) {
    let e = new Date(i.when);
    return (
      e.getFullYear() +
      "年" +
      (e.getMonth() + 1) +
      "月" +
      e.getDate() +
      "日 " +
      Q(e.getHours()) +
      ":" +
      Q(e.getMinutes())
    );
  }
  function si(i) {
    return G(Math.round(i.elapsed / 1e3));
  }
  function R(i = "all", e = true) {
    B("mine", e);
    Si = i;
    let u = s.works
      .map((l, a) => a)
      .filter((l) => i === "all" || s.works[l].finished === (i === "final"))
      .sort((l, a) => s.works[a].when - s.works[l].when);
    U.innerHTML =
      '<div class="pageHead"><h1>' +
      t("folder") +
      "我的作文</h1>" +
      o("practice", t("pen") + "新建练习", "primary") +
      '</div><div class="paper shelf"><div class="typeSwitch">' +
      ["全部", "草稿", "已交卷"]
        .map((l, a) =>
          o(
            "filter",
            l + " " + s.works.filter((n) => !a || n.finished === (a === 2)).length,
            i === ["all", "draft", "final"][a] ? "active" : "",
            a,
          ),
        )
        .join("") +
      '</div><p class="sub">' +
      (k ? "浏览器未允许保存。请在离开网页前导出。" : "记录保存在当前浏览器中，重要作品请导出保存。") +
      "</p>" +
      (u.length
        ? u
            .map((l) => {
              let a = s.works[l];
              return (
                '<section class="piece"><div><small>' +
                r[a.n].name +
                " · " +
                (a.finished ? "已交卷" : "草稿") +
                "</small><h3>" +
                p(a.title.trim() || a.t) +
                "</h3><p>" +
                C(a.body) +
                " 字 · " +
                Ai(a) +
                '</p></div><div class="line">' +
                o("view", "查看", "text", l) +
                (a.finished ? o("copy", "修改副本", "light", l) : o("resume", "继续写", "primary", l)) +
                o("remove", t("trash"), "del", l, "删除这篇作文") +
                "</div></section>"
              );
            })
            .join("")
        : di(
            i === "final" ? "还没有交卷的作文" : "还没有练习稿",
            "挑一个喜欢的题目，试着写一篇吧。",
            o("practice", "去选题", "primary"),
          )) +
      "</div>";
  }
  let ri;
  function Ji(i, e = false) {
    ri = i;
    let u = s.works.indexOf(i);
    J(
      e ? "交卷完成" : i.finished ? "已交卷" : "练习草稿",
      (e
        ? '<div class="cheer">' +
          T(8) +
          "<h3>" +
          (k ? "请先导出，避免丢失" : "原稿已存入“我的作文”") +
          "</h3></div>"
        : "") +
        '<div class="line badges"><small>' +
        _(i) +
        (i.duration ? "</small><small>用时 " + si(i) : "") +
        "</small><small>自查 " +
        i.flags.length +
        ' / 4</small></div><div class="proof"><h2>' +
        p(i.title.trim() || i.t) +
        "</h2>" +
        V(i.body)
          .map((l) => "<p>" + p(l) + "</p>")
          .join("") +
        "</div><details><summary>查看考题和提纲</summary>" +
        ti(i, false) +
        "<ol>" +
        i.plan.map((l) => "<li>" + p(l || "未填写") + "</li>").join("") +
        '</ol></details><div class="actions">' +
        o("export", t("down") + "导出 TXT") +
        o("printWork", t("print") + "打印") +
        (i.finished ? o("copy", "修改副本", "primary", u) : o("resume", "继续写", "primary", u)) +
        "</div>",
      "reader",
    );
  }
  function ie(i) {
    I = s.works[i];
    $();
    ui(I.stage || 1);
  }
  function ee(i) {
    let e = s.works[i];
    b = e.n;
    q = e.k;
    yi(
      {
        n: e.n,
        k: e.k,
        t: e.t,
        plan: e.plan.slice(),
        body: e.body,
        title: e.title,
        goal: e.goal,
        duration: e.duration,
      },
      2,
    );
    h("已新建修改稿，原稿保留。");
  }
  function ue(i) {
    let e = s.works[i];
    J(
      "删除这篇作文？",
      "<p>删除《" +
        p(e.title.trim() || e.t) +
        '》后不能恢复，其他练习稿会保留。</p><div class="actions">' +
        o("dismiss", "取消") +
        o("delete", "确认删除", "danger", i) +
        "</div>",
    );
  }
  function ae() {
    let i = ri;
    const e = r[i.n].topics[i.k],
      u = [
        i.title.trim() || "未命名作文",
        "",
        i.body,
        "",
        "———— 练习记录 ————",
        r[i.n].name + "　" + Ai(i),
        "正文 " + C(i.body) + " 字" + (i.duration ? "　用时 " + si(i) : "") + "　自查 " + i.flags.length + "/4",
        "题目　" + i.t,
        e ? e[1] : "",
        ...((e == null ? undefined : e.length) === 5 ? ["《" + e[3] + "》", e[4]] : []),
        "",
        ...i.plan.map((a, n) => ["开头", "中间", "结尾"][n] + "　" + a),
      ],
      l = document.createElement("a");
    l.href = URL.createObjectURL(
      new Blob(
        [
          "\uFEFF",
          u
            .join(
              `
`,
            )
            .replace(
              /\r?\n/g,
              `\r
`,
            ),
        ],
        {
          type: "text/plain;charset=utf-8",
        },
      ),
    );
    l.download = (i.title.trim() || i.t).replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").slice(0, 45) + ".txt";
    document.body.appendChild(l);
    l.click();
    l.remove();
    setTimeout(() => URL.revokeObjectURL(l.href), 9e3);
  }
  async function gi(i) {
    let e = i ? fi() : ri;
    if (!e) return;
    let u = "",
      l =
        '<div class="printHead">小学考试作文实战　·　' +
        r[e.n].name +
        "<span>姓名 ______________　日期 ____________</span></div>";
    if (i) {
      let a = e.k >= 0 && [5, 6].includes(e.n),
        n = Math.max(15, Math.ceil((e.goal || 400) / 20)),
        m = e.k === -1 ? 13 : a ? 15 : 20,
        v = (g, ai) =>
          Array.from(
            {
              length: ai,
            },
            (vi, Di) =>
              '<div class="boxes">' + "<i></i>".repeat(20) + "<small>" + (Di + g + 1) * 20 + "</small></div>",
          ).join("");
      u =
        "<section>" +
        l +
        ti(e, false) +
        '<div class="printLabel">题目　__________________________________________________</div>' +
        v(0, Math.min(n, m)) +
        "</section>";
      n > m && (u += "<section>" + l + v(m, n - m) + "</section>");
    } else
      u =
        "<section>" +
        l +
        "<h2>" +
        p(e.title.trim() || e.t) +
        '</h2><div class="finished">' +
        V(e.body)
          .map((a) => "<p>" + p(a) + "</p>")
          .join("") +
        "</div><p>正文 " +
        C(e.body) +
        " 字" +
        (e.duration ? "　　已用时 " + si(e) : "") +
        "</p></section>";
    O("#print").innerHTML = u;
    try {
      await Promise.all(j("#print img").map((a) => a.decode()));
      window.print();
    } catch {
      h("打印预览暂时不可用，请检查图片文件。");
    }
  }
  function le() {
    j("[data-icon]").forEach((i) => i.insertAdjacentHTML("afterbegin", t(i.dataset.icon)));
    ci();
    O("#search").onsubmit = (i) => {
      i.preventDefault();
      S.blur();
      li();
    };
    S.oninput = () => {
      O("#clear").hidden = !S.value;
      !S.value && L && li();
    };
    O("#clear").onclick = () => {
      S.value = "";
      li();
      S.focus();
    };
    document.addEventListener("click", (i) => {
      var n;
      if (i.target === c) {
        N();
        return;
      }
      let e = i.target.closest("button[data-a]");
      if (!e || e.disabled) return;
      let { a: u, n: l } = e.dataset;
      u !== "voice" && d();
      ["sound", "answer", "finish", "voice", "random"].includes(u) || A();
      const a = {
        jump: (m) => X(Math.floor(m / 4), m % 4),
        home: () => M("home"),
        practice: () => M("practice"),
        mine: () => M("mine"),
        faves: () => M("faves"),
        sound: wi,
        cat: Gi,
        voice: zi,
        fav: Hi,
        challenge: Ni,
        model: Ei,
        notes: xi,
        dismiss: () => N(),
        answer: Fi,
        pick: (m) => X(m),
        switch: (m) => X(m, 0, false),
        topic: (m) => Yi(m),
        random: _i,
        begin: Ri,
        pause: Ui,
        exit: () => M("mine"),
        step: ui,
        submit: Vi,
        finish: $i,
        zoom: Qi,
        filter: (m) => R(["all", "draft", "final"][m], false),
        view: (m) => Ji(s.works[m]),
        copy: ee,
        resume: ie,
        remove: ue,
        delete: (m) => {
          s.works.splice(m, 1);
          Y();
          R(Si, false);
        },
        export: ae,
        printWork: () => gi(false),
        printBlank: () => gi(true),
      };
      (n = a[u]) == null || n.call(a, +l, e);
    });
    document.addEventListener("keydown", (i) => {
      if (!c.hidden && (i.key === "Escape" && (i.preventDefault(), N()), i.key === "Tab")) {
        const e = j("#dialog button:not(:disabled),#dialog summary").filter((u) => u.offsetWidth);
        i.shiftKey && document.activeElement === e[0] && (e[e.length - 1].focus(), i.preventDefault());
        !i.shiftKey && document.activeElement === e[e.length - 1] && (e[0].focus(), i.preventDefault());
      }
    });
    document.addEventListener("visibilitychange", () => {
      document.hidden ? (d(), I != null && I.start && K()) : ei();
    });
    window.addEventListener("pagehide", () => {
      I != null && I.start && ii();
    });
    window.addEventListener("pageshow", (i) => {
      i.persisted && I && !I.start && c.hidden && $();
    });
    H();
  }
  le();
})();
