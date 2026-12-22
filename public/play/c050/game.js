(() => {
  const yi = [
      ["一只小白兔在草地上玩", 4, "免挽晚", 2, 3, 5, "“兔”比“免”多一点，就像兔子的小尾巴。", 0],
      ["小鸟飞上了高高的大树", 9, "对村时", 8, 2, 5, "树木有枝干，“树”左边是木字旁。", 0],
      ["小鱼在水里游来游去", 1, "渔角色", 0, 2, 5, "水里游的是“鱼”，“渔”表示捕鱼。", 0],
      ["小妹妹有一双明亮的眼睛", 10, "晴清请", 9, 2, 6, "眼睛用来看东西，“睛”左边是目字旁。", 0],
      ["我每天都早早起床", 2, "夫大太", 1, 2, 3, "“天”的第一笔是横，撇不出头。", 0],
      ["红日慢慢升上了天空", 1, "目白田", 0, 2, 4, "“日”指太阳，框里只有一横。", 0],
      ["小马在草地上跑得真快", 1, "吗妈码", 0, 2, 6, "“马”是动物，“吗”常放在问句末尾。", 0],
      ["春天到了小草发芽了", 7, "牙呀鸦", 6, 2, 4, "草木长出的嫩芽，头上有草字头。", 1],
      ["小牛低下头吃青草", 1, "午生年", 0, 2, 5, "“牛”的竖要出头，“午”的竖不出头。", 0],
      ["小朋友们正在开心地笑", 7, "必手水", 6, 2, 4, "表示心情的“心”有三点，别多加一撇。", 0],
      ["大大的月亮挂在天上", 4, "高京凉", 3, 2, 5, "“亮”下边是“几”，月亮会照亮夜空。", 0],
      ["我把书放进了书包里", 7, "饱抱跑", 6, 2, 6, "装书的是“书包”，“饱”表示吃够了。", 0],
      ["小狗摇着尾巴跑了过来", 4, "毛巴屋", 4, 2, 6, "“尾”里面有个“毛”，想想毛茸茸的尾巴。", 0],
      ["我和同学们一起做游戏", 3, "字子觉", 2, 2, 5, "一起学习的伙伴叫“同学”，“学”下面是“子”。", 0],
      ["我们坐在大树下面", 7, "西向而", 6, 2, 4, "“下面”的“面”里面有两条短横。", 0],
      ["一朵白云飘过山头", 3, "去会元", 2, 2, 4, "“云”上面是两横，“去”上面是“土”。", 0],
      ["姐姐在纸上写字", 6, "子学宇", 5, 2, 5, "房子里有个“子”，合起来是“字”。", 0],
      ["春雨落在绿绿的草地上", 8, "他池也", 7, 2, 4, "草长在土地上，“地”左边是提土旁。", 0],
      ["妈妈牵着我的小手", 7, "毛午生", 6, 2, 4, "“手”最后一笔是竖钩，“毛”最后是竖弯钩。", 0],
      ["花园里开满了红花", 7, "化华草", 6, 2, 6, "花是植物，所以“花”有草字头。", 0],
      ["我正在认真看书", 2, "再才左", 1, 2, 3, "“正在”表示事情正发生，“再”表示又一次。", 0],
      ["爷爷穿着一件上衣", 7, "依农表", 6, 2, 6, "衣服的“衣”能单独用，“依”常见于“依靠”。", 0],
      ["小鸟在树上唱着歌", 1, "乌岛鸣", 0, 2, 5, "“鸟”里的一点像眼睛，“乌”没有这一点。", 0],
      ["小猫趴在门口晒太阳", 5, "日田目", 4, 2, 4, "“口”里面是空的，像打开的门口。", 0],
      ["我把苹果分给大家", 3, "里早棵", 2, 2, 4, "苹果是果实，“果”下面像一棵树。", 0],
      ["小河从我家门前流过", 1, "何可和", 0, 2, 5, "河里有水，所以“河”带三点水。", 0],
      ["妹妹喝了一杯牛奶", 7, "妈好扔", 6, 2, 6, "牛奶的“奶”左边是“女”，右边是“乃”。", 0],
      ["我们向老师挥手说再见", 9, "贝现儿", 8, 2, 5, "“再见”就是以后再相见，“见”末笔是竖弯钩。", 0],
      ["妹妹喜欢用彩笔画画", 8, "话划华", 7, 2, 7, "用笔画图写“画”，开口说话写“话”。", 0],
      ["太阳出来了雪慢慢化了", 1, "阴明扬", 0, 2, 5, "太阳会发光，“阳”右边有个“日”。", 1],
      ["小朋友们在门口排队", 8, "对认从", 7, 2, 4, "人们排成一队，“队”右边是“人”。", 0],
      ["我用铅笔画了一座山", 3, "毛笼笑", 2, 2, 4, "古人用竹管和毛做笔，“笔”上竹下毛。", 0],
      ["这是一只可爱的小猫", 5, "受友采", 4, 2, 4, "“爱”下边有个“友”，“受”下面是“又”。", 0],
      ["小雨点敲打着窗户", 7, "护芦尸", 6, 2, 6, "窗户的“户”上面有一点，不要加提手旁。", 0],
      ["小船漂在清清的湖水上", 7, "胡糊蝴", 7, 2, 4, "湖里有水，“湖”左边是三点水。", 0],
      ["秋天的树叶慢慢变黄了", 8, "皇荒晃", 7, 2, 5, "树叶的颜色是黄色，“皇”常用在“皇帝”里。", 0],
      ["我们一起去公园散步", 8, "布跑少", 7, 2, 4, "走路要迈步，“步”的下半部比“少”少一点。", 0],
      ["爸爸每天骑车上班", 7, "斑搬板", 6, 2, 4, "“班”可指工作时段，“斑”常指花纹或斑点。", 0],
      ["奶奶给我讲了一个故事", 9, "是市使", 8, 2, 4, "有人物和情节的叫“故事”，要用事情的“事”。", 0],
      ["一只青蛙跳进池塘", 3, "娃洼挂", 2, 2, 4, "“蛙”带虫字旁，“娃”带女字旁。", 0],
      ["小明把花盆搬进了教室", 9, "是市实", 8, 2, 5, "“室”指房间，教室是上课的房间。", 0],
      ["远处的山上有一座石桥", 9, "轿骄乔", 8, 2, 5, "桥可以用木头搭成，“桥”左边是木字旁。", 0],
      ["他仔细地检查了书包", 2, "系西组", 1, 2, 4, "“仔细”就是细心，“细”左边是绞丝旁。", 0],
      ["我们在草地上放风筝", 8, "争睁挣", 6, 3, 6, "风筝常用竹条做骨架，“筝”上面是竹字头。", 0],
      ["我给花儿浇水", 5, "永冰小", 4, 2, 4, "花儿要喝水，“水”的上方不用加点。", 0],
      ["这条小路通往森林", 7, "休村材", 6, 2, 4, "两个“木”组成“林”，许多树连成森林。", 0],
      ["我们要保护小动物", 4, "户沪芦", 3, 2, 5, "保护要动手，“护”左边有提手旁。", 0],
      ["弟弟最喜欢唱歌", 6, "哥河可", 5, 2, 5, "“歌”右边有个“欠”，“哥”是家人的称呼。", 0],
      ["我收到了好朋友的来信", 9, "住言伸", 8, 2, 4, "人说的话写下来寄出去，“信”左人右言。", 0],
      ["夜晚的天空布满了星星", 9, "心兴新", 8, 2, 5, "天上的亮点是“星星”，两个字写法相同。", 0],
      ["今天是个好天气", 1, "夭夫大", 0, 2, 4, "今天的“天”头一笔是横，“夭”头一笔是撇。", 0],
      ["春天来了燕子飞回来了", 5, "了字仔", 4, 2, 4, "燕子是鸟名，“子”比“了”多一横。", 1],
      ["小狗跑到我身边坐下了", 8, "上卜不", 7, 2, 5, "坐下的“下”先写一横，再写竖和点。", 0],
      ["小伙伴们一起跳绳", 7, "神蝇伸", 6, 2, 4, "绳子可以用丝线拧成，“绳”带绞丝旁。", 0],
      ["妹妹露出了笑脸", 6, "险捡检", 5, 2, 5, "“脸”是身体的一部分，左边是月字旁。", 0],
      ["我学会了整理书桌", 5, "里埋礼", 4, 2, 4, "“整理”是让东西有条理，“里”表示里面。", 0],
      ["雨后的空气十分清新", 4, "汽吃乞", 3, 2, 5, "呼吸的是空气，“汽”常见于“汽车”和“水汽”里。", 0],
      ["我帮妈妈打扫房间", 5, "雪归找", 4, 2, 4, "打扫要用手，所以“扫”带提手旁。", 0],
      ["我们在操场上做操", 7, "澡燥噪", 6, 2, 6, "做操要伸手抬腿，“操”带提手旁。", 0],
      ["小鸟在枝头快乐地唱歌", 6, "东牙可", 5, 2, 5, "快乐的“乐”表示高兴，别把它写成方向的“东”。", 0],
      ["这座小城的风景十分优美", 10, "没每妹", 9, 2, 5, "“优美”形容美好，要用美丽的“美”。", 0],
      ["同学们在教室里安静地读书", 8, "净青清", 7, 2, 4, "“安静”指没有声音，“干净”指没有污垢。", 0],
      ["夜空中的星星一闪一闪地眨眼", 12, "很根银", 11, 2, 6, "眨眼要用眼睛，“眼”带目字旁。", 0],
      ["爷爷正在院子里修剪花枝", 8, "前箭减", 7, 2, 4, "修剪要用剪刀，“剪”的下面有个“刀”。", 0],
      ["这只小狗的鼻子特别灵", 6, "字仔了", 5, 2, 5, "“鼻子”的“子”是轻声，和“桌子”的“子”一样。", 0],
      ["我准备好了明天的学习用品", 2, "背各奋", 1, 2, 5, "“准备”指事先安排，“备”下面是“田”。", 0],
      ["妈妈把书包挂在衣架上", 8, "驾加假", 7, 2, 5, "“架”下边有个“木”，衣架是挂衣服的用具。", 0],
      ["太阳照在平静的湖面上", 8, "棉眠西", 7, 2, 4, "湖水的表面叫湖面，“棉”常指棉花。", 0],
      ["节日的广场上热闹极了", 7, "脑恼闪", 6, 2, 6, "“闹”表示喧哗，热闹的“闹”里面是“市”。", 0],
      ["妈妈给我买了一件礼物", 9, "勿特雾", 8, 2, 6, "送给别人的东西叫礼物，“物”左边有牛字旁。", 0],
      ["蓝天上飘着几朵洁白的云", 8, "百拍自", 7, 2, 5, "“洁白”指干净雪白，“百”是数目。", 0],
      ["我发现树上多了一个鸟窝", 2, "线观见", 1, 2, 5, "原来没注意到，现在看到了，叫“发现”。", 0],
      ["一阵风吹过树叶纷纷落下", 8, "分粉份", 7, 2, 5, "“纷纷”表示接连不断，两个“纷”都带绞丝旁。", 1],
      ["运动员在跑道上飞奔", 8, "笨贲本", 7, 2, 7, "“奔”有跑的意思，“飞奔”就是飞快地跑。", 0],
      ["请把桌上的书摆放整齐", 7, "方访房", 6, 2, 6, "“摆放”就是把东西放到合适的位置。", 0],
      ["森林里住着一只聪明的小鹿", 8, "名鸣民", 7, 2, 5, "“聪明”的“明”是日月相合，“名”指名字。", 0],
      ["老师鼓励我们大胆提问", 3, "历厉力", 2, 2, 6, "“励”有劝勉的意思，右边有个“力”。", 0],
      ["我继续完成昨天的手工", 2, "读卖绪", 1, 2, 3, "“继续”两个字都有绞丝旁，表示接着做。", 0],
      ["弟弟正在用心观察蚂蚁", 7, "查擦茶", 6, 2, 4, "“观察”是仔细地看，“查”常用在“查询”里。", 0],
      ["全班同学都来参加比赛", 7, "家架驾", 6, 2, 4, "加入一项活动叫“参加”，“家”指家庭。", 0],
      ["我想把快乐和大家分享", 9, "亨想响", 8, 2, 5, "“享”表示享用，分享就是和别人一起享受。", 0],
      ["妹妹把小花画得十分漂亮", 10, "凉量谅", 9, 2, 5, "形容好看用“漂亮”，“凉”表示温度低。", 0],
      ["弟弟终于改掉了坏习惯", 8, "席吸喜", 7, 3, 4, "长期养成的行为叫习惯，“习”也用在“学习”里。", 0],
      ["校园里传来一阵清脆的歌声", 8, "翠危跪", 7, 2, 5, "“清脆”形容声音好听，“青翠”形容颜色鲜绿。", 0],
      ["爸爸给我买了一本词典", 9, "点电曲", 8, 2, 4, "查词语的工具书叫词典，“典”下边有两点。", 0],
      ["同学们要互相帮助", 7, "住且祝", 6, 2, 4, "“助”有出力帮忙的意思，右边是“力”。", 0],
      ["我们要珍惜宝贵的时间", 4, "昔借腊", 3, 2, 5, "用心珍视叫珍惜，“惜”有竖心旁。", 0],
      ["我把花种在温暖的阳台上", 6, "缓援爱", 5, 2, 5, "太阳照着让人暖和，“暖”有日字旁。", 0],
      ["春雨滋润着干燥的土地", 3, "闰闯闷", 2, 2, 5, "“润”表示湿润，雨水滋润土地要用三点水。", 0],
      ["小路两旁开满了鲜艳的花", 8, "颜燕绝", 7, 2, 4, "“鲜艳”指颜色明亮好看，“艳”右边是“色”。", 0],
      ["这道题有两种解答方法", 7, "达搭合", 6, 2, 6, "回答问题要用“答”，“达”常用在“到达”里。", 0],
      ["灿烂的阳光照亮了校园", 1, "拦栏兰", 0, 2, 5, "“灿烂”表示光彩鲜明，两个字都是火字旁。", 0],
      ["操场四周飘扬着彩旗", 8, "棋其期", 7, 2, 4, "旗子可以随风飘扬，“棋”常指棋子。", 0],
      ["我被眼前的美景吸引住了", 8, "饮隐银", 7, 2, 5, "“引”有牵动的意思，“吸引”表示把注意力引过来。", 0],
      ["他在比赛中取得了胜利", 9, "厉力例", 8, 2, 5, "赢得比赛叫胜利，“利”左边是“禾”。", 0],
      ["小溪缓缓地流过村庄", 3, "暖援绶", 2, 2, 5, "“缓缓”表示慢慢地，“暖”表示温度适宜。", 0],
      ["茂密的枝叶遮住了阳光", 1, "蜜秘必", 0, 2, 5, "枝叶长得多而紧密用“密”，蜜蜂酿的才是“蜜”。", 0],
      ["他坚持每天练习书法", 2, "待特诗", 1, 2, 3, "坚持就是一直做下去，“持”左边是提手旁。", 0],
      ["同学们在台下热烈鼓掌", 7, "列裂例", 6, 2, 6, "“烈”下面有四点底，形容情绪高涨用“热烈”。", 0],
      ["台上的演员表演得十分精彩", 11, "踩菜睬", 10, 2, 5, "形容表演出色用“精彩”，用脚踩才写“踩”。", 0],
      ["我们要遵守交通规则", 4, "首手收", 3, 2, 5, "按规定去做叫遵守，“守”有守住、不违背的意思。", 0],
      ["这本书的故事十分有趣", 9, "去取娶", 8, 2, 6, "“趣”表示趣味，左下是走字旁。", 0],
      ["请你保持正确的读书姿势", 3, "待特诗", 2, 2, 4, "“保持”表示维持原样，“持”有提手旁。", 0],
      ["同学们陆续走进教室", 4, "读继卖", 3, 2, 5, "“陆续”指先后不断，“续”要用绞丝旁。", 0],
      ["他从小就有一个理想", 8, "相响享", 7, 2, 5, "理想是心中希望实现的目标，“想”下面有“心”。", 0],
      ["这是一条宽阔的马路", 5, "括扩活", 4, 2, 4, "“阔”表示宽广，“门”里面有个“活”。", 0],
      ["大雁在空中排成整齐的队伍", 8, "挤济剂", 7, 2, 5, "“整齐”形容有秩序，“齐”不加提手旁。", 0],
      ["同学们积极回答老师的问题", 4, "级及际", 3, 2, 5, "“积极”表示主动，“级”常表示等级。", 0],
      ["爸爸带我去参观博物馆", 6, "关官现", 5, 2, 5, "到场观看、学习叫参观，“观”右边是“见”。", 0],
      ["小猫悄悄地走进了屋子", 3, "消稍梢", 2, 2, 5, "“悄悄”表示声音很轻，两个字都带竖心旁。", 0],
      ["我的心里充满了希望", 8, "忘汪旺", 7, 2, 4, "“希望”的“望”下面是“王”，“忘”下面是“心”。", 0],
      ["我把这件事写进了日记里", 9, "纪计己", 8, 2, 5, "用文字记录一天的事叫日记，“记”有言字旁。", 0],
      ["老师耐心地给我们讲解", 3, "新辛欣", 2, 2, 5, "“耐心”指不急躁，心要沉得住。", 0],
      ["清晨的小山村格外宁静", 9, "净境靖", 8, 2, 6, "“宁静”指安静，“净”表示洁净。", 0],
      ["我们一起讨论这道难题", 5, "伦轮沦", 4, 2, 6, "讨论要发表意见，所以“论”带言字旁。", 0],
      ["弟弟对星空充满了好奇心", 9, "旗棋其", 8, 3, 5, "对新事物感到新奇，想弄明白，叫好奇心。", 0],
      ["湖面上倒映着远山的身影", 10, "景形映", 9, 2, 6, "“影”右边有三撇，“景”常指景色。", 0],
      ["这只小鹿十分机灵", 7, "玲铃令", 6, 2, 4, "“机灵”指反应快，“铃”是一种会响的物件。", 0],
      ["礼堂里响起了雷鸣般的掌声", 7, "明名呜", 6, 2, 6, "发出响声用“鸣”，想想鸟儿张口鸣叫的样子。", 0],
      ["面对困难不能轻易放弃", 9, "气器充", 8, 2, 4, "放弃就是舍弃，“弃”的下半部不是“儿”。", 1],
      ["我在心里默默地祝福大家", 8, "副富幅", 7, 2, 4, "“祝福”是送上美好的愿望，两个字都是示字旁。", 0],
      ["小队员们顺利完成了任务", 10, "雾物条", 9, 2, 4, "需要完成的工作叫任务，“务”下边有个“力”。", 0],
      ["他做事情一向非常谨慎", 9, "填镇真", 8, 2, 4, "“谨慎”就是小心仔细，“慎”带竖心旁。", 0],
      ["我们要学会辨别方向", 6, "另到列", 5, 2, 5, "“辨别”指区分不同的事物，“别”右边是立刀旁。", 0],
      ["展览馆里陈列着珍贵的文物", 8, "贺贯遗", 7, 2, 4, "“贵”指价值高，下面是个“贝”。", 0],
      ["这幅画给我留下了深刻的印象", 12, "像相向", 11, 2, 5, "留在脑海里的是印象，拍出来的是照片或画像。", 0],
      ["我一直怀念儿时的那条小溪", 4, "练粘年", 3, 2, 5, "想念过去的人或事用“怀念”，“念”下边有“心”。", 0],
      ["全班同学都很敬佩他", 7, "配倍陪", 6, 2, 4, "“敬佩”表示敬重和钦佩，“佩”左边是单人旁。", 0],
      ["工人们正在修建一座大桥", 6, "健键件", 5, 2, 5, "建造建筑物用“建”，“健”表示身体强壮。", 0],
      ["小明拒绝了这个不合理的要求", 3, "决觉艳", 2, 2, 5, "“拒绝”表示不接受，“决”常见于“决定”。", 0],
      ["他毫不犹豫地举起了手", 3, "尤优忧", 1, 4, 6, "拿不定主意叫犹豫，“犹”带反犬旁。", 0],
      ["同学们在教室里专心致志地听讲", 8, "新辛欣", 7, 4, 7, "“专心致志”指一心一意，注意力集中。", 0],
      ["爷爷津津有味地读着报纸", 5, "未位妹", 2, 4, 7, "“津津有味”形容很有兴味，“味”有口字旁。", 0],
      ["大家不约而同地鼓起掌来", 3, "钓药的", 2, 4, 7, "没有事先约定却行动一致，所以用“约”。", 0],
      ["他迫不及待地拆开了礼物", 3, "急即级", 1, 4, 6, "“及”表示来得及，急得等不及就是迫不及待。", 0],
      ["雪后的大地变得一尘不染", 8, "晨辰层", 7, 4, 5, "“尘”是灰尘，一点灰尘也没有，形容非常干净。", 0],
      ["山路两旁开满了五彩缤纷的花", 8, "采踩菜", 7, 4, 4, "“彩”指色彩，五彩缤纷形容颜色繁多又好看。", 0],
      ["同学们争先恐后地跑向操场", 5, "孔空控", 3, 4, 8, "“恐”是害怕，大家争着向前，生怕落后。", 0],
      ["这道题让他百思不解", 8, "姐接结", 5, 4, 5, "“解”指理解，想了很多遍还是不明白。", 0],
      ["他一丝不苟地完成了作业", 2, "思私司", 1, 4, 6, "连一丝一毫也不马虎，要用细丝的“丝”。", 0],
      ["这是一场激烈的接力赛", 5, "列裂例", 4, 2, 4, "“激烈”表示紧张、剧烈，“列”指排列或行列。", 0],
      ["我们不能随意浪费粮食", 7, "废沸飞", 6, 2, 6, "浪费是白白耗费，“费”下面有个“贝”。", 0],
      ["良好的习惯需要慢慢培养", 10, "羊样洋", 9, 2, 5, "“培养”指逐渐养成，“养”下面有一撇一竖。", 0],
      ["科学家反复验证这个结论", 6, "正政征", 5, 2, 5, "通过实际检查来证明，用证明的“证”。", 0],
      ["他的回答非常准确", 7, "却雀缺", 6, 2, 4, "“准确”表示符合实际，“确”是石字旁。", 0],
      ["我们认真倾听老师的讲解", 5, "厅停亭", 4, 2, 6, "听声音用“听”，“厅”表示宽敞的房间。", 0],
      ["爷爷把照片小心地收藏起来", 9, "臧尝常", 8, 2, 5, "收好保存叫收藏，“藏”有草字头。", 0],
      ["这次旅行使我开阔了视野", 10, "也夜业", 9, 2, 4, "“视野”指眼睛能看到的范围，“野”左边是“里”。", 0],
      ["她在台上的表现十分出色", 10, "涩各设", 9, 2, 5, "“出色”就是很优秀，第二个字是颜色的“色”。", 0],
      ["大家都为她的勇敢而喝彩", 7, "感赶改", 6, 2, 6, "“勇敢”表示有胆量，“敢”是敢于尝试的“敢”。", 0],
      ["校门口的车辆川流不息", 7, "留柳琉", 6, 4, 6, "像河水一样流动，不停歇，所以写“流”。", 0],
      ["这座老城历经百年沧桑", 9, "伤丧苍", 8, 2, 4, "“沧桑”来自沧海桑田，“桑”指桑树。", 0],
      ["大家都听得聚精会神", 7, "汇绘惠", 5, 4, 5, "“会”在这里有集中的意思，指精神高度集中。", 0],
      ["小镇的面貌变得焕然一新", 7, "换唤涣", 7, 4, 5, "“焕”有光明鲜亮的意思，形容面貌一新。", 0],
      ["他对答应的事总是一诺千金", 9, "若落喏", 8, 4, 6, "“诺”是承诺，“一诺千金”形容说话算数。", 0],
      ["我们兴高采烈地去郊外春游", 4, "彩踩菜", 2, 4, 7, "“采”在这里指精神、神色，不能写成色彩的“彩”。", 0],
      ["听完讲解我恍然大悟", 8, "误物语", 5, 4, 4, "“悟”表示明白，心里突然明白用竖心旁。", 1],
      ["宇宙中有无穷无尽的奥秘", 5, "穹琼雄", 4, 4, 4, "“穷”在这里指尽头，无穷无尽就是没有尽头。", 0],
      ["这座小院的设计别出心裁", 10, "栽载才", 7, 4, 5, "“裁”有设计、安排的意思，形容构思独特。", 0],
      ["这个消息让他喜出望外", 8, "忘旺汪", 6, 4, 4, "“望”指期望，收获超出期望而高兴。", 0],
      ["我们要认真分析失败的原因", 6, "折拆晰", 5, 2, 5, "“分析”是把问题分开研究，“析”由“木”和“斤”组成。", 0],
      ["秋风吹来落叶漫天飘舞", 9, "午武无", 8, 2, 4, "“飘舞”指在空中飞舞，仿佛在跳舞。", 1],
      ["这份报告需要反复推敲", 9, "敞高搞", 8, 2, 4, "“推敲”比喻反复琢磨，“敲”是敲门的“敲”。", 0],
      ["老师严肃地指出了问题", 3, "速素萧", 2, 2, 5, "“严肃”指态度认真庄重，“速”表示速度。", 0],
      ["他郑重地向大家作出承诺", 2, "种众仲", 1, 2, 4, "“郑重”强调态度严肃认真，这里的“重”读 zhòng。", 0],
      ["我们要用事实证明自己的观点", 7, "名鸣盟", 6, 2, 6, "“证明”是用证据说明，和名字的“名”无关。", 0],
      ["那位作家的语言十分幽默", 10, "墨莫漠", 9, 2, 5, "风趣诙谐写“幽默”，写字用的才是“墨”。", 0],
      ["这座桥的结构非常稳固", 9, "故顾困", 8, 2, 4, "“固”表示牢靠，“稳固”指稳定牢固。", 0],
      ["倾听能减少彼此之间的误解", 11, "结接姐", 10, 2, 5, "错误地理解叫“误解”，“结”有打结的意思。", 0],
      ["这件小事让我深受启发", 9, "法罚乏", 8, 2, 4, "“启发”有引导人思考的意思，用发现的“发”。", 0],
      ["这些文物都是无价之宝", 9, "保抱饱", 6, 4, 4, "“宝”指珍贵的东西，宝盖下面是“玉”。", 0],
      [
        "比赛开始前全场鸦雀无声",
        8,
        "鹊却确",
        7,
        4,
        5,
        "“鸦雀无声”表示连乌鸦和麻雀的声音都没有，形容非常安静。",
        1,
      ],
      ["这里是一处人迹罕至的山谷", 7, "旱喊汗", 5, 4, 5, "“罕”指稀少，人迹罕至就是很少有人到达。", 0],
      ["我们要养成勤俭节约的习惯", 6, "捡检险", 5, 4, 5, "“俭”指节省，不浪费，左边是单人旁。", 0],
      ["山上的景色令人流连忘返", 10, "反饭板", 7, 4, 5, "“返”是返回，景色太美让人舍不得回去。", 0],
      ["他在接力赛中全力以赴", 9, "付附复", 6, 4, 6, "“赴”是前往、投入，“全力以赴”指用尽全部力量去做。", 0],
      ["大家为解决难题集思广益", 10, "意议义", 7, 4, 7, "“益”是好处，集中大家的智慧有利于解决问题。", 0],
      ["爷爷做研究总是精益求精", 8, "意易义", 7, 4, 5, "“益”在这里指更加，已经很好还追求更好。", 0],
      ["新图书馆的书让我目不暇接", 10, "假瑕霞", 8, 4, 6, "“暇”表示空闲，东西太多，眼睛来不及看。", 0],
      ["听了这番话我受益匪浅", 7, "意议易", 6, 4, 5, "“益”指好处，“受益匪浅”表示收获很大。", 1],
    ],
    qi = {
      sound: "M11 4 6 8H3v8h3l5 4zM15 8q4 4 0 8M18 5q7 7 0 14",
      mute: "M11 4 6 8H3v8h3l5 4zM16 10l5 5m0-5-5 5",
      check: "m4 12 5 5L20 6",
      cross: "m6 6 12 12M6 18 18 6",
      close: "m6 6 12 12M6 18 18 6",
      arrow: "M4 12h16m-7-7 7 7-7 7",
      down: "m6 9 6 6 6-6",
      question: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9q0-3 3.3-3a3 3 0 0 1 1 5.9Q12 12.4 12 14m0 3v.1",
      bulb: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4M12 17v-6M10 10l2 2 2-2",
      turn: "M5 9h11a5 5 0 1 1 0 10h-5M9 4 4 9l5 5",
      scan: "M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0M15.5 15.5l6 6M7 10q0-3 3-3",
      pen: "M3 21 5 15 17 3q1-1 3 1t1 3L9 19zM14 6l4 4M5 15l4 4",
      star: "M12 2l3.2 6.3 7 1-5.1 5 1.2 7-6.3-3.4-6.3 3.4 1.2-7-5.1-5 7-1z",
      paw: "M9.5 6a1.4 2.5 0 1 1-2.8 0 1.4 2.5 0 1 1 2.8 0M17.5 6a1.4 2.5 0 1 1-2.8 0 1.4 2.5 0 1 1 2.8 0M5.5 11a1.4 2 0 1 1-2.8 0 1.4 2 0 1 1 2.8 0M21.5 11a1.4 2 0 1 1-2.8 0 1.4 2 0 1 1 2.8 0M12 11c-4 0-9 8-5 9 2 1 3-1 5-1s3 2 5 1c4-1-1-9-5-9Z",
      pause: "M8 5v14M16 5v14",
      play: "M6 4v16l13-8z",
      forward: "M5 5v14l10-7zM19 5v14",
      list: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
    },
    r = (i) =>
      '<svg viewBox="0 0 24 24" aria-hidden="true" class="ico" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      qi[i] +
      '"/></svg>',
    si = "M32 16l5.1 10.1 11.2 1.6-8.1 7.9 1.9 11.1L32 41.5l-10.1 5.2 1.9-11.1-8.1-7.9 11.2-1.6z",
    gi = {
      shield:
        '<path d="M32 3Q46 12 58 12v17q-1 20-26 32Q7 49 6 29V12Q20 12 32 3Z" fill="url(#gold)" stroke="#fff" stroke-width="2"/><path d="M32 10q12 7 20 7v11q0 16-20 26Q12 44 12 28V17q8 0 20-7" fill="url(#cobalt)" stroke="#e69118" stroke-width="1.5"/><path d="' +
        si +
        '" fill="url(#gold)" stroke="#fff2b0" stroke-width="1.3"/>',
      fire: '<path d="M28 2Q47 9 45 29q7-3 8-9 13 36-19 41Q-5 57 13 20q0 6 6 10Q29 20 28 2Z" fill="url(#scarlet)" stroke="#ffbd58" stroke-width="2"/><path d="M33 26q21 23 1 32-19-2-12-19l4 4q7-7 7-17" fill="url(#gold)"/>',
      book: '<g transform="rotate(-10 32 31)"><rect x="10" y="9" width="44" height="51" rx="7" fill="#aa402d"/><rect x="12" y="43" width="40" height="13" rx="5" fill="#ffefca"/><path d="M16 52h34" stroke="#ce9977" stroke-width="2"/><rect x="10" y="4" width="44" height="44" rx="6" fill="url(#scarlet)" stroke="#eb5a37" stroke-width="2"/><path d="M18 5v42" stroke="#ffb676" stroke-width="2"/><rect x="24" y="12" width="24" height="19" rx="3" fill="#fff5cf"/><path d="M29 18h14m-14 6h8" stroke="#dd683c" stroke-linecap="round" stroke-width="3"/><path d="M34 40H45V61L39 57l-5 4z" fill="url(#gold)"/></g>',
      clock:
        '<path d="M24 5h16M32 6v7M47 17l6-6" stroke="#1558a0" stroke-width="6" stroke-linecap="round"/><circle cx="32" cy="36" r="25" fill="url(#cobalt)" stroke="#1c6ec7" stroke-width="2"/><circle cx="32" cy="35" r="19" fill="#f3fbff" stroke="#9edeff" stroke-width="2.5"/><path d="M32 19v3m-16 13h3m26 0h3M32 48v3" stroke="#3685d3" stroke-width="2.5" stroke-linecap="round"/><path d="M36 16 20 37h9l-2 15 18-21H34z" fill="url(#gold)" stroke="#fa9627" stroke-width="1.8"/>',
      medal:
        '<path d="m18 32-8 29 12-4 6 6 5-25 5 25 6-6 11 3-9-30" fill="url(#cobalt)" stroke="#156ac0" stroke-width="1.4"/><circle cx="32" cy="26" r="23" fill="url(#gold)" stroke="#ea941d" stroke-width="2"/><circle cx="32" cy="26" r="17" fill="#ffac1f" stroke="#fff086" stroke-width="2.1"/><path transform="translate(5 -1) scale(.845)" d="' +
        si +
        '" fill="#fff5a2" stroke="#fffcdd" stroke-width="2"/>',
    },
    h = (i) =>
      '<svg class="art" viewBox="0 0 64 64" aria-hidden="true" stroke-linejoin="round">' + gi[i] + "</svg>",
    hi =
      '<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>' +
      [
        ["gold", "#fff584", "#ffbc20", "#ff9007"],
        ["cobalt", "#6dd7ff", "#328ef0", "#1551b6"],
        ["scarlet", "#ffad61", "#ff644a", "#e33732"],
      ]
        .map(
          ([i, e, a, s]) =>
            '<linearGradient id="' +
            i +
            '" x2=".2" y2="1"><stop stop-color="' +
            e +
            '"/><stop offset=".55" stop-color="' +
            a +
            '"/><stop offset="1" stop-color="' +
            s +
            '"/></linearGradient>',
        )
        .join("") +
      "</defs></svg>";
  document.body.insertAdjacentHTML("afterbegin", hi);
  document
    .querySelectorAll("[data-icon]")
    .forEach((i) => i.insertAdjacentHTML("afterbegin", r(i.dataset.icon)));
  document.querySelectorAll("[data-art]").forEach((i) => (i.innerHTML = h(i.dataset.art)));
  const select = (i) => document.querySelector(i),
    G = (i) => Array.from(document.querySelectorAll(i)),
    mi = "tbl.cuozi.station.v1",
    ni = null,
    X = Array.from("一二三四五六").map((i) => i + "年级"),
    Ki = () => {
      try {
        return JSON.parse(localStorage.getItem(mi)) || {};
      } catch {
        return {};
      }
    },
    u = Object.assign(
      {
        level: 0,
        mute: false,
        errors: [],
        progress: {},
        records: {},
        top: 0,
        times: [0, 0, 0, 0, 0, 0],
      },
      Ki(),
    );
  let Ii = false;
  function K() {
    select("#badge").textContent = u.errors.length;
    select("#badge").hidden = !u.errors.length;
    try {
      localStorage.setItem(mi, JSON.stringify(u));
    } catch {
      Ii || Ci("浏览器限制存储，记录只保留到本页关闭。");
      Ii = true;
    }
  }
  function j(i) {
    let e = i.slice();
    for (let a = e.length - 1; a > 0; a--) {
      let s = Math.floor(Math.random() * (a + 1));
      [e[a], e[s]] = [e[s], e[a]];
    }
    return e;
  }
  function p(i, e = 0) {
    return Array.from(
      {
        length: i,
      },
      (a, s) => e + s,
    );
  }
  const Q = {};
  function t(i = "tap") {
    if (!u.mute)
      try {
        let e = Q[i] ?? (Q[i] = new Audio(ni ? ni[i] : "audio/" + i + ".mp3"));
        e.volume = i === "tap" ? 0.35 : 0.62;
        e.currentTime = 0;
        e.play().catch(() => {});
      } catch {}
  }
  function li() {
    let i = select("#sound");
    i.innerHTML = r(u.mute ? "mute" : "sound");
    i.title = u.mute ? "开启音效" : "关闭音效";
    i.setAttribute("aria-label", i.title);
  }
  let ti, H;
  function Ci(i) {
    let e = select("#toast");
    e.textContent = i;
    e.hidden = false;
    clearTimeout(ti);
    ti = setTimeout(() => (e.hidden = true), 2300);
  }
  function b(i, e) {
    select("#shade").hidden && (H = document.activeElement);
    select("#heading").textContent = i;
    select("#content").innerHTML = e;
    select("#shade").hidden = false;
    document.body.style.overflow = "hidden";
    select("#content").scrollTop = 0;
    select("#close").focus({
      preventScroll: true,
    });
  }
  function B() {
    ai();
    select("#shade").hidden = true;
    document.body.style.overflow = "";
    H == null ||
      H.focus({
        preventScroll: true,
      });
  }
  function U() {
    if (w) {
      zi();
      return;
    }
    B();
  }
  function J(i) {
    requestAnimationFrame(() => {
      i.getBoundingClientRect().bottom > innerHeight - 12 &&
        i.scrollIntoView({
          block: "nearest",
        });
    });
  }
  function ki() {
    t();
    b(
      "小警官办案手册",
      '<p><b>第一步　找出错字</b><br>每句话里藏着一个错字。先读一遍，再点你怀疑的字。点错了可以继续找。</p><p><b>第二步　改正错字</b><br>从三个候选字中选一个，放回原句里读一读。答对后可以看辨字口诀或词义讲解。</p><p><b>查案线索</b><br>“查看线索”会圈出可疑的词。选字时还能排除一个干扰项。“稍后再查”会把这题放到本关末尾。</p><p><b>勋章与错题</b><br>每关 10 题，点年级可以自由选关。全程答对且没用线索，记为独立破案。做错的题会收进错题档案，重新独立答对后移出。绿色进度代表独立答对，蓝色代表经过练习后答对。</p><p><b>词语安检</b><br>每次查 10 个词，看看里面有没有错字，慢慢看，不着急。每题都会显示正确写法，答错的词也会进入档案。</p><p class="info">关卡和错题记录保存在当前浏览器内。</p>',
    );
  }
  const _ = (i) => X[Math.floor(i / 3)] + " · 第 " + ((i % 3) + 1) + " 关";
  function $(i) {
    const [e, a, s, n, m, c, y, q] = yi[i];
    let A = e[a],
      d = e.slice(0, a) + s[0] + e.slice(a + 1);
    const k = (L) => (q ? L.slice(0, c) + "，" + L.slice(c) : L) + "。";
    return {
      id: i,
      sentence: e,
      pos: a,
      correct: A,
      wrong: s[0],
      bad: d,
      start: n,
      len: m,
      cut: c,
      tip: y,
      comma: q,
      format: k,
      word: e.slice(n, n + m),
      badWord: d.slice(n, n + m),
      choices: [A, s[1], s[2]],
    };
  }
  function Oi(i) {
    u.errors.includes(i) || u.errors.unshift(i);
    K();
  }
  function F(i) {
    return {
      queue: i,
      done: [],
      flags: {},
    };
  }
  let C = false,
    l,
    I,
    O,
    T,
    wi,
    M,
    ci,
    N,
    vi;
  const ii = select("#question"),
    W = select("#hint"),
    R = select("#skip"),
    v = select("#line"),
    g = select("#feedback"),
    V = select("#level"),
    Mi = select("#sheet"),
    Z = select("#options");
  function S(i) {
    C = !!i;
    l = C ? F(i) : (u.progress[u.level] ?? (u.progress[u.level] = F(p(10, u.level * 10))));
    K();
    ei();
  }
  function E() {
    const i = l.queue.length + l.done.length;
    let e = 0;
    for (let n = l.done.length - 1; n >= 0 && l.done[n].win; n--) e++;
    T && O !== "done" && l.flags[I == null ? undefined : I.id] && (e = 0);
    !C && e > u.top && (u.top = e);
    select("#count").textContent = e;
    V.innerHTML = C
      ? r("turn") + "退出错题回练"
      : h("shield") +
        X[Math.floor(u.level / 3)] +
        "<small>│</small>第 " +
        ((u.level % 3) + 1) +
        " 关" +
        r("down");
    V.setAttribute("aria-label", C ? "退出错题回练" : _(u.level) + "，点击选关");
    const a = l.done.length + (O === "done" || !l.queue.length ? 0 : 1);
    select("#num").innerHTML = (C ? "回练 " : "案件 ") + "<b>" + a + "</b> / " + i;
    let s = i > 10 ? Math.floor((a - 1) / 10) * 10 : 0;
    select("#steps").innerHTML = p(Math.min(10, i - s), s)
      .map(
        (n) =>
          '<i class="' +
          (n < l.done.length
            ? l.done[n].win
              ? "good"
              : "assisted"
            : n === l.done.length && O !== "done"
              ? "now"
              : "") +
          '"></i>',
      )
      .join("");
  }
  function ei() {
    T = false;
    vi = false;
    O = "find";
    E();
    const i = !l.queue.length;
    if (((select("#task").hidden = i), (select("#summary").hidden = !i), i)) {
      Ji();
      return;
    }
    I = $(l.queue[0]);
    T = !!l.flags[I.id];
    M = new Set();
    ci = new Set();
    N = false;
    wi = j(I.choices);
    ii.innerHTML = r("scan") + "点出句子里的错别字";
    Z.innerHTML = "";
    select("#tools").hidden = false;
    select("#answer").hidden = true;
    g.hidden = true;
    W.disabled = false;
    R.disabled = l.queue.length <= 1;
    W.innerHTML = r("bulb") + "查看线索";
    R.innerHTML = r("turn") + "稍后再查";
    E();
    D();
  }
  function D() {
    if (!I || select("#task").hidden) return;
    let i = O === "done" ? I.sentence : I.bad,
      e = i.length,
      a = I.cut,
      s = [a, e - a];
    const n = v.clientWidth - 16,
      m = getComputedStyle(v),
      c =
        parseFloat(getComputedStyle(document.querySelector("main")).paddingLeft) === 18
          ? 10
          : Math.min(8, Math.max(4, innerWidth * 0.0145));
    let y = n < 267 ? 6 : 7;
    if ((Math.max(...s) > y || Math.abs(a * 2 - e) > 3) && !I.comma) {
      let d = Math.ceil(e / y),
        k = e;
      s = p(d).map((L) => {
        let z = Math.ceil(k / (d - L));
        k -= z;
        return z;
      });
    }
    let q = Math.max(...s);
    v.style.setProperty("--fit", Math.floor((n - (q - 1) * c) / q) + "px");
    let A = 0;
    v.innerHTML = s
      .map((d) => {
        let k = A;
        A += d;
        return (
          '<div class="sent">' +
          p(d, k)
            .map((L) => {
              let z =
                O === "done" && L === I.pos
                  ? "fixed"
                  : O === "fix" && L === I.pos
                    ? "bad"
                    : M.has(L)
                      ? "tried"
                      : N && L >= I.start && L < I.start + I.len
                        ? "region"
                        : "";
              return (
                '<span class="unit"><button data-n="' +
                L +
                '" class="tile ' +
                z +
                '" style="width:min(var(--tile),var(--fit))" ' +
                (O !== "find" || M.has(L) ? "disabled" : "") +
                ' aria-label="第' +
                (L + 1) +
                "个字，" +
                i[L] +
                '">' +
                i[L] +
                "</button>" +
                (L === e - 1
                  ? '<span class="punct">。</span>'
                  : I.comma && L === a - 1
                    ? '<span class="punct">，</span>'
                    : "") +
                "</span>"
              );
            })
            .join("") +
          "</div>"
        );
      })
      .join("");
  }
  function x(i, e = false) {
    g.hidden = false;
    g.className = e ? "warn" : "";
    g.textContent = i;
  }
  function oi(i) {
    l.flags[I.id] = true;
    T = true;
    i ? Oi(I.id) : K();
    E();
  }
  function ji(i) {
    if (!(O !== "find" || M.has(i))) {
      if (i !== I.pos) {
        oi(true);
        t("retry");
        M.add(i);
        const e = v.querySelector('[data-n="' + i + '"]');
        e.classList.add("tried");
        e.disabled = true;
        M.size >= 2
          ? ((N = true), (W.disabled = true), D(), x("再读读黄色词块，错字就藏在里面。", true))
          : x("这里的“" + I.bad[i] + "”写对了，再找一找。", true);
        J(g);
        return;
      }
      t("sail");
      O = "fix";
      N = false;
      ii.innerHTML = r("pen") + "把“" + I.wrong + "”换成哪个字？";
      g.hidden = true;
      W.disabled = false;
      W.innerHTML = r("bulb") + "排除一个";
      D();
      Z.innerHTML = wi.map((e) => '<button class="choice" data-w="' + e + '">' + e + "</button>").join("");
      J(select("#tools"));
    }
  }
  function Di(i) {
    if (O !== "fix" || i.disabled) return;
    const e = i.dataset.w;
    if (e !== I.correct) {
      oi(true);
      ci.add(e);
      t("retry");
      i.disabled = true;
      i.classList.add("bad");
      W.disabled = true;
      x("把“" + e + "”放进去读不通，再试一次。", true);
      J(Z);
      return;
    }
    O = "done";
    t("star");
    const a = !l.flags[I.id];
    a && (u.errors = u.errors.filter((c) => c !== I.id));
    l.done.push({
      id: I.id,
      win: a,
    });
    l.queue.shift();
    const s = l.done.filter((c) => c.win).length;
    !C && !l.queue.length && (u.records[u.level] = Math.max(u.records[u.level] ?? 0, s));
    E();
    K();
    ii.innerHTML = r("check") + (a ? "破案成功！" : "改对啦！");
    Z.innerHTML = "";
    select("#tools").hidden = true;
    g.hidden = true;
    D();
    let n = select("#answer");
    n.hidden = false;
    let m = l.queue.length ? "下一案" : C ? "回练小结" : "本关小结";
    n.innerHTML =
      '<div class="verdict"><strong class="stamp">已破案</strong><h3>' +
      I.word +
      "</h3>" +
      I.tip +
      (u.errors.includes(I.id) ? '<p class="info">已收进错题档案，再独立答对一次就能移出。</p>' : "") +
      '</div><button id="next" class="btn blue">' +
      m +
      r("arrow") +
      "</button>";
    a && fi(Mi);
    select("#next").onclick = () => {
      t(l.queue.length ? "tap" : s === 10 ? "crown" : "shore");
      ei();
      f();
    };
    J(n);
  }
  function fi(i) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const e = document.createElement("div");
    e.className = "spark";
    e.setAttribute("aria-hidden", "true");
    e.innerHTML = p(15)
      .map(
        (a) =>
          '<b style="--x:' +
          Math.round(Math.random() * 94) +
          "%;--d:" +
          Math.round(Math.random() * 230) +
          "ms;--c:" +
          ["#ffb323", "#2c8ada", "#ff674d", "#1bbfa5"][a % 4] +
          '"></b>',
      )
      .join("");
    i.append(e);
    setTimeout(() => e.remove(), 1100);
  }
  function f() {
    select(".folder").getBoundingClientRect().top < 0 &&
      select(".folder").scrollIntoView({
        block: "start",
      });
  }
  function Yi() {
    if (!(W.disabled || O === "done")) {
      if ((t(), oi(false), (W.disabled = true), O === "find"))
        ((N = true), D(), x("看看标黄的这几个字，哪一个用错了？"));
      else {
        let i = G(".choice").find((e) => e.dataset.w !== I.correct && !e.disabled);
        i && ((i.disabled = true), i.classList.add("gone"));
        x("排除了一个字，读读剩下的两个字。");
      }
      J(select("#tools"));
    }
  }
  function Ai() {
    l.queue.length < 2 ||
      O === "done" ||
      (l.queue.push(l.queue.shift()), K(), t("sail"), ei(), f(), Ci("这道题已移到本轮最后。"));
  }
  function Ji() {
    const i = l.done.filter((n) => n.win).length,
      e = select("#summary"),
      a = l.done.filter((n) => !n.win).map((n) => n.id),
      s = u.level === 17 ? "自由选关" : "下一关";
    e.innerHTML =
      '<div class="big">' +
      h("medal") +
      "</div><h2>" +
      (C ? "回练完成" : i === 10 ? "满星通关！" : _(u.level) + " 完成") +
      "</h2><p>共破案 " +
      l.done.length +
      " 起，独立答对 " +
      i +
      " 题。</p>" +
      (a.length ? '<button class="redo" id="practise">再练本轮需要帮助的 ' + a.length + " 题</button>" : "") +
      '<div class="actions"><button id="replay" class="btn soft">' +
      (C ? "错题档案" : "再玩一次") +
      '</button><button id="continue" class="btn blue">' +
      (C ? "返回闯关" : s) +
      r("arrow") +
      "</button></div>";
    a.length && (select("#practise").onclick = () => S(a));
    select("#replay").onclick = () => {
      if (C) {
        Wi();
        return;
      }
      t("sail");
      u.progress[u.level] = F(j(p(10, u.level * 10)));
      S();
    };
    select("#continue").onclick = () => {
      if (!C && u.level === 17) {
        pi();
        return;
      }
      C || u.level++;
      t("sail");
      S();
    };
  }
  function pi() {
    t();
    b(
      "选择年级和关卡",
      '<p class="intro">每关 10 起案件，点任意一关就能开始。已通关的关卡可以重玩。</p>' +
        X.map(
          (i, e) =>
            '<h3 class="gradeTitle">' +
            r("list") +
            i +
            '</h3><div class="levels">' +
            p(3, e * 3)
              .map((a) => {
                var m;
                let s = u.records[a],
                  n = ((m = u.progress[a]) == null ? undefined : m.done.length) || 0;
                return (
                  '<button data-l="' +
                  a +
                  '" class="' +
                  (s != null ? "clear " : "") +
                  (u.level === a ? "active" : "") +
                  '">第 ' +
                  ((a % 3) + 1) +
                  " 关<small>" +
                  (n === 10
                    ? "最高 " + s + " / 10"
                    : n
                      ? "已完成 " + n + " 题"
                      : s != null
                        ? "最高 " + s + " / 10"
                        : "未开始") +
                  "</small></button>"
                );
              })
              .join("") +
            "</div>",
        ).join(""),
    );
    G("[data-l]").forEach(
      (i) =>
        (i.onclick = () => {
          var a;
          let e = +i.dataset.l;
          u.level = e;
          ((a = u.progress[e]) == null ? undefined : a.done.length) === 10 &&
            (u.progress[e] = F(j(p(10, e * 10))));
          B();
          t("sail");
          S();
          f();
        }),
    );
  }
  function Wi() {
    if (
      (t(),
      b(
        "错题档案 · " + u.errors.length + " 题",
        u.errors.length
          ? '<p class="intro">点词语能看讲解，点回练重新破案。独立答对后自动移出档案。</p><button id="allMiss" class="btn blue">回练全部错题' +
              r("arrow") +
              "</button>" +
              u.errors
                .map((e) => {
                  let a = $(e);
                  return (
                    '<div class="file"><div><details><summary><del>' +
                    a.badWord +
                    "</del> → <strong>" +
                    a.word +
                    "</strong></summary><p>" +
                    a.format(a.sentence) +
                    "</p><p>" +
                    a.tip +
                    '</p></details><div class="info">' +
                    _(Math.floor(e / 10)) +
                    '</div></div><button data-review="' +
                    e +
                    '">回练</button></div>'
                  );
                })
                .join("")
          : '<div class="center"><div class="big">' +
              h("book") +
              "</div><h3>暂时没有错题</h3><p>闯关或词语安检时答错的题都会收在这里。</p></div>",
      ),
      !u.errors.length)
    )
      return;
    function i(e) {
      B();
      t("sail");
      S(e);
      f();
    }
    select("#allMiss").onclick = () => i(j(u.errors));
    G("[data-review]").forEach((e) => (e.onclick = () => i([+e.dataset.review])));
  }
  function Ni() {
    const i = Object.values(u.records),
      e = i.length,
      a = i.filter((m) => m === 10).length,
      s = Math.max(...u.times);
    let n = [
      ["初次破案", "完成 1 题", e > 0 || Object.values(u.progress).some((m) => m.done.length)],
      ["火眼金睛", "连续答对 5 题", u.top >= 5],
      ["完美侦探", "满分通关 1 次", a >= 1],
      ["巡查能手", "完成 3 关", e >= 3],
      ["安检专家", "安检 10 题全对", s >= 10],
      ["全城守护", "完成全部 18 关", e === 18],
    ];
    t("star");
    b(
      "我的勋章",
      '<p class="center"><b>通关 ' +
        e +
        " / 18</b>　满分 " +
        a +
        ' 关</p><p class="intro center">最高连对 ' +
        u.top +
        " 题　安检最多答对 " +
        s +
        ' 题</p><div class="medals">' +
        n
          .map(
            ([m, c, y], q) =>
              '<article class="' +
              (y ? "" : "locked") +
              '"><span class="sr">' +
              (y ? "已获得" : "未获得") +
              "</span>" +
              h(["shield", "fire", "medal", "book", "shield", "medal"][q]) +
              "<h3>" +
              m +
              "</h3><small>" +
              c +
              "</small></article>",
          )
          .join("") +
        '</div><p class="intro center" style="margin-top:14px">已点亮 ' +
        n.filter((m) => m[2]).length +
        " / 6 枚勋章</p>",
    );
  }
  function Zi() {
    li();
    select("#sound").onclick = () => {
      u.mute = !u.mute;
      li();
      u.mute ? Object.values(Q).forEach((i) => i.pause()) : t();
      K();
    };
    select("#help").onclick = ki;
    select("#book").onclick = Wi;
    select("#honors").onclick = Ni;
    select("#fast").onclick = Xi;
    V.onclick = () => {
      C ? (t(), S(), f()) : pi();
    };
    select("#close").onclick = U;
    select("#shade").onclick = (i) => {
      i.target === select("#shade") && U();
    };
    document.addEventListener("keydown", (i) => {
      if (!select("#shade").hidden) {
        if (i.key === "Escape") {
          U();
          return;
        }
        if (i.key === "Tab") {
          let e = G("#dialog button:not(:disabled),#dialog summary").filter((n) => n.offsetWidth),
            a = e[0],
            s = e[e.length - 1];
          i.shiftKey && document.activeElement === a
            ? (i.preventDefault(), s.focus())
            : !i.shiftKey && document.activeElement === s && (i.preventDefault(), a.focus());
        }
      }
    });
    v.onclick = (i) => {
      let e = i.target.closest(".tile");
      e && !e.disabled && ji(+e.dataset.n);
    };
    Z.onclick = (i) => {
      let e = i.target.closest(".choice");
      e && Di(e);
    };
    W.onclick = Yi;
    R.onclick = Ai;
    window.addEventListener("resize", () => requestAnimationFrame(D));
    S();
  }
  let w = null,
    P = 0;
  const xi = () => Math.floor(C && I ? I.id / 30 : u.level / 3);
  function Xi() {
    t();
    let i = xi();
    b(
      "词语安检",
      '<div class="center"><div class="big">' +
        h("shield") +
        "</div><h2>" +
        X[i] +
        ' · 每次查 10 个词</h2><p>看到词语后，判断里面有没有错字。<br>每题答对得 1 分，答错的词会收入档案。</p><p class="intro">本年级共 30 个词，最高纪录 ' +
        u.times[i] +
        ' 分</p></div><button id="go" class="btn blue">' +
        r("play") +
        "开始安检</button>",
    );
    select("#go").onclick = () => di(i);
  }
  function ai() {
    clearInterval(P);
    w = null;
  }
  function di(i) {
    ai();
    t("sail");
    const e = j(p(30, i * 30)).slice(0, 10),
      a = j(p(10).map((s) => s % 2 === 0));
    w = {
      g: i,
      deck: e.map((s, n) => ({
        q: $(s),
        ok: a[n],
      })),
      n: 0,
      wins: 0,
      wrong: [],
      paused: false,
    };
    Si();
  }
  function Si() {
    let i = w;
    if (i.n >= i.deck.length) return Y();
    b(
      "词语安检 · " + X[i.g],
      '<div class="speedTop"><b id="nth"></b><span id="score"></span></div><div class="timeBar"><div></div></div><p class="center">这个词在句子里写对了吗？</p><div class="flash"></div><div id="feedbackFast" role="status"></div><div id="choicesFast" class="actions"><button class="btn coral" id="no">' +
        r("cross") +
        '有错字</button><button class="btn green" id="yes">' +
        r("check") +
        '全对</button><button class="btn blue" id="more">下一题' +
        r("arrow") +
        "</button></div>",
    );
    select("#more").onclick = bi;
    select("#no").onclick = () => Li(false);
    select("#yes").onclick = () => Li(true);
    bi();
  }
  function bi() {
    let i = w;
    if (i.n >= i.deck.length) return Y();
    const e = i.deck[i.n];
    select(".flash").innerHTML =
      (e.ok ? e.q.word : e.q.badWord) + "<p>" + e.q.format(e.ok ? e.q.sentence : e.q.bad) + "</p>";
    select("#score").textContent = "答对 " + i.wins + " 题";
    select("#nth").textContent = "第 " + (i.n + 1) + " / 10 题";
    select(".timeBar div").style.width = i.n * 10 + "%";
    select("#feedbackFast").textContent = "";
    select("#feedbackFast").className = "";
    select("#no").disabled = select("#yes").disabled = false;
    select("#no").hidden = select("#yes").hidden = false;
    select("#more").hidden = true;
  }
  function Li(i) {
    let e = w;
    if (!e || e.paused) return;
    const a = e.deck[e.n],
      s = a.ok === i;
    select("#no").disabled = select("#yes").disabled = true;
    s ? (e.wins++, t("star")) : (e.wrong.push(a.q.id), Oi(a.q.id), t("retry"));
    select("#feedbackFast").textContent = (s ? "判断正确！" : "再记一遍，") + "正确写法是“" + a.q.word + "”";
    select("#feedbackFast").className = s ? "" : "warn";
    select("#score").textContent = "答对 " + e.wins + " 题";
    e.n++;
    select(".timeBar div").style.width = e.n * 10 + "%";
    s
      ? (P = setTimeout(bi, 1100))
      : ((select("#no").hidden = select("#yes").hidden = true), (select("#more").hidden = false), select("#more").focus());
  }
  function ui() {
    const e = w;
    e &&
      ((e.paused = true),
      clearInterval(P),
      b(
        "要结束安检吗？",
        '<div class="center"><p>已答 ' +
          e.n +
          " 题，答对 " +
          e.wins +
          ' 题。</p></div><div class="actions"><button class="btn soft" id="end">结束并结算</button><button class="btn blue" id="resume">' +
          r("play") +
          "继续安检</button></div>",
      ),
      (select("#end").onclick = Y),
      (select("#resume").onclick = () => {
        e.paused = false;
        Si();
      }));
  }
  function zi() {
    w.paused ? Y() : w.n ? ui() : B();
  }
  function Y() {
    if (!w) return;
    let { wins: i, n: e, g: a, wrong: s } = w;
    ai();
    t("crown");
    const n = i > u.times[a];
    u.times[a] = Math.max(u.times[a], i);
    K();
    b(
      "词语安检小结",
      '<div class="center"><div class="big">' +
        h("medal") +
        "</div><h2>" +
        (n ? "新纪录！" : "本轮得分 ") +
        i +
        " 分</h2><p>答对 " +
        i +
        " 题，答错 " +
        (e - i) +
        " 题。<br>本年级最高纪录 " +
        u.times[a] +
        " 分</p></div>" +
        (s.length ? '<button class="btn soft" id="againMiss">回练这 ' + s.length + " 道错题</button>" : "") +
        '<button id="againFast" class="btn blue">' +
        r("turn") +
        "再来一次</button>",
    );
    select("#againFast").onclick = () => di(a);
    s.length &&
      (select("#againMiss").onclick = () => {
        B();
        S(s);
        f();
      });
  }
  Zi();
})();
