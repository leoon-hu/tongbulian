"use strict";

(() => {
  const B = {
    book: '<path fill="#6bd1ff" stroke="#1578aa" d="M2 5q6-2 12 2 6-4 12-2v18q-6-2-12 2-6-4-12-2z"/><path fill="#fff" stroke="#1578aa" d="M4 3q5-1 10 2 5-3 10-2v17q-5-1-10 2-5-3-10-2zM14 5v17"/><path d="m7 9 4 1m6 0 4-1m-14 5 4 1m6 0 4-1" stroke="#53b8ef"/>',
    down: '<path d="m6 10 8 8 8-8" stroke="currentColor" stroke-width="4"/>',
    flag: '<path stroke="#a0522c" stroke-width="3" d="M6 4v21"/><path stroke="#c45622" fill="#ff7849" d="M6 5c6-5 11 4 18 0l-3 6 3 6c-6 4-12-5-18 0Z"/><path d="M10 7l5 1" stroke="#ffc091"/>',
    cup: '<g stroke="#ac601e"><path d="M6 6H2c0 5 1 9 7 9m13-9h4c0 5-1 9-7 9M14 16v7" stroke-width="2.4"/><path fill="#ffac20" d="M6 3h16q1 15-8 15T6 3Z" /><path d="M8 25l2-3h8l2 3Z" fill="#ffbc2a"/></g><path d="M14 5.5l1.5 3 3.5.5-2.5 2.5.5 3-3-1.5-3 1.5.5-3L9 9l3.5-.5Z" fill="#fffdda"/>',
    sound:
      '<path fill="#47bfbd" stroke="#187987" d="M3 10h5l7-6v20l-7-6H3z"/><path stroke="#187987" stroke-width="2.5" d="M19 10q4 4 0 8m3-12q8 8 0 16"/>',
    mute: '<path fill="#a3c8c8" stroke="#527479" d="M2 10h5l7-6v20l-7-6H2z"/><path stroke="#d06144" stroke-width="3" d="m19 11 6 6m0-6-6 6"/>',
    help: '<circle cx="14" cy="14" r="12" fill="#56aeeb" stroke="#2484c1"/><path stroke="#fff" stroke-width="3" d="M10 10a4 4 0 1 1 6 3c-2 1.2-2 2-2 3m0 4v.25"/>',
    star: '<path d="M12 3q2-3.5 4 0l3.2 6 6 .9q3.3.5 1 3.1l-4.7 5 1 6q.5 3-2.6 1.4L14 22.5l-5.9 2.9Q5 27 5.5 24l1-6-4.7-5q-2.3-2.6 1-3.1l6-.9Z" fill="#ffcf30" stroke="#ed9220"/><path stroke="#fff7be" stroke-width="2.4" d="M13 7l-2 4-4 .7"/>',
    bulb: '<path d="M10 21C10 17 5 17 5 11a9 9 0 0 1 18 0c0 6-5 6-5 10Z" fill="#fff497" stroke="#b67312"/><path d="m11 12 3 3 3-3m-3 3v5" stroke="#ee9b15"/><path d="M9 10q0-3 4-4" stroke="white" stroke-width="3"/><path d="M10 21h8l-1 4h-6z" fill="#8cd9eb" stroke="#755943"/>',
    close: '<path stroke="currentColor" stroke-width="3.6" d="M7 7l14 14M21 7 7 21"/>',
    check: '<path d="m5 15 6 6L24 7" stroke="currentColor" stroke-width="4.5"/>',
    next: '<path stroke-width="3.6" stroke="currentColor" d="M4 14h19m-8-8 8 8-8 8"/>',
    again: '<path stroke-width="3" stroke="currentColor" d="M5 11a10 10 0 1 1 0 8M4 4v8h8"/>',
  };
  B.volume = B.sound;
  B.reset = B.again;
  B.right = B.next;
  B.jig =
    '<path stroke="#2770c7" fill="#54bcff" d="M4 6h7c-2-6 8-6 6 0h6v6c6-2 6 8 0 6v6h-7c2-6-6-6-4 0H4v-6c6 2 6-8 0-6z"/>';
  B.pen =
    '<path stroke="#8b5819" fill="#ffd857" d="m4 18 15-15q2-2 4 0l2 2q2 2 0 4L10 24l-8 2Z"/><path stroke="#8b5819" d="m5 18 5 6M16 7l6 6M8 21 19 10"/>';
  B.hand =
    '<path stroke="currentColor" d="m9 18-2-3c-3-3-6 0-3 3l5 6q4 3 9 2 6-1 6-9v-4c0-3-4-3-4 0v-2c0-3-4-3-4 0v-1c0-3-4-3-4 0V5c0-3-4-3-4 0v12M3 10Q0 5 4 2m13 1 1 2"/>';
  const getById = (e) => document.getElementById(e),
    Ze = (e) =>
      `<svg viewBox="0 0 28 28" fill="none" aria-hidden="true" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${B[e]}</svg>`,
    C = (e) => `<i data-icon="${e}">${Ze(e)}</i>`;
  document.querySelectorAll("i[data-icon]").forEach((e) => (e.innerHTML = Ze(e.dataset.icon)));
  // 每组对应六个生字的笔画与笔顺数据。
  const glyphLessons = [
      "a15d47a57337",
      "6d4163fc5cf4",
      "7762ecc70b7e",
      "039250d4bed7",
      "4247d227beb6",
      "ce53ec205fad",
      "d9544b3755ec",
      "4e025d442dc7",
      "88bf3cc3b218",
      "4c124ca8fd82",
      "0dfe3e6a1c11",
      "7f74db52990b",
      "50820a95d842",
      "8d77d4930868",
      "ae4390c073c1",
      "aa0c3db77b24",
      "9be4f410b053",
      "0ff664f2103d",
      "a70ce828084a",
      "3b82b7432410",
      "24e572eacfb0",
      "20f7074e1f91",
      "d10c7fac8491",
      "392024d0ee1a",
      "fddd6233858a",
      "e63e545df898",
      "7ff4c033dbcb",
      "35aa8653e0d5",
      "f364614060d8",
      "7bb720d9b159",
      "06df2b557f1e",
      "6835af6f78f4",
      "130946406279",
      "804928d04219",
      "e681e92c7963",
      "345c12e12366",
      "c5ce8e571c8a",
      "5212156ad48d",
      "7fdf840650e1",
      "7760d91a8697",
      "ee0b3a1928f9",
      "a6c8ef72bda1",
      "5cc4001961ff",
      "fd998f31ebb9",
      "264eef76cafb",
      "9bbcbf793776",
      "5a3533464018",
      "06c3c959391d",
      "3aa35d5aec21",
      "cdb3bbd0e20f",
      "7567e5ae49bb",
      "312b9f486c43",
      "13b40560f3f0",
      "14b4e6f2720d",
      "fc2b85afb97c",
      "03a137f897f8",
      "0fbc4669dea4",
      "86270ee198ff",
      "371fdd2c7ea2",
      "4b7b85c39bf3",
      "9d1774c36dfe",
      "dfad898cdc1b",
      "1a10ef24099f",
      "d31a46c9561d",
      "04b81e165db6",
      "25c22a30d9f1",
      "c9a56281b51c",
      "087b135f88b1",
      "17fde33e2334",
      "e8a80c5e4e97",
      "d8bae0012240",
      "bce400e7d515",
      "69d43f5d013a",
      "784fe19e51a2",
      "ec6d3ba7a035",
      "77e3a40ee5ec",
      "29a706cb17f0",
      "092d0179aa67",
      "a506eefc6579",
      "17e541fb4d0d",
      "674632f99f13",
      "acaed67776d0",
      "5324274ba003",
      "05bfaec1d1b0",
      "e5848a985681",
      "37d9de4ae1cd",
      "e8c4981525c9",
      "e6c09aaf3035",
      "f0dc822b96bf",
      "979e88a93db6",
      "b10d8f71c5d1",
      "41363920fccb",
      "2d10d8fa6b79",
      "6d08b4f3f9d8",
      "365bd8702754",
      "a1019afbac6c",
    ],
    Z = [
      {
        word: "风雨",
        h: "雨",
        pos: 1,
        py: "yǔ",
        mp3: "60187f8c7a",
      },
      {
        word: "水果",
        h: "水",
        pos: 0,
        py: "shuǐ",
        mp3: "dff46b54bf",
      },
      {
        word: "高山",
        h: "山",
        pos: 1,
        py: "shān",
        mp3: "d11fb77064",
      },
      {
        word: "白云",
        h: "云",
        pos: 1,
        py: "yún",
        mp3: "0050287cab",
      },
      {
        word: "日月",
        h: "月",
        pos: 1,
        py: "yuè",
        mp3: "65c0833de4",
      },
      {
        word: "火车",
        h: "火",
        pos: 0,
        py: "huǒ",
        mp3: "19796c87e8",
      },
      {
        word: "人口",
        h: "口",
        pos: 1,
        py: "kǒu",
        mp3: "592ca6ace5",
      },
      {
        word: "耳朵",
        h: "耳",
        pos: 0,
        py: "ěr",
        mp3: "bbf592f147",
      },
      {
        word: "目光",
        h: "目",
        pos: 0,
        py: "mù",
        mp3: "71bb8b50f0",
      },
      {
        word: "手心",
        h: "手",
        pos: 0,
        py: "shǒu",
        mp3: "44db285fc8",
      },
      {
        word: "牙齿",
        h: "牙",
        pos: 0,
        py: "yá",
        mp3: "9e3c7b6386",
      },
      {
        word: "头发",
        h: "头",
        pos: 0,
        py: "tóu",
        mp3: "2b9cffaee8",
      },
      {
        word: "生日",
        h: "日",
        pos: 1,
        py: "rì",
        mp3: "e58beea00a",
      },
      {
        word: "蓝天",
        h: "天",
        pos: 1,
        py: "tiān",
        mp3: "6c1ed9e8e9",
      },
      {
        word: "春风",
        h: "风",
        pos: 1,
        py: "fēng",
        mp3: "cddf521792",
      },
      {
        word: "白兔",
        h: "白",
        pos: 0,
        py: "bái",
        mp3: "d0fc1617ce",
      },
      {
        word: "大小",
        h: "小",
        pos: 1,
        py: "xiǎo",
        mp3: "b1626b4514",
      },
      {
        word: "半天",
        h: "半",
        pos: 0,
        py: "bàn",
        mp3: "5deadb7693",
      },
      {
        word: "田野",
        h: "田",
        pos: 0,
        py: "tián",
        mp3: "d7c0d1d717",
      },
      {
        word: "禾苗",
        h: "禾",
        pos: 0,
        py: "hé",
        mp3: "042b767b63",
      },
      {
        word: "竹林",
        h: "竹",
        pos: 0,
        py: "zhú",
        mp3: "be7b3aa409",
      },
      {
        word: "木头",
        h: "木",
        pos: 0,
        py: "mù",
        mp3: "ad1dab48fa",
      },
      {
        word: "泥土",
        h: "土",
        pos: 1,
        py: "tǔ",
        mp3: "ba3c6c4fcb",
      },
      {
        word: "石头",
        h: "石",
        pos: 0,
        py: "shí",
        mp3: "8374fdd2db",
      },
      {
        word: "马车",
        h: "马",
        pos: 0,
        py: "mǎ",
        mp3: "5d33813a6e",
      },
      {
        word: "小鸟",
        h: "鸟",
        pos: 1,
        py: "niǎo",
        mp3: "1f665eb369",
      },
      {
        word: "昆虫",
        h: "虫",
        pos: 1,
        py: "chóng",
        mp3: "2b2f877493",
      },
      {
        word: "水牛",
        h: "牛",
        pos: 1,
        py: "niú",
        mp3: "6c82e51e33",
      },
      {
        word: "山羊",
        h: "羊",
        pos: 1,
        py: "yáng",
        mp3: "a228675029",
      },
      {
        word: "大象",
        h: "大",
        pos: 0,
        py: "dà",
        mp3: "377aaccf9c",
      },
      {
        word: "上衣",
        h: "上",
        pos: 0,
        py: "shàng",
        mp3: "ff20dc2483",
      },
      {
        word: "下降",
        h: "下",
        pos: 0,
        py: "xià",
        mp3: "d448dd0dca",
      },
      {
        word: "左右",
        h: "右",
        pos: 1,
        py: "yòu",
        mp3: "e43897dbef",
      },
      {
        word: "中间",
        h: "中",
        pos: 0,
        py: "zhōng",
        mp3: "5cb979e565",
      },
      {
        word: "东西",
        h: "西",
        pos: 1,
        py: "xī",
        mp3: "44c3dc1c01",
      },
      {
        word: "门口",
        h: "门",
        pos: 0,
        py: "mén",
        mp3: "65afdb52c8",
      },
      {
        word: "书本",
        h: "本",
        pos: 1,
        py: "běn",
        mp3: "eee45070e6",
      },
      {
        word: "尺子",
        h: "尺",
        pos: 0,
        py: "chǐ",
        mp3: "de25daaffd",
      },
      {
        word: "开花",
        h: "开",
        pos: 0,
        py: "kāi",
        mp3: "40eddce53f",
      },
      {
        word: "刀片",
        h: "刀",
        pos: 0,
        py: "dāo",
        mp3: "a17fa7f13e",
      },
      {
        word: "工人",
        h: "工",
        pos: 0,
        py: "gōng",
        mp3: "4f95277c73",
      },
      {
        word: "工厂",
        h: "厂",
        pos: 1,
        py: "chǎng",
        mp3: "ee406a1e77",
      },
      {
        word: "大人",
        h: "人",
        pos: 1,
        py: "rén",
        mp3: "cb22bdfec5",
      },
      {
        word: "女孩",
        h: "女",
        pos: 0,
        py: "nǚ",
        mp3: "d217600334",
      },
      {
        word: "男生",
        h: "男",
        pos: 0,
        py: "nán",
        mp3: "7f1b0ee25f",
      },
      {
        word: "用力",
        h: "力",
        pos: 1,
        py: "lì",
        mp3: "f0a7369fee",
      },
      {
        word: "开心",
        h: "心",
        pos: 1,
        py: "xīn",
        mp3: "eb007699a5",
      },
      {
        word: "子女",
        h: "子",
        pos: 0,
        py: "zǐ",
        mp3: "c9852d9d66",
      },
      {
        word: "春风",
        h: "春",
        pos: 0,
        py: "chūn",
        mp3: "aa551f881f",
      },
      {
        word: "冬天",
        h: "冬",
        pos: 0,
        py: "dōng",
        mp3: "2030de74c1",
      },
      {
        word: "鲜花",
        h: "花",
        pos: 1,
        py: "huā",
        mp3: "d91bea041d",
      },
      {
        word: "雪花",
        h: "雪",
        pos: 0,
        py: "xuě",
        mp3: "bae88bfcc8",
      },
      {
        word: "飞机",
        h: "飞",
        pos: 0,
        py: "fēi",
        mp3: "9f3c306cee",
      },
      {
        word: "吹风",
        h: "吹",
        pos: 0,
        py: "chuī",
        mp3: "156ef0a2f1",
      },
      {
        word: "青草",
        h: "青",
        pos: 0,
        py: "qīng",
        mp3: "6034aae4e3",
      },
      {
        word: "汉字",
        h: "字",
        pos: 1,
        py: "zì",
        mp3: "e5c5c7341a",
      },
      {
        word: "晴天",
        h: "晴",
        pos: 0,
        py: "qíng",
        mp3: "5ad5d85664",
      },
      {
        word: "红旗",
        h: "红",
        pos: 0,
        py: "hóng",
        mp3: "fdccf74abd",
      },
      {
        word: "禾苗",
        h: "苗",
        pos: 1,
        py: "miáo",
        mp3: "0258a8017d",
      },
      {
        word: "明天",
        h: "明",
        pos: 0,
        py: "míng",
        mp3: "1a81e68149",
      },
      {
        word: "太阳",
        h: "太",
        pos: 0,
        py: "tài",
        mp3: "7b0f77e88c",
      },
      {
        word: "阳光",
        h: "光",
        pos: 1,
        py: "guāng",
        mp3: "c4551e2f28",
      },
      {
        word: "江河",
        h: "河",
        pos: 1,
        py: "hé",
        mp3: "c2b5f06ee0",
      },
      {
        word: "北京",
        h: "北",
        pos: 0,
        py: "běi",
        mp3: "0ba6f8544b",
      },
      {
        word: "京城",
        h: "京",
        pos: 0,
        py: "jīng",
        mp3: "cd9e78c35c",
      },
      {
        word: "广场",
        h: "广",
        pos: 0,
        py: "guǎng",
        mp3: "72e0c2128c",
      },
      {
        word: "走路",
        h: "走",
        pos: 0,
        py: "zǒu",
        mp3: "1b9c9328ca",
      },
      {
        word: "告诉",
        h: "告",
        pos: 0,
        py: "gào",
        mp3: "19216be71e",
      },
      {
        word: "回家",
        h: "回",
        pos: 0,
        py: "huí",
        mp3: "146459e6ca",
      },
      {
        word: "书包",
        h: "书",
        pos: 0,
        py: "shū",
        mp3: "2758cac3ed",
      },
      {
        word: "画家",
        h: "画",
        pos: 0,
        py: "huà",
        mp3: "3776776556",
      },
      {
        word: "毛笔",
        h: "毛",
        pos: 0,
        py: "máo",
        mp3: "bf8bc7d10a",
      },
      {
        word: "故乡",
        h: "乡",
        pos: 1,
        py: "xiāng",
        mp3: "09fc2146db",
      },
      {
        word: "前面",
        h: "前",
        pos: 0,
        py: "qián",
        mp3: "7ced338a3f",
      },
      {
        word: "木床",
        h: "床",
        pos: 1,
        py: "chuáng",
        mp3: "675d16e7cf",
      },
      {
        word: "微笑",
        h: "笑",
        pos: 1,
        py: "xiào",
        mp3: "9c41504c17",
      },
      {
        word: "颜色",
        h: "色",
        pos: 1,
        py: "sè",
        mp3: "9f306fa6d6",
      },
      {
        word: "节日",
        h: "节",
        pos: 0,
        py: "jié",
        mp3: "d73e8acff0",
      },
      {
        word: "房间",
        h: "房",
        pos: 0,
        py: "fáng",
        mp3: "f761e02029",
      },
      {
        word: "渔网",
        h: "网",
        pos: 1,
        py: "wǎng",
        mp3: "daa0a29024",
      },
      {
        word: "细雨",
        h: "细",
        pos: 0,
        py: "xì",
        mp3: "913299662e",
      },
      {
        word: "跑步",
        h: "跑",
        pos: 0,
        py: "pǎo",
        mp3: "c592c569bb",
      },
      {
        word: "足球",
        h: "足",
        pos: 0,
        py: "zú",
        mp3: "aa2c93cc09",
      },
      {
        word: "沙滩",
        h: "沙",
        pos: 0,
        py: "shā",
        mp3: "f7cde50450",
      },
      {
        word: "学校",
        h: "学",
        pos: 0,
        py: "xué",
        mp3: "4dbb20737a",
      },
      {
        word: "水池",
        h: "池",
        pos: 1,
        py: "chí",
        mp3: "15cd3e02f5",
      },
      {
        word: "采花",
        h: "采",
        pos: 0,
        py: "cǎi",
        mp3: "7ed33c2333",
      },
      {
        word: "眼睛",
        h: "眼",
        pos: 0,
        py: "yǎn",
        mp3: "f14e0d4503",
      },
      {
        word: "雨伞",
        h: "伞",
        pos: 1,
        py: "sǎn",
        mp3: "b0d87c21e5",
      },
      {
        word: "美丽",
        h: "美",
        pos: 0,
        py: "měi",
        mp3: "4becc10764",
      },
      {
        word: "灯光",
        h: "灯",
        pos: 0,
        py: "dēng",
        mp3: "176d247973",
      },
      {
        word: "车站",
        h: "车",
        pos: 0,
        py: "chē",
        mp3: "f35dd9bdde",
      },
      {
        word: "老师",
        h: "老",
        pos: 0,
        py: "lǎo",
        mp3: "3ac92573f8",
      },
      {
        word: "树林",
        h: "林",
        pos: 1,
        py: "lín",
        mp3: "66363890fb",
      },
      {
        word: "星空",
        h: "星",
        pos: 0,
        py: "xīng",
        mp3: "3d13ee66f9",
      },
      {
        word: "小兔",
        h: "兔",
        pos: 1,
        py: "tù",
        mp3: "a0a1c54608",
      },
      {
        word: "两条",
        h: "条",
        pos: 1,
        py: "tiáo",
        mp3: "4131b2391e",
      },
      {
        word: "宽广",
        h: "宽",
        pos: 0,
        py: "kuān",
        mp3: "49a2e043b9",
      },
      {
        word: "长短",
        h: "短",
        pos: 1,
        py: "duǎn",
        mp3: "78f93f4b2a",
      },
      {
        word: "孩子",
        h: "孩",
        pos: 0,
        py: "hái",
        mp3: "2bdec1553d",
      },
      {
        word: "成长",
        h: "成",
        pos: 0,
        py: "chéng",
        mp3: "49d2dd32ee",
      },
      {
        word: "海洋",
        h: "洋",
        pos: 1,
        py: "yáng",
        mp3: "2c6e53f0b2",
      },
      {
        word: "连忙",
        h: "连",
        pos: 0,
        py: "lián",
        mp3: "07141efe25",
      },
      {
        word: "办法",
        h: "法",
        pos: 1,
        py: "fǎ",
        mp3: "7e0a8be16b",
      },
      {
        word: "轻松",
        h: "轻",
        pos: 0,
        py: "qīng",
        mp3: "81dd49c8a7",
      },
      {
        word: "胆子",
        h: "胆",
        pos: 0,
        py: "dǎn",
        mp3: "e072a5bca0",
      },
      {
        word: "肚皮",
        h: "肚",
        pos: 0,
        py: "dù",
        mp3: "b8bc7ac43e",
      },
      {
        word: "已经",
        h: "经",
        pos: 1,
        py: "jīng",
        mp3: "a293faf339",
      },
      {
        word: "公园",
        h: "园",
        pos: 1,
        py: "yuán",
        mp3: "2a69ceafc7",
      },
      {
        word: "一群",
        h: "群",
        pos: 1,
        py: "qún",
        mp3: "08789b3f4b",
      },
      {
        word: "排队",
        h: "队",
        pos: 1,
        py: "duì",
        mp3: "7e7d08d807",
      },
      {
        word: "树叶",
        h: "树",
        pos: 0,
        py: "shù",
        mp3: "a7bb2150ca",
      },
      {
        word: "白杨",
        h: "杨",
        pos: 1,
        py: "yáng",
        mp3: "62652cf71c",
      },
      {
        word: "松鼠",
        h: "松",
        pos: 0,
        py: "sōng",
        mp3: "18eaca4d3c",
      },
      {
        word: "金鱼",
        h: "金",
        pos: 0,
        py: "jīn",
        mp3: "91244171de",
      },
      {
        word: "桂花",
        h: "桂",
        pos: 0,
        py: "guì",
        mp3: "9ef659a116",
      },
      {
        word: "世界",
        h: "界",
        pos: 1,
        py: "jiè",
        mp3: "8466c5e536",
      },
      {
        word: "朋友",
        h: "友",
        pos: 1,
        py: "yǒu",
        mp3: "e3a1a93b65",
      },
      {
        word: "保护",
        h: "护",
        pos: 1,
        py: "hù",
        mp3: "7b62962728",
      },
      {
        word: "四季",
        h: "季",
        pos: 1,
        py: "jì",
        mp3: "04fb187e45",
      },
      {
        word: "美丽",
        h: "丽",
        pos: 1,
        py: "lì",
        mp3: "ca1d3dbe0c",
      },
      {
        word: "秋天",
        h: "秋",
        pos: 0,
        py: "qiū",
        mp3: "5cc6227b69",
      },
      {
        word: "圆形",
        h: "圆",
        pos: 0,
        py: "yuán",
        mp3: "423455ea48",
      },
      {
        word: "香味",
        h: "香",
        pos: 0,
        py: "xiāng",
        mp3: "58a2d4f50e",
      },
      {
        word: "变化",
        h: "变",
        pos: 0,
        py: "biàn",
        mp3: "8f45f90ae8",
      },
      {
        word: "泥土",
        h: "泥",
        pos: 0,
        py: "ní",
        mp3: "e4867736b7",
      },
      {
        word: "山顶",
        h: "顶",
        pos: 1,
        py: "dǐng",
        mp3: "571f07c75d",
      },
      {
        word: "巨大",
        h: "巨",
        pos: 0,
        py: "jù",
        mp3: "bb927a1587",
      },
      {
        word: "闪电",
        h: "闪",
        pos: 0,
        py: "shǎn",
        mp3: "a004860db6",
      },
      {
        word: "湖水",
        h: "湖",
        pos: 0,
        py: "hú",
        mp3: "bc6d876393",
      },
      {
        word: "小岛",
        h: "岛",
        pos: 1,
        py: "dǎo",
        mp3: "bd3b6045b6",
      },
      {
        word: "城市",
        h: "城",
        pos: 0,
        py: "chéng",
        mp3: "9d4ba6e741",
      },
      {
        word: "邻居",
        h: "邻",
        pos: 0,
        py: "lín",
        mp3: "c6d087514d",
      },
      {
        word: "冰雪",
        h: "冰",
        pos: 0,
        py: "bīng",
        mp3: "f0cdefa615",
      },
      {
        word: "明亮",
        h: "亮",
        pos: 1,
        py: "liàng",
        mp3: "3898e5ad4f",
      },
      {
        word: "高楼",
        h: "楼",
        pos: 1,
        py: "lóu",
        mp3: "0663763dd8",
      },
      {
        word: "道路",
        h: "路",
        pos: 1,
        py: "lù",
        mp3: "106e181e71",
      },
      {
        word: "忘记",
        h: "忘",
        pos: 0,
        py: "wàng",
        mp3: "03a47ed892",
      },
      {
        word: "纸张",
        h: "张",
        pos: 1,
        py: "zhāng",
        mp3: "4df8f027e8",
      },
      {
        word: "帆船",
        h: "船",
        pos: 1,
        py: "chuán",
        mp3: "a13bd79161",
      },
      {
        word: "伙伴",
        h: "伴",
        pos: 1,
        py: "bàn",
        mp3: "4a9388de6f",
      },
      {
        word: "唱歌",
        h: "歌",
        pos: 1,
        py: "gē",
        mp3: "7a0e7215f6",
      },
      {
        word: "游戏",
        h: "游",
        pos: 0,
        py: "yóu",
        mp3: "5754747262",
      },
      {
        word: "跳绳",
        h: "跳",
        pos: 0,
        py: "tiào",
        mp3: "40bb10a046",
      },
      {
        word: "古诗",
        h: "诗",
        pos: 1,
        py: "shī",
        mp3: "6197199203",
      },
      {
        word: "碧绿",
        h: "碧",
        pos: 0,
        py: "bì",
        mp3: "a6e2dc0702",
      },
      {
        word: "丝线",
        h: "丝",
        pos: 0,
        py: "sī",
        mp3: "4846717cc7",
      },
      {
        word: "剪刀",
        h: "剪",
        pos: 0,
        py: "jiǎn",
        mp3: "ad4dfc528b",
      },
      {
        word: "儿童",
        h: "童",
        pos: 1,
        py: "tóng",
        mp3: "fbfa1516a0",
      },
      {
        word: "柳树",
        h: "柳",
        pos: 0,
        py: "liǔ",
        mp3: "67842bf34b",
      },
      {
        word: "桃花",
        h: "桃",
        pos: 0,
        py: "táo",
        mp3: "b84b8bca88",
      },
      {
        word: "新鲜",
        h: "鲜",
        pos: 1,
        py: "xiān",
        mp3: "a00663a38c",
      },
      {
        word: "原野",
        h: "原",
        pos: 0,
        py: "yuán",
        mp3: "97cda3b022",
      },
      {
        word: "惊喜",
        h: "惊",
        pos: 0,
        py: "jīng",
        mp3: "e18c102b5d",
      },
      {
        word: "礼物",
        h: "礼",
        pos: 0,
        py: "lǐ",
        mp3: "542b839112",
      },
      {
        word: "植树",
        h: "植",
        pos: 0,
        py: "zhí",
        mp3: "635aebd1a7",
      },
      {
        word: "雷雨",
        h: "雷",
        pos: 0,
        py: "léi",
        mp3: "97e0c10d1e",
      },
      {
        word: "汗水",
        h: "汗",
        pos: 0,
        py: "hàn",
        mp3: "19df7a8c4c",
      },
      {
        word: "温暖",
        h: "暖",
        pos: 1,
        py: "nuǎn",
        mp3: "6f19c9be25",
      },
      {
        word: "桌子",
        h: "桌",
        pos: 0,
        py: "zhuō",
        mp3: "e03a621468",
      },
      {
        word: "甜菜",
        h: "甜",
        pos: 0,
        py: "tián",
        mp3: "f24fca2f84",
      },
      {
        word: "勇敢",
        h: "勇",
        pos: 0,
        py: "yǒng",
        mp3: "167bc86eba",
      },
      {
        word: "神州",
        h: "州",
        pos: 1,
        py: "zhōu",
        mp3: "1b0befffb6",
      },
      {
        word: "中华",
        h: "华",
        pos: 1,
        py: "huá",
        mp3: "945d70032b",
      },
      {
        word: "民族",
        h: "族",
        pos: 1,
        py: "zú",
        mp3: "43ba903f4a",
      },
      {
        word: "大街",
        h: "街",
        pos: 1,
        py: "jiē",
        mp3: "8deef94601",
      },
      {
        word: "飞龙",
        h: "龙",
        pos: 1,
        py: "lóng",
        mp3: "0da68be27c",
      },
      {
        word: "团圆",
        h: "团",
        pos: 0,
        py: "tuán",
        mp3: "6bf68382eb",
      },
      {
        word: "食物",
        h: "食",
        pos: 0,
        py: "shí",
        mp3: "7887a4cee3",
      },
      {
        word: "烤鸭",
        h: "鸭",
        pos: 1,
        py: "yā",
        mp3: "0beaa6c2ed",
      },
      {
        word: "鸡蛋",
        h: "蛋",
        pos: 1,
        py: "dàn",
        mp3: "96e4f93b41",
      },
      {
        word: "梦想",
        h: "梦",
        pos: 0,
        py: "mèng",
        mp3: "438f0e4a5f",
      },
      {
        word: "森林",
        h: "森",
        pos: 0,
        py: "sēn",
        mp3: "446fcef1ba",
      },
      {
        word: "精灵",
        h: "灵",
        pos: 1,
        py: "líng",
        mp3: "01550b13a5",
      },
      {
        word: "波纹",
        h: "纹",
        pos: 1,
        py: "wén",
        mp3: "25d401d56c",
      },
      {
        word: "兄弟",
        h: "弟",
        pos: 1,
        py: "dì",
        mp3: "ac1b379f77",
      },
      {
        word: "教室",
        h: "室",
        pos: 1,
        py: "shì",
        mp3: "d1b89acef1",
      },
      {
        word: "班级",
        h: "班",
        pos: 0,
        py: "bān",
        mp3: "00df64559c",
      },
      {
        word: "愿望",
        h: "愿",
        pos: 0,
        py: "yuàn",
        mp3: "700a0b109a",
      },
      {
        word: "麦田",
        h: "麦",
        pos: 0,
        py: "mài",
        mp3: "fb8717e03b",
      },
      {
        word: "窗户",
        h: "窗",
        pos: 0,
        py: "chuāng",
        mp3: "a2ad97931b",
      },
      {
        word: "山岭",
        h: "岭",
        pos: 1,
        py: "lǐng",
        mp3: "7998eb6006",
      },
      {
        word: "莲花",
        h: "莲",
        pos: 0,
        py: "lián",
        mp3: "ec6d00b48b",
      },
      {
        word: "黑夜",
        h: "黑",
        pos: 0,
        py: "hēi",
        mp3: "d562d3b0d0",
      },
      {
        word: "针线",
        h: "针",
        pos: 0,
        py: "zhēn",
        mp3: "1c59ed0b03",
      },
      {
        word: "宇宙",
        h: "宙",
        pos: 1,
        py: "zhòu",
        mp3: "4c94819dcf",
      },
      {
        word: "商店",
        h: "店",
        pos: 1,
        py: "diàn",
        mp3: "822841494c",
      },
      {
        word: "青蛙",
        h: "蛙",
        pos: 1,
        py: "wā",
        mp3: "0dd04de923",
      },
      {
        word: "泉水",
        h: "泉",
        pos: 0,
        py: "quán",
        mp3: "c77a61e90d",
      },
      {
        word: "游泳",
        h: "泳",
        pos: 1,
        py: "yǒng",
        mp3: "1558553cd6",
      },
      {
        word: "炎热",
        h: "炎",
        pos: 0,
        py: "yán",
        mp3: "8299cf3bce",
      },
      {
        word: "洪水",
        h: "洪",
        pos: 0,
        py: "hóng",
        mp3: "4d77b537e4",
      },
      {
        word: "山坡",
        h: "坡",
        pos: 1,
        py: "pō",
        mp3: "b6b7ad398e",
      },
      {
        word: "足球",
        h: "球",
        pos: 1,
        py: "qiú",
        mp3: "3d187f2bfe",
      },
      {
        word: "招手",
        h: "招",
        pos: 0,
        py: "zhāo",
        mp3: "1d512a5fc1",
      },
      {
        word: "呼吸",
        h: "呼",
        pos: 0,
        py: "hū",
        mp3: "b5686eb7ce",
      },
      {
        word: "飘扬",
        h: "飘",
        pos: 0,
        py: "piāo",
        mp3: "bd87efec02",
      },
      {
        word: "读书",
        h: "读",
        pos: 0,
        py: "dú",
        mp3: "c8c0f28f8e",
      },
      {
        word: "热闹",
        h: "热",
        pos: 0,
        py: "rè",
        mp3: "3607bc93a3",
      },
      {
        word: "粗细",
        h: "粗",
        pos: 0,
        py: "cū",
        mp3: "cc3aaf903f",
      },
      {
        word: "强壮",
        h: "壮",
        pos: 1,
        py: "zhuàng",
        mp3: "49b52c49d8",
      },
      {
        word: "洁白",
        h: "洁",
        pos: 0,
        py: "jié",
        mp3: "9bc768819f",
      },
      {
        word: "湿润",
        h: "湿",
        pos: 0,
        py: "shī",
        mp3: "5d2c903f50",
      },
      {
        word: "笛子",
        h: "笛",
        pos: 0,
        py: "dí",
        mp3: "6eebfa6e98",
      },
      {
        word: "家庭",
        h: "庭",
        pos: 1,
        py: "tíng",
        mp3: "8956d380e3",
      },
      {
        word: "未来",
        h: "未",
        pos: 0,
        py: "wèi",
        mp3: "cab4fcd02c",
      },
      {
        word: "寒冷",
        h: "寒",
        pos: 0,
        py: "hán",
        mp3: "c1c6c8589f",
      },
      {
        word: "小径",
        h: "径",
        pos: 1,
        py: "jìng",
        mp3: "078b0c3092",
      },
      {
        word: "枫叶",
        h: "枫",
        pos: 0,
        py: "fēng",
        mp3: "2b50b27477",
      },
      {
        word: "秋霜",
        h: "霜",
        pos: 1,
        py: "shuāng",
        mp3: "c8e0012a7a",
      },
      {
        word: "晴朗",
        h: "朗",
        pos: 1,
        py: "lǎng",
        mp3: "7e5cf94b26",
      },
      {
        word: "水晶",
        h: "晶",
        pos: 1,
        py: "jīng",
        mp3: "d471937421",
      },
      {
        word: "珍珠",
        h: "珠",
        pos: 1,
        py: "zhū",
        mp3: "b0f7d8131b",
      },
      {
        word: "脚印",
        h: "印",
        pos: 1,
        py: "yìn",
        mp3: "05db94acf2",
      },
      {
        word: "邮票",
        h: "邮",
        pos: 0,
        py: "yóu",
        mp3: "0d43631749",
      },
      {
        word: "菊花",
        h: "菊",
        pos: 0,
        py: "jú",
        mp3: "831b3af9a5",
      },
      {
        word: "房屋",
        h: "屋",
        pos: 1,
        py: "wū",
        mp3: "5f73d21e9b",
      },
      {
        word: "木板",
        h: "板",
        pos: 1,
        py: "bǎn",
        mp3: "f1cb0bac89",
      },
      {
        word: "准备",
        h: "准",
        pos: 0,
        py: "zhǔn",
        mp3: "c6d04d8328",
      },
      {
        word: "等待",
        h: "等",
        pos: 0,
        py: "děng",
        mp3: "0548826c1a",
      },
      {
        word: "爬山",
        h: "爬",
        pos: 0,
        py: "pá",
        mp3: "e01df481e6",
      },
      {
        word: "晒干",
        h: "晒",
        pos: 0,
        py: "shài",
        mp3: "6fc2eeea10",
      },
      {
        word: "祖国",
        h: "祖",
        pos: 0,
        py: "zǔ",
        mp3: "734ade1bd6",
      },
      {
        word: "摇头",
        h: "摇",
        pos: 0,
        py: "yáo",
        mp3: "f5ace6e49a",
      },
      {
        word: "停车",
        h: "停",
        pos: 0,
        py: "tíng",
        mp3: "5689500011",
      },
      {
        word: "羽毛",
        h: "羽",
        pos: 0,
        py: "yǔ",
        mp3: "844d2ee1cb",
      },
      {
        word: "翠绿",
        h: "翠",
        pos: 0,
        py: "cuì",
        mp3: "9bc1cca21a",
      },
      {
        word: "安静",
        h: "静",
        pos: 1,
        py: "jìng",
        mp3: "b7162e7624",
      },
      {
        word: "风景",
        h: "景",
        pos: 1,
        py: "jǐng",
        mp3: "c43ca42b47",
      },
      {
        word: "优秀",
        h: "优",
        pos: 0,
        py: "yōu",
        mp3: "a48e918e4c",
      },
      {
        word: "岩石",
        h: "岩",
        pos: 0,
        py: "yán",
        mp3: "337830c932",
      },
      {
        word: "小鹿",
        h: "鹿",
        pos: 1,
        py: "lù",
        mp3: "a9bf009da7",
      },
      {
        word: "茂盛",
        h: "茂",
        pos: 0,
        py: "mào",
        mp3: "d9aed6b090",
      },
      {
        word: "帆船",
        h: "帆",
        pos: 0,
        py: "fān",
        mp3: "9e52e752a5",
      },
      {
        word: "演奏",
        h: "奏",
        pos: 1,
        py: "zòu",
        mp3: "5608b16597",
      },
      {
        word: "钢琴",
        h: "琴",
        pos: 1,
        py: "qín",
        mp3: "3cbedf6b48",
      },
      {
        word: "柔软",
        h: "柔",
        pos: 0,
        py: "róu",
        mp3: "e185de95fa",
      },
      {
        word: "感动",
        h: "感",
        pos: 0,
        py: "gǎn",
        mp3: "745bcd28cc",
      },
      {
        word: "鸣叫",
        h: "鸣",
        pos: 0,
        py: "míng",
        mp3: "4021063b9d",
      },
      {
        word: "奥秘",
        h: "秘",
        pos: 1,
        py: "mì",
        mp3: "d868748ce3",
      },
      {
        word: "融化",
        h: "融",
        pos: 0,
        py: "róng",
        mp3: "d862439ad1",
      },
      {
        word: "燕子",
        h: "燕",
        pos: 0,
        py: "yàn",
        mp3: "efdbf51998",
      },
      {
        word: "发芽",
        h: "芽",
        pos: 1,
        py: "yá",
        mp3: "85057251b2",
      },
      {
        word: "梅花",
        h: "梅",
        pos: 0,
        py: "méi",
        mp3: "a821a3f7fa",
      },
      {
        word: "减少",
        h: "减",
        pos: 0,
        py: "jiǎn",
        mp3: "40ca50be65",
      },
      {
        word: "波浪",
        h: "波",
        pos: 0,
        py: "bō",
        mp3: "e004685c3f",
      },
      {
        word: "集合",
        h: "集",
        pos: 0,
        py: "jí",
        mp3: "0357a8cfc1",
      },
      {
        word: "偶尔",
        h: "偶",
        pos: 0,
        py: "ǒu",
        mp3: "1d36d28d6f",
      },
      {
        word: "荷花",
        h: "荷",
        pos: 0,
        py: "hé",
        mp3: "9a8dcd44b9",
      },
      {
        word: "蓬勃",
        h: "蓬",
        pos: 0,
        py: "péng",
        mp3: "ad7ca58732",
      },
      {
        word: "破裂",
        h: "裂",
        pos: 1,
        py: "liè",
        mp3: "f94baeedd2",
      },
      {
        word: "微笑",
        h: "微",
        pos: 0,
        py: "wēi",
        mp3: "ed471288dd",
      },
      {
        word: "守护",
        h: "守",
        pos: 0,
        py: "shǒu",
        mp3: "f4ed796e30",
      },
      {
        word: "等待",
        h: "待",
        pos: 1,
        py: "dài",
        mp3: "6d85bfb3a4",
      },
      {
        word: "耕地",
        h: "耕",
        pos: 0,
        py: "gēng",
        mp3: "198160f1e3",
      },
      {
        word: "解释",
        h: "释",
        pos: 1,
        py: "shì",
        mp3: "7cdd0b0857",
      },
      {
        word: "善良",
        h: "善",
        pos: 0,
        py: "shàn",
        mp3: "5ee6623339",
      },
      {
        word: "灰尘",
        h: "尘",
        pos: 1,
        py: "chén",
        mp3: "691de20222",
      },
      {
        word: "危险",
        h: "危",
        pos: 0,
        py: "wēi",
        mp3: "30b884b27f",
      },
      {
        word: "免费",
        h: "免",
        pos: 0,
        py: "miǎn",
        mp3: "7c52cbcdbd",
      },
      {
        word: "到达",
        h: "达",
        pos: 1,
        py: "dá",
        mp3: "6137d8afcf",
      },
      {
        word: "实验",
        h: "验",
        pos: 1,
        py: "yàn",
        mp3: "e8d80073b4",
      },
      {
        word: "证明",
        h: "证",
        pos: 0,
        py: "zhèng",
        mp3: "f94f6a0661",
      },
      {
        word: "检查",
        h: "检",
        pos: 0,
        py: "jiǎn",
        mp3: "deb984e449",
      },
      {
        word: "符号",
        h: "符",
        pos: 0,
        py: "fú",
        mp3: "cd4c83ec0b",
      },
      {
        word: "牧场",
        h: "牧",
        pos: 0,
        py: "mù",
        mp3: "ffcc8f1049",
      },
      {
        word: "遥远",
        h: "遥",
        pos: 0,
        py: "yáo",
        mp3: "c7c1f70cce",
      },
      {
        word: "兄弟",
        h: "兄",
        pos: 0,
        py: "xiōng",
        mp3: "af583cbdea",
      },
      {
        word: "伟大",
        h: "伟",
        pos: 0,
        py: "wěi",
        mp3: "43b1124ead",
      },
      {
        word: "创造",
        h: "创",
        pos: 0,
        py: "chuàng",
        mp3: "7548e04976",
      },
      {
        word: "石桥",
        h: "桥",
        pos: 1,
        py: "qiáo",
        mp3: "7459bb9414",
      },
      {
        word: "设计",
        h: "设",
        pos: 0,
        py: "shè",
        mp3: "3256fa5b10",
      },
      {
        word: "历史",
        h: "史",
        pos: 1,
        py: "shǐ",
        mp3: "ebbd1b7b95",
      },
      {
        word: "坚强",
        h: "坚",
        pos: 0,
        py: "jiān",
        mp3: "0e6863e16e",
      },
      {
        word: "救援",
        h: "援",
        pos: 1,
        py: "yuán",
        mp3: "7b7c809b1d",
      },
      {
        word: "姐妹",
        h: "姐",
        pos: 0,
        py: "jiě",
        mp3: "78cb48e63a",
      },
      {
        word: "希望",
        h: "希",
        pos: 0,
        py: "xī",
        mp3: "102733e344",
      },
      {
        word: "容易",
        h: "容",
        pos: 0,
        py: "róng",
        mp3: "51178fff41",
      },
      {
        word: "地震",
        h: "震",
        pos: 1,
        py: "zhèn",
        mp3: "be94fb6f3f",
      },
      {
        word: "垂柳",
        h: "垂",
        pos: 0,
        py: "chuí",
        mp3: "11fbb25a6b",
      },
      {
        word: "染色",
        h: "染",
        pos: 0,
        py: "rǎn",
        mp3: "0327ee4729",
      },
      {
        word: "浪花",
        h: "浪",
        pos: 0,
        py: "làng",
        mp3: "735ff7065b",
      },
      {
        word: "骄傲",
        h: "骄",
        pos: 0,
        py: "jiāo",
        mp3: "de6aab6bee",
      },
      {
        word: "颗粒",
        h: "粒",
        pos: 1,
        py: "lì",
        mp3: "f740e09ebb",
      },
      {
        word: "形状",
        h: "形",
        pos: 0,
        py: "xíng",
        mp3: "1b1ac420e3",
      },
      {
        word: "幻想",
        h: "幻",
        pos: 0,
        py: "huàn",
        mp3: "0d840e42ea",
      },
      {
        word: "光辉",
        h: "辉",
        pos: 1,
        py: "huī",
        mp3: "3552147c65",
      },
      {
        word: "奖品",
        h: "奖",
        pos: 0,
        py: "jiǎng",
        mp3: "a78f703a95",
      },
      {
        word: "根据",
        h: "据",
        pos: 1,
        py: "jù",
        mp3: "62f5596bf3",
      },
      {
        word: "跟随",
        h: "随",
        pos: 1,
        py: "suí",
        mp3: "cff94d4ff2",
      },
      {
        word: "河堤",
        h: "堤",
        pos: 1,
        py: "dī",
        mp3: "1fc82b67d2",
      },
      {
        word: "逐渐",
        h: "逐",
        pos: 0,
        py: "zhú",
        mp3: "ae75968d2b",
      },
      {
        word: "围墙",
        h: "墙",
        pos: 1,
        py: "qiáng",
        mp3: "749eb7e123",
      },
      {
        word: "剩余",
        h: "余",
        pos: 1,
        py: "yú",
        mp3: "400ae7702f",
      },
      {
        word: "繁星",
        h: "繁",
        pos: 0,
        py: "fán",
        mp3: "ceb0481cbb",
      },
      {
        word: "怀抱",
        h: "怀",
        pos: 0,
        py: "huái",
        mp3: "4453065fd4",
      },
      {
        word: "寂静",
        h: "寂",
        pos: 0,
        py: "jì",
        mp3: "72afa2bbff",
      },
      {
        word: "交谈",
        h: "谈",
        pos: 1,
        py: "tán",
        mp3: "c4b4dfb338",
      },
      {
        word: "躺下",
        h: "躺",
        pos: 0,
        py: "tǎng",
        mp3: "66a7a579c5",
      },
      {
        word: "舞蹈",
        h: "舞",
        pos: 0,
        py: "wǔ",
        mp3: "95259cef5b",
      },
      {
        word: "舒服",
        h: "舒",
        pos: 0,
        py: "shū",
        mp3: "bd4b2f3b50",
      },
      {
        word: "合适",
        h: "适",
        pos: 1,
        py: "shì",
        mp3: "91f2a214b9",
      },
      {
        word: "揭开",
        h: "揭",
        pos: 0,
        py: "jiē",
        mp3: "d8112b11c5",
      },
      {
        word: "滚动",
        h: "滚",
        pos: 0,
        py: "gǔn",
        mp3: "545652e0f7",
      },
      {
        word: "探索",
        h: "探",
        pos: 0,
        py: "tàn",
        mp3: "70d0b9e8b3",
      },
      {
        word: "水沟",
        h: "沟",
        pos: 1,
        py: "gōu",
        mp3: "4f78560bc3",
      },
      {
        word: "蚊子",
        h: "蚊",
        pos: 0,
        py: "wén",
        mp3: "af9562bd46",
      },
      {
        word: "绳子",
        h: "绳",
        pos: 0,
        py: "shéng",
        mp3: "de047ce2e2",
      },
      {
        word: "嘴巴",
        h: "嘴",
        pos: 0,
        py: "zuǐ",
        mp3: "71639499a1",
      },
      {
        word: "研究",
        h: "研",
        pos: 0,
        py: "yán",
        mp3: "f70aa027d4",
      },
      {
        word: "驾驶",
        h: "驾",
        pos: 0,
        py: "jià",
        mp3: "6728b0b8bd",
      },
      {
        word: "帽子",
        h: "帽",
        pos: 0,
        py: "mào",
        mp3: "05e40ba813",
      },
      {
        word: "山峰",
        h: "峰",
        pos: 1,
        py: "fēng",
        mp3: "c02dfa4526",
      },
      {
        word: "评价",
        h: "评",
        pos: 0,
        py: "píng",
        mp3: "b0f7b650f3",
      },
      {
        word: "老虎",
        h: "虎",
        pos: 1,
        py: "hǔ",
        mp3: "e23df98079",
      },
      {
        word: "操场",
        h: "操",
        pos: 0,
        py: "cāo",
        mp3: "99bd0a14ad",
      },
      {
        word: "嫩绿",
        h: "嫩",
        pos: 0,
        py: "nèn",
        mp3: "53aea106b9",
      },
      {
        word: "痕迹",
        h: "迹",
        pos: 1,
        py: "jì",
        mp3: "b98ef79c5b",
      },
      {
        word: "住宅",
        h: "宅",
        pos: 1,
        py: "zhái",
        mp3: "d74735d11c",
      },
      {
        word: "选择",
        h: "选",
        pos: 0,
        py: "xuǎn",
        mp3: "00da949352",
      },
      {
        word: "地址",
        h: "址",
        pos: 1,
        py: "zhǐ",
        mp3: "c069b79933",
      },
      {
        word: "大厅",
        h: "厅",
        pos: 1,
        py: "tīng",
        mp3: "7d65a8e45c",
      },
      {
        word: "修理",
        h: "修",
        pos: 0,
        py: "xiū",
        mp3: "3c32d4efc5",
      },
      {
        word: "增加",
        h: "增",
        pos: 0,
        py: "zēng",
        mp3: "4dec6b48ae",
      },
      {
        word: "睡醒",
        h: "醒",
        pos: 1,
        py: "xǐng",
        mp3: "8fb01bdfcf",
      },
      {
        word: "翻开",
        h: "翻",
        pos: 0,
        py: "fān",
        mp3: "6112634fe0",
      },
      {
        word: "缓慢",
        h: "缓",
        pos: 0,
        py: "huǎn",
        mp3: "ae9f352a8d",
      },
      {
        word: "支撑",
        h: "撑",
        pos: 1,
        py: "chēng",
        mp3: "99775ac8fd",
      },
      {
        word: "闪耀",
        h: "耀",
        pos: 1,
        py: "yào",
        mp3: "e14249ee36",
      },
      {
        word: "整齐",
        h: "整",
        pos: 0,
        py: "zhěng",
        mp3: "96dc1a3ec5",
      },
      {
        word: "攀登",
        h: "攀",
        pos: 0,
        py: "pān",
        mp3: "4c00323ad9",
      },
      {
        word: "猴子",
        h: "猴",
        pos: 0,
        py: "hóu",
        mp3: "9cccc8cdd4",
      },
      {
        word: "鼓掌",
        h: "鼓",
        pos: 0,
        py: "gǔ",
        mp3: "2f603cc392",
      },
      {
        word: "智慧",
        h: "智",
        pos: 0,
        py: "zhì",
        mp3: "d1b1787fa9",
      },
      {
        word: "镜子",
        h: "镜",
        pos: 0,
        py: "jìng",
        mp3: "d2de6ac0ce",
      },
      {
        word: "狮子",
        h: "狮",
        pos: 0,
        py: "shī",
        mp3: "68b2e979b1",
      },
      {
        word: "稀少",
        h: "稀",
        pos: 0,
        py: "xī",
        mp3: "47bce01caf",
      },
      {
        word: "蝴蝶",
        h: "蝶",
        pos: 1,
        py: "dié",
        mp3: "6b13399052",
      },
      {
        word: "徐缓",
        h: "徐",
        pos: 0,
        py: "xú",
        mp3: "cd5ee6d587",
      },
      {
        word: "茅屋",
        h: "茅",
        pos: 0,
        py: "máo",
        mp3: "35ec7594a2",
      },
      {
        word: "屋檐",
        h: "檐",
        pos: 1,
        py: "yán",
        mp3: "951f63aeb1",
      },
      {
        word: "构成",
        h: "构",
        pos: 0,
        py: "gòu",
        mp3: "c5c0a45a1e",
      },
      {
        word: "装饰",
        h: "饰",
        pos: 1,
        py: "shì",
        mp3: "b4a02ca082",
      },
      {
        word: "凤凰",
        h: "凤",
        pos: 0,
        py: "fèng",
        mp3: "783aa24e9f",
      },
      {
        word: "顺序",
        h: "序",
        pos: 1,
        py: "xù",
        mp3: "95bfd01734",
      },
      {
        word: "投球",
        h: "投",
        pos: 0,
        py: "tóu",
        mp3: "c23ecb8626",
      },
      {
        word: "绘画",
        h: "绘",
        pos: 0,
        py: "huì",
        mp3: "58121c0253",
      },
      {
        word: "和谐",
        h: "谐",
        pos: 1,
        py: "xié",
        mp3: "49828d7d38",
      },
      {
        word: "安慰",
        h: "慰",
        pos: 1,
        py: "wèi",
        mp3: "d8029946e7",
      },
      {
        word: "锐利",
        h: "锐",
        pos: 0,
        py: "ruì",
        mp3: "51cecf569f",
      },
      {
        word: "沙滩",
        h: "滩",
        pos: 1,
        py: "tān",
        mp3: "e7e3e15302",
      },
      {
        word: "闪烁",
        h: "烁",
        pos: 1,
        py: "shuò",
        mp3: "e5b05a11ba",
      },
      {
        word: "老鹰",
        h: "鹰",
        pos: 1,
        py: "yīng",
        mp3: "383bedd96d",
      },
      {
        word: "午餐",
        h: "餐",
        pos: 1,
        py: "cān",
        mp3: "fbe94182ba",
      },
      {
        word: "详细",
        h: "详",
        pos: 0,
        py: "xiáng",
        mp3: "f61e7bfa98",
      },
      {
        word: "鸽子",
        h: "鸽",
        pos: 0,
        py: "gē",
        mp3: "0d408872d0",
      },
      {
        word: "描写",
        h: "描",
        pos: 0,
        py: "miáo",
        mp3: "6914baf557",
      },
      {
        word: "隧道",
        h: "隧",
        pos: 0,
        py: "suì",
        mp3: "f10dfa549a",
      },
      {
        word: "形态",
        h: "态",
        pos: 1,
        py: "tài",
        mp3: "6989f9054f",
      },
      {
        word: "羽翼",
        h: "翼",
        pos: 1,
        py: "yì",
        mp3: "2074ec6cae",
      },
      {
        word: "拥抱",
        h: "拥",
        pos: 0,
        py: "yōng",
        mp3: "1a2e904b35",
      },
      {
        word: "箱子",
        h: "箱",
        pos: 0,
        py: "xiāng",
        mp3: "03131b04e1",
      },
      {
        word: "蔬菜",
        h: "蔬",
        pos: 0,
        py: "shū",
        mp3: "f853a87d81",
      },
      {
        word: "钢铁",
        h: "钢",
        pos: 0,
        py: "gāng",
        mp3: "db5fcaae6f",
      },
      {
        word: "健康",
        h: "健",
        pos: 0,
        py: "jiàn",
        mp3: "2909834670",
      },
      {
        word: "预防",
        h: "防",
        pos: 1,
        py: "fáng",
        mp3: "98722e2578",
      },
      {
        word: "漫长",
        h: "漫",
        pos: 0,
        py: "màn",
        mp3: "f6bb3288a5",
      },
      {
        word: "藤条",
        h: "藤",
        pos: 0,
        py: "téng",
        mp3: "20f26ff060",
      },
      {
        word: "波涛",
        h: "涛",
        pos: 1,
        py: "tāo",
        mp3: "61d9a4f71b",
      },
      {
        word: "躲藏",
        h: "躲",
        pos: 0,
        py: "duǒ",
        mp3: "3ef8b88977",
      },
      {
        word: "指挥",
        h: "挥",
        pos: 1,
        py: "huī",
        mp3: "7bdb0b21f2",
      },
      {
        word: "晚霞",
        h: "霞",
        pos: 1,
        py: "xiá",
        mp3: "bc46451f01",
      },
      {
        word: "忧愁",
        h: "忧",
        pos: 0,
        py: "yōu",
        mp3: "365f326170",
      },
      {
        word: "职业",
        h: "职",
        pos: 0,
        py: "zhí",
        mp3: "16d8f1c14e",
      },
      {
        word: "花盆",
        h: "盆",
        pos: 1,
        py: "pén",
        mp3: "e44d14753c",
      },
      {
        word: "忠心",
        h: "忠",
        pos: 0,
        py: "zhōng",
        mp3: "2b907bf858",
      },
      {
        word: "警察",
        h: "警",
        pos: 0,
        py: "jǐng",
        mp3: "4312df0c0f",
      },
      {
        word: "敏捷",
        h: "敏",
        pos: 0,
        py: "mǐn",
        mp3: "cfaa709b92",
      },
      {
        word: "杜鹃",
        h: "鹃",
        pos: 1,
        py: "juān",
        mp3: "3ab2a07fe6",
      },
      {
        word: "竹笋",
        h: "笋",
        pos: 1,
        py: "sǔn",
        mp3: "0bf0190715",
      },
      {
        word: "源头",
        h: "源",
        pos: 0,
        py: "yuán",
        mp3: "bd1c052092",
      },
      {
        word: "博士",
        h: "博",
        pos: 0,
        py: "bó",
        mp3: "b0f57f1310",
      },
      {
        word: "大雁",
        h: "雁",
        pos: 1,
        py: "yàn",
        mp3: "1fb4e375cc",
      },
      {
        word: "跟踪",
        h: "踪",
        pos: 1,
        py: "zōng",
        mp3: "eba3f42c11",
      },
      {
        word: "欣赏",
        h: "欣",
        pos: 0,
        py: "xīn",
        mp3: "164b3794f1",
      },
      {
        word: "兰花",
        h: "兰",
        pos: 0,
        py: "lán",
        mp3: "fcdd53d9e1",
      },
      {
        word: "依靠",
        h: "靠",
        pos: 1,
        py: "kào",
        mp3: "77ad354016",
      },
      {
        word: "糕点",
        h: "糕",
        pos: 0,
        py: "gāo",
        mp3: "2f5cdd370e",
      },
      {
        word: "饼干",
        h: "饼",
        pos: 0,
        py: "bǐng",
        mp3: "31b24b9242",
      },
      {
        word: "茶叶",
        h: "茶",
        pos: 0,
        py: "chá",
        mp3: "8349e95893",
      },
      {
        word: "荒地",
        h: "荒",
        pos: 0,
        py: "huāng",
        mp3: "44a329bea2",
      },
      {
        word: "广播",
        h: "播",
        pos: 1,
        py: "bō",
        mp3: "a4f2e51639",
      },
      {
        word: "浇水",
        h: "浇",
        pos: 0,
        py: "jiāo",
        mp3: "0cb40516b9",
      },
      {
        word: "亭子",
        h: "亭",
        pos: 0,
        py: "tíng",
        mp3: "9789ab24c9",
      },
      {
        word: "简单",
        h: "简",
        pos: 0,
        py: "jiǎn",
        mp3: "bee1d3bbbc",
      },
      {
        word: "宽阔",
        h: "阔",
        pos: 1,
        py: "kuò",
        mp3: "99d52383c3",
      },
      {
        word: "距离",
        h: "距",
        pos: 0,
        py: "jù",
        mp3: "215bf5795a",
      },
      {
        word: "铜铃",
        h: "铜",
        pos: 0,
        py: "tóng",
        mp3: "4463c1c25c",
      },
      {
        word: "抵抗",
        h: "抗",
        pos: 1,
        py: "kàng",
        mp3: "ab6f7e69a8",
      },
      {
        word: "商议",
        h: "议",
        pos: 1,
        py: "yì",
        mp3: "af745e6462",
      },
      {
        word: "承诺",
        h: "诺",
        pos: 1,
        py: "nuò",
        mp3: "4c43715ea4",
      },
      {
        word: "字典",
        h: "典",
        pos: 1,
        py: "diǎn",
        mp3: "ba7794b5e9",
      },
      {
        word: "比赛",
        h: "赛",
        pos: 1,
        py: "sài",
        mp3: "14c50c9c6d",
      },
      {
        word: "超过",
        h: "超",
        pos: 0,
        py: "chāo",
        mp3: "c462960664",
      },
      {
        word: "峡谷",
        h: "峡",
        pos: 0,
        py: "xiá",
        mp3: "a4445e8782",
      },
      {
        word: "早晨",
        h: "晨",
        pos: 1,
        py: "chén",
        mp3: "f61a99fe49",
      },
      {
        word: "悲伤",
        h: "悲",
        pos: 0,
        py: "bēi",
        mp3: "11ddc4576f",
      },
      {
        word: "岗位",
        h: "岗",
        pos: 0,
        py: "gǎng",
        mp3: "965d492afb",
      },
      {
        word: "报酬",
        h: "酬",
        pos: 1,
        py: "chóu",
        mp3: "b837477f33",
      },
      {
        word: "叮嘱",
        h: "嘱",
        pos: 1,
        py: "zhǔ",
        mp3: "5e966a4828",
      },
      {
        word: "焦急",
        h: "焦",
        pos: 0,
        py: "jiāo",
        mp3: "77d4f28e3e",
      },
      {
        word: "灾害",
        h: "灾",
        pos: 0,
        py: "zāi",
        mp3: "6a7659f8e1",
      },
      {
        word: "幸福",
        h: "幸",
        pos: 0,
        py: "xìng",
        mp3: "3c4e086ef3",
      },
      {
        word: "柴火",
        h: "柴",
        pos: 0,
        py: "chái",
        mp3: "b339df02ca",
      },
      {
        word: "珍贵",
        h: "珍",
        pos: 0,
        py: "zhēn",
        mp3: "63878a3150",
      },
      {
        word: "欧洲",
        h: "欧",
        pos: 0,
        py: "ōu",
        mp3: "e6f5f1ffda",
      },
      {
        word: "潜水",
        h: "潜",
        pos: 0,
        py: "qián",
        mp3: "6fa4f8cff2",
      },
      {
        word: "腾飞",
        h: "腾",
        pos: 0,
        py: "téng",
        mp3: "ab00c2210e",
      },
      {
        word: "旅途",
        h: "途",
        pos: 1,
        py: "tú",
        mp3: "0f456164a5",
      },
      {
        word: "宫殿",
        h: "殿",
        pos: 1,
        py: "diàn",
        mp3: "3a7b4a106c",
      },
      {
        word: "摄影",
        h: "摄",
        pos: 0,
        py: "shè",
        mp3: "e73852456b",
      },
      {
        word: "粮食",
        h: "粮",
        pos: 0,
        py: "liáng",
        mp3: "b88d1395ae",
      },
      {
        word: "棉花",
        h: "棉",
        pos: 0,
        py: "mián",
        mp3: "4b811c8c9a",
      },
      {
        word: "煤炭",
        h: "煤",
        pos: 0,
        py: "méi",
        mp3: "52ab162a43",
      },
      {
        word: "细菌",
        h: "菌",
        pos: 1,
        py: "jūn",
        mp3: "f585763505",
      },
      {
        word: "基础",
        h: "基",
        pos: 0,
        py: "jī",
        mp3: "179a1cacac",
      },
      {
        word: "慈爱",
        h: "慈",
        pos: 0,
        py: "cí",
        mp3: "824336958f",
      },
      {
        word: "忙碌",
        h: "碌",
        pos: 1,
        py: "lù",
        mp3: "07fa2735f3",
      },
      {
        word: "酷暑",
        h: "暑",
        pos: 1,
        py: "shǔ",
        mp3: "dfe08d971a",
      },
      {
        word: "彩虹",
        h: "虹",
        pos: 1,
        py: "hóng",
        mp3: "e1eb7a41de",
      },
      {
        word: "凯旋",
        h: "凯",
        pos: 0,
        py: "kǎi",
        mp3: "b9e1873d42",
      },
      {
        word: "勉励",
        h: "勉",
        pos: 0,
        py: "miǎn",
        mp3: "7743724339",
      },
      {
        word: "白昼",
        h: "昼",
        pos: 1,
        py: "zhòu",
        mp3: "8a8c41dfc0",
      },
      {
        word: "桑树",
        h: "桑",
        pos: 0,
        py: "sāng",
        mp3: "1ceea22f37",
      },
      {
        word: "拂晓",
        h: "晓",
        pos: 1,
        py: "xiǎo",
        mp3: "32c855564c",
      },
      {
        word: "樱桃",
        h: "樱",
        pos: 0,
        py: "yīng",
        mp3: "ccc7f64bd3",
      },
      {
        word: "锄头",
        h: "锄",
        pos: 0,
        py: "chú",
        mp3: "9f8555f0b7",
      },
      {
        word: "水瓢",
        h: "瓢",
        pos: 1,
        py: "piáo",
        mp3: "2b62888418",
      },
      {
        word: "监督",
        h: "督",
        pos: 1,
        py: "dū",
        mp3: "e0dbdcfddf",
      },
      {
        word: "遮挡",
        h: "遮",
        pos: 0,
        py: "zhē",
        mp3: "971d6c021f",
      },
      {
        word: "油漆",
        h: "漆",
        pos: 1,
        py: "qī",
        mp3: "7eb4000018",
      },
      {
        word: "疑问",
        h: "疑",
        pos: 0,
        py: "yí",
        mp3: "0a494fcf18",
      },
      {
        word: "山寨",
        h: "寨",
        pos: 1,
        py: "zhài",
        mp3: "af6d5aab10",
      },
      {
        word: "呐喊",
        h: "呐",
        pos: 0,
        py: "nà",
        mp3: "4a410c13b6",
      },
      {
        word: "山冈",
        h: "冈",
        pos: 1,
        py: "gāng",
        mp3: "2ddf1d5143",
      },
      {
        word: "饥饿",
        h: "饥",
        pos: 0,
        py: "jī",
        mp3: "6e0f8755c6",
      },
      {
        word: "碟子",
        h: "碟",
        pos: 0,
        py: "dié",
        mp3: "e66646fc98",
      },
      {
        word: "榜样",
        h: "榜",
        pos: 0,
        py: "bǎng",
        mp3: "33065e6cd2",
      },
      {
        word: "熟悉",
        h: "悉",
        pos: 1,
        py: "xī",
        mp3: "734362f37c",
      },
      {
        word: "坠落",
        h: "坠",
        pos: 0,
        py: "zhuì",
        mp3: "1e85ce20a3",
      },
      {
        word: "篱笆",
        h: "篱",
        pos: 0,
        py: "lí",
        mp3: "28ff4cc2c6",
      },
      {
        word: "山岳",
        h: "岳",
        pos: 1,
        py: "yuè",
        mp3: "827ecffb7e",
      },
      {
        word: "遗产",
        h: "遗",
        pos: 0,
        py: "yí",
        mp3: "c11d853d14",
      },
      {
        word: "拟定",
        h: "拟",
        pos: 0,
        py: "nǐ",
        mp3: "07c0e6d563",
      },
      {
        word: "谋划",
        h: "谋",
        pos: 0,
        py: "móu",
        mp3: "1e9a1fc1e6",
      },
      {
        word: "锻炼",
        h: "锻",
        pos: 0,
        py: "duàn",
        mp3: "c50d13ccc5",
      },
      {
        word: "特殊",
        h: "殊",
        pos: 1,
        py: "shū",
        mp3: "2ea47b9062",
      },
      {
        word: "尊敬",
        h: "尊",
        pos: 0,
        py: "zūn",
        mp3: "e8d1134621",
      },
      {
        word: "签字",
        h: "签",
        pos: 0,
        py: "qiān",
        mp3: "d117de57f3",
      },
      {
        word: "庆祝",
        h: "庆",
        pos: 0,
        py: "qìng",
        mp3: "0f09af68ed",
      },
      {
        word: "年龄",
        h: "龄",
        pos: 1,
        py: "líng",
        mp3: "20b86e7aaa",
      },
      {
        word: "崭新",
        h: "崭",
        pos: 0,
        py: "zhǎn",
        mp3: "50621a577d",
      },
      {
        word: "手腕",
        h: "腕",
        pos: 1,
        py: "wàn",
        mp3: "4a44128835",
      },
      {
        word: "腮红",
        h: "腮",
        pos: 0,
        py: "sāi",
        mp3: "98a5ab6a78",
      },
      {
        word: "喉咙",
        h: "喉",
        pos: 0,
        py: "hóu",
        mp3: "900c2d1d76",
      },
      {
        word: "障碍",
        h: "障",
        pos: 0,
        py: "zhàng",
        mp3: "6bf306f9cb",
      },
      {
        word: "捏住",
        h: "捏",
        pos: 0,
        py: "niē",
        mp3: "82dc596b2c",
      },
      {
        word: "赞誉",
        h: "誉",
        pos: 1,
        py: "yù",
        mp3: "e71008ac85",
      },
      {
        word: "输赢",
        h: "赢",
        pos: 1,
        py: "yíng",
        mp3: "c7eac0c7f3",
      },
      {
        word: "策略",
        h: "策",
        pos: 0,
        py: "cè",
        mp3: "6c588cce04",
      },
      {
        word: "推荐",
        h: "荐",
        pos: 1,
        py: "jiàn",
        mp3: "8373d06c33",
      },
      {
        word: "航线",
        h: "航",
        pos: 0,
        py: "háng",
        mp3: "37786c2502",
      },
      {
        word: "船舱",
        h: "舱",
        pos: 1,
        py: "cāng",
        mp3: "a695571f6a",
      },
      {
        word: "海鸥",
        h: "鸥",
        pos: 1,
        py: "ōu",
        mp3: "b5622b03e0",
      },
      {
        word: "快艇",
        h: "艇",
        pos: 1,
        py: "tǐng",
        mp3: "7ec1ff090c",
      },
      {
        word: "码头",
        h: "码",
        pos: 0,
        py: "mǎ",
        mp3: "c030ea0d85",
      },
      {
        word: "眺望",
        h: "眺",
        pos: 0,
        py: "tiào",
        mp3: "5f4227bf0d",
      },
      {
        word: "奔驰",
        h: "驰",
        pos: 1,
        py: "chí",
        mp3: "769f4b8109",
      },
      {
        word: "恢复",
        h: "恢",
        pos: 0,
        py: "huī",
        mp3: "f87960c084",
      },
      {
        word: "享受",
        h: "享",
        pos: 0,
        py: "xiǎng",
        mp3: "adeff82daf",
      },
      {
        word: "吟唱",
        h: "吟",
        pos: 0,
        py: "yín",
        mp3: "b5fe1b4ead",
      },
      {
        word: "骏马",
        h: "骏",
        pos: 0,
        py: "jùn",
        mp3: "8c71446a28",
      },
      {
        word: "马蹄",
        h: "蹄",
        pos: 1,
        py: "tí",
        mp3: "e26f9ce046",
      },
      {
        word: "礼貌",
        h: "貌",
        pos: 1,
        py: "mào",
        mp3: "0fe4729565",
      },
      {
        word: "点缀",
        h: "缀",
        pos: 1,
        py: "zhuì",
        mp3: "febd5753e3",
      },
      {
        word: "优雅",
        h: "雅",
        pos: 1,
        py: "yǎ",
        mp3: "d7fc9db9ef",
      },
      {
        word: "花簇",
        h: "簇",
        pos: 1,
        py: "cù",
        mp3: "e00695a80f",
      },
      {
        word: "品德",
        h: "德",
        pos: 1,
        py: "dé",
        mp3: "58c05eb313",
      },
      {
        word: "暮色",
        h: "暮",
        pos: 0,
        py: "mù",
        mp3: "b6cbe6f1ba",
      },
      {
        word: "旷野",
        h: "旷",
        pos: 0,
        py: "kuàng",
        mp3: "573807fdb9",
      },
      {
        word: "喜鹊",
        h: "鹊",
        pos: 1,
        py: "què",
        mp3: "ba02ddbc02",
      },
      {
        word: "蝉鸣",
        h: "蝉",
        pos: 0,
        py: "chán",
        mp3: "b73e6720ca",
      },
      {
        word: "纪律",
        h: "律",
        pos: 1,
        py: "lǜ",
        mp3: "0256b1e16e",
      },
      {
        word: "悬崖",
        h: "崖",
        pos: 1,
        py: "yá",
        mp3: "8a02387467",
      },
      {
        word: "渡口",
        h: "渡",
        pos: 0,
        py: "dù",
        mp3: "df8eb8d301",
      },
      {
        word: "线索",
        h: "索",
        pos: 1,
        py: "suǒ",
        mp3: "1c3acbefba",
      },
      {
        word: "连贯",
        h: "贯",
        pos: 1,
        py: "guàn",
        mp3: "0a93f411d2",
      },
      {
        word: "棋盘",
        h: "棋",
        pos: 0,
        py: "qí",
        mp3: "bcfa7af7ce",
      },
      {
        word: "沸腾",
        h: "沸",
        pos: 0,
        py: "fèi",
        mp3: "2d6472169a",
      },
      {
        word: "昂首",
        h: "昂",
        pos: 0,
        py: "áng",
        mp3: "f735fc851e",
      },
      {
        word: "自豪",
        h: "豪",
        pos: 1,
        py: "háo",
        mp3: "7f812e0326",
      },
      {
        word: "迈步",
        h: "迈",
        pos: 0,
        py: "mài",
        mp3: "7a9f45a1ad",
      },
      {
        word: "政府",
        h: "政",
        pos: 0,
        py: "zhèng",
        mp3: "a692e73cad",
      },
      {
        word: "宣布",
        h: "宣",
        pos: 0,
        py: "xuān",
        mp3: "4cdcee49d9",
      },
      {
        word: "石榴",
        h: "榴",
        pos: 1,
        py: "liú",
        mp3: "40f0a60d15",
      },
      {
        word: "嗓音",
        h: "嗓",
        pos: 0,
        py: "sǎng",
        mp3: "49f9f98a52",
      },
      {
        word: "幕布",
        h: "幕",
        pos: 0,
        py: "mù",
        mp3: "84c70b00bd",
      },
      {
        word: "搜寻",
        h: "搜",
        pos: 0,
        py: "sōu",
        mp3: "ffeef4e236",
      },
      {
        word: "液体",
        h: "液",
        pos: 0,
        py: "yè",
        mp3: "d2ddb21167",
      },
      {
        word: "熄灭",
        h: "熄",
        pos: 0,
        py: "xī",
        mp3: "f24ee4bd5a",
      },
      {
        word: "拼搏",
        h: "搏",
        pos: 1,
        py: "bó",
        mp3: "7855ad0c90",
      },
      {
        word: "雕刻",
        h: "雕",
        pos: 0,
        py: "diāo",
        mp3: "27f12e5253",
      },
      {
        word: "谜语",
        h: "谜",
        pos: 0,
        py: "mí",
        mp3: "0f93c04132",
      },
      {
        word: "轨道",
        h: "轨",
        pos: 0,
        py: "guǐ",
        mp3: "23cb69c2bb",
      },
      {
        word: "斑点",
        h: "斑",
        pos: 0,
        py: "bān",
        mp3: "8664168c3c",
      },
      {
        word: "干燥",
        h: "燥",
        pos: 1,
        py: "zào",
        mp3: "84e317e363",
      },
      {
        word: "沙漠",
        h: "漠",
        pos: 1,
        py: "mò",
        mp3: "82e4e20a78",
      },
      {
        word: "黎明",
        h: "黎",
        pos: 0,
        py: "lí",
        mp3: "85f2bfa7d7",
      },
      {
        word: "流淌",
        h: "淌",
        pos: 1,
        py: "tǎng",
        mp3: "8559276f73",
      },
      {
        word: "盯住",
        h: "盯",
        pos: 0,
        py: "dīng",
        mp3: "9b37a2f1bd",
      },
      {
        word: "倚靠",
        h: "倚",
        pos: 0,
        py: "yǐ",
        mp3: "d2328dd4d2",
      },
      {
        word: "聚会",
        h: "聚",
        pos: 0,
        py: "jù",
        mp3: "f105b48303",
      },
      {
        word: "窗帘",
        h: "帘",
        pos: 1,
        py: "lián",
        mp3: "477b4663a6",
      },
      {
        word: "包裹",
        h: "裹",
        pos: 1,
        py: "guǒ",
        mp3: "ddba943642",
      },
      {
        word: "资源",
        h: "资",
        pos: 0,
        py: "zī",
        mp3: "2b68ef8b84",
      },
      {
        word: "黄莺",
        h: "莺",
        pos: 1,
        py: "yīng",
        mp3: "f9e64f5fa9",
      },
      {
        word: "喜悦",
        h: "悦",
        pos: 1,
        py: "yuè",
        mp3: "503c9b6023",
      },
      {
        word: "水藻",
        h: "藻",
        pos: 1,
        py: "zǎo",
        mp3: "f392a7147d",
      },
      {
        word: "大蒜",
        h: "蒜",
        pos: 1,
        py: "suàn",
        mp3: "5ff0d01d79",
      },
      {
        word: "米醋",
        h: "醋",
        pos: 1,
        py: "cù",
        mp3: "90f2986767",
      },
      {
        word: "饺子",
        h: "饺",
        pos: 0,
        py: "jiǎo",
        mp3: "e949109e65",
      },
      {
        word: "搅拌",
        h: "拌",
        pos: 1,
        py: "bàn",
        mp3: "8bebd2b4c8",
      },
      {
        word: "眨眼",
        h: "眨",
        pos: 0,
        py: "zhǎ",
        mp3: "e818430f9a",
      },
      {
        word: "元宵",
        h: "宵",
        pos: 1,
        py: "xiāo",
        mp3: "63879f3fcc",
      },
      {
        word: "燃烧",
        h: "燃",
        pos: 0,
        py: "rán",
        mp3: "b49280aec0",
      },
      {
        word: "祝贺",
        h: "贺",
        pos: 1,
        py: "hè",
        mp3: "309cb4166c",
      },
      {
        word: "骆驼",
        h: "骆",
        pos: 0,
        py: "luò",
        mp3: "3d983491f0",
      },
      {
        word: "腊月",
        h: "腊",
        pos: 0,
        py: "là",
        mp3: "996974f494",
      },
      {
        word: "稀粥",
        h: "粥",
        pos: 1,
        py: "zhōu",
        mp3: "6038f0edf2",
      },
      {
        word: "筷子",
        h: "筷",
        pos: 0,
        py: "kuài",
        mp3: "6767cf82a0",
      },
      {
        word: "皎洁",
        h: "皎",
        pos: 0,
        py: "jiǎo",
        mp3: "0f848004b8",
      },
      {
        word: "盈利",
        h: "盈",
        pos: 0,
        py: "yíng",
        mp3: "9bb0b024ce",
      },
      {
        word: "栖息",
        h: "栖",
        pos: 0,
        py: "qī",
        mp3: "d4588ca533",
      },
      {
        word: "乌鸦",
        h: "鸦",
        pos: 1,
        py: "yā",
        mp3: "04ca4a3033",
      },
      {
        word: "恐惧",
        h: "惧",
        pos: 1,
        py: "jù",
        mp3: "ff95d04eb9",
      },
      {
        word: "书籍",
        h: "籍",
        pos: 1,
        py: "jí",
        mp3: "704dad9175",
      },
      {
        word: "寂寞",
        h: "寞",
        pos: 1,
        py: "mò",
        mp3: "bf8c456206",
      },
      {
        word: "宴会",
        h: "宴",
        pos: 0,
        py: "yàn",
        mp3: "a40c5c53ac",
      },
      {
        word: "聊天",
        h: "聊",
        pos: 0,
        py: "liáo",
        mp3: "a06376d0ee",
      },
      {
        word: "缺乏",
        h: "乏",
        pos: 1,
        py: "fá",
        mp3: "40cbeccce0",
      },
      {
        word: "控制",
        h: "控",
        pos: 0,
        py: "kòng",
        mp3: "68f908eadd",
      },
      {
        word: "覆盖",
        h: "覆",
        pos: 0,
        py: "fù",
        mp3: "2cdf5098fd",
      },
      {
        word: "挪动",
        h: "挪",
        pos: 0,
        py: "nuó",
        mp3: "ce190c63c4",
      },
      {
        word: "徘徊",
        h: "徊",
        pos: 1,
        py: "huái",
        mp3: "c035002828",
      },
      {
        word: "蒸汽",
        h: "蒸",
        pos: 0,
        py: "zhēng",
        mp3: "7bd310094b",
      },
      {
        word: "明媚",
        h: "媚",
        pos: 1,
        py: "mèi",
        mp3: "92bbe79f71",
      },
      {
        word: "蚂蚁",
        h: "蚁",
        pos: 1,
        py: "yǐ",
        mp3: "4ca1a928a3",
      },
      {
        word: "绽放",
        h: "绽",
        pos: 0,
        py: "zhàn",
        mp3: "7f31eb5c92",
      },
      {
        word: "网络",
        h: "络",
        pos: 1,
        py: "luò",
        mp3: "ed0db0de4e",
      },
      {
        word: "铁锤",
        h: "锤",
        pos: 1,
        py: "chuí",
        mp3: "5515d41d0b",
      },
      {
        word: "开凿",
        h: "凿",
        pos: 1,
        py: "záo",
        mp3: "40882188de",
      },
      {
        word: "幼稚",
        h: "稚",
        pos: 1,
        py: "zhì",
        mp3: "46aeb45678",
      },
      {
        word: "严峻",
        h: "峻",
        pos: 1,
        py: "jùn",
        mp3: "69ae07f847",
      },
      {
        word: "偏僻",
        h: "僻",
        pos: 1,
        py: "pì",
        mp3: "614caae9e0",
      },
      {
        word: "执行",
        h: "执",
        pos: 0,
        py: "zhí",
        mp3: "f8f3c90385",
      },
      {
        word: "彻底",
        h: "彻",
        pos: 0,
        py: "chè",
        mp3: "b4004eef3b",
      },
      {
        word: "迁移",
        h: "迁",
        pos: 0,
        py: "qiān",
        mp3: "5d2912fccc",
      },
      {
        word: "目标",
        h: "标",
        pos: 1,
        py: "biāo",
        mp3: "8452a1179e",
      },
      {
        word: "炊烟",
        h: "炊",
        pos: 0,
        py: "chuī",
        mp3: "49c2c6c083",
      },
      {
        word: "辩论",
        h: "辩",
        pos: 0,
        py: "biàn",
        mp3: "f76268e7c3",
      },
      {
        word: "区域",
        h: "域",
        pos: 1,
        py: "yù",
        mp3: "d46ca387d6",
      },
      {
        word: "习惯",
        h: "惯",
        pos: 1,
        py: "guàn",
        mp3: "23a2e1e429",
      },
      {
        word: "花圃",
        h: "圃",
        pos: 1,
        py: "pǔ",
        mp3: "985edf4663",
      },
      {
        word: "食盐",
        h: "盐",
        pos: 1,
        py: "yán",
        mp3: "2aa9c0bba3",
      },
      {
        word: "花蕊",
        h: "蕊",
        pos: 1,
        py: "ruǐ",
        mp3: "6d4445b2a4",
      },
      {
        word: "台阶",
        h: "阶",
        pos: 1,
        py: "jiē",
        mp3: "9f429224b9",
      },
    ],
    ze = "tbl-hanzi-jigsaw-1",
    a = {
      id: 0,
      count: 4,
      done: {},
      again: {},
      voice: true,
      fx: true,
    };
  let pe = true;
  try {
    Object.assign(a, JSON.parse(localStorage.getItem(ze) || "{}"));
  } catch {
    pe = false;
  }
  (!Number.isInteger(a.id) || !Z[a.id]) && (a.id = 0);
  [4, 6, 9].includes(a.count) || (a.count = 4);
  function R() {
    try {
      localStorage.setItem(ze, JSON.stringify(a));
    } catch {
      pe = false;
    }
  }
  const tt = (e) => "一二三四五六"[e >> 1] + "年级" + (e % 2 ? "下" : "上") + "册",
    P = () => Math.floor(a.id / 48),
    v = (e = a.id, t = a.count) => t + "-" + e,
    z = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, n) => n,
      ),
    Fe = (e) => z(48).map((t) => e * 48 + t),
    te = (e, t = a.count) => Fe(e).filter((n) => a.done[v(n, t)]).length;
  function He(e) {
    const t = e.slice();
    for (let n = t.length - 1; n > 0; n--) {
      let o = Math.floor(Math.random() * (n + 1));
      [t[o], t[n]] = [t[n], t[o]];
    }
    t.every((n, o) => n === e[o]) && t.push(t.shift());
    return t;
  }
  const Q = getById("board"),
    b = getById("parts"),
    E = getById("stage"),
    U = getById("modal"),
    ne = getById("shade");
  let i = null,
    fe = 0,
    d = null,
    X = -1,
    k = null,
    I = false,
    K = 0,
    Ye,
    Qe,
    Xe,
    je,
    L = "",
    G;
  const N = new Map(),
    ee = new Map();
  window.registerGlyphLesson = (e, t) => {
    N.set(e, t);
  };
  function nt(e) {
    const t = Math.floor(e / 6);
    if (N.has(t)) return Promise.resolve(N.get(t)[e % 6]);
    if (!ee.has(t)) {
      const n = new Promise((o, c) => {
        const r = document.createElement("script");
        r.src = "./glyphs/" + glyphLessons[t] + ".js";
        r.onload = () => {
          r.remove();
          N.has(t) ? o() : c(new Error("glyph"));
        };
        r.onerror = () => {
          r.remove();
          c(new Error("glyph"));
        };
        document.head.append(r);
      }).finally(() => ee.delete(t));
      ee.set(t, n);
    }
    return ee.get(t).then(() => N.get(t)[e % 6]);
  }
  const ot = (e) => "./audio/" + e + ".mp3";
  function Te(e, t) {
    const n = getById(e);
    n.pause();
    n.src = ot(t);
    n.play().catch((o) => {
      e === "reader" && o.name !== "AbortError" && Ke("暂时没有声音，请点喇叭重试");
    });
  }
  function j(e) {
    a.fx && Te("effects", "fx/" + e);
  }
  function Je(e = false) {
    (e || a.voice) && Te("reader", Z[a.id].mp3);
  }
  getById("reader").onplaying = () => getById("listen").classList.add("speaking");
  getById("reader").onpause = getById("reader").onended = () =>
    getById("listen").classList.remove("speaking");
  function Ee() {
    getById("reader").pause();
    getById("effects").pause();
  }
  function Ke(e) {
    clearTimeout(Qe);
    getById("notice").textContent = e;
    getById("notice").classList.add("visible");
    Qe = setTimeout(() => getById("notice").classList.remove("visible"), 2100);
  }
  function h(e = "", t = "") {
    getById("tip").className = t;
    getById("tip").innerHTML = e || C("hand") + "拖动拼图块，或先点拼图块再点空位";
  }
  function me() {
    getById("book").querySelector("span").textContent = tt(P());
    getById("level").querySelector("span").textContent = "第 " + ((a.id % 48) + 1) + " 关";
    getById("record").querySelector("span").textContent = te(P());
    getById("record").setAttribute("aria-label", "本册已完成 " + te(P()) + " 关，查看记录");
    getById("options")
      .querySelectorAll("button")
      .forEach((e) => e.setAttribute("aria-pressed", +e.dataset.count === a.count));
    getById("sound").innerHTML = C(a.fx || a.voice ? "volume" : "mute");
    getById("next").querySelector("span").textContent = a.id % 48 === 47 ? "选关" : "下一个字";
  }
  function Ue(e = false) {
    const t = Z[a.id];
    getById("pin").textContent = t.py;
    getById("word").innerHTML = Array.from(t.word, (n, o) =>
      o !== t.pos ? n : e ? `<b>${n}</b>` : '<span class="blank" aria-label="空格"></span>',
    ).join("");
  }
  const be = [
      ["#a6eaff", "#60c1ff", "#2388d6"],
      ["#ffe992", "#ffc24d", "#e98e22"],
      ["#a1f4cc", "#56dda6", "#1aaf82"],
      ["#ffbda5", "#ff8e7a", "#e66251"],
      ["#e1cfff", "#b4a0ff", "#8971e5"],
      ["#a9eff3", "#5fd9e1", "#2aa4ba"],
      ["#ffdaef", "#ff9cc4", "#de669c"],
      ["#d4f493", "#a7e578", "#7cba40"],
      ["#ffcea0", "#ffa360", "#d9772c"],
    ],
    Ie = {
      "6-2": [1],
      "9-2": [1, 0],
      "9-3": [0],
      "6-4": [0, 0],
      "9-4": [0, 0, 3],
      "9-7": [0],
      "6-9": [0],
      "9-9": [0, 8],
      "9-11": [0],
      "9-13": [0],
      "9-16": [0, 0, 2, 8],
      "9-17": [1, 8],
      "9-19": [0],
      "9-21": [0, 0],
      "9-22": [0, 0, 2],
      "6-23": [0],
      "6-25": [0],
      "9-25": [0],
      "9-26": [0, 0],
      "9-27": [1, 8],
      "9-28": [0, 8],
      "9-29": [0, 2],
      "6-30": [0, 0],
      "9-30": [0, 0, 2, 3],
      "6-31": [1, 3],
      "9-31": [1, 3, 8],
      "9-32": [1],
      "9-33": [1, 8],
      "9-35": [1, 4],
      "6-37": [0],
      "9-37": [0, 5],
      "6-39": [0],
      "9-40": [1],
      "4-41": [1, 3],
      "6-41": [1, 5],
      "9-41": [0, 5, 7, 8],
      "4-42": [1],
      "6-42": [0, 0, 2],
      "9-42": [0, 0, 2, 5],
      "9-43": [1, 0],
      "9-45": [1, 0],
      "9-46": [0, 0],
      "6-47": [0],
      "9-47": [0, 8],
      "6-49": [0],
      "9-49": [0, 2],
      "4-52": [1],
      "6-52": [0, 3],
      "9-52": [0, 6],
      "9-55": [0, 8],
      "9-59": [0],
      "9-60": [0, 0, 2],
      "4-65": [1, 3],
      "6-65": [1, 5],
      "9-65": [0, 7, 8],
      "9-66": [0, 2],
      "6-71": [1, 2],
      "9-71": [0, 2],
      "9-72": [0, 0, 8],
      "9-76": [0, 2],
      "6-77": [1, 3],
      "9-77": [1, 8],
      "9-78": [0, 0],
      "9-80": [1],
      "9-83": [1, 8],
      "9-88": [0, 8],
      "9-89": [0],
      "9-91": [0],
      "9-95": [0],
      "9-97": [0],
      "9-100": [0, 0],
      "9-101": [0, 8],
      "6-110": [1],
      "9-114": [0, 0, 2],
      "9-117": [0],
      "9-118": [0, 8],
      "9-119": [0],
      "9-123": [0],
      "9-128": [1],
      "9-148": [1],
      "9-151": [0],
      "6-154": [0, 2],
      "9-154": [1, 2],
      "6-157": [0],
      "9-157": [0],
      "9-163": [0],
      "9-168": [0, 0],
      "6-171": [0],
      "9-171": [1, 8],
      "9-175": [0],
      "9-179": [0],
      "9-181": [0],
      "6-195": [0],
      "9-195": [0, 6],
      "9-197": [0],
      "9-205": [1, 2],
      "9-211": [0],
      "9-213": [0, 8],
      "9-219": [0, 6, 8],
      "9-227": [0],
      "9-235": [0],
      "9-242": [0, 8],
      "9-252": [0, 6, 8],
      "9-255": [0],
      "9-259": [0],
      "9-261": [0],
      "9-263": [0],
      "9-265": [0],
      "6-267": [0],
      "9-271": [0],
      "9-279": [0],
      "9-293": [1, 2],
      "9-295": [0],
      "9-313": [0],
      "9-333": [0],
      "9-339": [1, 8],
      "9-353": [0],
      "9-373": [0],
      "9-379": [1, 8],
      "9-385": [0],
      "9-393": [0, 8],
      "9-399": [0],
      "9-405": [0],
      "9-412": [1, 8],
      "9-417": [0],
      "9-425": [0],
      "9-433": [0],
      "9-449": [0],
      "9-457": [0],
      "6-459": [0],
      "9-465": [0],
      "9-467": [0],
      "9-469": [0],
      "9-479": [0],
      "9-480": [0, 6, 8],
      "4-489": [0],
      "6-489": [1, 5],
      "9-489": [0, 8],
      "9-491": [0],
      "9-493": [0],
      "9-499": [0],
      "9-513": [0],
      "9-519": [0],
      "9-520": [1],
      "9-531": [0],
      "6-533": [0],
      "9-533": [0],
      "9-541": [0],
      "9-547": [0],
      "9-549": [0],
      "9-573": [0],
      "6-575": [0],
      "9-575": [0],
    },
    Ae = 1024,
    F = (e) => Math.round(e * 100) / 100;
  function st(e, t, n) {
    var Me;
    const o = Ae / t,
      c = Ae / n,
      r = (e % t) * o,
      l = Math.floor(e / t) * c,
      f = Math.min(o, c),
      p = f * 0.064,
      u = ((Me = Ie[v()]) == null ? undefined : Me[0]) ?? a.id,
      A = (M) => (M % t === t - 1 ? 0 : (M + Math.floor(M / t) + u) % 2 === 0 ? 1 : -1),
      m = (M) => (M + t >= t * n ? 0 : (M + Math.floor(M / t) + u) % 2 === 0 ? -1 : 1),
      g = [e < t ? 0 : -m(e - t), A(e), m(e), e % t === 0 ? 0 : -A(e - 1)],
      D = [
        [r, l, 1, 0, o],
        [r + o, l, 0, 1, c],
        [r + o, l + c, -1, 0, o],
        [r, l + c, 0, -1, c],
      ];
    let ve = [e === 0, e === t - 1, e === t * n - 1, e === t * (n - 1)],
      J = "M" + F(r + (ve[0] ? p : 0)) + " " + F(l),
      Be = r - (g[3] > 0 ? 0.225 * f : 0),
      Ce = l - (g[0] > 0 ? 0.225 * f : 0),
      Oe = r + o + (g[1] > 0 ? 0.225 * f : 0),
      De = l + c + (g[2] > 0 ? 0.225 * f : 0);
    D.forEach(([M, $e, ye, xe, ie], ce) => {
      const re = g[ce],
        Le = ve[(ce + 1) % 4],
        le = (y, _) => F(M + ye * y + xe * _ * re) + " " + F($e + xe * y - ye * _ * re),
        w = (y, _) => le(ie / 2 + y * f, _ * f);
      if (
        (re &&
          ((J += " L" + w(-0.165, 0) + " C" + w(-0.062, 0) + " " + w(-0.062, 0.008) + " " + w(-0.096, 0.072)),
          (J += " C" + w(-0.205, 0.267) + " " + w(0.205, 0.267) + " " + w(0.096, 0.072)),
          (J += " C" + w(0.062, 0.008) + " " + w(0.062, 0) + " " + w(0.165, 0))),
        (J += " L" + le(ie - (Le ? p : 0), 0)),
        Le)
      ) {
        const y = D[(ce + 1) % 4];
        J += " Q" + le(ie, 0) + " " + F(y[0] + p * y[2]) + " " + F(y[1] + p * y[3]);
      }
    });
    const $ = f * 0.046;
    return {
      d: J + "Z",
      x: r,
      y: l,
      w: o,
      h: c,
      id: e,
      box: [Be - $, Ce - $, Oe - Be + 2 * $, De - Ce + 2 * $].map(F).join(" "),
    };
  }
  function V(e, t = "") {
    return `<g fill="${e}" transform="${i.transform}">${t || '<path d="' + i.strokes.join("") + '"/>'}</g>`;
  }
  function Ve(e, t = false) {
    var p;
    const n = ((p = Ie[v()]) == null ? undefined : p.indexOf(e, 1)) ?? -1;
    if (n < 1) return "";
    const { x: o, y: c, w: r, h: l } = i.forms[e],
      f = Math.min(r, l) / (n === 1 ? 54 : n === 2 ? 80 : 114);
    return `<g transform="translate(${o + r / 2} ${c + l / 2}) scale(${f})" opacity="${t ? 0.55 : 0.95}" pointer-events="none">${z(
      n,
    )
      .map(
        (u) =>
          `<path d="M0 -14 4 -5 14 0 4 5 0 14 -4 5 -14 0 -4 -5Z" fill="#fff9c7" stroke="#b37a25" stroke-width="2.2" stroke-linejoin="round" transform="translate(${(u - (n - 1) / 2) * 32} 0)"/>`,
      )
      .join("")}</g>`;
  }
  function We(e, t) {
    const { d: n } = i.forms[e],
      o = t + e,
      [c, r, l] = be[i.colors[e]],
      f = t === "b" ? 4 : 10;
    return `<defs><clipPath id="c${o}"><path d="${n}"/></clipPath><linearGradient id="g${o}" x1="0" x2=".26" y1="0" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${r}"/></linearGradient></defs>
 <g clip-path="url(#c${o})"><path d="${n}" fill="url(#g${o})" stroke="${l}" stroke-width="${f}" stroke-linejoin="round"/><path d="${n}" stroke="#ffffff" opacity=".56" stroke-width="${f * 0.8}" fill="none" transform="translate(0 ${f * 0.65})"/>${V("#203652")}${Ve(e)}</g>`;
  }
  function Se(e, t = "a") {
    const n = i.forms[e],
      o = be[i.colors[e]][2];
    return `<svg viewBox="${n.box}" aria-hidden="true" style="--shade:${o}" class="chip">${We(e, t)}</svg>`;
  }
  function at() {
    const e = a.count === 4 ? 0.24 : a.count === 6 ? 0.12 : 0,
      t = i.forms
        .map(
          ({ id: n, d: o }) =>
            `<path class="target" data-slot="${n}" fill="transparent" stroke-width="6" d="${o}" role="button" aria-label="第 ${Math.floor(n / i.cols) + 1} 行第 ${(n % i.cols) + 1} 列" tabindex="0"/>`,
        )
        .join("");
    Q.innerHTML = `<svg id="field" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
 <path d="M512 0V1024M0 512H1024" stroke="#ce825e" opacity=".36" stroke-width="3" stroke-dasharray="16 14"/>
 <g id="silhouette" style="opacity:${e}">${V("#25517e")}</g>
 <g id="zones">${t}${i.forms.map((n) => Ve(n.id, true)).join("")}</g><g id="placed" pointer-events="none"></g><g id="completeInk" pointer-events="none"></g></svg>`;
    b.innerHTML = He(z(a.count))
      .map(
        (n, o) =>
          `<button aria-label="拼图块 ${o + 1}" aria-pressed="false" class="piece" data-part="${n}">${Se(n)}</button>`,
      )
      .join("");
  }
  const W = (e) => b.querySelector('[data-part="' + e + '"]'),
    q = (e) => Q.querySelector('[data-slot="' + e + '"]');
  function T() {
    var e;
    d && ((e = W(d.n)) == null || e.classList.remove("dragging"));
    d = null;
    k == null || k.remove();
    k = null;
    Q.querySelectorAll(".over").forEach((t) => t.classList.remove("over"));
  }
  function oe() {
    X = -1;
    b.querySelectorAll(".active").forEach((e) => {
      e.classList.remove("active");
      e.setAttribute("aria-pressed", "false");
    });
  }
  function S() {
    var e;
    clearTimeout(Ye);
    Q.querySelectorAll(".show").forEach((t) => t.classList.remove("show"));
    (e = getById("silhouette")) == null || e.classList.remove("showInk");
  }
  function he() {
    cancelAnimationFrame(K);
    K = 0;
    i != null &&
      i.won &&
      getById("completeInk") &&
      ((getById("completeInk").innerHTML = V("#203652")), (getById("hint").innerHTML = C("pen") + "看笔顺"));
  }
  async function O(e = a.id, t = a.count, n = false) {
    L && ae();
    T();
    S();
    oe();
    he();
    clearTimeout(Xe);
    clearTimeout(je);
    Ee();
    getById("celebrate").innerHTML = "";
    const o = ++fe;
    a.id = e;
    a.count = t;
    R();
    i = null;
    I = false;
    E.dataset.size = t;
    E.classList.remove("done");
    E.classList.add("loading");
    me();
    Ue();
    h("正在准备拼图…");
    getById("hint").innerHTML = C("bulb") + "提示";
    getById("used").textContent = "0 / " + t;
    getById("reward").hidden = true;
    b.hidden = false;
    b.innerHTML = "";
    Q.innerHTML = "";
    n && j("sail");
    let c;
    try {
      c = await nt(e);
    } catch {
      o === fe && (E.classList.remove("loading"), h("字形未加载，请点“重拼”再试。", "warn"));
      return;
    }
    if (o !== fe) return;
    const [r, l, f] = c,
      p = t === 4 ? 2 : 3,
      u = t === 9 ? 3 : 2,
      [A, m, g] = f;
    i = {
      id: e,
      cols: p,
      rows: u,
      strokes: r,
      medians: l,
      transform: `translate(512 512) scale(${g} -${g}) translate(${-A} ${-m})`,
      used: new Set(),
      colors: He(z(t)),
      forms: z(t).map((D) => st(D, p, u)),
      miss: 0,
      hints: 0,
      won: false,
    };
    at();
    h();
    E.classList.remove("loading");
  }
  function ke(e) {
    return i && !I && !i.won && !L && e >= 0 && !i.used.has(e);
  }
  function se(e, t = false) {
    if (!ke(e)) return;
    const n = X;
    if ((oe(), j("tap"), n === e && !t)) {
      h();
      return;
    }
    n !== e && S();
    X = e;
    W(e).classList.add("active");
    W(e).setAttribute("aria-pressed", "true");
    h("已选中拼图块，点一下它应该放的位置吧！", "prompt");
  }
  function it() {
    if (!i || I || d || L) return;
    if (i.won) {
      qe();
      return;
    }
    S();
    X === -1 && se(+b.querySelector(".piece:not(:disabled)").dataset.part, true);
    i.hints++;
    a.again[v()] = 1;
    R();
    q(X).classList.add("show");
    getById("silhouette").classList.add("showInk");
    j("sail");
    h("对照完整字形，试试闪光的位置。", "prompt");
    Ye = setTimeout(() => {
      S();
      i.won || h();
    }, 3500);
  }
  function Ge(e, t) {
    if (!ke(e) || t < 0) return;
    if (i.used.has(t)) {
      h("这块已经拼好了，试试空着的位置。", "warn");
      return;
    }
    if ((S(), e !== t)) {
      i.miss++;
      a.again[v()] = 1;
      R();
      I = true;
      j("retry");
      const r = W(e),
        l = q(t);
      r.classList.add("shake");
      l.classList.add("wrong");
      h("再试试，看看凹凸边和笔画能不能接上。", "warn");
      Xe = setTimeout(() => {
        r.classList.remove("shake");
        l.classList.remove("wrong");
        I = false;
      }, 420);
      return;
    }
    oe();
    i.used.add(e);
    const n = W(e),
      o = q(e);
    n.disabled = true;
    n.classList.add("fitted");
    n.innerHTML = C("check");
    o.removeAttribute("tabindex");
    o.setAttribute("aria-disabled", "true");
    o.classList.add("filled");
    const c = document.createElementNS("http://www.w3.org/2000/svg", "g");
    c.setAttribute("class", "placed");
    c.innerHTML = We(e, "b");
    getById("placed").appendChild(c);
    getById("used").textContent = i.used.size + " / " + a.count;
    i.used.size === a.count
      ? ct()
      : (j("star"), h(C("check") + "拼对啦！还剩 " + (a.count - i.used.size) + " 片。", "success"));
  }
  function Ne(e) {
    if (!(!i || i.won || I || L)) {
      if (X === -1) {
        h("先选一块彩色拼图吧。", "prompt");
        return;
      }
      Ge(X, e);
    }
  }
  function Pe(e, t) {
    var f;
    const n = (f = document.elementFromPoint(e, t)) == null ? undefined : f.closest("[data-slot]");
    if (n) return +n.dataset.slot;
    const o = Q.getBoundingClientRect(),
      c = (e - o.left) / o.width,
      r = (t - o.top) / o.height;
    if (c < -0.025 || r < -0.025 || c > 1.025 || r > 1.025) return -1;
    const l = (p, u) => Math.max(0, Math.min(u - 1, Math.floor(p * u)));
    return l(r, i.rows) * i.cols + l(c, i.cols);
  }
  b.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".piece");
    if (!t || d || !e.isPrimary || e.button !== 0) return;
    const n = +t.dataset.part;
    ke(n) &&
      (e.preventDefault(),
      t.setPointerCapture(e.pointerId),
      (d = {
        n,
        p: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        started: false,
        over: -1,
      }));
  });
  b.addEventListener("pointermove", (e) => {
    var c;
    if (!d || d.p !== e.pointerId) return;
    const t = e.clientX,
      n = e.clientY;
    if (!d.started && Math.hypot(t - d.x, n - d.y) < 6) return;
    if ((e.preventDefault(), !d.started)) {
      d.started = true;
      se(d.n, true);
      k = document.createElement("div");
      k.className = "ghost";
      k.innerHTML = Se(d.n, "f");
      const r = Q.getBoundingClientRect(),
        l = i.forms[d.n].box.split(" ").map(Number),
        f = (r.width / Ae) * 0.9;
      k.style.width = l[2] * f + "px";
      k.style.height = l[3] * f + "px";
      document.body.appendChild(k);
      W(d.n).classList.add("dragging");
    }
    k.style.transform = `translate3d(${t}px,${n}px,0) translate(-50%,-53%)`;
    const o = Pe(t, n);
    o !== d.over &&
      ((c = q(d.over)) == null || c.classList.remove("over"),
      (d.over = o),
      o !== -1 && !i.used.has(o) && q(o).classList.add("over"));
  });
  b.addEventListener("pointerup", (e) => {
    if (!d || d.p !== e.pointerId) return;
    const { n: t, started: n } = d,
      o = Pe(e.clientX, e.clientY);
    T();
    n ? (o !== -1 ? Ge(t, o) : h("拖到田字格里，松开手指就可以了。", "prompt")) : se(t);
  });
  for (const e of ["pointercancel", "lostpointercapture"])
    b.addEventListener(e, (t) => {
      (d == null ? undefined : d.p) === t.pointerId && T();
    });
  b.addEventListener("click", (e) => {
    const t = e.target.closest(".piece");
    t && e.detail === 0 && se(+t.dataset.part);
  });
  Q.addEventListener("click", (e) => {
    if (!i || d || i.won) return;
    const t = e.target.closest("[data-slot]");
    t && Ne(+t.dataset.slot);
  });
  Q.addEventListener("keydown", (e) => {
    ["Enter", " "].includes(e.key) &&
      e.target.dataset.slot != null &&
      (e.preventDefault(), Ne(+e.target.dataset.slot));
  });
  function ct() {
    i.won = true;
    const e = i.miss + i.hints === 0 ? 3 : i.miss + i.hints <= 2 ? 2 : 1;
    a.done[v()] = Math.max(e, a.done[v()] || 0);
    e === 3 && delete a.again[v()];
    R();
    me();
    Ue(true);
    j(e === 3 ? "crown" : "shore");
    Je();
    E.classList.add("done");
    getById("completeInk").innerHTML = V("#203652");
    getById("hint").innerHTML = C("pen") + "看笔顺";
    b.hidden = true;
    getById("reward").hidden = false;
    getById("reward").innerHTML = `<div class="stars">${z(3)
      .map((t) => `<span class="${e > t ? "" : "off"}">${C("star")}</span>`)
      .join(
        "",
      )}</div><b>${te(P()) === 48 ? "本册全部拼完啦！" : e === 3 ? "太棒了，完美拼合！" : "拼好啦，真不错！"}</b>`;
    h("“" + Z[a.id].h + "”共 " + i.strokes.length + " 画，点“看笔顺”跟着写。", "success");
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
      ((getById("celebrate").innerHTML = z(28)
        .map(
          (t) =>
            `<b style="--a:${(t * 360) / 28}deg;--r:${110 + Math.random() * 90}px;--c:${be[t % 9][1]};--d:${Math.random() * 0.23}s"></b>`,
        )
        .join("")),
      (je = setTimeout(() => (getById("celebrate").innerHTML = ""), 1600)));
  }
  function qe() {
    if (!(i != null && i.won)) return;
    if (K) {
      he();
      h("“" + Z[a.id].h + "”共 " + i.strokes.length + " 画。", "success");
      return;
    }
    const e = getById("completeInk"),
      t = i.strokes.length;
    getById("hint").innerHTML = "停止演示";
    const n = V("#d9dfe0");
    let o = "<defs>",
      c = "";
    i.strokes.forEach((u, A) => {
      o += `<clipPath id="stroke${A}"><path d="${u}"/></clipPath>`;
      const m = i.medians[A].map((g) => g.join(" ")).join(" L");
      c += `<g id="mark${A}" clip-path="url(#stroke${A})"><path opacity="0" d="${u}"/><path fill="none" stroke="#1685ed" stroke-linecap="round" stroke-linejoin="round" stroke-width="196" d="M${m}"/></g>`;
    });
    e.innerHTML = o + "</defs>" + n + V("#203652", c);
    const r = z(t).map((u) => {
      const [A, m] = getById("mark" + u).children,
        g = m.getTotalLength();
      m.style.strokeDasharray = g + " " + (g + 240);
      m.style.strokeDashoffset = g + 110;
      return {
        solid: A,
        trace: m,
        len: g,
        ms: Math.min(1100, Math.max(310, g * 1.23)),
      };
    });
    let l = 0,
      f = performance.now();
    function p(u) {
      if (l >= t) {
        he();
        h("写完啦！“" + Z[a.id].h + "”一共 " + t + " 画。", "success");
        return;
      }
      const A = r[l],
        m = (u - f) / A.ms;
      m < 1
        ? (A.trace.style.strokeDashoffset = (A.len + 110) * (1 - m))
        : m > 1.14 &&
          (A.trace.setAttribute("stroke", "none"), A.solid.setAttribute("opacity", "1"), (f = u), l++);
      l < t &&
        getById("tip").dataset.idx !== String(l) &&
        (h("第 " + (l + 1) + " 画 / 共 " + t + " 画", "prompt"), (getById("tip").dataset.idx = String(l)));
      K = requestAnimationFrame(p);
    }
    getById("tip").dataset.idx = "";
    K = requestAnimationFrame(p);
  }
  let x = 0,
    H = 4,
    Y = false;
  function we(e, t, n) {
    T();
    K && qe();
    L || (G = document.activeElement);
    L = e;
    ne.hidden = false;
    getById("shell").setAttribute("inert", "");
    document.body.classList.add("popup");
    U.innerHTML = `<div class="cap"><h2 id="heading">${t}</h2><button class="close" aria-label="关闭" data-action="close">${C("close")}</button></div><div class="inside">${n}</div>`;
    U.focus({
      preventScroll: true,
    });
  }
  function ae() {
    L = "";
    ne.hidden = true;
    U.innerHTML = "";
    getById("shell").removeAttribute("inert");
    document.body.classList.remove("popup");
    G != null &&
      G.isConnected &&
      G.focus({
        preventScroll: true,
      });
  }
  function Re() {
    x = P();
    H = a.count;
    Y = false;
    ge();
  }
  function ge() {
    const e = Fe(x),
      t = e.filter((o) => a.again[v(o, H)]),
      n = Y ? t : e;
    we(
      "menu",
      "选择关卡",
      `
 <div class="grades">${Array.from("一二三四五六", (o, c) => `<button class="${x >> 1 === c ? "on" : ""}" data-grade="${c}">${o}年级</button>`).join("")}</div>
 <div class="switches"><div>${["上册", "下册"].map((o, c) => `<button data-term="${c}" class="${x % 2 === c ? "on" : ""}">${o}</button>`).join("")}</div>
 <div>${[4, 6, 9].map((o) => `<button class="${o === H ? "on" : ""}" data-size="${o}">${o} 片</button>`).join("")}</div></div>
 <div class="bookline"><strong>已拼 ${te(x, H)} / 48 字</strong><button class="${Y ? "active" : ""}" data-action="practice">${Y ? "全部关卡" : "再练 (" + t.length + ")"}</button></div>
 <div class="library">${n
   .map((o) => {
     const c = v(o, H),
       r = a.done[c] || 0;
     return `<button data-index="${o}" aria-label="第 ${(o % 48) + 1} 关 ${Z[o].h} ${r} 星" class="${r ? "cleared " : ""}${o === a.id ? "now " : ""}${t.includes(o) ? "needs" : ""}"><small>${(o % 48) + 1}</small><b>${Z[o].h}</b><span>${r ? "★".repeat(r) : ""}</span></button>`;
   })
   .join(
     "",
   )}</div>${n.length ? "" : '<div class="empty">' + C("cup") + "<b>暂时没有需要再练的字</b><p>拼错或使用提示的字会收在这里。</p></div>"}
 <p class="sub">点任意汉字开始拼图。每种难度单独记录进度。</p>`,
    );
  }
  function rt() {
    we(
      "sound",
      "声音设置",
      `<div class="toggles">${[
        ["voice", "拼好后自动朗读", "听一听组词和生字"],
        ["fx", "游戏音效", "点选、拼合和过关"],
      ]
        .map(
          ([e, t, n]) =>
            `<button role="switch" aria-checked="${a[e]}" data-audio="${e}"><span><b>${t}</b><small>${n}</small></span><em></em></button>`,
        )
        .join("")}</div>
 <p class="sub">关掉自动朗读后，仍能点拼音旁的喇叭听读音。</p>
 <button data-action="close" class="btn blue wide">完成</button>`,
    );
  }
  function lt() {
    we(
      "help",
      "怎么玩",
      `
 <p><b>拼一拼</b>　先看拼音和组词。把彩色拼图块拖进田字格，也可以先点一块，再点它的位置。再点一次可以取消选择。</p>
 <p><b>看一看</b>　留意笔画和凹凸边。没有笔画的碎片按小星星的数量配对。4 片有浅色字形，6 片的字形更淡，9 片要靠自己观察。提示会点亮合适的位置。</p>
 <p><b>读一读</b>　点喇叭听读音。拼好后点“看笔顺”，跟着一笔一画地写。</p>
 <p><b>收集星星</b>　全对且不用提示得 3 星。拼错和提示共 1 至 2 次得 2 星，更多得 1 星。需要巩固的字会收在选关页的“再练”里，重新拼出 3 星即可移出。</p>
 <p class="sub">每册精选 48 字。关卡和星星保存在当前浏览器，清理浏览数据可能丢失记录。</p>
 <details><summary>字形与笔顺资料</summary><p>字形数据来自 Hanzi Writer Data 2.0.1 和 Make Me a Hanzi。字形版权 © 1999 Arphic Technology Co., Ltd. 数据按 ARPHIC PUBLIC LICENSE 提供，可依许可再分发，不提供担保。<a href="./glyphs/ARPHICPL.TXT" target="_blank" rel="noopener">查看许可原文</a>。书写细节请以老师示范和教材为准。</p></details>
 <button data-action="close" class="btn blue wide">我知道了</button>`,
    );
  }
  getById("book").onclick = getById("level").onclick = getById("record").onclick = Re;
  getById("hint").onclick = it;
  getById("restart").onclick = () => O(a.id, a.count, true);
  getById("next").onclick = () => {
    a.id % 48 === 47 ? Re() : O(a.id + 1, a.count, true);
  };
  getById("listen").onclick = () => Je(true);
  getById("help").onclick = lt;
  getById("sound").onclick = rt;
  getById("options").onclick = (e) => {
    var n;
    const t = +((n = e.target.closest("button")) == null ? undefined : n.dataset.count);
    t && t !== a.count && O(a.id, t, true);
  };
  U.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const n = t.dataset;
    if (n.action === "close") {
      ae();
      return;
    }
    if (n.action === "practice") {
      Y = !Y;
      ge();
      return;
    }
    if (n.audio) {
      a[n.audio] = !a[n.audio];
      R();
      me();
      t.setAttribute("aria-checked", a[n.audio]);
      n.audio === "fx"
        ? a.fx
          ? j("star")
          : getById("effects").pause()
        : a.voice || getById("reader").pause();
      return;
    }
    if (n.index != null) {
      O(+n.index, H, true);
      return;
    }
    Y = false;
    n.grade != null && (x = +n.grade * 2 + (x % 2));
    n.term != null && (x = (x & -2) + Number(n.term));
    n.size != null && (H = +n.size);
    ge();
  });
  ne.addEventListener("click", (e) => {
    e.target === ne && ae();
  });
  document.addEventListener("keydown", (e) => {
    if (
      (e.key === "Escape" && (L ? ae() : (i != null && i.won) || (T(), oe(), S(), h())), e.key === "Tab" && L)
    ) {
      const t = Array.from(U.querySelectorAll("button,summary,a")).filter((c) => c.getClientRects().length),
        n = t[0],
        o = t[t.length - 1];
      e.shiftKey && (document.activeElement === n || document.activeElement === U)
        ? (e.preventDefault(), o.focus())
        : !e.shiftKey && document.activeElement === o && (e.preventDefault(), n.focus());
    }
  });
  window.addEventListener("blur", T);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (T(), Ee());
  });
  O();
  pe || Ke("此浏览器无法保存进度");
})();
