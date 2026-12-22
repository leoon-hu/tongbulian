(() => {
  const l = [
      {
        w: "一心一意",
        p: ["yī", "xīn", "yī", "yì"],
        d: "把心思都用在一件事情上。",
        e: "小云~地练字，连铃声都没听见。",
        a: "5697158244f2",
      },
      {
        w: "意气风发",
        p: ["yì", "qì", "fēng", "fā"],
        d: "精神振奋，充满信心和干劲。",
        e: "运动员们~地走进了赛场。",
        a: "66c0ecf04b2c",
      },
      {
        w: "发扬光大",
        p: ["fā", "yáng", "guāng", "dà"],
        d: "让好的传统继续发展，更加兴盛。",
        e: "我们要把皮影戏这门艺术~。",
        a: "b2394928472f",
      },
      {
        w: "大显身手",
        p: ["dà", "xiǎn", "shēn", "shǒu"],
        d: "充分展示自己的本领。",
        e: "科技节到了，小发明家们终于可以~了！",
        a: "d1ceaede1a8b",
      },
      {
        w: "手舞足蹈",
        p: ["shǒu", "wǔ", "zú", "dǎo"],
        d: "高兴得双手舞动，双脚跳起来。",
        e: "听说春游要去海边，大家高兴得~。",
        a: "94c8becbad5e",
      },
      {
        w: "人山人海",
        p: ["rén", "shān", "rén", "hǎi"],
        d: "人多得像山和海一样。",
        e: "元宵灯会上~，真热闹！",
        a: "3ce6cc2822a4",
      },
      {
        w: "海阔天空",
        p: ["hǎi", "kuò", "tiān", "kōng"],
        d: "天地广阔，也形容想象或谈论不受拘束。",
        e: "夏夜里，我们坐在树下~地聊着。",
        a: "4a67bff0686d",
      },
      {
        w: "空前绝后",
        p: ["kōng", "qián", "jué", "hòu"],
        d: "以前没有过，以后也难再有。",
        e: "爷爷说，那场百船齐发的盛况真是~。",
        a: "c7e01f18c45f",
      },
      {
        w: "后来居上",
        p: ["hòu", "lái", "jū", "shàng"],
        d: "后起的人超过了先走一步的人。",
        e: "最后一圈，小雨加快脚步，~，夺得第一。",
        a: "39873db39870",
      },
      {
        w: "上下一心",
        p: ["shàng", "xià", "yī", "xīn"],
        d: "一个集体里，上上下下齐心协力。",
        e: "全校师生~，把小花园打理得格外漂亮。",
        a: "c27f0790cba3",
      },
      {
        w: "五湖四海",
        p: ["wǔ", "hú", "sì", "hǎi"],
        d: "指全国各地，也泛指世界各地。",
        e: "来自~的小朋友相聚在夏令营。",
        a: "5ecc0facd592",
      },
      {
        w: "海底捞针",
        p: ["hǎi", "dǐ", "lāo", "zhēn"],
        d: "比喻要找的东西很难找到。",
        e: "想在沙滩上找那颗小珠子，简直是~。",
        a: "c980f858eec4",
      },
      {
        w: "针锋相对",
        p: ["zhēn", "fēng", "xiāng", "duì"],
        d: "比喻双方的意见或行动尖锐对立。",
        e: "辩论会上，两位小辩手的观点~。",
        a: "d19af7c203f1",
      },
      {
        w: "对答如流",
        p: ["duì", "dá", "rú", "liú"],
        d: "回答问题又快又流利。",
        e: "说起恐龙的种类，小乐~。",
        a: "441651269cf7",
      },
      {
        w: "流连忘返",
        p: ["liú", "lián", "wàng", "fǎn"],
        d: "喜欢一个地方，舍不得离开。",
        e: "美丽的蝴蝶谷让我们~。",
        a: "5771cfe344db",
      },
      {
        w: "百花齐放",
        p: ["bǎi", "huā", "qí", "fàng"],
        d: "许多种花一起开放，也比喻不同风格共同发展。",
        e: "公园里~，引来了许多蝴蝶。",
        a: "7e6215137a4a",
      },
      {
        w: "放虎归山",
        p: ["fàng", "hǔ", "guī", "shān"],
        d: "比喻放走坏人，给自己留下祸患。",
        e: "故事里的大王放走了强盗头领，真是~。",
        a: "40fa77177384",
      },
      {
        w: "山清水秀",
        p: ["shān", "qīng", "shuǐ", "xiù"],
        d: "形容山水风景清新秀丽。",
        e: "我的家乡~，还有成片的茶园。",
        a: "c35477b620e1",
      },
      {
        w: "秀外慧中",
        p: ["xiù", "wài", "huì", "zhōng"],
        d: "外表秀丽，内心聪慧。",
        e: "童话里的公主~，解开了三道难题。",
        a: "32629a18be0b",
      },
      {
        w: "中流砥柱",
        p: ["zhōng", "liú", "dǐ", "zhù"],
        d: "比喻在困难中起支撑作用的人或力量。",
        e: "球队最困难的时候，队长成了大家的~。",
        a: "c919fd119b7a",
      },
      {
        w: "千军万马",
        p: ["qiān", "jūn", "wàn", "mǎ"],
        d: "形容队伍雄壮，声势浩大。",
        e: "浪潮奔涌而来，仿佛~在奔跑。",
        a: "43fa1c40cb8a",
      },
      {
        w: "马到成功",
        p: ["mǎ", "dào", "chéng", "gōng"],
        d: "形容一开始做就顺利取得成功。",
        e: "祝你第一次参加比赛就能~！",
        a: "0dc8e143be26",
      },
      {
        w: "功成名就",
        p: ["gōng", "chéng", "míng", "jiù"],
        d: "事业取得成功，也有了名声。",
        e: "画家~后，仍常回村里教孩子们画画。",
        a: "ca3db50bcc5b",
      },
      {
        w: "就事论事",
        p: ["jiù", "shì", "lùn", "shì"],
        d: "只针对眼前这件事发表意见。",
        e: "讨论这次失误时，我们要~。",
        a: "ee67d9615034",
      },
      {
        w: "事半功倍",
        p: ["shì", "bàn", "gōng", "bèi"],
        d: "花较少的力气，得到更大的成效。",
        e: "学会给图书分类，整理起来就能~。",
        a: "ed9a7d84f89a",
      },
      {
        w: "画蛇添足",
        p: ["huà", "shé", "tiān", "zú"],
        d: "比喻多做了没必要的事，反而坏事。",
        e: "画上已经有月亮了，再添一个就是~。",
        a: "0021ae725eba",
      },
      {
        w: "足智多谋",
        p: ["zú", "zhì", "duō", "móu"],
        d: "有智慧，善于想办法。",
        e: "故事里~的少年帮乡亲们渡过了难关。",
        a: "af2b2f94c053",
      },
      {
        w: "谋事在人",
        p: ["móu", "shì", "zài", "rén"],
        d: "事情要靠人去筹划和努力。",
        e: "~，我们先把演出计划安排好吧。",
        a: "1b9ebf6e474e",
      },
      {
        w: "人杰地灵",
        p: ["rén", "jié", "dì", "líng"],
        d: "指杰出人物和他们所在的地方相互辉映。",
        e: "这座古城~，走出过许多诗人。",
        a: "96993cc49cd1",
      },
      {
        w: "灵机一动",
        p: ["líng", "jī", "yī", "dòng"],
        d: "忽然想到一个好主意。",
        e: "我~，用纸杯给小苗做了个花盆。",
        a: "7ce36bbf9fbf",
      },
      {
        w: "亡羊补牢",
        p: ["wáng", "yáng", "bǔ", "láo"],
        d: "出了问题及时补救，免得再受损失。",
        e: "这次丢了球，现在补好球网也算~。",
        a: "52a482d7dc60",
      },
      {
        w: "牢不可破",
        p: ["láo", "bù", "kě", "pò"],
        d: "十分坚固，很难打破。",
        e: "多年的相互帮助，让他们的友谊~。",
        a: "021fe5f1d931",
      },
      {
        w: "破涕为笑",
        p: ["pò", "tì", "wéi", "xiào"],
        d: "停止哭泣，转而笑了起来。",
        e: "看到小狗滑稽的模样，妹妹~。",
        a: "65877c7dd9e9",
      },
      {
        w: "笑逐颜开",
        p: ["xiào", "zhú", "yán", "kāi"],
        d: "高兴得满脸笑容。",
        e: "看着满树的红苹果，爷爷~。",
        a: "3ac5b8d09564",
      },
      {
        w: "开门见山",
        p: ["kāi", "mén", "jiàn", "shān"],
        d: "说话或写文章直接点明主题。",
        e: "小队长一上台就~，说出了今天的任务。",
        a: "760b20fa2823",
      },
      {
        w: "水到渠成",
        p: ["shuǐ", "dào", "qú", "chéng"],
        d: "条件成熟了，事情就自然成功。",
        e: "平时多读多写，写好作文就是~的事。",
        a: "48d3ea905f53",
      },
      {
        w: "成千上万",
        p: ["chéng", "qiān", "shàng", "wàn"],
        d: "形容数量非常多。",
        e: "每年都有~只候鸟到湖边过冬。",
        a: "4f299422a2f4",
      },
      {
        w: "万紫千红",
        p: ["wàn", "zǐ", "qiān", "hóng"],
        d: "形容百花盛开，色彩艳丽。",
        e: "春天的花园~，美丽极了。",
        a: "f67e02439f47",
      },
      {
        w: "红光满面",
        p: ["hóng", "guāng", "mǎn", "miàn"],
        d: "脸色红润，看起来很有精神。",
        e: "外公每天坚持锻炼，看上去~。",
        a: "2a9a7ac72913",
      },
      {
        w: "面面俱到",
        p: ["miàn", "miàn", "jù", "dào"],
        d: "各个方面都照顾到了。",
        e: "从路线到午餐，班长把春游安排得~。",
        a: "c543d99194ac",
      },
      {
        w: "车水马龙",
        p: ["chē", "shuǐ", "mǎ", "lóng"],
        d: "车马来往不断，形容街道十分热闹。",
        e: "傍晚的城市灯火通明，大街上~。",
        a: "33e19f8c8f00",
      },
      {
        w: "龙腾虎跃",
        p: ["lóng", "téng", "hǔ", "yuè"],
        d: "像龙在飞腾、虎在跳跃，形容生气勃勃。",
        e: "运动场上~，到处是欢呼声。",
        a: "ff0dc6db4613",
      },
      {
        w: "跃然纸上",
        p: ["yuè", "rán", "zhǐ", "shàng"],
        d: "写得或画得生动，仿佛从纸上跳出来。",
        e: "只见他画了几笔，一只小猫便~。",
        a: "702ca7b9f89d",
      },
      {
        w: "上天入地",
        p: ["shàng", "tiān", "rù", "dì"],
        d: "能上天，也能入地，形容本领极大。",
        e: "神话里的小神仙能~，无所不能。",
        a: "8f02e0dc47a2",
      },
      {
        w: "地动山摇",
        p: ["dì", "dòng", "shān", "yáo"],
        d: "大地和山岳都在摇动，形容震动很大。",
        e: "瀑布的响声震耳欲聋，仿佛~。",
        a: "06fc7f369ba8",
      },
      {
        w: "一鸣惊人",
        p: ["yī", "míng", "jīng", "rén"],
        d: "平时不显眼，一下子做出惊人的成绩。",
        e: "文静的她在歌唱比赛中~。",
        a: "94dfb06cea88",
      },
      {
        w: "人尽其才",
        p: ["rén", "jìn", "qí", "cái"],
        d: "每个人的才能都得到充分发挥。",
        e: "有人写稿，有人画画，办班报让大家~。",
        a: "982dc495287a",
      },
      {
        w: "才华横溢",
        p: ["cái", "huá", "héng", "yì"],
        d: "非常有才华，并且充分表现出来。",
        e: "这位~的小诗人又写了一首好诗。",
        a: "4fb9393e2f8d",
      },
      {
        w: "溢于言表",
        p: ["yì", "yú", "yán", "biǎo"],
        d: "感情十分强烈，从言语神情中自然流露。",
        e: "聊到家乡的新变化，他的自豪之情~。",
        a: "47c7763c8922",
      },
      {
        w: "表里如一",
        p: ["biǎo", "lǐ", "rú", "yī"],
        d: "心里想的和外在表现完全一致。",
        e: "他~，说要帮助大家就真的去做。",
        a: "b7bb86c0e839",
      },
      {
        w: "八仙过海",
        p: ["bā", "xiān", "guò", "hǎi"],
        d: "比喻各人拿出自己的本领。",
        e: "才艺展示会上，同学们~，各显神通。",
        a: "0054c1e7c3b2",
      },
      {
        w: "海纳百川",
        p: ["hǎi", "nà", "bǎi", "chuān"],
        d: "大海容纳众多河流，比喻胸怀宽广。",
        e: "我们要有~的胸怀，听得进不同意见。",
        a: "6f842c36d0a4",
      },
      {
        w: "川流不息",
        p: ["chuān", "liú", "bù", "xī"],
        d: "像河水一样连续不断，多形容人或车。",
        e: "放学时，校门外大路上的车辆~。",
        a: "5781e3844f54",
      },
      {
        w: "息息相关",
        p: ["xī", "xī", "xiāng", "guān"],
        d: "联系非常紧密，彼此密切相关。",
        e: "森林和我们的生活~。",
        a: "9f5296b41b1d",
      },
      {
        w: "关怀备至",
        p: ["guān", "huái", "bèi", "zhì"],
        d: "关心照顾得非常周到。",
        e: "我生病时，老师对我~。",
        a: "453e5c54163b",
      },
      {
        w: "草长莺飞",
        p: ["cǎo", "zhǎng", "yīng", "fēi"],
        d: "青草生长，黄莺飞舞，描写明媚的春景。",
        e: "三月的河岸~，正适合踏青。",
        a: "87bced8eb654",
      },
      {
        w: "飞沙走石",
        p: ["fēi", "shā", "zǒu", "shí"],
        d: "沙土飞扬，石块滚动，形容风很大。",
        e: "一阵狂风吹过，荒野上~。",
        a: "5edbdd017702",
      },
      {
        w: "石破天惊",
        p: ["shí", "pò", "tiān", "jīng"],
        d: "比喻事情或言论不同寻常，令人震惊。",
        e: "这个~的发现改变了人们对海洋的认识。",
        a: "f365b35dde1a",
      },
      {
        w: "惊天动地",
        p: ["jīng", "tiān", "dòng", "dì"],
        d: "形容声势很大，或影响非常深远。",
        e: "一声~的巨响过后，火箭飞上蓝天。",
        a: "576ca47a41a4",
      },
      {
        w: "地大物博",
        p: ["dì", "dà", "wù", "bó"],
        d: "土地辽阔，物产丰富。",
        e: "我们的祖国~，各地都有自己的特产。",
        a: "aaa2e2d23046",
      },
      {
        w: "百发百中",
        p: ["bǎi", "fā", "bǎi", "zhòng"],
        d: "每次都能命中目标，也比喻每次都猜得准。",
        e: "这轮投篮比赛，小虎手感极好，~。",
        a: "0ed6e38f91dc",
      },
      {
        w: "中原逐鹿",
        p: ["zhōng", "yuán", "zhú", "lù"],
        d: "比喻各方争夺天下或竞争领先地位。",
        e: "读这段历史，仿佛看见群雄在~。",
        a: "7879f87419d6",
      },
      {
        w: "鹿死谁手",
        p: ["lù", "sǐ", "shéi", "shǒu"],
        d: "比喻在竞争中，最终谁会获胜。",
        e: "决赛双方实力相当，~还很难说。",
        a: "6cb0eb13a338",
      },
      {
        w: "手到擒来",
        p: ["shǒu", "dào", "qín", "lái"],
        d: "比喻很有把握，轻松就能办到。",
        e: "这种拼图对姐姐来说简直是~。",
        a: "d7db5f09a66f",
      },
      {
        w: "来日方长",
        p: ["lái", "rì", "fāng", "cháng"],
        d: "往后的日子还长，将来还有机会。",
        e: "~，我们以后还可以一起爬山。",
        a: "52cc63d8d763",
      },
      {
        w: "同心协力",
        p: ["tóng", "xīn", "xié", "lì"],
        d: "大家心往一处想，劲往一处使。",
        e: "同学们~，搭好了纸板城堡。",
        a: "410061d0129c",
      },
      {
        w: "力不从心",
        p: ["lì", "bù", "cóng", "xīn"],
        d: "心里想做，力量却不够。",
        e: "小熊想独自搬走大木头，却感到~。",
        a: "06c1cbc88b67",
      },
      {
        w: "心平气和",
        p: ["xīn", "píng", "qì", "hé"],
        d: "心情平静，态度温和。",
        e: "遇到不同意见，我们可以~地商量。",
        a: "5ad780855a02",
      },
      {
        w: "和颜悦色",
        p: ["hé", "yán", "yuè", "sè"],
        d: "脸色和气，神情亲切。",
        e: "老师~地向我解释了这道题。",
        a: "1f0f5060cd6e",
      },
      {
        w: "色彩斑斓",
        p: ["sè", "cǎi", "bān", "lán"],
        d: "颜色丰富，绚丽多彩。",
        e: "阳光下，蝴蝶的翅膀~。",
        a: "1c5049ff55dd",
      },
      {
        w: "春暖花开",
        p: ["chūn", "nuǎn", "huā", "kāi"],
        d: "春天气候暖和，花儿纷纷开放。",
        e: "每到~的时候，奶奶就带我去郊游。",
        a: "5cc9131db46d",
      },
      {
        w: "开天辟地",
        p: ["kāi", "tiān", "pì", "dì"],
        d: "神话中天地的开创，也比喻前所未有的创举。",
        e: "我最爱听盘古~的故事。",
        a: "8c7bbf85e7c9",
      },
      {
        w: "地久天长",
        p: ["dì", "jiǔ", "tiān", "cháng"],
        d: "像天地一样长久，形容时间久远。",
        e: "愿我们之间的友谊~。",
        a: "077474a3db24",
      },
      {
        w: "长年累月",
        p: ["cháng", "nián", "lěi", "yuè"],
        d: "一年又一年，一月又一月，形容时间很长。",
        e: "经过~的冲刷，石头表面变得光滑了。",
        a: "699178087801",
      },
      {
        w: "月明星稀",
        p: ["yuè", "míng", "xīng", "xī"],
        d: "月亮明亮，能看见的星星很少。",
        e: "今晚~，山路披上了一层银光。",
        a: "a8278590d889",
      },
      {
        w: "水落石出",
        p: ["shuǐ", "luò", "shí", "chū"],
        d: "水位下降，石头露出，比喻真相显露。",
        e: "找到了最后一条线索，事情终于~。",
        a: "dd8cd8ff0d7b",
      },
      {
        w: "出其不意",
        p: ["chū", "qí", "bù", "yì"],
        d: "趁对方没有料到时采取行动。",
        e: "比赛快结束时，她~地把球传给了队友。",
        a: "0b1cfe55df25",
      },
      {
        w: "意味深长",
        p: ["yì", "wèi", "shēn", "cháng"],
        d: "含有深刻的意思，值得细细体会。",
        e: "老师这番话~，我回家后又想了很久。",
        a: "0da86abe9b39",
      },
      {
        w: "长驱直入",
        p: ["cháng", "qū", "zhí", "rù"],
        d: "一路迅速前进，没有遇到什么阻挡。",
        e: "小前锋带球~，直奔球门。",
        a: "691c0412ebf0",
      },
      {
        w: "入木三分",
        p: ["rù", "mù", "sān", "fēn"],
        d: "形容笔力强劲，也比喻分析或描写很深刻。",
        e: "这篇小说把小主人公的心思写得~。",
        a: "1ca17888cd48",
      },
      {
        w: "万众一心",
        p: ["wàn", "zhòng", "yī", "xīn"],
        d: "千万人团结一致，有着共同的目标。",
        e: "乡亲们~，一起建设美丽家园。",
        a: "b61d7c37b6a0",
      },
      {
        w: "心直口快",
        p: ["xīn", "zhí", "kǒu", "kuài"],
        d: "性子直爽，心里怎么想就怎么说。",
        e: "姐姐~，一下就指出了计划里的问题。",
        a: "44827859eec0",
      },
      {
        w: "快马加鞭",
        p: ["kuài", "mǎ", "jiā", "biān"],
        d: "快跑的马再加一鞭，比喻加快速度。",
        e: "为了赶上展览，我们得~，完成最后的作品。",
        a: "74ae8ef2a53c",
      },
      {
        w: "鞭长莫及",
        p: ["biān", "cháng", "mò", "jí"],
        d: "比喻离得太远，力量达不到。",
        e: "表哥远在外地，想来搬桌子也~。",
        a: "edbdf7932cb2",
      },
      {
        w: "及时行乐",
        p: ["jí", "shí", "xíng", "lè"],
        d: "抓住眼前的时机享受快乐。",
        e: "故事里的小猪只顾~，忘了为冬天储存食物。",
        a: "5dcec9d7a6b1",
      },
      {
        w: "一帆风顺",
        p: ["yī", "fān", "fēng", "shùn"],
        d: "船顺风行驶，比喻事情进行得很顺利。",
        e: "出发时，大家祝科考队~。",
        a: "13e9e6512781",
      },
      {
        w: "顺水推舟",
        p: ["shùn", "shuǐ", "tuī", "zhōu"],
        d: "比喻顺着已有的趋势办事。",
        e: "大家都爱读书，老师就~，办起了读书会。",
        a: "6e4f3825c28d",
      },
      {
        w: "舟车劳顿",
        p: ["zhōu", "chē", "láo", "dùn"],
        d: "乘船坐车，因长途奔波而感到疲劳。",
        e: "一路~，我们到家后很快就睡着了。",
        a: "26bceeaaf343",
      },
      {
        w: "顿开茅塞",
        p: ["dùn", "kāi", "máo", "sè"],
        d: "一下子解开了心里的疑惑，明白了道理。",
        e: "听完同桌的解释，我~，算出了答案。",
        a: "eb29e29f679a",
      },
      {
        w: "塞翁失马",
        p: ["sài", "wēng", "shī", "mǎ"],
        d: "比喻一时吃亏，将来也许反倒能得到好处。",
        e: "这次落选让我找到了更喜欢的项目，真是~，焉知非福。",
        a: "1aa131cbc3c9",
      },
      {
        w: "胸有成竹",
        p: ["xiōng", "yǒu", "chéng", "zhú"],
        d: "动手前已有完整的想法和把握。",
        e: "比赛还没开始，队长已是~。",
        a: "7f0ef9e99e9f",
      },
      {
        w: "竹报平安",
        p: ["zhú", "bào", "píng", "ān"],
        d: "指从远方传来家人平安的消息。",
        e: "收到远方哥哥的家书，爷爷笑着说：“~，真好！”",
        a: "9791767b1397",
      },
      {
        w: "安居乐业",
        p: ["ān", "jū", "lè", "yè"],
        d: "生活安定，愉快地从事自己的工作。",
        e: "这里环境优美，村民们~。",
        a: "211eb709b677",
      },
      {
        w: "业精于勤",
        p: ["yè", "jīng", "yú", "qín"],
        d: "学业或技艺因勤奋练习而精进。",
        e: "爷爷常说，~，练琴要坚持。",
        a: "c3afa3b6de7c",
      },
      {
        w: "勤能补拙",
        p: ["qín", "néng", "bǔ", "zhuō"],
        d: "勤奋可以弥补不足。",
        e: "他相信~，每天都多练一会儿。",
        a: "3c6ac3f9afc7",
      },
      {
        w: "自言自语",
        p: ["zì", "yán", "zì", "yǔ"],
        d: "自己对自己说话。",
        e: "他一边翻书包，一边~：“橡皮呢？”",
        a: "72f9e1b74006",
      },
      {
        w: "语重心长",
        p: ["yǔ", "zhòng", "xīn", "cháng"],
        d: "话说得恳切而有分量，饱含深情。",
        e: "爸爸~地说：“犯了错就要勇于承认。”",
        a: "f7fd70ce79c2",
      },
      {
        w: "长话短说",
        p: ["cháng", "huà", "duǎn", "shuō"],
        d: "把内容很多的话简短地说出来。",
        e: "时间有限，我就~，介绍一下比赛规则。",
        a: "f685857a7d91",
      },
      {
        w: "说一不二",
        p: ["shuō", "yī", "bù", "èr"],
        d: "说了怎样就怎样，也形容说话算数。",
        e: "她一向~，答应的事一定会做到。",
        a: "e7d32dfacb18",
      },
      {
        w: "二龙戏珠",
        p: ["èr", "lóng", "xì", "zhū"],
        d: "两条龙相对嬉戏、争玩一颗宝珠的传统图案。",
        e: "古桥的石栏上刻着~的图案。",
        a: "52419153eab6",
      },
      {
        w: "风吹草动",
        p: ["fēng", "chuī", "cǎo", "dòng"],
        d: "风一吹，草就动，比喻细小的动静。",
        e: "草丛里稍有~，小兔就竖起耳朵。",
        a: "9110d74b2dbf",
      },
      {
        w: "动人心弦",
        p: ["dòng", "rén", "xīn", "xián"],
        d: "像拨动心里的琴弦，让人深受感动。",
        e: "这段~的旋律让人久久难忘。",
        a: "1eb1b0af1f43",
      },
      {
        w: "弦外之音",
        p: ["xián", "wài", "zhī", "yīn"],
        d: "比喻话里没有直接说出的另一层意思。",
        e: "我听出了妈妈的~，她希望我早点回家。",
        a: "27e59712a1e7",
      },
      {
        w: "音容笑貌",
        p: ["yīn", "róng", "xiào", "mào"],
        d: "一个人说话的声音和微笑时的模样。",
        e: "毕业多年，我仍记得老师的~。",
        a: "5824c6a08bc5",
      },
      {
        w: "貌合神离",
        p: ["mào", "hé", "shén", "lí"],
        d: "表面上关系亲密，心里却各有打算。",
        e: "故事里那两个伙伴~，很快就分开了。",
        a: "cce3fa335d88",
      },
      {
        w: "与众不同",
        p: ["yǔ", "zhòng", "bù", "tóng"],
        d: "和大多数人不一样。",
        e: "她用树叶做了一张~的贺卡。",
        a: "f5b325c9505c",
      },
      {
        w: "同甘共苦",
        p: ["tóng", "gān", "gòng", "kǔ"],
        d: "一起享受幸福，也一起承担困难。",
        e: "老队员们~，结下了深厚的友谊。",
        a: "b1f2cdaad2a7",
      },
      {
        w: "苦尽甘来",
        p: ["kǔ", "jìn", "gān", "lái"],
        d: "艰苦的日子结束，好日子到来了。",
        e: "经过多年的辛劳，这一家人终于~。",
        a: "b2435ab93d22",
      },
      {
        w: "来之不易",
        p: ["lái", "zhī", "bù", "yì"],
        d: "得到它很不容易。",
        e: "每一粒粮食都~，我们要珍惜。",
        a: "2c0b521e5399",
      },
      {
        w: "易如反掌",
        p: ["yì", "rú", "fǎn", "zhǎng"],
        d: "像翻一下手掌那样容易。",
        e: "对这位巧手奶奶来说，剪一只蝴蝶~。",
        a: "4ec6acd0424a",
      },
      {
        w: "天下为公",
        p: ["tiān", "xià", "wéi", "gōng"],
        d: "天下是大家共同拥有的。",
        e: "古人用“~”表达对理想社会的向往。",
        a: "dee1bc88d8cf",
      },
      {
        w: "公而忘私",
        p: ["gōng", "ér", "wàng", "sī"],
        d: "为了公共利益，忘了个人得失。",
        e: "老校长~的精神让我们敬佩。",
        a: "c8f6e9504c6f",
      },
      {
        w: "私心杂念",
        p: ["sī", "xīn", "zá", "niàn"],
        d: "为了自己利益而产生的种种想法。",
        e: "评选作品时，我们应当放下~。",
        a: "e07f25c56c7b",
      },
      {
        w: "念念不忘",
        p: ["niàn", "niàn", "bù", "wàng"],
        d: "一直记在心里，总忘不掉。",
        e: "那次有趣的山林探险，让我至今~。",
        a: "fc129f109ae8",
      },
      {
        w: "忘乎所以",
        p: ["wàng", "hū", "suǒ", "yǐ"],
        d: "因过分得意或兴奋而失去平常的分寸。",
        e: "取得一点进步也不能~。",
        a: "67fef2de4887",
      },
      {
        w: "栩栩如生",
        p: ["xǔ", "xǔ", "rú", "shēng"],
        d: "形象生动，像真的活着一样。",
        e: "爷爷捏的泥猴子~。",
        a: "4a56345dfc83",
      },
      {
        w: "生龙活虎",
        p: ["shēng", "lóng", "huó", "hǔ"],
        d: "像活泼的龙和老虎一样，充满活力。",
        e: "操场上的小伙伴个个~。",
        a: "8511a09f6ec1",
      },
      {
        w: "虎头蛇尾",
        p: ["hǔ", "tóu", "shé", "wěi"],
        d: "开头声势很大，结尾却草草了事。",
        e: "做事情要有始有终，不能~。",
        a: "68133063f6cb",
      },
      {
        w: "尾大不掉",
        p: ["wěi", "dà", "bù", "diào"],
        d: "尾巴太大，摇不动，比喻下属势力太大，难以指挥。",
        e: "故事里，分支越来越庞大，商行渐渐~。",
        a: "53021a1e09dc",
      },
      {
        w: "掉以轻心",
        p: ["diào", "yǐ", "qīng", "xīn"],
        d: "对事情不够重视，放松了警惕。",
        e: "题目看起来简单，也不能~。",
        a: "68b3068d56bd",
      },
    ],
    u = (e) => document.querySelector(e),
    B = (e) => Array.from(document.querySelectorAll(e)),
    ie = (e) => "./audio/" + e + ".mp3",
    pe = u("#switch"),
    fe = u("#game"),
    he = u("#topbar"),
    M = u("#modal"),
    U = u("#overlay"),
    f = u("#voice"),
    y = u("#effect"),
    ve = {
      map: "m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6-12v15",
      book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 9a3 3 0 1 1 5 2.3q-2 1-2 2.7M12 17h.01",
      sound: "M3 9h4l5-5v16l-5-5H3ZM16 8q3 4 0 8M19 5q6 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3ZM17 10l5 5m0-5L17 15",
      puzzle: "M4 4h5a3 3 0 1 1 6 0h5v5a3 3 0 1 0 0 6v5h-6a2 2 0 1 0-4 0H4v-5a3 3 0 1 1 0-6Z",
      link: "M8 11l-3 3a4.2 4.2 0 1 0 6 6l4-4a4 4 0 0 0 0-6M16 13l3-3a4.2 4.2 0 0 0-6-6L9 8a4 4 0 0 0 0 6",
      star: "m12 2 3.1 6.3 7 .95-5.1 5 1.2 7L12 18l-6.2 3.25 1.2-7-5.1-5 7-.95Z",
      trophy: "M7 3h10v6q0 6-5 7-5-1-5-7ZM7 5H2q0 6 6 7m9-7h5q0 6-6 7M12 16v5m-4 0h8",
      next: "m9 6 6 6-6 6",
      prev: "m15 6-6 6 6 6",
      arrow: "M3 12h17m-6-6 6 6-6 6",
      down: "m6 6 6 5 6-5M6 13l6 5 6-5",
      close: "M6 6l12 12m0-12L6 18",
      check: "m4 12 5.5 5.5L20 6",
      pause: "M9 5v14m6-14v14",
      heart: "M12 21C-4 11 3 0 10 5l2 2 2-2c7-5 14 6-2 16Z",
      undo: "m8 4-5 5 5 5M4 9h9q8 0 8 6 0 5-7 5H8",
      again: "M4 10a8 8 0 1 1 1 7M4 5v5h5",
      bulb: "M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM10 21h4M12 17v-6m-2-1 2 2 2-2",
      flag: "M5 21V4q4-2 7 0t8 0v10q-4 2-8 0t-7 0",
      scroll:
        "M6 5h14q2 0 2 3v1h-5V8q0-3 3-3M17 9v9q0 3-3 3H4q-2 0-2-3v-2h10v2q0 3 3 3M5 16V8q0-3 2-3M9 10h4",
      search: "M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5",
      pen: "m5 15 12-12 4 4-12 12-6 2ZM14 6l4 4",
    },
    c = (e, s = 21, t = false) =>
      `<svg width="${s}" height="${s}" aria-hidden="true" viewBox="0 0 24 24" fill="${t ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${e === "pause" ? 4 : 2}" stroke-linecap="round" stroke-linejoin="round"><path d="${ve[e]}"/></svg>`,
    T = () =>
      '<svg width="28" height="28" aria-hidden="true" class="gold" viewBox="0 0 30 30"><path d="M14 3Q15 1 16 3L20 10 27 11Q29 12 27 14L22 19 23 26Q23 28 21 27L15 24 9 27Q7 28 7 26L8 19 3 14Q1 12 3 11L10 10Z" fill="#ffbf25" stroke="#da8312" stroke-width="1.6"/><path d="M15 5v11L4 13 11 12Z" fill="#ffed7b"/><path d="M15 16L26 13 20 18 21 25 15 22 9 25Z" fill="#ffa914"/></svg>',
    a = (e, s, t = "", n = "", o = "") =>
      `<button type="button" data-go="${e}" class="${t}" ${n ? 'aria-label="' + n + '"' : ""} ${o}>${s}</button>`,
    Q = (e) => 'aria-pressed="' + e + '"',
    me = (e) => String(e).padStart(2, "0"),
    E = (e) => "第 " + (e + 1) + " 关",
    D = ["拼字接龙", "排序接龙"];
  function j(e) {
    e = e.slice();
    for (let s = e.length - 1; s > 0; s--) {
      let t = Math.floor(Math.random() * (s + 1));
      [e[s], e[t]] = [e[t], e[s]];
    }
    return e;
  }
  const ae = "tbl.idiom.relay.3",
    oe = () => ({
      mode: 0,
      levels: [0, 0],
      runs: [{}, {}],
      best: [{}, {}],
      liked: [],
      mistakes: [],
      sound: true,
    });
  let i = oe();
  try {
    const e = JSON.parse(localStorage.getItem(ae));
    e &&
      [0, 1].includes(e.mode) &&
      e.levels.length === 2 &&
      e.best.length === 2 &&
      e.runs.length === 2 &&
      Array.isArray(e.mistakes) &&
      Array.isArray(e.liked) &&
      (i = e);
  } catch {}
  let d = null,
    X = "",
    P = 0,
    H = "",
    V = -1,
    $ = null,
    G = null;
  const b = () => {
      try {
        localStorage.setItem(ae, JSON.stringify(i));
      } catch {}
    },
    h = () => (d ? 0 : i.mode),
    p = () => i.levels[i.mode],
    K = () => ({
      step: 0,
      score: 0,
      selected: [],
      choices: [],
      hint: 0,
      miss: false,
      right: false,
      finished: false,
      tip: false,
    }),
    m = () => (d ? d.run : (i.runs[i.mode][p()] ??= K())),
    F = () => (d ? d.id : p() * 5 + m().step + 1),
    I = (e, s, t) => {
      i[e] = i[e].filter((n) => n !== s);
      t && i[e].push(s);
      b();
    },
    W = (e, s = "round speaker") => a("voice-" + e, c("sound"), s, "听" + l[e].w),
    q = (e) =>
      a(
        "fav-" + e,
        c("heart", 19, i.liked.includes(e)),
        "love",
        i.liked.includes(e) ? "取消收藏" : "收藏" + l[e].w,
        Q(i.liked.includes(e)),
      );
  function g(e) {
    !i.sound || !f.paused || (y.pause(), (y.src = ie(e)), (y.volume = 0.44), y.play().catch(() => {}));
  }
  function L() {
    B('[data-go^="voice-"]').forEach((e) => {
      const s = Number(e.dataset.go.split("-")[1]),
        t = V === s && !f.paused;
      e.classList.toggle("speaking", t);
      e.innerHTML = c(t ? "pause" : "sound");
      e.setAttribute("aria-label", (t ? "暂停" : "听") + l[s].w);
    });
  }
  function w() {
    f.pause();
    f.onerror = null;
    V = -1;
    y.pause();
    L();
  }
  function be(e) {
    if (V === e && !f.paused) {
      f.pause();
      L();
      return;
    }
    y.pause();
    V !== e && (f.pause(), (V = e), (f.src = ie(l[e].a)));
    const s = () => {
      V === e && (w(), k("录音没有打开，请再点一次"));
    };
    f.onerror = s;
    f.play()
      .then(L)
      .catch((t) => {
        t.name !== "AbortError" && s();
      });
    L();
  }
  f.onended = () => {
    V = -1;
    L();
  };
  f.onpause = L;
  function k(e) {
    const s = u("#toast");
    s.textContent = e;
    s.classList.add("up");
    clearTimeout($);
    $ = setTimeout(() => s.classList.remove("up"), 1800);
  }
  function z() {
    u("#tools").innerHTML =
      a("levels", c("map") + "关卡", "navbtn") + a("book", c("book") + "成语本", "navbtn");
    u("#prefs").innerHTML =
      a(
        "bell",
        c(i.sound ? "sound" : "mute"),
        "navbtn round",
        i.sound ? "关闭音效" : "开启音效",
        Q(i.sound),
      ) + a("help", c("help", 23), "navbtn round", "玩法说明");
  }
  function ge(e, s) {
    if (!e.choices.length) {
      if (h() === 1) {
        const t = [s, s + 1, s + 2, s + 3],
          n = j(t);
        e.choices = t.every((o, r) => o === n[r]) ? [s + 1, s + 3, s, s + 2] : n;
      } else {
        const t = l[s].w,
          n = [...t.slice(1)];
        if (s === 1) e.choices = [..."风花大发气天"];
        else {
          const o = [
              ...new Set((l[s - 1].w + "天风雨如来去成空地月大水明日千树开心万长门人手生一片知花").split("")),
            ].filter((Z) => !t.includes(Z)),
            r = j([...n, ...j(o).slice(0, 3)]);
          r.slice(0, 3).join("") === t.slice(1) && r.reverse();
          e.choices = r;
        }
      }
      b();
    }
  }
  function ke() {
    const e = h(),
      s = m(),
      t = s.finished ? 4 : s.step + Number(s.right),
      n = p();
    pe.innerHTML = d
      ? a("return", c("prev", 17) + "返回闯关", "back")
      : D.map((o, r) => a("mode-" + r, c(r ? "link" : "puzzle", 19) + o, "tab", "", Q(e === r))).join("");
    he.innerHTML = d
      ? `<strong>${c("again")}错题重练</strong>${a("book", "查看错题本" + c("next", 17), "textbtn")}`
      : `${a("levels", c("flag", 18, true) + E(n) + c("down", 14), "badge", E(n) + "，选择关卡")}
 ${a("chain", `<span class="steps">${[0, 1, 2, 3].map((o) => '<i class="' + (t > o ? "passed" : "") + '"></i>').join("")}</span><b>${t}<small> / 4</small></b>`, "progress", "已接 " + t + " 个，点击查看接龙")}
 <span class="score">${T()}<b>${s.score}</b>分</span>`;
  }
  function C(e) {
    const s = l[e];
    return `<span class="word">${[...s.w].map((t, n) => `<span><small>${s.p[n]}</small><b>${t}</b></span>`).join("")}</span>`;
  }
  const _ =
    '<svg aria-hidden="true" width="60" height="25" viewBox="0 0 60 25" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 18h26a5 5 0 1 0-5-6M10 22h35a9 9 0 1 0-9-10q0 6 5 6a5 5 0 1 0 0-9M10 14h7"/></svg>';
  function Me(e) {
    return `<div class="given">${a("detail-" + e, C(e), "lead", "查看" + l[e].w + "的释义")}${W(e)}</div>`;
  }
  function Le(e) {
    const s = l[e - 1],
      t = l[e],
      n = s.p[3] !== t.p[0];
    return `<div class="bridge">${_}<span>${n ? "换读 " + t.p[0] + " · 接" : "接"}<b>${t.w[0]}</b>字</span>${_}</div>`;
  }
  function we(e, s) {
    const t = l[s].w;
    return `<div class="slots"><span class="cell fixed">${t[0]}</span>${[0, 1, 2]
      .map((n) => {
        const o = e.choices[e.selected[n]];
        return a(
          "remove-" + n,
          o || "",
          "cell " +
            (o
              ? e.bad && o !== t[n + 1]
                ? "bad"
                : "filled"
              : n === e.selected.length
                ? "empty cursor"
                : "empty"),
          o ? "移除第" + (n + 2) + "字" + o : "空位" + (n + 2),
          o ? "" : "disabled",
        );
      })
      .join("")}</div>`;
  }
  function ye(e, s) {
    return `<div class="clue ${e.bad ? "incorrect" : ""}" role="status">${c(e.bad ? "again" : "scroll", 20)}<span>${e.bad ? "标红的字需要换一换，再试试吧！" : l[s].d}</span></div>`;
  }
  function Ve(e, s) {
    const t = e.choices
      .map((n, o) => a("pick-" + o, n, "tile", n, e.selected.includes(o) ? "disabled" : ""))
      .join("");
    return `${we(e, s)}${ye(e, s)}<div class="tray"><div class="label"><i></i>选择下方的字，补全成语<i></i></div><div class="keys">${t}</div></div>
 <div class="actions">${a("hint", c("bulb") + "提示", "hint btn")}${a("undo", c("undo") + "撤回", "undo btn", "", e.selected.length ? "" : "disabled")}${a("check", c("check") + "确认", "go btn", "确认答案")}</div>`;
  }
  function xe(e, s) {
    return `<div class="sortprompt ${e.bad ? "incorrect" : ""}" role="status">${e.bad ? "这个成语的首字不对，再试一次！" : e.tip ? l[s].d : "选出能接在后面的成语"}</div>
 <div class="sortgrid">${e.choices.map((t, n) => a("sort-" + n, l[t].w, "phrase " + (t < s ? "used" : ""), "", t < s ? "disabled" : "")).join("")}</div>
 <div class="actions">${a("hint", c("bulb") + "看释义", "hint btn")}${a("chain", c("link") + "我的接龙", "go btn")}</div>`;
  }
  function Pe(e, s) {
    const t = l[s];
    return `<div class="correct"><div class="good">${c("check")}接对啦！${d ? "" : " +" + e.reward + " 分"}</div>
 <div class="doneWord">${C(s)}${W(s)}</div>
 <div class="detailText"><p><b>释义</b>${t.d}</p><p><b>例句</b>${t.e.replace("~", "<strong>" + t.w + "</strong>")}</p></div>
 <div class="actions">${q(s)}${a("next", (d ? (i.mistakes.length ? "下一道错题" : "返回闯关") : e.step === 3 ? "查看成绩" : "继续接龙") + c("arrow"), "go btn")}</div></div>`;
  }
  function ce(e) {
    return `<div class="chainList">${e.map((s, t) => `<div class="chainRow">${a("detail-" + s, `<span class="dot">${t + 1}</span><b>${[...l[s].w].map((n, o) => ((!o && t) || (o === 3 && t < e.length - 1) ? "<em>" + n + "</em>" : n)).join("")}</b>`, "chainWord")}${W(s)}${q(s)}</div>`).join("")}</div>`;
  }
  function Ee() {
    const e = m(),
      s = p() === 23;
    return `<div class="finish"><div class="medals">${[1, 2, 3].map((t) => (t <= Y(e.score) ? T() : c("star", 37))).join("")}</div><h2>${e.score === 40 ? "满分过关！" : "接龙成功！"}</h2>
 <p>${E(p())} · ${D[h()]} · 本关得分 ${e.score} / 40</p>
 ${ce([0, 1, 2, 3, 4].map((t) => p() * 5 + t))}
 <div class="actions">${a("again", c("again") + "再玩一次", "undo btn")}${a(s ? "levels" : "advance", (s ? "全部关卡" : "下一关") + c("arrow"), "go btn")}</div></div>`;
  }
  function v() {
    const e = m(),
      s = F();
    ke();
    e.finished || ge(e, s);
    fe.innerHTML = e.finished ? Ee() : Me(s - 1) + Le(s) + (e.right ? Pe(e, s) : h() ? xe(e, s) : Ve(e, s));
    L();
  }
  function ee() {
    const e = m(),
      s = F();
    e.reward = Math.max(4, 10 - e.hint * 2 - Number(e.miss));
    e.right = true;
    e.score += e.reward;
    d || !e.miss ? I("mistakes", s, false) : b();
    w();
    v();
    g("seal");
    u("#announce").textContent = "接对了！" + l[s].w + "，" + l[s].d;
    !d && e.step === 3 && le();
  }
  function se() {
    const e = m();
    e.miss = true;
    e.bad = true;
    I("mistakes", F(), true);
    v();
    g("learn");
  }
  function O(e, s) {
    const t = m(),
      n = F(),
      o = l[n].w;
    if (!(t.right || t.finished)) {
      if (e === "sort") {
        t.choices[s] === n ? ee() : se();
        return;
      }
      if (e === "hint" && h()) {
        t.tip || (t.hint = 1);
        t.tip = true;
        t.bad = false;
        b();
        v();
        g("note");
        return;
      }
      if (e === "pick") {
        if (t.selected.length >= 3) {
          k("点上方已选的字可以把它放回去");
          return;
        }
        t.selected.includes(s) || t.selected.push(s);
      }
      if ((e === "undo" && t.selected.pop(), e === "remove" && t.selected.splice(s, 1), e === "hint")) {
        let r = 0;
        for (; r < 3 && t.choices[t.selected[r]] === o[r + 1];) r++;
        if (r === 3) {
          k("选好了，点“确认”吧！");
          return;
        }
        t.selected = t.selected.slice(0, r);
        t.selected.push(t.choices.findIndex((Z, ue) => Z === o[r + 1] && !t.selected.includes(ue)));
        t.hint++;
        k("帮你填入了“" + o[r + 1] + "”");
      }
      if (e === "check") {
        if (t.selected.length !== 3) {
          k("还差 " + (3 - t.selected.length) + " 个字哦");
          return;
        }
        t.selected.map((r) => t.choices[r]).join("") === o.slice(1) ? ee() : se();
        return;
      }
      t.bad = false;
      b();
      v();
      g("note");
    }
  }
  function Y(e) {
    return e > 0 ? (e === 40 ? 3 : e >= 30 ? 2 : 1) : 0;
  }
  function le() {
    i.best[h()][p()] = Math.max(m().score, i.best[h()][p()] || 0);
    b();
  }
  function re() {
    if ((w(), d)) {
      d = i.mistakes.length
        ? {
            id: i.mistakes[0],
            run: K(),
          }
        : null;
      v();
      return;
    }
    const e = m();
    e.step === 3
      ? ((e.finished = true), le(), g("crown"))
      : (Object.assign(e, {
          step: e.step + 1,
          selected: [],
          choices: h() ? e.choices : [],
          hint: 0,
          tip: false,
          miss: false,
          right: false,
          bad: false,
        }),
        g("page"));
    b();
    v();
  }
  let J = "",
    R = 0;
  function S(e, s, t) {
    w();
    U.hidden && (G = document.activeElement);
    X = e;
    M.innerHTML = `<div class="modalHead"><h2 id="heading">${s}</h2>${a("close", c("close"), "round", "关闭")}</div>${t}`;
    U.hidden = false;
    document.body.classList.add("lock");
    M.scrollTop = 0;
    M.focus({
      preventScroll: true,
    });
  }
  function x() {
    w();
    U.hidden = true;
    M.innerHTML = "";
    X = "";
    document.body.classList.remove("lock");
    G &&
      G.isConnected &&
      G.focus({
        preventScroll: true,
      });
  }
  function N(e, s = i.mode, t = false) {
    w();
    X && x();
    d = null;
    i.mode = s;
    i.levels[s] = e;
    t && (i.runs[s][e] = K());
    b();
    v();
    g("page");
    scrollTo(0, 0);
  }
  function Xe() {
    const e = i.mode,
      s = Object.values(i.best[e]);
    S(
      "levels",
      "选择关卡",
      `<div class="summary"><b>${D[e]}</b> 已过 ${s.length} / 24 关 <span>${T()}${s.reduce((t, n) => t + Y(n), 0)} / 72</span></div>
 <div class="levelGrid">${Array.from(
   {
     length: 24,
   },
   (t, n) => {
     const o = Y(i.best[e][n]);
     return a(
       "visit-" + n,
       `<b>${me(n + 1)}</b><span>${o ? [0, 1, 2].map((r) => (r < o ? T() : c("star", 13))).join("") : l[n * 5].w}</span>`,
       "level " + (o ? "clear" : ""),
       E(n) + "，" + l[n * 5].w,
       Q(n === p()),
     );
   },
 ).join("")}</div>
 <p class="muted">两种玩法独立计分，点击关卡可继续游戏。</p>
 <div class="actions">${a("restart", c("again") + "重玩本关", "undo btn")}${a("close", "继续游戏" + c("arrow", 17), "go btn")}</div>`,
    );
  }
  function te() {
    const e = m(),
      s = e.finished ? 5 : 1 + e.step + Number(e.right);
    S(
      "chain",
      E(p()) + " · 我的接龙",
      ce(
        Array.from(
          {
            length: s,
          },
          (t, n) => p() * 5 + n,
        ),
      ) +
        `<p class="muted">${s === 5 ? "已接成完整的一串！" : "还差 " + (5 - s) + " 个成语。"}点击成语可查释义。</p><div class="actions">${a("close", "回到游戏", "btn go")}</div>`,
    );
  }
  function de() {
    const e = H.trim().toLowerCase().replace(/\s/g, ""),
      s = l
        .map((t, n) => n)
        .filter((t) => !P || (P === 1 ? i.liked : i.mistakes).includes(t))
        .filter(
          (t) =>
            !e ||
            l[t].w.includes(e) ||
            l[t].p
              .join("")
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .includes(e),
        );
    u("#entries").innerHTML = s.length
      ? s
          .map(
            (t) =>
              `<div class="entry">${a("detail-" + t, C(t), "linkWord", "查看" + l[t].w + "的释义")}${W(t)}${q(t)}</div>`,
          )
          .join("")
      : `<p class="muted emptyText">${e ? "换个字搜搜看。" : P === 1 ? "点击成语旁的爱心，收藏喜欢的成语。" : "暂时没有错题。答错的成语会保存在这里。"}</p>`;
    L();
  }
  function A(e = false) {
    e || (R = 0);
    S(
      "book",
      "成语本",
      `<div class="filters">${["全部 120", "收藏 " + i.liked.length, "错题 " + i.mistakes.length].map((s, t) => a("filter-" + t, s, "", "", Q(P === t))).join("")}</div>
 <label class="search">${c("search", 18)}<input id="query" type="search" placeholder="输入汉字或无声调拼音" maxlength="40" aria-label="搜索成语"></label>
 ${P === 2 && i.mistakes.length ? a("review-" + i.mistakes[0], c("again") + "开始错题重练", "go btn review") : ""}<div id="entries"></div>`,
    );
    u("#query").value = H;
    de();
    M.scrollTop = R;
  }
  function Se(e) {
    J = X;
    X === "book" && (R = M.scrollTop);
    const s = l[e];
    S(
      "detail",
      E(Math.floor(e / 5)) + " · 成语卡",
      `<div class="doneWord">${C(e)}${W(e)}</div>
 <div class="detailText"><p><b>释义</b>${s.d}</p><p><b>例句</b>${s.e.replace("~", "<strong>" + s.w + "</strong>")}</p></div>
 <div class="actions">${q(e)}${a("back", c("prev", 16) + (J === "book" ? "成语本" : J === "chain" ? "我的接龙" : "回到游戏"), "undo btn")}
 ${i.mistakes.includes(e) ? a("review-" + e, "重练", "go btn") : ""}</div>`,
    );
  }
  function Je() {
    S(
      "help",
      "怎么玩",
      `<article class="help"><h3>把尾字接到下一个开头</h3>
 <div class="sample">春暖花<b>开</b> ${c("arrow", 18)} <b>开</b>门见山</div>
 <p>每关有 5 个成语，接对 4 次就过关。要用同一个汉字，读音可以变化。例如“百发百中”的“中”读 zhòng，“中原逐鹿”的“中”读 zhōng。</p>
 <h3>${c("puzzle")} 拼字接龙</h3><p>先读释义，再依次点下方 3 个字，点“确认”检查。点已填的字可以移除它。“提示”保留前面填对的字，再补一个。</p>
 <h3>${c("link")} 排序接龙</h3><p>看看上一个成语的尾字，从下面选出用这个字开头的成语，点一下就会检查。点进度条可以看已经接好的成语。</p>
 <h3>${T()} 得分和错题</h3><p>每题 10 分，每用一次提示少 2 分，答错过再少 1 分，每题至少 4 分。过关得一星，满 30 分得两星，满 40 分得三星。</p>
 <p>答错的成语收进“成语本 → 错题”。重练答对，或下次闯关直接答对，就能移出错题本。点小喇叭听成语，右上角可单独开关提示音。</p>
 <p class="muted">拼音按单字本调标注，朗读中“一”“不”会自然变调。成绩和收藏保存在当前浏览器。</p></article>
 <div class="actions">${a("reset", "清除记录", "textbtn")}${a("close", "知道了", "btn go")}</div>`,
    );
  }
  function ne(e) {
    S(
      "reset",
      e ? "清除学习记录？" : "重新开始本关？",
      `<p class="ask">${e ? "当前浏览器中的游戏进度、成绩、错题和收藏都将清除，无法恢复。" : "仅重新开始当前玩法的本关，保留最高分和其他关卡进度。"}</p>
 <div class="actions">${a("close", "取消", "undo btn")}${a(e ? "erase" : "again", e ? "确认清除" : "重新开始", "go btn")}</div>`,
    );
  }
  function Ue(e) {
    const [s, t] = e.split("-"),
      n = Number(t);
    switch (s) {
      case "voice":
        be(n);
        break;
      case "bell":
        i.sound = !i.sound;
        y.pause();
        z();
        b();
        g("note");
        k(i.sound ? "游戏音效已开启" : "音效已关闭，仍可点读");
        break;
      case "levels":
        Xe();
        break;
      case "visit":
        N(n);
        break;
      case "again":
        N(p(), i.mode, true);
        break;
      case "restart":
        ne(false);
        break;
      case "advance":
        N(p() + 1);
        break;
      case "mode":
        n !== h() && N(i.levels[n], n);
        break;
      case "help":
        Je();
        break;
      case "close":
        x();
        break;
      case "chain":
        te();
        break;
      case "detail":
        Se(n);
        break;
      case "fav": {
        const o = !i.liked.includes(n);
        I("liked", n, o);
        X === "book" && ((R = M.scrollTop), A(true));
        B('[data-go="fav-' + n + '"]').forEach((r) => (r.outerHTML = q(n)));
        g("note");
        k(o ? "已收藏到成语本" : "已取消收藏");
        break;
      }
      case "book":
        H = "";
        P = d ? 2 : 0;
        A();
        break;
      case "filter":
        H = "";
        P = n;
        A();
        break;
      case "back":
        J === "book" ? A(true) : J === "chain" ? te() : x();
        break;
      case "review":
        d = {
          id: n,
          run: K(),
        };
        x();
        v();
        scrollTo(0, 0);
        break;
      case "return":
        w();
        d = null;
        v();
        break;
      case "hint":
      case "undo":
      case "check":
      case "pick":
      case "remove":
      case "sort":
        O(s, n);
        break;
      case "next":
        re();
        break;
      case "reset":
        ne(true);
        break;
      case "erase":
        i = oe();
        d = null;
        b();
        x();
        z();
        v();
        k("已清除记录");
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === U) {
      x();
      return;
    }
    const s = e.target.closest("button[data-go]");
    s && !s.disabled && Ue(s.dataset.go);
  });
  document.addEventListener("input", (e) => {
    e.target.id === "query" && ((H = e.target.value), de());
  });
  document.addEventListener("keydown", (e) => {
    if (!U.hidden) {
      if ((e.key === "Escape" && x(), e.key === "Tab")) {
        const t = B("#modal button:not(:disabled),#modal input"),
          n = t[0],
          o = t[t.length - 1];
        e.shiftKey && (document.activeElement === M || document.activeElement === n)
          ? (e.preventDefault(), o.focus())
          : !e.shiftKey && document.activeElement === o && (e.preventDefault(), n.focus());
      }
      return;
    }
    if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    const s = m();
    if (e.key === "Enter" && !document.activeElement.closest("button")) {
      s.right && !s.finished ? re() : !h() && !s.finished && O("check");
      return;
    }
    if (
      !(s.right || s.finished) &&
      (e.key === "Backspace" && !h() && (e.preventDefault(), O("undo")), /^[1-6]$/.test(e.key))
    ) {
      const t = Number(e.key) - 1,
        n = u(h() ? '[data-go="sort-' + t + '"]' : '[data-go="pick-' + t + '"]');
      n && !n.disabled && n.click();
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && w();
  });
  z();
  v();
})();
