(() => {
  const [dt, h] = [
      ["初识诗意", "四时入画", "诗中有声", "童心寻趣", "山水寄情", "诗境深处"],
      [
        {
          title: "静夜思",
          author: "李白",
          era: "唐",
          verses: [
            ["床前明月光，", 2.775, "chuáng qián míng yuè guāng -"],
            ["疑是地上霜。", 5.25, "yí shì dì shàng shuāng -"],
            ["举头望明月，", 7.625, "jǔ tóu wàng míng yuè -"],
            ["低头思故乡。", 10.075, "dī tóu sī gù xiāng -"],
          ],
          cue: 2,
          hint: "他抬头望见月亮，低下头时想起了谁？",
          why: "“举头”和“低头”是一对相反的动作。目光从月亮移开，思绪却飞回了故乡。",
          others: [2, 6, 4],
          square: false,
        },
        {
          title: "咏鹅",
          author: "骆宾王",
          era: "唐",
          verses: [
            ["鹅，鹅，鹅，", 2.875, "é - é - é -"],
            ["曲项向天歌。", 4.775, "qū xiàng xiàng tiān gē -"],
            ["白毛浮绿水，", 7.325, "bái máo fú lǜ shuǐ -"],
            ["红掌拨清波。", 9.8, "hóng zhǎng bō qīng bō -"],
          ],
          cue: 2,
          hint: "留意水中白鸟的长脖子和红脚掌。",
          why: "“白毛”对“绿水”，“红掌”对“清波”。一个“拨”字，让人看见鹅脚划水的动作。",
          others: [8, 9, 3],
          square: false,
        },
        {
          title: "春晓",
          author: "孟浩然",
          era: "唐",
          verses: [
            ["春眠不觉晓，", 2.875, "chūn mián bù jué xiǎo -"],
            ["处处闻啼鸟。", 5.3, "chù chù wén tí niǎo -"],
            ["夜来风雨声，", 7.826, "yè lái fēng yǔ shēng -"],
            ["花落知多少。", 10.201, "huā luò zhī duō shǎo -"],
          ],
          cue: 0,
          hint: "春天的清晨，窗外的小鸟正叫个不停。",
          why: "先听见鸟啼，才发现天亮了。再想到昨夜的风雨，诗人忍不住惦记花落了多少。",
          others: [4, 11, 15],
          square: false,
        },
        {
          title: "小池",
          author: "杨万里",
          era: "宋",
          verses: [
            ["泉眼无声惜细流，", 2.8, "quán yǎn wú shēng xī xì liú -"],
            ["树阴照水爱晴柔。", 5.775, "shù yīn zhào shuǐ ài qíng róu -"],
            ["小荷才露尖尖角，", 8.7, "xiǎo hé cái lù jiān jiān jiǎo -"],
            ["早有蜻蜓立上头。", 11.625, "zǎo yǒu qīng tíng lì shàng tóu -"],
          ],
          cue: 2,
          hint: "水面上只有一支嫩荷尖，谁落在上面了？",
          why: "小荷“才”露出尖角，蜻蜓“早”已飞来。一前一后，写出了初夏池塘的生机。",
          others: [16, 13, 4],
          square: false,
        },
        {
          title: "咏柳",
          author: "贺知章",
          era: "唐",
          verses: [
            ["碧玉妆成一树高，", 2.725, "bì yù zhuāng chéng yí shù gāo -"],
            ["万条垂下绿丝绦。", 5.625, "wàn tiáo chuí xià lǜ sī tāo -"],
            ["不知细叶谁裁出，", 8.625, "bù zhī xì yè shuí cái chū -"],
            ["二月春风似剪刀。", 11.45, "èr yuè chūn fēng sì jiǎn dāo -"],
          ],
          cue: 2,
          hint: "枝条像绿色丝带，细叶像被剪刀裁过。",
          why: "“绿丝绦”是绿色的丝带。诗人先问是谁裁出细叶，再把二月春风想成一把剪刀。",
          others: [11, 17, 12],
          square: false,
        },
        {
          title: "登鹳雀楼",
          author: "王之涣",
          era: "唐",
          verses: [
            ["白日依山尽，", 3.3, "bái rì yī shān jìn -"],
            ["黄河入海流。", 5.675, "huáng hé rù hǎi liú -"],
            ["欲穷千里目，", 8.225, "yù qióng qiān lǐ mù -"],
            ["更上一层楼。", 10.675, "gèng shàng yì céng lóu -"],
          ],
          cue: 2,
          hint: "太阳贴近山头，站得更高才能看得更远。",
          why: "前两句是眼前的落日和黄河，后两句说出登楼的体会。想看得更远，就要再登一层。",
          others: [10, 0, 6],
          square: false,
        },
        {
          title: "江雪",
          author: "柳宗元",
          era: "唐",
          verses: [
            ["千山鸟飞绝，", 2.9, "qiān shān niǎo fēi jué -"],
            ["万径人踪灭。", 5.375, "wàn jìng rén zōng miè -"],
            ["孤舟蓑笠翁，", 7.8, "gū zhōu suō lì wēng -"],
            ["独钓寒江雪。", 10.125, "dú diào hán jiāng xuě -"],
          ],
          cue: 2,
          hint: "雪把山和小路都盖住了，江面上只剩一个人。",
          why: "“千山”“万径”铺开一片寂静的天地。“孤舟”“独钓”再把目光引到江心的老人身上。",
          others: [11, 7, 9],
          square: false,
        },
        {
          title: "赠汪伦",
          author: "李白",
          era: "唐",
          verses: [
            ["李白乘舟将欲行，", 2.825, "lǐ bái chéng zhōu jiāng yù xíng -"],
            ["忽闻岸上踏歌声。", 5.75, "hū wén àn shàng tà gē shēng -"],
            ["桃花潭水深千尺，", 8.675, "táo huā tán shuǐ shēn qiān chǐ -"],
            ["不及汪伦送我情。", 11.725, "bù jí wāng lún sòng wǒ qíng -"],
          ],
          cue: 2,
          hint: "船快出发了，岸边的朋友踏着节拍唱歌送别。",
          why: "桃花潭再深，也比不上朋友送别的情意。李白拿能看见的水深，来写看不见的情深。",
          others: [0, 12, 3],
          square: false,
        },
        {
          title: "画鸡",
          author: "唐寅",
          era: "明",
          verses: [
            ["头上红冠不用裁，", 2.625, "tóu shàng hóng guān bù yòng cái -"],
            ["满身雪白走将来。", 5.575, "mǎn shēn xuě bái zǒu jiāng lái -"],
            ["平生不敢轻言语，", 8.5, "píng shēng bù gǎn qīng yán yǔ -"],
            ["一叫千门万户开。", 11.45, "yí jiào qiān mén wàn hù kāi -"],
          ],
          cue: 0,
          hint: "清早一声啼叫，就能唤醒千家万户。",
          why: "头戴红冠，身披白羽。诗人先写公鸡的模样，再让它用一声啼叫唤醒人家。",
          others: [1, 16, 2],
          square: false,
        },
        {
          title: "池上",
          author: "白居易",
          era: "唐",
          verses: [
            ["小娃撑小艇，", 2.8, "xiǎo wá chēng xiǎo tǐng -"],
            ["偷采白莲回。", 5.326, "tōu cǎi bái lián huí -"],
            ["不解藏踪迹，", 7.926, "bù jiě cáng zōng jì -"],
            ["浮萍一道开。", 10.351, "fú píng yí dào kāi -"],
          ],
          cue: 0,
          hint: "小船偷偷穿过浮萍，水面会留下什么？",
          why: "“偷采”写出孩子的顽皮。“浮萍一道开”，水面那条小路悄悄说出了他的行踪。",
          others: [21, 16, 19],
          square: false,
        },
        {
          title: "夜宿山寺",
          author: "李白",
          era: "唐",
          verses: [
            ["危楼高百尺，", 3.075, "wēi lóu gāo bǎi chǐ -"],
            ["手可摘星辰。", 5.525, "shǒu kě zhāi xīng chén -"],
            ["不敢高声语，", 8.1, "bù gǎn gāo shēng yǔ -"],
            ["恐惊天上人。", 10.525, "kǒng jīng tiān shàng rén -"],
          ],
          cue: 2,
          hint: "站在这么高的楼上，伸手好像就能摘到星星。",
          why: "“危楼”的“危”是高的意思。能摘到星星，说话还怕惊动天上的人，这些想象都在写楼高。",
          others: [5, 17, 7],
          square: false,
        },
        {
          title: "梅花",
          author: "王安石",
          era: "宋",
          verses: [
            ["墙角数枝梅，", 2.85, "qiáng jiǎo shù zhī méi -"],
            ["凌寒独自开。", 5.35, "líng hán dú zì kāi -"],
            ["遥知不是雪，", 7.775, "yáo zhī bú shì xuě -"],
            ["为有暗香来。", 10.2, "wèi yǒu àn xiāng lái -"],
          ],
          cue: 2,
          hint: "墙角的白色花朵，隔着老远也能闻到香气。",
          why: "远处的梅花白得像雪，淡淡的香气却让诗人认出了它。眼睛看到的，还能用鼻子来分辨。",
          others: [4, 6, 35],
          square: false,
        },
        {
          title: "望庐山瀑布",
          author: "李白",
          era: "唐",
          verses: [
            ["日照香炉生紫烟，", 3.25, "rì zhào xiāng lú shēng zǐ yān -"],
            ["遥看瀑布挂前川。", 6.15, "yáo kàn pù bù guà qián chuān -"],
            ["飞流直下三千尺，", 9.15, "fēi liú zhí xià sān qiān chǐ -"],
            ["疑是银河落九天。", 12.125, "yí shì yín hé luò jiǔ tiān -"],
          ],
          cue: 2,
          hint: "水从高山上直落下来，像银河从天而降。",
          why: "“挂”写远看瀑布像一幅白练，“飞流直下”写水势又快又猛。“三千尺”是夸张的写法。",
          others: [5, 25, 24],
          square: false,
        },
        {
          title: "绝句",
          author: "杜甫",
          era: "唐",
          verses: [
            ["两个黄鹂鸣翠柳，", 2.65, "liǎng gè huáng lí míng cuì liǔ -"],
            ["一行白鹭上青天。", 5.425, "yì háng bái lù shàng qīng tiān -"],
            ["窗含西岭千秋雪，", 8.4, "chuāng hán xī lǐng qiān qiū xuě -"],
            ["门泊东吴万里船。", 11.425, "mén bó dōng wú wàn lǐ chuán -"],
          ],
          cue: 0,
          hint: "先找柳树上的黄鸟，再看看飞向蓝天的白鸟。",
          why: "两只黄鹂和一行白鹭，一近一远。黄、翠、白、青四种颜色，点亮了一幅春景图。",
          others: [1, 14, 23],
          square: false,
        },
        {
          title: "村居",
          author: "高鼎",
          era: "清",
          verses: [
            ["草长莺飞二月天，", 2.55, "cǎo zhǎng yīng fēi èr yuè tiān -"],
            ["拂堤杨柳醉春烟。", 5.5, "fú dī yáng liǔ zuì chūn yān -"],
            ["儿童散学归来早，", 8.35, "ér tóng sàn xué guī lái zǎo -"],
            ["忙趁东风放纸鸢。", 11.25, "máng chèn dōng fēng fàng zhǐ yuān -"],
          ],
          cue: 2,
          hint: "孩子们刚放学就往外跑，天上飘着什么？",
          why: "“纸鸢”就是风筝。“忙趁”让人看出，孩子们多么急着抓住这阵好风。",
          others: [16, 21, 19],
          square: false,
        },
        {
          title: "山行",
          author: "杜牧",
          era: "唐",
          verses: [
            ["远上寒山石径斜，", 2.675, "yuǎn shàng hán shān shí jìng xié -"],
            ["白云生处有人家。", 5.675, "bái yún shēng chù yǒu rén jiā -"],
            ["停车坐爱枫林晚，", 8.5, "tíng chē zuò ài fēng lín wǎn -"],
            ["霜叶红于二月花。", 11.425, "shuāng yè hóng yú èr yuè huā -"],
          ],
          cue: 2,
          hint: "路上有车，山里有人家，最抢眼的是满山红叶。",
          why: "“坐”在这里是因为。诗人停车，是因为喜爱傍晚的枫林，觉得霜叶比春花还红。",
          others: [34, 27, 35],
          square: false,
        },
        {
          title: "所见",
          author: "袁枚",
          era: "清",
          verses: [
            ["牧童骑黄牛，", 2.575, "mù tóng qí huáng niú -"],
            ["歌声振林樾。", 5.15, "gē shēng zhèn lín yuè -"],
            ["意欲捕鸣蝉，", 7.575, "yì yù bǔ míng chán -"],
            ["忽然闭口立。", 10.025, "hū rán bì kǒu lì -"],
          ],
          cue: 0,
          hint: "骑牛的牧童忽然不唱歌了，他想捉什么？",
          why: "从高声唱歌到突然安静，原来牧童发现了鸣蝉。这一动一静，把他的心思写活了。",
          others: [9, 21, 14],
          square: false,
        },
        {
          title: "元日",
          author: "王安石",
          era: "宋",
          verses: [
            ["爆竹声中一岁除，", 2.825, "bào zhú shēng zhōng yí suì chú -"],
            ["春风送暖入屠苏。", 5.75, "chūn fēng sòng nuǎn rù tú sū -"],
            ["千门万户曈曈日，", 8.7, "qiān mén wàn hù tóng tóng rì -"],
            ["总把新桃换旧符。", 11.625, "zǒng bǎ xīn táo huàn jiù fú -"],
          ],
          cue: 2,
          hint: "门前红红火火，家家都在换上新桃符。",
          why: "“一岁除”是旧的一年过去了。从爆竹声到换桃符，写的都是过新年的热闹气象。",
          others: [2, 32, 0],
          square: false,
        },
        {
          title: "惠崇春江晚景",
          author: "苏轼",
          era: "宋",
          verses: [
            ["竹外桃花三两枝，", 3.875, "zhú wài táo huā sān liǎng zhī -"],
            ["春江水暖鸭先知。", 6.725, "chūn jiāng shuǐ nuǎn yā xiān zhī -"],
            ["蒌蒿满地芦芽短，", 9.625, "lóu hāo mǎn dì lú yá duǎn -"],
            ["正是河豚欲上时。", 12.425, "zhèng shì hé tún yù shàng shí -"],
          ],
          cue: 0,
          hint: "春江水暖，什么小动物最先到水里试了试？",
          why: "桃花和鸭子都能画出来，水暖却看不见。诗人从鸭子下水，想到了春天江水的温度。",
          others: [1, 3, 7],
          square: false,
        },
        {
          title: "宿新市徐公店",
          author: "杨万里",
          era: "宋",
          verses: [
            ["篱落疏疏一径深，", 3.925, "lí luò shū shū yí jìng shēn -"],
            ["树头新绿未成阴。", 6.725, "shù tóu xīn lǜ wèi chéng yīn -"],
            ["儿童急走追黄蝶，", 9.675, "ér tóng jí zǒu zhuī huáng dié -"],
            ["飞入菜花无处寻。", 12.55, "fēi rù cài huā wú chù xún -"],
          ],
          cue: 2,
          hint: "黄色的小翅膀飞进金黄的花丛，忽然找不到了。",
          why: "“走”在这里是跑。黄蝶和菜花颜色相近，孩子一路追过去，却分不清哪一朵是蝴蝶了。",
          others: [14, 16, 21],
          square: false,
        },
        {
          title: "晓出净慈寺送林子方",
          author: "杨万里",
          era: "宋",
          verses: [
            ["毕竟西湖六月中，", 4.45, "bì jìng xī hú liù yuè zhōng -"],
            ["风光不与四时同。", 7.4, "fēng guāng bù yǔ sì shí tóng -"],
            ["接天莲叶无穷碧，", 10.25, "jiē tiān lián yè wú qióng bì -"],
            ["映日荷花别样红。", 13.15, "yìng rì hé huā bié yàng hóng -"],
          ],
          cue: 2,
          hint: "远处的叶子绿得连到天边，阳光把花照得格外红。",
          why: "“接天”写莲叶铺得远，“映日”写荷花盛开的光彩。无边的碧绿衬得荷花更红。",
          others: [3, 4, 9],
          square: false,
        },
        {
          title: "小儿垂钓",
          author: "胡令能",
          era: "唐",
          verses: [
            ["蓬头稚子学垂纶，", 3.075, "péng tóu zhì zǐ xué chuí lún -"],
            ["侧坐莓苔草映身。", 6.075, "cè zuò méi tái cǎo yìng shēn -"],
            ["路人借问遥招手，", 9.05, "lù rén jiè wèn yáo zhāo shǒu -"],
            ["怕得鱼惊不应人。", 11.975, "pà dé yú jīng bù yìng rén -"],
          ],
          cue: 2,
          hint: "孩子对问路的人只摆手不说话，怕惊动水里的谁？",
          why: "“遥招手”和“不应人”并不矛盾。孩子想回应路人，又怕出声把鱼吓跑。",
          others: [16, 6, 9],
          square: true,
        },
        {
          title: "古朗月行（节选）",
          author: "李白",
          era: "唐",
          verses: [
            ["小时不识月，", 2.95, "xiǎo shí bù shí yuè -"],
            ["呼作白玉盘。", 5.45, "hū zuò bái yù pán -"],
            ["又疑瑶台镜，", 7.95, "yòu yí yáo tái jìng -"],
            ["飞在青云端。", 10.325, "fēi zài qīng yún duān -"],
          ],
          cue: 0,
          hint: "小时候看天上的月亮，猜那是一只白色的圆盘。",
          why: "从“白玉盘”到“瑶台镜”，孩子用圆圆的、亮亮的东西来想象月亮的模样。",
          others: [10, 32, 23],
          square: true,
        },
        {
          title: "望洞庭",
          author: "刘禹锡",
          era: "唐",
          verses: [
            ["湖光秋月两相和，", 3.075, "hú guāng qiū yuè liǎng xiāng hé -"],
            ["潭面无风镜未磨。", 5.975, "tán miàn wú fēng jìng wèi mó -"],
            ["遥望洞庭山水翠，", 8.875, "yáo wàng dòng tíng shān shuǐ cuì -"],
            ["白银盘里一青螺。", 11.925, "bái yín pán lǐ yì qīng luó -"],
          ],
          cue: 2,
          hint: "月下的湖像一面银盘，湖心的山像一只青螺。",
          why: "远看时，湖面像白银盘，湖中青山像盘里的青螺。两个比喻把开阔山水变成了小巧的摆件。",
          others: [5, 4, 15],
          square: true,
        },
        {
          title: "饮湖上初晴后雨",
          author: "苏轼",
          era: "宋",
          verses: [
            ["水光潋滟晴方好，", 3.9, "shuǐ guāng liàn yàn qíng fāng hǎo -"],
            ["山色空蒙雨亦奇。", 6.8, "shān sè kōng méng yǔ yì qí -"],
            ["欲把西湖比西子，", 9.7, "yù bǎ xī hú bǐ xī zǐ -"],
            ["淡妆浓抹总相宜。", 12.575, "dàn zhuāng nóng mǒ zǒng xiāng yí -"],
          ],
          cue: 2,
          hint: "一场细雨让远山若隐若现，晴天和雨天各有美感。",
          why: "诗人把西湖比作西施。晴湖和雨湖就像不同的妆容，各有各的美。",
          others: [12, 6, 15],
          square: false,
        },
        {
          title: "题西林壁",
          author: "苏轼",
          era: "宋",
          verses: [
            ["横看成岭侧成峰，", 2.975, "héng kàn chéng lǐng cè chéng fēng -"],
            ["远近高低各不同。", 5.9, "yuǎn jìn gāo dī gè bù tóng -"],
            ["不识庐山真面目，", 8.9, "bù shí lú shān zhēn miàn mù -"],
            ["只缘身在此山中。", 11.75, "zhǐ yuán shēn zài cǐ shān zhōng -"],
          ],
          cue: 2,
          hint: "同一座山，横着看像岭，从侧面看又像峰。",
          why: "身在山中，每次只能看到一部分。诗人提醒我们，换个位置，看到的也许就不同了。",
          others: [12, 5, 3],
          square: false,
        },
        {
          title: "采莲曲",
          author: "王昌龄",
          era: "唐",
          verses: [
            ["荷叶罗裙一色裁，", 3.0, "hé yè luó qún yí sè cái -"],
            ["芙蓉向脸两边开。", 5.875, "fú róng xiàng liǎn liǎng biān kāi -"],
            ["乱入池中看不见，", 8.675, "luàn rù chí zhōng kàn bú jiàn -"],
            ["闻歌始觉有人来。", 11.525, "wén gē shǐ jué yǒu rén lái -"],
          ],
          cue: 2,
          hint: "姑娘的绿裙和荷叶融在一起，歌声才让人发现了她。",
          why: "“一色裁”把绿裙和荷叶写成同一种颜色。先说看不见人，再从歌声里发现人，画面就活了。",
          others: [9, 20, 3],
          square: true,
        },
        {
          title: "鹿柴",
          author: "王维",
          era: "唐",
          verses: [
            ["空山不见人，", 2.625, "kōng shān bú jiàn rén -"],
            ["但闻人语响。", 5.025, "dàn wén rén yǔ xiǎng -"],
            ["返景入深林，", 7.425, "fǎn jǐng rù shēn lín -"],
            ["复照青苔上。", 9.875, "fù zhào qīng tái shàng -"],
          ],
          cue: 2,
          hint: "林子里不见人影，一束夕阳照到了青苔上。",
          why: "“返景”指夕阳返照的光。先听见人声，又看见一小片亮光，反衬出深林的幽静。",
          others: [15, 14, 16],
          square: true,
        },
        {
          title: "游子吟",
          author: "孟郊",
          era: "唐",
          verses: [
            ["慈母手中线，", 2.875, "cí mǔ shǒu zhōng xiàn -"],
            ["游子身上衣。", 5.25, "yóu zǐ shēn shàng yī -"],
            ["临行密密缝，", 7.675, "lín xíng mì mì féng -"],
            ["意恐迟迟归。", 10.175, "yì kǒng chí chí guī -"],
            ["谁言寸草心，", 12.625, "shuí yán cùn cǎo xīn -"],
            ["报得三春晖。", 15.151, "bào dé sān chūn huī -"],
          ],
          cue: 2,
          hint: "孩子将要远行，母亲把手中的衣服缝了又缝。",
          why: "“密密缝”和“迟迟归”连在一起。小小的针脚里，藏着母亲对孩子远行的牵挂。",
          others: [7, 0, 17],
          square: true,
        },
        {
          title: "黄鹤楼送孟浩然之广陵",
          author: "李白",
          era: "唐",
          verses: [
            ["故人西辞黄鹤楼，", 4.475, "gù rén xī cí huáng hè lóu -"],
            ["烟花三月下扬州。", 7.35, "yān huā sān yuè xià yáng zhōu -"],
            ["孤帆远影碧空尽，", 10.275, "gū fān yuǎn yǐng bì kōng jìn -"],
            ["唯见长江天际流。", 13.2, "wéi jiàn cháng jiāng tiān jì liú -"],
          ],
          cue: 2,
          hint: "送朋友去扬州，目光一直追着江上的那片帆。",
          why: "“尽”说帆影已消失，“唯见”说眼前只剩江水。朋友走远了，送行的人却还在望着。",
          others: [7, 31, 6],
          square: true,
        },
        {
          title: "山居秋暝",
          author: "王维",
          era: "唐",
          verses: [
            ["空山新雨后，", 3.1, "kōng shān xīn yǔ hòu -"],
            ["天气晚来秋。", 5.575, "tiān qì wǎn lái qiū -"],
            ["明月松间照，", 8.05, "míng yuè sōng jiān zhào -"],
            ["清泉石上流。", 10.525, "qīng quán shí shàng liú -"],
            ["竹喧归浣女，", 13.075, "zhú xuān guī huàn nǚ -"],
            ["莲动下渔舟。", 15.525, "lián dòng xià yú zhōu -"],
            ["随意春芳歇，", 18.0, "suí yì chūn fāng xiē -"],
            ["王孙自可留。", 20.4, "wáng sūn zì kě liú -"],
          ],
          cue: 2,
          hint: "雨后的山林里，明月照着松树，清泉流过石头。",
          why: "月光安静地洒在松间，泉水在山石上流动。再听竹林喧响，看莲叶摇动，山中也有人家的生活。",
          others: [23, 31, 29],
          square: false,
        },
        {
          title: "枫桥夜泊",
          author: "张继",
          era: "唐",
          verses: [
            ["月落乌啼霜满天，", 3.05, "yuè luò wū tí shuāng mǎn tiān -"],
            ["江枫渔火对愁眠。", 5.975, "jiāng fēng yú huǒ duì chóu mián -"],
            ["姑苏城外寒山寺，", 8.9, "gū sū chéng wài hán shān sì -"],
            ["夜半钟声到客船。", 11.875, "yè bàn zhōng shēng dào kè chuán -"],
          ],
          cue: 2,
          hint: "客船停在桥边，夜半传来了寺院的钟声。",
          why: "看见江枫和渔火，听见乌啼和钟声。“愁眠”点出了旅人在夜里难以入睡的心情。",
          others: [0, 10, 7],
          square: false,
        },
        {
          title: "稚子弄冰",
          author: "杨万里",
          era: "宋",
          verses: [
            ["稚子金盆脱晓冰，", 3.25, "zhì zǐ jīn pén tuō xiǎo bīng -"],
            ["彩丝穿取当银钲。", 6.225, "cǎi sī chuān qǔ dāng yín zhēng -"],
            ["敲成玉磬穿林响，", 9.2, "qiāo chéng yù qìng chuān lín xiǎng -"],
            ["忽作玻璃碎地声。", 12.075, "hū zuò bō lí suì dì shēng -"],
          ],
          cue: 0,
          hint: "孩子把盆里的冰取出来，穿上彩丝当作乐器。",
          why: "冰块先被敲得清脆响亮，忽然又碎了一地。声音一变，孩子的快乐和意外都能想象出来。",
          others: [11, 14, 6],
          square: false,
        },
        {
          title: "六月二十七日望湖楼醉书",
          author: "苏轼",
          era: "宋",
          verses: [
            ["黑云翻墨未遮山，", 4.55, "hēi yún fān mò wèi zhē shān -"],
            ["白雨跳珠乱入船。", 7.5, "bái yǔ tiào zhū luàn rù chuán -"],
            ["卷地风来忽吹散，", 10.325, "juǎn dì fēng lái hū chuī sàn -"],
            ["望湖楼下水如天。", 13.2, "wàng hú lóu xià shuǐ rú tiān -"],
          ],
          cue: 0,
          hint: "乌云像打翻的墨，暴雨来得急，转眼又被风吹散。",
          why: "黑云、白雨、疾风、晴湖，四句就换了四幅画。留意“未”“乱”“忽”，天气变得多快！",
          others: [5, 20, 2],
          square: false,
        },
        {
          title: "别董大",
          author: "高适",
          era: "唐",
          verses: [
            ["千里黄云白日曛，", 2.75, "qiān lǐ huáng yún bái rì xūn -"],
            ["北风吹雁雪纷纷。", 5.6, "běi fēng chuī yàn xuě fēn fēn -"],
            ["莫愁前路无知己，", 8.575, "mò chóu qián lù wú zhī jǐ -"],
            ["天下谁人不识君？", 11.425, "tiān xià shuí rén bù shí jūn -"],
          ],
          cue: 2,
          hint: "北风卷着大雪，送行的人却在鼓励朋友勇敢上路。",
          why: "前两句写风雪中的苍茫景象，后两句却说不必担心没有知己。从冷清的景色读出了暖心的鼓励。",
          others: [7, 29, 12],
          square: false,
        },
        {
          title: "竹石",
          author: "郑燮",
          era: "清",
          verses: [
            ["咬定青山不放松，", 2.675, "yǎo dìng qīng shān bù fàng sōng -"],
            ["立根原在破岩中。", 5.625, "lì gēn yuán zài pò yán zhōng -"],
            ["千磨万击还坚劲，", 8.525, "qiān mó wàn jī hái jiān jìng -"],
            ["任尔东西南北风。", 11.425, "rèn ěr dōng xī nán běi fēng -"],
          ],
          cue: 2,
          hint: "根扎在岩缝里，任凭哪边吹来的风都不松动。",
          why: "“咬定”把竹子写得像有意志的人。紧紧扎根在岩石里，经历风雨也坚韧挺拔。",
          others: [11, 27, 25],
          square: false,
        },
      ],
    ],
    zt = {},
    Bt = {
      map: '<path d="M4 8l8-4 9 4 7-3v19l-7 4-9-4-8 4zM12 4v20m9-16v20"/><path d="M4 21l5-7 3 3m9-1 4-4 3 4"/>',
      book: '<path d="M16 8Q9 4 3 6v19q6-2 13 2 7-4 13-2V6q-6-2-13 2zm0 0v19M7 11l5 1m-5 4 5 1m8-5 5-1m-5 6 5-1"/>',
      note: '<path d="M25 9V5H7a2 2 0 0 0-2 2v19a2 2 0 0 0 2 2h16q2 0 2-2v-4M10 5v23M3 11h4m-4 5h4m-4 5h4M15 22l1-5 11-10 3 3-11 11zm8-11 3 3"/>',
      on: '<path d="M5 12v9h5l7 6V5l-7 7zM21 11q5 5 0 10m4-14q9 9 0 18"/>',
      off: '<path d="M5 12v9h5l7 6V5l-7 7zM22 13l7 7m-7 0 7-7"/>',
      again: '<path d="M25 11a11 11 0 1 0 1 8M26 4v8h-8"/>',
      hear: '<path d="M4 19v-3a12 12 0 1 1 24 0v3M5 15h4v11H6q-3 0-3-3v-5q0-3 2-3zm22 0h-4v11h3q3 0 3-3v-5q0-3-2-3Z"/>',
      stop: '<rect x="8" y="8" width="16" height="16" fill="currentColor" rx="2"/>',
      play: '<path d="M11 6L26 16L11 26Z" fill="currentColor"/>',
      hint: '<path d="M12 22c0-4-6-4-6-11a10 9 0 0 1 20 0c0 7-6 7-6 11zM12 26h8m-6 4h4m-2-9v-6l-4-4m4 4 4-4"/>',
      swap: '<path d="M3 10h25l-6-6M29 22H4l6 6"/>',
      down: '<path d="M7 12l9 9 9-9" stroke-width="3"/>',
      zoom: '<path d="M5 12V5h7m8 0h7v7m0 8v7h-7m-8 0H5v-7"/>',
      close: '<path d="M7 7l18 18M7 25 25 7" stroke-width="2.6"/>',
      right: '<path d="M12 6l10 10-10 10" stroke-width="2.6"/>',
      left: '<path d="M20 6L10 16l10 10" stroke-width="2.6"/>',
      next: '<path d="M3 16h25l-9-9m9 9-9 9"/>',
      good: '<path d="M5 16l8 9 15-18" stroke-width="3.5"/>',
      crown: '<path d="M7 23L4 9l7 5 5-9 5 9 7-5-3 14zM8 27h16"/>',
      star: '<path d="M16 2l4.6 9 9.4 1.5-7 7 1.5 9.5-8.5-4.5L7.5 29 9 19.5l-7-7L11.4 11z" fill="currentColor" stroke-width="1.2"/>',
      art: '<rect x="3" y="5" width="26" height="22" rx="3"/><path d="M3 22l8-8 6 6 5-5 7 7"/><circle cx="20" cy="11" r="2"/>',
      line: '<path d="M9 5h14v22H9zM10 9h12M10 23h12M14 13v6m4-6v3M6 3h20M6 29h20"/>',
      person:
        '<path d="M6 28q0-7 7-8m6 0q7 1 7 8m-13-8 5 8m1-8-5 8M9 10q7 1 14-2v3q-1 8-7 8t-7-9q0-6 6-6t8 4m-4-3Q19 0 14 3"/>',
      couple: '<path d="M4 9h15l-4-4M28 23H13l4 4M4 16h24M24 8h3M5 24h2"/>',
      help: '<circle cx="16" cy="16" r="12"/><path d="M12 12a4 4 0 1 1 6 3.5q-2 1-2 3M16 23v.1"/>',
      pin: '<path d="M8 28V4h17l-4 6 4 6H8"/>',
    };
  function r(t, e = 22) {
    return (
      '<svg aria-hidden="true" width="' +
      e +
      '" height="' +
      e +
      '" stroke="currentColor" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 32 32">' +
      Bt[t] +
      "</svg>"
    );
  }
  const ft = () =>
      '<svg aria-hidden="true" viewBox="0 0 59 25" width="48" height="22"><use href="#cloud"/></svg>',
    Ct = '<svg class="corner" viewBox="0 0 48 48" aria-hidden="true"><use href="#frame" x="1" y="1"/></svg>',
    i = (t) => document.querySelector(t),
    F = (t) => Array.from(document.querySelectorAll(t)),
    m = (t, e) => (i(t).innerHTML = e),
    $ = (t) => zt[t] || "./" + t,
    O = (t, e = false) => $("art/" + (e ? "t" : "") + String(t + 1).padStart(2, "0") + ".webp"),
    U = i("#reader"),
    z = i("#player"),
    j = i("#mask"),
    ot = i("#dialog"),
    bt = "tbl.shihua.guess.1",
    M = ["看画识诗", "听音辨诗", "诗句猜名", "认诗人", "接下句"],
    wt = ["art", "hear", "line", "person", "couple"],
    jt = [
      "从画中找线索，选出对应的诗名",
      "听一句朗读，猜猜它出自哪首诗",
      "读两句古诗，选出正确的诗名",
      "根据诗句，找出写诗的人",
      "看上句，从四个选项里接下句",
    ],
    At = ["画中藏着哪首诗？", "听到的是哪首诗？", "这两句出自哪首诗？", "这两句是谁写的？", "下一句是什么？"],
    E = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, s) => s,
      ),
    rt = E(36),
    _ = (t) => Math.floor(t / 6),
    I = "一二三四五六",
    H = "ABCD";
  let o = {
      n: 0,
      m: 0,
      ans: {},
      wrong: {},
      sound: true,
      py: false,
      shuffles: {},
      tries: 0,
    },
    Y = true;
  let X,
    x = "",
    vt,
    b = -1,
    T = "",
    P = -1,
    it = 0,
    c = null;
  try {
    const t = JSON.parse(localStorage.getItem(bt));
    t != null && t.ans && t != null && t.wrong && t != null && t.shuffles && h[t.n] && M[t.m] && (o = t);
  } catch {
    Y = false;
  }
  const yt = () => c || o,
    p = () => yt().n,
    f = () => yt().m,
    ct = () => h[p()],
    R = () => _(p()),
    l = (t = p(), e = f()) => t + 36 * e,
    V = () => (c ? c.answer : o.ans[l()]),
    A = () => Object.keys(o.wrong).length;
  function N() {
    try {
      localStorage.setItem(bt, JSON.stringify(o));
    } catch {
      Y && tt("进度无法保存，可继续本次练习");
      Y = false;
    }
  }
  function tt(t) {
    i("#toast").textContent = t;
    i("#toast").classList.add("show");
    clearTimeout(vt);
    vt = setTimeout(() => i("#toast").classList.remove("show"), 1900);
  }
  function B(t) {
    var e;
    !o.sound ||
      !U.paused ||
      (z.pause(), (z.src = $("audio/" + t + ".mp3")), (e = z.play()) == null || e.catch(() => {}));
  }
  const ut = (t, e = -1) => String(t + 1).padStart(2, "0") + (e < 0 ? "" : "-" + (e + 1));
  function J() {
    F("[data-read]").forEach((t) => {
      const e = t.dataset.read === x;
      t.setAttribute("aria-pressed", e);
      const s = t.dataset.label;
      s &&
        (t.innerHTML =
          r(e ? "stop" : t.dataset.ico || "on", t.id === "promptAudio" ? 35 : 21) + (e ? "停止播放" : s));
    });
    F(".verse").forEach((t) => t.classList.toggle("reading", t.dataset.read === x));
  }
  function L() {
    U.pause();
    x = "";
    J();
  }
  function qt(t) {
    var s;
    const e = x === t;
    L();
    z.pause();
    !e &&
      ((x = t),
      (U.src = $("audio/" + t + ".mp3")),
      J(),
      (s = U.play()) == null ||
        s.catch((n) => {
          x === t && n.name !== "AbortError" && (L(), tt("音频没有播放，请重新点一下"));
        }));
  }
  U.addEventListener("ended", L);
  U.addEventListener("timeupdate", () => {
    if (b < 0 || x !== ut(b)) return;
    const t = h[b].verses,
      e = U.currentTime - 0.04;
    F(".verse").forEach((s, n) =>
      s.classList.toggle("reading", e >= t[n][1] && (n + 1 === t.length || e < t[n + 1][1])),
    );
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (L(), z.pause());
  });
  function W(t, e, s, n = "", a = "on") {
    return (
      '<button class="speak" ' +
      (n ? 'id="' + n + '"' : "") +
      ' data-label="' +
      s +
      '" data-ico="' +
      a +
      '" data-read="' +
      ut(t, e) +
      '">' +
      r(a) +
      s +
      "</button>"
    );
  }
  function G(t) {
    const e = [...t];
    for (let s = e.length - 1; s > 0; s--) {
      const n = Math.floor(Math.random() * (s + 1));
      [e[s], e[n]] = [e[n], e[s]];
    }
    return e;
  }
  const C = (t) => t.replace(/[，。！；？]$/u, ""),
    w = (t, e) => h[t].verses[e][0];
  function Mt(t, e) {
    const s = h[t];
    if (e === 3) {
      const n = G(Array.from(new Set(h.filter((a) => a.era === s.era).map((a) => a.author))));
      return [
        s.author,
        ...[...new Set([...n, ...G(h.map((a) => a.author))])].filter((a) => a !== s.author).slice(0, 3),
      ];
    }
    if (e === 4) {
      const n = C(w(t, s.cue + 1));
      return [
        n,
        ...G(
          h
            .filter((a) => a !== s && C(a.verses[a.cue + 1][0]).length === n.length)
            .map((a) => C(a.verses[a.cue + 1][0])),
        ).slice(0, 3),
      ];
    }
    return [t, ...s.others].map((n) => h[n].title);
  }
  function pt() {
    if (c) return c.q;
    if (!o.shuffles[l()]) {
      const t = Mt(p(), f()),
        e = G(E(4));
      o.shuffles[l()] = {
        opts: e.map((s) => t[s]),
        right: e.indexOf(0),
      };
      N();
    }
    return o.shuffles[l()];
  }
  const D = (t = R()) => E(6).map((e) => t * 6 + e),
    Z = (t = R(), e = f()) => D(t).filter((s) => o.ans[l(s, e)]).length,
    Rt = (t = R(), e = f()) =>
      D(t).filter((s) => {
        var n;
        return (n = o.ans[l(s, e)]) == null ? undefined : n.ok;
      }).length;
  function Et() {
    for (const [t, e, s] of [
      ["levels", "map", "选关"],
      ["book", "book", "诗集"],
      ["mistakes", "note", "错题"],
      ["effects", o.sound ? "on" : "off", "音效"],
    ])
      m(
        "#" + t,
        "<i>" +
          r(e, 24) +
          "</i><span>" +
          s +
          "</span>" +
          (t === "mistakes" && A() ? "<em>" + A() + "</em>" : ""),
      );
    i("#effects").setAttribute("aria-pressed", o.sound);
    i("#effects").setAttribute("aria-label", o.sound ? "关闭音效" : "开启音效");
  }
  function Kt() {
    Et();
    const t = p(),
      e = R();
    m(
      "#stage",
      c ? r("left", 17) + "返回闯关" : "第" + I[e] + "关 <span>" + dt[e] + "</span>" + r("down", 15),
    );
    m(
      "#steps",
      c
        ? "<span>错题重练</span>"
        : D()
            .map((s, n) => {
              const a = o.ans[l(s)];
              return (
                '<button data-step="' +
                s +
                '" class="' +
                (s === t ? "here " : "") +
                (a ? (a.ok ? "yes" : "no") : "") +
                '" aria-label="第' +
                (n + 1) +
                "题" +
                (a ? (a.ok ? "，正确" : "，错误") : "，未答") +
                '" ' +
                (s === t ? 'aria-current="step"' : "") +
                "><i></i></button>"
              );
            })
            .join(""),
    );
    m("#score", c ? "待练 " + A() : "第 <b>" + ((t % 6) + 1) + "</b> / 6 题");
  }
  function Ot() {
    window.scrollTo(0, 0);
  }
  function Dt(t) {
    return (
      '<img class="illustration" fetchpriority="high" alt="第' +
      (t + 1) +
      '幅诗意图" src="' +
      (t === 0 && matchMedia("(max-width:640px)").matches ? $("art/first.webp") : O(t)) +
      '">'
    );
  }
  function et() {
    L();
    Kt();
    const t = p(),
      e = f(),
      s = ct(),
      n = pt(),
      a = V(),
      d = () =>
        e === 4
          ? "<div>" + w(t, s.cue) + '</div><div class="missing">？</div>'
          : "<div>" + w(t, s.cue) + "</div><div>" + w(t, s.cue + 1) + "</div>",
      u = e === 0 || e === 3 || e === 4,
      k = e === 0,
      Q = u ? Dt(t) : "",
      Qt =
        e === 0
          ? '<button id="zoom" aria-label="放大画面">' + r("zoom", 20) + "</button>"
          : e === 1
            ? '<div class="concert"><div class="wave">' +
              E(23)
                .map(
                  (g) =>
                    '<i style="--a:' +
                    Math.round(6 + Math.abs(Math.sin(g * 0.53) * 23) + Math.abs(Math.sin(g * 0.25)) * 22) +
                    "px;--delay:-" +
                    g * 79 +
                    'ms"></i>',
                )
                .join("") +
              "</div>" +
              W(t, s.cue, "听一句", "promptAudio", "play") +
              "</div>"
            : '<div class="clue">' + d() + "</div>";
    i("#view").className = "paint mode" + e + (s.square && u ? " oval" : "");
    i("#view").dataset.picture = t + 1;
    m(
      "#view",
      '<div class="framed"><div class="land' +
        (t === 0 ? " isFirst" : t === 1 ? " east" : "") +
        '">' +
        Q +
        Qt +
        "</div>" +
        Ct.repeat(4) +
        '</div><i class="rod"></i><i class="rod"></i>',
    );
    m("#question", ft() + "<span>" + At[e] + "</span>" + ft());
    const St = n.opts.some((g) => g.length > 8);
    i("#choices").className = (St ? "long " : "") + (a ? "checked" : "");
    m(
      "#choices",
      n.opts
        .map(
          (g, S) =>
            '<button class="option ' +
            (a ? (S === n.right ? "correct" : a.choice === S ? "incorrect" : "dim") : "") +
            (g.length > 7 ? " snug" : "") +
            '" data-opt="' +
            S +
            '"><b>' +
            H[S] +
            "</b><span>" +
            g +
            "</span>" +
            (a && S === n.right ? r("good", 21) : a && a.choice === S ? r("close", 20) : "") +
            "</button>",
        )
        .join(""),
    );
    m(
      ".tools",
      '<button id="type">' +
        r("swap", 20) +
        M[e] +
        r("down", 14) +
        "</button>" +
        (a
          ? '<button class="speak" id="resume">' + (a.ok ? "答对了" : "看解析") + r("right", 18) + "</button>"
          : W(t, s.cue, e === 1 ? "重听" : "听诗句", "listen", e === 1 ? "again" : "on")) +
        '<button id="hint">' +
        r(a ? "book" : "hint", 21) +
        (a ? "读全诗" : "看提示") +
        "</button>",
    );
    i("#type").setAttribute("aria-label", "切换玩法，当前" + M[e]);
    !a && e === 1 && i("#view").classList.add("listening");
    J();
    Ot();
  }
  function v(t, e, s = "", n = "", a = "") {
    L();
    b = -1;
    j.hidden && (X = document.activeElement);
    j.hidden = false;
    document.body.classList.add("locked");
    ot.className = s;
    ot.innerHTML =
      '<div class="dialogTop">' +
      (a ? '<button id="' + a + '" class="round" aria-label="返回">' + r("left", 18) + "</button>" : "") +
      '<h3 id="heading">' +
      t +
      '</h3><button id="close" class="round" aria-label="关闭">' +
      r("close", 19) +
      '</button></div><div class="sheet">' +
      e +
      "</div>" +
      n;
    i("#close").focus({
      preventScroll: true,
    });
    J();
  }
  function q() {
    L();
    b = -1;
    !j.hidden &&
      ((j.hidden = true),
      ot.replaceChildren(),
      document.body.classList.remove("locked"),
      X != null &&
        X.isConnected &&
        X.focus({
          preventScroll: true,
        }));
  }
  function y(t, e = o.m) {
    q();
    c = null;
    o.n = t;
    o.m = e;
    N();
    et();
  }
  function lt(t, e = o.m) {
    const s = D(t).find((n) => !o.ans[l(n, e)]);
    y(s ?? t * 6, e);
    s == null && xt();
  }
  function Xt() {
    if (c) {
      if (A()) {
        const t = Object.keys(o.wrong).map(Number);
        Ut(t.find((e) => e !== l()) ?? t[0]);
      } else y(o.n);
      return;
    }
    if (Z() === 6) {
      xt();
      return;
    }
    for (let t = 1; t <= 6; t++) {
      const e = R() * 6 + (((p() % 6) + t) % 6);
      if (!o.ans[l(e)]) {
        y(e);
        return;
      }
    }
  }
  function kt(t) {
    if (V()) {
      K();
      return;
    }
    const e = pt(),
      s = e.right === t,
      n = {
        ok: s,
        choice: t,
      };
    o.tries++;
    c ? (c.answer = n) : (o.ans[l()] = n);
    s ? delete o.wrong[l()] : (o.wrong[l()] = Date.now());
    N();
    et();
    K();
    B(s ? "seal" : "retry");
  }
  function K() {
    const t = pt(),
      e = V(),
      s = ct(),
      n = p(),
      a = f(),
      d = e.ok ? (c ? "这次答对了！" : "答对了！") : "再学一遍",
      u = c ? (A() ? "继续重练" : "返回闯关") : Z() === 6 ? "查看成绩" : "下一题",
      Q =
        '<div class="verdict ' +
        (e.ok ? "right" : "wrong") +
        '">' +
        r(e.ok ? "good" : "close", 20) +
        "<span>" +
        (e.ok
          ? H[t.right] + " · " + t.opts[t.right]
          : "你选了 " + H[e.choice] + "，正确答案是 " + H[t.right] + " · " + t.opts[t.right]) +
        "</span></div>" +
        '<div class="poemIntro"><img src="' +
        O(n, true) +
        '" alt=""><div><h4>' +
        s.title +
        "</h4><span>" +
        s.era +
        " · " +
        s.author +
        '</span></div></div><div class="verseFocus"><span>' +
        w(n, s.cue) +
        "</span><span>" +
        w(n, s.cue + 1) +
        '</span></div><div class="explain"><b>识诗线索</b><p>' +
        s.why +
        "</p></div>" +
        (e.ok
          ? ""
          : '<p class="smallnote">' +
            (o.wrong[l()] ? "已记入错题本，重练答对后会移出。" : "已经重练答对，已移出错题本。") +
            "</p>");
    v(
      d,
      Q,
      "judgement",
      '<div class="actions"><button id="read">' +
        r("book", 19) +
        '读全诗</button><button class="mainBtn" id="advance">' +
        u +
        r("next", 19) +
        "</button></div>",
    );
  }
  function xt() {
    const t = Rt(),
      e = R(),
      s = f(),
      n = E(6).every((u) => Z(u) === 6),
      a = D()
        .map((u) => {
          var k;
          return (
            '<button class="reportRow" data-goto="' +
            u +
            '">' +
            r((k = o.ans[l(u)]) != null && k.ok ? "good" : "close", 22) +
            "<span>" +
            h[u].title +
            "</span>" +
            r("right", 16) +
            "</button>"
          );
        })
        .join(""),
      d = t === 6 ? "六题全对！" : t >= 4 ? "再接再厉！" : "温故知新";
    v(
      "第" + I[e] + "关 · " + M[s],
      '<div class="award">' +
        r("crown", 40) +
        "<h4>" +
        d +
        "</h4><p>本关答对 <strong>" +
        t +
        '</strong> / 6 题</p></div><div class="reportList">' +
        a +
        "</div>",
      "summary",
      '<div class="actions"><button id="restart">本关重玩</button><button id="continue" class="mainBtn">' +
        (n ? "换个玩法" : "下一关") +
        r("right", 17) +
        "</button></div>",
    );
    B(t === 6 ? "crown" : "qin2");
  }
  function st() {
    const t = E(6)
      .map((e) => {
        const s = Z(e, o.m),
          n = Rt(e, o.m);
        return (
          '<button class="entry" data-select="' +
          e +
          '"><img src="' +
          O(6 * e, true) +
          '" loading="lazy" alt=""><span><b>第' +
          I[e] +
          "关　" +
          dt[e] +
          "</b><small>" +
          (s === 6 ? "已完成 · 答对 " + n + " 题" : s ? "已答 " + s + " / 6 题" : "共 6 题") +
          "</small></span>" +
          r(s === 6 ? "star" : "right", 19) +
          "</button>"
        );
      })
      .join("");
    v(
      "选择关卡",
      '<div class="intro">当前玩法 · ' +
        M[o.m] +
        "　已答 " +
        rt.filter((e) => o.ans[l(e, o.m)]).length +
        " / 36 题</div>" +
        t,
      "levels",
      '<div class="actions"><button id="modes">' +
        r("swap", 18) +
        '换玩法</button><button class="mainBtn" id="mine">我的成绩</button></div>',
    );
  }
  function nt() {
    v(
      "选择玩法",
      M.map(
        (t, e) =>
          '<button class="entry typeRow ' +
          (e === f() ? "chosen" : "") +
          '" data-mode="' +
          e +
          '"><i>' +
          r(wt[e], 25) +
          "</i><span><b>" +
          t +
          "</b><small>" +
          jt[e] +
          "</small></span>" +
          r(e === f() ? "good" : "right", 17) +
          "</button>",
      ).join("") + '<div class="intro">五种玩法分别记录进度。每关 6 题，可随时切换。</div>',
      "modes",
    );
  }
  function Ht() {
    const t = M.map((e, s) => {
      const n = rt.filter((d) => o.ans[l(d, s)]).length,
        a = rt.filter((d) => {
          var u;
          return (u = o.ans[l(d, s)]) == null ? undefined : u.ok;
        }).length;
      return (
        '<button class="entry typeRow" data-mode="' +
        s +
        '"><i>' +
        r(wt[s]) +
        "</i><span><b>" +
        e +
        "</b><small>已答 " +
        n +
        " / 36 · 答对 " +
        a +
        " 题</small></span>" +
        r("right", 17) +
        "</button>"
      );
    }).join("");
    v(
      "我的成绩",
      '<p class="intro">累计作答 ' +
        o.tries +
        " 次，待复习 " +
        A() +
        " 题</p>" +
        t +
        '<p class="smallnote">成绩保存在本机。重练移除错题，保留闯关原成绩。</p>',
      "stats",
      "",
      "returnLevels",
    );
  }
  function Gt() {
    const t = Object.keys(o.wrong).sort((s, n) => o.wrong[n] - o.wrong[s]),
      e = t.length
        ? '<p class="intro">选择一道错题重练，答对后自动移出。</p>' +
          t
            .map((s) => {
              const n = s % 36,
                a = Math.floor(s / 36);
              return (
                '<button class="entry" data-retry="' +
                s +
                '"><img loading="lazy" src="' +
                O(n, true) +
                '" alt=""><span><b>第' +
                I[_(n)] +
                "关 · 第 " +
                ((n % 6) + 1) +
                " 题</b><small>" +
                M[a] +
                "</small></span><strong>重练</strong></button>"
              );
            })
            .join("")
        : '<div class="empty">' +
          r("book", 49) +
          "<h4>暂时没有错题</h4><p>答错的题会放在这里，随时回来练一练。</p></div>";
    v("错题本 · " + t.length + " 题", e, "mistakes");
  }
  function Ut(t) {
    q();
    const e = t % 36,
      s = Math.floor(t / 36),
      n = Mt(e, s),
      a = G(n);
    c = {
      n: e,
      m: s,
      q: {
        opts: a,
        right: a.indexOf(n[0]),
      },
    };
    et();
  }
  function Pt() {
    if (V()) {
      mt(p(), "");
      return;
    }
    const t = ct(),
      e = f(),
      s =
        e === 3
          ? "他是" + t.era + "代诗人，姓“" + t.author[0] + "”。"
          : e === 4
            ? "下一句共有 " + C(w(p(), t.cue + 1)).length + " 个字，先从画面想一想。"
            : e === 1
              ? "你听到的是“" + C(w(p(), t.cue)) + "”。"
              : "";
    v(
      "寻诗小提示",
      '<p class="tipline">' + s + t.hint + "</p>" + W(p(), t.cue, "听诗句"),
      "hints",
      '<div class="actions"><button class="mainBtn" id="backToGame">我来猜一猜</button></div>',
    );
  }
  function gt(t = true) {
    t && ((T = ""), (P = -1), (it = 0));
    v(
      "古诗集",
      '<div class="search"><input id="query" type="search" placeholder="搜索诗名、诗人或诗句" aria-label="搜索诗名、诗人或诗句"><select id="scope" aria-label="按关卡筛选"><option value="-1">全部</option>' +
        dt.map((e, s) => '<option value="' + s + '">第' + I[s] + "关</option>").join("") +
        '</select></div><div id="results"></div>',
      "library",
    );
    i("#query").value = T;
    i("#scope").value = P;
    ht();
    i(".sheet").scrollTop = it;
  }
  function ht() {
    const t = T.trim().replace(/[《》，。？！\s]/g, ""),
      e = h
        .map((s, n) =>
          (P !== -1 && P !== _(n)) ||
          !(s.title + s.era + s.author + s.verses.map((a) => C(a[0])).join("")).includes(t)
            ? ""
            : '<button data-card="' +
              n +
              '" class="entry"><img loading="lazy" src="' +
              O(n, true) +
              '" alt=""><span><b>' +
              s.title +
              "</b><small>" +
              s.era +
              " · " +
              s.author +
              "</small></span>" +
              r("right", 17) +
              "</button>",
        )
        .join("");
    m("#results", e || '<div class="empty">没找到这首诗，试试别的关键词。</div>');
    i(".sheet").scrollTop = 0;
  }
  function Lt() {
    const t = h[b];
    m(
      ".poemText",
      t.verses
        .map(([e, s, n], a) => {
          const d = n.split(" "),
            u = o.py
              ? Array.from(e, (k, Q) =>
                  d[Q] === "-"
                    ? '<span class="punct">' + k + "</span>"
                    : '<span class="syll"><i>' + d[Q] + "</i>" + k + "</span>",
                ).join("")
              : e;
          return (
            '<button aria-label="朗读' + e + '" data-read="' + ut(b, a) + '" class="verse">' + u + "</button>"
          );
        })
        .join(""),
    );
    i("#ruby").setAttribute("aria-pressed", o.py);
    i("#ruby").textContent = o.py ? "隐藏注音" : "显示注音";
    J();
  }
  function mt(t, e = "") {
    const s = h[t];
    v(
      "赏读全诗",
      '<div class="readingHead"><h4>' +
        s.title +
        "</h4><span>" +
        s.era +
        " · " +
        s.author +
        '</span></div><div class="poemText"></div><p class="smallnote">点击任意一句，听单句朗读</p><div class="explain"><b>识诗线索</b><p>' +
        s.why +
        "</p></div>",
      "reading",
      '<div class="actions"><button id="ruby"></button>' + W(t, -1, "整首朗读", "full") + "</div>",
      e,
    );
    b = t;
    Lt();
  }
  const at = {
    levels: st,
    book: () => gt(true),
    mistakes: Gt,
    returnLevels: st,
    modes: nt,
    type: nt,
    mine: Ht,
    effects() {
      o.sound = !o.sound;
      z.pause();
      Et();
      N();
      tt(o.sound ? "音效已开启" : "音效已关闭，仍可听诗");
      B("tap");
    },
    stage() {
      c ? y(o.n) : st();
    },
    hint: Pt,
    close: q,
    backToGame: q,
    advance: Xt,
    resume: K,
    returnResult: K,
    returnBook: () => gt(false),
    read: () => mt(p(), "returnResult"),
    ruby() {
      o.py = !o.py;
      N();
      Lt();
    },
    zoom() {
      v("细看诗画", '<img src="' + O(p()) + '" alt="诗意图放大版">', "zoom");
    },
    restart() {
      for (const t of D()) (delete o.ans[l(t)], delete o.shuffles[l(t)]);
      y(R() * 6);
    },
    continue() {
      const t = E(6)
        .map((e) => (R() + 1 + e) % 6)
        .find((e) => Z(e) < 6);
      t == null ? nt() : lt(t);
    },
  };
  document.addEventListener("click", (t) => {
    var n;
    if (t.target === j) {
      q();
      return;
    }
    const e = t.target.closest("button");
    if (!e || e.disabled) return;
    const s = e.dataset;
    if (s.read != null) {
      qt(s.read);
      return;
    }
    if (s.opt != null) {
      kt(+s.opt);
      return;
    }
    if (s.step != null) {
      y(+s.step);
      V() ? K() : B("tap");
      return;
    }
    if (s.select != null) {
      lt(+s.select);
      return;
    }
    if (s.mode != null) {
      const a = +s.mode,
        d = p();
      o.ans[l(d, a)] ? lt(_(d), a) : y(d, a);
      B("travel");
      return;
    }
    if (s.retry != null) {
      Ut(+s.retry);
      return;
    }
    if (s.card != null) {
      it = i(".sheet").scrollTop;
      mt(+s.card, "returnBook");
      return;
    }
    if (s.goto != null) {
      y(+s.goto);
      K();
      return;
    }
    ["hint", "zoom", "levels", "book", "mistakes", "type"].includes(e.id) && B("tap");
    (n = at[e.id]) == null || n.call(at);
  });
  document.addEventListener("input", (t) => {
    t.target.id === "query" && ((T = t.target.value), ht());
  });
  document.addEventListener("change", (t) => {
    t.target.id === "scope" && ((P = +t.target.value), ht());
  });
  document.addEventListener("keydown", (t) => {
    if (j.hidden) {
      if (!t.altKey && !t.metaKey && !t.ctrlKey && /^[abcd1234]$/i.test(t.key)) {
        const e = H.indexOf(t.key.toUpperCase());
        kt(e >= 0 ? e : Number(t.key) - 1);
      }
      return;
    }
    if (t.key === "Escape") {
      q();
      return;
    }
    if (t.key === "Tab") {
      const e = F("#dialog button,#dialog input,#dialog select"),
        s = e.indexOf(document.activeElement);
      (s < 0 || (s === 0 && t.shiftKey) || (s === e.length - 1 && !t.shiftKey)) &&
        (t.preventDefault(), e[t.shiftKey ? e.length - 1 : 0].focus());
    }
  });
  m(
    ".lights",
    E(24)
      .map(
        (t) =>
          '<i style="left:' +
          ((t * 31) % 97) +
          "%;top:" +
          ((t * t * 13) % 93) +
          "%;animation-delay:-" +
          (t % 9) +
          "." +
          t +
          's"></i>',
      )
      .join(""),
  );
  et();
  Y || tt("当前浏览器无法保存进度");
})();
