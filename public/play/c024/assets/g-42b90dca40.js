"use strict";

(() => {
  const getById = (e) => document.getElementById(e),
    pe = {
      book: '<path fill="#6bd1ff" stroke="#1578aa" d="M2 5q6-2 12 2 6-4 12-2v18q-6-2-12 2-6-4-12-2z"/><path fill="#fff" stroke="#1578aa" d="M4 3q5-1 10 2 5-3 10-2v17q-5-1-10 2-5-3-10-2zM14 5v17"/><path d="m7 9 4 1m6 0 4-1m-14 5 4 1m6 0 4-1" stroke="#53b8ef"/>',
      down: '<path d="m6 10 8 8 8-8" stroke="currentColor" stroke-width="4"/>',
      flag: '<path stroke="#a0522c" stroke-width="3" d="M6 4v21"/><path stroke="#c45622" fill="#ff7849" d="M6 5c6-5 11 4 18 0l-3 6 3 6c-6 4-12-5-18 0Z"/><path d="M10 7l5 1" stroke="#ffc091"/>',
      clock:
        '<circle cx="14" cy="14" r="11" fill="#fff" stroke="#2d8c9c" stroke-width="2.8"/><path d="M14 7v8l5 2" stroke="#2d8c9c" stroke-width="3"/>',
      cup: '<g stroke="#ac601e"><path d="M6 6H2c0 5 1 9 7 9m13-9h4c0 5-1 9-7 9M14 16v7" stroke-width="2.4"/><path fill="#ffac20" d="M6 3h16q1 15-8 15T6 3Z" /><path d="M8 25l2-3h8l2 3Z" fill="#ffbc2a"/></g><path d="M14 5.5l1.5 3 3.5.5-2.5 2.5.5 3-3-1.5-3 1.5.5-3L9 9l3.5-.5Z" fill="#fffdda"/>',
      sound:
        '<path fill="#47bfbd" stroke="#187987" d="M3 10h5l7-6v20l-7-6H3z"/><path stroke="#187987" stroke-width="2.5" d="M19 10q4 4 0 8m3-12q8 8 0 16"/>',
      mute: '<path fill="#a3c8c8" stroke="#527479" d="M2 10h5l7-6v20l-7-6H2z"/><path stroke="#d06144" stroke-width="3" d="m19 11 6 6m0-6-6 6"/>',
      help: '<circle cx="14" cy="14" r="12" fill="#56aeeb" stroke="#2484c1"/><path stroke="#fff" stroke-width="3" d="M10 10a4 4 0 1 1 6 3c-2 1.2-2 2-2 3m0 4v.25"/>',
      star: '<path d="M12 3q2-3.5 4 0l3.2 6 6 .9q3.3.5 1 3.1l-4.7 5 1 6q.5 3-2.6 1.4L14 22.5l-5.9 2.9Q5 27 5.5 24l1-6-4.7-5q-2.3-2.6 1-3.1l6-.9Z" fill="#ffcf30" stroke="#ed9220"/><path stroke="#fff7be" stroke-width="2.4" d="M13 7l-2 4-4 .7"/>',
      bulb: '<path d="M10 21C10 17 5 17 5 11a9 9 0 0 1 18 0c0 6-5 6-5 10Z" fill="#fff497" stroke="#b67312"/><path d="m11 12 3 3 3-3m-3 3v5" stroke="#ee9b15"/><path d="M9 10q0-3 4-4" stroke="white" stroke-width="3"/><path d="M10 21h8l-1 4h-6z" fill="#8cd9eb" stroke="#755943"/>',
      shuffle:
        '<path stroke="currentColor" stroke-width="3" d="M3 7h3c6 0 9 14 15 14h4m-4-4 4 4-4 4M3 21h3q3.2 0 5-4M17 10q2-3 5-3h3m-4-4 4 4-4 4"/>',
      note: '<path fill="#ff8867" stroke="#ac4637" d="M5 5q0-2 2-2h14q2 0 2 2v18q0 2-2 2H7q-2 0-2-2z"/><path fill="#fff8df" d="M10 7h10v6H10z"/><path d="M13 10h4" stroke="#f29373"/><path stroke="#6c5553" d="M3 8h4m-4 6h4m-4 6h4"/>',
      close: '<path stroke="currentColor" stroke-width="3.6" d="M7 7l14 14M21 7 7 21"/>',
      check: '<path d="m5 15 6 6L24 7" stroke="currentColor" stroke-width="4.5"/>',
      next: '<path stroke-width="3.6" stroke="currentColor" d="M4 14h19m-8-8 8 8-8 8"/>',
      again: '<path stroke-width="3" stroke="currentColor" d="M5 11a10 10 0 1 1 0 8M4 4v8h8"/>',
    },
    $ = (e) =>
      `<svg aria-hidden="true" viewBox="0 0 28 28" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">${pe[e]}</svg>`,
    c = (e) => `<i data-icon="${e}">${$(e)}</i>`;
  document.querySelectorAll("[data-icon]").forEach((e) => (e.innerHTML = $(e.dataset.icon)));
  const be =
      "biàn biāo bàn bái bì bó bān bēi běi běn bīng bō bǎn bǎng bǐng chuàng chuán chuáng chuí chuāng chuī chá chái chán chè chén chéng chí chóng chóu chú chāo chē chēng chūn chǎng chǐ cuì cè cí cù cān cāng cāo cū cǎi diàn dié diāo diǎn duàn duì duǎn duǒ dà dài dàn dá dé dì dí dù dú dāo dēng děng dī dīng dōng dū dǎn dǎo dǐng fá fán fáng fèi fèng fù fú fān fēi fēng fǎ guàn guì guāng guǎng guǐ guǒ gào gòu gāng gāo gē gēng gōng gōu gǎn gǎng gǔ gǔn huà huàn huá huái huì huí huā huāng huī huǎn huǒ hàn hái hán háng háo hè hé hóng hóu hù hú hēi hū hǔ jià jiàn jiè jié jiān jiāo jiē jiě jiǎn jiǎng jiǎo juān jì jìng jí jù jùn jú jī jīn jīng jūn jǐng kuài kuàng kuò kuān kàng kào kòng kāi kǎi kǒu liàng lián liáng liáo liè liú liǔ luò là làng lán léi lì lí lín líng lóng lóu lù lǎng lǎo lǐ lǐng lǜ mián miáo miǎn mài màn mào máo mèi mèng méi mén mì mí míng mò móu mù měi mǎ mǐn niú niē niǎo nuò nuó nuǎn nà nán nèn ní nǐ nǚ piáo piāo pá pén péng pì píng pān pō pǎo pǔ qián qiáng qiáo qiú qiān qiū quán què qìng qí qín qíng qún qī qīng ruì ruǐ rán rè rén rì róng róu rǎn shuò shuāng shuǐ shài shàn shàng shè shéng shì shí shù shā shān shī shū shǎn shǐ shǒu shǔ suàn suì suí suǒ sài sè sāi sāng sēn sī sōng sōu sǎn sǎng sǔn tiào tián tiáo tiān tuán tài tàn tán táo téng tí tíng tóng tóu tù tú tān tāo tīng tǎng tǐng tǔ wàn wàng wèi wén wā wēi wěi wū wǎng wǔ xià xiào xiá xiáng xié xiān xiāng xiāo xiōng xiū xiǎng xiǎo xué xuān xuě xuǎn xì xìng xíng xù xú xī xīn xīng xǐng yuàn yuán yuè yàn yào yá yán yáng yáo yè yì yìn yí yín yíng yòu yóu yù yú yún yā yīng yōng yōu yǎ yǎn yǐ yǒng yǒu yǔ zhuàng zhuì zhuō zhài zhàn zhàng zhái zhèn zhèng zhì zhí zhòu zhú zhāng zhāo zhē zhēn zhēng zhěng zhōng zhōu zhū zhǎ zhǎn zhǐ zhǔ zhǔn zuǐ zào záo zì zòu zú zāi zēng zī zōng zūn zǎo zǐ zǒu zǔ áng ěr ōu ǒu".split(
        " ",
      ),
    A = [
      {
        id: 0,
        word: "高山",
        h: "山",
        p: "shān",
        src: "d11fb77064",
      },
      {
        id: 1,
        word: "水果",
        h: "水",
        p: "shuǐ",
        src: "dff46b54bf",
      },
      {
        id: 2,
        word: "风雨",
        h: "雨",
        p: "yǔ",
        src: "60187f8c7a",
      },
      {
        id: 3,
        word: "白云",
        h: "云",
        p: "yún",
        src: "0050287cab",
      },
      {
        id: 4,
        word: "日月",
        h: "月",
        p: "yuè",
        src: "65c0833de4",
      },
      {
        id: 5,
        word: "火车",
        h: "火",
        p: "huǒ",
        src: "19796c87e8",
      },
      {
        id: 6,
        word: "人口",
        h: "口",
        p: "kǒu",
        src: "592ca6ace5",
      },
      {
        id: 7,
        word: "耳朵",
        h: "耳",
        p: "ěr",
        src: "bbf592f147",
      },
      {
        id: 8,
        word: "目光",
        h: "目",
        p: "mù",
        src: "71bb8b50f0",
      },
      {
        id: 9,
        word: "手心",
        h: "手",
        p: "shǒu",
        src: "44db285fc8",
      },
      {
        id: 10,
        word: "牙齿",
        h: "牙",
        p: "yá",
        src: "9e3c7b6386",
      },
      {
        id: 11,
        word: "头发",
        h: "头",
        p: "tóu",
        src: "2b9cffaee8",
      },
      {
        id: 12,
        word: "生日",
        h: "日",
        p: "rì",
        src: "e58beea00a",
      },
      {
        id: 13,
        word: "蓝天",
        h: "天",
        p: "tiān",
        src: "6c1ed9e8e9",
      },
      {
        id: 14,
        word: "春风",
        h: "风",
        p: "fēng",
        src: "cddf521792",
      },
      {
        id: 15,
        word: "白兔",
        h: "白",
        p: "bái",
        src: "d0fc1617ce",
      },
      {
        id: 16,
        word: "大小",
        h: "小",
        p: "xiǎo",
        src: "b1626b4514",
      },
      {
        id: 17,
        word: "半天",
        h: "半",
        p: "bàn",
        src: "5deadb7693",
      },
      {
        id: 18,
        word: "田野",
        h: "田",
        p: "tián",
        src: "d7c0d1d717",
      },
      {
        id: 19,
        word: "禾苗",
        h: "禾",
        p: "hé",
        src: "042b767b63",
      },
      {
        id: 20,
        word: "竹林",
        h: "竹",
        p: "zhú",
        src: "be7b3aa409",
      },
      {
        id: 21,
        word: "木头",
        h: "木",
        p: "mù",
        src: "ad1dab48fa",
      },
      {
        id: 22,
        word: "泥土",
        h: "土",
        p: "tǔ",
        src: "ba3c6c4fcb",
      },
      {
        id: 23,
        word: "石头",
        h: "石",
        p: "shí",
        src: "8374fdd2db",
      },
      {
        id: 24,
        word: "马车",
        h: "马",
        p: "mǎ",
        src: "5d33813a6e",
      },
      {
        id: 25,
        word: "小鸟",
        h: "鸟",
        p: "niǎo",
        src: "1f665eb369",
      },
      {
        id: 26,
        word: "昆虫",
        h: "虫",
        p: "chóng",
        src: "2b2f877493",
      },
      {
        id: 27,
        word: "水牛",
        h: "牛",
        p: "niú",
        src: "6c82e51e33",
      },
      {
        id: 28,
        word: "山羊",
        h: "羊",
        p: "yáng",
        src: "a228675029",
      },
      {
        id: 29,
        word: "大象",
        h: "大",
        p: "dà",
        src: "377aaccf9c",
      },
      {
        id: 30,
        word: "上衣",
        h: "上",
        p: "shàng",
        src: "ff20dc2483",
      },
      {
        id: 31,
        word: "下降",
        h: "下",
        p: "xià",
        src: "d448dd0dca",
      },
      {
        id: 32,
        word: "左右",
        h: "右",
        p: "yòu",
        src: "e43897dbef",
      },
      {
        id: 33,
        word: "中间",
        h: "中",
        p: "zhōng",
        src: "5cb979e565",
      },
      {
        id: 34,
        word: "东西",
        h: "西",
        p: "xī",
        src: "44c3dc1c01",
      },
      {
        id: 35,
        word: "门口",
        h: "门",
        p: "mén",
        src: "65afdb52c8",
      },
      {
        id: 36,
        word: "书本",
        h: "本",
        p: "běn",
        src: "eee45070e6",
      },
      {
        id: 37,
        word: "尺子",
        h: "尺",
        p: "chǐ",
        src: "de25daaffd",
      },
      {
        id: 38,
        word: "开花",
        h: "开",
        p: "kāi",
        src: "40eddce53f",
      },
      {
        id: 39,
        word: "刀片",
        h: "刀",
        p: "dāo",
        src: "a17fa7f13e",
      },
      {
        id: 40,
        word: "工人",
        h: "工",
        p: "gōng",
        src: "4f95277c73",
      },
      {
        id: 41,
        word: "工厂",
        h: "厂",
        p: "chǎng",
        src: "ee406a1e77",
      },
      {
        id: 42,
        word: "大人",
        h: "人",
        p: "rén",
        src: "cb22bdfec5",
      },
      {
        id: 43,
        word: "女孩",
        h: "女",
        p: "nǚ",
        src: "d217600334",
      },
      {
        id: 44,
        word: "男生",
        h: "男",
        p: "nán",
        src: "7f1b0ee25f",
      },
      {
        id: 45,
        word: "用力",
        h: "力",
        p: "lì",
        src: "f0a7369fee",
      },
      {
        id: 46,
        word: "开心",
        h: "心",
        p: "xīn",
        src: "eb007699a5",
      },
      {
        id: 47,
        word: "子女",
        h: "子",
        p: "zǐ",
        src: "c9852d9d66",
      },
      {
        id: 48,
        word: "春风",
        h: "春",
        p: "chūn",
        src: "aa551f881f",
      },
      {
        id: 49,
        word: "冬天",
        h: "冬",
        p: "dōng",
        src: "2030de74c1",
      },
      {
        id: 50,
        word: "鲜花",
        h: "花",
        p: "huā",
        src: "d91bea041d",
      },
      {
        id: 51,
        word: "雪花",
        h: "雪",
        p: "xuě",
        src: "bae88bfcc8",
      },
      {
        id: 52,
        word: "飞机",
        h: "飞",
        p: "fēi",
        src: "9f3c306cee",
      },
      {
        id: 53,
        word: "吹风",
        h: "吹",
        p: "chuī",
        src: "156ef0a2f1",
      },
      {
        id: 54,
        word: "青草",
        h: "青",
        p: "qīng",
        src: "6034aae4e3",
      },
      {
        id: 55,
        word: "汉字",
        h: "字",
        p: "zì",
        src: "e5c5c7341a",
      },
      {
        id: 56,
        word: "晴天",
        h: "晴",
        p: "qíng",
        src: "5ad5d85664",
      },
      {
        id: 57,
        word: "红旗",
        h: "红",
        p: "hóng",
        src: "fdccf74abd",
      },
      {
        id: 58,
        word: "禾苗",
        h: "苗",
        p: "miáo",
        src: "0258a8017d",
      },
      {
        id: 59,
        word: "明天",
        h: "明",
        p: "míng",
        src: "1a81e68149",
      },
      {
        id: 60,
        word: "太阳",
        h: "太",
        p: "tài",
        src: "7b0f77e88c",
      },
      {
        id: 61,
        word: "阳光",
        h: "光",
        p: "guāng",
        src: "c4551e2f28",
      },
      {
        id: 62,
        word: "江河",
        h: "河",
        p: "hé",
        src: "c2b5f06ee0",
      },
      {
        id: 63,
        word: "北京",
        h: "北",
        p: "běi",
        src: "0ba6f8544b",
      },
      {
        id: 64,
        word: "京城",
        h: "京",
        p: "jīng",
        src: "cd9e78c35c",
      },
      {
        id: 65,
        word: "广场",
        h: "广",
        p: "guǎng",
        src: "72e0c2128c",
      },
      {
        id: 66,
        word: "走路",
        h: "走",
        p: "zǒu",
        src: "1b9c9328ca",
      },
      {
        id: 67,
        word: "告诉",
        h: "告",
        p: "gào",
        src: "19216be71e",
      },
      {
        id: 68,
        word: "回家",
        h: "回",
        p: "huí",
        src: "146459e6ca",
      },
      {
        id: 69,
        word: "书包",
        h: "书",
        p: "shū",
        src: "2758cac3ed",
      },
      {
        id: 70,
        word: "画家",
        h: "画",
        p: "huà",
        src: "3776776556",
      },
      {
        id: 71,
        word: "毛笔",
        h: "毛",
        p: "máo",
        src: "bf8bc7d10a",
      },
      {
        id: 72,
        word: "故乡",
        h: "乡",
        p: "xiāng",
        src: "09fc2146db",
      },
      {
        id: 73,
        word: "前面",
        h: "前",
        p: "qián",
        src: "7ced338a3f",
      },
      {
        id: 74,
        word: "木床",
        h: "床",
        p: "chuáng",
        src: "675d16e7cf",
      },
      {
        id: 75,
        word: "微笑",
        h: "笑",
        p: "xiào",
        src: "9c41504c17",
      },
      {
        id: 76,
        word: "颜色",
        h: "色",
        p: "sè",
        src: "9f306fa6d6",
      },
      {
        id: 77,
        word: "节日",
        h: "节",
        p: "jié",
        src: "d73e8acff0",
      },
      {
        id: 78,
        word: "房间",
        h: "房",
        p: "fáng",
        src: "f761e02029",
      },
      {
        id: 79,
        word: "渔网",
        h: "网",
        p: "wǎng",
        src: "daa0a29024",
      },
      {
        id: 80,
        word: "细雨",
        h: "细",
        p: "xì",
        src: "913299662e",
      },
      {
        id: 81,
        word: "跑步",
        h: "跑",
        p: "pǎo",
        src: "c592c569bb",
      },
      {
        id: 82,
        word: "足球",
        h: "足",
        p: "zú",
        src: "aa2c93cc09",
      },
      {
        id: 83,
        word: "沙滩",
        h: "沙",
        p: "shā",
        src: "f7cde50450",
      },
      {
        id: 84,
        word: "学校",
        h: "学",
        p: "xué",
        src: "4dbb20737a",
      },
      {
        id: 85,
        word: "水池",
        h: "池",
        p: "chí",
        src: "15cd3e02f5",
      },
      {
        id: 86,
        word: "采花",
        h: "采",
        p: "cǎi",
        src: "7ed33c2333",
      },
      {
        id: 87,
        word: "眼睛",
        h: "眼",
        p: "yǎn",
        src: "f14e0d4503",
      },
      {
        id: 88,
        word: "雨伞",
        h: "伞",
        p: "sǎn",
        src: "b0d87c21e5",
      },
      {
        id: 89,
        word: "美丽",
        h: "美",
        p: "měi",
        src: "4becc10764",
      },
      {
        id: 90,
        word: "灯光",
        h: "灯",
        p: "dēng",
        src: "176d247973",
      },
      {
        id: 91,
        word: "车站",
        h: "车",
        p: "chē",
        src: "f35dd9bdde",
      },
      {
        id: 92,
        word: "老师",
        h: "老",
        p: "lǎo",
        src: "3ac92573f8",
      },
      {
        id: 93,
        word: "树林",
        h: "林",
        p: "lín",
        src: "66363890fb",
      },
      {
        id: 94,
        word: "星空",
        h: "星",
        p: "xīng",
        src: "3d13ee66f9",
      },
      {
        id: 95,
        word: "小兔",
        h: "兔",
        p: "tù",
        src: "a0a1c54608",
      },
      {
        id: 96,
        word: "两条",
        h: "条",
        p: "tiáo",
        src: "4131b2391e",
      },
      {
        id: 97,
        word: "宽广",
        h: "宽",
        p: "kuān",
        src: "49a2e043b9",
      },
      {
        id: 98,
        word: "长短",
        h: "短",
        p: "duǎn",
        src: "78f93f4b2a",
      },
      {
        id: 99,
        word: "孩子",
        h: "孩",
        p: "hái",
        src: "2bdec1553d",
      },
      {
        id: 100,
        word: "成长",
        h: "成",
        p: "chéng",
        src: "49d2dd32ee",
      },
      {
        id: 101,
        word: "海洋",
        h: "洋",
        p: "yáng",
        src: "2c6e53f0b2",
      },
      {
        id: 102,
        word: "连忙",
        h: "连",
        p: "lián",
        src: "07141efe25",
      },
      {
        id: 103,
        word: "办法",
        h: "法",
        p: "fǎ",
        src: "7e0a8be16b",
      },
      {
        id: 104,
        word: "轻松",
        h: "轻",
        p: "qīng",
        src: "81dd49c8a7",
      },
      {
        id: 105,
        word: "胆子",
        h: "胆",
        p: "dǎn",
        src: "e072a5bca0",
      },
      {
        id: 106,
        word: "肚皮",
        h: "肚",
        p: "dù",
        src: "b8bc7ac43e",
      },
      {
        id: 107,
        word: "已经",
        h: "经",
        p: "jīng",
        src: "a293faf339",
      },
      {
        id: 108,
        word: "公园",
        h: "园",
        p: "yuán",
        src: "2a69ceafc7",
      },
      {
        id: 109,
        word: "一群",
        h: "群",
        p: "qún",
        src: "08789b3f4b",
      },
      {
        id: 110,
        word: "排队",
        h: "队",
        p: "duì",
        src: "7e7d08d807",
      },
      {
        id: 111,
        word: "树叶",
        h: "树",
        p: "shù",
        src: "a7bb2150ca",
      },
      {
        id: 112,
        word: "白杨",
        h: "杨",
        p: "yáng",
        src: "62652cf71c",
      },
      {
        id: 113,
        word: "松鼠",
        h: "松",
        p: "sōng",
        src: "18eaca4d3c",
      },
      {
        id: 114,
        word: "金鱼",
        h: "金",
        p: "jīn",
        src: "91244171de",
      },
      {
        id: 115,
        word: "桂花",
        h: "桂",
        p: "guì",
        src: "9ef659a116",
      },
      {
        id: 116,
        word: "世界",
        h: "界",
        p: "jiè",
        src: "8466c5e536",
      },
      {
        id: 117,
        word: "朋友",
        h: "友",
        p: "yǒu",
        src: "e3a1a93b65",
      },
      {
        id: 118,
        word: "保护",
        h: "护",
        p: "hù",
        src: "7b62962728",
      },
      {
        id: 119,
        word: "四季",
        h: "季",
        p: "jì",
        src: "04fb187e45",
      },
      {
        id: 120,
        word: "美丽",
        h: "丽",
        p: "lì",
        src: "ca1d3dbe0c",
      },
      {
        id: 121,
        word: "秋天",
        h: "秋",
        p: "qiū",
        src: "5cc6227b69",
      },
      {
        id: 122,
        word: "圆形",
        h: "圆",
        p: "yuán",
        src: "423455ea48",
      },
      {
        id: 123,
        word: "香味",
        h: "香",
        p: "xiāng",
        src: "58a2d4f50e",
      },
      {
        id: 124,
        word: "变化",
        h: "变",
        p: "biàn",
        src: "8f45f90ae8",
      },
      {
        id: 125,
        word: "泥土",
        h: "泥",
        p: "ní",
        src: "e4867736b7",
      },
      {
        id: 126,
        word: "山顶",
        h: "顶",
        p: "dǐng",
        src: "571f07c75d",
      },
      {
        id: 127,
        word: "巨大",
        h: "巨",
        p: "jù",
        src: "bb927a1587",
      },
      {
        id: 128,
        word: "闪电",
        h: "闪",
        p: "shǎn",
        src: "a004860db6",
      },
      {
        id: 129,
        word: "湖水",
        h: "湖",
        p: "hú",
        src: "bc6d876393",
      },
      {
        id: 130,
        word: "小岛",
        h: "岛",
        p: "dǎo",
        src: "bd3b6045b6",
      },
      {
        id: 131,
        word: "城市",
        h: "城",
        p: "chéng",
        src: "9d4ba6e741",
      },
      {
        id: 132,
        word: "邻居",
        h: "邻",
        p: "lín",
        src: "c6d087514d",
      },
      {
        id: 133,
        word: "冰雪",
        h: "冰",
        p: "bīng",
        src: "f0cdefa615",
      },
      {
        id: 134,
        word: "明亮",
        h: "亮",
        p: "liàng",
        src: "3898e5ad4f",
      },
      {
        id: 135,
        word: "高楼",
        h: "楼",
        p: "lóu",
        src: "0663763dd8",
      },
      {
        id: 136,
        word: "道路",
        h: "路",
        p: "lù",
        src: "106e181e71",
      },
      {
        id: 137,
        word: "忘记",
        h: "忘",
        p: "wàng",
        src: "03a47ed892",
      },
      {
        id: 138,
        word: "纸张",
        h: "张",
        p: "zhāng",
        src: "4df8f027e8",
      },
      {
        id: 139,
        word: "帆船",
        h: "船",
        p: "chuán",
        src: "a13bd79161",
      },
      {
        id: 140,
        word: "伙伴",
        h: "伴",
        p: "bàn",
        src: "4a9388de6f",
      },
      {
        id: 141,
        word: "唱歌",
        h: "歌",
        p: "gē",
        src: "7a0e7215f6",
      },
      {
        id: 142,
        word: "游戏",
        h: "游",
        p: "yóu",
        src: "5754747262",
      },
      {
        id: 143,
        word: "跳绳",
        h: "跳",
        p: "tiào",
        src: "40bb10a046",
      },
      {
        id: 144,
        word: "古诗",
        h: "诗",
        p: "shī",
        src: "6197199203",
      },
      {
        id: 145,
        word: "碧绿",
        h: "碧",
        p: "bì",
        src: "a6e2dc0702",
      },
      {
        id: 146,
        word: "丝线",
        h: "丝",
        p: "sī",
        src: "4846717cc7",
      },
      {
        id: 147,
        word: "剪刀",
        h: "剪",
        p: "jiǎn",
        src: "ad4dfc528b",
      },
      {
        id: 148,
        word: "儿童",
        h: "童",
        p: "tóng",
        src: "fbfa1516a0",
      },
      {
        id: 149,
        word: "柳树",
        h: "柳",
        p: "liǔ",
        src: "67842bf34b",
      },
      {
        id: 150,
        word: "桃花",
        h: "桃",
        p: "táo",
        src: "b84b8bca88",
      },
      {
        id: 151,
        word: "新鲜",
        h: "鲜",
        p: "xiān",
        src: "a00663a38c",
      },
      {
        id: 152,
        word: "原野",
        h: "原",
        p: "yuán",
        src: "97cda3b022",
      },
      {
        id: 153,
        word: "惊喜",
        h: "惊",
        p: "jīng",
        src: "e18c102b5d",
      },
      {
        id: 154,
        word: "礼物",
        h: "礼",
        p: "lǐ",
        src: "542b839112",
      },
      {
        id: 155,
        word: "植树",
        h: "植",
        p: "zhí",
        src: "635aebd1a7",
      },
      {
        id: 156,
        word: "雷雨",
        h: "雷",
        p: "léi",
        src: "97e0c10d1e",
      },
      {
        id: 157,
        word: "汗水",
        h: "汗",
        p: "hàn",
        src: "19df7a8c4c",
      },
      {
        id: 158,
        word: "温暖",
        h: "暖",
        p: "nuǎn",
        src: "6f19c9be25",
      },
      {
        id: 159,
        word: "桌子",
        h: "桌",
        p: "zhuō",
        src: "e03a621468",
      },
      {
        id: 160,
        word: "甜菜",
        h: "甜",
        p: "tián",
        src: "f24fca2f84",
      },
      {
        id: 161,
        word: "勇敢",
        h: "勇",
        p: "yǒng",
        src: "167bc86eba",
      },
      {
        id: 162,
        word: "神州",
        h: "州",
        p: "zhōu",
        src: "1b0befffb6",
      },
      {
        id: 163,
        word: "中华",
        h: "华",
        p: "huá",
        src: "945d70032b",
      },
      {
        id: 164,
        word: "民族",
        h: "族",
        p: "zú",
        src: "43ba903f4a",
      },
      {
        id: 165,
        word: "大街",
        h: "街",
        p: "jiē",
        src: "8deef94601",
      },
      {
        id: 166,
        word: "飞龙",
        h: "龙",
        p: "lóng",
        src: "0da68be27c",
      },
      {
        id: 167,
        word: "团圆",
        h: "团",
        p: "tuán",
        src: "6bf68382eb",
      },
      {
        id: 168,
        word: "食物",
        h: "食",
        p: "shí",
        src: "7887a4cee3",
      },
      {
        id: 169,
        word: "烤鸭",
        h: "鸭",
        p: "yā",
        src: "0beaa6c2ed",
      },
      {
        id: 170,
        word: "鸡蛋",
        h: "蛋",
        p: "dàn",
        src: "96e4f93b41",
      },
      {
        id: 171,
        word: "梦想",
        h: "梦",
        p: "mèng",
        src: "438f0e4a5f",
      },
      {
        id: 172,
        word: "森林",
        h: "森",
        p: "sēn",
        src: "446fcef1ba",
      },
      {
        id: 173,
        word: "精灵",
        h: "灵",
        p: "líng",
        src: "01550b13a5",
      },
      {
        id: 174,
        word: "波纹",
        h: "纹",
        p: "wén",
        src: "25d401d56c",
      },
      {
        id: 175,
        word: "兄弟",
        h: "弟",
        p: "dì",
        src: "ac1b379f77",
      },
      {
        id: 176,
        word: "教室",
        h: "室",
        p: "shì",
        src: "d1b89acef1",
      },
      {
        id: 177,
        word: "班级",
        h: "班",
        p: "bān",
        src: "00df64559c",
      },
      {
        id: 178,
        word: "愿望",
        h: "愿",
        p: "yuàn",
        src: "700a0b109a",
      },
      {
        id: 179,
        word: "麦田",
        h: "麦",
        p: "mài",
        src: "fb8717e03b",
      },
      {
        id: 180,
        word: "窗户",
        h: "窗",
        p: "chuāng",
        src: "a2ad97931b",
      },
      {
        id: 181,
        word: "山岭",
        h: "岭",
        p: "lǐng",
        src: "7998eb6006",
      },
      {
        id: 182,
        word: "莲花",
        h: "莲",
        p: "lián",
        src: "ec6d00b48b",
      },
      {
        id: 183,
        word: "黑夜",
        h: "黑",
        p: "hēi",
        src: "d562d3b0d0",
      },
      {
        id: 184,
        word: "针线",
        h: "针",
        p: "zhēn",
        src: "1c59ed0b03",
      },
      {
        id: 185,
        word: "宇宙",
        h: "宙",
        p: "zhòu",
        src: "4c94819dcf",
      },
      {
        id: 186,
        word: "商店",
        h: "店",
        p: "diàn",
        src: "822841494c",
      },
      {
        id: 187,
        word: "青蛙",
        h: "蛙",
        p: "wā",
        src: "0dd04de923",
      },
      {
        id: 188,
        word: "泉水",
        h: "泉",
        p: "quán",
        src: "c77a61e90d",
      },
      {
        id: 189,
        word: "游泳",
        h: "泳",
        p: "yǒng",
        src: "1558553cd6",
      },
      {
        id: 190,
        word: "炎热",
        h: "炎",
        p: "yán",
        src: "8299cf3bce",
      },
      {
        id: 191,
        word: "洪水",
        h: "洪",
        p: "hóng",
        src: "4d77b537e4",
      },
      {
        id: 192,
        word: "山坡",
        h: "坡",
        p: "pō",
        src: "b6b7ad398e",
      },
      {
        id: 193,
        word: "足球",
        h: "球",
        p: "qiú",
        src: "3d187f2bfe",
      },
      {
        id: 194,
        word: "招手",
        h: "招",
        p: "zhāo",
        src: "1d512a5fc1",
      },
      {
        id: 195,
        word: "呼吸",
        h: "呼",
        p: "hū",
        src: "b5686eb7ce",
      },
      {
        id: 196,
        word: "飘扬",
        h: "飘",
        p: "piāo",
        src: "bd87efec02",
      },
      {
        id: 197,
        word: "读书",
        h: "读",
        p: "dú",
        src: "c8c0f28f8e",
      },
      {
        id: 198,
        word: "热闹",
        h: "热",
        p: "rè",
        src: "3607bc93a3",
      },
      {
        id: 199,
        word: "粗细",
        h: "粗",
        p: "cū",
        src: "cc3aaf903f",
      },
      {
        id: 200,
        word: "强壮",
        h: "壮",
        p: "zhuàng",
        src: "49b52c49d8",
      },
      {
        id: 201,
        word: "洁白",
        h: "洁",
        p: "jié",
        src: "9bc768819f",
      },
      {
        id: 202,
        word: "湿润",
        h: "湿",
        p: "shī",
        src: "5d2c903f50",
      },
      {
        id: 203,
        word: "笛子",
        h: "笛",
        p: "dí",
        src: "6eebfa6e98",
      },
      {
        id: 204,
        word: "家庭",
        h: "庭",
        p: "tíng",
        src: "8956d380e3",
      },
      {
        id: 205,
        word: "未来",
        h: "未",
        p: "wèi",
        src: "cab4fcd02c",
      },
      {
        id: 206,
        word: "寒冷",
        h: "寒",
        p: "hán",
        src: "c1c6c8589f",
      },
      {
        id: 207,
        word: "小径",
        h: "径",
        p: "jìng",
        src: "078b0c3092",
      },
      {
        id: 208,
        word: "枫叶",
        h: "枫",
        p: "fēng",
        src: "2b50b27477",
      },
      {
        id: 209,
        word: "秋霜",
        h: "霜",
        p: "shuāng",
        src: "c8e0012a7a",
      },
      {
        id: 210,
        word: "晴朗",
        h: "朗",
        p: "lǎng",
        src: "7e5cf94b26",
      },
      {
        id: 211,
        word: "水晶",
        h: "晶",
        p: "jīng",
        src: "d471937421",
      },
      {
        id: 212,
        word: "珍珠",
        h: "珠",
        p: "zhū",
        src: "b0f7d8131b",
      },
      {
        id: 213,
        word: "脚印",
        h: "印",
        p: "yìn",
        src: "05db94acf2",
      },
      {
        id: 214,
        word: "邮票",
        h: "邮",
        p: "yóu",
        src: "0d43631749",
      },
      {
        id: 215,
        word: "菊花",
        h: "菊",
        p: "jú",
        src: "831b3af9a5",
      },
      {
        id: 216,
        word: "房屋",
        h: "屋",
        p: "wū",
        src: "5f73d21e9b",
      },
      {
        id: 217,
        word: "木板",
        h: "板",
        p: "bǎn",
        src: "f1cb0bac89",
      },
      {
        id: 218,
        word: "准备",
        h: "准",
        p: "zhǔn",
        src: "c6d04d8328",
      },
      {
        id: 219,
        word: "等待",
        h: "等",
        p: "děng",
        src: "0548826c1a",
      },
      {
        id: 220,
        word: "爬山",
        h: "爬",
        p: "pá",
        src: "e01df481e6",
      },
      {
        id: 221,
        word: "晒干",
        h: "晒",
        p: "shài",
        src: "6fc2eeea10",
      },
      {
        id: 222,
        word: "祖国",
        h: "祖",
        p: "zǔ",
        src: "734ade1bd6",
      },
      {
        id: 223,
        word: "摇头",
        h: "摇",
        p: "yáo",
        src: "f5ace6e49a",
      },
      {
        id: 224,
        word: "停车",
        h: "停",
        p: "tíng",
        src: "5689500011",
      },
      {
        id: 225,
        word: "羽毛",
        h: "羽",
        p: "yǔ",
        src: "844d2ee1cb",
      },
      {
        id: 226,
        word: "翠绿",
        h: "翠",
        p: "cuì",
        src: "9bc1cca21a",
      },
      {
        id: 227,
        word: "安静",
        h: "静",
        p: "jìng",
        src: "b7162e7624",
      },
      {
        id: 228,
        word: "风景",
        h: "景",
        p: "jǐng",
        src: "c43ca42b47",
      },
      {
        id: 229,
        word: "优秀",
        h: "优",
        p: "yōu",
        src: "a48e918e4c",
      },
      {
        id: 230,
        word: "岩石",
        h: "岩",
        p: "yán",
        src: "337830c932",
      },
      {
        id: 231,
        word: "小鹿",
        h: "鹿",
        p: "lù",
        src: "a9bf009da7",
      },
      {
        id: 232,
        word: "茂盛",
        h: "茂",
        p: "mào",
        src: "d9aed6b090",
      },
      {
        id: 233,
        word: "帆船",
        h: "帆",
        p: "fān",
        src: "9e52e752a5",
      },
      {
        id: 234,
        word: "演奏",
        h: "奏",
        p: "zòu",
        src: "5608b16597",
      },
      {
        id: 235,
        word: "钢琴",
        h: "琴",
        p: "qín",
        src: "3cbedf6b48",
      },
      {
        id: 236,
        word: "柔软",
        h: "柔",
        p: "róu",
        src: "e185de95fa",
      },
      {
        id: 237,
        word: "感动",
        h: "感",
        p: "gǎn",
        src: "745bcd28cc",
      },
      {
        id: 238,
        word: "鸣叫",
        h: "鸣",
        p: "míng",
        src: "4021063b9d",
      },
      {
        id: 239,
        word: "奥秘",
        h: "秘",
        p: "mì",
        src: "d868748ce3",
      },
      {
        id: 240,
        word: "融化",
        h: "融",
        p: "róng",
        src: "d862439ad1",
      },
      {
        id: 241,
        word: "燕子",
        h: "燕",
        p: "yàn",
        src: "efdbf51998",
      },
      {
        id: 242,
        word: "发芽",
        h: "芽",
        p: "yá",
        src: "85057251b2",
      },
      {
        id: 243,
        word: "梅花",
        h: "梅",
        p: "méi",
        src: "a821a3f7fa",
      },
      {
        id: 244,
        word: "减少",
        h: "减",
        p: "jiǎn",
        src: "40ca50be65",
      },
      {
        id: 245,
        word: "波浪",
        h: "波",
        p: "bō",
        src: "e004685c3f",
      },
      {
        id: 246,
        word: "集合",
        h: "集",
        p: "jí",
        src: "0357a8cfc1",
      },
      {
        id: 247,
        word: "偶尔",
        h: "偶",
        p: "ǒu",
        src: "1d36d28d6f",
      },
      {
        id: 248,
        word: "荷花",
        h: "荷",
        p: "hé",
        src: "9a8dcd44b9",
      },
      {
        id: 249,
        word: "蓬勃",
        h: "蓬",
        p: "péng",
        src: "ad7ca58732",
      },
      {
        id: 250,
        word: "破裂",
        h: "裂",
        p: "liè",
        src: "f94baeedd2",
      },
      {
        id: 251,
        word: "微笑",
        h: "微",
        p: "wēi",
        src: "ed471288dd",
      },
      {
        id: 252,
        word: "守护",
        h: "守",
        p: "shǒu",
        src: "f4ed796e30",
      },
      {
        id: 253,
        word: "等待",
        h: "待",
        p: "dài",
        src: "6d85bfb3a4",
      },
      {
        id: 254,
        word: "耕地",
        h: "耕",
        p: "gēng",
        src: "198160f1e3",
      },
      {
        id: 255,
        word: "解释",
        h: "释",
        p: "shì",
        src: "7cdd0b0857",
      },
      {
        id: 256,
        word: "善良",
        h: "善",
        p: "shàn",
        src: "5ee6623339",
      },
      {
        id: 257,
        word: "灰尘",
        h: "尘",
        p: "chén",
        src: "691de20222",
      },
      {
        id: 258,
        word: "危险",
        h: "危",
        p: "wēi",
        src: "30b884b27f",
      },
      {
        id: 259,
        word: "免费",
        h: "免",
        p: "miǎn",
        src: "7c52cbcdbd",
      },
      {
        id: 260,
        word: "到达",
        h: "达",
        p: "dá",
        src: "6137d8afcf",
      },
      {
        id: 261,
        word: "实验",
        h: "验",
        p: "yàn",
        src: "e8d80073b4",
      },
      {
        id: 262,
        word: "证明",
        h: "证",
        p: "zhèng",
        src: "f94f6a0661",
      },
      {
        id: 263,
        word: "检查",
        h: "检",
        p: "jiǎn",
        src: "deb984e449",
      },
      {
        id: 264,
        word: "符号",
        h: "符",
        p: "fú",
        src: "cd4c83ec0b",
      },
      {
        id: 265,
        word: "牧场",
        h: "牧",
        p: "mù",
        src: "ffcc8f1049",
      },
      {
        id: 266,
        word: "遥远",
        h: "遥",
        p: "yáo",
        src: "c7c1f70cce",
      },
      {
        id: 267,
        word: "兄弟",
        h: "兄",
        p: "xiōng",
        src: "af583cbdea",
      },
      {
        id: 268,
        word: "伟大",
        h: "伟",
        p: "wěi",
        src: "43b1124ead",
      },
      {
        id: 269,
        word: "创造",
        h: "创",
        p: "chuàng",
        src: "7548e04976",
      },
      {
        id: 270,
        word: "石桥",
        h: "桥",
        p: "qiáo",
        src: "7459bb9414",
      },
      {
        id: 271,
        word: "设计",
        h: "设",
        p: "shè",
        src: "3256fa5b10",
      },
      {
        id: 272,
        word: "历史",
        h: "史",
        p: "shǐ",
        src: "ebbd1b7b95",
      },
      {
        id: 273,
        word: "坚强",
        h: "坚",
        p: "jiān",
        src: "0e6863e16e",
      },
      {
        id: 274,
        word: "救援",
        h: "援",
        p: "yuán",
        src: "7b7c809b1d",
      },
      {
        id: 275,
        word: "姐妹",
        h: "姐",
        p: "jiě",
        src: "78cb48e63a",
      },
      {
        id: 276,
        word: "希望",
        h: "希",
        p: "xī",
        src: "102733e344",
      },
      {
        id: 277,
        word: "容易",
        h: "容",
        p: "róng",
        src: "51178fff41",
      },
      {
        id: 278,
        word: "地震",
        h: "震",
        p: "zhèn",
        src: "be94fb6f3f",
      },
      {
        id: 279,
        word: "垂柳",
        h: "垂",
        p: "chuí",
        src: "11fbb25a6b",
      },
      {
        id: 280,
        word: "染色",
        h: "染",
        p: "rǎn",
        src: "0327ee4729",
      },
      {
        id: 281,
        word: "浪花",
        h: "浪",
        p: "làng",
        src: "735ff7065b",
      },
      {
        id: 282,
        word: "骄傲",
        h: "骄",
        p: "jiāo",
        src: "de6aab6bee",
      },
      {
        id: 283,
        word: "颗粒",
        h: "粒",
        p: "lì",
        src: "f740e09ebb",
      },
      {
        id: 284,
        word: "形状",
        h: "形",
        p: "xíng",
        src: "1b1ac420e3",
      },
      {
        id: 285,
        word: "幻想",
        h: "幻",
        p: "huàn",
        src: "0d840e42ea",
      },
      {
        id: 286,
        word: "光辉",
        h: "辉",
        p: "huī",
        src: "3552147c65",
      },
      {
        id: 287,
        word: "奖品",
        h: "奖",
        p: "jiǎng",
        src: "a78f703a95",
      },
      {
        id: 288,
        word: "根据",
        h: "据",
        p: "jù",
        src: "62f5596bf3",
      },
      {
        id: 289,
        word: "跟随",
        h: "随",
        p: "suí",
        src: "cff94d4ff2",
      },
      {
        id: 290,
        word: "河堤",
        h: "堤",
        p: "dī",
        src: "1fc82b67d2",
      },
      {
        id: 291,
        word: "逐渐",
        h: "逐",
        p: "zhú",
        src: "ae75968d2b",
      },
      {
        id: 292,
        word: "围墙",
        h: "墙",
        p: "qiáng",
        src: "749eb7e123",
      },
      {
        id: 293,
        word: "剩余",
        h: "余",
        p: "yú",
        src: "400ae7702f",
      },
      {
        id: 294,
        word: "繁星",
        h: "繁",
        p: "fán",
        src: "ceb0481cbb",
      },
      {
        id: 295,
        word: "怀抱",
        h: "怀",
        p: "huái",
        src: "4453065fd4",
      },
      {
        id: 296,
        word: "寂静",
        h: "寂",
        p: "jì",
        src: "72afa2bbff",
      },
      {
        id: 297,
        word: "交谈",
        h: "谈",
        p: "tán",
        src: "c4b4dfb338",
      },
      {
        id: 298,
        word: "躺下",
        h: "躺",
        p: "tǎng",
        src: "66a7a579c5",
      },
      {
        id: 299,
        word: "舞蹈",
        h: "舞",
        p: "wǔ",
        src: "95259cef5b",
      },
      {
        id: 300,
        word: "舒服",
        h: "舒",
        p: "shū",
        src: "bd4b2f3b50",
      },
      {
        id: 301,
        word: "合适",
        h: "适",
        p: "shì",
        src: "91f2a214b9",
      },
      {
        id: 302,
        word: "揭开",
        h: "揭",
        p: "jiē",
        src: "d8112b11c5",
      },
      {
        id: 303,
        word: "滚动",
        h: "滚",
        p: "gǔn",
        src: "545652e0f7",
      },
      {
        id: 304,
        word: "探索",
        h: "探",
        p: "tàn",
        src: "70d0b9e8b3",
      },
      {
        id: 305,
        word: "水沟",
        h: "沟",
        p: "gōu",
        src: "4f78560bc3",
      },
      {
        id: 306,
        word: "蚊子",
        h: "蚊",
        p: "wén",
        src: "af9562bd46",
      },
      {
        id: 307,
        word: "绳子",
        h: "绳",
        p: "shéng",
        src: "de047ce2e2",
      },
      {
        id: 308,
        word: "嘴巴",
        h: "嘴",
        p: "zuǐ",
        src: "71639499a1",
      },
      {
        id: 309,
        word: "研究",
        h: "研",
        p: "yán",
        src: "f70aa027d4",
      },
      {
        id: 310,
        word: "驾驶",
        h: "驾",
        p: "jià",
        src: "6728b0b8bd",
      },
      {
        id: 311,
        word: "帽子",
        h: "帽",
        p: "mào",
        src: "05e40ba813",
      },
      {
        id: 312,
        word: "山峰",
        h: "峰",
        p: "fēng",
        src: "c02dfa4526",
      },
      {
        id: 313,
        word: "评价",
        h: "评",
        p: "píng",
        src: "b0f7b650f3",
      },
      {
        id: 314,
        word: "老虎",
        h: "虎",
        p: "hǔ",
        src: "e23df98079",
      },
      {
        id: 315,
        word: "操场",
        h: "操",
        p: "cāo",
        src: "99bd0a14ad",
      },
      {
        id: 316,
        word: "嫩绿",
        h: "嫩",
        p: "nèn",
        src: "53aea106b9",
      },
      {
        id: 317,
        word: "痕迹",
        h: "迹",
        p: "jì",
        src: "b98ef79c5b",
      },
      {
        id: 318,
        word: "住宅",
        h: "宅",
        p: "zhái",
        src: "d74735d11c",
      },
      {
        id: 319,
        word: "选择",
        h: "选",
        p: "xuǎn",
        src: "00da949352",
      },
      {
        id: 320,
        word: "地址",
        h: "址",
        p: "zhǐ",
        src: "c069b79933",
      },
      {
        id: 321,
        word: "大厅",
        h: "厅",
        p: "tīng",
        src: "7d65a8e45c",
      },
      {
        id: 322,
        word: "修理",
        h: "修",
        p: "xiū",
        src: "3c32d4efc5",
      },
      {
        id: 323,
        word: "增加",
        h: "增",
        p: "zēng",
        src: "4dec6b48ae",
      },
      {
        id: 324,
        word: "睡醒",
        h: "醒",
        p: "xǐng",
        src: "8fb01bdfcf",
      },
      {
        id: 325,
        word: "翻开",
        h: "翻",
        p: "fān",
        src: "6112634fe0",
      },
      {
        id: 326,
        word: "缓慢",
        h: "缓",
        p: "huǎn",
        src: "ae9f352a8d",
      },
      {
        id: 327,
        word: "支撑",
        h: "撑",
        p: "chēng",
        src: "99775ac8fd",
      },
      {
        id: 328,
        word: "闪耀",
        h: "耀",
        p: "yào",
        src: "e14249ee36",
      },
      {
        id: 329,
        word: "整齐",
        h: "整",
        p: "zhěng",
        src: "96dc1a3ec5",
      },
      {
        id: 330,
        word: "攀登",
        h: "攀",
        p: "pān",
        src: "4c00323ad9",
      },
      {
        id: 331,
        word: "猴子",
        h: "猴",
        p: "hóu",
        src: "9cccc8cdd4",
      },
      {
        id: 332,
        word: "鼓掌",
        h: "鼓",
        p: "gǔ",
        src: "2f603cc392",
      },
      {
        id: 333,
        word: "智慧",
        h: "智",
        p: "zhì",
        src: "d1b1787fa9",
      },
      {
        id: 334,
        word: "镜子",
        h: "镜",
        p: "jìng",
        src: "d2de6ac0ce",
      },
      {
        id: 335,
        word: "狮子",
        h: "狮",
        p: "shī",
        src: "68b2e979b1",
      },
      {
        id: 336,
        word: "稀少",
        h: "稀",
        p: "xī",
        src: "47bce01caf",
      },
      {
        id: 337,
        word: "蝴蝶",
        h: "蝶",
        p: "dié",
        src: "6b13399052",
      },
      {
        id: 338,
        word: "徐缓",
        h: "徐",
        p: "xú",
        src: "cd5ee6d587",
      },
      {
        id: 339,
        word: "茅屋",
        h: "茅",
        p: "máo",
        src: "35ec7594a2",
      },
      {
        id: 340,
        word: "屋檐",
        h: "檐",
        p: "yán",
        src: "951f63aeb1",
      },
      {
        id: 341,
        word: "构成",
        h: "构",
        p: "gòu",
        src: "c5c0a45a1e",
      },
      {
        id: 342,
        word: "装饰",
        h: "饰",
        p: "shì",
        src: "b4a02ca082",
      },
      {
        id: 343,
        word: "凤凰",
        h: "凤",
        p: "fèng",
        src: "783aa24e9f",
      },
      {
        id: 344,
        word: "顺序",
        h: "序",
        p: "xù",
        src: "95bfd01734",
      },
      {
        id: 345,
        word: "投球",
        h: "投",
        p: "tóu",
        src: "c23ecb8626",
      },
      {
        id: 346,
        word: "绘画",
        h: "绘",
        p: "huì",
        src: "58121c0253",
      },
      {
        id: 347,
        word: "和谐",
        h: "谐",
        p: "xié",
        src: "49828d7d38",
      },
      {
        id: 348,
        word: "安慰",
        h: "慰",
        p: "wèi",
        src: "d8029946e7",
      },
      {
        id: 349,
        word: "锐利",
        h: "锐",
        p: "ruì",
        src: "51cecf569f",
      },
      {
        id: 350,
        word: "沙滩",
        h: "滩",
        p: "tān",
        src: "e7e3e15302",
      },
      {
        id: 351,
        word: "闪烁",
        h: "烁",
        p: "shuò",
        src: "e5b05a11ba",
      },
      {
        id: 352,
        word: "老鹰",
        h: "鹰",
        p: "yīng",
        src: "383bedd96d",
      },
      {
        id: 353,
        word: "午餐",
        h: "餐",
        p: "cān",
        src: "fbe94182ba",
      },
      {
        id: 354,
        word: "详细",
        h: "详",
        p: "xiáng",
        src: "f61e7bfa98",
      },
      {
        id: 355,
        word: "鸽子",
        h: "鸽",
        p: "gē",
        src: "0d408872d0",
      },
      {
        id: 356,
        word: "描写",
        h: "描",
        p: "miáo",
        src: "6914baf557",
      },
      {
        id: 357,
        word: "隧道",
        h: "隧",
        p: "suì",
        src: "f10dfa549a",
      },
      {
        id: 358,
        word: "形态",
        h: "态",
        p: "tài",
        src: "6989f9054f",
      },
      {
        id: 359,
        word: "羽翼",
        h: "翼",
        p: "yì",
        src: "2074ec6cae",
      },
      {
        id: 360,
        word: "拥抱",
        h: "拥",
        p: "yōng",
        src: "1a2e904b35",
      },
      {
        id: 361,
        word: "箱子",
        h: "箱",
        p: "xiāng",
        src: "03131b04e1",
      },
      {
        id: 362,
        word: "蔬菜",
        h: "蔬",
        p: "shū",
        src: "f853a87d81",
      },
      {
        id: 363,
        word: "钢铁",
        h: "钢",
        p: "gāng",
        src: "db5fcaae6f",
      },
      {
        id: 364,
        word: "健康",
        h: "健",
        p: "jiàn",
        src: "2909834670",
      },
      {
        id: 365,
        word: "预防",
        h: "防",
        p: "fáng",
        src: "98722e2578",
      },
      {
        id: 366,
        word: "漫长",
        h: "漫",
        p: "màn",
        src: "f6bb3288a5",
      },
      {
        id: 367,
        word: "藤条",
        h: "藤",
        p: "téng",
        src: "20f26ff060",
      },
      {
        id: 368,
        word: "波涛",
        h: "涛",
        p: "tāo",
        src: "61d9a4f71b",
      },
      {
        id: 369,
        word: "躲藏",
        h: "躲",
        p: "duǒ",
        src: "3ef8b88977",
      },
      {
        id: 370,
        word: "指挥",
        h: "挥",
        p: "huī",
        src: "7bdb0b21f2",
      },
      {
        id: 371,
        word: "晚霞",
        h: "霞",
        p: "xiá",
        src: "bc46451f01",
      },
      {
        id: 372,
        word: "忧愁",
        h: "忧",
        p: "yōu",
        src: "365f326170",
      },
      {
        id: 373,
        word: "职业",
        h: "职",
        p: "zhí",
        src: "16d8f1c14e",
      },
      {
        id: 374,
        word: "花盆",
        h: "盆",
        p: "pén",
        src: "e44d14753c",
      },
      {
        id: 375,
        word: "忠心",
        h: "忠",
        p: "zhōng",
        src: "2b907bf858",
      },
      {
        id: 376,
        word: "警察",
        h: "警",
        p: "jǐng",
        src: "4312df0c0f",
      },
      {
        id: 377,
        word: "敏捷",
        h: "敏",
        p: "mǐn",
        src: "cfaa709b92",
      },
      {
        id: 378,
        word: "杜鹃",
        h: "鹃",
        p: "juān",
        src: "3ab2a07fe6",
      },
      {
        id: 379,
        word: "竹笋",
        h: "笋",
        p: "sǔn",
        src: "0bf0190715",
      },
      {
        id: 380,
        word: "源头",
        h: "源",
        p: "yuán",
        src: "bd1c052092",
      },
      {
        id: 381,
        word: "博士",
        h: "博",
        p: "bó",
        src: "b0f57f1310",
      },
      {
        id: 382,
        word: "大雁",
        h: "雁",
        p: "yàn",
        src: "1fb4e375cc",
      },
      {
        id: 383,
        word: "跟踪",
        h: "踪",
        p: "zōng",
        src: "eba3f42c11",
      },
      {
        id: 384,
        word: "欣赏",
        h: "欣",
        p: "xīn",
        src: "164b3794f1",
      },
      {
        id: 385,
        word: "兰花",
        h: "兰",
        p: "lán",
        src: "fcdd53d9e1",
      },
      {
        id: 386,
        word: "依靠",
        h: "靠",
        p: "kào",
        src: "77ad354016",
      },
      {
        id: 387,
        word: "糕点",
        h: "糕",
        p: "gāo",
        src: "2f5cdd370e",
      },
      {
        id: 388,
        word: "饼干",
        h: "饼",
        p: "bǐng",
        src: "31b24b9242",
      },
      {
        id: 389,
        word: "茶叶",
        h: "茶",
        p: "chá",
        src: "8349e95893",
      },
      {
        id: 390,
        word: "荒地",
        h: "荒",
        p: "huāng",
        src: "44a329bea2",
      },
      {
        id: 391,
        word: "广播",
        h: "播",
        p: "bō",
        src: "a4f2e51639",
      },
      {
        id: 392,
        word: "浇水",
        h: "浇",
        p: "jiāo",
        src: "0cb40516b9",
      },
      {
        id: 393,
        word: "亭子",
        h: "亭",
        p: "tíng",
        src: "9789ab24c9",
      },
      {
        id: 394,
        word: "简单",
        h: "简",
        p: "jiǎn",
        src: "bee1d3bbbc",
      },
      {
        id: 395,
        word: "宽阔",
        h: "阔",
        p: "kuò",
        src: "99d52383c3",
      },
      {
        id: 396,
        word: "距离",
        h: "距",
        p: "jù",
        src: "215bf5795a",
      },
      {
        id: 397,
        word: "铜铃",
        h: "铜",
        p: "tóng",
        src: "4463c1c25c",
      },
      {
        id: 398,
        word: "抵抗",
        h: "抗",
        p: "kàng",
        src: "ab6f7e69a8",
      },
      {
        id: 399,
        word: "商议",
        h: "议",
        p: "yì",
        src: "af745e6462",
      },
      {
        id: 400,
        word: "承诺",
        h: "诺",
        p: "nuò",
        src: "4c43715ea4",
      },
      {
        id: 401,
        word: "字典",
        h: "典",
        p: "diǎn",
        src: "ba7794b5e9",
      },
      {
        id: 402,
        word: "比赛",
        h: "赛",
        p: "sài",
        src: "14c50c9c6d",
      },
      {
        id: 403,
        word: "超过",
        h: "超",
        p: "chāo",
        src: "c462960664",
      },
      {
        id: 404,
        word: "峡谷",
        h: "峡",
        p: "xiá",
        src: "a4445e8782",
      },
      {
        id: 405,
        word: "早晨",
        h: "晨",
        p: "chén",
        src: "f61a99fe49",
      },
      {
        id: 406,
        word: "悲伤",
        h: "悲",
        p: "bēi",
        src: "11ddc4576f",
      },
      {
        id: 407,
        word: "岗位",
        h: "岗",
        p: "gǎng",
        src: "965d492afb",
      },
      {
        id: 408,
        word: "报酬",
        h: "酬",
        p: "chóu",
        src: "b837477f33",
      },
      {
        id: 409,
        word: "叮嘱",
        h: "嘱",
        p: "zhǔ",
        src: "5e966a4828",
      },
      {
        id: 410,
        word: "焦急",
        h: "焦",
        p: "jiāo",
        src: "77d4f28e3e",
      },
      {
        id: 411,
        word: "灾害",
        h: "灾",
        p: "zāi",
        src: "6a7659f8e1",
      },
      {
        id: 412,
        word: "幸福",
        h: "幸",
        p: "xìng",
        src: "3c4e086ef3",
      },
      {
        id: 413,
        word: "柴火",
        h: "柴",
        p: "chái",
        src: "b339df02ca",
      },
      {
        id: 414,
        word: "珍贵",
        h: "珍",
        p: "zhēn",
        src: "63878a3150",
      },
      {
        id: 415,
        word: "欧洲",
        h: "欧",
        p: "ōu",
        src: "e6f5f1ffda",
      },
      {
        id: 416,
        word: "潜水",
        h: "潜",
        p: "qián",
        src: "6fa4f8cff2",
      },
      {
        id: 417,
        word: "腾飞",
        h: "腾",
        p: "téng",
        src: "ab00c2210e",
      },
      {
        id: 418,
        word: "旅途",
        h: "途",
        p: "tú",
        src: "0f456164a5",
      },
      {
        id: 419,
        word: "宫殿",
        h: "殿",
        p: "diàn",
        src: "3a7b4a106c",
      },
      {
        id: 420,
        word: "摄影",
        h: "摄",
        p: "shè",
        src: "e73852456b",
      },
      {
        id: 421,
        word: "粮食",
        h: "粮",
        p: "liáng",
        src: "b88d1395ae",
      },
      {
        id: 422,
        word: "棉花",
        h: "棉",
        p: "mián",
        src: "4b811c8c9a",
      },
      {
        id: 423,
        word: "煤炭",
        h: "煤",
        p: "méi",
        src: "52ab162a43",
      },
      {
        id: 424,
        word: "细菌",
        h: "菌",
        p: "jūn",
        src: "f585763505",
      },
      {
        id: 425,
        word: "基础",
        h: "基",
        p: "jī",
        src: "179a1cacac",
      },
      {
        id: 426,
        word: "慈爱",
        h: "慈",
        p: "cí",
        src: "824336958f",
      },
      {
        id: 427,
        word: "忙碌",
        h: "碌",
        p: "lù",
        src: "07fa2735f3",
      },
      {
        id: 428,
        word: "酷暑",
        h: "暑",
        p: "shǔ",
        src: "dfe08d971a",
      },
      {
        id: 429,
        word: "彩虹",
        h: "虹",
        p: "hóng",
        src: "e1eb7a41de",
      },
      {
        id: 430,
        word: "凯旋",
        h: "凯",
        p: "kǎi",
        src: "b9e1873d42",
      },
      {
        id: 431,
        word: "勉励",
        h: "勉",
        p: "miǎn",
        src: "7743724339",
      },
      {
        id: 432,
        word: "白昼",
        h: "昼",
        p: "zhòu",
        src: "8a8c41dfc0",
      },
      {
        id: 433,
        word: "桑树",
        h: "桑",
        p: "sāng",
        src: "1ceea22f37",
      },
      {
        id: 434,
        word: "拂晓",
        h: "晓",
        p: "xiǎo",
        src: "32c855564c",
      },
      {
        id: 435,
        word: "樱桃",
        h: "樱",
        p: "yīng",
        src: "ccc7f64bd3",
      },
      {
        id: 436,
        word: "锄头",
        h: "锄",
        p: "chú",
        src: "9f8555f0b7",
      },
      {
        id: 437,
        word: "水瓢",
        h: "瓢",
        p: "piáo",
        src: "2b62888418",
      },
      {
        id: 438,
        word: "监督",
        h: "督",
        p: "dū",
        src: "e0dbdcfddf",
      },
      {
        id: 439,
        word: "遮挡",
        h: "遮",
        p: "zhē",
        src: "971d6c021f",
      },
      {
        id: 440,
        word: "油漆",
        h: "漆",
        p: "qī",
        src: "7eb4000018",
      },
      {
        id: 441,
        word: "疑问",
        h: "疑",
        p: "yí",
        src: "0a494fcf18",
      },
      {
        id: 442,
        word: "山寨",
        h: "寨",
        p: "zhài",
        src: "af6d5aab10",
      },
      {
        id: 443,
        word: "呐喊",
        h: "呐",
        p: "nà",
        src: "4a410c13b6",
      },
      {
        id: 444,
        word: "山冈",
        h: "冈",
        p: "gāng",
        src: "2ddf1d5143",
      },
      {
        id: 445,
        word: "饥饿",
        h: "饥",
        p: "jī",
        src: "6e0f8755c6",
      },
      {
        id: 446,
        word: "碟子",
        h: "碟",
        p: "dié",
        src: "e66646fc98",
      },
      {
        id: 447,
        word: "榜样",
        h: "榜",
        p: "bǎng",
        src: "33065e6cd2",
      },
      {
        id: 448,
        word: "熟悉",
        h: "悉",
        p: "xī",
        src: "734362f37c",
      },
      {
        id: 449,
        word: "坠落",
        h: "坠",
        p: "zhuì",
        src: "1e85ce20a3",
      },
      {
        id: 450,
        word: "篱笆",
        h: "篱",
        p: "lí",
        src: "28ff4cc2c6",
      },
      {
        id: 451,
        word: "山岳",
        h: "岳",
        p: "yuè",
        src: "827ecffb7e",
      },
      {
        id: 452,
        word: "遗产",
        h: "遗",
        p: "yí",
        src: "c11d853d14",
      },
      {
        id: 453,
        word: "拟定",
        h: "拟",
        p: "nǐ",
        src: "07c0e6d563",
      },
      {
        id: 454,
        word: "谋划",
        h: "谋",
        p: "móu",
        src: "1e9a1fc1e6",
      },
      {
        id: 455,
        word: "锻炼",
        h: "锻",
        p: "duàn",
        src: "c50d13ccc5",
      },
      {
        id: 456,
        word: "特殊",
        h: "殊",
        p: "shū",
        src: "2ea47b9062",
      },
      {
        id: 457,
        word: "尊敬",
        h: "尊",
        p: "zūn",
        src: "e8d1134621",
      },
      {
        id: 458,
        word: "签字",
        h: "签",
        p: "qiān",
        src: "d117de57f3",
      },
      {
        id: 459,
        word: "庆祝",
        h: "庆",
        p: "qìng",
        src: "0f09af68ed",
      },
      {
        id: 460,
        word: "年龄",
        h: "龄",
        p: "líng",
        src: "20b86e7aaa",
      },
      {
        id: 461,
        word: "崭新",
        h: "崭",
        p: "zhǎn",
        src: "50621a577d",
      },
      {
        id: 462,
        word: "手腕",
        h: "腕",
        p: "wàn",
        src: "4a44128835",
      },
      {
        id: 463,
        word: "腮红",
        h: "腮",
        p: "sāi",
        src: "98a5ab6a78",
      },
      {
        id: 464,
        word: "喉咙",
        h: "喉",
        p: "hóu",
        src: "900c2d1d76",
      },
      {
        id: 465,
        word: "障碍",
        h: "障",
        p: "zhàng",
        src: "6bf306f9cb",
      },
      {
        id: 466,
        word: "捏住",
        h: "捏",
        p: "niē",
        src: "82dc596b2c",
      },
      {
        id: 467,
        word: "赞誉",
        h: "誉",
        p: "yù",
        src: "e71008ac85",
      },
      {
        id: 468,
        word: "输赢",
        h: "赢",
        p: "yíng",
        src: "c7eac0c7f3",
      },
      {
        id: 469,
        word: "策略",
        h: "策",
        p: "cè",
        src: "6c588cce04",
      },
      {
        id: 470,
        word: "推荐",
        h: "荐",
        p: "jiàn",
        src: "8373d06c33",
      },
      {
        id: 471,
        word: "航线",
        h: "航",
        p: "háng",
        src: "37786c2502",
      },
      {
        id: 472,
        word: "船舱",
        h: "舱",
        p: "cāng",
        src: "a695571f6a",
      },
      {
        id: 473,
        word: "海鸥",
        h: "鸥",
        p: "ōu",
        src: "b5622b03e0",
      },
      {
        id: 474,
        word: "快艇",
        h: "艇",
        p: "tǐng",
        src: "7ec1ff090c",
      },
      {
        id: 475,
        word: "码头",
        h: "码",
        p: "mǎ",
        src: "c030ea0d85",
      },
      {
        id: 476,
        word: "眺望",
        h: "眺",
        p: "tiào",
        src: "5f4227bf0d",
      },
      {
        id: 477,
        word: "奔驰",
        h: "驰",
        p: "chí",
        src: "769f4b8109",
      },
      {
        id: 478,
        word: "恢复",
        h: "恢",
        p: "huī",
        src: "f87960c084",
      },
      {
        id: 479,
        word: "享受",
        h: "享",
        p: "xiǎng",
        src: "adeff82daf",
      },
      {
        id: 480,
        word: "吟唱",
        h: "吟",
        p: "yín",
        src: "b5fe1b4ead",
      },
      {
        id: 481,
        word: "骏马",
        h: "骏",
        p: "jùn",
        src: "8c71446a28",
      },
      {
        id: 482,
        word: "马蹄",
        h: "蹄",
        p: "tí",
        src: "e26f9ce046",
      },
      {
        id: 483,
        word: "礼貌",
        h: "貌",
        p: "mào",
        src: "0fe4729565",
      },
      {
        id: 484,
        word: "点缀",
        h: "缀",
        p: "zhuì",
        src: "febd5753e3",
      },
      {
        id: 485,
        word: "优雅",
        h: "雅",
        p: "yǎ",
        src: "d7fc9db9ef",
      },
      {
        id: 486,
        word: "花簇",
        h: "簇",
        p: "cù",
        src: "e00695a80f",
      },
      {
        id: 487,
        word: "品德",
        h: "德",
        p: "dé",
        src: "58c05eb313",
      },
      {
        id: 488,
        word: "暮色",
        h: "暮",
        p: "mù",
        src: "b6cbe6f1ba",
      },
      {
        id: 489,
        word: "旷野",
        h: "旷",
        p: "kuàng",
        src: "573807fdb9",
      },
      {
        id: 490,
        word: "喜鹊",
        h: "鹊",
        p: "què",
        src: "ba02ddbc02",
      },
      {
        id: 491,
        word: "蝉鸣",
        h: "蝉",
        p: "chán",
        src: "b73e6720ca",
      },
      {
        id: 492,
        word: "纪律",
        h: "律",
        p: "lǜ",
        src: "0256b1e16e",
      },
      {
        id: 493,
        word: "悬崖",
        h: "崖",
        p: "yá",
        src: "8a02387467",
      },
      {
        id: 494,
        word: "渡口",
        h: "渡",
        p: "dù",
        src: "df8eb8d301",
      },
      {
        id: 495,
        word: "线索",
        h: "索",
        p: "suǒ",
        src: "1c3acbefba",
      },
      {
        id: 496,
        word: "连贯",
        h: "贯",
        p: "guàn",
        src: "0a93f411d2",
      },
      {
        id: 497,
        word: "棋盘",
        h: "棋",
        p: "qí",
        src: "bcfa7af7ce",
      },
      {
        id: 498,
        word: "沸腾",
        h: "沸",
        p: "fèi",
        src: "2d6472169a",
      },
      {
        id: 499,
        word: "昂首",
        h: "昂",
        p: "áng",
        src: "f735fc851e",
      },
      {
        id: 500,
        word: "自豪",
        h: "豪",
        p: "háo",
        src: "7f812e0326",
      },
      {
        id: 501,
        word: "迈步",
        h: "迈",
        p: "mài",
        src: "7a9f45a1ad",
      },
      {
        id: 502,
        word: "政府",
        h: "政",
        p: "zhèng",
        src: "a692e73cad",
      },
      {
        id: 503,
        word: "宣布",
        h: "宣",
        p: "xuān",
        src: "4cdcee49d9",
      },
      {
        id: 504,
        word: "石榴",
        h: "榴",
        p: "liú",
        src: "40f0a60d15",
      },
      {
        id: 505,
        word: "嗓音",
        h: "嗓",
        p: "sǎng",
        src: "49f9f98a52",
      },
      {
        id: 506,
        word: "幕布",
        h: "幕",
        p: "mù",
        src: "84c70b00bd",
      },
      {
        id: 507,
        word: "搜寻",
        h: "搜",
        p: "sōu",
        src: "ffeef4e236",
      },
      {
        id: 508,
        word: "液体",
        h: "液",
        p: "yè",
        src: "d2ddb21167",
      },
      {
        id: 509,
        word: "熄灭",
        h: "熄",
        p: "xī",
        src: "f24ee4bd5a",
      },
      {
        id: 510,
        word: "拼搏",
        h: "搏",
        p: "bó",
        src: "7855ad0c90",
      },
      {
        id: 511,
        word: "雕刻",
        h: "雕",
        p: "diāo",
        src: "27f12e5253",
      },
      {
        id: 512,
        word: "谜语",
        h: "谜",
        p: "mí",
        src: "0f93c04132",
      },
      {
        id: 513,
        word: "轨道",
        h: "轨",
        p: "guǐ",
        src: "23cb69c2bb",
      },
      {
        id: 514,
        word: "斑点",
        h: "斑",
        p: "bān",
        src: "8664168c3c",
      },
      {
        id: 515,
        word: "干燥",
        h: "燥",
        p: "zào",
        src: "84e317e363",
      },
      {
        id: 516,
        word: "沙漠",
        h: "漠",
        p: "mò",
        src: "82e4e20a78",
      },
      {
        id: 517,
        word: "黎明",
        h: "黎",
        p: "lí",
        src: "85f2bfa7d7",
      },
      {
        id: 518,
        word: "流淌",
        h: "淌",
        p: "tǎng",
        src: "8559276f73",
      },
      {
        id: 519,
        word: "盯住",
        h: "盯",
        p: "dīng",
        src: "9b37a2f1bd",
      },
      {
        id: 520,
        word: "倚靠",
        h: "倚",
        p: "yǐ",
        src: "d2328dd4d2",
      },
      {
        id: 521,
        word: "聚会",
        h: "聚",
        p: "jù",
        src: "f105b48303",
      },
      {
        id: 522,
        word: "窗帘",
        h: "帘",
        p: "lián",
        src: "477b4663a6",
      },
      {
        id: 523,
        word: "包裹",
        h: "裹",
        p: "guǒ",
        src: "ddba943642",
      },
      {
        id: 524,
        word: "资源",
        h: "资",
        p: "zī",
        src: "2b68ef8b84",
      },
      {
        id: 525,
        word: "黄莺",
        h: "莺",
        p: "yīng",
        src: "f9e64f5fa9",
      },
      {
        id: 526,
        word: "喜悦",
        h: "悦",
        p: "yuè",
        src: "503c9b6023",
      },
      {
        id: 527,
        word: "水藻",
        h: "藻",
        p: "zǎo",
        src: "f392a7147d",
      },
      {
        id: 528,
        word: "大蒜",
        h: "蒜",
        p: "suàn",
        src: "5ff0d01d79",
      },
      {
        id: 529,
        word: "米醋",
        h: "醋",
        p: "cù",
        src: "90f2986767",
      },
      {
        id: 530,
        word: "饺子",
        h: "饺",
        p: "jiǎo",
        src: "e949109e65",
      },
      {
        id: 531,
        word: "搅拌",
        h: "拌",
        p: "bàn",
        src: "8bebd2b4c8",
      },
      {
        id: 532,
        word: "眨眼",
        h: "眨",
        p: "zhǎ",
        src: "e818430f9a",
      },
      {
        id: 533,
        word: "元宵",
        h: "宵",
        p: "xiāo",
        src: "63879f3fcc",
      },
      {
        id: 534,
        word: "燃烧",
        h: "燃",
        p: "rán",
        src: "b49280aec0",
      },
      {
        id: 535,
        word: "祝贺",
        h: "贺",
        p: "hè",
        src: "309cb4166c",
      },
      {
        id: 536,
        word: "骆驼",
        h: "骆",
        p: "luò",
        src: "3d983491f0",
      },
      {
        id: 537,
        word: "腊月",
        h: "腊",
        p: "là",
        src: "996974f494",
      },
      {
        id: 538,
        word: "稀粥",
        h: "粥",
        p: "zhōu",
        src: "6038f0edf2",
      },
      {
        id: 539,
        word: "筷子",
        h: "筷",
        p: "kuài",
        src: "6767cf82a0",
      },
      {
        id: 540,
        word: "皎洁",
        h: "皎",
        p: "jiǎo",
        src: "0f848004b8",
      },
      {
        id: 541,
        word: "盈利",
        h: "盈",
        p: "yíng",
        src: "9bb0b024ce",
      },
      {
        id: 542,
        word: "栖息",
        h: "栖",
        p: "qī",
        src: "d4588ca533",
      },
      {
        id: 543,
        word: "乌鸦",
        h: "鸦",
        p: "yā",
        src: "04ca4a3033",
      },
      {
        id: 544,
        word: "恐惧",
        h: "惧",
        p: "jù",
        src: "ff95d04eb9",
      },
      {
        id: 545,
        word: "书籍",
        h: "籍",
        p: "jí",
        src: "704dad9175",
      },
      {
        id: 546,
        word: "寂寞",
        h: "寞",
        p: "mò",
        src: "bf8c456206",
      },
      {
        id: 547,
        word: "宴会",
        h: "宴",
        p: "yàn",
        src: "a40c5c53ac",
      },
      {
        id: 548,
        word: "聊天",
        h: "聊",
        p: "liáo",
        src: "a06376d0ee",
      },
      {
        id: 549,
        word: "缺乏",
        h: "乏",
        p: "fá",
        src: "40cbeccce0",
      },
      {
        id: 550,
        word: "控制",
        h: "控",
        p: "kòng",
        src: "68f908eadd",
      },
      {
        id: 551,
        word: "覆盖",
        h: "覆",
        p: "fù",
        src: "2cdf5098fd",
      },
      {
        id: 552,
        word: "挪动",
        h: "挪",
        p: "nuó",
        src: "ce190c63c4",
      },
      {
        id: 553,
        word: "徘徊",
        h: "徊",
        p: "huái",
        src: "c035002828",
      },
      {
        id: 554,
        word: "蒸汽",
        h: "蒸",
        p: "zhēng",
        src: "7bd310094b",
      },
      {
        id: 555,
        word: "明媚",
        h: "媚",
        p: "mèi",
        src: "92bbe79f71",
      },
      {
        id: 556,
        word: "蚂蚁",
        h: "蚁",
        p: "yǐ",
        src: "4ca1a928a3",
      },
      {
        id: 557,
        word: "绽放",
        h: "绽",
        p: "zhàn",
        src: "7f31eb5c92",
      },
      {
        id: 558,
        word: "网络",
        h: "络",
        p: "luò",
        src: "ed0db0de4e",
      },
      {
        id: 559,
        word: "铁锤",
        h: "锤",
        p: "chuí",
        src: "5515d41d0b",
      },
      {
        id: 560,
        word: "开凿",
        h: "凿",
        p: "záo",
        src: "40882188de",
      },
      {
        id: 561,
        word: "幼稚",
        h: "稚",
        p: "zhì",
        src: "46aeb45678",
      },
      {
        id: 562,
        word: "严峻",
        h: "峻",
        p: "jùn",
        src: "69ae07f847",
      },
      {
        id: 563,
        word: "偏僻",
        h: "僻",
        p: "pì",
        src: "614caae9e0",
      },
      {
        id: 564,
        word: "执行",
        h: "执",
        p: "zhí",
        src: "f8f3c90385",
      },
      {
        id: 565,
        word: "彻底",
        h: "彻",
        p: "chè",
        src: "b4004eef3b",
      },
      {
        id: 566,
        word: "迁移",
        h: "迁",
        p: "qiān",
        src: "5d2912fccc",
      },
      {
        id: 567,
        word: "目标",
        h: "标",
        p: "biāo",
        src: "8452a1179e",
      },
      {
        id: 568,
        word: "炊烟",
        h: "炊",
        p: "chuī",
        src: "49c2c6c083",
      },
      {
        id: 569,
        word: "辩论",
        h: "辩",
        p: "biàn",
        src: "f76268e7c3",
      },
      {
        id: 570,
        word: "区域",
        h: "域",
        p: "yù",
        src: "d46ca387d6",
      },
      {
        id: 571,
        word: "习惯",
        h: "惯",
        p: "guàn",
        src: "23a2e1e429",
      },
      {
        id: 572,
        word: "花圃",
        h: "圃",
        p: "pǔ",
        src: "985edf4663",
      },
      {
        id: 573,
        word: "食盐",
        h: "盐",
        p: "yán",
        src: "2aa9c0bba3",
      },
      {
        id: 574,
        word: "花蕊",
        h: "蕊",
        p: "ruǐ",
        src: "6d4445b2a4",
      },
      {
        id: 575,
        word: "台阶",
        h: "阶",
        p: "jiē",
        src: "9f429224b9",
      },
    ],
    _ = "tbl.pp.v2",
    a = {
      book: 0,
      level: 0,
      fx: true,
      voice: true,
      stars: {},
      bests: {},
      wrong: [],
      fast: {},
    };
  let T = true;
  try {
    Object.assign(a, JSON.parse(localStorage.getItem(_) || "{}"));
  } catch {
    T = false;
  }
  function Y() {
    try {
      localStorage.setItem(_, JSON.stringify(a));
    } catch {
      T = false;
    }
  }
  const B = (e) => "一二三四五六"[e >> 1] + "年级" + (e % 2 ? "下" : "上") + "册",
    ee = (e, t) => A.slice(e * 48 + t * 6, e * 48 + t * 6 + 6),
    C = () => a.wrong.filter((e) => Math.floor(e / 48) === a.book),
    ke = (e) => e[Math.floor(Math.random() * e.length)];
  function Z(e) {
    const t = e.slice();
    for (let n = t.length - 1; n > 0; n--) {
      const o = Math.floor(Math.random() * (n + 1));
      [t[n], t[o]] = [t[o], t[n]];
    }
    return t;
  }
  const q = (e) => String(e).padStart(2, "0"),
    te = (e) => q(Math.floor(e / 60)) + ":" + q(Math.floor(e % 60));
  let P;
  function ne(e) {
    clearTimeout(P);
    getById("toast").textContent = e;
    getById("toast").classList.add("on");
    P = setTimeout(() => getById("toast").classList.remove("on"), 1900);
  }
  function se(e, t) {
    const n = getById(e);
    n.pause();
    n.src = "./audio/" + t + ".mp3";
    n.play().catch((o) => {
      e === "read" && o.name !== "AbortError" && ne("请再点一下喇叭，听生字读音");
    });
  }
  function u(e) {
    a.fx && se("fx", "fx/" + e);
  }
  function I(e, t = false) {
    (t || a.voice) && se("read", A[e].src);
  }
  function oe() {
    getById("sound").innerHTML = c(a.voice || a.fx ? "sound" : "mute");
  }
  function ae() {
    getById("fx").pause();
    getById("read").pause();
  }
  function g(e = "", t = "") {
    getById("info").className = t;
    getById("info").innerHTML =
      e || '点选<span class="brown">汉字</span>和对应的<span class="blue">拼音</span>，消除所有卡片吧！';
  }
  function ie(e) {
    g(
      `<button data-read="${e.id}" aria-label="再听一遍${e.word}">${c("sound")}<b>${e.h}</b><strong>${e.p}</strong><em></em>${e.word}</button>`,
      "good",
    );
  }
  const x = getById("tiles"),
    U = getById("overlay"),
    b = getById("modal");
  let s,
    k = 0,
    h = "",
    Q,
    d = false,
    f = null,
    y = null,
    le,
    K,
    w = [],
    W = -1;
  function G(e, t) {
    clearTimeout(y);
    y = setTimeout(() => {
      y = null;
      t();
    }, e);
  }
  function p() {
    f = null;
    clearTimeout(le);
    x.querySelectorAll(".pick,.tip,.bad").forEach((e) => {
      e.classList.remove("pick", "tip", "bad");
      e.setAttribute("aria-pressed", "false");
    });
  }
  function F() {
    getById("book").querySelector("span").textContent = B(a.book);
    getById("book").setAttribute("aria-label", B(a.book) + "，切换年级和关卡");
    getById("level").querySelector("span").textContent =
      s.mode === "review" ? "复习中" : s.mode === "race" ? "挑战中" : "第 " + (a.level + 1) + " 关";
    const e = C().length,
      t = getById("notes").querySelector("sup");
    t.textContent = e;
    t.hidden = !e;
    getById("count").textContent = s.mode === "race" ? s.total + " 对" : s.hits + "/" + s.items.length;
    getById("track").firstElementChild.style.width = (s.hits / s.items.length) * 100 + "%";
    getById("hint").disabled = s.mode === "race";
  }
  function N() {
    return s.elapsed + (k ? performance.now() - k : 0);
  }
  function X() {
    k && ((s.elapsed = N()), (k = 0));
  }
  function H() {
    s.started && !k && !h && !document.hidden && !s.over && (k = performance.now());
  }
  function E() {
    s.started = true;
    H();
  }
  function j() {
    return s.mode === "race" && !s.over && N() >= 6e4 ? (Ae(), true) : false;
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden ? (X(), ae()) : H();
  });
  window.addEventListener("pagehide", X);
  window.addEventListener("pageshow", H);
  function ce() {
    w.length || ((w = Z([0, 1, 2, 3, 4, 5, 6, 7])), w[0] === W && w.reverse());
    W = w.shift();
    return ee(a.book, W);
  }
  function m(e = "game", t) {
    clearTimeout(y);
    p();
    X();
    ae();
    fe(false);
    d = false;
    e === "race" && (w = []);
    s = {
      mode: e,
      items: t || (e === "race" ? ce() : ee(a.book, a.level)),
      hits: 0,
      total: 0,
      errors: 0,
      help: 0,
      combo: 0,
      peak: 0,
      miss: new Set(),
      helped: new Set(),
      elapsed: 0,
      over: false,
      started: false,
    };
    document.body.dataset.mode = e;
    e === "race"
      ? g()
      : e === "review"
        ? g("独立配对成功，就能把错字移出错字本。")
        : g();
    F();
    de();
    e === "race" && E();
  }
  function ve(e) {
    let t;
    for (
      let n = 0;
      n < 80 &&
      ((t = Z(e.flatMap((o) => [o.id * 2, o.id * 2 + 1]))),
      !(
        t.length < 8 ||
        (t.every((o, i) => !i || Math.floor(o / 2) !== Math.floor(t[i - 1] / 2)) &&
          t.every((o, i) => i < 3 || t.slice(i - 3, i + 1).some((r) => r % 2 !== o % 2)))
      ));
      n++
    );
    return t;
  }
  function we(e) {
    const t = A[e >> 1],
      n = e % 2,
      o = n ? t.p : t.h;
    return `<div class="slot"><button type="button" aria-pressed="false" class="tile ${n ? "py len" + o.length : "hz"}" data-k="${e}"><span>${o}</span></button></div>`;
  }
  function de() {
    const e = ve(s.items);
    x.innerHTML = e.map(we).join("");
    x.dataset.size = e.length;
  }
  function Be(e) {
    const t = e.parentElement;
    e.disabled = true;
    e.classList.add("pop");
    t.classList.add("empty");
    const n = document.createElement("div");
    n.className = "sparks";
    n.setAttribute("aria-hidden", "true");
    n.innerHTML = Array.from(
      {
        length: 8,
      },
      (o, i) => `<b style="--i:${i}">✦</b>`,
    ).join("");
    t.append(n);
    setTimeout(() => {
      e.remove();
      n.remove();
    }, 500);
  }
  function Ce(e) {
    const t = [f, e],
      n = t.find((o) => +o.dataset.k % 2 === 0).dataset.k >> 1;
    s.errors++;
    s.combo = 0;
    s.miss.add(n);
    a.wrong.includes(n) || (a.wrong.push(n), Y());
    F();
    u("retry");
    d = true;
    g("再试一次，留意拼音上的声调哦！", "oops");
    t.forEach((o) => o.classList.add("bad"));
    G(490, () => {
      d = false;
      p();
    });
  }
  function Me(e) {
    const t = [f, e],
      n = e.dataset.k >> 1;
    if (
      (p(),
      t.forEach(Be),
      s.hits++,
      s.total++,
      s.combo++,
      (s.peak = Math.max(s.peak, s.combo)),
      !s.miss.has(n) &&
        !s.helped.has(n) &&
        a.wrong.includes(n) &&
        ((a.wrong = a.wrong.filter((o) => o !== n)), Y()),
      u("star"),
      I(n),
      ie(A[n]),
      F(),
      s.combo >= 2)
    ) {
      const o = document.createElement("b");
      o.className = "combo";
      o.textContent = s.combo + " 连击！";
      getById("track").parentNode.append(o);
      setTimeout(() => o.remove(), 820);
    }
    s.hits === s.items.length &&
      (s.mode === "race"
        ? ((d = true),
          G(480, () => {
            s.items = ce();
            s.hits = 0;
            s.miss.clear();
            de();
            F();
            d = false;
          }))
        : Ae());
  }
  function Qe(e) {
    if (!(d || e.disabled || s.over || j() || h)) {
      if ((E(), f === e)) {
        p();
        g();
        u("tap");
        return;
      }
      if (!f || +f.dataset.k % 2 === +e.dataset.k % 2) {
        p();
        f = e;
        e.classList.add("pick");
        e.setAttribute("aria-pressed", "true");
        u("tap");
        const t = +e.dataset.k;
        g(
          t % 2
            ? `哪个字读 <strong>${A[t >> 1].p}</strong> 呢？`
            : `找一找，哪个是「<b>${A[t >> 1].h}</b>」的拼音？`,
        );
        return;
      }
      e.dataset.k >> 1 === f.dataset.k >> 1 ? Me(e) : Ce(e);
    }
  }
  function S() {
    return Array.from(x.querySelectorAll(".tile:not(:disabled)"));
  }
  function ye() {
    if (d || s.mode === "race" || s.over) return;
    E();
    const e = (f || ke(S())).dataset.k >> 1;
    s.help++;
    s.helped.add(e);
    s.combo = 0;
    p();
    u("sail");
    const t = S().filter((n) => n.dataset.k >> 1 === e);
    t.forEach((n) => n.classList.add("tip"));
    ie(A[e]);
    I(e);
    le = setTimeout(() => t.forEach((n) => n.classList.remove("tip")), 2300);
  }
  function Ze() {
    if (d || s.over || j()) return;
    E();
    p();
    u("sail");
    const e = S(),
      t = e.map((o) => o.parentElement),
      n = Z(e);
    n.every((o, i) => o === e[i]) && n.push(n.shift());
    t.forEach((o, i) => {
      const r = n[i];
      o.append(r);
      r.animate &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        r.animate(
          [
            {
              transform: "scale(.78) rotate(4deg)",
              opacity: 0.45,
            },
            {
              transform: "scale(1)",
              opacity: 1,
            },
          ],
          {
            duration: 300,
          },
        );
    });
    g("换好位置啦，继续配对吧！");
  }
  function Ae() {
    X();
    s.over = true;
    d = true;
    clearTimeout(y);
    p();
    const e = s.mode === "race",
      t = s.mode === "game",
      n = a.book * 8 + a.level;
    let o = s.errors + s.help === 0 ? 3 : s.errors + s.help <= 2 ? 2 : 1,
      i = false;
    e && ((s.elapsed = 6e4), (i = s.total > (a.fast[a.book] || 0)), i && (a.fast[a.book] = s.total));
    t &&
      ((a.stars[n] = Math.max(o, a.stars[n] || 0)));
    Y();
    F();
    const r = e ? "挑战结束" : t ? (o === 3 ? "完美过关！" : "顺利过关！") : "复习完成！",
      v = n === 95 ? "回到选关" : a.level === 7 ? "进入下一册" : "下一关";
    G(e ? 0 : 740, () => {
      d = false;
      u(o === 3 && s.total ? "crown" : "shore");
      const J = e ? "" : `<div class="words">${s.items.map(ue).join("")}</div>`;
      M(
        "result",
        r,
        `<div class="awards">${e ? c("cup") : he(o)}</div>
  <p class="center muted">${B(a.book)} · ${t ? "第 " + (a.level + 1) + " 关" : "错字复习"}</p>
  <div class="numbers"><div><b>${s.total} 对</b>已消除</div><div><b>${s.peak}</b>最高连击</div><div><b>${s.errors} 次</b>配错</div></div>
  ${J}
  <p class="center small">${t ? "提示 " + s.help + " 次" : "本册还有 " + C().length + " 个错字"}${e ? "" : " · 点字卡可以再听一遍"}</p>
  <div class="pair"><button class="plain" data-act="return">${t ? c("again") + "再玩一次" : "返回闯关"}</button><button class="primary" data-act="next">${t ? v : e ? "再挑战" : C().length ? "继续复习" : "查看错字本"}${c("next")}</button></div>`,
      );
    });
  }
  function ue(e) {
    return `<button class="word" data-read="${e.id}" aria-label="听${e.word}的${e.h}"><strong>${e.p}</strong><b>${e.h}</b><span>${e.word}</span>${c("sound")}</button>`;
  }
  function he(e) {
    return [1, 2, 3].map((t) => `<span class="${t > e ? "dim" : ""}">${c("star")}</span>`).join("");
  }
  function M(e, t, n) {
    h || (Q = document.activeElement);
    h = e;
    X();
    U.hidden = false;
    document.body.classList.add("dialog");
    document.querySelector(".screen").setAttribute("inert", "");
    b.innerHTML = `<div class="modalTop"><h2 id="modalTitle">${t}</h2>${e === "result" ? "" : '<button aria-label="关闭" class="x" data-act="close">' + c("close") + "</button>"}</div><div class="modalBody">${n}</div>`;
    b.focus({
      preventScroll: true,
    });
    b.scrollTop = 0;
  }
  function fe(e = true) {
    h &&
      ((h = ""),
      (U.hidden = true),
      (b.innerHTML = ""),
      document.body.classList.remove("dialog"),
      document.querySelector(".screen").removeAttribute("inert"),
      e &&
        (Q != null &&
          Q.isConnected &&
          Q.focus({
            preventScroll: true,
          }),
        H()));
  }
  function O() {
    if (h !== "result") {
      if (s.over) {
        m();
        return;
      }
      fe();
    }
  }
  function z(e = a.book) {
    K = e;
    const t = e % 2,
      n = Array.from(
        {
          length: 8,
        },
        (o, i) => a.stars[e * 8 + i] || 0,
      );
    M(
      "menu",
      "选择关卡",
      `<div class="grades">${Array.from("一二三四五六", (o, i) => `<button data-grade="${i}" class="${e >> 1 === i ? "active" : ""}">${o}年级</button>`).join("")}</div>
 <div class="half">${["上册", "下册"].map((o, i) => `<button data-half="${i}" class="${t === i ? "active" : ""}">${o}</button>`).join("")}</div>
 <div class="sec"><b>${B(e)}</b><span>已过 ${n.filter(Boolean).length}/8 关</span></div>
 <div class="levels">${n.map((o, i) => `<button data-level="${i}" class="${a.book === e && a.level === i ? "current" : ""}"><span>第 ${i + 1} 关</span><span class="mini">${he(o)}</span></button>`).join("")}</div>
 <p class="small center">点任意关卡开始，当前这局会从头再来。</p>`,
    );
  }
  function xe() {
    M(
      "help",
      "游戏说明",
      `<div class="lesson"><div>山</div>${c("check")}<div>shān</div></div>
 <p><b>怎么消除？</b> 点一张汉字卡，再点对应的拼音卡，也可以先选拼音。点同一张取消，点同类卡片换选。拼对后自动读出组词和汉字。</p>
 <p><b>怎么得星？</b> 每关 6 对，全部消除就过关。零错误、零提示得 3 星。错误和提示合计 1 至 2 次得 2 星，更多得 1 星。洗牌不扣星。</p>
 <p><b>错字怎么练？</b> 配错的汉字会进本册错字本。在新一轮里不用提示、一次配对成功就会移出。</p>
 <p class="small">每册精选 48 字。多音字按配套词语读音练习。星星和错字保存在当前浏览器。</p>
 <button class="primary wide" data-act="close">知道啦</button>`,
    );
  }
  function Fe() {
    M(
      "audio",
      "声音设置",
      `<div class="settings">${[
        ["voice", "配对后朗读", "读一读汉字和组词"],
        ["fx", "游戏音效", "点选、消除和过关"],
      ]
        .map(
          ([e, t, n]) =>
            `<button data-sound="${e}" role="switch" aria-checked="${a[e]}"><span><b>${t}</b><small>${n}</small></span><span class="switch"></span></button>`,
        )
        .join("")}</div>
 <p class="small center">关闭自动朗读后，仍可点喇叭听读音。</p><button class="primary wide" data-act="close">完成</button>`,
    );
  }
  function R() {
    const e = C();
    M(
      "notes",
      "错字本",
      `<div class="sec"><b>${B(a.book)}</b><span>${e.length} 个错字</span></div>${
        e.length
          ? `<p class="small">点卡片听读音。复习时一次配对成功且未用提示，就能移出错字本。</p>
 <div class="words">${e.map((t) => ue(A[t])).join("")}</div>
 <p class="small center">每次最多复习 6 个错字，不足时会加入陪练字。</p>
 <button data-act="review" class="primary wide">开始复习 ${c("next")}</button>`
          : `<div class="awards">${c("star")}</div><h3>本册还没有错字</h3><p class="center">配错的汉字会收在这里，方便随时复习。</p><button data-act="close" class="primary wide">返回闯关</button>`
      }`,
    );
  }
  function ge() {
    const e = C();
    if (!e.length) {
      R();
      return;
    }
    const t = [],
      n = {
        54: [64],
        65: [87],
        181: [173],
        229: [214],
        274: [285],
        442: [458],
        483: [516],
        485: [493],
        538: [570],
      };
    function o(i) {
      t.length >= 6 ||
        t.some((r) => {
          var v, J;
          return (
            r.id === i ||
            r.p === A[i].p ||
            ((v = n[r.id]) == null ? undefined : v.includes(i)) ||
            ((J = n[i]) == null ? undefined : J.includes(r.id))
          );
        }) ||
        t.push(A[i]);
    }
    Z(e).forEach(o);
    Z(A.slice(a.book * 48, a.book * 48 + 48)).forEach((i) => o(i.id));
    m("review", t);
  }
  function me(e, t) {
    a.book = e;
    a.level = t;
    Y();
    m();
    u("sail");
  }
  function Ye() {
    if (s.mode === "race") {
      m("race");
      return;
    }
    if (s.mode === "review") {
      C().length ? ge() : (m(), R());
      return;
    }
    let e = a.book * 8 + a.level + 1;
    e === 96 ? (m(), z()) : me(e >> 3, e % 8);
  }
  const D = {
    book: () => z(),
    level: () => z(),
    help: xe,
    sound: Fe,
    hint: ye,
    shuffle: Ze,
    notes: R,
  };
  for (const e in D)
    getById(e).onclick = () => {
      d || h || s.over || j() || D[e]();
    };
  x.addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    t && Qe(t);
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const n = t.dataset;
    if (n.read != null) {
      I(+n.read, true);
      document.querySelectorAll(".reading").forEach((o) => o.classList.remove("reading"));
      t.classList.add("reading");
      return;
    }
    if (b.contains(t))
      switch (
        (n.grade != null && z(+n.grade * 2 + (K % 2)),
        n.half != null && z((K & -2) + Number(n.half)),
        n.level != null && me(K, +n.level),
        n.sound &&
          ((a[n.sound] = !a[n.sound]),
          Y(),
          oe(),
          t.setAttribute("aria-checked", a[n.sound]),
          n.sound === "fx" ? (a.fx ? u("star") : getById("fx").pause()) : a.voice || getById("read").pause()),
        n.act)
      ) {
        case "close":
          O();
          break;
        case "next":
          Ye();
          break;
        case "return":
          m();
          break;
        case "review":
          ge();
          break;
      }
  });
  getById("read").onended = () =>
    document.querySelectorAll(".reading").forEach((e) => e.classList.remove("reading"));
  U.addEventListener("click", (e) => {
    e.target === U && O();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Escape" && (h ? O() : d || (p(), g())), !h || e.key !== "Tab")) return;
    const t = b.querySelectorAll("button:not(:disabled)"),
      n = t[0],
      o = t[t.length - 1];
    e.shiftKey && [b, n].includes(document.activeElement)
      ? (o.focus(), e.preventDefault())
      : !e.shiftKey && document.activeElement === o && (n.focus(), e.preventDefault());
  });
  oe();
  m();
  T || ne("当前浏览器无法保存进度");
})();
