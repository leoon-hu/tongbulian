"use strict";

(() => {
  const getById = (t) => document.getElementById(t),
    vt = {
      list: '<rect x="4" y="4" width="20" height="21" rx="4" fill="#ffe48f"/><path d="M10 2v4m8-4v4M9 11h10M9 16h10M9 21h6" stroke-width="2.4"/>',
      mic: '<g transform="rotate(35 14 14)"><path fill="#479edb" d="m10 12 1 12q3 3 6 0l1-12z"/><circle fill="#bce6fa" cx="14" cy="8" r="7"/><path d="M8 10h12m-7 8h2M13 5l-2 2"/></g>',
      clap: '<g stroke="#783519" fill="#ffbc4b" stroke-width="1.8"><path d="M8 15 3 8Q2 5 5 6l6 5-3-6q0-4 3-2l9 11-2-7q1-3 3-1l5 10q2 7-5 9l-9-2Z"/><path fill="#ffdc67" d="m15 15-8-6q-3-2-3 1l5 6-5-2q-3 0-1 3l6 5-5-1q-2 2 2 4 9 5 14-3 4-5-4-12-2-2-3 0Z"/><path d="M18 2V0m5 4 2-2"/></g>',
      spark:
        '<path fill="#ffce32" d="m14 1 3.8 8L27 11l-6.6 6.5 1.6 9-8-4.4-8 4.4 1.6-9L1 11l9.2-2Z" stroke="#8e4818"/><path stroke="#fffbd0" d="m11 12 3-1 1-2"/>',
      wave: '<path stroke-width="3.2" d="M2 12v4m6-9v14M14 3v22m6-17v12m6-9v6"/>',
      help: '<path d="M9 10a5 5 0 1 1 8 4c-2 1-3 2-3 4m0 4v.1" stroke-width="3"/>',
      sound: '<path d="M3 10h5l7-6v20l-7-6H3Z" fill="#cbe2d0"/><path d="M19 10q4 4 0 8m3-12q8 8 0 16"/>',
      mute: '<path d="M3 10h5l7-6v20l-7-6H3Z"/><path d="m20 11 6 6m0-6-6 6" stroke="#ac432b"/>',
      book: '<path fill="#8fddc2" d="M3 5q6-2 11 2 5-4 11-2v18q-6-3-11 0-5-3-11 0zM14 7v16M6 10l5 1m6 0 5-1m-16 5 5 1m6 0 5-1"/>',
      arrow: '<path d="M4 14h20m-8-8 8 8-8 8" stroke-width="2.6"/>',
      close: '<path d="M7 7l14 14M21 7 7 21" stroke-width="2.6"/>',
      retry: '<path d="M5 11a10 10 0 1 1 0 8M4 4v8h8"/>',
      tick: '<path d="m4 14 7 7L24 7" stroke-width="3.5"/>',
      play: '<path d="M8 4L24 14 8 24Z" fill="currentColor"/>',
      pause: '<path d="M9 6v16M19 6v16" stroke-width="5"/>',
    },
    K = (t) =>
      `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${vt[t]}</svg>`,
    i = (t) => `<i data-icon="${t}">${K(t)}</i>`;
  document.querySelectorAll("[data-icon]").forEach((t) => (t.innerHTML = K(t.dataset.icon)));
  const yt = [
    [
      "瀑布有多高",
      "我写瀑布有三千尺，语文老师直夸我。数学老师却问：“测量过程呢？”",
      0,
      "唐·李白",
      "望庐山瀑布",
      ["日照香炉生紫烟，", "遥看瀑布挂前川。", "飞流直下三千尺，", "疑是银河落九天。"],
      "李白吐槽的是哪句诗？",
      ["飞流直下三千尺", "桃花潭水深千尺", "危楼高百尺"],
      ["", "那是汪伦送别的水潭，今天要量瀑布！", "这是山寺的高楼，咱们量的是水！"],
      "飞流直下三千尺",
      "“三千尺”是夸张的写法，让人仿佛看见瀑布从极高处冲下来。",
      "瀑布要是参加跳水比赛，",
      "art/cf19c67e2318.webp",
      "audio/jokes/6151e9802d92.mp3",
      "audio/poems/55e96e69d9de.mp3",
      [5.18, 8.23, 11.47, 14.02],
      6.552,
      16.707,
    ],
    [
      "谁订的闹钟",
      "谁给我订的清晨叫醒服务？窗东一只鸟，窗西一只鸟，连个关掉的按钮都没有！",
      6,
      "唐·孟浩然",
      "春晓",
      ["春眠不觉晓，", "处处闻啼鸟。", "夜来风雨声，", "花落知多少。"],
      "哪句诗写了这些小闹钟？",
      ["处处闻啼鸟", "两个黄鹂鸣翠柳", "月出惊山鸟"],
      ["", "那是杜甫窗外的两位歌手。这里四面八方都在唱！", "那是夜里被月亮惊醒的鸟，咱们这儿天亮啦！"],
      "处处闻啼鸟",
      "“处处”是到处，“闻”是听见。人刚睡醒，四周就全是鸟鸣。",
      "要是鸟儿也有作息表，",
      "art/cd42145c7daa.webp",
      "audio/jokes/5cfd99fa72b4.mp3",
      "audio/poems/67762dd3ca61.mp3",
      [4.2, 7.44, 10.9, 13.18],
      8.184,
      15.916,
    ],
    [
      "白鹅来试音",
      "我刚喊了三声鹅，它就把脖子一伸，接过话筒。请问，今天到底谁是主唱？",
      7,
      "唐·骆宾王",
      "咏鹅",
      ["鹅，鹅，鹅，", "曲项向天歌。", "白毛浮绿水，", "红掌拨清波。"],
      "白鹅唱起歌来，脖子怎么摆？",
      ["弯起脖子朝天唱", "低下头对鱼唱", "把头藏进翅膀里"],
      ["", "鱼是观众，歌声却是朝上去的！", "这更像要睡觉。找找“向天”两个字！"],
      "曲项向天歌",
      "“项”就是脖子。鹅弯着脖子朝天高歌，“曲”在这里读 qū。",
      "白鹅开演唱会的第一排，",
      "art/d0e52635b83d.webp",
      "audio/jokes/a8248a5b7c46.mp3",
      "audio/poems/0e7fc690666b.mp3",
      [4.4, 7.14, 10.36, 13.89],
      6.984,
      15.378,
    ],
    [
      "荷叶被占座",
      "小荷叶刚从水里探个头，座位就被抢了。蜻蜓，你是提前来排队的吗？",
      3,
      "宋·杨万里",
      "小池",
      ["泉眼无声惜细流，", "树阴照水爱晴柔。", "小荷才露尖尖角，", "早有蜻蜓立上头。"],
      "蜻蜓抢到的座位在哪儿？",
      ["刚露出水面的荷尖", "柳树最高的枝头", "开得正艳的荷花"],
      ["", "那是树上的座位，蜻蜓挑了水边的嫩叶！", "荷花还没开呢，看看那个“尖尖角”！"],
      "小荷才露尖尖角",
      "“才露”和“早有”一前一后。荷叶刚冒尖，蜻蜓已经停好了。",
      "小荷叶一抬头，",
      "art/e3b9bd408b65.webp",
      "audio/jokes/a01d20778dcc.mp3",
      "audio/poems/7b69a788ed8f.mp3",
      [3.91, 7.2, 11.37, 14.13],
      7.008,
      16.125,
    ],
    [
      "春天的温度计",
      "有人问我江水暖不暖。我哪儿知道呀？问问那群光着脚下水的鸭子吧！",
      2,
      "宋·苏轼",
      "惠崇春江晚景",
      ["竹外桃花三两枝，", "春江水暖鸭先知。", "蒌蒿满地芦芽短，", "正是河豚欲上时。"],
      "哪句诗说鸭子最早知道水暖？",
      ["春江水暖鸭先知", "竹外桃花三两枝", "正是河豚欲上时"],
      ["", "桃花也报春，可没下水试温度呀！", "河豚正要来，鸭子却已经在水里啦！"],
      "春江水暖鸭先知",
      "鸭子常在江中游，最先感到水温变化。苏轼从画里的鸭子想到了春水的温度。",
      "鸭子给春天写了一张报告，",
      "art/8918491a059a.webp",
      "audio/jokes/1dfe85210f7a.mp3",
      "audio/poems/23a1c6659be1.mp3",
      [5.18, 8.74, 11.98, 14.71],
      6,
      17.612,
    ],
    [
      "水面留脚印",
      "小娃偷偷采了白莲，还以为没人发现。回头一看，浮萍把路线都画出来了！",
      4,
      "唐·白居易",
      "池上",
      ["小娃撑小艇，", "偷采白莲回。", "不解藏踪迹，", "浮萍一道开。"],
      "谁留下了那条藏不住的水路？",
      ["被小船拨开的浮萍", "小娃一路撒下的花瓣", "跟着船游的小鱼"],
      ["", "小娃忙着采莲呢。看看水面上哪种植物分开了！", "小鱼这回没上场，线索是漂在水面上的绿叶！"],
      "浮萍一道开",
      "小船把浮萍分向两旁，留下一道水路。这就是小娃没能藏住的“踪迹”。",
      "小船以为自己悄悄溜走了，",
      "art/27b93c01bc4a.webp",
      "audio/jokes/e0ccb5820333.mp3",
      "audio/poems/7d3e03c6fb75.mp3",
      [3.91, 6.46, 9.22, 11.5],
      7.392,
      13.506,
    ],
    [
      "庐山会变脸",
      "我给庐山画张像，走一步就得改一笔。庐山啊，你能不能摆好姿势别动？",
      2,
      "宋·苏轼",
      "题西林壁",
      ["横看成岭侧成峰，", "远近高低各不同。", "不识庐山真面目，", "只缘身在此山中。"],
      "庐山怎么一会儿像岭，一会儿像峰？",
      ["看山的位置变了", "山峰在玩变身", "苏轼换了画笔"],
      ["", "山没动，拿画笔的人可在走呀！", "画笔不背这个锅。瞧瞧“横看”和“侧成”！"],
      "横看成岭侧成峰",
      "从正面看山岭连绵，从侧面看山峰高耸。换个角度，看到的景象也会不同。",
      "我给庐山拍了两张照片，",
      "art/8918491a059a.webp",
      "audio/jokes/8a12a765a789.mp3",
      "audio/poems/bcebdf3be36e.mp3",
      [4.39, 7.6, 11.27, 13.82],
      5.76,
      16.054,
    ],
    [
      "楼上的邻居",
      "住在这么高的楼上，连打个喷嚏我都得忍着，万一吵醒了天上的邻居呢？",
      0,
      "唐·李白",
      "夜宿山寺",
      ["危楼高百尺，", "手可摘星辰。", "不敢高声语，", "恐惊天上人。"],
      "哪句最能说明李白怕吵到谁？",
      ["恐惊天上人", "手可摘星辰", "不敢高声语"],
      ["", "星星够近了，可诗人怕吵醒的是谁？", "这句说他压低了声音，下一句才说怕惊动谁。"],
      "恐惊天上人",
      "李白想象楼高得离天很近，连说话都怕惊动天上的人。越写声音小，越显得楼高。",
      "住这么高，送早饭的人",
      "art/cf19c67e2318.webp",
      "audio/jokes/9c18e41f9b05.mp3",
      "audio/poems/7131cea1329f.mp3",
      [4.16, 7.18, 9.65, 11.43],
      5.76,
      14.186,
    ],
    [
      "捉迷藏冠军",
      "山里的捉迷藏冠军是谁？我把耳朵都竖起来了，听得见他说话，愣是找不着人！",
      5,
      "唐·王维",
      "鹿柴",
      ["空山不见人，", "但闻人语响。", "返景入深林，", "复照青苔上。"],
      "听得见却看不见，诗里听见了什么？",
      ["有人说话的声音", "寺庙传来的钟声", "山泉流动的声音"],
      ["", "钟声从哪座寺庙跑来的？这回是有人开口了。", "山泉在另一首诗里值班。找一找“人语”！"],
      "但闻人语响",
      "“但”是只的意思。空山里只听见人说话，反而让人觉得四周格外安静。",
      "我对着山里喊了一声，",
      "art/c7e03cd3d1ef.webp",
      "audio/jokes/459d080701b4.mp3",
      "audio/poems/5d42e01dce69.mp3",
      [3.94, 6.72, 10.15, 11.93],
      7.368,
      14.404,
    ],
    [
      "枫叶开大赛",
      "枫叶非要跟二月的花比谁更红。好家伙，我得把车停下来，当一回裁判！",
      8,
      "唐·杜牧",
      "山行",
      ["远上寒山石径斜，", "白云生处有人家。", "停车坐爱枫林晚，", "霜叶红于二月花。"],
      "“停车坐爱枫林晚”的“坐”怎么解释？",
      ["因为", "坐下来", "乘坐马车"],
      [
        "",
        "要是坐下，那是谁在赶车？这里说的是停车的原因。",
        "马车已经停了！试着把“坐”换成一个表示原因的词。",
      ],
      "停车坐爱枫林晚",
      "诗人因为喜爱傍晚的枫林而停车。“霜叶红于二月花”写出秋叶红得胜过春花。",
      "枫叶和春花比谁更红，",
      "art/433462087206.webp",
      "audio/jokes/9dcc953ae5ed.mp3",
      "audio/poems/0f979a07a88d.mp3",
      [3.91, 7.65, 10.56, 14.31],
      6.576,
      17.07,
    ],
    [
      "窗户太能装",
      "我家窗户真能装，西岭那么大一座雪山，它居然一口就吞下去了！",
      1,
      "唐·杜甫",
      "绝句",
      ["两个黄鹂鸣翠柳，", "一行白鹭上青天。", "窗含西岭千秋雪，", "门泊东吴万里船。"],
      "“装下”雪山的窗户在哪句诗里？",
      ["窗含西岭千秋雪", "门泊东吴万里船", "一行白鹭上青天"],
      ["", "这是门外停着的船，咱们要找窗里的山！", "白鹭飞得高，可今天的主角是雪山呀！"],
      "窗含西岭千秋雪",
      "“含”让窗户像个画框，远处西岭上的积雪恰好落在框里。",
      "要是窗户真的一口吞下雪山，",
      "art/dce29602cbfd.webp",
      "audio/jokes/a133ab7ae187.mp3",
      "audio/poems/1fc4260207df.mp3",
      [3.91, 6.67, 9.61, 12.63],
      5.568,
      16.558,
    ],
    [
      "小船跑得快",
      "我想数数两岸有几只猿，刚数到一，小船已经把那座山甩到身后了！",
      0,
      "唐·李白",
      "早发白帝城",
      ["朝辞白帝彩云间，", "千里江陵一日还。", "两岸猿声啼不住，", "轻舟已过万重山。"],
      "哪句诗写船已经跑得老远了？",
      ["轻舟已过万重山", "两岸猿声啼不住", "朝辞白帝彩云间"],
      ["", "听见猿在叫了！再往下读，看看船到了哪儿。", "这是刚出发。要找一个表示已经过去的字！"],
      "轻舟已过万重山",
      "猿声还在耳边，船已经越过重重山岭。一个“已”写出了行船之快。",
      "这艘小船要是送快递，",
      "art/cf19c67e2318.webp",
      "audio/jokes/00fe8c820f10.mp3",
      "audio/poems/ea53b62f376a.mp3",
      [4.68, 7.69, 11.89, 15.09],
      6.384,
      17.799,
    ],
    [
      "黄蝶的隐身衣",
      "小朋友追着一只黄蝴蝶跑。蝴蝶一头扎进油菜花里，嘿，满地都是替身！",
      3,
      "宋·杨万里",
      "宿新市徐公店",
      ["篱落疏疏一径深，", "树头新绿未成阴。", "儿童急走追黄蝶，", "飞入菜花无处寻。"],
      "为什么黄蝴蝶一下子找不到了？",
      ["跟菜花颜色太像了", "变成了一片绿叶", "一头钻进了水里"],
      ["", "这不是变魔术，它藏进了一大片花里。", "蝴蝶可没去潜水！找一找“飞入”后面的两个字。"],
      "飞入菜花无处寻",
      "黄蝶飞进金黄的菜花里，颜色相近，很难辨认。“急走”是快跑的意思。",
      "要给黄蝴蝶做一张寻蝶启事，",
      "art/e3b9bd408b65.webp",
      "audio/jokes/c9ecb7cab9fc.mp3",
      "audio/poems/f0a1e90e75be.mp3",
      [5.66, 8.93, 12.36, 14.91],
      6.552,
      17.884,
    ],
    [
      "谁切开了江",
      "太阳下班前，把半条江涂成了红色。剩下半条呢？明天再来刷吗？",
      4,
      "唐·白居易",
      "暮江吟",
      ["一道残阳铺水中，", "半江瑟瑟半江红。", "可怜九月初三夜，", "露似真珠月似弓。"],
      "另外半条江在诗里是什么颜色？",
      ["碧绿色", "一片漆黑", "也是红色"],
      ["", "太阳还没完全下山，江水还有颜色呢。", "要是整条江都红了，怎么会有两个“半江”呢？"],
      "半江瑟瑟半江红",
      "“瑟瑟”在这里形容碧绿色。夕阳斜照，江面一半碧绿，一半通红。",
      "太阳刷到一半就下班，",
      "art/27b93c01bc4a.webp",
      "audio/jokes/536e69d5b6af.mp3",
      "audio/poems/18f68495319a.mp3",
      [4.4, 7.15, 10.38, 14.12],
      6.768,
      17.053,
    ],
    [
      "春雨踮脚尖",
      "春雨半夜来给花草浇水，连脚步声都没有。它是不是穿了双棉拖鞋？",
      1,
      "唐·杜甫",
      "春夜喜雨",
      [
        "好雨知时节，",
        "当春乃发生。",
        "随风潜入夜，",
        "润物细无声。",
        "野径云俱黑，",
        "江船火独明。",
        "晓看红湿处，",
        "花重锦官城。",
      ],
      "哪句最像春雨偷偷踮着脚走？",
      ["润物细无声", "处处闻啼鸟", "江船火独明"],
      ["", "鸟儿的歌声可不小。要找几乎听不见的一句！", "船上的灯亮了，这回要用耳朵找答案。"],
      "润物细无声",
      "“潜”写春雨悄悄到来，“细无声”写它无声地滋润万物，字里行间都是喜爱。",
      "春雨来浇花，最怕听见",
      "art/dce29602cbfd.webp",
      "audio/jokes/85f18d2d2db4.mp3",
      "audio/poems/e6d59e3bc7a7.mp3",
      [4.42, 7.18, 9.91, 13.18, 15.44, 18.46, 21.89, 25.14],
      6.6,
      27.104,
    ],
    [
      "天空打翻了墨",
      "谁打翻了天上的墨汁？我还没来得及收画纸，一船白珍珠就蹦进来了！",
      2,
      "宋·苏轼",
      "六月二十七日望湖楼醉书",
      ["黑云翻墨未遮山，", "白雨跳珠乱入船。", "卷地风来忽吹散，", "望湖楼下水如天。"],
      "蹦进船里的“白珍珠”其实是什么？",
      ["跳动的雨点", "从船上滚落的珠子", "落下来的雪花"],
      ["", "要是真珠子可就热闹了。它们是从云里落下来的！", "这是六月的西湖，乌云后面跟着一场急雨！"],
      "白雨跳珠乱入船",
      "乌云像打翻的墨汁，雨点像跳动的珠子。苏轼用两个比喻写出了骤雨来得急。",
      "船上掉满了会跳的“珍珠”，",
      "art/8918491a059a.webp",
      "audio/jokes/0e26007208b9.mp3",
      "audio/poems/9e661ac92b6e.mp3",
      [5.38, 8.16, 10.87, 13.51],
      6.984,
      15.855,
    ],
    [
      "月亮开了灯",
      "山里静得连花落都知道。月亮一开灯，鸟儿倒先吓了一跳！",
      5,
      "唐·王维",
      "鸟鸣涧",
      ["人闲桂花落，", "夜静春山空。", "月出惊山鸟，", "时鸣春涧中。"],
      "山鸟突然醒了，谁按亮了夜灯？",
      ["升起的月亮", "刚出来的太阳", "飞来的萤火虫"],
      ["", "太阳还没上班，这是春天的夜晚。", "这盏灯大得多，抬头看看天上！"],
      "月出惊山鸟",
      "安静的春夜里，月亮升起来惊动山鸟。偶尔传来的鸟叫，更显山涧清幽。",
      "月亮偷偷把灯打开，",
      "art/c7e03cd3d1ef.webp",
      "audio/jokes/61184ba41107.mp3",
      "audio/poems/488986c1a0cc.mp3",
      [4.19, 6.95, 9.9, 12.95],
      5.352,
      15.419,
    ],
    [
      "小草又回来了",
      "小草可真有办法，地上都烧光了。春风一吹，它们又齐刷刷地来点名了！",
      4,
      "唐·白居易",
      "赋得古原草送别（节选）",
      ["离离原上草，", "一岁一枯荣。", "野火烧不尽，", "春风吹又生。"],
      "哪句诗最适合给小草的回归配音？",
      ["春风吹又生", "一岁一枯荣", "野火烧不尽"],
      ["", "这句说每年的变化。哪句直接说小草又长出来了？", "还有半句呢！要等那阵春风出场。"],
      "春风吹又生",
      "野火没有烧尽草根，春风一吹，新草又生长起来。“又”写出小草顽强的生命力。",
      "春风刚喊了一声集合，",
      "art/27b93c01bc4a.webp",
      "audio/jokes/a0e59d294902.mp3",
      "audio/poems/585c2954f159.mp3",
      [6.67, 10.41, 12.66, 15.43],
      6.816,
      17.417,
    ],
    [
      "友谊怎么量",
      "我想量量汪伦的友情，找来桃花潭当尺子。哎呀，整座潭都不够长！",
      0,
      "唐·李白",
      "赠汪伦",
      ["李白乘舟将欲行，", "忽闻岸上踏歌声。", "桃花潭水深千尺，", "不及汪伦送我情。"],
      "李白想说汪伦的友情有多深？",
      ["比桃花潭的水还深", "和潭水一模一样深", "没有桃花潭的水深"],
      ["", "要是一样深，诗里就不会说“不及”了！", "把“不及”换成“比不上”，再看看是谁比不上谁。"],
      "不及汪伦送我情",
      "“不及”是比不上的意思。李白用看得见的潭水，衬托看不见的友情。",
      "要给汪伦的友情找把尺子，",
      "art/cf19c67e2318.webp",
      "audio/jokes/8b36069a2d48.mp3",
      "audio/poems/d99bdeed608c.mp3",
      [4.44, 7.93, 11.2, 13.96],
      6.384,
      16.106,
    ],
    [
      "冰做的乐器",
      "孩子们拿冰做了件乐器。刚敲出一串好听的声音，下一秒，乐器自己散场了！",
      3,
      "宋·杨万里",
      "稚子弄冰",
      ["稚子金盆脱晓冰，", "彩丝穿取当银钲。", "敲成玉磬穿林响，", "忽作玻璃碎地声。"],
      "冰做的乐器最后怎么了？",
      ["掉在地上摔碎了", "变成了一块银子", "被小鸟叼走了"],
      ["", "它只是被当成银钲来敲，材质还是冰呀！", "小鸟还在听呢。找一找诗里的“碎”字！"],
      "忽作玻璃碎地声",
      "冰块敲起来声音清亮，转眼又落地碎了。“忽”写出从惊喜到意外的突然变化。",
      "冰块乐队只演了一首曲子，",
      "art/e3b9bd408b65.webp",
      "audio/jokes/16709ea40f20.mp3",
      "audio/poems/3bbb5bbb8473.mp3",
      [4.22, 7.27, 10.54, 13.79],
      6.816,
      16.258,
    ],
    [
      "春日分工表",
      "同样是春暖花开，燕子忙着飞来飞去，鸳鸯倒好，抢到一张晒热的沙床！",
      1,
      "唐·杜甫",
      "绝句",
      ["迟日江山丽，", "春风花草香。", "泥融飞燕子，", "沙暖睡鸳鸯。"],
      "谁在暖暖的沙地上睡大觉？",
      ["鸳鸯", "燕子", "黄鹂"],
      ["", "燕子忙着飞呢，再看下一句！", "两只黄鹂在另一首《绝句》里唱歌呢！"],
      "沙暖睡鸳鸯",
      "燕子在飞，鸳鸯在睡。诗人把一动一静写在一起，春天的生机和舒适都出来了。",
      "燕子忙了一上午，回头一看，",
      "art/dce29602cbfd.webp",
      "audio/jokes/f456efbe50c3.mp3",
      "audio/poems/c45b2299a711.mp3",
      [3.91, 7.07, 10.5, 13.75],
      6.576,
      16.22,
    ],
    [
      "最短的导航",
      "我问牧童怎么走，他一句话也没说，抬手往远处一指。小师傅，你倒是说说有多远呀！",
      8,
      "唐·杜牧",
      "清明",
      ["清明时节雨纷纷，", "路上行人欲断魂。", "借问酒家何处有？", "牧童遥指杏花村。"],
      "牧童伸手指向哪里？",
      ["杏花村", "白帝城", "桃花潭"],
      ["", "那是李白乘船出发的地方。这里要找一个村子。", "潭边有汪伦，这里的村名里也有花，却不是桃花！"],
      "牧童遥指杏花村",
      "“遥”是远远地。牧童指向远处的杏花村，只用一个动作就回答了问路的人。",
      "要是牧童手里有张地图，",
      "art/433462087206.webp",
      "audio/jokes/f2d9aca85145.mp3",
      "audio/poems/836161bd2756.mp3",
      [3.94, 6.99, 10.44, 13.68],
      8.424,
      16.922,
    ],
    [
      "春天躲猫猫",
      "山下的春天不见了！我找了半天，原来它偷偷跑上山，给桃花开了个加时赛！",
      4,
      "唐·白居易",
      "大林寺桃花",
      ["人间四月芳菲尽，", "山寺桃花始盛开。", "长恨春归无觅处，", "不知转入此中来。"],
      "山下的花快谢了，山寺里哪种花才开？",
      ["桃花", "荷花", "梅花"],
      ["", "荷花喜欢夏天的池塘。山寺里开的是春花。", "梅花爱在寒冷时开放。这回找找诗题里的花名。"],
      "山寺桃花始盛开",
      "“始”是才。山下花期将尽，山寺的桃花却刚刚盛开，诗人像是又遇到了春天。",
      "春天在山寺多住了几天，",
      "art/27b93c01bc4a.webp",
      "audio/jokes/f2415b843ba4.mp3",
      "audio/poems/92cfbed1eda6.mp3",
      [4.41, 7.17, 10.89, 14.13],
      6.984,
      16.124,
    ],
    [
      "谁先眨眼睛",
      "鸟飞走了，云也溜了。只剩我跟敬亭山大眼瞪小眼。比谁先眨眼，我可赢不了！",
      0,
      "唐·李白",
      "独坐敬亭山",
      ["众鸟高飞尽，", "孤云独去闲。", "相看两不厌，", "只有敬亭山。"],
      "陪李白一直看下去的老朋友是谁？",
      ["敬亭山", "远去的孤云", "飞走的小鸟"],
      ["", "云已经悠闲地飘远了。谁还留在原地呢？", "鸟儿已经飞得看不见了，谁还在跟诗人对望？"],
      "只有敬亭山",
      "“相看两不厌”把山写成了朋友。诗人望着山，仿佛山也在望着他，怎么看都看不够。",
      "跟敬亭山比赛谁先眨眼，",
      "art/cf19c67e2318.webp",
      "audio/jokes/0b586da8d5fb.mp3",
      "audio/poems/915f31a2bbe8.mp3",
      [5.18, 7.24, 10.48, 12.74],
      8.064,
      14.978,
    ],
  ];
  function B(t) {
    return "./" + t;
  }
  const c = yt.map(([t, e, a, r, o, h, Y, rt, dt, it, lt, ct, ut, pt, ft, ht, mt, bt]) => ({
      title: t,
      joke: e,
      face: a,
      author: r,
      poem: o,
      lines: h,
      question: Y,
      options: rt,
      replies: dt,
      quote: it,
      note: lt,
      hook: ct,
      art: ut,
      voice: pt,
      mp3: ft,
      times: ht,
      jokeLength: mt,
      length: bt,
    })),
    R = "tbl-poet-mic-v1",
    s = {
      cur: 0,
      stars: [],
      retry: [],
      acts: {},
      applause: [],
      sound: true,
      speed: 1,
    };
  let U = true;
  try {
    Object.assign(s, JSON.parse(localStorage.getItem(R) || "{}"));
  } catch {
    U = false;
  }
  const q = (t) => Number.isInteger(t) && t >= 0 && t < c.length;
  for (const t of ["stars", "retry", "applause"])
    s[t] = Array.isArray(s[t]) ? [...new Set(s[t].filter(q))] : [];
  [0.8, 1, 1.2].includes(s.speed) || (s.speed = 1);
  (!s.acts || typeof s.acts != "object" || Array.isArray(s.acts)) && (s.acts = {});
  for (let t of Object.keys(s.acts)) (!q(+t) || typeof s.acts[t] != "string") && delete s.acts[t];
  function b() {
    try {
      localStorage.setItem(R, JSON.stringify(s));
    } catch {
      U = false;
    }
  }
  const z = (t, e) => {
      s[t].includes(e) || s[t].push(e);
    },
    gt = (t, e) => {
      s[t] = s[t].filter((a) => a !== e);
    },
    W = c.map((t, e) => e),
    L = () => c[l],
    $ = (t) => String(t + 1).padStart(2, "0"),
    d = getById("audio"),
    v = getById("fx"),
    u = getById("modal"),
    O = getById("shade");
  let C = false,
    l = q(s.cur) ? s.cur : 0,
    f = "",
    T,
    H = false,
    g = [],
    N = false,
    V,
    m = -1,
    p = "",
    x = -1,
    X = 0,
    A = null,
    xt = 0;
  function k(t) {
    clearTimeout(V);
    getById("toast").textContent = t;
    getById("toast").classList.add("on");
    V = setTimeout(() => getById("toast").classList.remove("on"), 1850);
  }
  function P(t) {
    s.sound &&
      (v.pause(), (v.src = B("audio/fx/" + t + ".mp3")), (v.volume = 0.66), v.play().catch(() => {}));
  }
  function _() {
    getById("sound").innerHTML = i(s.sound ? "sound" : "mute");
    getById("sound").setAttribute("aria-label", s.sound ? "关闭游戏音效" : "开启游戏音效");
  }
  function Z(t, e = 20) {
    if (!(t != null && t.animate) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const a = t.getBoundingClientRect();
    for (let r = 0; r < e; r++) {
      const o = document.createElement("span");
      o.className = "bit";
      o.setAttribute("aria-hidden", "true");
      const h = (Math.random() - 0.5) * Math.min(innerWidth * 0.98, 610),
        Y = 60 + Math.random() * 140;
      Object.assign(o.style, {
        left: a.x + a.width / 2 + "px",
        top: a.y + a.height / 2 + "px",
        backgroundColor: ["#ff5344", "#ffb118", "#22b49d", "#6584ee"][r % 4],
      });
      document.body.append(o);
      o.animate(
        [
          {
            opacity: 0,
          },
          {
            opacity: 1,
            offset: 0.12,
          },
          {
            transform: "translate(" + h * 0.6 + "px,-" + Y + "px) rotate(200deg)",
            offset: 0.45,
          },
          {
            transform: "translate(" + h + "px,42px) rotate(540deg)",
            opacity: 0,
          },
        ],
        {
          duration: 800 + Math.random() * 450,
          delay: Math.random() * 100,
          easing: "ease-out",
        },
      ).onfinish = () => o.remove();
    }
  }
  function tt() {
    getById("score").innerHTML = i("spark") + `<b>${s.stars.length}</b><small>/24</small>`;
    getById("score").setAttribute("aria-label", "成绩，已获得" + s.stars.length + "颗星");
    getById("number").textContent = "第 " + $(l) + " 场";
    getById("next").innerHTML = (l === 23 || C ? "看成绩" : "下一场") + i("arrow");
  }
  function E(t, e = true) {
    if (!q(t)) return;
    f && J();
    w();
    e && P("travel");
    l = t;
    s.cur = t;
    b();
    H = false;
    C = false;
    N = false;
    const a = L();
    getById("actor").src = B(a.art);
    getById("actor").alt = a.author;
    getById("poet").textContent = a.author;
    getById("joke").innerHTML = a.joke
      .replace(/(语文老师直夸我。|数学老师却问：)/g, '<span class="keep">$1</span>')
      .replace(/“测量过程呢？”/, "<em>$&</em>");
    getById("question").textContent = a.question;
    getById("feedback").hidden = true;
    getById("panel").classList.remove("won");
    getById("clap").classList.toggle("cheered", s.applause.includes(t));
    g = [0, 1, 2];
    for (let r = 2; r > 0; r--) {
      const o = Math.floor(Math.random() * (r + 1));
      [g[r], g[o]] = [g[o], g[r]];
    }
    getById("answers").innerHTML = g
      .map(
        (r, o) =>
          `<button data-pick="${o}" class="choice"><b>${"ABC"[o]}</b><span>${a.options[r]}</span></button>`,
      )
      .join("");
    tt();
    M();
    window.scrollTo(0, 0);
    e &&
      getById("stage").animate &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      getById("stage").animate(
        [
          {
            opacity: 0.5,
            transform: "translateY(8px)",
          },
          {
            opacity: 1,
            transform: "none",
          },
        ],
        {
          duration: 330,
        },
      );
  }
  function Tt(t) {
    if (H || t.disabled) return;
    const e = L(),
      a = g[+t.dataset.pick],
      r = getById("feedback");
    if ((w(), a !== 0)) {
      N = true;
      t.disabled = true;
      t.classList.add("wrong");
      t.firstElementChild.innerHTML = i("close");
      P("retry");
      z("retry", l);
      r.textContent = e.replies[a];
      r.hidden = false;
      b();
      return;
    }
    H = true;
    N || gt("retry", l);
    C = s.stars.length === 23 && !s.stars.includes(l);
    z("stars", l);
    b();
    tt();
    r.hidden = true;
    P(s.stars.length === 24 ? "crown" : "seal");
    getById("panel").classList.add("won");
    getById("answers").innerHTML =
      `<div class="win" role="status"><strong>${i("tick")}答对啦！${e.options[0]}</strong><p>${e.note}</p><button data-do="again">${i("retry")}再答一次</button></div>`;
    Z(getById("answers"));
  }
  function y(t, e, a) {
    clearTimeout(V);
    getById("toast").classList.remove("on");
    f || (T = document.activeElement);
    w();
    f = t;
    O.hidden = false;
    getById("page").setAttribute("inert", "");
    document.body.classList.add("lock");
    u.className = t;
    u.innerHTML = `<div class="cap"><h2 id="title">${e}</h2><button class="close" aria-label="关闭" data-do="close">${i("close")}</button></div><div class="inside">${a}</div>`;
    u.focus({
      preventScroll: true,
    });
  }
  function J() {
    w();
    f = "";
    O.hidden = true;
    u.innerHTML = "";
    getById("page").removeAttribute("inert");
    document.body.classList.remove("lock");
    T != null &&
      T.isConnected &&
      T.focus({
        preventScroll: true,
      });
  }
  const et = (t) =>
      `<span class="face" style="background-position:${(c[t].face % 3) * 50}% ${Math.floor(c[t].face / 3) * 50}%"></span>`,
    kt = ["开麦啦", "山水游", "自然趣", "生活篇", "再练"];
  function st(t = Math.floor(l / 6)) {
    xt = t;
    const e = t === 4 ? s.retry : W.slice(t * 6, t * 6 + 6),
      a = kt
        .map(
          (o, h) =>
            `<button data-tab="${h}" class="${h === t ? "active" : ""}">${o}${h === 4 ? " " + s.retry.length : ""}</button>`,
        )
        .join(""),
      r = e
        .map(
          (o) =>
            `<button class="row ${o === l ? "now" : ""}" data-go="${o}">${et(o)}<span><b>${$(o)}　${c[o].title}</b><small>${c[o].author}${s.stars.includes(o) ? "《" + c[o].poem + "》" : ""}</small></span>${s.applause.includes(o) ? i("clap") : ""}${i(s.stars.includes(o) ? "spark" : "arrow")}</button>`,
        )
        .join("");
    y(
      "menu",
      "节目单",
      `<div class="tabs">${a}</div>${t === 4 ? '<p class="note">' + (e.length ? "这些题曾经答错过。重新上场，一次猜对就能移出。" : "没有错题，来给诗人们鼓个掌吧！") + "</p>" : ""}<div class="rows">${r}</div><div class="pair"><button data-do="works">我的段子 · ${Object.keys(s.acts).length}</button><button class="red" data-do="score">看成绩 ${i("spark")}</button></div>`,
    );
  }
  function Q() {
    const t = W.find((a) => !s.stars.includes(a)),
      e = t == null;
    y(
      "result",
      e ? "圆满谢幕" : "我的成绩",
      `<div class="resultIcon">${i("spark")}</div><h3>${e ? "古诗接梗王" : "已答对 " + s.stars.length + " 场"}</h3><div class="stats"><span>${s.stars.length} 颗星</span><span>${s.applause.length} 场鼓掌</span><span>${Object.keys(s.acts).length} 段创作</span></div><p class="note">${e ? "二十四场全答对啦！把话筒交给你，讲一个自己的古诗段子吧！" : "每场答对得一颗星，重复答题不重复计分。跳过的场次可以随时补上。"}</p><div class="pair"><button data-tab="4">再练 ${s.retry.length} 题</button><button class="red" data-go="${e ? 0 : t}">${e ? "从头再玩" : "继续挑战"}${i("arrow")}</button></div><button class="link" data-do="works">我的段子</button>`,
    );
    e && Z(u.querySelector(".resultIcon"), 36);
  }
  function At() {
    y(
      "help",
      "小演员指南",
      `<div class="guide"><p><b>听吐槽</b>　点“听吐槽”，听诗人说段子。台词是根据诗意创作的玩笑，原诗在“听原诗”里。</p>
 <p><b>接一句</b>　从三个选项里选答案，答对点亮一颗星。答错会有提示，错题收进“节目单”的“再练”。电脑还可以按 A、B、C 作答。</p>
 <p><b>当观众</b>　喜欢这一场就点鼓掌。右上角可以关闭音效，吐槽和原诗仍然可以点播。</p>
 <p><b>上台说</b>　点“我来吐槽”，给诗句编个小段子。点“上台”就能在屏幕上展示，自己读给同学听。开玩笑说诗里的事，不取笑身边的人。</p>
 <p class="note">共九位诗人、二十四场。进度和作品只存在当前浏览器里。</p></div><button class="red wide" data-do="close">知道啦</button>`,
    );
  }
  function at(t = l) {
    m = t;
    const e = c[t];
    y(
      "writer",
      "我来吐槽",
      `<p class="citation">“${e.quote}”</p><p class="by">${e.author}《${e.poem}》</p>
 <textarea id="draft" maxlength="72" aria-label="我的吐槽" placeholder="试着让诗里的花草、动物也开口说话吧！"></textarea>
 <div class="count"><button data-do="start">帮我开个头</button><span id="counter"></span></div><p class="note">每场可保存一段。只在本机展示，请别写姓名和联系方式。</p>
 <div class="pair"><button data-do="works">我的段子</button><button class="red" id="submit" data-do="submit">${i("mic")}上台</button></div>`,
    );
    const a = getById("draft");
    a.value = s.acts[t] || "";
    a.oninput = () => {
      getById("counter").textContent = a.value.length + "/72";
      getById("submit").disabled = !a.value.trim();
    };
    a.oninput();
  }
  function G() {
    const t = W.filter((e) => s.acts[e]);
    y(
      "works",
      "我的段子",
      `<div class="rows">${t.map((e) => `<button class="row" data-show="${e}">${et(e)}<span><b>${c[e].title}</b><small class="clip"></small></span>${i("arrow")}</button>`).join("")}</div>${t.length ? "" : '<p class="note">还没有作品。给这一场编个新包袱吧！</p>'}<div class="pair"><button data-do="menu">看节目单</button><button data-do="write" class="red">写一段</button></div>`,
    );
    u.querySelectorAll(".clip").forEach((e, a) => (e.textContent = s.acts[t[a]]));
  }
  function nt(t) {
    m = t;
    const e = c[t];
    y(
      "show",
      "小诗人登台",
      `<p class="citation">“${e.quote}”</p><p class="by">${e.author}《${e.poem}》</p><p id="mine"></p><div class="pair"><button data-edit="${t}">改一改</button><button class="red" data-do="encore">${i("clap")}鼓掌</button></div><div class="manage"><button data-do="works">返回作品</button><button data-do="delete">删除这段</button></div>`,
    );
    getById("mine").textContent = s.acts[t];
  }
  function j(t) {
    P("clap");
    Z(t, 30);
  }
  function M() {
    const t = p === "joke" && !d.paused;
    getById("say").innerHTML = i(t ? "pause" : "wave") + (t ? "暂停" : "听吐槽");
    getById("stage").classList.toggle("talking", t);
    f === "read" &&
      getById("play") &&
      ((getById("play").innerHTML = i(d.paused ? "play" : "pause")),
      getById("play").setAttribute("aria-label", d.paused ? "继续朗读" : "暂停朗读"));
  }
  function w() {
    X++;
    A = null;
    d.pause();
    x = -1;
    p = "";
    M();
  }
  function Lt() {
    if (p === "joke" && !d.paused) {
      d.pause();
      return;
    }
    p !== "joke" && (w(), (p = "joke"), (d.src = B(L().voice)));
    v.pause();
    I();
  }
  const ot = (t) => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  function D() {
    if (f !== "read" || x < 0) return;
    const t = c[x],
      e = d.currentTime || 0,
      a = t.times.filter((r) => r <= e + 0.045).length - 1;
    getById("verses")
      .querySelectorAll("button")
      .forEach((r, o) => r.classList.toggle("now", a === o));
    (document.activeElement !== getById("seek") || !getById("seek").matches(":active")) &&
      (getById("seek").value = Math.round((e * 1e3) / t.length));
    getById("pos").textContent = ot(e);
  }
  function I() {
    const t = ++X;
    d.playbackRate = p === "joke" ? 1 : s.speed;
    d.play().catch((e) => {
      t === X && p && e.name !== "AbortError" && (M(), k("点播放键再听一次吧"));
    });
  }
  function F(t) {
    d.readyState >= 1 ? ((d.currentTime = t), (A = null), D()) : (A = t);
  }
  d.onloadedmetadata = () => {
    x < 0 || (A !== null && F(A), (d.playbackRate = p === "joke" ? 1 : s.speed), D());
  };
  d.ontimeupdate = D;
  d.onplay = d.onpause = M;
  d.onended = () => {
    M();
    D();
  };
  function Mt(t) {
    const e = L();
    y(
      "read",
      "《" + e.poem + "》",
      `<p class="by">${e.author}</p><div id="verses" class="${e.lines.length > 4 ? "lyrics" : ""}">${e.lines.map((a, r) => `<button data-line="${r}">${a}</button>`).join("")}</div>
 <div class="player"><button id="play" data-do="play" aria-label="播放朗读">${i("play")}</button><span id="pos">0:00</span><input id="seek" aria-label="朗读进度" type="range" min="0" max="1000" value="0"><span>${ot(e.length)}</span><button data-do="speed" id="speed" aria-label="切换语速">${s.speed}×</button></div>
 <p class="note">点诗句从这一句开始听，点倍速可调节语速。</p><button class="primary wide" data-do="close">返回舞台</button>`,
    );
    v.pause();
    p = "poem";
    x = l;
    d.src = B(e.mp3);
    getById("seek").oninput = (a) => F((+a.target.value * e.length) / 1e3);
    t && I();
  }
  function wt(t) {
    x < 0 || (F(L().times[t]), I());
  }
  const S = {
    menu: () => st(),
    help: At,
    close: J,
    say: Lt,
    read: () => Mt(true),
    score: Q,
    next: () => {
      l === 23 || C ? Q() : E(l + 1);
    },
    again: () => E(l),
    sound: () => {
      s.sound = !s.sound;
      b();
      _();
      s.sound || v.pause();
      k(s.sound ? "已开启游戏音效" : "已关音效，仍可点播语音");
    },
    clap: () => {
      z("applause", l);
      b();
      getById("clap").classList.add("cheered");
      j(getById("clap"));
    },
    play: () => {
      d.paused ? I() : d.pause();
    },
    speed: () => {
      s.speed = s.speed === 1 ? 0.8 : s.speed === 0.8 ? 1.2 : 1;
      d.playbackRate = s.speed;
      getById("speed").textContent = s.speed + "×";
      b();
    },
    works: G,
    write: () => at(),
    start: () => {
      const t = getById("draft");
      t.value.trim() ? k("试试这样开头　" + c[m].hook) : ((t.value = c[m].hook), t.oninput());
      t.focus();
    },
    submit: () => {
      let t = getById("draft").value.trim();
      t && ((s.acts[m] = t), b(), nt(m), U || k("当前浏览器只能临时保存"));
    },
    encore: () => j(getById("mine")),
    delete: () =>
      y(
        "remove",
        "删除这段作品？",
        '<p class="note">删除后无法恢复。</p><div class="pair"><button data-show="' +
          m +
          '">取消</button><button class="red" data-do="confirm">确定删除</button></div>',
      ),
    confirm: () => {
      delete s.acts[m];
      b();
      G();
    },
  };
  document.addEventListener("click", (t) => {
    const e = t.target.closest("button");
    if (!e || e.disabled || (f && !u.contains(e))) return;
    const a = e.dataset;
    a.pick != null
      ? Tt(e)
      : a.tab != null
        ? st(+a.tab)
        : a.go != null
          ? E(+a.go)
          : a.show != null
            ? nt(+a.show)
            : a.edit != null
              ? at(+a.edit)
              : a.line != null
                ? wt(+a.line)
                : a.do && S[a.do] && S[a.do]();
  });
  O.onclick = (t) => {
    t.target === O && f !== "writer" && J();
  };
  document.addEventListener("keydown", (t) => {
    var e;
    if (f) {
      if (t.key === "Escape") {
        J();
        return;
      }
      if (t.key === "Tab") {
        const a = u.querySelectorAll("button:not(:disabled),textarea,input"),
          r = a[0],
          o = a[a.length - 1];
        t.shiftKey && [u, r].includes(document.activeElement)
          ? (t.preventDefault(), o.focus())
          : !t.shiftKey && document.activeElement === o && (t.preventDefault(), r.focus());
      }
    } else
      !t.repeat &&
        !t.ctrlKey &&
        !t.metaKey &&
        !t.altKey &&
        /^[a-c1-3]$/i.test(t.key) &&
        ((e = getById("answers").querySelectorAll(".choice")["abc123".indexOf(t.key.toLowerCase()) % 3]) ==
          null ||
          e.click());
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (d.pause(), v.pause());
  });
  _();
  E(l, false);
  U || k("当前浏览器不能保存进度");
})();
