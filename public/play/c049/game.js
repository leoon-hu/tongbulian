(() => {
  const select = (i) => document.querySelector(i),
    f = (i) => Array.from(document.querySelectorAll(i)),
    g5 = {
      help: '<circle cx="12" cy="12" r="9.1"/><path d="M9.1 9.1a3 3 0 1 1 4.3 2.6c-1.1.55-1.4 1.15-1.4 2.1M12 17h.01"/>',
      on: '<path d="M3 9H7L12 5v14l-5-4H3zm12.5-.4a5 5 0 0 1 0 6.8M18 5.8a8.65 8.65 0 0 1 0 12.4"/>',
      off: '<path d="M3 9H7L12 5v14l-5-4H3zm13 1 5 5m-5 0 5-5"/>',
      right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      left: '<path d="M20 12H4m7-7-7 7 7 7"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      ok: '<path d="m4 13 5 5L20 6"/>',
      book: '<path d="M2 5q5-2.25 10 1 5-3.25 10-1v14q-5-2-10 1-5-3-10-1Z" fill="#fff7da"/><path d="M12 6v14M5 9l4 .5m-4 3.7 4 .5M15 9.5l4-.5m-4 4.7 4-.5"/>',
      headset:
        '<path d="M3 16v-4a9 9 0 0 1 18 0v4"/><rect x="2" y="12" width="5" height="8" rx="2" fill="#fff8df"/><rect x="17" y="12" width="5" height="8" rx="2" fill="#fff8df"/><path d="M10 11v4m3.5-6v8"/>',
      mistake: '<path d="M5 3h14v18H5z" fill="#fff9e4"/><path d="M3 7h4m-4 5h4m-4 5h4m4-7 4 4m0-4-4 4"/>',
      loop: '<path d="M4 11a8 8 0 1 1 1 5M4 5v6h6"/>',
      play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
      pause: '<path stroke-width="4" d="M8 5v14m8-14v14"/>',
      home: '<path d="m2 11 10-8 10 8M5 9v11h14V9m-9 11v-7h4v7"/>',
      undo: '<path d="M8 5 3 10l5 5M3 10h11a6 6 0 0 1 6 6v3"/>',
    };
  function I(i) {
    return (
      '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' +
      g5[i] +
      "</svg>"
    );
  }
  const d5 = Array.from(
      {
        length: 5,
      },
      (i, e) =>
        '<path d="M16 17C11 14 7 4 12 2Q14 1 16 3Q18 1 20 2C25 4 21 14 16 17" transform="rotate(' +
        e * 72 +
        ' 16 16)"/>',
    ).join(""),
    q5 =
      '<svg class="blossom" viewBox="0 0 32 32" aria-hidden="true">' +
      d5 +
      '<circle cx="16" cy="16" r="4.3"/></svg>';
  function D(i = true) {
    return '<i class="fl ' + (i ? "lit" : "") + '">' + q5 + "</i>";
  }
  const [X, E, _] = [
      [
        [
          "3",
          "林黛玉初到贾府，谁一见面就把她搂进了怀里？",
          "贾母",
          "王熙凤",
          "李纨",
          "贾母是黛玉的外祖母。黛玉还没来得及行礼，外祖母就先抱住了她。",
        ],
        [
          "3",
          "黛玉还没看见人，就先听见了谁的笑声？",
          "王熙凤",
          "贾探春",
          "贾惜春",
          "别人都安安静静，凤姐却笑着进门。先听到声音，再见到人，这样写让她的出场特别鲜明。",
        ],
        [
          "3",
          "谁初次见到黛玉，就觉得以前见过这位妹妹？",
          "贾宝玉",
          "贾政",
          "贾母",
          "宝玉一见黛玉就觉得面熟。这种好像在哪里见过的感觉，叫作“似曾相识”。",
        ],
        [
          "2",
          "贾宝玉一出生，嘴里就含着什么宝贝？",
          "一块玉",
          "一颗珍珠",
          "一把金锁",
          "冷子兴谈起贾家的往事，说这个孩子口里含着一块有字的玉，因此取名“宝玉”。",
        ],
        [
          "2",
          "谁是贾宝玉的父亲？",
          "贾政",
          "贾琏",
          "林如海",
          "贾政是贾母的儿子，宝玉是贾政的儿子。这样看，贾母就是宝玉的祖母。",
        ],
        [
          "2",
          "黛玉的母亲贾敏是贾政的妹妹。黛玉该怎么称呼贾政？",
          "舅舅",
          "叔叔",
          "姑父",
          "妈妈的兄弟叫舅舅。宝玉和黛玉是姑表兄妹。",
        ],
        [
          "1",
          "第一回写到一块神奇的石头。它原本是为哪件事准备的？",
          "女娲补天",
          "大禹治水",
          "精卫填海",
          "女娲炼石补天，多出了一块石头。小说从这块有灵性的石头讲起。",
        ],
        [
          "1",
          "《红楼梦》还有一个与开篇那块石头有关的名字，叫什么？",
          "《石头记》",
          "《西厢记》",
          "《桃花源记》",
          "开篇写石头上记着一段故事，所以这部书也叫《石头记》。",
        ],
        [
          "1",
          "第一回提到，谁花了多年工夫增删这部书？",
          "曹雪芹",
          "吴承恩",
          "罗贯中",
          "书中提到曹雪芹多次修改、编排书稿。读长篇小说时，开篇也能找到有关作者的线索。",
        ],
        [
          "3",
          "*按黛玉第一天进贾府的经历，依次点出这三件事。",
          "贾母迎接",
          "凤姐笑着进门",
          "初见宝玉",
          "先是外祖母的拥抱，接着传来凤姐的笑声，后来宝玉才从外面回来。",
        ],
        [
          "23",
          "小径转过一片翠竹，来到了潇湘馆。住在这里的是谁？",
          "林黛玉",
          "薛宝钗",
          "贾探春",
          "黛玉自己就很喜欢这处清静的小院，后来如愿住进了潇湘馆。",
        ],
        [
          "23",
          "黛玉喜欢潇湘馆，是因为弯弯的栏杆旁有哪种植物？",
          "翠竹",
          "白杨",
          "仙人掌",
          "竹子掩映着曲折的栏杆，显得很幽静。记住竹子，就容易想起黛玉住的地方。",
        ],
        [
          "23",
          "宝玉在沁芳闸桥边读书，什么花的花瓣落了一身？",
          "桃花",
          "菊花",
          "荷花",
          "他坐在桃花树下的石头上。一阵风吹过，书上、身上和地上都落满了花瓣。",
        ],
        [
          "23",
          "担心落花被人踩到，宝玉起初把花瓣送到了哪里？",
          "池水里",
          "窗台上",
          "竹篮里",
          "宝玉把身上的花瓣带到池边，抖进水里，看着它们顺水漂走。",
        ],
        [
          "23",
          "黛玉担心水流到外面会变脏。她想怎样安放落花？",
          "用干净的土埋好",
          "把花瓣晒成干花",
          "把花瓣铺在路上",
          "两个人都爱惜落花。宝玉让花随水漂去，黛玉却想让花在干净的泥土里慢慢化去。",
        ],
        [
          "23",
          "黛玉肩上扛的花锄上挂着什么？",
          "装花的花囊",
          "盛茶的茶壶",
          "放书的书箱",
          "“囊”就是袋子。她带着花锄、花囊和花帚，准备收拾落花。",
        ],
        [
          "23",
          "这一天，黛玉借过宝玉手里的书，读入了迷。回目提到的是哪部戏曲？",
          "《西厢记》",
          "《西游记》",
          "《三国演义》",
          "这一回有两段与戏曲有关的故事。宝黛一起读的是《西厢记》，后来黛玉又听见了《牡丹亭》的唱词。",
        ],
        [
          "27",
          "读到“花冢”时，你会想到什么地方？",
          "安葬落花的地方",
          "晒茶叶的地方",
          "养金鱼的地方",
          "“冢”读 zhǒng。花冢就是安放落花的小土堆，黛玉把花看得很珍贵。",
        ],
        [
          "27",
          "黛玉在花冢旁吟诗，宝玉也听得落泪。这首诗通常叫什么？",
          "《葬花吟》",
          "《春晓》",
          "《咏柳》",
          "春天渐渐过去，花朵凋落。黛玉借落花写出了自己对美好时光的珍惜和不舍。",
        ],
        [
          "23",
          "*按桥边读书这段故事的先后顺序点一点。",
          "风吹桃花落",
          "宝玉送花入水",
          "黛玉提议埋花",
          "先有一阵风吹下桃花，才有宝玉送花入水、黛玉另想办法的故事。",
        ],
        [
          "23",
          "大观园里，怡红院是谁的住处？",
          "贾宝玉",
          "林黛玉",
          "李纨",
          "宝玉选择怡红院，黛玉选择潇湘馆，两人都很喜欢自己选中的住处。",
        ],
        [
          "18",
          "正月十五回家探亲，还为园子起名的是谁？",
          "贾元春",
          "贾迎春",
          "贾惜春",
          "元春是宝玉的姐姐。“省亲”的“省”读 xǐng，就是回家探望亲人。",
        ],
        [
          "18",
          "元春为这座大花园取了什么名字？",
          "大观园",
          "百草园",
          "拙政园",
          "元春游览了园中景致，把整座园子命名为大观园，还给几处院落取了名字。",
        ],
        [
          "17",
          "贾政带人游园，谁跟在身边，想出了“沁芳”二字？",
          "贾宝玉",
          "贾探春",
          "史湘云",
          "贾政借着游园考一考宝玉。宝玉为水边的亭子想出了一个清新的名字。",
        ],
        [
          "17",
          "后来成为怡红院的院子，一边是芭蕉，另一边种着什么？",
          "西府海棠",
          "一排松树",
          "一架葡萄",
          "芭蕉叶绿，海棠花红，院子里的两种颜色正好能帮你记住“怡红快绿”。",
        ],
        [
          "23",
          "谁原本姓花，宝玉从写花香的诗句中替她想了名字？",
          "袭人",
          "贾惜春",
          "贾探春",
          "袭人是照顾宝玉的丫鬟。她姓花，宝玉从诗里的“花气袭人”想到这个名字。",
        ],
        [
          "31",
          "宝玉拿扇子逗晴雯开心，晴雯做了什么？",
          "把扇子撕开",
          "在扇上画山水",
          "拿去扑蝴蝶",
          "晴雯喜欢听扇子撕开的声音，宝玉便让她撕着玩。回目的“千金一笑”说的就是这段趣事。",
        ],
        [
          "63",
          "怡红院里，大家轮流抽签，签上画的是什么？",
          "各种花卉",
          "各种乐器",
          "各种飞鸟",
          "花签上配着花和诗句。把花的特点和抽到它的人联系起来读，很有意思。",
        ],
        [
          "41",
          "刘姥姥误入怡红院，看见一个跟自己做同样动作的老太太。她看到了什么？",
          "镜中的自己",
          "墙上的画像",
          "台上的演员",
          "穿衣镜镶进了墙壁里。刘姥姥伸手一摸，才发现那是镜子。",
        ],
        [
          "17—23",
          "*园子从建好到住进人，下面三件事怎样排列？",
          "宝玉随父游园",
          "元春回家省亲",
          "宝玉搬进怡红院",
          "第17回宝玉随父游园，第18回元春为园子题名，第23回姐妹们和宝玉搬了进去。",
        ],
        [
          "23",
          "蘅芜苑的“蘅芜”读 héng wú。谁住在这里？",
          "薛宝钗",
          "贾探春",
          "林黛玉",
          "记住这一对名字，宝钗住蘅芜苑，后来大家还依着住处给她起了一个雅号。",
        ],
        [
          "8",
          "宝钗给宝玉看过一件金饰，正反两面都刻着吉祥话。它是什么？",
          "金锁",
          "金扇子",
          "金手镯",
          "宝玉有一块玉，宝钗有一把金锁。两件物品上都有字，丫鬟莺儿还发现两边的话很相配。",
        ],
        [
          "27",
          "芒种这天，园子里的姑娘们要给谁送行？",
          "花神",
          "灶神",
          "月老",
          "书里写了一种旧俗。人们觉得春花将谢，花神要离开了，就准备礼物为花神送行。",
        ],
        [
          "27",
          "一双蝴蝶在花间飞舞，谁追着它们一直来到滴翠亭？",
          "薛宝钗",
          "史湘云",
          "贾惜春",
          "平日稳重的宝钗看见蝴蝶，也忍不住追着玩。一个动作就写出了她活泼的一面。",
        ],
        [
          "27",
          "宝钗想扑蝴蝶，顺手从袖中取出了什么？",
          "扇子",
          "毛笔",
          "花锄",
          "蝴蝶忽高忽低，宝钗拿着扇子跟过去。把这幅画面想一想，就能记住“宝钗扑蝶”。",
        ],
        [
          "40",
          "贾母到蘅芜苑一看，宝钗的房间是什么样的？",
          "陈设朴素，摆设很少",
          "墙上贴满了花灯",
          "桌上堆满了玩具",
          "桌上摆着花瓶、书和茶具。作者让读者从屋里的陈设，猜一猜主人平时的喜好。",
        ],
        [
          "40",
          "宝钗屋里有一只瓶子，里面插了几枝什么花？",
          "菊花",
          "桃花",
          "荷花",
          "瓶中几枝菊花，旁边还有书和茶具。小小的细节也能让读者感受到秋天。",
        ],
        [
          "63",
          "抽花签时，宝钗抽到哪一种花？",
          "牡丹",
          "芙蓉",
          "桃花",
          "宝钗的签上画着牡丹，大家都觉得很相配。黛玉抽到的则是芙蓉。",
        ],
        [
          "42",
          "大家商量画大观园，谁细心地帮惜春盘算纸张、画笔和颜料？",
          "薛宝钗",
          "刘姥姥",
          "贾母",
          "宝钗知道画一座园子要考虑远近和疏密，还想到了纸、笔、颜色等画具。",
        ],
        [
          "27",
          "*把宝钗扑蝶的三个画面按顺序排好。",
          "看见一双蝴蝶",
          "取出扇子",
          "追到滴翠亭",
          "先发现飞舞的蝴蝶，宝钗才取扇去扑，跟着蝴蝶穿花过柳，来到水边的亭子。",
        ],
        [
          "37",
          "谁写帖子邀请大家到秋爽斋，一起办诗社？",
          "贾探春",
          "王熙凤",
          "贾母",
          "探春很有主意，先给大家写了邀请帖。人一到齐，大家就开始商量如何办诗社。",
        ],
        [
          "37",
          "姐妹们第一次结社，见到两盆白花，便用它给诗社取名。叫什么社？",
          "海棠社",
          "桃花社",
          "梅花社",
          "李纨提议先写白海棠。大家觉得开头就咏海棠，干脆把诗社也叫海棠社。",
        ],
        [
          "37",
          "谁自荐主持诗社，还要负责给大家评诗？",
          "李纨",
          "史湘云",
          "贾惜春",
          "李纨提出自己来做社长。宝玉也觉得她评诗公道，请她来评出高低。",
        ],
        [
          "37",
          "探春很喜欢芭蕉，给自己取了哪个别号？",
          "蕉下客",
          "稻香老农",
          "蘅芜君",
          "“蕉下客”让人想到芭蕉叶下的客人。李纨自称“稻香老农”，宝钗则是“蘅芜君”。",
        ],
        [
          "37",
          "诗社里，人们称谁为“潇湘妃子”？",
          "林黛玉",
          "贾探春",
          "史湘云",
          "探春从黛玉住处的竹子想到了这个别号。“潇湘”两字也藏在潇湘馆的名字里。",
        ],
        [
          "38",
          "李纨评菊花诗，《咏菊》《问菊》《菊梦》排在前三名。它们出自谁之手？",
          "林黛玉",
          "薛宝钗",
          "贾宝玉",
          "三首诗都出自黛玉。她有时赞美菊花，有时向花提问，还把自己写进菊花的梦境。",
        ],
        [
          "48",
          "香菱想学写诗，主动拜谁为师？",
          "林黛玉",
          "王熙凤",
          "贾母",
          "香菱请黛玉教她。黛玉鼓励她大胆去写，还为她安排了读诗的次序。",
        ],
        [
          "48",
          "黛玉教香菱学诗，先让她细读哪位唐代诗人的五言律诗？",
          "王维",
          "李白",
          "杜甫",
          "书里说的王摩诘就是王维。黛玉先让香菱读王维的诗，细细体会诗人如何写景。",
        ],
        [
          "48",
          "香菱反复琢磨，连做梦都在想诗句。她写的是什么？",
          "月亮",
          "梅花",
          "小桥",
          "香菱接连写了几稿咏月诗，听取意见再改进，甚至在梦里想出了新的诗句。",
        ],
        [
          "48—49",
          "*香菱是怎样学诗的？按先后顺序点选。",
          "向黛玉请教",
          "反复修改诗稿",
          "梦中得到好诗",
          "先请教和读诗，再多次试写，最后连睡着了也在想。醒来记下的诗得到了大家的称赞。",
        ],
        [
          "38",
          "藕香榭的桂花正香，谁邀请贾母和大家一起赏桂？",
          "史湘云",
          "贾惜春",
          "王熙凤",
          "湘云想做东道主，宝钗帮她出主意。大家聚在水边赏花，后来又一起写诗。",
        ],
        [
          "38",
          "湘云请大家在藕香榭赏桂花，还准备了哪样秋天的鲜味？",
          "螃蟹",
          "青团",
          "粽子",
          "一边赏桂花，一边吃螃蟹。书中还写到大家兴致勃勃地以螃蟹为题写诗。",
        ],
        [
          "39",
          "刘姥姥这回进贾府，特地带来了什么？",
          "自家地里的瓜菜",
          "亲手画的园林图",
          "一箱金银首饰",
          "贾母正想尝尝地里新摘的瓜菜。刘姥姥带来的礼物带着乡间的味道。",
        ],
        [
          "40",
          "饭桌上，王熙凤特意在刘姥姥跟前放了一碗什么？",
          "鸽子蛋",
          "桂花糕",
          "小馄饨",
          "圆溜溜的鸽子蛋本来就难夹，再加上一双特别的筷子，逗得大家直笑。",
        ],
        [
          "40",
          "刘姥姥说了句俏皮话，谁笑得一口饭喷了出来？",
          "史湘云",
          "林黛玉",
          "贾宝玉",
          "湘云喷饭，黛玉伏在桌上，宝玉笑倒在贾母怀里。写同一阵笑，作者用了不同的动作。",
        ],
        [
          "42",
          "刘姥姥游园后，姐妹们讨论要把园中美景画下来。执笔的是谁？",
          "贾惜春",
          "袭人",
          "贾探春",
          "惜春擅长画画。她要把楼台、山水和人物画进一幅画里，大家一起帮她想办法。",
        ],
        [
          "62",
          "众人来找湘云，发现她睡在石凳上，身上落满了什么花的花瓣？",
          "芍药",
          "梅花",
          "桂花",
          "芍药花瓣落了湘云一身，连地上的扇子也被花瓣盖住了一半。她还用手帕包起一包花瓣，枕在头下。",
        ],
        [
          "70",
          "一只风筝挂在竹梢上，引得大家也想放风筝。它是什么模样？",
          "大蝴蝶",
          "大螃蟹",
          "大凤凰",
          "挂在竹梢上的是一只蝴蝶风筝。这一回还出现了凤凰、美人等不同样子的风筝。",
        ],
        [
          "70",
          "黛玉舍不得把风筝放走，最后是谁帮她剪断了线？",
          "紫鹃",
          "雪雁",
          "李纨",
          "紫鹃从雪雁手里接过小剪子，剪断风筝线，盼着黛玉的病也能随风筝远去。",
        ],
        [
          "70",
          "*按故事顺序，把这场放风筝的趣事串起来。",
          "蝴蝶风筝挂竹梢",
          "大家取来风筝",
          "紫鹃剪断线",
          "一只外来的风筝引起了大家的兴趣。大家取出风筝放起来，后来紫鹃帮黛玉剪断了线。",
        ],
      ],
      [
        [
          "贾宝玉",
          "jiǎ bǎo yù",
          "怡红院的小主人",
          "他是贾政的儿子、贾母的孙子，出生时口里含着一块玉。他在桥边读书，怕落花被人踩坏，轻轻送花入水。",
          "2、23",
          "第一回出场的是石头，第二回才听人说起宝玉。",
        ],
        [
          "林黛玉",
          "lín dài yù",
          "爱诗也惜花",
          "她是贾母的外孙女、宝玉的表妹，喜欢潇湘馆的竹子。她爱惜落花，也会耐心地教香菱学诗。",
          "3、23、48",
          "想一想，黛玉为什么想把花瓣埋在土里？",
        ],
        [
          "薛宝钗",
          "xuē bǎo chāi",
          "做事周到的蘅芜君",
          "她是薛姨妈的女儿、宝玉的表姐，住在蘅芜苑。她帮助湘云准备宴席，也曾追着蝴蝶跑到滴翠亭。",
          "8、23、27、37",
          "“钗”读 chāi。留意她戴的金锁。",
        ],
        [
          "贾母",
          "jiǎ mǔ",
          "疼爱晚辈的外祖母",
          "她是贾政和贾敏的母亲。宝玉叫她祖母，黛玉叫她外祖母。黛玉初来时，她一把就把孩子搂进怀里。",
          "2、3",
          "同一位长辈，为什么两个孩子的称呼不一样？",
        ],
        [
          "王熙凤",
          "wáng xī fèng",
          "未见其人，先闻其笑",
          "大家常叫她凤姐。她是贾琏的妻子，管着府里的许多家务。黛玉第一次见她时，先听到了她的笑声。",
          "3、40",
          "读一读她和鸳鸯、刘姥姥是怎样逗贾母开心的。",
        ],
        [
          "史湘云",
          "shǐ xiāng yún",
          "爱说爱笑的诗友",
          "她是贾母娘家的晚辈。她请大家赏桂花、吃螃蟹，还曾在石凳上睡着，身上落满了芍药花瓣。",
          "38、62",
          "读到湘云睡在花丛边时，找一找她的扇子在哪里。",
        ],
        [
          "贾探春",
          "jiǎ tàn chūn",
          "发起诗社的三姑娘",
          "她是宝玉的妹妹，住在秋爽斋。她给大家写帖子办诗社，还给自己起了个和芭蕉有关的雅号。",
          "2、23、37",
          "猜猜“蕉下客”这个名字从哪里来。",
        ],
        [
          "刘姥姥",
          "liú lǎo lao",
          "来自乡间的客人",
          "她带着板儿到贾府，给大家送来瓜菜。贾母带她逛园子，饭桌上的一句俏皮话让一桌人都笑了。",
          "39、40",
          "同一阵笑声里，湘云、黛玉、宝玉的动作有什么不同？",
        ],
        [
          "李纨",
          "lǐ wán",
          "公道的诗社社长",
          "她是宝玉的嫂子，住在稻香村。她在诗社中自称“稻香老农”，提议咏白海棠，还负责评诗。",
          "3、23、37",
          "“纨”读 wán。读诗社的故事，看看谁喜欢给诗友取别号。",
        ],
        [
          "贾惜春",
          "jiǎ xī chūn",
          "会画画的四姑娘",
          "贾府四姐妹中，她排行第四。要把整座大观园画下来，楼台、花木和人物怎么摆？姐妹们都来帮她想办法。",
          "2、42",
          "如果换作你来画，最想画下园中的哪个地方？",
        ],
        [
          "袭人",
          "xí rén",
          "怡红院里的细心人",
          "她姓花，原先在贾母身边，后来照顾宝玉。宝玉从一行写花香的诗里，替她取了“袭人”这个名字。",
          "3、23",
          "“花气袭人”形容花香扑面而来。",
        ],
        [
          "贾政",
          "jiǎ zhèng",
          "带宝玉游园的父亲",
          "他是贾母的儿子，也是宝玉的父亲。游览刚建好的园子时，他让宝玉想名字、作对联，考一考他的学问。",
          "2、17",
          "留意水边的亭子，宝玉为它想出了哪两个字？",
        ],
      ],
      [
        [
          "黛玉进贾府",
          "3",
          [
            ["初进贾府", "母亲去世后，林黛玉来到外祖母家。坐在轿子里，她悄悄打量着周围的一切。", "s191"],
            [
              "见外祖母",
              "贾母一见黛玉，就把她搂进怀里。过了一会儿，王熙凤人还没到，笑声已经传了进来。",
              "s192",
            ],
            [
              "初见宝玉",
              "贾宝玉从外面回来，见到黛玉，竟说这个妹妹他曾经见过。明明是初见，两人却觉得很亲切。",
              "s193",
            ],
          ],
        ],
        [
          "宝黛共读西厢",
          "23",
          [
            ["树下读书", "宝玉在沁芳闸旁读书。风吹落花瓣，他怕花瓣被踩坏，就把它们送进水里。", "s201"],
            [
              "黛玉惜花",
              "黛玉带着花锄和花囊走来。她担心水流到外面会弄脏花瓣，提议把花埋进干净的土里。",
              "s202",
            ],
            [
              "共读西厢",
              "黛玉借过宝玉手里的书，原来是《西厢记》。她读得入了迷，看完还在心里默念书中的词句。",
              "s203",
            ],
          ],
        ],
        [
          "黛玉葬花",
          "27",
          [
            ["暮春入园", "暮春时节，姐妹们在园里游玩。黛玉独自来到僻静处，只见花瓣落了满地。", "s211"],
            ["收拾落花", "黛玉拾起花瓣，收进花囊。她怜惜这些花，也感叹美好的春天就要过去。", "s212"],
            [
              "花前吟诗",
              "黛玉把落花安放在花冢里，吟起《葬花吟》。宝玉循声走近，听着听着，也落下泪来。",
              "s213",
            ],
          ],
        ],
        [
          "刘姥姥游大观园",
          "40",
          [
            [
              "随贾母逛园",
              "贾母带刘姥姥游大观园。园里的花木和亭台，让这位从乡下来的客人看得出了神。",
              "s221",
            ],
            ["席间说笑", "吃饭时，王熙凤和鸳鸯拿筷子逗趣。刘姥姥站起身来，说了一句俏皮话。", "s222"],
            [
              "满桌笑声",
              "湘云一口饭喷了出来，黛玉笑得伏在桌上。你看看我，我看看你，一桌人都笑开了。",
              "s223",
            ],
          ],
        ],
        [
          "香菱学诗",
          "48—49",
          [
            ["拜师学诗", "香菱想学写诗，请黛玉教她。黛玉让她先读王维的诗，细细体会诗人怎样写景。", "s231"],
            [
              "反复推敲",
              "香菱试着写了一首咏月诗，听了大家的意见，又写一首。她从白天想到夜里，还是不满意。",
              "s232",
            ],
            [
              "梦中得句",
              "连做梦时，香菱都在琢磨诗句。醒来以后，她赶快把诗写下来。这一回，大家都说写得好。",
              "s233",
            ],
          ],
        ],
        [
          "大观园放风筝",
          "70",
          [
            ["竹梢挂线", "一只风筝飘来，挂在竹梢上。宝玉和姐妹们看见了，也想放风筝。", "s241"],
            ["纸鸢上天", "大家取来风筝。有人牵线，有人帮着放，风筝纷纷飞上了天。", "s242"],
          ],
        ],
      ],
    ],
    n5 = null,
    l5 = (i) => E.findIndex((e) => e[0] === i),
    $ = (i) => (n5 ? n5[i] : i),
    y = (i, e = "") =>
      '<img class="pic ' +
      e +
      '" src="' +
      $("img/p" + i + ".webp") +
      '" alt="' +
      E[i][0] +
      '" draggable="false">',
    W = [
      ["荣国府", "初识贾府", 0, 0],
      ["潇湘馆", "黛玉惜花", 1, 2],
      ["怡红院", "宝玉游园", 10, 1],
      ["蘅芜苑", "巧识花木", 2, 3],
      ["秋爽斋", "诗社雅集", 6, 4],
      ["藕香榭", "园中趣事", 5, 5],
    ],
    G = (i) =>
      Array.from(
        {
          length: 10,
        },
        (e, n) => 10 * i + n,
      ),
    F = "一二三四五六",
    L5 = "tbl.redgarden.v1";
  function k5() {
    return {
      mode: 0,
      silent: false,
      flowers: [],
      miss: [],
      runs: {},
      read: [],
    };
  }
  let o = k5(),
    z = false,
    u5,
    s = null,
    R = {},
    K = null,
    M = null;
  try {
    const i = JSON.parse(localStorage.getItem(L5));
    i &&
      [i.flowers, i.miss, i.read].every(Array.isArray) &&
      i.runs &&
      Number.isInteger(i.mode) &&
      W[i.mode] &&
      (o = {
        ...o,
        ...i,
      });
  } catch {
    z = true;
  }
  function w() {
    try {
      localStorage.setItem(L5, JSON.stringify(o));
      z = false;
    } catch {
      z || i5("浏览器未允许保存，本次进度暂存在页面里。");
      z = true;
    }
  }
  function i5(i) {
    const e = select("#toast");
    clearTimeout(u5);
    e.hidden = false;
    e.textContent = i;
    u5 = setTimeout(() => (e.hidden = true), 2400);
  }
  function k(i = "tap") {
    if (o.silent) return;
    let e = R[i];
    e || (e = R[i] = new Audio($("audio/" + i + ".mp3")));
    e.volume = 0.58;
    try {
      e.currentTime = 0;
      e.play().catch(() => {});
    } catch {}
  }
  function I5() {
    f(".sound").forEach((i) => {
      i.innerHTML = I(o.silent ? "off" : "on");
      i.setAttribute("aria-label", o.silent ? "开启音效" : "关闭音效");
    });
  }
  function y5() {
    o.silent = !o.silent;
    o.silent ? Object.values(R).forEach((i) => i.pause()) : k("glow");
    w();
    I5();
    i5(o.silent ? "游戏音效已关闭" : "游戏音效已开启");
  }
  const B = (i) => o.flowers.includes(i);
  function x(i) {
    return G(i).filter(B).length;
  }
  function e5() {
    let i = o.mode,
      [e, n, u] = W[i],
      l = o.runs[i];
    select("#score").innerHTML = D() + "<b>" + o.flowers.length + "</b><small>/60</small>";
    select("#score").setAttribute("aria-label", "集花册，已点亮" + o.flowers.length + "朵花");
    select("#badge").textContent = o.miss.length;
    select("#badge").hidden = !o.miss.length;
    select("#places").innerHTML = W.map(([m, t], r) => {
      let c = x(r) === 10;
      return (
        '<button class="pin loc' +
        r +
        (r === i ? " here" : "") +
        '" data-do="pin" data-n="' +
        r +
        '" aria-label="第' +
        F[r] +
        "关 " +
        m +
        "，" +
        t +
        '" aria-pressed="' +
        (i === r) +
        '"><span class="tag"><em>' +
        (c ? I("ok") : r + 1) +
        "</em>" +
        m +
        '</span><i class="point"></i></button>'
      );
    }).join("");
    select("#intro").innerHTML =
      y(u, "guide") +
      '<div class="brief"><div class="row"><small>第' +
      F[i] +
      "关</small><h3>" +
      n +
      '</h3></div><div class="flowerline" aria-label="本关已答对' +
      x(i) +
      '题">' +
      G(i)
        .map((m) => D(B(m)))
        .join("") +
      "</div></div>";
    select("#start").innerHTML = (l ? "继续闯关" : x(i) === 10 ? "再玩一次" : "开始闯关") + I("right");
  }
  function h5(i) {
    var e, n;
    if (i === o.mode) return h(i);
    o.mode = i;
    k("move");
    w();
    e5();
    select(".here").focus({
      preventScroll: true,
    });
    (n = (e = select("#intro")).animate) == null ||
      n.call(
        e,
        [
          {
            opacity: 0.5,
            transform: "translateY(4px)",
          },
          {
            opacity: 1,
            transform: "none",
          },
        ],
        {
          duration: 240,
        },
      );
  }
  const Z = select("#layer"),
    Q = select("#sheet"),
    Y = select("#screen");
  function C(i, e, n = "", u = null) {
    W5();
    Z.hidden && ((M = document.activeElement), (select("#world").inert = true), (Z.hidden = false));
    K = u;
    Q.className = n;
    Q.querySelector(".return").style.visibility = u ? "visible" : "hidden";
    select("#caption").textContent = i;
    Y.innerHTML = e;
    Y.scrollTop = 0;
    Q.querySelector("[data-do=close]").focus({
      preventScroll: true,
    });
  }
  function U() {
    W5();
    K = null;
    Z.hidden = true;
    select("#world").inert = false;
    Y.innerHTML = "";
    e5();
    M != null && M.isConnected
      ? M.focus({
          preventScroll: true,
        })
      : select(".here").focus({
          preventScroll: true,
        });
  }
  const p = (i, e, n = "soft", u = "") =>
    '<button data-do="' + i + '" data-n="' + u + '" class="' + n + '">' + e + "</button>";
  function m5() {
    let i = document.createElement("div");
    i.className = "shower";
    for (let e = 0; e < 14; e++) {
      let n = document.createElement("i");
      n.style.cssText = "left:" + Math.random() * 95 + "%;animation-delay:" + Math.random() * 0.25 + "s";
      i.append(n);
    }
    Z.append(i);
    setTimeout(() => i.remove(), 1700);
  }
  function K5() {
    f("[data-ic]").forEach((i) => i.insertAdjacentHTML("afterbegin", I(i.dataset.ic)));
    for (let i = 0; i < 15; i++) {
      let e = document.createElement("i");
      e.style.cssText =
        "left:" +
        Math.random() * 97 +
        "%;animation-duration:" +
        (11 + Math.random() * 11) +
        "s;animation-delay:-" +
        Math.random() * 21 +
        "s";
      select("#petals").appendChild(e);
    }
    e5();
    I5();
    document.addEventListener("click", (i) => {
      var l;
      if (i.target === Z) return U();
      let e = i.target.closest("button[data-do]");
      if (!e || e.disabled) return;
      let { do: n, n: u } = e.dataset;
      ["play", "segment", "sound", "answer", "pin", "start", "order", "judge", "advance"].includes(n) || k();
      (l = N[n]) == null || l.call(N, +u, e);
    });
    document.addEventListener("keydown", (i) => {
      if (!Z.hidden && (i.key === "Escape" && (i.preventDefault(), K ? K() : U()), i.key === "Tab")) {
        let e = f("#sheet button:not(:disabled)").filter(
            (l) => l.offsetHeight && l.style.visibility !== "hidden",
          ),
          n = e[0],
          u = e[e.length - 1];
        i.shiftKey && document.activeElement === n
          ? (u.focus(), i.preventDefault())
          : !i.shiftKey && document.activeElement === u && (n.focus(), i.preventDefault());
      }
    });
    document.addEventListener("visibilitychange", () => {
      document.hidden && s && s.pause();
    });
  }
  let L, v, b, V, j, J;
  function h(i, e = null) {
    v = e ? -1 : i;
    L = e
      ? {
          ids: [...e],
          saved: [],
        }
      : o.runs[i] || {
          ids: G(i),
          saved: [],
        };
    e || ((o.mode = i), (o.runs[i] = L));
    k("move");
    w();
    r5();
  }
  function r5() {
    var A, T;
    let i = L.saved.length - (L.last ? 1 : 0);
    b = L.ids[i];
    const [e, n, ...u] = X[b],
      l = n.startsWith("*"),
      m = Math.floor(b / 10);
    let t = u.slice(0, 3),
      r = t.every((d) => l5(d) >= 0);
    V = ((A = L.last) == null ? undefined : A.grid) || c5(l);
    j = ((T = L.last) == null ? undefined : T.picks.slice()) || [];
    J = !!L.last;
    let g =
      '<div class="status"><b>' +
      (v < 0 ? "错题回练" : "第" + F[m] + "关 · " + W[m][1]) +
      '</b><div class="meter" aria-hidden="true">' +
      L.ids
        .map(
          (d, O) =>
            '<i class="' +
            (O < L.saved.length ? (L.saved[O] ? "good" : "bad") : O === i ? "now" : "") +
            '"></i>',
        )
        .join("") +
      "</div><span><strong>" +
      (i + 1) +
      "</strong> / " +
      L.ids.length +
      "</span></div>" +
      '<div class="question"><small>' +
      (l ? "排顺序" : r ? "认人物" : "选一选") +
      "</small><h3>" +
      n.replace(/^\*/, "") +
      "</h3></div>";
    if (
      ((g += '<div id="choices" class="' + (r ? "faces" : l ? "sort" : "") + '">'),
      (g +=
        V.map((d, O) => {
          let q = t[d],
            S = r ? y(l5(q)) : "";
          return p(
            l ? "order" : "answer",
            S + "<i>" + (l ? "·" : "ABC"[O]) + "</i><b>" + q + "</b><em></em>",
            "option",
            d,
          );
        }).join("") + '</div><div id="reply" aria-live="polite"></div>'),
      C(v < 0 ? "错题本 · " + W[m][0] : W[m][0], g, "quiz"),
      J)
    )
      return p5();
    l ? s5() : (select("#reply").innerHTML = '<p class="hint">点选你认为正确的答案</p>');
  }
  function c5(i) {
    let e = [0, 1, 2];
    for (let n = 2; n > 0; n--) {
      let u = Math.floor(Math.random() * (n + 1));
      [e[n], e[u]] = [e[u], e[n]];
    }
    i && e.join("") === "012" && e.push(e.shift());
    return e;
  }
  function o5(i) {
    if (J) return;
    const e = j.indexOf(i);
    e >= 0 ? j.splice(e, 1) : j.push(i);
    k("note" + Math.min(j.length, 2));
    s5();
  }
  function s5() {
    f(".option").forEach((i) => {
      let e = j.indexOf(+i.dataset.n);
      i.querySelector("i").textContent = e < 0 ? "·" : e + 1;
      i.classList.toggle("picked", e >= 0);
      i.setAttribute("aria-pressed", e >= 0);
    });
    select("#reply").innerHTML =
      '<p class="hint">按先后顺序点选，再点一次可取消。</p><div class="row buttons">' +
      p("undo", I("undo") + "撤回") +
      p("judge", "检查顺序" + I("ok"), "go") +
      "</div>";
    select("[data-do=judge]").disabled = j.length !== 3;
    select("[data-do=undo]").disabled = !j.length;
  }
  function a5(i) {
    if (J || !i.length) return;
    J = true;
    let e = i.every((u, l) => u === l),
      n = e && !B(b);
    e
      ? (n && o.flowers.push(b), (o.miss = o.miss.filter((u) => u !== b)))
      : o.miss.includes(b) || o.miss.unshift(b);
    L.saved.push(e);
    L.last = {
      picks: [...i],
      grid: [...V],
      correct: e,
      lit: n,
    };
    w();
    k(e ? "win" : "retry");
    e && m5();
    p5();
  }
  function p5() {
    let { picks: i, correct: e, lit: n } = L.last,
      [u, l, m, t, r, c] = X[b],
      g = i.length === 3;
    f(".option").forEach((O) => {
      O.disabled = true;
      let q = +O.dataset.n,
        S = g ? i.indexOf(q) === q : q === 0,
        C5 = g ? !S : i[0] === q;
      g && (O.querySelector("i").textContent = i.indexOf(q) + 1);
      (S || C5) &&
        ((O.className = "option " + (S ? "right" : "wrong")),
        (O.querySelector("em").innerHTML = I(S ? "ok" : "close")));
    });
    const A = e ? (n ? "答对了，点亮一朵花！" : "答对了！") : "已收进错题本",
      T = L.ids.length === L.saved.length;
    select("#reply").innerHTML =
      '<div class="explain ' +
      (e ? "" : "oops") +
      '"><div class="row"><b>' +
      (e ? D() : I("mistake")) +
      A +
      "</b><small>原著第" +
      u +
      "回</small></div>" +
      (e ? "" : '<p class="key">正确' + (g ? "顺序　" + [m, t, r].join(" → ") : "答案　" + m) + "</p>") +
      "<p>" +
      c +
      "</p></div>" +
      p("advance", (T ? "看成绩" : "下一题") + I("right"), "go wide");
    const d = select("[data-do=advance]");
    requestAnimationFrame(() => {
      d.isConnected &&
        d.getBoundingClientRect().bottom > Y.getBoundingClientRect().bottom - 6 &&
        (Y.scrollTop = Y.scrollHeight);
    });
  }
  function S5() {
    if (!J) return;
    let i = L.saved.length === L.ids.length;
    if ((i && v >= 0 && delete o.runs[v], delete L.last, w(), !i)) {
      k();
      r5();
      return;
    }
    const e = L.saved.filter(Boolean).length,
      n = L.ids.filter((r, c) => !L.saved[c] && o.miss.includes(r)),
      u = e === L.ids.length;
    k(u ? "crown" : "glow");
    u && m5();
    let l = v < 0 ? "回练完成" : W[v][1] + " · 完成",
      m =
        o.flowers.length === 60
          ? "六十朵花全部点亮，恭喜成为红楼小达人！"
          : u
            ? "这轮全部答对，真棒！"
            : n.length
              ? "再练 " + n.length + " 道错题，把故事记得更牢。"
              : "这一轮已完成，去园里再走走吧！",
      t = v >= 0 && v < 5 ? p("nextZone", "下一关" + I("right"), "go") : p("score", "查看集花册", "go");
    C(
      l,
      '<div class="center result">' +
        y(v < 0 ? 0 : W[v][2]) +
        "<h3>" +
        (u ? "满分过关！" : "本轮答对") +
        '</h3><div class="big">' +
        e +
        " <small>/ " +
        L.ids.length +
        " 题</small></div><p>" +
        m +
        '</p></div><div class="buttons row">' +
        p("close", I("home") + "回园景") +
        t +
        "</div>" +
        (n.length ? p("again", I("loop") + "回练本轮错题（" + n.length + "）", "link wide") : ""),
      "ending",
    );
  }
  function Y5() {
    const i = o.miss;
    let e = i.length
      ? '<p class="lede">答对一道，这道题就会自动移出。</p>' +
        p("all", "回练全部 " + i.length + " 题" + I("right"), "wide go") +
        '<div class="list">' +
        i
          .map((n) =>
            p(
              "retry",
              "<div><small>" +
                W[Math.floor(n / 10)][0] +
                " · 第" +
                X[n][0] +
                "回</small><b>" +
                X[n][1].replace(/^\*/, "") +
                "</b></div>" +
                I("next"),
              "entry",
              n,
            ),
          )
          .join("") +
        "</div>"
      : '<div class="center empty">' +
        y(6) +
        "<h3>错题本里还没有题</h3><p>答错的题会自动收进来，随时可以再试。</p>" +
        p("close", "回园景", "go") +
        "</div>";
    C("错题本", e);
  }
  function f5() {
    let i = o.flowers.length,
      e =
        '<div class="row scoreline">' +
        D() +
        "<b>" +
        i +
        " / 60</b><span>" +
        (i === 60 ? "红楼小达人" : "每道题首次答对，点亮一朵花") +
        '</span></div><div class="list">' +
        W.map(([n, u], l) =>
          p(
            "pick",
            "<div><b>" +
              n +
              " · " +
              u +
              '</b><div class="flowerline">' +
              G(l)
                .map((m) => D(B(m)))
                .join("") +
              "</div></div><small>" +
              x(l) +
              " / 10</small>" +
              I("next"),
            "entry",
            l,
          ),
        ).join("") +
        '</div><p class="sub">' +
        (z
          ? "当前浏览器未允许存储，关掉页面后进度可能丢失。"
          : "进度保存在当前浏览器。点选关卡可继续答题。") +
        "</p>";
    C("我的集花册", e, "album");
  }
  function t5() {
    const i = E.map(([e], n) => p("person", y(n) + "<b>" + e + "</b>", "person", n)).join("");
    C(
      "红楼人物册",
      '<p class="lede">点一点人物，看看他们和谁是一家人。</p><div class="portraits">' + i + "</div>",
      "atlas",
    );
  }
  function Z5(i) {
    const [e, n, u, l, m, t] = E[i],
      r =
        '<div class="center bio">' +
        y(i) +
        "<small>" +
        n +
        "</small><h3>" +
        e +
        "</h3><b>" +
        u +
        '</b></div><p class="text">' +
        l +
        '</p><p class="quote">' +
        t +
        '</p><p class="sub">原著第' +
        m +
        '回</p><div class="buttons row">' +
        p("person", I("left") + "上一位", "soft", (i + 11) % 12) +
        p("person", "下一位" + I("right"), "go", (i + 1) % 12) +
        "</div>";
    C("红楼人物册", r, "profile", t5);
  }
  const v5 = [1, 0, 1, 7, 1, 6];
  let O5 = 0,
    P = 0;
  function j5() {
    let i =
      '<p class="lede">点开故事边听边读，点文字可以重听。</p><div class="list">' +
      _.map(([e, n, u], l) => {
        let m = u.length + " 段 · 第" + n + "回";
        return p(
          "story",
          y(v5[l]) +
            "<div><b>" +
            e +
            "</b><small>" +
            m +
            (o.read.includes(l) ? " · 已听完" : "") +
            '</small></div><i class="audioIcon">' +
            I("play") +
            "</i>",
          "entry",
          l,
        );
      }).join("") +
      "</div>";
    C("听故事", i, "library");
  }
  function W5() {
    if (!s) return;
    let i = s;
    s = null;
    i.onended = i.onpause = i.onplaying = i.onerror = null;
    i.pause();
    i.removeAttribute("src");
    i.load();
  }
  function J5(i) {
    O5 = i;
    let [e, n, u] = _[i];
    C(
      e,
      '<div class="center reader">' +
        y(v5[i]) +
        '<p class="sub">据原著第' +
        n +
        '回改编</p></div><div id="segments">' +
        u
          .map(([m, t], r) =>
            p("segment", "<b><i>" + (r + 1) + "</i>" + m + "</b><p>" + t + "</p>", "para", r),
          )
          .join("") +
        '</div><div class="buttons row">' +
        p("play", I("play") + "播放", "go") +
        p("story", "下一篇" + I("next"), "soft", (i + 1) % 6) +
        "</div>",
      "story",
      j5,
    );
    s = new Audio();
    let l = s;
    l.onended = () => {
      s === l &&
        (P < u.length - 1
          ? H(P + 1)
          : (o.read.includes(i) || (o.read.push(i), w()),
            (select("[data-do=play]").innerHTML = I("loop") + "重听")));
    };
    l.onplaying = () => {
      s === l && !l.paused && (select("[data-do=play]").innerHTML = I("pause") + "暂停");
    };
    l.onpause = () => {
      s === l && l.paused && !l.ended && (select("[data-do=play]").innerHTML = I("play") + "继续");
    };
    l.onerror = () => {
      s === l &&
        ((select("[data-do=play]").innerHTML = I("loop") + "重试"), i5("声音暂时没加载好，可以点文字重试。"));
    };
    H(0);
  }
  function H(i) {
    if (!s) return;
    P = i;
    const e = _[O5][2][i];
    f(".para").forEach((n, u) => n.setAttribute("aria-current", i === u));
    select("[data-do=play]").innerHTML = I("play") + "播放";
    s.src = $("audio/" + e[2] + ".mp3");
    b5();
  }
  function b5() {
    let i = s;
    i.play().catch((e) => {
      e.name !== "AbortError" && i === s && (select("[data-do=play]").innerHTML = I("play") + "播放");
    });
  }
  function w5() {
    s &&
      (s.ended
        ? H(0)
        : s.error
          ? H(P)
          : s.paused
            ? b5()
            : (s.pause(), (select("[data-do=play]").innerHTML = I("play") + "继续")));
  }
  function M5() {
    C(
      "游园指南",
      '<div class="guideList">' +
        [
          [
            "先选地点",
            "点园里的六块牌子选关，再点“开始闯关”。也可以直接从荣国府出发。园景是游戏示意图，每处的题目围绕一个主题展开。",
          ],
          [
            "认人物，排故事",
            "每关 10 题。选一选和认人物直接点答案。排序题先后点选三件事，再检查顺序。答完读一读讲解，还能按回数找到原著故事。",
          ],
          [
            "点亮 60 朵花",
            "每题首次答对可点亮一朵花，点右上角花朵查看进度。答错会收进错题本，答对即可移出，已经点亮的花会保留。",
          ],
          [
            "听一听，读一读",
            "点人物册看人物关系。听故事里有六段小故事，点开就能听，也能点文字重听。喇叭开关控制游戏音效，故事可以单独暂停。",
          ],
          [
            "随时回来",
            "关卡和错题保存在当前浏览器，清理浏览器数据后会丢失。题目据《红楼梦》前八十回编写，不同版本的个别用字、分回可能有差异。",
          ],
        ]
          .map(([e, n], u) => "<h3><i>" + (u + 1) + "</i>" + e + "</h3><p>" + n + "</p>")
          .join("") +
        "</div>" +
        p("close", "知道了", "go wide"),
    );
  }
  const N = {
    sound: y5,
    close: U,
    back: () => (K == null ? undefined : K()),
    score: f5,
    help: M5,
    pin: h5,
    start: () => h(o.mode),
    pick: (i) => h(i),
    answer: (i) => a5([i]),
    order: o5,
    judge: () => a5(j),
    undo: () => o5(j[j.length - 1]),
    advance: S5,
    nextZone: () => h(v + 1),
    again: () =>
      h(
        -1,
        L.ids.filter((i, e) => !L.saved[e] && o.miss.includes(i)),
      ),
    miss: Y5,
    retry: (i) => h(-1, [i]),
    all: () => h(-1, o.miss),
    people: t5,
    person: Z5,
    stories: j5,
    story: J5,
    play: w5,
    segment: H,
  };
  K5();
})();
