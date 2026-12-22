(() => {
  const getById = (e) => document.getElementById(e),
    S = (e) => [...document.querySelectorAll(e)],
    Se = {
      book: "M12 6C9 3.6 5 3.7 2 4v15c4-.7 7-.4 10 1.5 3-1.9 6-2.2 10-1.5V4c-3-.3-7-.4-10 2v14",
      write: "M13 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M9 15l1-4 9-9 3 3-9 9-4 1Zm8-11 3 3",
      medal:
        "M4 9a8 8 0 1 0 16 0 8 8 0 0 0-16 0Zm3 6-2 7 7-3 7 3-2-7M12 5l1.3 2.5L16 8l-2 2 .5 2.5L12 11l-2.5 1.5L10 10 8 8l2.7-.5Z",
      flag: "M5 22V3m0 1c6-5 9 4 16-1v11c-7 5-10-4-16 1",
      sound: "M3 9h4l5-5v16l-5-5H3ZM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3ZM16 9l6 6M22 9l-6 6",
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 4.4 2.6c-1 .6-1.4 1-1.4 2.2M12 17v.1",
      play: "M6 4.7a1.1 1.1 0 0 1 1.6-1L20 11a1.2 1.2 0 0 1 0 2L7.6 20.3A1.1 1.1 0 0 1 6 19.3Z",
      pause: "M6 5h3v14H6ZM15 5h3v14h-3Z",
      tick: "M4 12l5 5L20 6",
      cross: "M6 6l12 12M18 6 6 18",
      left: "m15 5-7 7 7 7",
      right: "m9 5 7 7-7 7",
      again: "M4 11a8 8 0 1 1 1 5M4 5v6h6",
      search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5",
      home: "M3 11l9-8 9 8v10h-6v-7H9v7H3Z",
      save: "M5 16v5h14v-5M12 3v13m-5-5 5 5 5-5",
      star: "m12 2 3.15 6.4 7.05 1.03-5.1 4.96 1.2 7.02-6.3-3.3-6.3 3.3 1.2-7.02-5.1-4.96L8.85 8.4Z",
    },
    p = (e) =>
      `<svg aria-hidden="true" class="i-${e}" viewBox="0 0 24 24" fill="${["star", "play", "pause"].includes(e) ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${e === "star" ? 1.4 : 1.95}" stroke-linecap="round" stroke-linejoin="round"><path d="${Se[e]}"/></svg>`;
  S("[data-i]").forEach((e) => (e.outerHTML = p(e.dataset.i)));
  const _ = (e) => e,
    fe = [
      [
        [
          "咏鹅",
          "唐·骆宾王",
          ["1A"],
          "goose",
          "0e7fc690666b",
          15.378,
          [
            ["鹅，鹅，鹅，", "é - é - é -"],
            ["曲项向天歌。", "qū xiàng xiàng tiān gē -"],
            ["白毛浮绿水，", "bái máo fú lǜ shuǐ -"],
            ["红掌拨清波。", "hóng zhǎng bō qīng bō -"],
          ],
        ],
        [
          "画",
          "佚名",
          ["1A"],
          "p13",
          "810db1fd0a94",
          11.145,
          [
            ["远看山有色，", "yuǎn kàn shān yǒu sè -"],
            ["近听水无声。", "jìn tīng shuǐ wú shēng -"],
            ["春去花还在，", "chūn qù huā hái zài -"],
            ["人来鸟不惊。", "rén lái niǎo bù jīng -"],
          ],
        ],
        [
          "悯农（其二）",
          "唐·李绅",
          ["1A"],
          "p10",
          "e786d898fd55",
          14.368,
          [
            ["锄禾日当午，", "chú hé rì dāng wǔ -"],
            ["汗滴禾下土。", "hàn dī hé xià tǔ -"],
            ["谁知盘中餐，", "shuí zhī pán zhōng cān -"],
            ["粒粒皆辛苦。", "lì lì jiē xīn kǔ -"],
          ],
        ],
        [
          "江南",
          "汉乐府",
          ["1A"],
          "p01",
          "7935664df2a2",
          25.875,
          [
            ["江南可采莲，", "jiāng nán kě cǎi lián -"],
            ["莲叶何田田。", "lián yè hé tián tián -"],
            ["鱼戏莲叶间。", "yú xì lián yè jiān -"],
            ["鱼戏莲叶东，", "yú xì lián yè dōng -"],
            ["鱼戏莲叶西，", "yú xì lián yè xī -"],
            ["鱼戏莲叶南，", "yú xì lián yè nán -"],
            ["鱼戏莲叶北。", "yú xì lián yè běi -"],
          ],
        ],
        [
          "古朗月行（节选）",
          "唐·李白",
          ["1A"],
          "p04",
          "029424f6dfc5",
          16.871,
          [
            ["小时不识月，", "xiǎo shí bù shí yuè -"],
            ["呼作白玉盘。", "hū zuò bái yù pán -"],
            ["又疑瑶台镜，", "yòu yí yáo tái jìng -"],
            ["飞在青云端。", "fēi zài qīng yún duān -"],
          ],
        ],
        [
          "风",
          "唐·李峤",
          ["1A"],
          "t21",
          "761b0bd12bd1",
          13.785,
          [
            ["解落三秋叶，", "jiě luò sān qiū yè -"],
            ["能开二月花。", "néng kāi èr yuè huā -"],
            ["过江千尺浪，", "guò jiāng qiān chǐ làng -"],
            ["入竹万竿斜。", "rù zhú wàn gān xié -"],
          ],
        ],
        [
          "春晓",
          "唐·孟浩然",
          ["1B"],
          "t01",
          "67762dd3ca61",
          15.916,
          [
            ["春眠不觉晓，", "chūn mián bù jué xiǎo -"],
            ["处处闻啼鸟。", "chù chù wén tí niǎo -"],
            ["夜来风雨声，", "yè lái fēng yǔ shēng -"],
            ["花落知多少。", "huā luò zhī duō shǎo -"],
          ],
        ],
        [
          "寻隐者不遇",
          "唐·贾岛",
          ["1B"],
          "t13",
          "86a8ae9c4683",
          15.849,
          [
            ["松下问童子，", "sōng xià wèn tóng zǐ -"],
            ["言师采药去。", "yán shī cǎi yào qù -"],
            ["只在此山中，", "zhǐ zài cǐ shān zhōng -"],
            ["云深不知处。", "yún shēn bù zhī chù -"],
          ],
        ],
        [
          "赠汪伦",
          "唐·李白",
          ["1B"],
          "t05",
          "d99bdeed608c",
          16.106,
          [
            ["李白乘舟将欲行，", "lǐ bái chéng zhōu jiāng yù xíng -"],
            ["忽闻岸上踏歌声。", "hū wén àn shàng tà gē shēng -"],
            ["桃花潭水深千尺，", "táo huā tán shuǐ shēn qiān chǐ -"],
            ["不及汪伦送我情。", "bù jí wāng lún sòng wǒ qíng -"],
          ],
        ],
        [
          "静夜思",
          "唐·李白",
          ["1B"],
          "t00",
          "a45c910c0562",
          16.36,
          [
            ["床前明月光，", "chuáng qián míng yuè guāng -"],
            ["疑是地上霜。", "yí shì dì shàng shuāng -"],
            ["举头望明月，", "jǔ tóu wàng míng yuè -"],
            ["低头思故乡。", "dī tóu sī gù xiāng -"],
          ],
        ],
        [
          "池上",
          "唐·白居易",
          ["1B"],
          "t07",
          "7d3e03c6fb75",
          13.506,
          [
            ["小娃撑小艇，", "xiǎo wá chēng xiǎo tǐng -"],
            ["偷采白莲回。", "tōu cǎi bái lián huí -"],
            ["不解藏踪迹，", "bù jiě cáng zōng jì -"],
            ["浮萍一道开。", "fú píng yí dào kāi -"],
          ],
        ],
        [
          "小池",
          "宋·杨万里",
          ["1B"],
          "t15",
          "7b69a788ed8f",
          16.125,
          [
            ["泉眼无声惜细流，", "quán yǎn wú shēng xī xì liú -"],
            ["树阴照水爱晴柔。", "shù yīn zhào shuǐ ài qíng róu -"],
            ["小荷才露尖尖角，", "xiǎo hé cái lù jiān jiān jiǎo -"],
            ["早有蜻蜓立上头。", "zǎo yǒu qīng tíng lì shàng tóu -"],
          ],
        ],
        [
          "画鸡",
          "明·唐寅",
          ["1B"],
          "t19",
          "a55a6b0f0032",
          16.25,
          [
            ["头上红冠不用裁，", "tóu shàng hóng guān bù yòng cái -"],
            ["满身雪白走将来。", "mǎn shēn xuě bái zǒu jiāng lái -"],
            ["平生不敢轻言语，", "píng shēng bù gǎn qīng yán yǔ -"],
            ["一叫千门万户开。", "yí jiào qiān mén wàn hù kāi -"],
          ],
        ],
        [
          "梅花",
          "宋·王安石",
          ["2A"],
          "t18",
          "f6fca9f3badc",
          13.617,
          [
            ["墙角数枝梅，", "qiáng jiǎo shù zhī méi -"],
            ["凌寒独自开。", "líng hán dú zì kāi -"],
            ["遥知不是雪，", "yáo zhī bú shì xuě -"],
            ["为有暗香来。", "wèi yǒu àn xiāng lái -"],
          ],
        ],
        [
          "小儿垂钓",
          "唐·胡令能",
          ["2A"],
          "t17",
          "824c703334d1",
          16.817,
          [
            ["蓬头稚子学垂纶，", "péng tóu zhì zǐ xué chuí lún -"],
            ["侧坐莓苔草映身。", "cè zuò méi tái cǎo yìng shēn -"],
            ["路人借问遥招手，", "lù rén jiè wèn yáo zhāo shǒu -"],
            ["怕得鱼惊不应人。", "pà dé yú jīng bù yìng rén -"],
          ],
        ],
        [
          "登鹳雀楼",
          "唐·王之涣",
          ["2A"],
          "t03",
          "a6c31e06ac94",
          14.776,
          [
            ["白日依山尽，", "bái rì yī shān jìn -"],
            ["黄河入海流。", "huáng hé rù hǎi liú -"],
            ["欲穷千里目，", "yù qióng qiān lǐ mù -"],
            ["更上一层楼。", "gèng shàng yì céng lóu -"],
          ],
        ],
        [
          "望庐山瀑布",
          "唐·李白",
          ["2A"],
          "t04",
          "55e96e69d9de",
          16.707,
          [
            ["日照香炉生紫烟，", "rì zhào xiāng lú shēng zǐ yān -"],
            ["遥看瀑布挂前川。", "yáo kàn pù bù guà qián chuān -"],
            ["飞流直下三千尺，", "fēi liú zhí xià sān qiān chǐ -"],
            ["疑是银河落九天。", "yí shì yín hé luò jiǔ tiān -"],
          ],
        ],
        [
          "江雪",
          "唐·柳宗元",
          ["2A"],
          "t08",
          "2314c5093e03",
          14.389,
          [
            ["千山鸟飞绝，", "qiān shān niǎo fēi jué -"],
            ["万径人踪灭。", "wàn jìng rén zōng miè -"],
            ["孤舟蓑笠翁，", "gū zhōu suō lì wēng -"],
            ["独钓寒江雪。", "dú diào hán jiāng xuě -"],
          ],
        ],
        [
          "敕勒歌",
          "北朝民歌",
          ["2A"],
          "p10",
          "3ff3ccaebf30",
          16.454,
          [
            ["敕勒川，", "chì lè chuān -"],
            ["阴山下，", "yīn shān xià -"],
            ["天似穹庐，", "tiān sì qióng lú -"],
            ["笼盖四野。", "lǒng gài sì yě -"],
            ["天苍苍，", "tiān cāng cāng -"],
            ["野茫茫，", "yě máng máng -"],
            ["风吹草低见牛羊。", "fēng chuī cǎo dī xiàn niú yáng -"],
          ],
        ],
        [
          "夜宿山寺",
          "唐·李白",
          ["2A"],
          "t11",
          "7131cea1329f",
          14.186,
          [
            ["危楼高百尺，", "wēi lóu gāo bǎi chǐ -"],
            ["手可摘星辰。", "shǒu kě zhāi xīng chén -"],
            ["不敢高声语，", "bù gǎn gāo shēng yǔ -"],
            ["恐惊天上人。", "kǒng jīng tiān shàng rén -"],
          ],
        ],
        [
          "咏柳",
          "唐·贺知章",
          ["2B"],
          "t02",
          "89effd2f35f0",
          17.595,
          [
            ["碧玉妆成一树高，", "bì yù zhuāng chéng yí shù gāo -"],
            ["万条垂下绿丝绦。", "wàn tiáo chuí xià lǜ sī tāo -"],
            ["不知细叶谁裁出，", "bù zhī xì yè shuí cái chū -"],
            ["二月春风似剪刀。", "èr yuè chūn fēng sì jiǎn dāo -"],
          ],
        ],
        [
          "村居",
          "清·高鼎",
          ["2B"],
          "p08",
          "413861f48ed2",
          16.231,
          [
            ["草长莺飞二月天，", "cǎo zhǎng yīng fēi èr yuè tiān -"],
            ["拂堤杨柳醉春烟。", "fú dī yáng liǔ zuì chūn yān -"],
            ["儿童散学归来早，", "ér tóng sàn xué guī lái zǎo -"],
            ["忙趁东风放纸鸢。", "máng chèn dōng fēng fàng zhǐ yuān -"],
          ],
        ],
        [
          "赋得古原草送别（节选）",
          "唐·白居易",
          ["2B"],
          "p10",
          "585c2954f159",
          17.417,
          [
            ["离离原上草，", "lí lí yuán shàng cǎo -"],
            ["一岁一枯荣。", "yí suì yì kū róng -"],
            ["野火烧不尽，", "yě huǒ shāo bù jìn -"],
            ["春风吹又生。", "chūn fēng chuī yòu shēng -"],
          ],
        ],
        [
          "绝句",
          "唐·杜甫",
          ["2B"],
          "t06",
          "1fc4260207df",
          16.558,
          [
            ["两个黄鹂鸣翠柳，", "liǎng gè huáng lí míng cuì liǔ -"],
            ["一行白鹭上青天。", "yì háng bái lù shàng qīng tiān -"],
            ["窗含西岭千秋雪，", "chuāng hán xī lǐng qiān qiū xuě -"],
            ["门泊东吴万里船。", "mén bó dōng wú wàn lǐ chuán -"],
          ],
        ],
        [
          "晓出净慈寺送林子方",
          "宋·杨万里",
          ["2B"],
          "p01",
          "cd6f7215ab00",
          18.465,
          [
            ["毕竟西湖六月中，", "bì jìng xī hú liù yuè zhōng -"],
            ["风光不与四时同。", "fēng guāng bù yǔ sì shí tóng -"],
            ["接天莲叶无穷碧，", "jiē tiān lián yè wú qióng bì -"],
            ["映日荷花别样红。", "yìng rì hé huā bié yàng hóng -"],
          ],
        ],
        [
          "悯农（其一）",
          "唐·李绅",
          ["2B"],
          "p10",
          "83bcc83594fc",
          15.436,
          [
            ["春种一粒粟，", "chūn zhòng yí lì sù -"],
            ["秋收万颗子。", "qiū shōu wàn kē zǐ -"],
            ["四海无闲田，", "sì hǎi wú xián tián -"],
            ["农夫犹饿死。", "nóng fū yóu è sǐ -"],
          ],
        ],
        [
          "江上渔者",
          "宋·范仲淹",
          ["2B", "6B"],
          "p11",
          "1b2dd65bac78",
          13.942,
          [
            ["江上往来人，", "jiāng shàng wǎng lái rén -"],
            ["但爱鲈鱼美。", "dàn ài lú yú měi -"],
            ["君看一叶舟，", "jūn kàn yí yè zhōu -"],
            ["出没风波里。", "chū mò fēng bō lǐ -"],
          ],
        ],
        [
          "所见",
          "清·袁枚",
          ["3A"],
          "t22",
          "954d157367ba",
          15.16,
          [
            ["牧童骑黄牛，", "mù tóng qí huáng niú -"],
            ["歌声振林樾。", "gē shēng zhèn lín yuè -"],
            ["意欲捕鸣蝉，", "yì yù bǔ míng chán -"],
            ["忽然闭口立。", "hū rán bì kǒu lì -"],
          ],
        ],
        [
          "望洞庭",
          "唐·刘禹锡",
          ["3A"],
          "p04",
          "4ec4ac1fcf86",
          17.578,
          [
            ["湖光秋月两相和，", "hú guāng qiū yuè liǎng xiāng hé -"],
            ["潭面无风镜未磨。", "tán miàn wú fēng jìng wèi mó -"],
            ["遥望洞庭山水翠，", "yáo wàng dòng tíng shān shuǐ cuì -"],
            ["白银盘里一青螺。", "bái yín pán lǐ yì qīng luó -"],
          ],
        ],
        [
          "山行",
          "唐·杜牧",
          ["3A"],
          "t10",
          "0f979a07a88d",
          17.07,
          [
            ["远上寒山石径斜，", "yuǎn shàng hán shān shí jìng xié -"],
            ["白云生处有人家。", "bái yún shēng chù yǒu rén jiā -"],
            ["停车坐爱枫林晚，", "tíng chē zuò ài fēng lín wǎn -"],
            ["霜叶红于二月花。", "shuāng yè hóng yú èr yuè huā -"],
          ],
        ],
        [
          "夜书所见",
          "宋·叶绍翁",
          ["3A"],
          "p09",
          "fec109a9c767",
          19.481,
          [
            ["萧萧梧叶送寒声，", "xiāo xiāo wú yè sòng hán shēng -"],
            ["江上秋风动客情。", "jiāng shàng qiū fēng dòng kè qíng -"],
            ["知有儿童挑促织，", "zhī yǒu ér tóng tiǎo cù zhī -"],
            ["夜深篱落一灯明。", "yè shēn lí luò yì dēng míng -"],
          ],
        ],
        [
          "舟夜书所见",
          "清·查慎行",
          ["3A"],
          "t09",
          "3abf7d116f22",
          14.64,
          [
            ["月黑见渔灯，", "yuè hēi jiàn yú dēng -"],
            ["孤光一点萤。", "gū guāng yì diǎn yíng -"],
            ["微微风簇浪，", "wēi wēi fēng cù làng -"],
            ["散作满河星。", "sàn zuò mǎn hé xīng -"],
          ],
        ],
        [
          "早发白帝城",
          "唐·李白",
          ["3A"],
          "p13",
          "ea53b62f376a",
          17.798,
          [
            ["朝辞白帝彩云间，", "zhāo cí bái dì cǎi yún jiān -"],
            ["千里江陵一日还。", "qiān lǐ jiāng líng yí rì huán -"],
            ["两岸猿声啼不住，", "liǎng àn yuán shēng tí bú zhù -"],
            ["轻舟已过万重山。", "qīng zhōu yǐ guò wàn chóng shān -"],
          ],
        ],
        [
          "鹿柴",
          "唐·王维",
          ["3A"],
          "t13",
          "5d42e01dce69",
          14.404,
          [
            ["空山不见人，", "kōng shān bú jiàn rén -"],
            ["但闻人语响。", "dàn wén rén yǔ xiǎng -"],
            ["返景入深林，", "fǎn jǐng rù shēn lín -"],
            ["复照青苔上。", "fù zhào qīng tái shàng -"],
          ],
        ],
        [
          "望天门山",
          "唐·李白",
          ["3A"],
          "p13",
          "0ae05427d82b",
          16.786,
          [
            ["天门中断楚江开，", "tiān mén zhōng duàn chǔ jiāng kāi -"],
            ["碧水东流至此回。", "bì shuǐ dōng liú zhì cǐ huí -"],
            ["两岸青山相对出，", "liǎng àn qīng shān xiāng duì chū -"],
            ["孤帆一片日边来。", "gū fān yí piàn rì biān lái -"],
          ],
        ],
        [
          "饮湖上初晴后雨",
          "宋·苏轼",
          ["3A"],
          "t14",
          "8061f38c4c95",
          17.814,
          [
            ["水光潋滟晴方好，", "shuǐ guāng liàn yàn qíng fāng hǎo -"],
            ["山色空蒙雨亦奇。", "shān sè kōng méng yǔ yì qí -"],
            ["欲把西湖比西子，", "yù bǎ xī hú bǐ xī zǐ -"],
            ["淡妆浓抹总相宜。", "dàn zhuāng nóng mǒ zǒng xiāng yí -"],
          ],
        ],
        [
          "采莲曲",
          "唐·王昌龄",
          ["3A"],
          "p01",
          "dd4d8914984c",
          20.5,
          [
            ["荷叶罗裙一色裁，", "hé yè luó qún yí sè cái -"],
            ["芙蓉向脸两边开。", "fú róng xiàng liǎn liǎng biān kāi -"],
            ["乱入池中看不见，", "luàn rù chí zhōng kàn bú jiàn -"],
            ["闻歌始觉有人来。", "wén gē shǐ jué yǒu rén lái -"],
          ],
        ],
        [
          "绝句",
          "唐·杜甫",
          ["3B"],
          "p00",
          "c45b2299a711",
          16.22,
          [
            ["迟日江山丽，", "chí rì jiāng shān lì -"],
            ["春风花草香。", "chūn fēng huā cǎo xiāng -"],
            ["泥融飞燕子，", "ní róng fēi yàn zi -"],
            ["沙暖睡鸳鸯。", "shā nuǎn shuì yuān yāng -"],
          ],
        ],
        [
          "惠崇春江晚景",
          "宋·苏轼",
          ["3B"],
          "t06",
          "23a1c6659be1",
          17.612,
          [
            ["竹外桃花三两枝，", "zhú wài táo huā sān liǎng zhī -"],
            ["春江水暖鸭先知。", "chūn jiāng shuǐ nuǎn yā xiān zhī -"],
            ["蒌蒿满地芦芽短，", "lóu hāo mǎn dì lú yá duǎn -"],
            ["正是河豚欲上时。", "zhèng shì hé tún yù shàng shí -"],
          ],
        ],
        [
          "三衢道中",
          "宋·曾几",
          ["3B"],
          "t06",
          "42661c9b4168",
          16.984,
          [
            ["梅子黄时日日晴，", "méi zi huáng shí rì rì qíng -"],
            ["小溪泛尽却山行。", "xiǎo xī fàn jìn què shān xíng -"],
            ["绿阴不减来时路，", "lǜ yīn bù jiǎn lái shí lù -"],
            ["添得黄鹂四五声。", "tiān dé huáng lí sì wǔ shēng -"],
          ],
        ],
        [
          "忆江南",
          "唐·白居易",
          ["3B"],
          "p00",
          "f01e3cb3204b",
          17.069,
          [
            ["江南好，", "jiāng nán hǎo -"],
            ["风景旧曾谙。", "fēng jǐng jiù céng ān -"],
            ["日出江花红胜火，", "rì chū jiāng huā hóng shèng huǒ -"],
            ["春来江水绿如蓝。", "chūn lái jiāng shuǐ lǜ rú lán -"],
            ["能不忆江南？", "néng bù yì jiāng nán -"],
          ],
        ],
        [
          "滁州西涧",
          "唐·韦应物",
          ["3B"],
          "t14",
          "2862ea603ed6",
          16.862,
          [
            ["独怜幽草涧边生，", "dú lián yōu cǎo jiàn biān shēng -"],
            ["上有黄鹂深树鸣。", "shàng yǒu huáng lí shēn shù míng -"],
            ["春潮带雨晚来急，", "chūn cháo dài yǔ wǎn lái jí -"],
            ["野渡无人舟自横。", "yě dù wú rén zhōu zì héng -"],
          ],
        ],
        [
          "元日",
          "宋·王安石",
          ["3B"],
          "t12",
          "43365b055676",
          15.908,
          [
            ["爆竹声中一岁除，", "bào zhú shēng zhōng yí suì chú -"],
            ["春风送暖入屠苏。", "chūn fēng sòng nuǎn rù tú sū -"],
            ["千门万户曈曈日，", "qiān mén wàn hù tóng tóng rì -"],
            ["总把新桃换旧符。", "zǒng bǎ xīn táo huàn jiù fú -"],
          ],
        ],
        [
          "清明",
          "唐·杜牧",
          ["3B"],
          "t14",
          "836161bd2756",
          16.922,
          [
            ["清明时节雨纷纷，", "qīng míng shí jié yǔ fēn fēn -"],
            ["路上行人欲断魂。", "lù shàng xíng rén yù duàn hún -"],
            ["借问酒家何处有？", "jiè wèn jiǔ jiā hé chù yǒu -"],
            ["牧童遥指杏花村。", "mù tóng yáo zhǐ xìng huā cūn -"],
          ],
        ],
        [
          "九月九日忆山东兄弟",
          "唐·王维",
          ["3B"],
          "p02",
          "1bc7b73055a1",
          16.598,
          [
            ["独在异乡为异客，", "dú zài yì xiāng wéi yì kè -"],
            ["每逢佳节倍思亲。", "měi féng jiā jié bèi sī qīn -"],
            ["遥知兄弟登高处，", "yáo zhī xiōng dì dēng gāo chù -"],
            ["遍插茱萸少一人。", "biàn chā zhū yú shǎo yì rén -"],
          ],
        ],
        [
          "大林寺桃花",
          "唐·白居易",
          ["3B"],
          "p00",
          "92cfbed1eda6",
          16.124,
          [
            ["人间四月芳菲尽，", "rén jiān sì yuè fāng fēi jìn -"],
            ["山寺桃花始盛开。", "shān sì táo huā shǐ shèng kāi -"],
            ["长恨春归无觅处，", "cháng hèn chūn guī wú mì chù -"],
            ["不知转入此中来。", "bù zhī zhuǎn rù cǐ zhōng lái -"],
          ],
        ],
        [
          "赠刘景文",
          "宋·苏轼",
          ["4A"],
          "p06",
          "760033d3a55b",
          17.485,
          [
            ["荷尽已无擎雨盖，", "hé jìn yǐ wú qíng yǔ gài -"],
            ["菊残犹有傲霜枝。", "jú cán yóu yǒu ào shuāng zhī -"],
            ["一年好景君须记，", "yì nián hǎo jǐng jūn xū jì -"],
            ["最是橙黄橘绿时。", "zuì shì chéng huáng jú lǜ shí -"],
          ],
        ],
        [
          "暮江吟",
          "唐·白居易",
          ["4A"],
          "t03",
          "18f68495319a",
          17.053,
          [
            ["一道残阳铺水中，", "yí dào cán yáng pū shuǐ zhōng -"],
            ["半江瑟瑟半江红。", "bàn jiāng sè sè bàn jiāng hóng -"],
            ["可怜九月初三夜，", "kě lián jiǔ yuè chū sān yè -"],
            ["露似真珠月似弓。", "lù sì zhēn zhū yuè sì gōng -"],
          ],
        ],
        [
          "题西林壁",
          "宋·苏轼",
          ["4A"],
          "t13",
          "bcebdf3be36e",
          16.054,
          [
            ["横看成岭侧成峰，", "héng kàn chéng lǐng cè chéng fēng -"],
            ["远近高低各不同。", "yuǎn jìn gāo dī gè bù tóng -"],
            ["不识庐山真面目，", "bù shí lú shān zhēn miàn mù -"],
            ["只缘身在此山中。", "zhǐ yuán shēn zài cǐ shān zhōng -"],
          ],
        ],
        [
          "雪梅",
          "宋·卢钺",
          ["4A"],
          "p03",
          "62fe9b2cd787",
          16.086,
          [
            ["梅雪争春未肯降，", "méi xuě zhēng chūn wèi kěn xiáng -"],
            ["骚人阁笔费评章。", "sāo rén gé bǐ fèi píng zhāng -"],
            ["梅须逊雪三分白，", "méi xū xùn xuě sān fēn bái -"],
            ["雪却输梅一段香。", "xuě què shū méi yí duàn xiāng -"],
          ],
        ],
        [
          "嫦娥",
          "唐·李商隐",
          ["4A"],
          "p04",
          "65c2a2e56d6c",
          16.95,
          [
            ["云母屏风烛影深，", "yún mǔ píng fēng zhú yǐng shēn -"],
            ["长河渐落晓星沉。", "cháng hé jiàn luò xiǎo xīng chén -"],
            ["嫦娥应悔偷灵药，", "cháng é yīng huǐ tōu líng yào -"],
            ["碧海青天夜夜心。", "bì hǎi qīng tiān yè yè xīn -"],
          ],
        ],
        [
          "黄鹤楼送孟浩然之广陵",
          "唐·李白",
          ["4A", "5B"],
          "t05",
          "8e199319dc3c",
          18.795,
          [
            ["故人西辞黄鹤楼，", "gù rén xī cí huáng hè lóu -"],
            ["烟花三月下扬州。", "yān huā sān yuè xià yáng zhōu -"],
            ["孤帆远影碧空尽，", "gū fān yuǎn yǐng bì kōng jìn -"],
            ["唯见长江天际流。", "wéi jiàn cháng jiāng tiān jì liú -"],
          ],
        ],
        [
          "凉州词",
          "唐·王翰",
          ["4A"],
          "p02",
          "5b082f0c43bf",
          16.119,
          [
            ["葡萄美酒夜光杯，", "pú táo měi jiǔ yè guāng bēi -"],
            ["欲饮琵琶马上催。", "yù yǐn pí pá mǎ shàng cuī -"],
            ["醉卧沙场君莫笑，", "zuì wò shā chǎng jūn mò xiào -"],
            ["古来征战几人回？", "gǔ lái zhēng zhàn jǐ rén huí -"],
          ],
        ],
        [
          "出塞",
          "唐·王昌龄",
          ["4A"],
          "p11",
          "68b648d3bd9d",
          15.326,
          [
            ["秦时明月汉时关，", "qín shí míng yuè hàn shí guān -"],
            ["万里长征人未还。", "wàn lǐ cháng zhēng rén wèi huán -"],
            ["但使龙城飞将在，", "dàn shǐ lóng chéng fēi jiàng zài -"],
            ["不教胡马度阴山。", "bù jiào hú mǎ dù yīn shān -"],
          ],
        ],
        [
          "夏日绝句",
          "宋·李清照",
          ["4A"],
          "t03",
          "5d0c3bc5ee9f",
          13.218,
          [
            ["生当作人杰，", "shēng dāng zuò rén jié -"],
            ["死亦为鬼雄。", "sǐ yì wéi guǐ xióng -"],
            ["至今思项羽，", "zhì jīn sī xiàng yǔ -"],
            ["不肯过江东。", "bù kěn guò jiāng dōng -"],
          ],
        ],
        [
          "别董大",
          "唐·高适",
          ["4A"],
          "p11",
          "0cd7302e8976",
          16.058,
          [
            ["千里黄云白日曛，", "qiān lǐ huáng yún bái rì xūn -"],
            ["北风吹雁雪纷纷。", "běi fēng chuī yàn xuě fēn fēn -"],
            ["莫愁前路无知己，", "mò chóu qián lù wú zhī jǐ -"],
            ["天下谁人不识君？", "tiān xià shuí rén bù shí jūn -"],
          ],
        ],
        [
          "四时田园杂兴（其二十五）",
          "宋·范成大",
          ["4B"],
          "p12",
          "e60a7070b0f3",
          19.423,
          [
            ["梅子金黄杏子肥，", "méi zi jīn huáng xìng zi féi -"],
            ["麦花雪白菜花稀。", "mài huā xuě bái cài huā xī -"],
            ["日长篱落无人过，", "rì cháng lí luò wú rén guò -"],
            ["惟有蜻蜓蛱蝶飞。", "wéi yǒu qīng tíng jiá dié fēi -"],
          ],
        ],
        [
          "宿新市徐公店",
          "宋·杨万里",
          ["4B"],
          "t16",
          "f0a1e90e75be",
          17.884,
          [
            ["篱落疏疏一径深，", "lí luò shū shū yí jìng shēn -"],
            ["树头新绿未成阴。", "shù tóu xīn lǜ wèi chéng yīn -"],
            ["儿童急走追黄蝶，", "ér tóng jí zǒu zhuī huáng dié -"],
            ["飞入菜花无处寻。", "fēi rù cài huā wú chù xún -"],
          ],
        ],
        [
          "清平乐·村居",
          "宋·辛弃疾",
          ["4B"],
          "p10",
          "cc150435e3e4",
          27.168,
          [
            ["茅檐低小，", "máo yán dī xiǎo -"],
            ["溪上青青草。", "xī shàng qīng qīng cǎo -"],
            ["醉里吴音相媚好，", "zuì lǐ wú yīn xiāng mèi hǎo -"],
            ["白发谁家翁媪？", "bái fà shuí jiā wēng ǎo -"],
            ["大儿锄豆溪东，", "dà ér chú dòu xī dōng -"],
            ["中儿正织鸡笼。", "zhōng ér zhèng zhī jī lóng -"],
            ["最喜小儿亡赖，", "zuì xǐ xiǎo ér wú lài -"],
            ["溪头卧剥莲蓬。", "xī tóu wò bāo lián péng -"],
          ],
        ],
        [
          "卜算子·咏梅",
          "毛泽东",
          ["4B"],
          "p03",
          "49b8962af60d",
          26.695,
          [
            ["风雨送春归，", "fēng yǔ sòng chūn guī -"],
            ["飞雪迎春到。", "fēi xuě yíng chūn dào -"],
            ["已是悬崖百丈冰，", "yǐ shì xuán yá bǎi zhàng bīng -"],
            ["犹有花枝俏。", "yóu yǒu huā zhī qiào -"],
            ["俏也不争春，", "qiào yě bù zhēng chūn -"],
            ["只把春来报。", "zhǐ bǎ chūn lái bào -"],
            ["待到山花烂漫时，", "dài dào shān huā làn màn shí -"],
            ["她在丛中笑。", "tā zài cóng zhōng xiào -"],
          ],
        ],
        [
          "江畔独步寻花",
          "唐·杜甫",
          ["4B", "6A"],
          "p00",
          "ac899e9dac87",
          17.668,
          [
            ["黄师塔前江水东，", "huáng shī tǎ qián jiāng shuǐ dōng -"],
            ["春光懒困倚微风。", "chūn guāng lǎn kùn yǐ wēi fēng -"],
            ["桃花一簇开无主，", "táo huā yí cù kāi wú zhǔ -"],
            ["可爱深红爱浅红？", "kě ài shēn hóng ài qiǎn hóng -"],
          ],
        ],
        [
          "蜂",
          "唐·罗隐",
          ["4B"],
          "p12",
          "c4eb7f3fd072",
          16.592,
          [
            ["不论平地与山尖，", "bù lùn píng dì yǔ shān jiān -"],
            ["无限风光尽被占。", "wú xiàn fēng guāng jìn bèi zhàn -"],
            ["采得百花成蜜后，", "cǎi dé bǎi huā chéng mì hòu -"],
            ["为谁辛苦为谁甜？", "wèi shuí xīn kǔ wèi shuí tián -"],
          ],
        ],
        [
          "独坐敬亭山",
          "唐·李白",
          ["4B"],
          "t13",
          "915f31a2bbe8",
          14.978,
          [
            ["众鸟高飞尽，", "zhòng niǎo gāo fēi jìn -"],
            ["孤云独去闲。", "gū yún dú qù xián -"],
            ["相看两不厌，", "xiāng kàn liǎng bù yàn -"],
            ["只有敬亭山。", "zhǐ yǒu jìng tíng shān -"],
          ],
        ],
        [
          "芙蓉楼送辛渐",
          "唐·王昌龄",
          ["4B"],
          "t14",
          "329c42f69d1d",
          17.861,
          [
            ["寒雨连江夜入吴，", "hán yǔ lián jiāng yè rù wú -"],
            ["平明送客楚山孤。", "píng míng sòng kè chǔ shān gū -"],
            ["洛阳亲友如相问，", "luò yáng qīn yǒu rú xiāng wèn -"],
            ["一片冰心在玉壶。", "yí piàn bīng xīn zài yù hú -"],
          ],
        ],
        [
          "塞下曲",
          "唐·卢纶",
          ["4B"],
          "t08",
          "e4ebfcaba461",
          13.4,
          [
            ["月黑雁飞高，", "yuè hēi yàn fēi gāo -"],
            ["单于夜遁逃。", "chán yú yè dùn táo -"],
            ["欲将轻骑逐，", "yù jiāng qīng qí zhú -"],
            ["大雪满弓刀。", "dà xuě mǎn gōng dāo -"],
          ],
        ],
        [
          "墨梅",
          "元·王冕",
          ["4B"],
          "t18",
          "a43b372da296",
          14.335,
          [
            ["我家洗砚池头树，", "wǒ jiā xǐ yàn chí tóu shù -"],
            ["朵朵花开淡墨痕。", "duǒ duǒ huā kāi dàn mò hén -"],
            ["不要人夸好颜色，", "bú yào rén kuā hǎo yán sè -"],
            ["只留清气满乾坤。", "zhǐ liú qīng qì mǎn qián kūn -"],
          ],
        ],
        [
          "乞巧",
          "唐·林杰",
          ["5A"],
          "p09",
          "c3a8ebd5fdee",
          15.19,
          [
            ["七夕今宵看碧霄，", "qī xī jīn xiāo kàn bì xiāo -"],
            ["牵牛织女渡河桥。", "qiān niú zhī nǚ dù hé qiáo -"],
            ["家家乞巧望秋月，", "jiā jiā qǐ qiǎo wàng qiū yuè -"],
            ["穿尽红丝几万条。", "chuān jìn hóng sī jǐ wàn tiáo -"],
          ],
        ],
        [
          "示儿",
          "宋·陆游",
          ["5A"],
          "t09",
          "c4006b127b13",
          16.584,
          [
            ["死去元知万事空，", "sǐ qù yuán zhī wàn shì kōng -"],
            ["但悲不见九州同。", "dàn bēi bú jiàn jiǔ zhōu tóng -"],
            ["王师北定中原日，", "wáng shī běi dìng zhōng yuán rì -"],
            ["家祭无忘告乃翁。", "jiā jì wú wàng gào nǎi wēng -"],
          ],
        ],
        [
          "题临安邸",
          "宋·林升",
          ["5A"],
          "p00",
          "217a2dbcf676",
          16.732,
          [
            ["山外青山楼外楼，", "shān wài qīng shān lóu wài lóu -"],
            ["西湖歌舞几时休？", "xī hú gē wǔ jǐ shí xiū -"],
            ["暖风熏得游人醉，", "nuǎn fēng xūn dé yóu rén zuì -"],
            ["直把杭州作汴州。", "zhí bǎ háng zhōu zuò biàn zhōu -"],
          ],
        ],
        [
          "己亥杂诗",
          "清·龚自珍",
          ["5A"],
          "t21",
          "df3dd41da0a8",
          15.906,
          [
            ["九州生气恃风雷，", "jiǔ zhōu shēng qì shì fēng léi -"],
            ["万马齐喑究可哀。", "wàn mǎ qí yīn jiū kě āi -"],
            ["我劝天公重抖擞，", "wǒ quàn tiān gōng chóng dǒu sǒu -"],
            ["不拘一格降人材。", "bù jū yì gé jiàng rén cái -"],
          ],
        ],
        [
          "游子吟",
          "唐·孟郊",
          ["5A", "5B"],
          "p09",
          "ae9cde5fc0a3",
          20.796,
          [
            ["慈母手中线，", "cí mǔ shǒu zhōng xiàn -"],
            ["游子身上衣。", "yóu zǐ shēn shàng yī -"],
            ["临行密密缝，", "lín xíng mì mì fèng -"],
            ["意恐迟迟归。", "yì kǒng chí chí guī -"],
            ["谁言寸草心，", "shuí yán cùn cǎo xīn -"],
            ["报得三春晖。", "bào dé sān chūn huī -"],
          ],
        ],
        [
          "山居秋暝",
          "唐·王维",
          ["5A"],
          "t13",
          "019df2001528",
          25.097,
          [
            ["空山新雨后，", "kōng shān xīn yǔ hòu -"],
            ["天气晚来秋。", "tiān qì wǎn lái qiū -"],
            ["明月松间照，", "míng yuè sōng jiān zhào -"],
            ["清泉石上流。", "qīng quán shí shàng liú -"],
            ["竹喧归浣女，", "zhú xuān guī huàn nǚ -"],
            ["莲动下渔舟。", "lián dòng xià yú zhōu -"],
            ["随意春芳歇，", "suí yì chūn fāng xiē -"],
            ["王孙自可留。", "wáng sūn zì kě liú -"],
          ],
        ],
        [
          "枫桥夜泊",
          "唐·张继",
          ["5A"],
          "t09",
          "321fd43e7cd7",
          15.658,
          [
            ["月落乌啼霜满天，", "yuè luò wū tí shuāng mǎn tiān -"],
            ["江枫渔火对愁眠。", "jiāng fēng yú huǒ duì chóu mián -"],
            ["姑苏城外寒山寺，", "gū sū chéng wài hán shān sì -"],
            ["夜半钟声到客船。", "yè bàn zhōng shēng dào kè chuán -"],
          ],
        ],
        [
          "早春呈水部张十八员外",
          "唐·韩愈",
          ["5A", "6B"],
          "t02",
          "eb4dffe8d44b",
          19.062,
          [
            ["天街小雨润如酥，", "tiān jiē xiǎo yǔ rùn rú sū -"],
            ["草色遥看近却无。", "cǎo sè yáo kàn jìn què wú -"],
            ["最是一年春好处，", "zuì shì yì nián chūn hǎo chù -"],
            ["绝胜烟柳满皇都。", "jué shèng yān liǔ mǎn huáng dōu -"],
          ],
        ],
        [
          "渔歌子",
          "唐·张志和",
          ["5A"],
          "t14",
          "372b6b6cfcf8",
          16.25,
          [
            ["西塞山前白鹭飞，", "xī sài shān qián bái lù fēi -"],
            ["桃花流水鳜鱼肥。", "táo huā liú shuǐ guì yú féi -"],
            ["青箬笠，", "qīng ruò lì -"],
            ["绿蓑衣，", "lǜ suō yī -"],
            ["斜风细雨不须归。", "xié fēng xì yǔ bù xū guī -"],
          ],
        ],
        [
          "观书有感（其一）",
          "宋·朱熹",
          ["5A"],
          "p01",
          "27de4aab996b",
          15.306,
          [
            ["半亩方塘一鉴开，", "bàn mǔ fāng táng yí jiàn kāi -"],
            ["天光云影共徘徊。", "tiān guāng yún yǐng gòng pái huái -"],
            ["问渠那得清如许？", "wèn qú nǎ dé qīng rú xǔ -"],
            ["为有源头活水来。", "wèi yǒu yuán tóu huó shuǐ lái -"],
          ],
        ],
        [
          "四时田园杂兴（其三十一）",
          "宋·范成大",
          ["5B"],
          "p10",
          "ae137e51d532",
          19.528,
          [
            ["昼出耘田夜绩麻，", "zhòu chū yún tián yè jì má -"],
            ["村庄儿女各当家。", "cūn zhuāng ér nǚ gè dāng jiā -"],
            ["童孙未解供耕织，", "tóng sūn wèi jiě gòng gēng zhī -"],
            ["也傍桑阴学种瓜。", "yě bàng sāng yīn xué zhòng guā -"],
          ],
        ],
        [
          "稚子弄冰",
          "宋·杨万里",
          ["5B"],
          "p15",
          "3bbb5bbb8473",
          16.258,
          [
            ["稚子金盆脱晓冰，", "zhì zǐ jīn pén tuō xiǎo bīng -"],
            ["彩丝穿取当银钲。", "cǎi sī chuān qǔ dàng yín zhēng -"],
            ["敲成玉磬穿林响，", "qiāo chéng yù qìng chuān lín xiǎng -"],
            ["忽作玻璃碎地声。", "hū zuò bō lí suì dì shēng -"],
          ],
        ],
        [
          "村晚",
          "宋·雷震",
          ["5B"],
          "t22",
          "691b557a0adc",
          16.1,
          [
            ["草满池塘水满陂，", "cǎo mǎn chí táng shuǐ mǎn bēi -"],
            ["山衔落日浸寒漪。", "shān xián luò rì jìn hán yī -"],
            ["牧童归去横牛背，", "mù tóng guī qù héng niú bèi -"],
            ["短笛无腔信口吹。", "duǎn dí wú qiāng xìn kǒu chuī -"],
          ],
        ],
        [
          "鸟鸣涧",
          "唐·王维",
          ["5B"],
          "p04",
          "488986c1a0cc",
          15.419,
          [
            ["人闲桂花落，", "rén xián guì huā luò -"],
            ["夜静春山空。", "yè jìng chūn shān kōng -"],
            ["月出惊山鸟，", "yuè chū jīng shān niǎo -"],
            ["时鸣春涧中。", "shí míng chūn jiàn zhōng -"],
          ],
        ],
        [
          "从军行",
          "唐·王昌龄",
          ["5B"],
          "t13",
          "badc8e0aefb5",
          16.319,
          [
            ["青海长云暗雪山，", "qīng hǎi cháng yún àn xuě shān -"],
            ["孤城遥望玉门关。", "gū chéng yáo wàng yù mén guān -"],
            ["黄沙百战穿金甲，", "huáng shā bǎi zhàn chuān jīn jiǎ -"],
            ["不破楼兰终不还。", "bù pò lóu lán zhōng bù huán -"],
          ],
        ],
        [
          "秋夜将晓出篱门迎凉有感",
          "宋·陆游",
          ["5B"],
          "t03",
          "842ff699792d",
          18.349,
          [
            ["三万里河东入海，", "sān wàn lǐ hé dōng rù hǎi -"],
            ["五千仞岳上摩天。", "wǔ qiān rèn yuè shàng mó tiān -"],
            ["遗民泪尽胡尘里，", "yí mín lèi jìn hú chén lǐ -"],
            ["南望王师又一年。", "nán wàng wáng shī yòu yì nián -"],
          ],
        ],
        [
          "闻官军收河南河北",
          "唐·杜甫",
          ["5B"],
          "p00",
          "7d3209812ba3",
          33.908,
          [
            ["剑外忽传收蓟北，", "jiàn wài hū chuán shōu jì běi -"],
            ["初闻涕泪满衣裳。", "chū wén tì lèi mǎn yī cháng -"],
            ["却看妻子愁何在，", "què kàn qī zǐ chóu hé zài -"],
            ["漫卷诗书喜欲狂。", "màn juǎn shī shū xǐ yù kuáng -"],
            ["白日放歌须纵酒，", "bái rì fàng gē xū zòng jiǔ -"],
            ["青春作伴好还乡。", "qīng chūn zuò bàn hǎo huán xiāng -"],
            ["即从巴峡穿巫峡，", "jí cóng bā xiá chuān wū xiá -"],
            ["便下襄阳向洛阳。", "biàn xià xiāng yáng xiàng luò yáng -"],
          ],
        ],
        [
          "凉州词",
          "唐·王之涣",
          ["5B"],
          "t13",
          "def6df723ae1",
          17.882,
          [
            ["黄河远上白云间，", "huáng hé yuǎn shàng bái yún jiān -"],
            ["一片孤城万仞山。", "yí piàn gū chéng wàn rèn shān -"],
            ["羌笛何须怨杨柳，", "qiāng dí hé xū yuàn yáng liǔ -"],
            ["春风不度玉门关。", "chūn fēng bù dù yù mén guān -"],
          ],
        ],
        [
          "乡村四月",
          "宋·翁卷",
          ["5B"],
          "p10",
          "d031fd866c8c",
          16.789,
          [
            ["绿遍山原白满川，", "lǜ biàn shān yuán bái mǎn chuān -"],
            ["子规声里雨如烟。", "zǐ guī shēng lǐ yǔ rú yān -"],
            ["乡村四月闲人少，", "xiāng cūn sì yuè xián rén shǎo -"],
            ["才了蚕桑又插田。", "cái liǎo cán sāng yòu chā tián -"],
          ],
        ],
        [
          "宿建德江",
          "唐·孟浩然",
          ["6A"],
          "p04",
          "4e37cca8cd27",
          14.922,
          [
            ["移舟泊烟渚，", "yí zhōu bó yān zhǔ -"],
            ["日暮客愁新。", "rì mù kè chóu xīn -"],
            ["野旷天低树，", "yě kuàng tiān dī shù -"],
            ["江清月近人。", "jiāng qīng yuè jìn rén -"],
          ],
        ],
        [
          "六月二十七日望湖楼醉书",
          "宋·苏轼",
          ["6A"],
          "t14",
          "9e661ac92b6e",
          15.855,
          [
            ["黑云翻墨未遮山，", "hēi yún fān mò wèi zhē shān -"],
            ["白雨跳珠乱入船。", "bái yǔ tiào zhū luàn rù chuán -"],
            ["卷地风来忽吹散，", "juǎn dì fēng lái hū chuī sàn -"],
            ["望湖楼下水如天。", "wàng hú lóu xià shuǐ rú tiān -"],
          ],
        ],
        [
          "西江月·夜行黄沙道中",
          "宋·辛弃疾",
          ["6A"],
          "p05",
          "a6c4ecc23c9c",
          29.836,
          [
            ["明月别枝惊鹊，", "míng yuè bié zhī jīng què -"],
            ["清风半夜鸣蝉。", "qīng fēng bàn yè míng chán -"],
            ["稻花香里说丰年，", "dào huā xiāng lǐ shuō fēng nián -"],
            ["听取蛙声一片。", "tīng qǔ wā shēng yí piàn -"],
            ["七八个星天外，", "qī bā gè xīng tiān wài -"],
            ["两三点雨山前。", "liǎng sān diǎn yǔ shān qián -"],
            ["旧时茅店社林边，", "jiù shí máo diàn shè lín biān -"],
            ["路转溪桥忽见。", "lù zhuǎn xī qiáo hū xiàn -"],
          ],
        ],
        [
          "七律·长征",
          "毛泽东",
          ["6A"],
          "t13",
          "4241fb7829a2",
          27.661,
          [
            ["红军不怕远征难，", "hóng jūn bù pà yuǎn zhēng nán -"],
            ["万水千山只等闲。", "wàn shuǐ qiān shān zhǐ děng xián -"],
            ["五岭逶迤腾细浪，", "wǔ lǐng wēi yí téng xì làng -"],
            ["乌蒙磅礴走泥丸。", "wū méng páng bó zǒu ní wán -"],
            ["金沙水拍云崖暖，", "jīn shā shuǐ pāi yún yá nuǎn -"],
            ["大渡桥横铁索寒。", "dà dù qiáo héng tiě suǒ hán -"],
            ["更喜岷山千里雪，", "gèng xǐ mín shān qiān lǐ xuě -"],
            ["三军过后尽开颜。", "sān jūn guò hòu jìn kāi yán -"],
          ],
        ],
        [
          "观书有感（其二）",
          "宋·朱熹",
          ["6A"],
          "p00",
          "f04c72468766",
          17.021,
          [
            ["昨夜江边春水生，", "zuó yè jiāng biān chūn shuǐ shēng -"],
            ["蒙冲巨舰一毛轻。", "méng chōng jù jiàn yī máo qīng -"],
            ["向来枉费推移力，", "xiàng lái wǎng fèi tuī yí lì -"],
            ["此日中流自在行。", "cǐ rì zhōng liú zì zài xíng -"],
          ],
        ],
        [
          "送元二使安西",
          "唐·王维",
          ["6A", "6B"],
          "t02",
          "7cf5b2a7c68c",
          17.361,
          [
            ["渭城朝雨浥轻尘，", "wèi chéng zhāo yǔ yì qīng chén -"],
            ["客舍青青柳色新。", "kè shè qīng qīng liǔ sè xīn -"],
            ["劝君更尽一杯酒，", "quàn jūn gèng jìn yì bēi jiǔ -"],
            ["西出阳关无故人。", "xī chū yáng guān wú gù rén -"],
          ],
        ],
        [
          "浪淘沙（其一）",
          "唐·刘禹锡",
          ["6A"],
          "p13",
          "de80f73c2216",
          23.514,
          [
            ["九曲黄河万里沙，", "jiǔ qū huáng hé wàn lǐ shā -"],
            ["浪淘风簸自天涯。", "làng táo fēng bǒ zì tiān yá -"],
            ["如今直上银河去，", "rú jīn zhí shàng yín hé qù -"],
            ["同到牵牛织女家。", "tóng dào qiān niú zhī nǚ jiā -"],
          ],
        ],
        [
          "江南春",
          "唐·杜牧",
          ["6A"],
          "p00",
          "3547d11f5937",
          17.739,
          [
            ["千里莺啼绿映红，", "qiān lǐ yīng tí lǜ yìng hóng -"],
            ["水村山郭酒旗风。", "shuǐ cūn shān guō jiǔ qí fēng -"],
            ["南朝四百八十寺，", "nán cháo sì bǎi bā shí sì -"],
            ["多少楼台烟雨中。", "duō shǎo lóu tái yān yǔ zhōng -"],
          ],
        ],
        [
          "书湖阴先生壁",
          "宋·王安石",
          ["6A"],
          "p12",
          "670a8b69206f",
          17.069,
          [
            ["茅檐长扫净无苔，", "máo yán cháng sǎo jìng wú tái -"],
            ["花木成畦手自栽。", "huā mù chéng qí shǒu zì zāi -"],
            ["一水护田将绿绕，", "yì shuǐ hù tián jiāng lǜ rào -"],
            ["两山排闼送青来。", "liǎng shān pái tà sòng qīng lái -"],
          ],
        ],
        [
          "过故人庄",
          "唐·孟浩然",
          ["6A"],
          "p10",
          "d34d8940dcea",
          23.27,
          [
            ["故人具鸡黍，", "gù rén jù jī shǔ -"],
            ["邀我至田家。", "yāo wǒ zhì tián jiā -"],
            ["绿树村边合，", "lǜ shù cūn biān hé -"],
            ["青山郭外斜。", "qīng shān guō wài xié -"],
            ["开轩面场圃，", "kāi xuān miàn cháng pǔ -"],
            ["把酒话桑麻。", "bǎ jiǔ huà sāng má -"],
            ["待到重阳日，", "dài dào chóng yáng rì -"],
            ["还来就菊花。", "huán lái jiù jú huā -"],
          ],
        ],
        [
          "寒食",
          "唐·韩翃",
          ["6B"],
          "t12",
          "360a16d393b4",
          17.845,
          [
            ["春城无处不飞花，", "chūn chéng wú chù bù fēi huā -"],
            ["寒食东风御柳斜。", "hán shí dōng fēng yù liǔ xié -"],
            ["日暮汉宫传蜡烛，", "rì mù hàn gōng chuán là zhú -"],
            ["轻烟散入五侯家。", "qīng yān sàn rù wǔ hóu jiā -"],
          ],
        ],
        [
          "迢迢牵牛星",
          "《古诗十九首》",
          ["6B"],
          "p09",
          "f9f3c5001252",
          31.933,
          [
            ["迢迢牵牛星，", "tiáo tiáo qiān niú xīng -"],
            ["皎皎河汉女。", "jiǎo jiǎo hé hàn nǚ -"],
            ["纤纤擢素手，", "xiān xiān zhuó sù shǒu -"],
            ["札札弄机杼。", "zhá zhá nòng jī zhù -"],
            ["终日不成章，", "zhōng rì bù chéng zhāng -"],
            ["泣涕零如雨。", "qì tì líng rú yǔ -"],
            ["河汉清且浅，", "hé hàn qīng qiě qiǎn -"],
            ["相去复几许。", "xiāng qù fù jǐ xǔ -"],
            ["盈盈一水间，", "yíng yíng yì shuǐ jiān -"],
            ["脉脉不得语。", "mò mò bù dé yǔ -"],
          ],
        ],
        [
          "十五夜望月",
          "唐·王建",
          ["6B"],
          "p14",
          "99e414e7e454",
          18.033,
          [
            ["中庭地白树栖鸦，", "zhōng tíng dì bái shù qī yā -"],
            ["冷露无声湿桂花。", "lěng lù wú shēng shī guì huā -"],
            ["今夜月明人尽望，", "jīn yè yuè míng rén jìn wàng -"],
            ["不知秋思落谁家。", "bù zhī qiū sī luò shuí jiā -"],
          ],
        ],
        [
          "长歌行",
          "汉乐府",
          ["6B"],
          "p06",
          "b8c63b6736bb",
          30.09,
          [
            ["青青园中葵，", "qīng qīng yuán zhōng kuí -"],
            ["朝露待日晞。", "zhāo lù dài rì xī -"],
            ["阳春布德泽，", "yáng chūn bù dé zé -"],
            ["万物生光辉。", "wàn wù shēng guāng huī -"],
            ["常恐秋节至，", "cháng kǒng qiū jié zhì -"],
            ["焜黄华叶衰。", "kūn huáng huā yè shuāi -"],
            ["百川东到海，", "bǎi chuān dōng dào hǎi -"],
            ["何时复西归？", "hé shí fù xī guī -"],
            ["少壮不努力，", "shào zhuàng bù nǔ lì -"],
            ["老大徒伤悲！", "lǎo dà tú shāng bēi -"],
          ],
        ],
        [
          "马诗",
          "唐·李贺",
          ["6B"],
          "p04",
          "a094bc109015",
          13.016,
          [
            ["大漠沙如雪，", "dà mò shā rú xuě -"],
            ["燕山月似钩。", "yān shān yuè sì gōu -"],
            ["何当金络脑，", "hé dāng jīn luò nǎo -"],
            ["快走踏清秋。", "kuài zǒu tà qīng qiū -"],
          ],
        ],
        [
          "石灰吟",
          "明·于谦",
          ["6B"],
          "t20",
          "9e710f07f7b6",
          14.622,
          [
            ["千锤万凿出深山，", "qiān chuí wàn záo chū shēn shān -"],
            ["烈火焚烧若等闲。", "liè huǒ fén shāo ruò děng xián -"],
            ["粉骨碎身浑不怕，", "fěn gǔ suì shēn hún bù pà -"],
            ["要留清白在人间。", "yào liú qīng bái zài rén jiān -"],
          ],
        ],
        [
          "竹石",
          "清·郑燮",
          ["6B"],
          "t21",
          "fd424c324ab6",
          16.562,
          [
            ["咬定青山不放松，", "yǎo dìng qīng shān bù fàng sōng -"],
            ["立根原在破岩中。", "lì gēn yuán zài pò yán zhōng -"],
            ["千磨万击还坚劲，", "qiān mó wàn jī hái jiān jìng -"],
            ["任尔东西南北风。", "rèn ěr dōng xī nán běi fēng -"],
          ],
        ],
        [
          "采薇（节选）",
          "《诗经·小雅》",
          ["6B"],
          "p11",
          "132debab6aaa",
          20.255,
          [
            ["昔我往矣，", "xī wǒ wǎng yǐ -"],
            ["杨柳依依。", "yáng liǔ yī yī -"],
            ["今我来思，", "jīn wǒ lái sī -"],
            ["雨雪霏霏。", "yù xuě fēi fēi -"],
            ["行道迟迟，", "xíng dào chí chí -"],
            ["载渴载饥。", "zài kě zài jī -"],
            ["我心伤悲，", "wǒ xīn shāng bēi -"],
            ["莫知我哀！", "mò zhī wǒ āi -"],
          ],
        ],
        [
          "春夜喜雨",
          "唐·杜甫",
          ["6B"],
          "t14",
          "e6d59e3bc7a7",
          27.104,
          [
            ["好雨知时节，", "hǎo yǔ zhī shí jié -"],
            ["当春乃发生。", "dāng chūn nǎi fā shēng -"],
            ["随风潜入夜，", "suí fēng qián rù yè -"],
            ["润物细无声。", "rùn wù xì wú shēng -"],
            ["野径云俱黑，", "yě jìng yún jù hēi -"],
            ["江船火独明。", "jiāng chuán huǒ dú míng -"],
            ["晓看红湿处，", "xiǎo kàn hóng shī chù -"],
            ["花重锦官城。", "huā zhòng jǐn guān chéng -"],
          ],
        ],
        [
          "泊船瓜洲",
          "宋·王安石",
          ["6B"],
          "p00",
          "d78baf98776f",
          17.876,
          [
            ["京口瓜洲一水间，", "jīng kǒu guā zhōu yì shuǐ jiān -"],
            ["钟山只隔数重山。", "zhōng shān zhǐ gé shù chóng shān -"],
            ["春风又绿江南岸，", "chūn fēng yòu lǜ jiāng nán àn -"],
            ["明月何时照我还。", "míng yuè hé shí zhào wǒ huán -"],
          ],
        ],
        [
          "游园不值",
          "宋·叶绍翁",
          ["6B"],
          "p12",
          "cb1432bc5d52",
          16.422,
          [
            ["应怜屐齿印苍苔，", "yīng lián jī chǐ yìn cāng tái -"],
            ["小扣柴扉久不开。", "xiǎo kòu chái fēi jiǔ bù kāi -"],
            ["春色满园关不住，", "chūn sè mǎn yuán guān bú zhù -"],
            ["一枝红杏出墙来。", "yì zhī hóng xìng chū qiáng lái -"],
          ],
        ],
        [
          "卜算子·送鲍浩然之浙东",
          "宋·王观",
          ["6B"],
          "t06",
          "02ced7b87555",
          30.296,
          [
            ["水是眼波横，", "shuǐ shì yǎn bō héng -"],
            ["山是眉峰聚。", "shān shì méi fēng jù -"],
            ["欲问行人去那边？", "yù wèn xíng rén qù nǎ biān -"],
            ["眉眼盈盈处。", "méi yǎn yíng yíng chù -"],
            ["才始送春归，", "cái shǐ sòng chūn guī -"],
            ["又送君归去。", "yòu sòng jūn guī qù -"],
            ["若到江南赶上春，", "ruò dào jiāng nán gǎn shàng chūn -"],
            ["千万和春住。", "qiān wàn hé chūn zhù -"],
          ],
        ],
        [
          "浣溪沙",
          "宋·苏轼",
          ["6B"],
          "t14",
          "a5ecb350f9bb",
          31.963,
          [
            ["游蕲水清泉寺，", "yóu qí shuǐ qīng quán sì -"],
            ["寺临兰溪，", "sì lín lán xī -"],
            ["溪水西流。", "xī shuǐ xī liú -"],
            ["山下兰芽短浸溪，", "shān xià lán yá duǎn jìn xī -"],
            ["松间沙路净无泥。", "sōng jiān shā lù jìng wú ní -"],
            ["萧萧暮雨子规啼。", "xiāo xiāo mù yǔ zǐ guī tí -"],
            ["谁道人生无再少？", "shuí dào rén shēng wú zài shào -"],
            ["门前流水尚能西！", "mén qián liú shuǐ shàng néng xī -"],
            ["休将白发唱黄鸡。", "xiū jiāng bái fà chàng huáng jī -"],
          ],
        ],
        [
          "清平乐",
          "宋·黄庭坚",
          ["6B"],
          "p12",
          "0d9d1ef8ac71",
          23.745,
          [
            ["春归何处？", "chūn guī hé chù -"],
            ["寂寞无行路。", "jì mò wú xíng lù -"],
            ["若有人知春去处，", "ruò yǒu rén zhī chūn qù chù -"],
            ["唤取归来同住。", "huàn qǔ guī lái tóng zhù -"],
            ["春无踪迹谁知？", "chūn wú zōng jì shuí zhī -"],
            ["除非问取黄鹂。", "chú fēi wèn qǔ huáng lí -"],
            ["百啭无人能解，", "bǎi zhuàn wú rén néng jiě -"],
            ["因风飞过蔷薇。", "yīn fēng fēi guò qiáng wēi -"],
          ],
        ],
      ],
      [
        [
          0,
          0,
          "白毛浮绿水，",
          ["红掌拨清波", "莲叶何田田", "入竹万竿斜", "处处闻啼鸟"],
          "白毛浮绿水，红掌拨清波。",
          "",
        ],
        [
          9,
          0,
          "床前明月光，",
          ["疑是地上霜", "红掌拨清波", "云深不知处", "呼作白玉盘"],
          "床前明月光，疑是地上霜。",
          "",
        ],
        [
          6,
          0,
          "春眠不觉晓，",
          ["处处闻啼鸟", "曲项向天歌", "浮萍一道开", "飞在青云端"],
          "春眠不觉晓，处处闻啼鸟。",
          "",
        ],
        [
          3,
          0,
          "江南可采莲，",
          ["莲叶何田田", "人来鸟不惊", "入竹万竿斜", "偷采白莲回"],
          "江南可采莲，莲叶何田田。",
          "",
        ],
        [
          2,
          0,
          "锄禾日当午，",
          ["汗滴禾下土", "云深不知处", "花落知多少", "低头思故乡"],
          "锄禾日当午，汗滴禾下土。",
          "",
        ],
        [
          10,
          0,
          "小娃撑小艇，",
          ["偷采白莲回", "粒粒皆辛苦", "云深不知处", "能开二月花"],
          "小娃撑小艇，偷采白莲回。",
          "",
        ],
        [
          4,
          0,
          "小时不识月，",
          ["呼作白玉盘", "人来鸟不惊", "汗滴禾下土", "言师采药去"],
          "小时不识月，呼作白玉盘。",
          "",
        ],
        [
          8,
          0,
          "李白乘舟将欲行，",
          ["忽闻岸上踏歌声", "一叫千门万户开", "满身雪白走将来", "早有蜻蜓立上头"],
          "李白乘舟将欲行，忽闻岸上踏歌声。",
          "",
        ],
        [5, 1, "解落三秋叶，能开二月花。", ["风", "画", "春晓", "江南"], "", "sa1fdd6dd6f"],
        [11, 1, "泉眼无声惜细流，树阴照水爱晴柔。", ["小池", "画鸡", "池上", "春晓"], "", "sff90cb7cb3"],
        [9, 1, "床前明月光，疑是地上霜。", ["静夜思", "赠汪伦", "池上", "江南"], "", "sf26dce808b"],
        [3, 1, "江南可采莲，莲叶何田田。", ["江南", "画鸡", "池上", "小池"], "", "sc6755f3692"],
        [1, 1, "远看山有色，近听水无声。", ["画", "风", "咏鹅", "池上"], "", "s8bf64a6a4c"],
        [12, 1, "头上红冠不用裁，满身雪白走将来。", ["画鸡", "小池", "春晓", "池上"], "", "s332b4336d8"],
        [
          7,
          1,
          "松下问童子，言师采药去。",
          ["寻隐者不遇", "悯农（其二）", "赠汪伦", "静夜思"],
          "",
          "s740311c925",
        ],
        [6, 1, "春眠不觉晓，处处闻啼鸟。", ["春晓", "池上", "小池", "江南"], "", "s8d19e1f071"],
        [0, 2, "白毛浮□□，红掌拨清波。", ["绿水", "碧波", "蓝天", "黄河"], "白毛浮绿水，红掌拨清波。", ""],
        [1, 2, "远看山有色，近听水□□。", ["无声", "有声", "无色", "有情"], "远看山有色，近听水无声。", ""],
        [2, 2, "谁知盘中餐，粒粒皆□□。", ["辛苦", "丰收", "果实", "汗水"], "谁知盘中餐，粒粒皆辛苦。", ""],
        [3, 2, "江南可□□，莲叶何田田。", ["采莲", "采花", "钓鱼", "插秧"], "江南可采莲，莲叶何田田。", ""],
        [
          4,
          2,
          "小时不识月，呼作□□□。",
          ["白玉盘", "小银船", "大灯笼", "白云朵"],
          "小时不识月，呼作白玉盘。",
          "",
        ],
        [5, 2, "过江千尺浪，入竹□□斜。", ["万竿", "千枝", "万片", "百花"], "过江千尺浪，入竹万竿斜。", ""],
        [7, 2, "松下问童子，言师□□去。", ["采药", "采花", "读书", "砍柴"], "松下问童子，言师采药去。", ""],
        [10, 2, "不解藏踪迹，□□一道开。", ["浮萍", "荷花", "小舟", "荷叶"], "不解藏踪迹，浮萍一道开。", ""],
        [0, 3, "白毛浮绿水，红掌拨清波。", ["骆宾王", "白居易", "孟浩然", "杨万里"], "", ""],
        [2, 3, "锄禾日当午，汗滴禾下土。", ["李绅", "唐寅", "李白", "李峤"], "", ""],
        [4, 3, "小时不识月，呼作白玉盘。", ["李白", "李绅", "贾岛", "唐寅"], "", ""],
        [5, 3, "解落三秋叶，能开二月花。", ["李峤", "李白", "唐寅", "李绅"], "", ""],
        [6, 3, "春眠不觉晓，处处闻啼鸟。", ["孟浩然", "骆宾王", "白居易", "杨万里"], "", ""],
        [7, 3, "松下问童子，言师采药去。", ["贾岛", "李绅", "李峤", "唐寅"], "", ""],
        [10, 3, "小娃撑小艇，偷采白莲回。", ["白居易", "杨万里", "孟浩然", "骆宾王"], "", ""],
        [11, 3, "泉眼无声惜细流，树阴照水爱晴柔。", ["杨万里", "白居易", "孟浩然", "骆宾王"], "", ""],
        [
          0,
          4,
          "大白鹅用什么拨动清波？",
          ["红掌", "白毛", "长颈", "翅膀"],
          "“红掌拨清波”里，红掌就是鹅的红脚掌。",
          "",
        ],
        [
          1,
          4,
          "走近画中的水，能听见水声吗？",
          ["听不见", "听到波涛声", "听到滴水声", "听到雨声"],
          "画里的水看得见，却听不到声音，所以说“近听水无声”。",
          "",
        ],
        [
          2,
          4,
          "哪一句告诉我们粮食来之不易？",
          ["粒粒皆辛苦", "一岁一枯荣", "过江千尺浪", "小娃撑小艇"],
          "从正午锄禾的农人，想到碗里的每一粒米，诗人写出了劳动的辛苦。",
          "",
        ],
        [
          3,
          4,
          "诗中的鱼儿在哪里玩耍？",
          ["莲叶间", "竹林里", "石桥上", "柳树下"],
          "鱼儿一会儿游到莲叶东边，一会儿又游到西边，活泼极了。",
          "",
        ],
        [
          4,
          4,
          "小时候的诗人把月亮叫作什么？",
          ["白玉盘", "银铃铛", "白莲花", "小木船"],
          "“小时不识月，呼作白玉盘”写出了月亮又圆又亮的样子。",
          "",
        ],
        [
          5,
          4,
          "竹子斜了，是什么吹过来了？",
          ["风", "雪", "霜", "雾"],
          "“入竹万竿斜”没有直接写出风，却让我们看见了风吹过的样子。",
          "",
        ],
        [
          6,
          4,
          "春天醒来，诗人听到了什么？",
          ["鸟叫声", "钟声", "笛声", "蝉鸣声"],
          "“处处闻啼鸟”的“闻”是听见。",
          "",
        ],
        [
          7,
          4,
          "松树下的童子说，师父去哪儿了？",
          ["进山采药", "乘船出游", "下山买书", "湖中采莲"],
          "“言师采药去”是童子对来访者的回答。",
          "",
        ],
        [
          1,
          5,
          "近听水无声。",
          ["远看山有色", "小时不识月", "松下问童子", "白毛浮绿水"],
          "远看山有色，近听水无声。",
          "",
        ],
        [0, 1, "白毛浮绿水，红掌拨清波。", ["咏鹅", "小池", "江南", "春晓"], "", "s54d3ec579c"],
        [
          9,
          4,
          "诗人低下头时在想什么？",
          ["故乡", "桃花", "朋友", "小船"],
          "从看月亮到想家，一个“思”字道出了诗人的心情。",
          "",
        ],
        [12, 3, "头上红冠不用裁，满身雪白走将来。", ["唐寅", "贾岛", "李白", "李峤"], "", ""],
        [
          11,
          2,
          "小荷才露尖尖角，早有□□立上头。",
          ["蜻蜓", "蝴蝶", "蜜蜂", "蝉儿"],
          "小荷才露尖尖角，早有蜻蜓立上头。",
          "",
        ],
        [8, 1, "李白乘舟将欲行，忽闻岸上踏歌声。", ["赠汪伦", "静夜思", "咏鹅", "小池"], "", "s50703b0ec3"],
        [
          2,
          5,
          "汗滴禾下土。",
          ["锄禾日当午", "江南可采莲", "松下问童子", "春眠不觉晓"],
          "锄禾日当午，汗滴禾下土。",
          "",
        ],
        [
          10,
          4,
          "什么让小娃的行踪露了出来？",
          ["分开的浮萍", "岸边的脚印", "船上的小灯", "惊飞的小鸟"],
          "船划过水面，把浮萍分成两边，留下了一道水路。",
          "",
        ],
        [
          15,
          0,
          "欲穷千里目，",
          ["更上一层楼", "万径人踪灭", "手可摘星辰", "恐惊天上人"],
          "欲穷千里目，更上一层楼。",
          "",
        ],
        [
          16,
          0,
          "飞流直下三千尺，",
          ["疑是银河落九天", "风光不与四时同", "侧坐莓苔草映身", "风吹草低见牛羊"],
          "飞流直下三千尺，疑是银河落九天。",
          "",
        ],
        [
          17,
          0,
          "孤舟蓑笠翁，",
          ["独钓寒江雪", "黄河入海流", "春风吹又生", "手可摘星辰"],
          "孤舟蓑笠翁，独钓寒江雪。",
          "",
        ],
        [
          20,
          0,
          "不知细叶谁裁出，",
          ["二月春风似剪刀", "怕得鱼惊不应人", "疑是银河落九天", "一行白鹭上青天"],
          "不知细叶谁裁出，二月春风似剪刀。",
          "",
        ],
        [
          19,
          0,
          "危楼高百尺，",
          ["手可摘星辰", "但爱鲈鱼美", "独钓寒江雪", "出没风波里"],
          "危楼高百尺，手可摘星辰。",
          "",
        ],
        [
          13,
          0,
          "墙角数枝梅，",
          ["凌寒独自开", "手可摘星辰", "但爱鲈鱼美", "出没风波里"],
          "墙角数枝梅，凌寒独自开。",
          "",
        ],
        [
          22,
          0,
          "野火烧不尽，",
          ["春风吹又生", "恐惊天上人", "农夫犹饿死", "万径人踪灭"],
          "野火烧不尽，春风吹又生。",
          "",
        ],
        [
          24,
          0,
          "毕竟西湖六月中，",
          ["风光不与四时同", "一行白鹭上青天", "怕得鱼惊不应人", "侧坐莓苔草映身"],
          "毕竟西湖六月中，风光不与四时同。",
          "",
        ],
        [
          14,
          1,
          "蓬头稚子学垂纶，侧坐莓苔草映身。",
          ["小儿垂钓", "江上渔者", "登鹳雀楼", "夜宿山寺"],
          "",
          "s62bd60de8e",
        ],
        [21, 1, "草长莺飞二月天，拂堤杨柳醉春烟。", ["村居", "咏柳", "绝句", "江雪"], "", "s67f74c5843"],
        [23, 1, "两个黄鹂鸣翠柳，一行白鹭上青天。", ["绝句", "村居", "梅花", "江雪"], "", "sb2211837e2"],
        [18, 1, "天似穹庐，笼盖四野。", ["敕勒歌", "村居", "江雪", "绝句"], "", "s539b6652c9"],
        [
          26,
          1,
          "江上往来人，但爱鲈鱼美。",
          ["江上渔者", "夜宿山寺", "登鹳雀楼", "小儿垂钓"],
          "",
          "s65c8453b23",
        ],
        [
          16,
          1,
          "飞流直下三千尺，疑是银河落九天。",
          ["望庐山瀑布", "登鹳雀楼", "夜宿山寺", "悯农（其一）"],
          "",
          "s2453baab7f",
        ],
        [20, 1, "不知细叶谁裁出，二月春风似剪刀。", ["咏柳", "江雪", "村居", "绝句"], "", "s788d00b274"],
        [13, 1, "墙角数枝梅，凌寒独自开。", ["梅花", "江雪", "咏柳", "村居"], "", "scacca26b8d"],
        [13, 2, "遥知不是雪，为有□□来。", ["暗香", "雪花", "月光", "春风"], "遥知不是雪，为有暗香来。", ""],
        [
          14,
          2,
          "蓬头稚子学□□，侧坐莓苔草映身。",
          ["垂纶", "读书", "吹笛", "游泳"],
          "蓬头稚子学垂纶，侧坐莓苔草映身。",
          "",
        ],
        [15, 2, "欲穷□□目，更上一层楼。", ["千里", "百里", "万里", "十里"], "欲穷千里目，更上一层楼。", ""],
        [
          16,
          2,
          "飞流直下三千尺，疑是□□落九天。",
          ["银河", "星河", "彩虹", "白云"],
          "飞流直下三千尺，疑是银河落九天。",
          "",
        ],
        [17, 2, "□□蓑笠翁，独钓寒江雪。", ["孤舟", "渔船", "轻舟", "归舟"], "孤舟蓑笠翁，独钓寒江雪。", ""],
        [18, 2, "野茫茫，风吹草低见□□。", ["牛羊", "豺狼", "牧童", "白马"], "野茫茫，风吹草低见牛羊。", ""],
        [19, 2, "危楼高百尺，手可摘□□。", ["星辰", "明月", "彩云", "太阳"], "危楼高百尺，手可摘星辰。", ""],
        [
          21,
          2,
          "儿童散学归来早，忙趁东风放□□。",
          ["纸鸢", "风车", "小船", "彩旗"],
          "儿童散学归来早，忙趁东风放纸鸢。",
          "",
        ],
        [13, 3, "墙角数枝梅，凌寒独自开。", ["王安石", "胡令能", "杨万里", "白居易"], "", ""],
        [14, 3, "蓬头稚子学垂纶，侧坐莓苔草映身。", ["胡令能", "王安石", "范仲淹", "王之涣"], "", ""],
        [15, 3, "欲穷千里目，更上一层楼。", ["王之涣", "白居易", "范仲淹", "杨万里"], "", ""],
        [16, 3, "飞流直下三千尺，疑是银河落九天。", ["李白", "杜甫", "高鼎", "李绅"], "", ""],
        [17, 3, "孤舟蓑笠翁，独钓寒江雪。", ["柳宗元", "胡令能", "杨万里", "贺知章"], "", ""],
        [21, 3, "草长莺飞二月天，拂堤杨柳醉春烟。", ["高鼎", "杜甫", "李白", "李绅"], "", ""],
        [23, 3, "两个黄鹂鸣翠柳，一行白鹭上青天。", ["杜甫", "李白", "李绅", "高鼎"], "", ""],
        [24, 3, "毕竟西湖六月中，风光不与四时同。", ["杨万里", "王之涣", "柳宗元", "王安石"], "", ""],
        [
          13,
          4,
          "诗人为什么知道远处开的是梅花？",
          ["闻到了香气", "发现了脚印", "看到了蝴蝶", "听到了鸟鸣"],
          "雪和白梅颜色相近，远远传来的清香却告诉诗人那是梅花。",
          "",
        ],
        [
          14,
          4,
          "钓鱼的孩子为什么只招手不说话？",
          ["怕把鱼吓跑", "不会说话", "没听见问路声", "正要回家"],
          "“怕得鱼惊不应人”写出了孩子钓鱼时的专注。",
          "",
        ],
        [
          15,
          4,
          "想把更远的景色看清楚，该怎么做？",
          ["再登一层楼", "沿河往下走", "站在楼梯口", "低头看水面"],
          "“更上一层楼”说的是继续向上登。站得更高，才能望得更远。",
          "",
        ],
        [
          16,
          4,
          "庐山瀑布在诗人的想象中像什么？",
          ["落下的银河", "下落的红日", "飘起的柳枝", "弯弯的小船"],
          "“疑是银河落九天”写出了瀑布从高处飞泻而下的气势。",
          "",
        ],
        [
          17,
          4,
          "风雪里，戴斗笠的老人在做什么？",
          ["独自钓鱼", "打扫庭院", "搭桥过江", "放飞小鸟"],
          "“独钓寒江雪”里，一个“独”字衬出了四周的寂静。",
          "",
        ],
        [
          18,
          4,
          "草原上的牛羊为什么显露出来了？",
          ["风吹草低", "大雨停了", "冰雪融化", "牧人点灯"],
          "原本高高的草挡住牛羊，风一吹，草低了下去。",
          "",
        ],
        [
          20,
          4,
          "诗人把二月春风比作什么？",
          ["剪刀", "丝带", "镜子", "画纸"],
          "“二月春风似剪刀”把春风想成了裁出细叶的巧手。",
          "",
        ],
        [
          21,
          4,
          "“忙趁东风放纸鸢”中的纸鸢是什么？",
          ["风筝", "纸船", "灯笼", "纸伞"],
          "孩子们早早放学，趁着东风来放风筝。",
          "",
        ],
        [
          24,
          5,
          "风光不与四时同。",
          ["毕竟西湖六月中", "日照香炉生紫烟", "飞流直下三千尺", "路人借问遥招手"],
          "毕竟西湖六月中，风光不与四时同。",
          "",
        ],
        [
          19,
          1,
          "危楼高百尺，手可摘星辰。",
          ["夜宿山寺", "小儿垂钓", "登鹳雀楼", "江上渔者"],
          "",
          "se9d93df0ec",
        ],
        [
          22,
          4,
          "野火过后，春风一吹，草怎么样了？",
          ["重新长出", "变成灰烬", "不再生长", "全部枯死"],
          "“又生”与“烧不尽”相呼应，写出了小草顽强的生命力。",
          "",
        ],
        [25, 3, "春种一粒粟，秋收万颗子。", ["李绅", "高鼎", "李白", "杜甫"], "", ""],
        [
          23,
          2,
          "两个黄鹂鸣翠柳，一行□□上青天。",
          ["白鹭", "白鸽", "黄鹂", "大雁"],
          "两个黄鹂鸣翠柳，一行白鹭上青天。",
          "",
        ],
        [
          15,
          1,
          "欲穷千里目，更上一层楼。",
          ["登鹳雀楼", "夜宿山寺", "江上渔者", "小儿垂钓"],
          "",
          "sa522aded5c",
        ],
        [
          14,
          5,
          "侧坐莓苔草映身。",
          ["蓬头稚子学垂纶", "接天莲叶无穷碧", "草长莺飞二月天", "窗含西岭千秋雪"],
          "蓬头稚子学垂纶，侧坐莓苔草映身。",
          "",
        ],
        [
          26,
          4,
          "诗人让我们把目光投向哪里？",
          ["风浪中的小船", "酒楼里的客人", "江岸边的花树", "远山上的白云"],
          "吃鱼时也想一想在风浪中捕鱼的人，正是这首诗的用意。",
          "",
        ],
        [
          29,
          0,
          "停车坐爱枫林晚，",
          ["霜叶红于二月花", "遍插茱萸少一人", "千里江陵一日还", "春江水暖鸭先知"],
          "停车坐爱枫林晚，霜叶红于二月花。",
          "",
        ],
        [
          32,
          0,
          "两岸猿声啼不住，",
          ["轻舟已过万重山", "小溪泛尽却山行", "春江水暖鸭先知", "淡妆浓抹总相宜"],
          "两岸猿声啼不住，轻舟已过万重山。",
          "",
        ],
        [
          38,
          0,
          "竹外桃花三两枝，",
          ["春江水暖鸭先知", "碧水东流至此回", "每逢佳节倍思亲", "春风送暖入屠苏"],
          "竹外桃花三两枝，春江水暖鸭先知。",
          "",
        ],
        [
          44,
          0,
          "独在异乡为异客，",
          ["每逢佳节倍思亲", "不知转入此中来", "轻舟已过万重山", "野渡无人舟自横"],
          "独在异乡为异客，每逢佳节倍思亲。",
          "",
        ],
        [
          36,
          0,
          "荷叶罗裙一色裁，",
          ["芙蓉向脸两边开", "添得黄鹂四五声", "春江水暖鸭先知", "遍插茱萸少一人"],
          "荷叶罗裙一色裁，芙蓉向脸两边开。",
          "",
        ],
        [
          42,
          0,
          "爆竹声中一岁除，",
          ["春风送暖入屠苏", "芙蓉向脸两边开", "轻舟已过万重山", "路上行人欲断魂"],
          "爆竹声中一岁除，春风送暖入屠苏。",
          "",
        ],
        [
          35,
          0,
          "水光潋滟晴方好，",
          ["山色空蒙雨亦奇", "江上秋风动客情", "白云生处有人家", "春江水暖鸭先知"],
          "水光潋滟晴方好，山色空蒙雨亦奇。",
          "",
        ],
        [
          30,
          0,
          "萧萧梧叶送寒声，",
          ["江上秋风动客情", "春来江水绿如蓝", "路上行人欲断魂", "总把新桃换旧符"],
          "萧萧梧叶送寒声，江上秋风动客情。",
          "",
        ],
        [
          45,
          1,
          "人间四月芳菲尽，山寺桃花始盛开。",
          ["大林寺桃花", "舟夜书所见", "早发白帝城", "滁州西涧"],
          "",
          "s408a638685",
        ],
        [
          28,
          1,
          "湖光秋月两相和，潭面无风镜未磨。",
          ["望洞庭", "采莲曲", "忆江南", "绝句"],
          "",
          "s136cf8201b",
        ],
        [
          31,
          1,
          "月黑见渔灯，孤光一点萤。",
          ["舟夜书所见", "早发白帝城", "大林寺桃花", "惠崇春江晚景"],
          "",
          "s3531052368",
        ],
        [33, 1, "空山不见人，但闻人语响。", ["鹿柴", "清明", "所见", "元日"], "", "sa966f54df6"],
        [37, 1, "迟日江山丽，春风花草香。", ["绝句", "山行", "清明", "鹿柴"], "", "s4bb3c21cc0"],
        [
          39,
          1,
          "梅子黄时日日晴，小溪泛尽却山行。",
          ["三衢道中", "夜书所见", "望天门山", "滁州西涧"],
          "",
          "sc64b621722",
        ],
        [
          40,
          1,
          "日出江花红胜火，春来江水绿如蓝。",
          ["忆江南", "望洞庭", "采莲曲", "绝句"],
          "",
          "s3f6d4ad1d0",
        ],
        [
          41,
          1,
          "独怜幽草涧边生，上有黄鹂深树鸣。",
          ["滁州西涧", "三衢道中", "望天门山", "夜书所见"],
          "",
          "s23d5657c92",
        ],
        [27, 2, "意欲捕□□，忽然闭口立。", ["鸣蝉", "蜻蜓", "小鱼", "黄雀"], "意欲捕鸣蝉，忽然闭口立。", ""],
        [
          28,
          2,
          "遥望洞庭山水翠，白银盘里一□□。",
          ["青螺", "青山", "明珠", "白帆"],
          "遥望洞庭山水翠，白银盘里一青螺。",
          "",
        ],
        [
          29,
          2,
          "停车坐爱□□晚，霜叶红于二月花。",
          ["枫林", "山林", "梅花", "桃林"],
          "停车坐爱枫林晚，霜叶红于二月花。",
          "",
        ],
        [
          45,
          2,
          "人间四月芳菲尽，山寺桃花□□□。",
          ["始盛开", "早已开", "犹未开", "正要开"],
          "人间四月芳菲尽，山寺桃花始盛开。",
          "",
        ],
        [31, 2, "微微风簇浪，散作□□星。", ["满河", "满天", "半江", "满湖"], "微微风簇浪，散作满河星。", ""],
        [
          34,
          2,
          "两岸青山相对出，□□一片日边来。",
          ["孤帆", "孤舟", "白帆", "青山"],
          "两岸青山相对出，孤帆一片日边来。",
          "",
        ],
        [37, 2, "泥融飞燕子，沙暖睡□□。", ["鸳鸯", "野鸭", "蝴蝶", "黄莺"], "泥融飞燕子，沙暖睡鸳鸯。", ""],
        [
          40,
          2,
          "日出江花红□火，春来江水绿如蓝。",
          ["胜", "似", "如", "映"],
          "日出江花红胜火，春来江水绿如蓝。",
          "",
        ],
        [27, 3, "牧童骑黄牛，歌声振林樾。", ["袁枚", "苏轼", "曾几", "杜牧"], "", ""],
        [28, 3, "湖光秋月两相和，潭面无风镜未磨。", ["刘禹锡", "白居易", "王昌龄", "查慎行"], "", ""],
        [29, 3, "停车坐爱枫林晚，霜叶红于二月花。", ["杜牧", "李白", "苏轼", "曾几"], "", ""],
        [30, 3, "萧萧梧叶送寒声，江上秋风动客情。", ["叶绍翁", "白居易", "王安石", "刘禹锡"], "", ""],
        [32, 3, "两岸猿声啼不住，轻舟已过万重山。", ["李白", "曾几", "杜甫", "袁枚"], "", ""],
        [33, 3, "空山不见人，但闻人语响。", ["王维", "李白", "袁枚", "杜甫"], "", ""],
        [35, 3, "水光潋滟晴方好，山色空蒙雨亦奇。", ["苏轼", "杜甫", "袁枚", "杜牧"], "", ""],
        [36, 3, "荷叶罗裙一色裁，芙蓉向脸两边开。", ["王昌龄", "刘禹锡", "韦应物", "查慎行"], "", ""],
        [
          27,
          4,
          "牧童为什么忽然停止了歌唱？",
          ["想捉鸣蝉", "听见鸟叫", "要下雨了", "看见朋友"],
          "从高声唱歌到突然安静，原来是牧童想捉树上的蝉。",
          "",
        ],
        [
          28,
          4,
          "诗中的“白银盘”指什么？",
          ["洞庭湖面", "天上明月", "湖中小山", "岸边的小船"],
          "从远处看，湖面像银盘，山就像盘中的青螺。",
          "",
        ],
        [
          29,
          4,
          "“停车坐爱枫林晚”中的“坐”是什么意思？",
          ["因为", "坐下", "乘坐", "座位"],
          "诗人因为喜爱傍晚的枫林，才停下车来。",
          "",
        ],
        [
          30,
          4,
          "夜里哪处亮着一盏灯？",
          ["篱笆旁", "江心小船上", "远处山顶上", "城门楼上"],
          "诗人由“夜深篱落一灯明”想到有孩子在捉蟋蟀。",
          "",
        ],
        [
          31,
          4,
          "“散作满河星”写的是什么？",
          ["渔灯的倒影", "天上的星星", "水里的小鱼", "落下的烟花"],
          "风吹水面起波纹，灯影碎成许多闪动的亮点。",
          "",
        ],
        [
          32,
          4,
          "哪一处最能看出船行得快？",
          ["千里江陵一日还", "朝辞白帝彩云间", "两岸猿声啼不住", "返景入深林"],
          "把“千里”的长路和“一日”的短时间放在一起，船速就显出来了。",
          "",
        ],
        [
          33,
          4,
          "山林里看不见人，却传来了什么？",
          ["说话声", "琵琶声", "钟声", "马蹄声"],
          "“但闻人语响”中的“但”是只。远处传来的声音更显山林幽静。",
          "",
        ],
        [
          35,
          4,
          "诗人用哪位美人来比西湖？",
          ["西施", "嫦娥", "织女", "木兰"],
          "“西子”就是西施，西湖晴天和雨天各有各的美。",
          "",
        ],
        [
          34,
          5,
          "碧水东流至此回。",
          ["天门中断楚江开", "蒌蒿满地芦芽短", "爆竹声中一岁除", "湖光秋月两相和"],
          "天门中断楚江开，碧水东流至此回。",
          "",
        ],
        [43, 1, "清明时节雨纷纷，路上行人欲断魂。", ["清明", "元日", "所见", "绝句"], "", "s6d171f4525"],
        [
          36,
          4,
          "诗人怎样发现荷塘里有人？",
          ["听到了歌声", "看到了灯光", "闻到了饭香", "听到了钟声"],
          "衣裙和荷叶融成一片，直到歌声传来，才知道有人。",
          "",
        ],
        [39, 3, "梅子黄时日日晴，小溪泛尽却山行。", ["曾几", "杜甫", "王维", "苏轼"], "", ""],
        [
          30,
          2,
          "知有儿童挑□□，夜深篱落一灯明。",
          ["促织", "灯笼", "纸鸢", "萤火"],
          "知有儿童挑促织，夜深篱落一灯明。",
          "",
        ],
        [27, 1, "牧童骑黄牛，歌声振林樾。", ["所见", "绝句", "元日", "山行"], "", "s74d7d6b37e"],
        [
          41,
          5,
          "上有黄鹂深树鸣。",
          ["独怜幽草涧边生", "朝辞白帝彩云间", "知有儿童挑促织", "千门万户曈曈日"],
          "独怜幽草涧边生，上有黄鹂深树鸣。",
          "",
        ],
        [
          45,
          4,
          "山下花儿快开完了，山寺的桃花呢？",
          ["才刚刚盛开", "已经落光", "已经结桃", "完全枯萎"],
          "山下“芳菲尽”，山上“始盛开”，两处的花期并不相同。",
          "",
        ],
        [
          48,
          0,
          "不识庐山真面目，",
          ["只缘身在此山中", "唯见长江天际流", "天下谁人不识君", "烟花三月下扬州"],
          "不识庐山真面目，只缘身在此山中。",
          "",
        ],
        [
          49,
          0,
          "梅须逊雪三分白，",
          ["雪却输梅一段香", "朵朵花开淡墨痕", "最是橙黄橘绿时", "菊残犹有傲霜枝"],
          "梅须逊雪三分白，雪却输梅一段香。",
          "",
        ],
        [
          50,
          0,
          "云母屏风烛影深，",
          ["长河渐落晓星沉", "平明送客楚山孤", "菊残犹有傲霜枝", "露似真珠月似弓"],
          "云母屏风烛影深，长河渐落晓星沉。",
          "",
        ],
        [
          51,
          0,
          "孤帆远影碧空尽，",
          ["唯见长江天际流", "为谁辛苦为谁甜", "骚人阁笔费评章", "欲饮琵琶马上催"],
          "孤帆远影碧空尽，唯见长江天际流。",
          "",
        ],
        [
          55,
          0,
          "莫愁前路无知己，",
          ["天下谁人不识君", "只缘身在此山中", "树头新绿未成阴", "雪却输梅一段香"],
          "莫愁前路无知己，天下谁人不识君？",
          "",
        ],
        [
          57,
          0,
          "篱落疏疏一径深，",
          ["树头新绿未成阴", "菊残犹有傲霜枝", "一片冰心在玉壶", "北风吹雁雪纷纷"],
          "篱落疏疏一径深，树头新绿未成阴。",
          "",
        ],
        [
          61,
          0,
          "采得百花成蜜后，",
          ["为谁辛苦为谁甜", "骚人阁笔费评章", "烟花三月下扬州", "可爱深红爱浅红"],
          "采得百花成蜜后，为谁辛苦为谁甜？",
          "",
        ],
        [
          63,
          0,
          "洛阳亲友如相问，",
          ["一片冰心在玉壶", "北风吹雁雪纷纷", "唯见长江天际流", "远近高低各不同"],
          "洛阳亲友如相问，一片冰心在玉壶。",
          "",
        ],
        [
          46,
          1,
          "荷尽已无擎雨盖，菊残犹有傲霜枝。",
          ["赠刘景文", "题西林壁", "夏日绝句", "塞下曲"],
          "",
          "sdf9e56ac25",
        ],
        [
          47,
          1,
          "一道残阳铺水中，半江瑟瑟半江红。",
          ["暮江吟", "别董大", "凉州词", "塞下曲"],
          "",
          "s69ed3fa660",
        ],
        [
          52,
          1,
          "葡萄美酒夜光杯，欲饮琵琶马上催。",
          ["凉州词", "别董大", "暮江吟", "塞下曲"],
          "",
          "sb4da1e04bc",
        ],
        [53, 1, "秦时明月汉时关，万里长征人未还。", ["出塞", "嫦娥", "墨梅", "雪梅"], "", "s845d67af37"],
        [
          54,
          1,
          "生当作人杰，死亦为鬼雄。",
          ["夏日绝句", "赠刘景文", "题西林壁", "独坐敬亭山"],
          "",
          "sf2079e5a7c",
        ],
        [
          56,
          1,
          "梅子金黄杏子肥，麦花雪白菜花稀。",
          ["四时田园杂兴（其二十五）", "黄鹤楼送孟浩然之广陵", "清平乐·村居", "江畔独步寻花"],
          "",
          "sa70d0e0d58",
        ],
        [
          58,
          1,
          "大儿锄豆溪东，中儿正织鸡笼。",
          ["清平乐·村居", "江畔独步寻花", "卜算子·咏梅", "芙蓉楼送辛渐"],
          "",
          "sa85f68bb90",
        ],
        [
          59,
          1,
          "风雨送春归，飞雪迎春到。",
          ["卜算子·咏梅", "芙蓉楼送辛渐", "清平乐·村居", "江畔独步寻花"],
          "",
          "s15bc4179d9",
        ],
        [
          46,
          2,
          "一年好景君须记，最是□□□□时。",
          ["橙黄橘绿", "梅红雪白", "草长莺飞", "桃红柳绿"],
          "一年好景君须记，最是橙黄橘绿时。",
          "",
        ],
        [
          47,
          2,
          "可怜九月初三夜，露似□□月似弓。",
          ["真珠", "白玉", "宝石", "水晶"],
          "可怜九月初三夜，露似真珠月似弓。",
          "",
        ],
        [
          48,
          2,
          "不识庐山□□□，只缘身在此山中。",
          ["真面目", "真模样", "真颜色", "真形状"],
          "不识庐山真面目，只缘身在此山中。",
          "",
        ],
        [
          50,
          2,
          "嫦娥应悔偷□□，碧海青天夜夜心。",
          ["灵药", "仙丹", "桃子", "仙草"],
          "嫦娥应悔偷灵药，碧海青天夜夜心。",
          "",
        ],
        [
          52,
          2,
          "葡萄美酒□□杯，欲饮琵琶马上催。",
          ["夜光", "琉璃", "水晶", "白玉"],
          "葡萄美酒夜光杯，欲饮琵琶马上催。",
          "",
        ],
        [
          53,
          2,
          "但使龙城飞将在，不教胡马度□□。",
          ["阴山", "关山", "天山", "阳关"],
          "但使龙城飞将在，不教胡马度阴山。",
          "",
        ],
        [54, 2, "生当作人杰，死亦为□□。", ["鬼雄", "英雄", "将军", "豪杰"], "生当作人杰，死亦为鬼雄。", ""],
        [
          56,
          2,
          "梅子金黄□□肥，麦花雪白菜花稀。",
          ["杏子", "李子", "枣子", "桃子"],
          "梅子金黄杏子肥，麦花雪白菜花稀。",
          "",
        ],
        [46, 3, "荷尽已无擎雨盖，菊残犹有傲霜枝。", ["苏轼", "罗隐", "高适", "王翰"], "", ""],
        [47, 3, "一道残阳铺水中，半江瑟瑟半江红。", ["白居易", "王昌龄", "范成大", "李商隐"], "", ""],
        [58, 3, "大儿锄豆溪东，中儿正织鸡笼。", ["辛弃疾", "杨万里", "李商隐", "范成大"], "", ""],
        [50, 3, "云母屏风烛影深，长河渐落晓星沉。", ["李商隐", "李清照", "辛弃疾", "杨万里"], "", ""],
        [51, 3, "孤帆远影碧空尽，唯见长江天际流。", ["李白", "罗隐", "高适", "王翰"], "", ""],
        [54, 3, "生当作人杰，死亦为鬼雄。", ["李清照", "范成大", "王昌龄", "杨万里"], "", ""],
        [55, 3, "莫愁前路无知己，天下谁人不识君？", ["高适", "卢钺", "王翰", "李白"], "", ""],
        [56, 3, "梅子金黄杏子肥，麦花雪白菜花稀。", ["范成大", "王昌龄", "辛弃疾", "李清照"], "", ""],
        [
          46,
          4,
          "哪一组颜色是诗人眼里的“一年好景”？",
          ["橙黄橘绿", "柳绿桃红", "青山白雪", "白草黄沙"],
          "最后一句“最是橙黄橘绿时”点明了诗人欣赏的时节。",
          "",
        ],
        [
          47,
          4,
          "诗人把初三夜的月亮比作什么？",
          ["弓", "圆盘", "镜子", "珍珠"],
          "“露似真珠月似弓”一句里，露珠像珍珠，新月像弯弓。",
          "",
        ],
        [
          48,
          4,
          "为什么看不清庐山的整体面貌？",
          ["自己身在山中", "天色已经变暗", "大雾挡住山顶", "没有登上山峰"],
          "“只缘身在此山中”告诉我们，要看到全貌，有时得换个位置。",
          "",
        ],
        [
          49,
          4,
          "与梅花相比，雪胜在哪一点？",
          ["颜色更白", "香气更浓", "开得更早", "枝条更长"],
          "“梅须逊雪三分白”说梅的白不如雪，但梅有雪没有的香气。",
          "",
        ],
        [
          50,
          4,
          "诗中“长河渐落”的“长河”指什么？",
          ["银河", "黄河", "长江", "运河"],
          "长河和晓星一同出现在夜空中，指的是银河。",
          "",
        ],
        [
          51,
          4,
          "送别孟浩然时，诗人一直望着什么渐渐远去？",
          ["孤帆", "飞鸟", "月亮", "马车"],
          "船帆已经消失在天边，目光还停在江面上，写出了送别的不舍。",
          "",
        ],
        [
          54,
          4,
          "诗人借哪位历史人物抒发感慨？",
          ["项羽", "刘邦", "曹操", "苏武"],
          "“至今思项羽”直接点出了诗人怀想的人物。",
          "",
        ],
        [
          55,
          4,
          "“莫愁前路无知己”是什么语气？",
          ["安慰和鼓励", "责怪和批评", "疑惑和追问", "拒绝和推辞"],
          "“莫愁”就是不要发愁。诗人用充满信心的话送别朋友。",
          "",
        ],
        [
          62,
          5,
          "孤云独去闲。",
          ["众鸟高飞尽", "至今思项羽", "风雨送春归", "生当作人杰"],
          "众鸟高飞尽，孤云独去闲。",
          "",
        ],
        [64, 1, "月黑雁飞高，单于夜遁逃。", ["塞下曲", "暮江吟", "别董大", "凉州词"], "", "s0925c17907"],
        [
          57,
          4,
          "小朋友追的黄蝶为什么不见了？",
          ["飞进菜花丛中", "飞上高高树梢", "藏进了泥土里", "落进小溪水里"],
          "黄色的蝴蝶飞入同色的菜花，便不容易找到了。",
          "",
        ],
        [49, 3, "梅须逊雪三分白，雪却输梅一段香。", ["卢钺", "王冕", "杜甫", "卢纶"], "", ""],
        [
          60,
          2,
          "桃花□□开无主，可爱深红爱浅红？",
          ["一簇", "一朵", "满树", "一枝"],
          "桃花一簇开无主，可爱深红爱浅红？",
          "",
        ],
        [65, 1, "我家洗砚池头树，朵朵花开淡墨痕。", ["墨梅", "嫦娥", "雪梅", "出塞"], "", "saafb215621"],
        [
          53,
          5,
          "万里长征人未还。",
          ["秦时明月汉时关", "葡萄美酒夜光杯", "一道残阳铺水中", "不要人夸好颜色"],
          "秦时明月汉时关，万里长征人未还。",
          "",
        ],
        [
          58,
          4,
          "词中最小的孩子在溪边做什么？",
          ["剥莲蓬", "织鸡笼", "锄豆草", "放纸鸢"],
          "大儿锄豆，中儿织鸡笼，小儿则卧在溪边剥莲蓬。",
          "",
        ],
        [
          70,
          0,
          "谁言寸草心，",
          ["报得三春晖", "莲动下渔舟", "王孙自可留", "夜静春山空"],
          "谁言寸草心，报得三春晖。",
          "",
        ],
        [
          71,
          0,
          "明月松间照，",
          ["清泉石上流", "意恐迟迟归", "报得三春晖", "时鸣春涧中"],
          "明月松间照，清泉石上流。",
          "",
        ],
        [
          72,
          0,
          "姑苏城外寒山寺，",
          ["夜半钟声到客船", "斜风细雨不须归", "为有源头活水来", "才了蚕桑又插田"],
          "姑苏城外寒山寺，夜半钟声到客船。",
          "",
        ],
        [
          74,
          0,
          "西塞山前白鹭飞，",
          ["桃花流水鳜鱼肥", "便下襄阳向洛阳", "山衔落日浸寒漪", "子规声里雨如烟"],
          "西塞山前白鹭飞，桃花流水鳜鱼肥。",
          "",
        ],
        [
          75,
          0,
          "问渠那得清如许？",
          ["为有源头活水来", "绝胜烟柳满皇都", "才了蚕桑又插田", "桃花流水鳜鱼肥"],
          "问渠那得清如许？为有源头活水来。",
          "",
        ],
        [
          78,
          0,
          "草满池塘水满陂，",
          ["山衔落日浸寒漪", "漫卷诗书喜欲狂", "子规声里雨如烟", "穿尽红丝几万条"],
          "草满池塘水满陂，山衔落日浸寒漪。",
          "",
        ],
        [
          82,
          0,
          "剑外忽传收蓟北，",
          ["初闻涕泪满衣裳", "万马齐喑究可哀", "不破楼兰终不还", "西湖歌舞几时休"],
          "剑外忽传收蓟北，初闻涕泪满衣裳。",
          "",
        ],
        [
          84,
          0,
          "绿遍山原白满川，",
          ["子规声里雨如烟", "穿尽红丝几万条", "不拘一格降人材", "短笛无腔信口吹"],
          "绿遍山原白满川，子规声里雨如烟。",
          "",
        ],
        [66, 1, "七夕今宵看碧霄，牵牛织女渡河桥。", ["乞巧", "示儿", "村晚", "鸟鸣涧"], "", "s3a21cc4d32"],
        [67, 1, "死去元知万事空，但悲不见九州同。", ["示儿", "村晚", "乞巧", "从军行"], "", "s79804b32f3"],
        [
          68,
          1,
          "山外青山楼外楼，西湖歌舞几时休？",
          ["题临安邸", "己亥杂诗", "山居秋暝", "稚子弄冰"],
          "",
          "s3be73d3dfe",
        ],
        [
          69,
          1,
          "九州生气恃风雷，万马齐喑究可哀。",
          ["己亥杂诗", "枫桥夜泊", "稚子弄冰", "山居秋暝"],
          "",
          "s7ad26ace40",
        ],
        [
          73,
          1,
          "天街小雨润如酥，草色遥看近却无。",
          ["早春呈水部张十八员外", "黄鹤楼送孟浩然之广陵", "秋夜将晓出篱门迎凉有感", "闻官军收河南河北"],
          "",
          "s2000f3045d",
        ],
        [
          76,
          1,
          "昼出耘田夜绩麻，村庄儿女各当家。",
          [
            "四时田园杂兴（其三十一）",
            "秋夜将晓出篱门迎凉有感",
            "黄鹤楼送孟浩然之广陵",
            "早春呈水部张十八员外",
          ],
          "",
          "see219a3317",
        ],
        [
          77,
          1,
          "稚子金盆脱晓冰，彩丝穿取当银钲。",
          ["稚子弄冰", "题临安邸", "乡村四月", "枫桥夜泊"],
          "",
          "s4a3c69909f",
        ],
        [79, 1, "人闲桂花落，夜静春山空。", ["鸟鸣涧", "游子吟", "渔歌子", "凉州词"], "", "s870397f21a"],
        [
          66,
          2,
          "七夕今宵看□□，牵牛织女渡河桥。",
          ["碧霄", "银河", "云端", "星辰"],
          "七夕今宵看碧霄，牵牛织女渡河桥。",
          "",
        ],
        [
          67,
          2,
          "死去元知万事空，但悲不见□□同。",
          ["九州", "神州", "江山", "中原"],
          "死去元知万事空，但悲不见九州同。",
          "",
        ],
        [
          68,
          2,
          "暖风熏得游人醉，直把杭州作□□。",
          ["汴州", "苏州", "扬州", "广州"],
          "暖风熏得游人醉，直把杭州作汴州。",
          "",
        ],
        [
          69,
          2,
          "我劝天公重抖擞，不拘□□降人材。",
          ["一格", "一人", "一门", "一法"],
          "我劝天公重抖擞，不拘一格降人材。",
          "",
        ],
        [70, 2, "谁言□□心，报得三春晖。", ["寸草", "小草", "青草", "绿草"], "谁言寸草心，报得三春晖。", ""],
        [
          73,
          2,
          "天街小雨润□□，草色遥看近却无。",
          ["如酥", "如丝", "如烟", "如油"],
          "天街小雨润如酥，草色遥看近却无。",
          "",
        ],
        [
          76,
          2,
          "童孙未解供耕织，也傍桑阴学□□。",
          ["种瓜", "插秧", "耕田", "采桑"],
          "童孙未解供耕织，也傍桑阴学种瓜。",
          "",
        ],
        [
          78,
          2,
          "牧童归去□牛背，短笛无腔信口吹。",
          ["横", "骑", "倚", "卧"],
          "牧童归去横牛背，短笛无腔信口吹。",
          "",
        ],
        [66, 3, "七夕今宵看碧霄，牵牛织女渡河桥。", ["林杰", "翁卷", "韩愈", "张继"], "", ""],
        [67, 3, "死去元知万事空，但悲不见九州同。", ["陆游", "雷震", "李白", "韩愈"], "", ""],
        [68, 3, "山外青山楼外楼，西湖歌舞几时休？", ["林升", "王维", "林杰", "陆游"], "", ""],
        [69, 3, "九州生气恃风雷，万马齐喑究可哀。", ["龚自珍", "张志和", "王之涣", "王昌龄"], "", ""],
        [70, 3, "谁言寸草心，报得三春晖。", ["孟郊", "陆游", "李白", "雷震"], "", ""],
        [71, 3, "明月松间照，清泉石上流。", ["王维", "陆游", "孟郊", "林升"], "", ""],
        [72, 3, "姑苏城外寒山寺，夜半钟声到客船。", ["张继", "李白", "陆游", "杜甫"], "", ""],
        [73, 3, "天街小雨润如酥，草色遥看近却无。", ["韩愈", "陆游", "王维", "李白"], "", ""],
        [
          66,
          4,
          "“牵牛织女渡河桥”写的是哪个节日？",
          ["七夕节", "重阳节", "清明节", "元宵节"],
          "开篇“七夕今宵看碧霄”就点出了时间。",
          "",
        ],
        [
          68,
          4,
          "“直把杭州作汴州”流露出怎样的感情？",
          ["对沉迷享乐的不满", "对歌舞的热情赞美", "对冬日雪景的喜爱", "对童年生活的怀念"],
          "“几时休”是一声追问，诗人对只顾歌舞享乐的现象十分不满。",
          "",
        ],
        [
          70,
          4,
          "“临行密密缝”写的是谁的动作？",
          ["母亲", "游子", "邻居", "老师"],
          "母亲担心孩子很久才能回来，千般牵挂都藏在细密的针脚里。",
          "",
        ],
        [
          71,
          4,
          "月光照在松林间，清泉从哪里流过？",
          ["石头上", "草丛中", "屋檐下", "云层里"],
          "“明月松间照，清泉石上流”把静静的月光和流动的泉水写在一起。",
          "",
        ],
        [
          72,
          4,
          "半夜传到客船上的是什么声音？",
          ["寒山寺的钟声", "渔人的歌声", "岸边的笛声", "江上的雨声"],
          "“夜半钟声到客船”把远处的寺庙和身边的客船连在了一起。",
          "",
        ],
        [
          73,
          4,
          "初春的小草在诗人眼里有什么特点？",
          ["远看有色近看难寻", "远看雪白近看金黄", "满地浓绿高过人头", "草叶枯黄被风吹走"],
          "草芽刚萌发，远处看是淡淡一片绿，走近反倒看不清了。",
          "",
        ],
        [
          75,
          4,
          "为什么方塘里的水能这样清澈？",
          ["有活水不断流入", "池底没有沙石", "阳光照得强烈", "没有风吹过来"],
          "“源头活水”是池水清澈的原因，也启发人不断学习新知识。",
          "",
        ],
        [
          77,
          4,
          "“稚子”用什么做成了会响的玩具？",
          ["一块冰", "一根竹子", "一片树叶", "一块石头"],
          "孩子把盆里的冰取出来，穿上线敲打，清脆的声音传过树林。",
          "",
        ],
        [
          70,
          5,
          "报得三春晖。",
          ["谁言寸草心", "随意春芳歇", "空山新雨后", "人闲桂花落"],
          "谁言寸草心，报得三春晖。",
          "",
        ],
        [
          80,
          1,
          "青海长云暗雪山，孤城遥望玉门关。",
          ["从军行", "鸟鸣涧", "凉州词", "渔歌子"],
          "",
          "s0302cb6734",
        ],
        [
          78,
          4,
          "牧童是怎样坐在牛背上的？",
          ["横坐着", "站立着", "趴着睡觉", "低头看书"],
          "一个“横”字和“信口吹”的笛声都写出了牧童的自在。",
          "",
        ],
        [74, 3, "西塞山前白鹭飞，桃花流水鳜鱼肥。", ["张志和", "王昌龄", "杨万里", "龚自珍"], "", ""],
        [
          83,
          2,
          "羌笛何须怨杨柳，春风不度□□□。",
          ["玉门关", "嘉峪关", "雁门关", "剑门关"],
          "羌笛何须怨杨柳，春风不度玉门关。",
          "",
        ],
        [
          81,
          1,
          "三万里河东入海，五千仞岳上摩天。",
          [
            "秋夜将晓出篱门迎凉有感",
            "四时田园杂兴（其三十一）",
            "黄鹤楼送孟浩然之广陵",
            "早春呈水部张十八员外",
          ],
          "",
          "s0193540631",
        ],
        [
          77,
          5,
          "彩丝穿取当银钲。",
          ["稚子金盆脱晓冰", "三万里河东入海", "羌笛何须怨杨柳", "黄河远上白云间"],
          "稚子金盆脱晓冰，彩丝穿取当银钲。",
          "",
        ],
        [
          84,
          4,
          "“才了蚕桑又插田”最能看出什么？",
          ["农事繁忙", "游人稀少", "田野荒凉", "天气寒冷"],
          "“才”和“又”连在一起，写出了干完一件农活马上又做另一件的忙碌。",
          "",
        ],
        [
          85,
          0,
          "移舟泊烟渚，",
          ["日暮客愁新", "但爱鲈鱼美", "邀我至田家", "札札弄机杼"],
          "移舟泊烟渚，日暮客愁新。",
          "",
        ],
        [
          86,
          0,
          "黑云翻墨未遮山，",
          ["白雨跳珠乱入船", "欲问行人去那边", "乌蒙磅礴走泥丸", "小扣柴扉久不开"],
          "黑云翻墨未遮山，白雨跳珠乱入船。",
          "",
        ],
        [
          87,
          0,
          "明月别枝惊鹊，",
          ["清风半夜鸣蝉", "除非问取黄鹂", "春无踪迹谁知", "唤取归来同住"],
          "明月别枝惊鹊，清风半夜鸣蝉。",
          "",
        ],
        [
          90,
          0,
          "劝君更尽一杯酒，",
          ["西出阳关无故人", "绝胜烟柳满皇都", "一枝红杏出墙来", "不知秋思落谁家"],
          "劝君更尽一杯酒，西出阳关无故人。",
          "",
        ],
        [
          91,
          0,
          "九曲黄河万里沙，",
          ["浪淘风簸自天涯", "草色遥看近却无", "西出阳关无故人", "门前流水尚能西"],
          "九曲黄河万里沙，浪淘风簸自天涯。",
          "",
        ],
        [
          98,
          0,
          "百川东到海，",
          ["何时复西归", "脉脉不得语", "快走踏清秋", "江清月近人"],
          "百川东到海，何时复西归？",
          "",
        ],
        [
          103,
          0,
          "随风潜入夜，",
          ["润物细无声", "快走踏清秋", "青山郭外斜", "还来就菊花"],
          "随风潜入夜，润物细无声。",
          "",
        ],
        [
          105,
          0,
          "春色满园关不住，",
          ["一枝红杏出墙来", "春光懒困倚微风", "钟山只隔数重山", "轻烟散入五侯家"],
          "春色满园关不住，一枝红杏出墙来。",
          "",
        ],
        [
          88,
          1,
          "红军不怕远征难，万水千山只等闲。",
          ["七律·长征", "十五夜望月", "迢迢牵牛星", "过故人庄"],
          "",
          "s24a76aadd5",
        ],
        [
          89,
          1,
          "昨夜江边春水生，蒙冲巨舰一毛轻。",
          ["观书有感（其二）", "浪淘沙（其一）", "江畔独步寻花", "书湖阴先生壁"],
          "",
          "sff465cf7b7",
        ],
        [
          92,
          1,
          "千里莺啼绿映红，水村山郭酒旗风。",
          ["江南春", "石灰吟", "清平乐", "长歌行"],
          "",
          "s14f1e9c6f8",
        ],
        [
          93,
          1,
          "茅檐长扫净无苔，花木成畦手自栽。",
          ["书湖阴先生壁", "采薇（节选）", "送元二使安西", "江畔独步寻花"],
          "",
          "sf302ff93e0",
        ],
        [
          94,
          1,
          "故人具鸡黍，邀我至田家。",
          ["过故人庄", "江上渔者", "泊船瓜洲", "游园不值"],
          "",
          "sbf7d7e1be7",
        ],
        [95, 1, "春城无处不飞花，寒食东风御柳斜。", ["寒食", "竹石", "马诗", "江南春"], "", "s0773d9b096"],
        [
          97,
          1,
          "中庭地白树栖鸦，冷露无声湿桂花。",
          ["十五夜望月", "迢迢牵牛星", "七律·长征", "江畔独步寻花"],
          "",
          "se22ce9ca8f",
        ],
        [99, 1, "大漠沙如雪，燕山月似钩。", ["马诗", "寒食", "竹石", "江南春"], "", "s9d4c0b5e40"],
        [
          86,
          2,
          "黑云翻墨未遮山，白雨□□乱入船。",
          ["跳珠", "惊雷", "雪花", "飞沙"],
          "黑云翻墨未遮山，白雨跳珠乱入船。",
          "",
        ],
        [
          87,
          2,
          "稻花香里说丰年，听取□□一片。",
          ["蛙声", "蝉声", "雨声", "歌声"],
          "稻花香里说丰年，听取蛙声一片。",
          "",
        ],
        [
          89,
          2,
          "昨夜江边春水生，蒙冲巨舰□□轻。",
          ["一毛", "一叶", "一舟", "一羽"],
          "昨夜江边春水生，蒙冲巨舰一毛轻。",
          "",
        ],
        [
          91,
          2,
          "□□黄河万里沙，浪淘风簸自天涯。",
          ["九曲", "千里", "百转", "一道"],
          "九曲黄河万里沙，浪淘风簸自天涯。",
          "",
        ],
        [94, 2, "开轩面场圃，把酒话□□。", ["桑麻", "农家", "菊花", "田园"], "开轩面场圃，把酒话桑麻。", ""],
        [
          97,
          2,
          "今夜月明人尽望，不知□□落谁家。",
          ["秋思", "秋色", "月色", "乡愁"],
          "今夜月明人尽望，不知秋思落谁家。",
          "",
        ],
        [
          100,
          2,
          "粉骨碎身浑不怕，要留□□在人间。",
          ["清白", "芬芳", "英名", "清香"],
          "粉骨碎身浑不怕，要留清白在人间。",
          "",
        ],
        [
          101,
          2,
          "咬定青山不放松，立根原在□□中。",
          ["破岩", "高山", "青山", "岩石"],
          "咬定青山不放松，立根原在破岩中。",
          "",
        ],
        [85, 3, "移舟泊烟渚，日暮客愁新。", ["孟浩然", "范仲淹", "王安石", "辛弃疾"], "", ""],
        [107, 3, "谁道人生无再少？门前流水尚能西！", ["苏轼", "王观", "王建", "朱熹"], "", ""],
        [87, 3, "明月别枝惊鹊，清风半夜鸣蝉。", ["辛弃疾", "王安石", "黄庭坚", "叶绍翁"], "", ""],
        [89, 3, "昨夜江边春水生，蒙冲巨舰一毛轻。", ["朱熹", "韩愈", "李贺", "王建"], "", ""],
        [90, 3, "劝君更尽一杯酒，西出阳关无故人。", ["王维", "郑燮", "韩翃", "于谦"], "", ""],
        [91, 3, "九曲黄河万里沙，浪淘风簸自天涯。", ["刘禹锡", "叶绍翁", "王安石", "范仲淹"], "", ""],
        [92, 3, "千里莺啼绿映红，水村山郭酒旗风。", ["杜牧", "郑燮", "李贺", "王建"], "", ""],
        [93, 3, "茅檐长扫净无苔，花木成畦手自栽。", ["王安石", "辛弃疾", "孟浩然", "叶绍翁"], "", ""],
        [
          85,
          4,
          "“日暮客愁新”写的是一天中哪个时候？",
          ["傍晚", "清晨", "正午", "午夜"],
          "日暮就是太阳快落山的时候，旅人在此时生出新的愁绪。",
          "",
        ],
        [
          86,
          4,
          "黑云和白雨之后，是什么吹散了云雨？",
          ["卷地而来的风", "湖面升起的雾", "天边的晚霞", "船头翻起的浪"],
          "“卷地风来忽吹散”写出天气变化之快，随后水面又像天空一样澄澈。",
          "",
        ],
        [
          87,
          4,
          "词人在稻花香中听到了什么？",
          ["一片蛙声", "一阵钟声", "一曲笛声", "一声雁鸣"],
          "蛙声一片，仿佛连青蛙都在谈论丰收的年景。",
          "",
        ],
        [
          90,
          4,
          "“西出阳关无故人”中的“故人”是谁？",
          ["老朋友", "陌生人", "过路人", "古代的人"],
          "朋友即将远行，想到他出阳关后难遇旧友，诗人更舍不得分别。",
          "",
        ],
        [
          93,
          4,
          "“两山排闼送青来”把青山写成怎样的客人？",
          ["推门送来青色的客人", "匆忙告别的客人", "闭门不出的客人", "在门外等候的客人"],
          "“排闼”就是推开门。诗人把山写得主动又亲切。",
          "",
        ],
        [
          94,
          4,
          "诗人盼着下次什么时候再来做客？",
          ["重阳节", "端午节", "中秋节", "寒食节"],
          "“待到重阳日，还来就菊花”写出了做客的愉快和再聚的期待。",
          "",
        ],
        [
          98,
          4,
          "“少壮不努力，老大徒伤悲”劝人怎样做？",
          ["珍惜时光及时努力", "等到年老再学习", "一心只顾游山玩水", "遇到难事就放弃"],
          "诗人由江水流去不回，想到光阴难再，劝人趁年轻努力。",
          "",
        ],
        [
          101,
          4,
          "“千磨万击还坚劲”赞美竹子什么品质？",
          ["坚韧不拔", "谨小慎微", "优柔寡断", "随波逐流"],
          "岩缝中的竹子经历风吹磨炼，依然牢牢扎根。",
          "",
        ],
        [
          96,
          5,
          "皎皎河汉女。",
          ["迢迢牵牛星", "晓看红湿处", "绿树村边合", "水是眼波横"],
          "迢迢牵牛星，皎皎河汉女。",
          "",
        ],
        [
          104,
          1,
          "京口瓜洲一水间，钟山只隔数重山。",
          ["泊船瓜洲", "江上渔者", "春夜喜雨", "宿建德江"],
          "",
          "s5e779d1020",
        ],
        [
          103,
          4,
          "“随风潜入夜”的“潜”写出了春雨怎样的特点？",
          ["悄悄到来", "声势浩大", "来去匆匆", "断断续续"],
          "“潜”和“细无声”相照应，春雨在不知不觉中滋润万物。",
          "",
        ],
        [95, 3, "春城无处不飞花，寒食东风御柳斜。", ["韩翃", "王观", "王建", "郑燮"], "", ""],
        [106, 2, "水是□□横，山是眉峰聚。", ["眼波", "秋波", "清波", "碧波"], "水是眼波横，山是眉峰聚。", ""],
        [108, 1, "春无踪迹谁知？除非问取黄鹂。", ["清平乐", "石灰吟", "浣溪沙", "长歌行"], "", "s1e6754ca29"],
        [102, 5, "杨柳依依。", ["昔我往矣", "茅檐低小", "寺临兰溪", "天似穹庐"], "昔我往矣，杨柳依依。", ""],
        [
          105,
          4,
          "诗人没有进园，从哪里感受到满园春色？",
          ["伸出墙的红杏", "门口的石阶", "飘落的秋叶", "飞过的白鹭"],
          "只看见墙外的一枝杏花，也足以想象墙内生机勃勃的景象。",
          "",
        ],
      ],
    ],
    Q = fe[0].map(([e, a, s, t, o, i, r], h) => ({
      title: e,
      au: a,
      books: s,
      pic: t,
      snd: o,
      len: i,
      lines: r,
      id: h,
    })),
    ee = fe[1].map(([e, a, s, t, o, i], r) => ({
      id: r,
      pid: e,
      type: a,
      prompt: s,
      opts: t,
      hint: o,
      snd: i,
    })),
    g = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"],
    te = ["初入书院", "荷塘听诗", "妙笔填字", "诗楼会友", "枫桥寻意", "金殿夺魁"],
    ae = ["诗句接龙", "听诗辨名", "诗词填空", "诗人是谁", "读懂诗意", "巧接上句"],
    de = ["接下句", "猜诗名", "填诗字", "认作者", "解诗意", "综合题"],
    C = ["小书童", "秀才", "举人", "进士", "探花", "榜眼", "小状元"],
    me = "play.poem.champ.v1";
  let l = {
    grade: 0,
    fx: true,
    best: Array(36).fill(-1),
    wrong: {},
    saves: {},
    resume: [],
    py: false,
  };
  try {
    Object.assign(
      l,
      JSON.parse(
        localStorage.getItem(me) ??
          localStorage.getItem(Object.keys(localStorage).find((key) => key.endsWith("_poem_champ_1")) || me),
      ) || {},
    );
  } catch {}
  let d = l.grade,
    j = "home",
    c = null,
    v = "",
    T = "",
    x = null,
    q,
    J = null,
    pe,
    V = "",
    F = d,
    m = new Audio(),
    A = new Audio(),
    W = "",
    w = null;
  m.preload = A.preload = "none";
  const D = (e) => _("./art/" + e + ".webp"),
    Z = (e) => (e >= 8 ? 3 : e >= 7 ? 2 : e >= 5 ? 1 : 0),
    K = (e = d) => l.best.slice(e * 6, e * 6 + 6).map(Z),
    f = (e = d) => K(e).filter(Boolean).length,
    I = (e = d) => K(e).reduce((a, s) => a + s, 0),
    ue = (e) =>
      `<span class="stars" aria-label="${e} 颗星">${[0, 1, 2].map((a) => `<i class="${a < e ? "gold" : ""}">${p("star")}</i>`).join("")}</span>`,
    ve = (e) => Math.floor(e / 48);
  const L = (e = d) =>
      Object.keys(l.wrong)
        .map(Number)
        .filter((a) => e < 0 || ve(a) === e),
    Qe = '<button class="round pill" data-do="sound" aria-label="开关提示音效"></button>',
    B = (e) => `<img class="mascot" src="${D("b" + e)}" alt="">`,
    be = (e) => Math.floor(e / 60) + ":" + ("0" + Math.floor(e % 60)).slice(-2);
  function X() {
    l.grade = d;
    try {
      localStorage.setItem(me, JSON.stringify(l));
    } catch {}
  }
  function U(e) {
    clearTimeout(pe);
    getById("msg").hidden = false;
    getById("msg").textContent = e;
    pe = setTimeout(() => (getById("msg").hidden = true), 1750);
  }
  function R(e = "tap") {
    l.fx &&
      (A.pause(),
      (A.src = _("./audio/" + e + ".mp3")),
      (A.volume = e === "tap" ? 0.29 : 0.48),
      A.play().catch(() => {}));
  }
  function O() {
    S("[data-do=sound]").forEach((e) => {
      e.innerHTML = p(l.fx ? "sound" : "mute");
      e.setAttribute("aria-pressed", l.fx);
      e.title = l.fx ? "关闭游戏音效" : "开启游戏音效";
    });
  }
  function ge() {
    if (!getById("seek") || !x) return;
    const e = W === x.snd ? m.currentTime : 0;
    getById("seek").value = e;
    getById("position").textContent = be(e);
  }
  function G() {
    S("[data-snd]").forEach((e) => {
      const a = e.dataset.snd === W && !m.paused;
      e.classList.toggle("live", a);
      e.innerHTML =
        p(a ? "pause" : e.classList.contains("sample") ? "sound" : "play") +
        (e.classList.contains("big") ? "" : a ? "暂停" : e.dataset.txt);
      e.setAttribute("aria-label", a ? "暂停朗读" : e.dataset.txt);
    });
    ge();
  }
  function M() {
    m.pause();
    w = null;
    W = "";
    m.removeAttribute("src");
    m.load();
  }
  function ye(e, a) {
    if ((A.pause(), W !== e)) ((W = e), (m.src = _("./audio/" + e + ".mp3")), (w = null));
    else if (!m.paused && a == null) {
      m.pause();
      return;
    }
    a != null && (m.readyState >= 1 ? (m.currentTime = a) : (w = a));
    m.play().catch((s) => {
      s.name !== "AbortError" && U("暂时不能播放，请重试");
    });
  }
  m.onloadedmetadata = () => {
    w != null && ((m.currentTime = w), (w = null));
  };
  m.onplay = m.onpause = m.onended = G;
  m.ontimeupdate = ge;
  m.onerror = () => {
    W && ((W = ""), G(), U("音频未能加载，请重试"));
  };
  function Y() {
    let e = l.resume[d];
    if (l.saves[e] && Math.floor(e / 6) === d) return e;
    for (let t = d * 6; t < d * 6 + 6; t++) if (l.saves[t]) return t;
    let a = K(),
      s = a.findIndex((t) => !t);
    s < 0 && (s = a.findIndex((t) => t < 3));
    return d * 6 + (s < 0 ? 0 : s);
  }
  function se(e) {
    M();
    j = e;
    getById("home").hidden = e !== "home";
    getById("main").hidden = e === "home";
    document.body.dataset.page = e;
    getById("main").innerHTML = "";
    window.scrollTo(0, 0);
  }
  function $(e = d) {
    d = e;
    X();
    j !== "home" && se("home");
    c = null;
    const a = Y();
    getById("rank").innerHTML =
      p("medal") + C[f()] + "<span></span>" + p("star") + I() + "<small>/18</small>";
    getById("rank").title = "我的成绩和奖状";
    const s = L(-1).length,
      t = document.querySelector(".badge");
    t.hidden = !s;
    t.textContent = s;
    getById("start").querySelector("strong").textContent = l.saves[a]
      ? "继续闯关"
      : f() === 6
        ? "查看奖状"
        : l.best.slice(6 * d, 6 * d + 6).some((o) => o >= 0)
          ? "继续闯关"
          : "开始闯关";
    getById("grades").innerHTML = g
      .map((o, i) => `<button data-do="grade" data-v="${i}" aria-pressed="${i === d}">${o}</button>`)
      .join("");
    getById("cleared").innerHTML = `已通关 <b>${f()}</b> / 6`;
    getById("path").innerHTML = K()
      .map((o) => `<i class="${o ? "filled" : ""}"></i>`)
      .join("");
    getById("levels").innerHTML = te
      .map((o, i) => {
        const r = d * 6 + i,
          h = l.best[r],
          u = l.saves[r];
        return `<button class="level${a === r && f() < 6 ? " current" : ""}" data-do="stage" data-v="${r}" aria-label="第${i + 1}关 ${o} ${de[i]}，${Z(h)}星">
 <div class="paint"><picture><source media="(max-width:720px)" srcset="${D("s" + i)}"><img alt="" src="${D("c" + i)}" decoding="async"></picture>
 <span class="number">第${i + 1}关</span>${u ? '<span class="flag">继续 ' + (u.at + 1) + "/8</span>" : h >= 5 ? '<span class="flag pass">' + p("tick") + "已通关</span>" : h >= 0 ? '<span class="flag">再试一次</span>' : ""}</div>
 <div class="levelInfo"><div><strong>${o}</strong><small>${de[i]}</small></div>${ue(Z(h))}${p("right")}</div></button>`;
      })
      .join("");
    O();
  }
  function xe(e) {
    for (let a = e.length - 1; a > 0; a--) {
      let s = Math.floor(Math.random() * (a + 1));
      [e[a], e[s]] = [e[s], e[a]];
    }
    return e;
  }
  function oe() {
    c.level >= 0 && ((l.saves[c.level] = c), (l.resume[d] = c.level));
    X();
  }
  function H(e, a = null) {
    if ((v && E(), a && !a.length)) return;
    const s =
      a ??
      Array.from(
        {
          length: 8,
        },
        (t, o) => e * 8 + o,
      );
    c =
      e >= 0 && l.saves[e]
        ? l.saves[e]
        : {
            level: e,
            set: s,
            at: 0,
            answers: [],
            orders: s.map(() => xe([0, 1, 2, 3])),
          };
    oe();
    R("start");
    se("play");
    We();
  }
  const ne = () => c.answers.filter((e) => e === 0).length,
    Re = () => c.set.filter((e, a) => c.answers[a] > 0),
    he = (e) => e.replace(/([，。！？])(?=.)/g, "$1<br>");
  function Ae(e) {
    return `<div class="gamebar"><button class="pill" data-do="home">${p("left")}地图</button><h2>${e}</h2>${Qe}</div>`;
  }
  function ie(e, a, s = "") {
    return `<button class="audio ${s}" data-snd="${e}" data-txt="${a}"></button>`;
  }
  function le() {
    return ee[c.set[c.at]];
  }
  function De(e, a) {
    if (e.type === 1)
      return `<div class="listenBox">${B(3)}<div>${ie(e.snd, "听诗句", "sample")}<button data-do="hint" id="hint">看文字提示</button><p id="clue" hidden>${he(e.prompt)}</p></div></div>`;
    if (e.type === 4)
      return `<div class="meaning"><button class="textLink" data-do="poem" data-v="${a.id}">《${a.title}》${p("book")}</button><h2>${e.prompt}</h2></div>`;
    let s =
      e.type === 2
        ? e.prompt.replace(/□+/g, (t) => `<b class="blank">${"？".repeat(t.length)}</b>`)
        : e.prompt;
    e.type === 0
      ? (s = s + '<br><span class="gapline">？</span>')
      : e.type === 5
        ? (s = '<span class="gapline">？</span><br>' + s)
        : (s = he(s));
    return `<div class="qtext">${s}</div>`;
  }
  const Be = [
    "下一句是什么？",
    "听一听，这是哪首诗词？",
    "空白处应该填什么？",
    "这两句出自哪位诗人？",
    "想一想诗里的意思",
    "上一句是什么？",
  ];
  function We() {
    const { set: e, level: a, answers: s, at: t, orders: o } = c,
      i = le(),
      r = Q[i.pid],
      h = s.length > t,
      u = e.length,
      N = a < 0 ? "错题重练" : g[d] + " · " + te[a % 6];
    getById("main").innerHTML =
      Ae(N) +
      `<section class="board">
 <div class="step"><b>第 ${t + 1} <small>/ ${u} 题</small></b><div class="dots">${e.map((b, y) => `<i class="${y === t && !h ? "on" : y >= s.length ? "" : s[y] === 0 ? "ok" : "bad"}"></i>`).join("")}</div><span>答对 <strong id="good">${ne()}</strong> 题</span></div>
 <div class="riddle ${i.type === 1 ? "hearing" : ""}">
 <img class="view" alt="" src="${D(i.type === 1 ? "c1" : "v" + r.pic)}">
 <div class="rtext"><span class="kind">${ae[i.type]}</span><h2 class="ask">${Be[i.type]}</h2>${De(i, r)}</div>
 </div>
 <div id="choices" class="${i.opts.some((b) => b.length > 5) ? "wide" : ""}">${o[t].map((b, y) => `<button data-answer="${y}" class="choice"><span>${"ABCD"[y]}</span><b>${i.opts[b]}</b></button>`).join("")}</div>
 <div id="feedback" aria-live="polite"></div>
 </section>`;
    O();
    G();
    h && He();
    window.scrollTo(0, 0);
  }
  function Ge(e) {
    const a = c;
    if (j !== "play" || a.answers.length !== a.at || v) return;
    M();
    a.answers.push(e);
    const s = le();
    e === 0 ? delete l.wrong[s.id] : (l.wrong[s.id] = e);
    oe();
    R(e ? "no" : a.answers.length > 1 && a.answers[a.answers.length - 2] === 0 ? "combo" : "yes");
    He();
    requestAnimationFrame(() => {
      const t = getById("next");
      t &&
        t.getBoundingClientRect().bottom > innerHeight &&
        t.scrollIntoView({
          block: "end",
          behavior: "smooth",
        });
    });
  }
  function He() {
    const e = c,
      a = le(),
      s = Q[a.pid],
      t = e.answers[e.at],
      o = e.at + 1 === e.set.length;
    S(".choice").forEach((h) => {
      const u = e.orders[e.at][+h.dataset.answer];
      h.disabled = true;
      (u === 0 || u === t) &&
        (h.classList.add(u === 0 ? "correct" : "incorrect"),
        (h.firstElementChild.innerHTML = p(u === 0 ? "tick" : "cross")));
    });
    getById("good").textContent = ne();
    const i = S(".dots i")[e.at];
    i.className = t ? "bad" : "ok";
    const r = a.type === 3 ? "作者是" + a.opts[0] : a.type === 1 ? "诗题是《" + a.opts[0] + "》" : a.hint;
    getById("feedback").className = t ? "miss" : "hit";
    getById("feedback").innerHTML =
      `<div class="ribbon">${B(t ? 3 : 2)}<div><b>${t ? "再记一遍，已记入错题本" : "答对啦！"}</b><p>${r}</p></div></div>
 <div class="under"><button data-do="poem" data-v="${s.id}" class="detail">${p("book")}<span>${s.au.replace("·", " · ")}《${s.title}》</span>${p("right")}</button>${ie(s.snd, "听原诗")}</div>
 <button id="next" class="primary" data-do="next">${o ? "查看成绩" : "下一题"} ${p("right")}</button>`;
    G();
  }
  function Fe() {
    !c ||
      c.answers.length !== c.at + 1 ||
      j !== "play" ||
      (M(), c.at + 1 === c.set.length ? Le() : (c.at++, oe(), We()));
  }
  function Le() {
    const { level: e, set: a } = c,
      s = ne(),
      t = s >= 5,
      o = e < 0,
      i = s === a.length,
      r = o ? i : t,
      h = f();
    o || (delete l.saves[e], (l.best[e] = Math.max(l.best[e], s)), (l.resume[d] = null));
    X();
    se("result");
    R(r ? "win" : "end");
    let u = o
        ? i
          ? "全部答对！"
          : "再练一遍"
        : t
          ? h < 6 && f() === 6
            ? "金榜题名！"
            : i
              ? "满星通关！"
              : "闯关成功！"
          : "再接再厉！",
      N = o
        ? i
          ? "这组错题已全部移出错题本。"
          : "答对的题已经移出错题本。"
        : t
          ? `本年级已通过 ${f()} 关，获得「${C[f()]}」称号${h < 6 && f() === 6 ? "，可以领取奖状啦！" : "。"}`
          : "答对 5 题就能过关，先把错题练熟吧。",
      b = "";
    o
      ? i && (b = '<button class="primary" data-do="home">返回地图</button>')
      : ((b = `<button class="primary" data-do="${t ? (f() === 6 ? "award" : "continue") : "retry"}">${t ? (f() === 6 ? "领取奖状" : "继续闯关") : "再战本关"}${p("right")}</button>`),
        t && (b += `<button class="plain" data-do="retry">${p("again")}再玩一次</button>`));
    i ||
      (b += `<button class="${o ? "primary" : "plain"}" data-do="again">${p("write")}重练错题（${Re().length}）</button>`);
    getById("main").innerHTML =
      Ae(o ? "错题重练" : g[d] + " · " + te[e % 6]) +
      `<section class="board result">
 ${B(r ? 0 : 1)}<h2>${u}</h2>${o ? "" : ue(Z(s))}
 <p class="score">答对 <strong>${s}</strong> / ${a.length} 题</p>
 <p>${N}</p><div class="resultBtns">${b}</div>
 <details><summary>本轮答题记录</summary>${a
   .map((y, re) => {
     const z = ee[y],
       ce = Q[z.pid];
     return `<button class="log" data-do="poem" data-v="${ce.id}"><span class="${c.answers[re] ? "red" : "green"}">${p(c.answers[re] ? "cross" : "tick")}</span><span>${ce.title} · ${ae[z.type]}<small>答案　${z.opts[0]}</small></span>${p("right")}</button>`;
   })
   .join("")}</details></section>`;
    O();
  }
  const Xe = {
    books: "诗词馆",
    poem: "读一读",
    rank: "我的功名册",
    award: "小状元奖状",
    errors: "错题本",
    help: "闯关玩法",
  };
  function E() {
    v === "poem" && M();
    v = "";
    T = "";
    x = null;
    getById("content").innerHTML = "";
    getById("overlay").hidden = true;
    document.body.classList.remove("open");
    getById("app").inert = false;
    q == null ||
      q.focus({
        preventScroll: true,
      });
    G();
  }
  function k(e, a = "") {
    M();
    v || (q = document.activeElement);
    getById("overlay").hidden = false;
    document.body.classList.add("open");
    getById("app").inert = true;
    v = e;
    T = a;
    getById("modal").className = "m-" + e;
    getById("caption").textContent = Xe[e];
    getById("back").hidden = !a;
    getById("close").focus({
      preventScroll: true,
    });
    getById("content").scrollTop = 0;
    let s = "";
    if (
      (e === "help" &&
        (s = `<article class="guide">${B(1)}
 <h3>怎样成为小状元？</h3><p>先选年级，再点「开始闯关」。你也可以直接点地图上的任意一关。每关有 8 道题，选好答案就能看到原诗。</p>
 <h3>答对几题能过关？</h3><p>答对 5 或 6 题得 1 颗星，7 题得 2 颗星，全对得 3 颗星。每关保留最好成绩。通过同一年级的全部 6 关就能领取奖状。</p>
 <h3>听一听，练一练</h3><p>荷塘听诗会播放正文片段，听不清可以再播或看文字。答完题点诗名查看原文和拼音。错题会自动收好，答对后移出错题本。重练不改变关卡星数。</p>
 <h3>进度保存在哪里？</h3><p>普通关卡的进度、星星和错题只保存在本机浏览器。关掉网页再打开，可以接着答。隐私模式或清理浏览器数据可能使记录丢失。</p>
 <p>收录 109 首小学诗词，年级按本地教材库分组。朗读为预先合成的语音。喇叭只控制游戏提示音。</p></article>`),
      e === "rank" &&
        (s = `<div class="honors">${B(f() === 6 ? 0 : 1)}<h3>${g[d]} · ${C[f()]}</h3><p>已通关 ${f()}/6　获得 ${I()}/18 颗星</p>
 <div class="ladder">${C.map((t, o) => `<div class="${f() >= o ? "lit" : ""}">${p("medal")}<strong>${t}</strong><small>${o ? "通过 " + o + " 关" : "初入书院"}</small>${f() >= o ? p("tick") : ""}</div>`).join("")}</div>
 ${f() === 6 ? '<button data-do="award" class="primary">领取奖状</button>' : "<p>通过这个年级的全部 6 关即可领取奖状。</p>"}</div>`),
      e === "books" &&
        (s = `<div class="search"><span>${p("search")}</span><input id="word" type="search" placeholder="诗名、作者或诗句" aria-label="搜索诗词" autocomplete="off"><select id="gradeFilter" aria-label="按年级筛选"><option value="-1">全部年级</option>${g.map((t, o) => `<option value="${o}">${t}</option>`).join("")}</select></div><div id="found"></div>`),
      e === "errors" &&
        (s = `<div class="search"><b>待复习 ${L(-1).length} 题</b><select id="gradeFilter" aria-label="按年级筛选"><option value="-1">全部年级</option>${g.map((t, o) => `<option value="${o}">${t}（${L(o).length}）</option>`).join("")}</select></div><div id="found"></div><div id="reviewBtn"></div>`),
      e === "poem")
    ) {
      const t = x;
      s = `<div class="poemtitle"><h3>${t.title}</h3><span>${t.au.replace("·", " · ")}</span><button data-do="pinyin" aria-pressed="${l.py}">ā 拼音</button></div>
 <div class="poembody ${l.py ? "" : "nopy"}">${t.lines
   .map(([o, i]) => {
     let r = i.split(" ");
     return `<div class="verse">${Array.from(o)
       .map(
         (h, u) =>
           `<span class="${r[u] === "-" ? "pun" : ""}"><small>${r[u] === "-" ? "&nbsp;" : r[u]}</small>${h}</span>`,
       )
       .join("")}</div>`;
   })
   .join(
     "",
   )}</div><div class="controls">${ie(t.snd, "播放朗读", "big")}<span id="position">0:00</span><input type="range" id="seek" min="0" step="0.01" max="${t.len}" value="0" aria-label="朗读进度"><span>${be(t.len)}</span></div>`;
    }
    if (
      (e === "award" &&
        (s = `<div id="certificate"><div class="paper"><img src="${D("b0")}" alt=""><h3>古诗小状元</h3><input id="nickname" aria-label="填写奖状昵称，不超过八个字" maxlength="8" placeholder="点此填写昵称" autocomplete="off"><p>顺利通过${g[d]}古诗挑战全部六关<br>获得 ${I()} 颗星，荣获小状元称号</p><p>${we()}</p></div></div>
 <button data-do="save" class="primary">${p("save")}保存奖状</button><p class="caption">昵称只用于这张奖状，不会上传。</p><div id="output"></div>`),
      (getById("content").innerHTML = s),
      e === "poem" && ((getById("seek").onchange = (t) => ye(x.snd, +t.target.value)), G()),
      e === "books" || e === "errors")
    ) {
      const t = getById("gradeFilter");
      t.value = String(F);
      t.onchange = () => {
        F = +t.value;
        P();
      };
      e === "books" &&
        ((getById("word").value = V),
        (getById("word").oninput = (o) => {
          V = o.target.value;
          P();
        }));
      P();
      a === "list" && (getById("found").scrollTop = J || 0);
    }
  }
  function P() {
    const e = F;
    if (v === "books") {
      const a = V.trim().replace(/[《》\s，。？、！]/g, ""),
        s = Q.filter(
          (t) =>
            (e < 0 || t.books.some((o) => +o[0] === e + 1)) &&
            (t.title + t.au + t.lines.map((o) => o[0]).join(""))
              .replace(/[《》\s，。？、！]/g, "")
              .includes(a),
        );
      getById("found").innerHTML = s.length
        ? `<p class="tiny">共 ${s.length} 首</p>` +
          s
            .map(
              (t) =>
                `<button class="poemrow" data-do="poem" data-v="${t.id}"><img loading="lazy" alt="" src="${D("v" + t.pic)}"><span><b>${t.title}</b><small>${t.au} · ${t.lines[0][0].slice(0, -1)}</small></span>${p("right")}</button>`,
            )
            .join("")
        : '<p class="empty">没有找到，试试换个年级或关键词。</p>';
    } else {
      const a = L(e);
      getById("found").innerHTML = a.length
        ? a
            .map((s) => {
              const t = ee[s],
                o = Q[t.pid];
              return `<div class="mistake"><small>${g[ve(s)]} · ${ae[t.type]}</small><h3>${t.prompt}</h3>
 <p>上次选择　<span class="red">${t.opts[l.wrong[s]]}</span></p><p>正确答案　<b>${t.opts[0]}</b></p>
 <button class="textLink" data-do="poem" data-v="${o.id}">${p("book")}${o.title} ${p("right")}</button></div>`;
            })
            .join("")
        : `<div class="empty">${B(2)}<h3>这里还没有错题</h3><p>答错的题会自动收到这里。</p></div>`;
      getById("reviewBtn").innerHTML = a.length
        ? `<button class="primary" data-do="review">开始重练（${Math.min(8, a.length)} 题）</button>`
        : '<button class="plain" data-do="close">返回地图</button>';
    }
    getById("found").scrollTop = 0;
  }
  function ke() {
    if (!T) {
      E();
      return;
    }
    k(T);
    getById("found") && (getById("found").scrollTop = J || 0);
  }
  function we() {
    const e = new Date();
    return e.getFullYear() + " 年 " + (e.getMonth() + 1) + " 月 " + e.getDate() + " 日";
  }
  async function je() {
    const e = getById("certificate").querySelector("img"),
      a = getById("nickname").value.trim() || "小诗人",
      s = document.createElement("canvas");
    s.width = 1080;
    s.height = 1380;
    const t = s.getContext("2d");
    t.fillStyle = "#fff6dc";
    t.fillRect(0, 0, 1080, 1380);
    for (let [i, r, h] of [
      [13, 36, "#a43620"],
      [3, 57, "#bd9040"],
      [4, 77, "#d5a640"],
    ])
      ((t.strokeStyle = h), (t.lineWidth = i), t.strokeRect(r, r, 1080 - 2 * r, 1380 - 2 * r));
    t.textAlign = "center";
    function o(i, r, h, u) {
      t.fillStyle = u;
      t.font = "bold " + h + "px KaiTi,STKaiti,serif";
      t.fillText(i, 540, r, 896);
    }
    try {
      await e.decode();
      t.drawImage(e, 310, 113, 460, 466);
    } catch {}
    if (
      (o("古诗小状元", 706, 119, "#b43822"),
      o(a, 852, 74, "#174f42"),
      o(g[d] + "古诗挑战六关全部通过", 985, 51, "#644225"),
      o("获得 " + I() + " 颗星，荣获小状元称号", 1060, 47, "#644225"),
      o(we(), 1210, 41, "#8a5a30"),
      v === "award")
    )
      try {
        const i = s.toDataURL("image/jpeg", 0.88),
          r = document.createElement("a");
        r.download = "古诗小状元-" + g[d] + "奖状.jpg";
        r.href = i;
        r.click();
        getById("output").innerHTML = '<p>也可以长按下图保存</p><img src="' + i + '" alt="小状元奖状">';
        getById("output").scrollIntoView({
          block: "nearest",
        });
      } catch {
        U("当前浏览器限制导出，请截屏保存奖状");
      }
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("button");
    if (!a || a.disabled || (v && !getById("modal").contains(a))) return;
    const { do: s, answer: t, snd: o, v: i } = a.dataset;
    if (t != null) {
      c && Ge(c.orders[c.at][+t]);
      return;
    }
    if (o) {
      ye(o);
      return;
    }
    switch (s) {
      case "grade":
        R();
        $(+i);
        break;
      case "begin":
        f() === 6 && !l.saves[Y()] ? k("award") : H(Y());
        break;
      case "stage":
        H(+i);
        break;
      case "sound":
        l.fx = !l.fx;
        X();
        O();
        l.fx ? R() : A.pause();
        U(l.fx ? "游戏音效已开启" : "游戏音效已关，仍可点播诗词");
        break;
      case "help":
      case "rank":
        R();
        k(s);
        break;
      case "books":
      case "errors":
        R();
        F = s === "books" ? d : -1;
        V = "";
        J = null;
        k(s);
        break;
      case "poem":
        x = Q[+i];
        getById("found") && (J = getById("found").scrollTop);
        k("poem", v);
        break;
      case "pinyin":
        l.py = !l.py;
        X();
        a.setAttribute("aria-pressed", l.py);
        document.querySelector(".poembody").classList.toggle("nopy", !l.py);
        break;
      case "close":
        E();
        break;
      case "prev":
        ke();
        break;
      case "hint":
        getById("clue").hidden = !getById("clue").hidden;
        a.textContent = getById("clue").hidden ? "看文字提示" : "收起提示";
        break;
      case "next":
        Fe();
        break;
      case "continue":
        H(Y());
        break;
      case "retry":
        H(c.level);
        break;
      case "again":
        H(-1, Re());
        break;
      case "review":
        H(-1, L(F).slice(0, 8));
        break;
      case "award":
        f() === 6 && k("award", v);
        break;
      case "save":
        je();
        break;
      case "home":
        R();
        $();
        break;
    }
  });
  getById("overlay").addEventListener("click", (e) => {
    e.target === getById("overlay") && E();
  });
  document.addEventListener("keydown", (e) => {
    var a, s;
    if (e.key === "Escape" && v) {
      ke();
      return;
    }
    v ||
      j !== "play" ||
      e.repeat ||
      (/^[1-4]$/.test(e.key) &&
        (e.preventDefault(), (a = S(".choice")[Number(e.key) - 1]) == null || a.click()),
      e.key === "Enter" && e.target === document.body && ((s = getById("next")) == null || s.click()));
  });
  $();
})();
