"use strict";

(() => {
  const t = [
      {
        p: "学问学问，不懂就问",
        t: "熊猫的问号",
        y: "xué wèn xué wèn bù dǒng jiù wèn",
        s: [
          "熊猫团团读到“竹子开花”，忍不住往窗外瞧。满园的竹子，哪有一朵花？他怕同桌笑话，就把小问号藏在书角。",
          "放学时，先生问：“谁还有问题？”团团慢吞吞地举起了手。没想到，好几只小手也跟着举了起来。",
          "先生带大家翻开一本厚厚的图册。原来，有些竹子要等好多年才开一次花。第二天，团团特意留了一整页纸，准备装下更多的问号。",
          "遇到不明白的事，肯开口请教，就有机会学到新知识。",
        ],
        q: "读到一个没见过的词，怎么做能弄懂它？",
        a: ["查查词典，再向老师请教", "把那一行轻轻遮起来", "只照着字形抄写十遍"],
        w: "请教别人之前也可以先自己查一查，带着疑问学习，收获会更多。",
        times: [0, 2.938, 16.586, 28.785, 44.66],
        len: 52.884,
      },
      {
        p: "人心齐，泰山移",
        t: "拦路的大木头",
        y: "rén xīn qí tài shān yí",
        s: [
          "一场大风过后，粗粗的木头横在林间小路上。小熊抱住一头，脸都憋红了，木头只动了一点点。",
          "松鼠来推，小兔来拉。扑通！大家摔成了一团。原来，一个往东推，一个往西拉，小熊还在往上抬呢。",
          "“咱们都朝草地那边搬，听我的口令！”小兔喊起了“一、二、三”。这一次，大木头乖乖地挪到了路边。回家的路又通了！",
          "大家朝着同一个目标一起出力，再大的困难也有办法克服。",
        ],
        q: "小组要搬一摞图书，哪种办法最合适？",
        a: ["商量好路线，分成几摞一起搬", "各往自己喜欢的方向搬", "请力气最大的人独自搬完"],
        w: "有共同的目标，还要有配合，大家的力气才能用到一处。",
        times: [0, 2.848, 13.991, 27.743, 42.316],
        len: 50.652,
      },
      {
        p: "燕子低飞蛇过道，大雨不久就来到",
        t: "池塘上的小剪刀",
        y: "yàn zi dī fēi shé guò dào dà yǔ bù jiǔ jiù lái dào",
        s: [
          "小鹿在池塘边画画。一把黑色的“小剪刀”从画纸上掠过，差点儿剪掉他刚画好的云。",
          "原来是燕子！平时它在高高的天上飞，今天怎么贴着水面打转？小鹿仔细看去，发现水面上有好多飞得很低的小虫子，燕子正忙着捉虫呢。",
          "风带来了湿湿的气息。小鹿想起奶奶教的谚语，收好画纸，穿上雨衣。刚走到家门口，雨点就给池塘画上了一个个圆圈。",
          "燕子低飞等现象有时是下雨的信号。天气会变化，还要结合天气预报来判断。",
        ],
        q: "看见燕子低飞，准备出门的你会怎么想？",
        a: ["可能要下雨，先看看天气预报", "今天一定会下一整天大雨", "明天早晨一定会出太阳"],
        w: "谚语记录的是常见现象，只凭燕子的飞行高度还不能断定天气。",
        times: [0, 4.296, 14.301, 31.078, 45.704],
        len: 57.348,
      },
      {
        p: "吃一堑，长一智",
        t: "滚下坡的苹果",
        y: "chī yī qiàn zhǎng yī zhì",
        s: [
          "小刺猬第一次去果园帮忙，恨不得把所有的苹果都装进一个筐。他把筐放在斜坡上，转身去摘最后一个。",
          "咕噜噜！筐一歪，红苹果争先恐后地滚下了坡。小刺猬追了半天，才从草丛里捡回最后一个。",
          "第二天，他先找了块平地，又在筐边垫了两块石头。苹果装到八分满，他就送回家一趟。这回，连最调皮的那一个也没跑掉。",
          "遇到挫折后想清原因，下一次就能做得更好。堑原指壕沟，在这里比喻挫折。",
        ],
        q: "上次忘带画笔，这次怎么做才算长了智慧？",
        a: ["前一天按清单检查画具", "请同桌每天多带一套", "只记得上次很难过"],
        w: "找到容易出错的地方，再想个办法避免重犯，才算把教训用上了。",
        times: [0, 2.691, 14.895, 26.533, 41.837],
        len: 53.1,
      },
      {
        p: "早起的鸟儿有虫吃",
        t: "清晨的红风筝",
        y: "zǎo qǐ de niǎo ér yǒu chóng chī",
        s: [
          "小鸡想去草坡上放风筝。可他总是等到太阳晒暖了被窝才起床。等他找到线轴，吃完早饭，山谷里的晨风早就停了。",
          "这天晚上，他把风筝和线轴放在门边，早早钻进被窝。第二天，天边刚泛起粉红色，他就听见了树叶的沙沙声。",
          "小鸡吃好早饭，跑上草坡。一阵晨风托住风筝，它越飞越高。山谷里第一只红风筝，原来是他的！",
          "早点准备，主动行动，就更容易抓住合适的机会。",
        ],
        q: "明天班里要选故事会主持人，今天可以做什么？",
        a: ["提前选段故事，练习讲给家人听", "等上台以后再想讲什么", "只把闹钟拨早，别的都不准备"],
        w: "早点行动的好处在于有时间准备，机会来时更有把握。",
        times: [0, 2.737, 17.04, 30.311, 42.821],
        len: 50.328,
      },
      {
        p: "单丝不成线，独木不成林",
        t: "打转的小木船",
        y: "dān sī bù chéng xiàn dú mù bù chéng lín",
        s: [
          "水獭兄弟要把一筐鲜桃送到河对岸。哥哥说：“我划得快，你歇着！”他使劲划左边的桨，小船转了个圈，又回到了柳树旁。",
          "弟弟不服气，抢过右边的活儿。哥哥收起桨，船又往另一边转了个圈。岸上的蜗牛看乐了：“你们舍不得走呀？”",
          "兄弟俩红着脸，一人坐一边，喊着号子一起划。没过多久，柳树成了身后的一小点，桃子的香味已经飘到对岸了。",
          "一根丝难成结实的线，一棵树也成不了树林。有些事需要伙伴们互相配合。",
        ],
        q: "两个人表演双人舞，怎样才能跳得整齐？",
        a: ["一起听节拍，互相看动作", "一个只顾快，一个只顾慢", "各自选一首喜欢的曲子"],
        w: "双人舞需要两个人配合，正像划船需要两边的桨一起使劲。",
        times: [0, 3.599, 18.297, 31.293, 44.459],
        len: 55.332,
      },
      {
        p: "瑞雪兆丰年",
        t: "麦田的白被子",
        y: "ruì xuě zhào fēng nián",
        s: [
          "一觉醒来，田鼠米米发现，绿油油的麦田不见了。四下白茫茫的，连田埂都找不着了。",
          "“爷爷，快去给麦苗扫雪呀！”米米扛起小扫帚。爷爷却蹲下来，轻轻拨开一小片松软的雪。瞧，底下的麦苗还绿着呢！",
          "“这场雪像一床被子，能帮麦苗挡挡寒气。等雪化了，还能润润土。”米米把扫帚放回墙角，踮着脚绕过麦田，生怕踩坏了那床白被子。",
          "冬天适时、适量的雪能给一些越冬作物保温、补水，是人们盼望丰收的好兆头。",
        ],
        q: "为什么爷爷想让这层松软的雪留在麦田里？",
        a: [
          "它可以帮麦苗保温，化了还能润土",
          "盖上雪，麦苗明天就能结出麦粒",
          "雪下得越厚，所有庄稼就长得越好",
        ],
        w: "合适的雪对这里的麦苗有好处，收成还会受许多其他因素影响。",
        times: [0, 2.111, 12.185, 27.135, 43.201],
        len: 53.928,
      },
      {
        p: "听人劝，吃饱饭",
        t: "不肯拐弯的小兔",
        y: "tīng rén quàn chī bǎo fàn",
        s: [
          "小兔要推着胡萝卜去赶集。路过茶摊，山羊爷爷劝她：“昨晚下了雨，河边的小路泥多，走石板路吧。”",
          "小兔望了望弯弯的石板路，摇摇头：“还是直路近！”才走几步，车轮就陷进了烂泥。她用力一推，泥点溅了满脸。",
          "小兔退回来，问清了石板路的走法。车轮在石板上唱着歌，到集市时，早市才刚开始。回来时，她还给山羊爷爷带了两根脆萝卜。",
          "认真听听有道理的建议，能少走弯路，少吃苦头。",
        ],
        q: "同桌提醒你作文里有两个同音字用错了，你会怎么做？",
        a: ["看一看原句，再查字典核对", "不看原句就把整段擦掉", "觉得没面子，把本子合上"],
        w: "听建议时还要自己想一想，核对以后再改才更可靠。",
        times: [0, 2.694, 14.533, 28.193, 44.374],
        len: 51.912,
      },
      {
        p: "冰冻三尺，非一日之寒",
        t: "小猫的春联",
        y: "bīng dòng sān chǐ fēi yī rì zhī hán",
        s: [
          "腊月里，小猫看到爷爷写春联，横像小桥，竖像青松。他铺开红纸，一口气写了十张，字却歪歪扭扭的。",
          "“你的笔一定有秘密！”爷爷笑着打开木箱。里面一摞摞旧纸，最底下那张的字像一群打架的小虫。“这是我小时候写的。”",
          "从那天起，小猫每天挑一个字，慢慢写，仔细比。第二年除夕，大门上贴了一副新春联。邻居们都在猜，这回是谁写的呢？",
          "厚厚的冰要经过许多寒冷的日子才能冻成。许多本领也靠长时间积累。",
        ],
        q: "刚练了两天毛笔字，笔画还不稳，怎么办？",
        a: ["每天认真练一点，隔几天比较一次", "换一支和爷爷一模一样的笔就行", "今天把一年的字全写完"],
        w: "稳稳的笔画来自日复一日的练习，给自己一点成长的时间。",
        times: [0, 3.388, 15.971, 30.19, 45.302],
        len: 55.764,
      },
      {
        p: "远亲不如近邻",
        t: "隔着篱笆的梨",
        y: "yuǎn qīn bù rú jìn lín",
        s: [
          "松鼠家的梨熟了。她隔着篱笆喊：“小浣熊，来尝尝！”两家人常常这样，你送来一碗汤，我递过去一把葱。",
          "一天下午，松鼠要给远方的姑姑寄梨。她抱着纸箱刚出门，箱底突然裂开了。梨子滚得满院子都是。",
          "篱笆那边马上伸来一双小手。小浣熊捡起梨，又找来结实的箱子和绳子。后来姑姑收到梨，回信说：“替我谢谢你的好邻居！”",
          "邻居住得近，平常互相关心，碰到急事时就能及时搭把手。",
        ],
        q: "哪件事最能让人想起这句谚语？",
        a: ["突然下雨，隔壁阿姨帮忙收了院里的被子", "远方的舅舅过年寄来一张贺卡", "自己每天给阳台上的花浇水"],
        w: "这句谚语夸的是邻里之间互相关照、及时帮忙的情谊。",
        times: [0, 2.39, 15.42, 27.718, 42.38],
        len: 51.192,
      },
      {
        p: "天上钩钩云，地上雨淋淋",
        t: "小鸭找鱼钩",
        y: "tiān shàng gōu gōu yún dì shàng yǔ lín lín",
        s: [
          "小鸭仰起脖子喊：“谁把鱼钩甩到天上去了？”小鸡们围过来。蓝天上挂着几丝白云，细细长长，末端还弯了个钩。",
          "鸭妈妈说：“你外公看到这样的云，常会把晒在外面的东西收起来。”小鸭瞧瞧亮闪闪的太阳，有点儿不信。",
          "傍晚，薄云越来越厚。第二天早晨，雨丝斜斜地飘进院子。小鸭赶紧翻开观察本，在昨天画的小钩子旁边，添上了几颗小雨点。",
          "形状像钩子的高云有时预示天气要变。多观察、多记录，就能发现天气变化的线索。",
        ],
        q: "想知道钩钩云出现后是不是常下雨，可以怎样做？",
        a: ["多记几次云的形状和后来的天气", "只记下后来下雨的那几天", "看见一次就认定每次都一样"],
        w: "下雨和没下雨的情况都要记，比较才有意义。",
        times: [0, 3.713, 17.481, 29.609, 45.368],
        len: 57.672,
      },
      {
        p: "细水长流，吃穿不愁",
        t: "小熊的蜂蜜罐",
        y: "xì shuǐ cháng liú chī chuān bù chóu",
        s: [
          "小熊把过冬的蜂蜜摆上架子，数了又数，足足有六罐！第一天，他往面包上浇了厚厚一层，吃不完，只好连盘子一起收起来。",
          "第三天，第一罐就见了底。小熊翻翻日历，离春天还有好长一段日子呢。",
          "他拿来一把小勺，每次先舀一点，吃完再添。冬去春来，窗边开出了第一朵黄花。小熊打开最后一罐，正好够和来做客的朋友们一起分享。",
          "像细细的水慢慢流一样，有计划地使用东西，减少浪费，就能用得更久。",
        ],
        q: "班里只有一盒彩纸，要用一个月，该怎样安排？",
        a: ["按需要取纸，留下边角做小装饰", "第一天就把所有彩纸都剪成碎片", "把彩纸锁起来，一张也不用"],
        w: "按需要取用，能用的边角也不浪费，有限的材料就能派上更多用场。",
        times: [0, 3.267, 17.743, 26.55, 43.241],
        len: 53.172,
      },
      {
        p: "不怕学不成，只怕心不诚",
        t: "小兔的第一只篮子",
        y: "bù pà xué bù chéng zhǐ pà xīn bù chéng",
        s: [
          "兔奶奶编的篮子圆溜溜的，放在地上，稳得像一只小鼓。小兔也想学，可她才绕了几圈，竹条就从指缝里弹了出来。",
          "“我没有一双会编篮子的手。”小兔把手藏到背后。奶奶翻过自己的手掌：“你看，这两只手小时候也常常放跑竹条。”",
          "小兔坐回小板凳，盯着奶奶的手，看一遍，试一遍。过了几天，她拎着一只歪歪的小篮子走进花园。那里面，稳稳地躺着三朵小花。",
          "学本领时遇到困难很平常，愿意用心学、耐心试，就有机会学会。",
        ],
        q: "折纸船时总是折歪，哪种做法最像故事里的小兔？",
        a: ["找到折歪的那一步，看清楚再试试", "请朋友替自己折好所有纸船", "认定自己的手不适合折纸"],
        w: "把难处找出来，肯看、肯试，就是在用心学。",
        times: [0, 3.701, 17.147, 30.767, 46.3],
        len: 55.98,
      },
      {
        p: "赠人玫瑰，手有余香",
        t: "蓝伞下的歌声",
        y: "zèng rén méi guī shǒu yǒu yú xiāng",
        s: [
          "放学时，雨下得像一道珠帘。小狐狸撑开蓝伞，看见小老鼠把一片湿透的树叶顶在头上，正发愁呢。",
          "“到我的伞下来吧！”小狐狸把伞往旁边挪了挪。小老鼠迈着小碎步，嘴里哼起了歌。嗒嗒，滴滴，雨点儿落在伞上，像在为他打拍子。",
          "送完小老鼠，小狐狸独自走过长长的小巷。奇怪，巷子和平常一样长，她却一点儿也不觉得闷。那支欢快的歌，还在她心里唱呢。",
          "真心帮助别人时，自己心里也会留下快乐，就像送花的手上留着花香。",
        ],
        q: "你帮新同学找到了教室，心里也暖暖的。这份暖意像什么？",
        a: ["送出玫瑰后留在手上的花香", "把一把新伞藏在柜子里", "一阵吹得人发冷的风"],
        w: "帮助别人的快乐，常常也会留在自己心里。",
        times: [0, 3.1, 14.938, 30.988, 46.775],
        len: 56.664,
      },
      {
        p: "朝霞不出门，晚霞行千里",
        t: "落在湖里的红绸带",
        y: "zhāo xiá bù chū mén wǎn xiá xíng qiān lǐ",
        s: [
          "傍晚，小猫收起鱼竿，发现湖面上漂着一条好长的红绸带。他抬头一看，原来是西边的云被夕阳染红了。",
          "“明天去山那边看外婆，带不带伞呢？”爸爸念起一句谚语。小猫听完，把背包里的小雨伞拿了出来。",
          "“别急呀！”爸爸打开天气预报。明天上午晴，山里午后却可能有阵雨。小猫又把伞装好，画了一条红绸带，准备送给外婆。",
          "有些地方的人用早晚的彩霞猜测天气。各地的情况不一样，出门前还要看看目的地的预报。",
        ],
        q: "傍晚看见了红霞，明天远足前还要做什么？",
        a: ["查看要去的地方的天气预报", "认定路上每个地方都会晴天", "认定明天整天一定下大雨"],
        w: "一句天气谚语概括不了沿途各地的天气，出行要看具体预报。",
        times: [0, 3.773, 16.262, 28.206, 43.799],
        len: 56.052,
      },
      {
        p: "前人栽树，后人乘凉",
        t: "寄给未来的树荫",
        y: "qián rén zāi shù hòu rén chéng liáng",
        s: [
          "每到夏天，熊猫爷爷就和团团坐在村口的大树下吃西瓜。爷爷说：“我小时候，你太爷爷在这儿种下了一棵小树苗。”",
          "团团歪着脑袋看了半天。大树底下能坐下半个村子的人，原来它也有那么小的时候！",
          "第二天，团团和爷爷在新修的小路旁种了一棵树。团团量量地上小小的影子，笑了：“先寄给未来一小片。等以后的孩子来拆信时，就有一大片啦！”",
          "今天肯为大家做些长远的好事，以后的人也能从中受益。",
        ],
        q: "哪件事和团团栽树的想法最接近？",
        a: ["毕业时把读过的好书留给下一届同学", "把所有新书都藏在自己的抽屉里", "只给今天来上课的自己带点心"],
        w: "图书留在班级里，以后的同学也能受益，就像长大的树能给后来人遮阴。",
        times: [0, 3.253, 16.221, 25.949, 43.416],
        len: 51.912,
      },
      {
        p: "拳不离手，曲不离口",
        t: "竹林里的那一小节",
        y: "quán bù lí shǒu qǔ bù lí kǒu",
        s: [
          "小熊会吹一首好听的曲子。可每次吹到中间，笛声都会突然拐个弯，像小鸭打了个喷嚏。",
          "他真想把那一小节跳过去。竹枝上的小鸟却偏偏爱学那一声。小熊听着听着，也笑了。他把那几个音单独挑出来，先慢慢吹，再连起来吹。",
          "每天傍晚，竹林里都响起同一段笛声。终于有一天，小鸟跟着他，从第一个音一直唱到了最后。那个喷嚏不见啦！",
          "练拳的人常练拳，唱曲的人常唱曲。学会一项本领以后，也要经常练习，才能越来越熟练。",
        ],
        q: "一段舞步总跟不上音乐，你准备怎么练？",
        a: ["把难的几步拆开，每天跟着节拍练", "只练最熟悉的开头", "等演出那天再把整段看一遍"],
        w: "经常练习，还要肯花时间练不熟的地方。",
        times: [0, 3.048, 13.472, 30.96, 44.645],
        len: 57.744,
      },
      {
        p: "三个臭皮匠，顶个诸葛亮",
        t: "鸟屋的三张画",
        y: "sān gè chòu pí jiàng dǐng gè zhū gě liàng",
        s: [
          "小鸡和松鼠想给小鸟做一间屋子。小鸡画了一个大大的门，松鼠画了一个尖尖的顶。可屋子才摆上窗台，就被风吹得摇摇晃晃。",
          "“我也来画一张！”小刺猬画了一个宽宽的底座，还在背面添了两个固定用的小孔。",
          "他们把三张画摆在一起，挑出各自的好点子。大门改得正合适，斜屋顶能挡雨，底座也固定好了。春天来了，小鸟真的搬进了新家。",
          "几个人一起动脑筋，各自贡献好办法，就可能想出一个人没想到的好主意。",
        ],
        q: "小组要设计班级图书角，怎样用上这句谚语？",
        a: ["大家各画一张图，再合起来挑好点子", "只许画得最快的人出主意", "把大家的图叠起来，随便拿第一张"],
        w: "这句谚语强调把不同人的智慧合起来，人数多还要会商量。",
        times: [0, 3.548, 18.927, 28.092, 44.075],
        len: 54.36,
      },
      {
        p: "鱼儿出水跳，风雨就来到",
        t: "小鱼的跳高比赛",
        y: "yú ér chū shuǐ tiào fēng yǔ jiù lái dào",
        s: [
          "傍晚，池塘里扑通一声，溅起一圈水花。一条小鱼跳出了水面。接着，第二条、第三条也跳了起来。",
          "“是在比跳高吗？”石头上的小狐狸看得入了迷。外公看看闷沉沉的天，说：“我小时候见过这样的场面，有几回，后来就下雨了。”",
          "他们回家收好了院里的竹席。夜里，窗外果然响起了雨声。过了几天，小狐狸又看见鱼跳，可那天一直是晴天。他把两次见闻都记了下来。",
          "有些时候，鱼跃出水面和天气变化有关。鱼儿跳跃还有其他原因，看见鱼跳也可能遇上晴天。",
        ],
        q: "第二次鱼跳后没有下雨，小狐狸应该怎样记？",
        a: ["照实记录鱼跳和晴天", "把晴天改成下雨，让它符合谚语", "把第二次的记录撕掉"],
        w: "把不同的结果都留下来，才能知道一句经验在哪些时候有用。",
        times: [0, 3.565, 16.111, 31.211, 48.44],
        len: 61.884,
      },
      {
        p: "耳听为虚，眼见为实",
        t: "会发光的蘑菇",
        y: "ěr tīng wéi xū yǎn jiàn wéi shí",
        s: [
          "“林子里有会发光的蘑菇！”小猫听到这个消息，拉着山羊爷爷去看。果然，树桩旁的蘑菇一闪一闪，像一盏盏小灯。",
          "小猫正要跑去告诉朋友，爷爷说：“再看一会儿。”他们站在小路上静静地等。忽然，一片云遮住了太阳，小灯全灭了。",
          "云慢慢飘开，一束阳光又照到蘑菇上。小猫这才看清，闪闪发亮的是伞盖上的小水珠。他回去给朋友讲了一个更有趣的故事。",
          "听来的消息未必准确，亲自观察、反复核实，才能更接近事情的真相。",
        ],
        q: "有人说操场上的树开出了蓝花，你想怎样弄清楚？",
        a: ["去仔细看一看，弄清蓝色的东西是什么", "先把消息告诉所有同学", "听到两个人都这样说，就当成事实"],
        w: "小猫耐心看了光线的变化，才发现亮光来自水珠。",
        times: [0, 3.123, 16.693, 30.815, 45.883],
        len: 55.944,
      },
      {
        p: "一分耕耘，一分收获",
        t: "小狐狸的金色稻田",
        y: "yī fēn gēng yún yī fēn shōu huò",
        s: [
          "春天，小狐狸在田里插下最后一棵秧苗，拍拍爪子说：“好啦，秋天来收米饭！”小兔笑了：“米饭可不会自己跑进碗里。”",
          "夏天的太阳火辣辣的。小狐狸一趟趟跑去看田里的水，弯下腰拔草。一天傍晚，他忽然发现，绿叶中间悄悄探出了一串小小的稻穗。",
          "秋风一吹，整块稻田翻起金色的浪。小狐狸和小兔收下稻谷，晒干，碾成米。捧起第一碗热腾腾的米饭，小狐狸说：“我吃到春天和夏天的味道啦！”",
          "耕耘原指在田里劳作。想有收获，就要像照料庄稼一样，踏踏实实地付出努力。",
        ],
        q: "哪个小朋友的经历最像小狐狸种稻？",
        a: [
          "每天练习跳绳，后来能连跳五十下",
          "把绳子放进书包，等它自己打好结",
          "只看别人跳绳，就盼着自己得第一",
        ],
        w: "一天天的练习就像一次次拔草、看水，进步是慢慢积累起来的。",
        times: [0, 3.059, 16.89, 32.966, 50.605],
        len: 62.028,
      },
      {
        p: "独脚难行，孤掌难鸣",
        t: "一床彩虹被",
        y: "dú jiǎo nán xíng gū zhǎng nán míng",
        s: [
          "小兔想用碎布给布娃娃缝一床彩虹被。她刚把红布和黄布对齐，旁边的蓝布又滑到桌底下去了。",
          "小刺猬把线轴放到桌上：“我能帮什么忙？”小兔想了想，请他按花样把布块排好，一块一块递过来。",
          "这边一声“绿色”，那边就递过一片春天；这边一声“蓝色”，那边就送来一角天空。天黑以前，布娃娃盖上了全村最小的一道彩虹。",
          "一只手掌拍不响。一个人力量有限，找到合适的帮手，互相配合，事情就容易多了。",
        ],
        q: "卷起一张很长的画纸时，两头总卷不齐，可以怎样做？",
        a: ["请伙伴扶住一端，商量好一起慢慢卷", "把画纸揉成一团再打开", "只管自己这边，另一端随它去"],
        w: "两个人各照顾一端，就能解决一个人顾不过来的难题。",
        times: [0, 3.123, 14.542, 26.267, 40.707],
        len: 52.596,
      },
      {
        p: "春雨贵如油",
        t: "落进田里的宝贝",
        y: "chūn yǔ guì rú yóu",
        s: [
          "春天到了，村里好久没有下雨。小兔跟着妈妈去看秧田，水沟里的水只剩浅浅一层，田边的泥巴也裂开了小口子。",
          "夜里，屋檐忽然滴答、滴答地唱起来。妈妈推开窗，高兴地说：“宝贝来啦！”小兔伸出手，掌心只有几颗凉凉的雨滴。",
          "一连下了两天小雨。水沟又亮了，泥土又软了，小兔端着绿油油的秧苗走进水田。她这才懂得，妈妈说的宝贝，正是那些小雨滴。",
          "在春天缺水的地方，一场及时的雨能滋润土地、帮助庄稼生长，所以人们把春雨看得十分珍贵。",
        ],
        q: "这里把春雨比作油，想说的是什么？",
        a: ["干旱时，及时的春雨很宝贵", "雨水摸起来和油一样滑", "春天落下的雨能变成食用油"],
        w: "田里正缺水，雨就格外珍贵。这个比喻说的是春雨的价值。",
        times: [0, 2.063, 15.257, 29.083, 44.255],
        len: 56.484,
      },
      {
        p: "不怕路长，只怕志短",
        t: "山顶有多远",
        y: "bù pà lù cháng zhǐ pà zhì duǎn",
        s: [
          "小鹿想去山顶看云海。一出门，他就被弯弯曲曲的山路吓住了。“这么远，走到明天也走不完吧？”",
          "“先走到那棵松树，好吗？”爸爸提议。松树旁有一丛小蓝花。看完花，他们又约好走到前面的凉亭，坐下来喝口水。",
          "一棵树，一座亭，一段石阶。小鹿数着一个个小目标，不知不觉走到了山顶。白云在脚下翻着浪，他转身一看，山脚的小屋只有芝麻那么大了。",
          "路再长，也可以一段一段走。做事有决心，把大目标拆成能完成的小目标，就有勇气继续前进。",
        ],
        q: "想读完一本很厚的故事书，哪种计划更容易坚持？",
        a: ["每天读一小节，读完做个记号", "只数一数还剩多少页", "等哪天能一口气读完再开始"],
        w: "每天读一小节，就像小鹿先走到下一棵松树，小目标能帮我们走得更远。",
        times: [0, 3.081, 14.781, 29.689, 46.527],
        len: 59.94,
      },
    ],
    m5 = [
      "img/t0.webp?v=a21bd555f6",
      "img/t1.webp?v=7c19043290",
      "img/t2.webp?v=f2f9a7572f",
      "img/t3.webp?v=0cb8d465ef",
      "img/t4.webp?v=e3dd50153b",
      "img/t5.webp?v=ec9d72c8be",
      "img/t6.webp?v=4eb7168728",
      "img/t7.webp?v=1f92c690b6",
      "img/t8.webp?v=bd277e597c",
      "img/t9.webp?v=bbc07fdcdf",
      "img/t10.webp?v=b511cfd211",
      "img/t11.webp?v=b50ac63824",
      "img/t12.webp?v=4bcdeb2dc8",
      "img/t13.webp?v=6d7a722133",
      "img/t14.webp?v=12f556cfa0",
      "img/t15.webp?v=cd8657ee0d",
      "img/t16.webp?v=4a4c54fafb",
      "img/t17.webp?v=2f532435b5",
      "img/t18.webp?v=af9a4c6d53",
      "img/t19.webp?v=7aa9b6f47e",
      "img/t20.webp?v=df3a510f6a",
      "img/t21.webp?v=066aa60653",
      "img/t22.webp?v=d827da937d",
      "img/t23.webp?v=dc699317b3",
    ],
    s5 = [
      "img/c0.webp?v=37293db11e",
      "img/c1.webp?v=5361036d6b",
      "img/c2.webp?v=77929f834c",
      "img/c3.webp?v=200afcfd8e",
      "img/c4.webp?v=bc658a3a3e",
      "img/c5.webp?v=877aea772c",
      "img/c6.webp?v=f5663a62d7",
      "img/c7.webp?v=44620d54b3",
      "img/c8.webp?v=ccdf9dbfb0",
      "img/c9.webp?v=3a7af76b90",
      "img/c10.webp?v=c4d6376ce3",
      "img/c11.webp?v=46a8486d59",
      "img/c12.webp?v=ac5e35fce9",
      "img/c13.webp?v=4ac0cf9255",
      "img/c14.webp?v=2e72c92dae",
      "img/c15.webp?v=cef05b5ae8",
      "img/c16.webp?v=c452a1f596",
      "img/c17.webp?v=71d6acdcc7",
      "img/c18.webp?v=53ebfbb85c",
      "img/c19.webp?v=2fc3dbbef3",
      "img/c20.webp?v=a325c48158",
      "img/c21.webp?v=068e4725d1",
      "img/c22.webp?v=950e60015a",
      "img/c23.webp?v=2f1104256a",
    ],
    f = [
      "audio/s00.mp3?v=4506766722",
      "audio/s01.mp3?v=099544e877",
      "audio/s02.mp3?v=be86888266",
      "audio/s03.mp3?v=baf1f2892e",
      "audio/s04.mp3?v=49d25e12dc",
      "audio/s05.mp3?v=a3263ccd77",
      "audio/s06.mp3?v=c40c4c4474",
      "audio/s07.mp3?v=9a78890676",
      "audio/s08.mp3?v=f8866c4752",
      "audio/s09.mp3?v=151ec3b5bd",
      "audio/s10.mp3?v=1ed784da38",
      "audio/s11.mp3?v=d43d2d3ec2",
      "audio/s12.mp3?v=8241808e18",
      "audio/s13.mp3?v=ee24571672",
      "audio/s14.mp3?v=9777ff2adc",
      "audio/s15.mp3?v=f9d63908e0",
      "audio/s16.mp3?v=24cad04bf8",
      "audio/s17.mp3?v=85e061af47",
      "audio/s18.mp3?v=f330270276",
      "audio/s19.mp3?v=bd4969c32b",
      "audio/s20.mp3?v=c7f99d6f59",
      "audio/s21.mp3?v=11c061643f",
      "audio/s22.mp3?v=4089f75c27",
      "audio/s23.mp3?v=4027395c49",
    ],
    F = ["audio/star.mp3?v=80d27afd0a", "audio/retry.mp3?v=497d731c86"],
    L5 = {
      book: '<path d="M12 6Q8 3 2 4.5v15Q8 18 12 21q4-3 10-1.5v-15Q16 3 12 6v15"/>',
      heart:
        '<path d="M20.5 5.2a5.6 5.6 0 0 0-8.5.7 5.6 5.6 0 0 0-8.5-.7C-1 10 3.4 15.3 12 21 20.6 15.3 25 10 20.5 5.2Z"/>',
      history: '<path d="M3 11a9 9 0 1 1 2.2 7M2 5v6h6M12 7v5l3 2"/>',
      search: '<circle cx="10" cy="10" r="7.1"/><path d="m15.3 15.3 5.9 5.9"/>',
      close: '<path d="m5 5 14 14M19 5 5 19"/>',
      sun: '<circle cx="12" cy="12" r="5.4" fill="currentColor" stroke="none"/><path d="M12 1v2.4M12 20.6V23M1 12h2.4M20.6 12H23M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2" stroke-width="2.2"/>',
      phones:
        '<path d="M3 15v-3a9 9 0 0 1 18 0v3M3 14q0-2 2-2h2q1 0 1 1v7q0 1-1 1H5q-2 0-2-2zM21 14q0-2-2-2h-2q-1 0-1 1v7q0 1 1 1h2q2 0 2-2z"/>',
      shuffle:
        '<path d="M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 4-3 5-4m4-5c1-2 3-3 5-3h2m-3-3 3 3-3 3"/>',
      sprout:
        '<g fill="currentColor" stroke="none"><path d="M12 15C9 5 18 2 23 2c.1 7.9-4.2 13-11 13ZM11 18C4 18 1 13 1 7c5-.2 12 1 10 11Z"/></g><path d="M12 21c0-3-.5-9 4-12"/>',
      friends: '<path d="M12 21C-7 9 5 0 12 7 19 0 31 9 12 21Z" fill="currentColor" stroke="none"/>',
      bulb: '<path d="M9 16c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8Z" fill="currentColor" stroke="none"/><path d="M9 18h6M10.5 21H14"/><path d="M12 5Q9 5 9 8" stroke="#fff8c4"/>',
      play: '<path d="M6 4.2c0-1 1.2-1.7 2.2-1.1l12 7.8a1.3 1.3 0 0 1 0 2.2l-12 7.8c-1 .6-2.2-.1-2.2-1.1Z" fill="currentColor" stroke="none"/>',
      pause: '<path d="M8 5v14m8-14v14" stroke-width="4.4"/>',
      prev: '<path d="m15 5-7 7 7 7"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      back: '<path d="m10 5-7 7 7 7M3 12h18"/>',
      check: '<path d="m4 13 5 5L20 6" stroke-width="2.5"/>',
      skip: '<path d="m10 2-4 3 4 3M6 5h7a8 8 0 1 1-8 8"/>',
      speaker: '<path d="M3 9v6h4l5 5V4L7 9ZM16 9q3 3 0 6m3-9q6 6 0 12"/>',
      grid: '<g stroke="none" fill="currentColor"><rect x="2" y="2" width="9" height="9" rx="2"/><rect x="13" y="2" width="9" height="9" rx="2"/><rect x="2" y="13" width="9" height="9" rx="2"/><rect x="13" y="13" width="9" height="9" rx="2"/></g>',
    };
  function L(i) {
    return (
      '<svg class="ico ' +
      i +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      L5[i] +
      "</svg>"
    );
  }
  document.querySelectorAll("[data-icon]").forEach((i) => (i.outerHTML = L(i.dataset.icon)));
  const select = (i) => document.querySelector(i),
    x = (i) => Array.from(document.querySelectorAll(i)),
    r5 = "谚语故事馆",
    _ = "tbl.fable.1",
    i5 = ["全部", "勤学成长", "团结友爱", "自然四季", "生活智慧"],
    R = ["故事书架", "我的收藏", "阅读足迹"],
    e5 = ["grid", "sprout", "friends", "sun", "bulb"],
    n = {
      stars: [],
      recent: [],
      solved: [],
      time: {},
      size: 1,
      spell: true,
      speed: 1,
    };
  try {
    Object.assign(n, JSON.parse(localStorage.getItem(_)));
  } catch {}
  const u5 = t.map((i, u) => u),
    y = 8;
  let O = 0,
    g = 0,
    r = 0,
    v = "",
    m = -1,
    W = [],
    C = [],
    l,
    b,
    X = -1,
    V,
    M,
    a5 = 0,
    P = -1,
    w,
    p,
    D = 0;
  const j = select("#search"),
    H = select("#cards"),
    k = select("#reader"),
    h = window.IntersectionObserver
      ? new IntersectionObserver(
          (i) => {
            for (const u of i)
              if (u.isIntersecting) {
                const e = u.target;
                e.src = e.dataset.src;
                h.unobserve(e);
              }
          },
          {
            rootMargin: "48px",
          },
        )
      : null;
  function G(i) {
    clearTimeout(V);
    select("#toast").hidden = false;
    select("#toast").textContent = i;
    V = setTimeout(() => (select("#toast").hidden = true), 1900);
  }
  function S() {
    try {
      localStorage.setItem(_, JSON.stringify(n));
    } catch {}
  }
  function N(i) {
    return Math.floor(i / 60) + ":" + String(Math.floor(i % 60)).padStart(2, "0");
  }
  function I5(i) {
    return i
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f\s，。！？、”“‘’.,?！!；·]/g, "");
  }
  function B(i, u = false) {
    const e = n.stars.includes(i);
    return (
      '<button data-act="fav" data-n="' +
      i +
      '" class="save" aria-pressed="' +
      e +
      '" aria-label="' +
      (e ? "取消收藏" : "收藏") +
      t[i].t +
      '">' +
      L("heart") +
      (u ? (e ? "已收藏" : "收藏") : "") +
      "</button>"
    );
  }
  function O5() {
    return (O === 1 ? n.stars : O === 2 ? n.recent : u5).filter((i) => {
      const u = t[i];
      return u && (!g || i % 4 === g - 1) && (!v || I5([u.t, u.p, u.y, ...u.s].join(" ")).includes(v));
    });
  }
  function d() {
    if (
      ((W = O5()),
      (r = Math.max(0, Math.min(r, Math.ceil(W.length / y) - 1))),
      (select("#feature").hidden = !!O || !!v || !!g),
      (select("#clear").hidden = !j.value),
      (select("#sectionName").textContent = R[O]),
      (select("#searchInfo").textContent = v ? "在" + R[O] + "中找到 " + W.length + " 篇故事" : ""),
      x("nav button").forEach((e, a) => {
        a === O ? e.setAttribute("aria-current", "page") : e.removeAttribute("aria-current");
      }),
      (select("#topics").innerHTML = i5
        .map(
          (e, a) =>
            '<button class="chip" data-act="cat" data-n="' +
            a +
            '" aria-pressed="' +
            (g === a) +
            '">' +
            L(e5[a]) +
            e +
            "</button>",
        )
        .join("")),
      (select(".switch").hidden = W.length <= y),
      h && h.disconnect(),
      (H.innerHTML = W.slice(r * y, r * y + y)
        .map((e, a) => {
          const s = t[e],
            o =
              '<img width="432" height="288" ' +
              (h && a >= 4 ? "data-" : "") +
              'src="' +
              s5[e] +
              '" alt="" decoding="async">';
          return (
            '<article><button data-act="story" data-n="' +
            e +
            '" class="card"><span class="cover">' +
            o +
            (n.solved.includes(e) ? '<span class="done">' + L("check") + "已完成</span>" : "") +
            '</span><span class="words"><strong>' +
            s.t +
            "</strong><span>" +
            s.p +
            "</span></span></button>" +
            B(e) +
            '<button data-act="listen" data-n="' +
            e +
            '" class="quick" aria-label="听故事，' +
            s.t +
            '">' +
            L("phones") +
            N(s.len) +
            "</button></article>"
          );
        })
        .join("")),
      h && H.querySelectorAll("img[data-src]").forEach((e) => h.observe(e)),
      !W.length)
    ) {
      let e = v || g ? "这里暂时没有匹配的故事" : O === 1 ? "还没有收藏的故事" : "还没有阅读足迹",
        a =
          v || g
            ? "试试其他关键词，或换一个分类。"
            : O === 1
              ? "点一下封面上的爱心，就能把故事放在这里。"
              : "打开一篇故事，读过的故事就会出现在这里。";
      H.innerHTML =
        '<div id="empty">' +
        L(O === 1 ? "heart" : O === 2 ? "history" : "search") +
        "<h3>" +
        e +
        "</h3><p>" +
        a +
        '</p><button class="cta" data-act="' +
        (v || g ? "reset" : "home") +
        '">' +
        (v || g ? "查看全部" : "去故事馆") +
        "</button></div>";
    }
    const i = Math.ceil(W.length / y),
      u = (e, a, s, o) =>
        '<button data-act="page" data-n="' +
        e +
        '" aria-label="' +
        s +
        '" ' +
        (o ? "disabled" : e === r ? 'aria-current="page"' : "") +
        ">" +
        a +
        "</button>";
    select("#pages").innerHTML =
      i < 2
        ? ""
        : u(r - 1, L("prev"), "上一页", r === 0) +
          Array.from(
            {
              length: i,
            },
            (e, a) => u(a, a + 1, "第" + (a + 1) + "页"),
          ).join("") +
          u(r + 1, L("next"), "下一页", r + 1 >= i);
  }
  function E() {
    v = I5(j.value);
    r = 0;
    d();
  }
  function T(i) {
    O = i;
    g = r = 0;
    j.value = v = "";
    select("#searchBox").classList.remove("show");
    select("#find").setAttribute("aria-expanded", "false");
    d();
    window.scrollTo(0, 0);
  }
  function $(i) {
    r = i;
    d();
    select("#shelf").getBoundingClientRect().top < 0 &&
      select("#shelf").scrollIntoView({
        block: "start",
      });
  }
  function t5(i, u) {
    const e = n.stars.includes(i);
    n.stars = e ? n.stars.filter((a) => a !== i) : [i, ...n.stars];
    S();
    m >= 0 || O !== 1 ? (u.outerHTML = B(i, m >= 0)) : d();
    G(e ? "已取消收藏" : "已放进我的收藏");
  }
  function p5(i) {
    let u = 0,
      e = i.y.split(" ");
    return i.p
      .split("，")
      .map(
        (a) =>
          "<span>" +
          Array.from(a)
            .map((s) => "<ruby>" + s + "<rt>" + e[u++] + "</rt></ruby>")
            .join("") +
          "</span>",
      )
      .join("<em>，</em><wbr>");
  }
  function Z() {
    k.dataset.size = n.size;
    k.classList.toggle("unspell", !n.spell);
    select("#spell").setAttribute("aria-pressed", n.spell);
    select("#size").innerHTML = ["A<small>小</small>", "A<small>中</small>", "A<small>大</small>"][n.size];
    select("#speed").textContent = n.speed + "×";
  }
  function Y(i) {
    if (m < 0) return;
    const u = t[m];
    i = Math.max(0, Math.min(i, u.len));
    select("#slider").value = i;
    select("#slider").style.setProperty("--pct", (100 * i) / u.len + "%");
    select("#elapsed").textContent = N(i);
    const e = u.times.filter((a) => a <= i + 0.03).length - 1;
    e !== X &&
      ((X = e), x('[data-act="line"]').forEach((a) => a.classList.toggle("now", +a.dataset.n === e)));
  }
  function J(i) {
    m < 0 || ((n.time[m] = i > t[m].len - 1 ? 0 : Math.max(0, i)), S());
  }
  function A(i) {
    m < 0 ||
      ((select("#play").innerHTML = L(i ? "pause" : "play")),
      select("#play").setAttribute("aria-label", i ? "暂停朗读" : "播放朗读"),
      select(".reading").classList.toggle("talking", i));
  }
  function z() {
    if ((D++, p && (p.abort(), (p = null)), b && (b.pause(), (b = null)), !l)) return;
    const i = l;
    l = null;
    i.pause();
    i.removeAttribute("src");
    i.load();
    w && (URL.revokeObjectURL(w), (w = null));
  }
  function Q() {
    m >= 0 && k.classList.toggle("mini", !!l && select(".poster").getBoundingClientRect().bottom < 48);
  }
  window.addEventListener("scroll", Q, {
    passive: true,
  });
  window.addEventListener("resize", Q);
  async function K(i) {
    const u = ++D;
    if (
      (p && (p.abort(), (p = null)),
      b && b.pause(),
      i !== undefined && Y(i),
      /^https?:$/.test(location.protocol) && !f[m].startsWith("data:") && !l)
    ) {
      p = new AbortController();
      select("#play").classList.add("busy");
      try {
        const a = await fetch(f[m], {
          signal: p.signal,
        });
        if (!a.ok) throw Error();
        const s = await a.arrayBuffer();
        if (u !== D) return;
        w = URL.createObjectURL(
          new Blob([s], {
            type: "audio/mpeg",
          }),
        );
      } catch {
        if (u !== D) return;
      }
      p = null;
      select("#play").classList.remove("busy");
    }
    if (!l) {
      const a = m,
        s = t[a],
        o = (l = new Audio());
      o.addEventListener("timeupdate", () => {
        o !== l ||
          o.readyState < 1 ||
          (Y(o.currentTime),
          P !== Math.floor(o.currentTime) && ((P = Math.floor(o.currentTime)), J(o.currentTime)));
      });
      o.addEventListener("playing", () => {
        o === l && A(true);
      });
      o.addEventListener("pause", () => {
        o === l && (A(false), J(o.currentTime));
      });
      o.addEventListener("ended", () => {
        o === l && (A(false), J(0), Y(0));
      });
      o.addEventListener("error", () => {
        o === l && (A(false), G("音频未能加载，请重新点播放"), z());
      });
      o.src = w || f[a];
    }
    Q();
    const e = l;
    i !== undefined && (e.currentTime = i);
    e.playbackRate = n.speed;
    e.play().catch((a) => {
      l === e && a.name !== "AbortError" && (A(false), G("请点播放按钮重试"));
    });
  }
  function U(i, u) {
    z();
    m = i;
    P = X = -1;
    k.classList.remove("mini");
    const e = t[i];
    n.recent = [i, ...n.recent.filter((c) => c !== i)];
    S();
    document.title = e.t + " · 谚语故事馆";
    select("#library").hidden = true;
    k.hidden = false;
    const a = [
        [1, 0, 2],
        [2, 1, 0],
        [0, 2, 1],
        [1, 2, 0],
        [0, 1, 2],
        [2, 0, 1],
      ][(i * 7 + 3) % 6],
      s = C.indexOf(i);
    k.innerHTML = `<header class="readerTools">
 <div class="rwrap tools"><button data-act="return">${L("back")}返回书架</button>
 <div><button data-act="spell" id="spell">拼音</button><button id="size" data-act="size" aria-label="切换字号"></button>${B(i, true)}</div></div></header>
 <main class="rwrap reading"><aside><div class="plate">
 <img class="poster" src="${m5[i]}" width="432" height="288" alt="${e.t}故事插图">
 <div class="deck"><button id="play" data-act="play" aria-label="播放朗读">${L("play")}</button>
 <div class="track"><div class="timing"><b>听故事</b><span><span id="elapsed">0:00</span> / ${N(e.len)}</span></div><input type="range" id="slider" value="0" min="0" max="${e.len}" step=".01" aria-label="朗读进度"></div>
 <button id="speed" data-act="speed" aria-label="切换朗读速度"></button>
 <button id="again" data-act="restart" aria-label="从头播放">${L("skip")}</button></div></div>
 <p class="guide">${L("speaker")}点一下文字，就能从这一段开始听</p></aside>
 <div class="paper"><div class="smallTitle">${L(e5[(i % 4) + 1])}${i5[(i % 4) + 1]}</div><h1>${e.t}</h1>
 <button class="saying" aria-label="朗读谚语，${e.p}" data-act="line" data-n="0">${p5(e)}</button>
 <div class="paragraphs">${e.s
   .slice(0, 3)
   .map((c, q) => '<button class="piece" data-act="line" data-n="' + (q + 1) + '">' + c + "</button>")
   .join("")}</div>
 <button class="piece lesson" data-act="line" data-n="4"><b>${L("bulb")}谚语的意思</b>${e.s[3]}</button>
 <section class="quiz"><h2>${L("sprout")}想一想</h2><h3>${e.q}</h3>
 ${a.map((c, q) => '<button data-act="answer" data-n="' + c + '"><span>' + "ABC"[q] + "</span>" + e.a[c] + "</button>").join("")}
 <div id="response" role="status"></div></section>
 <div class="after"><button data-act="return">${L("book")}回到书架</button>${C.length > 1 ? '<button class="cta" data-act="next">' + (s === C.length - 1 ? "回到第一篇" : "下一篇") + L("next") + "</button>" : ""}</div>
 </div></main>`;
    Z();
    let o = n.time[i] || 0;
    Y(o);
    select("#slider").addEventListener("input", (c) => {
      let q = +c.target.value;
      Y(q);
      J(q);
      l ? (l.currentTime = q) : p && K(q);
    });
    window.scrollTo(0, 0);
    u && K(o);
  }
  function o5(i, u, e = false) {
    if (
      ((M = document.activeElement), (a5 = window.scrollY), (C = [...W]), C.includes(i) || (C = [...u5]), !e)
    )
      try {
        history.pushState(
          {
            read: true,
          },
          "",
          "#story-" + (i + 1),
        );
      } catch {}
    U(i, u);
  }
  function n5() {
    z();
    m = -1;
    document.title = r5;
    k.hidden = true;
    k.innerHTML = "";
    select("#library").hidden = false;
    const i = M == null ? undefined : M.dataset;
    if ((d(), i != null && i.act)) {
      const u = select('[data-act="' + i.act + '"][data-n="' + i.n + '"]');
      u &&
        u.focus({
          preventScroll: true,
        });
    }
    window.scrollTo(0, a5);
  }
  function g5(i, u) {
    p && (z(), select("#play").classList.remove("busy"));
    b && b.pause();
    l && !l.paused && l.pause();
    const e = t[m],
      a = u === 0;
    b = new Audio(a ? F[0] : F[1]);
    b.volume = 0.38;
    b.play().catch(() => {});
    i.classList.add(a ? "good" : "bad");
    a
      ? (n.solved.includes(m) || n.solved.push(m),
        S(),
        x('[data-act="answer"]').forEach((o) => {
          o.disabled = true;
          o.classList.remove("bad");
        }))
      : (i.disabled = true);
    const s = select("#response");
    s.className = a ? "correct" : "sorry";
    s.textContent = a ? "答对啦！" + e.w : "再想一想，读读上面的谚语释义，再选一次吧。";
    s.getBoundingClientRect().bottom > innerHeight &&
      s.scrollIntoView({
        block: "nearest",
      });
  }
  function l5() {
    var u;
    const i = Number((u = location.hash.match(/^#story-(\d+)$/)) == null ? undefined : u[1]) - 1;
    t[i] ? (m < 0 ? o5(i, false, true) : U(i, false)) : m >= 0 && n5();
  }
  window.addEventListener("popstate", l5);
  "scrollRestoration" in history && (history.scrollRestoration = "manual");
  document.addEventListener("click", (i) => {
    var s;
    const u = i.target.closest("[data-act]");
    if (!u) return;
    const e = +u.dataset.n,
      a = u.dataset.act;
    switch (a) {
      case "home":
        T(0);
        break;
      case "nav":
        T(e);
        break;
      case "find": {
        let o = select("#searchBox").classList.toggle("show");
        u.setAttribute("aria-expanded", o);
        o ? j.focus() : ((j.value = ""), E());
        break;
      }
      case "clear":
        j.value = "";
        E();
        j.focus();
        break;
      case "reset":
        T(O);
        break;
      case "cat":
        g = e;
        r = 0;
        d();
        break;
      case "more":
        $((r + 1) % Math.ceil(W.length / y));
        break;
      case "page":
        $(e);
        break;
      case "fav":
        t5(e, u);
        break;
      case "listen":
      case "story":
        o5(e, a === "listen");
        break;
      case "return":
        if ((s = history.state) != null && s.read) history.back();
        else {
          try {
            history.replaceState(null, "", location.href.split("#")[0]);
          } catch {}
          n5();
        }
        break;
      case "next": {
        const o = C[(C.indexOf(m) + 1) % C.length];
        try {
          history.replaceState(history.state, "", "#story-" + (o + 1));
        } catch {}
        U(o, false);
        break;
      }
      case "play":
        l && !l.paused
          ? l.pause()
          : K(+select("#slider").value >= t[m].len - 0.1 ? 0 : +select("#slider").value);
        break;
      case "restart":
        K(0);
        break;
      case "line":
        K(t[m].times[e]);
        break;
      case "answer":
        g5(u, e);
        break;
      case "spell":
        n.spell = !n.spell;
        Z();
        S();
        break;
      case "size":
        n.size = (n.size + 1) % 3;
        Z();
        S();
        break;
      case "speed": {
        const o = [0.8, 1, 1.2, 1.5];
        n.speed = o[(o.indexOf(n.speed) + 1) % 4];
        l && (l.playbackRate = n.speed);
        Z();
        S();
        break;
      }
    }
  });
  document.addEventListener("keydown", (i) => {
    i.key === "Escape" && m >= 0 && select('[data-act="return"]').click();
  });
  j.addEventListener("input", E);
  j.addEventListener("keydown", (i) => {
    i.key === "Enter" && j.blur();
  });
  window.addEventListener("pagehide", () => {
    l && l.pause();
  });
  d();
  l5();
})();
