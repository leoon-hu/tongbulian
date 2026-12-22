"use strict";

(() => {
  const getById = (t) => document.getElementById(t),
    Ut = {
      map: '<path fill="#f9dfac" stroke="#975f34" d="M3 6l7-3 8 3 7-3v19l-7 3-8-3-7 3z"/><path d="M10 3v19M18 6v19" stroke="#c79057"/><path d="M6 17q3-9 8-5t7-2" stroke="#17635f" stroke-dasharray="2 3"/><circle cx="21" cy="9" r="2.5" fill="#b34a2e" stroke="#b34a2e"/>',
      help: '<path d="M9 10a5 5 0 1 1 8 4c-2 1-3 2-3 4m0 4v.1" stroke-width="3"/>',
      sound: '<path d="M3 10h5l7-6v20l-7-6H3Z" fill="#cbe2d0"/><path d="M19 10q4 4 0 8m3-12q8 8 0 16"/>',
      mute: '<path d="M3 10h5l7-6v20l-7-6H3Z"/><path d="m20 11 6 6m0-6-6 6" stroke="#ac432b"/>',
      cloud:
        '<path d="M1 22h24q5 0 5-4t-6-4h-4q-4 0-4-4a5 5 0 0 1 10 0m-16 8h12m6 4h20c4 0 5-3 4-5-1-3-5-3-6 0m-11 5q-6-1-5-9c1-4 4-6 7-5 5 1 6 8 0 8M3 25h38M11 15H2"/>',
      expand: '<path d="M4 11V5h6m8 0h6v6m0 6v6h-6m-8 0H4v-6" stroke-width="2.3"/>',
      hint: '<path fill="#fcae49" stroke="#ae5424" d="M10 8 7 3q3-2 7 1 4-3 7-1l-3 5 6 10q3 9-10 9T4 18Z"/><path d="M9 8h10m-10 3q5-2 10 0M18 10l4 5" stroke="#9e3321"/><path fill="#ab4928" stroke="#fff0a4" d="m14 13 5 5-5 5-5-5Z"/>',
      music:
        '<path d="M11 20V6l13-3v14" stroke="#28665c" stroke-width="2.5"/><path d="M11 6v5L24 8V3Z" fill="#72ada0" stroke="#28665c"/><ellipse cx="7" cy="21" rx="4" ry="3" fill="#509c8d" stroke="#235c4f"/><ellipse cx="20" cy="18" rx="4" ry="3" fill="#509c8d" stroke="#235c4f"/>',
      stamp:
        '<path fill="#c96146" stroke="#8d3827" d="M10 5q4-3 8 0v6q0 4 6 6v4H4v-4q6-2 6-6Z"/><path d="M3 25h22M6 17h16" stroke="#9e3727" stroke-width="2.4"/><path stroke="#f8c178" d="M11 10h6"/>',
      book: '<path d="M3 5q6-2 11 2 5-4 11-2v18q-6-3-11 0-5-3-11 0zM14 7v16M6 10l5 1m6 0 5-1m-16 5 5 1m6 0 5-1"/>',
      arrow: '<path d="M4 14h20m-8-8 8 8-8 8" stroke-width="2.6"/>',
      close: '<path d="M7 7l14 14M21 7 7 21" stroke-width="2.6"/>',
      retry: '<path d="M5 11a10 10 0 1 1 0 8M4 4v8h8"/>',
      tick: '<path d="m4 14 7 7L24 7" stroke-width="3.5"/>',
      play: '<path d="M8 4L24 14 8 24Z" fill="currentColor"/>',
      pause: '<path d="M9 6v16M19 6v16" stroke-width="5"/>',
      star: '<path d="m14 2 3.8 8 8.2 1.3-6 6.2 1.5 8.5-7.5-4-7.5 4L8 17.5l-6-6.2 8.2-1.3Z" stroke="#c08023" fill="#ffcd55"/>',
    },
    st = (t) =>
      `<svg viewBox="0 0 ${t === "cloud" ? "55" : "28"} 28" fill="none" stroke="currentColor" stroke-width="${t === "cloud" ? "1.35" : "2"}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ut[t]}</svg>`,
    i = (t) => `<i data-i="${t}">${st(t)}</i>`;
  document.querySelectorAll("[data-i]").forEach((t) => (t.innerHTML = st(t.dataset.i)));
  const At = [
      [
        "夜访李白",
        "古卷一闪，你来到了唐朝。窗前的李白正抬头望向夜空。",
        "静夜思",
        "唐·李白",
        ["床前明月光，", "疑是地上霜。", "举头望明月，", "低头思故乡。"],
        0,
        ["月", "星", "日", "灯"],
        "夜里圆圆的它，到了月初又会像小船。",
        "一片银白落在床前，李白恍惚间以为地上结了霜。",
        "李白低下头时，想起了哪里？",
        ["故乡", "长安的集市", "山里的寺院", "江边的渡口"],
        "把最后一句轻声念一遍，找一找“思”后面的两个字。",
        "从抬头望月到低头思乡，两个小动作写出了想家的心情。",
        "清辉",
        "art/a31eaff13968.webp",
        "audio/a45c910c0562.mp3",
        [4.2, 7.47, 10.86, 13.4],
        16.36,
      ],
      [
        "春晨闻声",
        "天亮了，孟浩然的窗外传来一阵阵叫声。你听到了吗？",
        "春晓",
        "唐·孟浩然",
        ["春眠不觉晓，", "处处闻啼鸟。", "夜来风雨声，", "花落知多少。"],
        0,
        ["鸟", "钟", "雷", "水"],
        "它会飞，也会站在枝头唱歌。",
        "“晓”是天刚亮的时候。诗人一觉醒来，四面都是清脆的鸟声。",
        "诗人为什么担心花落了多少？",
        ["夜里刮风下雨", "太阳太晒", "小鸟啄花", "小溪涨水"],
        "去听一听第三句里的声音。",
        "昨夜的风雨可能打落了花瓣。诗人看不见落花，也忍不住惦记。",
        "晓啼",
        "art/153bd2f245fe.webp",
        "audio/67762dd3ca61.mp3",
        [4.2, 7.44, 10.9, 13.18],
        15.916,
      ],
      [
        "柳堤裁衣",
        "沿着小河走，贺知章请你猜猜，柳叶是谁裁出来的。",
        "咏柳",
        "唐·贺知章",
        ["碧玉妆成一树高，", "万条垂下绿丝绦。", "不知细叶谁裁出，", "二月春风似剪刀。"],
        2,
        ["春风", "春雨", "秋风", "晨光"],
        "它看不见，却能吹动细长的柳条。",
        "柳叶又细又齐，诗人想象二月的春风拿着剪刀，裁出了满树新绿。",
        "诗里的“绿丝绦”像什么？",
        ["细长的柳条", "河里的倒影", "桥上的栏杆", "飘过的白云"],
        "丝绦是丝带，看看树上垂下来的东西。",
        "低垂的柳条又长又柔，远远看去就像千万条绿色丝带。",
        "柳丝",
        "art/4d8e153185b2.webp",
        "audio/89effd2f35f0.mp3",
        [4.15, 7.95, 11.38, 15.12],
        17.595,
      ],
      [
        "黄河登楼",
        "一阵风把你送到鹳雀楼。王之涣指了指通往楼上的台阶。",
        "登鹳雀楼",
        "唐·王之涣",
        ["白日依山尽，", "黄河入海流。", "欲穷千里目，", "更上一层楼。"],
        2,
        ["层", "扇", "朵", "棵"],
        "楼房有一楼、二楼，再往上就是更高的一……",
        "站得高，望得远。诗人把目光从眼前的黄河，送到了更远的地方。",
        "“欲穷千里目”里的“穷”是什么意思？",
        ["尽，看得更远", "没有钱", "天快黑了", "走得很累"],
        "想一想，为什么还要继续登楼？",
        "这里的“穷”是尽的意思。想把远处的风光看个尽，就要再往上登。",
        "登高",
        "art/0f8d929f851f.webp",
        "audio/a6c31e06ac94.mp3",
        [4.68, 8.42, 10.65, 13.31],
        14.776,
      ],
      [
        "飞瀑入云",
        "水声轰隆，李白带你来到庐山脚下。山顶垂下一道白练。",
        "望庐山瀑布",
        "唐·李白",
        ["日照香炉生紫烟，", "遥看瀑布挂前川。", "飞流直下三千尺，", "疑是银河落九天。"],
        2,
        ["银河", "白云", "玉带", "星光"],
        "晴朗的夜空里，有一条星星汇成的“河”。",
        "从高处落下的瀑布又长又亮，仿佛整条银河从天上倾泻下来。",
        "“三千尺”最想让你感受到什么？",
        ["瀑布非常高", "水面特别宽", "山路很平坦", "河水很暖和"],
        "先看“飞流直下”，水正从哪里冲下来？",
        "“三千尺”是夸张的写法，读起来像能感到水从极高处飞落的气势。",
        "飞泉",
        "art/138a88756cd5.webp",
        "audio/55e96e69d9de.mp3",
        [5.18, 8.23, 11.47, 14.02],
        16.707,
      ],
      [
        "桃潭送别",
        "你刚登上李白的小船，就听见岸边传来有节奏的脚步声。",
        "赠汪伦",
        "唐·李白",
        ["李白乘舟将欲行，", "忽闻岸上踏歌声。", "桃花潭水深千尺，", "不及汪伦送我情。"],
        0,
        ["踏歌", "读书", "鸟鸣", "击鼓"],
        "有人一边唱歌，一边用脚踩出节拍。",
        "汪伦用踏歌为朋友送行。李白还没看见人，就先听到了歌声。",
        "李白用什么来比朋友的深情？",
        ["桃花潭的水深", "桃花的颜色", "木船的大小", "歌声的高低"],
        "看看“深千尺”前面写的是什么。",
        "潭水再深，也比不上朋友的情谊。李白让看不见的深情有了可以比较的深度。",
        "知音",
        "art/30bdd2146fae.webp",
        "audio/d99bdeed608c.mp3",
        [4.44, 7.93, 11.2, 13.96],
        16.106,
      ],
      [
        "草堂春色",
        "船靠岸了。杜甫推开草堂的窗，请你数一数柳枝上的小客人。",
        "绝句",
        "唐·杜甫",
        ["两个黄鹂鸣翠柳，", "一行白鹭上青天。", "窗含西岭千秋雪，", "门泊东吴万里船。"],
        0,
        ["黄鹂", "白鹭", "燕子", "喜鹊"],
        "它披着一身亮黄色的羽毛。",
        "两只黄鹂在柳枝间鸣叫，白鹭却飞向远处的蓝天。一近一远，画面就有了层次。",
        "哪两种颜色写的是飞鸟？",
        ["黄和白", "黄和青", "白和翠", "翠和青"],
        "分别找出两种鸟的名字。",
        "黄鹂的黄、白鹭的白，衬着柳树的翠和天空的青，春天一下子亮了起来。",
        "翠羽",
        "art/fa9a7e2310bf.webp",
        "audio/1fc4260207df.mp3",
        [3.91, 6.67, 9.61, 12.63],
        16.558,
      ],
      [
        "小艇归来",
        "你跟着白居易来到池边。小船悄悄划走了，水面却留下了线索。",
        "池上",
        "唐·白居易",
        ["小娃撑小艇，", "偷采白莲回。", "不解藏踪迹，", "浮萍一道开。"],
        2,
        ["浮萍", "荷花", "芦苇", "柳条"],
        "小小的绿色叶子浮在水面，船一过就往两边散。",
        "小娃以为谁也没看见，船划开的浮萍却留下了一条水路。",
        "小娃划船采回了什么？",
        ["白莲", "红菱", "鲜鱼", "柳枝"],
        "回到第二句，看看“偷采”后面的词。",
        "“偷采白莲回”里的“偷”写出了孩子悄悄行动的调皮劲儿。",
        "莲舟",
        "art/80991e5b37f9.webp",
        "audio/7d3e03c6fb75.mp3",
        [3.91, 6.46, 9.22, 11.5],
        13.506,
      ],
      [
        "寒江独钓",
        "纸上的水纹变成了雪花。江面静悄悄，远处只剩一只小船。",
        "江雪",
        "唐·柳宗元",
        ["千山鸟飞绝，", "万径人踪灭。", "孤舟蓑笠翁，", "独钓寒江雪。"],
        2,
        ["独", "同", "群", "共"],
        "看看船上有几个人在钓鱼。",
        "“孤舟”和“独钓”相互照应，天地间只有一个披蓑戴笠的老翁。",
        "“千山鸟飞绝”描绘的是什么？",
        ["看不到飞鸟", "群鸟飞得高", "飞鸟排成行", "鸟儿在唱歌"],
        "诗里的“绝”和下一句的“灭”意思很接近。",
        "山里不见飞鸟，路上不见行人。这样安静的背景，更显出江上渔翁的身影。",
        "寒雪",
        "art/2e532bf3e1d2.webp",
        "audio/2314c5093e03.mp3",
        [4.42, 7.13, 10.35, 12.61],
        14.389,
      ],
      [
        "枫桥夜航",
        "夜船停在姑苏城外。张继睡不着，忽然听到远处传来一阵声音。",
        "枫桥夜泊",
        "唐·张继",
        ["月落乌啼霜满天，", "江枫渔火对愁眠。", "姑苏城外寒山寺，", "夜半钟声到客船。"],
        2,
        ["钟", "雨", "琴", "风"],
        "寺院里悬着一件铜制的大乐器。",
        "半夜，寒山寺的钟声传到了客船上。隔着水，也能听出夜有多静。",
        "“江枫渔火对愁眠”里的旅人心情如何？",
        ["心中有愁绪", "兴奋得大笑", "气得直跺脚", "得意又自豪"],
        "“眠”字前面藏着一个写心情的字。",
        "面对枫树和渔火，旅人带着愁绪难以入睡。这一夜，连远处的钟声都听得很清楚。",
        "夜钟",
        "art/c6a23ebb9073.webp",
        "audio/321fd43e7cd7.mp3",
        [4.2, 7.23, 10.16, 12.71],
        15.658,
      ],
      [
        "停车寻秋",
        "枫叶落在车前。杜牧忽然叫停马车，邀你抬头看一看山坡。",
        "山行",
        "唐·杜牧",
        ["远上寒山石径斜，", "白云生处有人家。", "停车坐爱枫林晚，", "霜叶红于二月花。"],
        2,
        ["红", "绿", "白", "青"],
        "霜打过的枫叶，颜色比春花还鲜艳。",
        "枫叶经霜，竟比二月的花还红。原来秋天也有比春天更鲜亮的颜色。",
        "“停车坐爱枫林晚”的“坐”是什么意思？",
        ["因为", "坐下", "坐车", "乘船"],
        "把“坐”换成一个说明停车原因的词。",
        "诗人停车，是因为喜爱傍晚的枫林。读古诗时，熟悉的字有时会有不同的意思。",
        "丹枫",
        "art/12c7e5fb5403.webp",
        "audio/0f979a07a88d.mp3",
        [3.91, 7.65, 10.56, 14.31],
        17.07,
      ],
      [
        "山寺摘星",
        "顺着石阶，你和李白登上山顶的寺楼。抬起手，天空好像就在指尖。",
        "夜宿山寺",
        "唐·李白",
        ["危楼高百尺，", "手可摘星辰。", "不敢高声语，", "恐惊天上人。"],
        0,
        ["星辰", "云烟", "飞鸟", "月影"],
        "一到晴朗的夜晚，它们就成群地在天上闪呀闪。",
        "“危楼”的“危”是高的意思。李白用伸手摘星的想象，写出了楼的高耸。",
        "李白为什么不敢大声说话？",
        ["怕惊动天上的人", "怕吵醒小鱼", "怕把星星吹走", "怕叫来大风"],
        "注意最后一句里的“恐惊”。",
        "诗人仿佛已经来到天边，连说话也轻了下来。声音越小，越让人感到楼高。",
        "星河",
        "art/34500c479966.webp",
        "audio/7131cea1329f.mp3",
        [4.16, 7.18, 9.65, 11.43],
        14.186,
      ],
      [
        "新岁开门",
        "星光变成万家灯火，你跨进了宋朝。王安石家的门前正忙着迎新年。",
        "元日",
        "宋·王安石",
        ["爆竹声中一岁除，", "春风送暖入屠苏。", "千门万户曈曈日，", "总把新桃换旧符。"],
        0,
        ["春风", "秋风", "北风", "寒风"],
        "新的一年开始了，哪一种风会带来暖意？",
        "“一岁除”说旧年过去了。爆竹声、暖风和新桃符，一起迎接新年。",
        "“新桃换旧符”中的“桃”是什么？",
        ["新桃符", "新鲜桃子", "盛开的桃花", "桃树的叶子"],
        "这件东西挂在门旁，人们在新年时换上新的。",
        "古人把写有文字或画有图像的桃木板挂在门旁，寄托平安的心愿。",
        "迎春",
        "art/b38f7a041572.webp",
        "audio/43365b055676.mp3",
        [3.9, 7.17, 10.39, 12.93],
        15.908,
      ],
      [
        "山中问路",
        "苏轼带你回到庐山。挪了几步，眼前的山峰怎么就变了模样？",
        "题西林壁",
        "宋·苏轼",
        ["横看成岭侧成峰，", "远近高低各不同。", "不识庐山真面目，", "只缘身在此山中。"],
        0,
        ["峰", "湖", "岸", "塔"],
        "从侧面看，连绵的山岭变成高高耸立的什么？",
        "从正面看像山岭，从侧面看像山峰。同一座山，换个位置就有另一番景象。",
        "为什么“不识庐山真面目”？",
        ["人就在山中", "山里没有路", "诗人闭着眼睛", "山已经搬走了"],
        "答案藏在“只缘”后面。",
        "身在山中，看到的往往只是局部。想了解全貌，可以多换几个角度看看。",
        "千峰",
        "art/017b3460ec47.webp",
        "audio/bcebdf3be36e.mp3",
        [4.39, 7.6, 11.27, 13.82],
        16.054,
      ],
      [
        "湖上晴雨",
        "你坐上苏轼的小船。刚才湖面还闪着光，转眼远山就笼上了细雨。",
        "饮湖上初晴后雨",
        "宋·苏轼",
        ["水光潋滟晴方好，", "山色空蒙雨亦奇。", "欲把西湖比西子，", "淡妆浓抹总相宜。"],
        0,
        ["雨", "雪", "风", "霜"],
        "它落在湖上，水面会漾起一圈圈波纹。",
        "晴天湖水波光闪动，雨天山色若隐若现。苏轼觉得西湖的两副模样都好看。",
        "苏轼把西湖比作谁？",
        ["西子", "嫦娥", "织女", "牡丹仙子"],
        "找一找“欲把西湖比”后面的名字。",
        "西子就是西施。诗人用淡妆、浓妆来比西湖不同天气里的美。",
        "湖光",
        "art/e5f4783662e5.webp",
        "audio/8061f38c4c95.mp3",
        [4.81, 7.7, 11.13, 14.87],
        17.814,
      ],
      [
        "池边小客",
        "船边飘来一片荷叶。杨万里悄悄指向水面，一位小客人停在了嫩尖上。",
        "小池",
        "宋·杨万里",
        ["泉眼无声惜细流，", "树阴照水爱晴柔。", "小荷才露尖尖角，", "早有蜻蜓立上头。"],
        2,
        ["蜻蜓", "蝴蝶", "蜜蜂", "知了"],
        "它的身体细长，有两对透明的翅膀，常在水面点一下。",
        "新荷才露出小小的尖角，蜻蜓早就飞来了。“才”和“早”让画面动了起来。",
        "“尖尖角”写的是哪一处？",
        ["刚露出水面的嫩荷", "石头的尖角", "小鱼的尾巴", "远处的山顶"],
        "看看“小荷”两个字。",
        "嫩荷还没有舒展开，露在水面上像一个小尖角，正好成了蜻蜓的落脚处。",
        "荷尖",
        "art/7e3a844fb925.webp",
        "audio/7b69a788ed8f.mp3",
        [3.91, 7.2, 11.37, 14.13],
        16.125,
      ],
      [
        "花田追影",
        "田埂上跑过一个孩子。跟着他的脚步，你也追进了金黄的花海。",
        "宿新市徐公店",
        "宋·杨万里",
        ["篱落疏疏一径深，", "树头新绿未成阴。", "儿童急走追黄蝶，", "飞入菜花无处寻。"],
        2,
        ["黄蝶", "白兔", "青蛙", "红蜓"],
        "这位小客人的翅膀和油菜花颜色相近。",
        "黄蝶飞进一片黄色的菜花里，颜色混在一起，孩子一下子找不到它了。",
        "诗中的“急走”是怎样的动作？",
        ["飞快地跑", "慢慢散步", "原地等候", "悄悄坐下"],
        "想一想，孩子要追上蝴蝶，脚步会怎样？",
        "古诗中的“走”在这里是跑的意思。“急”又加快了脚步，让人看见孩子着急的样子。",
        "蝶影",
        "art/9d0394d7f82d.webp",
        "audio/f0a1e90e75be.mp3",
        [5.66, 8.93, 12.36, 14.91],
        17.884,
      ],
      [
        "溪头童趣",
        "你在一座小茅屋前歇脚。辛弃疾笑着说，快看看溪边最小的孩子！",
        "清平乐·村居",
        "宋·辛弃疾",
        [
          "茅檐低小，",
          "溪上青青草。",
          "醉里吴音相媚好，",
          "白发谁家翁媪？",
          "大儿锄豆溪东，",
          "中儿正织鸡笼。",
          "最喜小儿亡赖，",
          "溪头卧剥莲蓬。",
        ],
        6,
        ["莲蓬", "花生", "豌豆", "橘子"],
        "它从荷花中长出来，里面藏着一颗颗莲子。",
        "小儿趴在溪边，悠闲地剥着莲蓬。“卧”字写出了孩子自在又顽皮的模样。",
        "“最喜小儿亡赖”中的“亡赖”是什么意思？",
        ["顽皮可爱", "非常生气", "没有朋友", "不肯吃饭"],
        "“最喜”告诉我们，词人很喜欢这个孩子。",
        "这里“亡”读作 wú，“亡赖”是说小孩子顽皮，带着喜爱和亲昵。这是一首词。",
        "溪趣",
        "art/9a2a33707a4a.webp",
        "audio/cc150435e3e4.mp3",
        [5.66, 7.73, 11.18, 15.41, 18.6, 20.66, 22.91, 24.91],
        27.168,
      ],
      [
        "墨香入画",
        "翻过溪边的画纸，你来到元代。王冕蘸了点淡墨，要画池边的花。",
        "墨梅",
        "元·王冕",
        ["我家洗砚池头树，", "朵朵花开淡墨痕。", "不要人夸好颜色，", "只留清气满乾坤。"],
        0,
        ["墨", "雪", "云", "星"],
        "砚台里磨出来的东西，可以蘸在毛笔上写字画画。",
        "一朵朵梅花只留着淡淡的墨痕，颜色朴素，仿佛还透着清香。",
        "墨梅最希望留下什么？",
        ["清气", "好看的颜色", "响亮的名字", "满树的果子"],
        "读一读“不要”和“只留”，听听它更在意什么。",
        "“清气”既让人想到梅花的清香，也让人想到不求夸赞的清高品格。",
        "墨香",
        "art/9d987024551d.webp",
        "audio/a43b372da296.mp3",
        [3.7, 5.93, 8.89, 11.07],
        14.335,
      ],
      [
        "雄鸡报晓",
        "画卷里传来一声啼叫，你来到明代。唐寅的画上，一只大公鸡正昂着头。",
        "画鸡",
        "明·唐寅",
        ["头上红冠不用裁，", "满身雪白走将来。", "平生不敢轻言语，", "一叫千门万户开。"],
        0,
        ["红", "青", "黄", "紫"],
        "留意公鸡头顶那块像小帽子一样的鸡冠。",
        "红色的鸡冠和雪白的羽毛一衬，画里的雄鸡显得格外神气。",
        "哪一句写出了雄鸡一叫，家家户户就醒来？",
        ["一叫千门万户开", "头上红冠不用裁", "满身雪白走将来", "平生不敢轻言语"],
        "找一句同时写到声音和许多人家的诗。",
        "前面说它不轻易开口，最后一声啼叫却能唤醒千家万户，读来格外有力量。",
        "晨鸣",
        "art/85b7957ac1b4.webp",
        "audio/a55a6b0f0032.mp3",
        [3.94, 7.47, 10.66, 14.02],
        16.25,
      ],
      [
        "山石炼心",
        "翻过山坡，眼前是雪白的石灰。于谦请你听听石头的心愿。",
        "石灰吟",
        "明·于谦",
        ["千锤万凿出深山，", "烈火焚烧若等闲。", "粉骨碎身浑不怕，", "要留清白在人间。"],
        2,
        ["清白", "彩云", "芬芳", "金银"],
        "这个词既能说石灰的颜色，也能说人品正直。",
        "石灰留下洁白的颜色，诗人也想把清清白白做人的心愿留给大家。",
        "诗中怎样看待烈火的考验？",
        ["当作平常事", "急忙躲起来", "十分后悔", "一直抱怨"],
        "第二句中的“等闲”，就是平常的意思。",
        "“若等闲”是好像很平常。诗人借石灰表达面对困难也不退缩的决心。",
        "清白",
        "art/6679afa2141c.webp",
        "audio/9e710f07f7b6.mp3",
        [3.94, 6.84, 9.79, 12.4],
        14.622,
      ],
      [
        "风中听竹",
        "风吹过画卷，带你来到清代。郑燮笔下的竹子正迎着风站立。",
        "竹石",
        "清·郑燮",
        ["咬定青山不放松，", "立根原在破岩中。", "千磨万击还坚劲，", "任尔东西南北风。"],
        0,
        ["根", "花", "果", "叶"],
        "哪一部分长在土里，能把竹子牢牢固定住？",
        "竹根扎进岩石缝里，“咬定”让竹子像有了自己的意志，怎么也不松开。",
        "“任尔东西南北风”写出竹子怎样的性格？",
        ["坚韧不屈", "胆小害羞", "轻易放弃", "骄傲自满"],
        "风从四面吹来，竹子却依然“坚劲”。",
        "风向不断变，竹子始终站得稳。诗人借竹子写出自己坚定的志向。",
        "竹节",
        "art/21758163789a.webp",
        "audio/fd424c324ab6.mp3",
        [4.18, 7.39, 10.34, 13.1],
        16.562,
      ],
      [
        "林间忽静",
        "林子里，骑牛的牧童唱得正响。你刚想跟着唱，他却不出声了。",
        "所见",
        "清·袁枚",
        ["牧童骑黄牛，", "歌声振林樾。", "意欲捕鸣蝉，", "忽然闭口立。"],
        2,
        ["鸣蝉", "飞鸟", "游鱼", "蜜蜂"],
        "夏日的树上，常听见它一声声地叫“知了”。",
        "牧童想捉树上的蝉，怕歌声把它吓跑，于是突然闭上了嘴。",
        "前两句的热闹与后两句的什么形成对比？",
        ["突然安静", "大声呼喊", "雷雨交加", "锣鼓喧天"],
        "把“歌声振林樾”和“闭口立”连起来读。",
        "从放声歌唱到屏住声音，一个“忽然”把牧童的机灵写活了。",
        "蝉声",
        "art/3d77fa4e542b.webp",
        "audio/954d157367ba.mp3",
        [3.94, 6.47, 9.82, 12.84],
        15.16,
      ],
      [
        "纸鸢归途",
        "最后一页变成了春日的田野。孩子们招呼你，快来拉住这根线！",
        "村居",
        "清·高鼎",
        ["草长莺飞二月天，", "拂堤杨柳醉春烟。", "儿童散学归来早，", "忙趁东风放纸鸢。"],
        2,
        ["纸鸢", "灯笼", "纸船", "风铃"],
        "它有一根长线，借着风能飞得很高。",
        "“纸鸢”读作 zhǐ yuān，就是风筝。孩子们一放学，便赶着去迎风放飞它。",
        "哪个字最能看出孩子们等不及了？",
        ["忙", "东", "风", "纸"],
        "这个字放在“趁”前面，读起来脚步都快了。",
        "一个“忙”字，写出了放学后急着玩耍的心情。抓紧风筝线，让春风带你回到今天。",
        "东风",
        "art/bac6eb4b5caa.webp",
        "audio/413861f48ed2.mp3",
        [3.91, 6.67, 10.61, 13.35],
        16.231,
      ],
    ],
    h = At.map(([t, e, a, s, o, u, p, b, R, vt, Mt, gt, wt, Lt, xt, Ft, kt, Ht]) => ({
      name: t,
      story: e,
      title: a,
      author: s,
      lines: o,
      pair: u,
      choices: p,
      hint: b,
      why: R,
      challenge: vt,
      options: Mt,
      clue: gt,
      reason: wt,
      stamp: Lt,
      art: xt,
      mp3: Ft,
      times: kt,
      length: Ht,
    }));
  function k(t) {
    return "./" + t;
  }
  const Q = ["初遇大唐", "唐诗山水", "宋韵人家", "元明清画卷"],
    I = "零一二三四五六七八九",
    C = (t) => (t < 10 ? I[t] : (t >= 20 ? "二" : "") + "十" + (t % 10 ? I[t % 10] : "")),
    V = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, a) => a,
      ),
    nt = "tbl-voyage-1",
    n = {
      seals: [],
      stars: [],
      retry: [],
      spot: 0,
      sound: true,
      speed: 1,
    };
  let q = true;
  try {
    Object.assign(n, JSON.parse(localStorage.getItem(nt) || "{}"));
  } catch {
    q = false;
  }
  for (const t of ["seals", "stars", "retry"])
    n[t] = Array.isArray(n[t])
      ? [...new Set(n[t].filter((e) => Number.isInteger(e) && e >= 0 && e < (t === "retry" ? 48 : 24)))]
      : [];
  [0.8, 1, 1.2].includes(n.speed) || (n.speed = 1);
  function Z() {
    try {
      localStorage.setItem(nt, JSON.stringify(n));
    } catch {
      q = false;
    }
  }
  const ot = (t, e) => {
      n[t].includes(e) || n[t].push(e);
    },
    f = (t, e) => n[t].includes(e);
  function Zt(t) {
    const e = [...t];
    for (let a = e.length - 1; a > 0; a--) {
      const s = Math.floor(Math.random() * (a + 1));
      [e[s], e[a]] = [e[a], e[s]];
    }
    return e;
  }
  let l = Number.isInteger(n.spot) && h[n.spot] ? n.spot : 0,
    d = false,
    x = false,
    B = false,
    K = [],
    w = "",
    m = "",
    U = null,
    $ = 0,
    _,
    rt = 0,
    O = null;
  const J = getById("paper"),
    H = getById("question"),
    L = getById("answers"),
    P = getById("overlay"),
    v = getById("modal"),
    c = getById("audio"),
    A = getById("fx"),
    y = () => h[l],
    it = () => l + (d ? 24 : 0),
    lt = () => (d ? y().clue : y().hint),
    E = (t, e = "") => `<span class="seal ${e}">${h[t].stamp}</span>`;
  function S(t) {
    clearTimeout(_);
    getById("toast").textContent = t;
    getById("toast").classList.add("on");
    _ = setTimeout(() => getById("toast").classList.remove("on"), 2100);
  }
  function N(t) {
    n.sound && (A.pause(), (A.src = k("audio/fx/" + t + ".mp3")), A.play().catch(() => {}));
  }
  function ct() {
    getById("sound").innerHTML = i(n.sound ? "sound" : "mute");
    getById("sound").setAttribute("aria-label", n.sound ? "关闭游戏音效" : "开启游戏音效");
  }
  function ut() {
    getById("score").textContent = n.seals.length + "/24";
  }
  function Y(t, e = "") {
    getById("story").className = e;
    getById("story").textContent = t;
  }
  function dt() {
    const t = y();
    if (((H.className = ""), d)) ((H.className = "extra"), (H.textContent = t.challenge));
    else {
      const e = t.lines.slice(t.pair, t.pair + 2),
        a = x
          ? `<b>${w}</b>`
          : `<span aria-label="空格" class="gap ${w.length > 1 ? "double" : ""}">?</span>`;
      H.innerHTML = e.map((s) => `<span>${s.replace(w, a)}</span>`).join("");
      e.join("").length > 12 && (H.className = "long");
    }
  }
  function g(t = l, e = false, a = false) {
    if (t < 0 || t >= h.length) return;
    m && W();
    l = t;
    n.spot = t;
    Z();
    d = e;
    x = false;
    B = false;
    O = null;
    const s = y(),
      o = ++rt;
    if ((a && N("travel"), tt !== l)) {
      tt = l;
      const p = getById("painting");
      p.alt = s.name + "，" + s.author + "《" + s.title + "》";
      p.src = k(s.art);
      const b = [
        "66% 0%",
        "50% 50%",
        "46% 45%",
        "56% 50%",
        "48% 66%",
        "48% 46%",
        "32% 10%",
        "48% 40%",
        "44% 60%",
        "52% 60%",
        "50% 51%",
        "50% 40%",
        "50% 40%",
        "50% 55%",
        "50% 70%",
        "50% 13%",
        "50% 38%",
        "50% 64%",
        "50% 35%",
        "50% 0%",
        "50% 61%",
        "50% 47%",
        "50% 12%",
        "50% 6%",
      ];
      p.style.objectPosition = b[t];
      getById("scene").classList.toggle("deep", t >= 12);
      p.animate &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        (p.animate(
          [
            {
              opacity: 0.62,
              transform: "scale(1.055)",
            },
            {
              opacity: 1,
              transform: "scale(1)",
            },
          ],
          {
            duration: 660,
            easing: "ease-out",
          },
        ),
        a &&
          getById("adventure").animate(
            [
              {
                opacity: 0.3,
                transform: "translateX(14px)",
              },
              {
                opacity: 1,
                transform: "none",
              },
            ],
            {
              duration: 270,
              easing: "ease-out",
            },
          ));
    }
    getById("title").innerHTML = `<span>第${C(t + 1)}站</span><em>·</em>${s.name}`;
    getById("era").textContent = s.author;
    J.classList.toggle("bonus", d);
    J.classList.remove("won");
    const u = d ? s.options : s.choices;
    K = Zt(u);
    w = u[0];
    Y(d ? "诗意挑战 · 《" + s.title + "》" : s.story);
    dt();
    ut();
    L.className = "grid";
    L.innerHTML = K.map(
      (p, b) =>
        `<button class="choice ${p.length > 5 ? "wordy" : ""}" data-ans="${b}" data-seq="${o}"><span class="letter">${"甲乙丙丁"[b]}</span><span>${p}</span></button>`,
    ).join("");
    getById("hint").dataset.act = "hint";
    getById("hint").innerHTML = i("hint") + "锦囊提示";
    getById("listen").lastElementChild.textContent = s.title === "清平乐·村居" ? "听全词" : "听古诗";
    window.scrollTo(0, 0);
  }
  let tt = -1;
  function pt() {
    B = true;
    ot("retry", it());
    Z();
  }
  function ft(t, e) {
    if (!(!(t != null && t.animate) || matchMedia("(prefers-reduced-motion: reduce)").matches))
      for (let a = 0; a < e; a++) {
        const s = document.createElement("span");
        s.className = "petal";
        s.setAttribute("aria-hidden", "true");
        s.style.backgroundColor = ["#d59a34", "#b63c28", "#f59275", "#4e9886"][a % 4];
        t.append(s);
        const o = (Math.random() - 0.5) * Math.min(440, innerWidth * 0.8),
          u = 35 + Math.random() * 85;
        s.animate(
          [
            {
              transform: "translate(0,0) rotate(0)",
              opacity: 0,
            },
            {
              opacity: 1,
              offset: 0.16,
            },
            {
              transform: "translate(" + o * 0.6 + "px,-" + u + "px) rotate(160deg)",
              opacity: 1,
              offset: 0.45,
            },
            {
              transform: "translate(" + o + "px,42px) rotate(480deg)",
              opacity: 0,
            },
          ],
          {
            duration: 800 + Math.random() * 440,
            delay: Math.random() * 130,
            easing: "ease-out",
          },
        ).onfinish = () => s.remove();
      }
  }
  function Nt(t) {
    if (x || t.disabled || m || Number(t.dataset.seq) !== rt) return;
    if (K[+t.dataset.ans] !== w) {
      t.disabled = true;
      t.classList.add("miss");
      t.querySelector(".letter").innerHTML = i("close");
      pt();
      N("retry");
      Y("再想想。" + lt(), "try");
      return;
    }
    x = true;
    B || (n.retry = n.retry.filter((R) => R !== it()));
    const e = d ? "stars" : "seals",
      a = f(e, l);
    ot(e, l);
    Z();
    ut();
    const s = y(),
      o = d ? "诗意星" : s.stamp + "印";
    J.classList.add("won");
    dt();
    Y(d ? "答对了！" + w : s.author + "《" + s.title + "》", "by");
    N(!a && n[e].length % 6 === 0 ? "crown" : "seal");
    getById("hint").innerHTML = i("retry") + "重答";
    getById("hint").dataset.act = "again";
    L.className = "success";
    const u = l === 23 || (!a && n.seals.length === 24 && !d) || (!a && n.stars.length === 24 && d),
      p = d ? "text" : f("stars", l) ? "rebonus" : "bonus",
      b = d ? "看原文" : f("stars", l) ? "再答诗意" : "诗意挑战";
    O = u ? "end" : "next";
    L.innerHTML = `<div class="reward">${d ? i("star") : E(l)}<div><strong>${a ? "再次点亮" : "获得"} · ${o}</strong><p>${d ? s.reason : s.why}</p></div></div>
 <div class="pair"><button class="minor" data-act="${p}">${i(d ? "book" : "star")}${b}</button><button class="primary" data-act="${O}">${u ? "查看旅程" : l % 6 === 5 ? "进入下一卷" : "下一站"}${i("arrow")}</button></div>`;
    a || ft(L.querySelector(".reward"), n[e].length % 6 === 0 ? 22 : 11);
  }
  function M(t, e, a) {
    m || (U = document.activeElement);
    m === "read" && bt();
    m = t;
    P.hidden = false;
    getById("page").setAttribute("inert", "");
    document.body.classList.add("lock");
    v.className = t;
    v.innerHTML = `<div class="cap"><h2 id="dialogTitle">${e}</h2><button data-act="close" class="close" aria-label="关闭">${i("close")}</button></div><div class="inside">${a}</div>`;
    v.focus({
      preventScroll: true,
    });
  }
  function W() {
    m === "read" && bt();
    m = "";
    P.hidden = true;
    v.innerHTML = "";
    document.body.classList.remove("lock");
    getById("page").removeAttribute("inert");
    U != null &&
      U.isConnected &&
      U.focus({
        preventScroll: true,
      });
  }
  const ht = (t) =>
    `<span class="thumb" style="background-position:${((t % 4) * 100) / 3}% ${Math.floor(t / 4) * 20}%"></span>`;
  function mt(t = Math.floor(l / 6)) {
    $ = t;
    let e = V(6).map((o) => t * 6 + o);
    const a = Q.map(
        (o, u) => `<button class="${t === u ? "picked" : ""}" data-volume="${u}">卷${C(u + 1)}</button>`,
      ).join(""),
      s = e
        .map(
          (o) =>
            `<button class="place ${o === l ? "active" : ""}" data-go="${o}">${ht(o)}<span><b>${C(o + 1)} · ${h[o].name}</b><small>${h[o].author}《${h[o].title}》</small></span>${f("stars", o) ? i("star") : ""}${f("seals", o) ? E(o) : i("arrow")}</button>`,
        )
        .join("");
    M(
      "route",
      "穿越地图",
      `<div class="tabs">${a}</div><div class="chapter"><b>${Q[$]}</b>已收集 ${e.filter((o) => f("seals", o)).length}/6 枚诗印</div>
 <div class="places">${s}</div>
 <div class="pair"><button class="minor" data-act="retrylist">再练 ${n.retry.length} 题</button><button class="primary" data-act="stamps">我的诗印 ${i("arrow")}</button></div>`,
    );
  }
  function Tt() {
    const t = Q.map(
      (e, a) =>
        `<div class="volume"><h3>卷${C(a + 1)} · ${e}</h3><div class="six">${V(6)
          .map((s) => {
            const o = a * 6 + s,
              u = f("seals", o);
            return `<button data-detail="${o}" aria-label="${h[o].name} ${u ? "已收集" : "未收集"}">${E(o, u ? "" : "faint")}${f("stars", o) ? i("star") : ""}</button>`;
          })
          .join("")}</div></div>`,
    ).join("");
    M(
      "album",
      "我的诗印",
      `<div class="totals"><span>${i("stamp")} 诗印 ${n.seals.length}/24</span><span>${i("star")} 诗意星 ${n.stars.length}/24</span></div>${t}<p class="note">点诗印可以重游场景，答对诗意挑战再点亮一颗星。</p><div class="pair"><button class="minor" data-act="map">穿越地图</button><button data-act="end" class="primary">旅程小结</button></div>`,
    );
  }
  function Ct(t) {
    const e = h[t];
    M(
      "detail",
      e.name,
      `<img class="detailPic" src="${k(e.art)}" alt="${e.name}"><h3>《${e.title}》</h3><p class="note">${e.author} · ${f("seals", t) ? "已获" + e.stamp + "印" : "补全诗句可得诗印"}${f("stars", t) ? " · 已获诗意星" : ""}</p>
 <div class="pair"><button class="minor" data-act="stamps">返回印册</button><button class="primary" data-go="${t}">${f("seals", t) ? "重游" : "前往"}这一站</button></div>
 ${f("seals", t) ? `<button class="link" data-go="${t + 24}">${i("star")} ${f("stars", t) ? "重温" : "前往"}诗意挑战</button>` : ""}`,
    );
  }
  function Vt() {
    M(
      "retrylist",
      "再练一练",
      `<p class="note">${n.retry.length ? "独立答对一次，就能从这里移出。" : "现在没有需要重练的题。答错或使用提示的题会收在这里。"}</p><div class="places">${n.retry
        .map((t) => {
          const e = h[t % 24];
          return `<button class="place" data-go="${t}">${ht(t % 24)}<span><b>${e.name}</b><small>${t < 24 ? "补全诗句" : "诗意挑战"} · 《${e.title}》</small></span>${i("arrow")}</button>`;
        })
        .join("")}</div><button class="link" data-act="map">返回穿越地图</button>`,
    );
  }
  function Ot() {
    const t = V(24).find((p) => !f("seals", p)),
      e = V(24).find((p) => !f("stars", p)),
      a = t == null,
      s = a && e == null,
      o = s
        ? "二十四首诗词里的字与意，你都找到了。放飞纸鸢，带着满册诗印回到今天！"
        : a
          ? "你收齐了唐宋元明清的二十四枚诗印！还想再试试诗意挑战吗？"
          : "每补全一处诗句，就能收获一枚诗印。继续出发，去看看还没走过的地方。",
      u = s ? 0 : a ? e + 24 : t;
    M(
      "end",
      "旅程小结",
      `<img class="detailPic" src="${k(h[a ? 23 : l].art)}" alt=""><h3>${s ? "诗词小达人" : a ? "二十四站，圆满归来" : "你已走过 " + n.seals.length + " 站"}</h3><p class="center">${o}</p><div class="totals"><span>${i("stamp")} 诗印 ${n.seals.length}/24</span><span>${i("star")} 诗意星 ${n.stars.length}/24</span></div>
 <div class="pair"><button class="minor" data-act="stamps">我的诗印</button><button class="primary" data-go="${u}">${s ? "再游一次" : a ? "挑战诗意" : "继续穿越"} ${i("arrow")}</button></div><button class="link" data-act="retrylist">再练一练（${n.retry.length}）</button>`,
    );
    a && ft(v.querySelector(".totals"), 28);
  }
  function Pt() {
    M(
      "help",
      "穿越小指南",
      `<div class="how"><p><b>一、找回诗句</b>　古卷把你送到了诗人的身边。看一看图，从四个选项中选出空缺的字词，答对就能收集这一站的诗印。</p>
 <p><b>二、听一听</b>　想不起来可以打开锦囊，或点“听古诗”。朗读时，点任意一句可以从那里开始听。右上角的声音按钮只控制游戏音效。</p>
 <p><b>三、挑战诗意</b>　答对填空后，可以直接到下一站，也可以再答一道诗意题，赢一颗诗意星。</p>
 <p><b>四、重走诗路</b>　从地图选关，或在“再练”里找回答错、用过提示的题。进度保存在当前浏览器里。</p></div>
 <p class="note">故事和插画为诗词情境创作，诗人相遇和穿越情节是想象。共四卷，二十四站。</p>
 <button class="primary wide" data-act="close">继续穿越</button>`,
    );
  }
  function Yt() {
    M(
      "zoom",
      y().name,
      `<img class="big" alt="${y().name}" src="${k(y().art)}"><p class="center">${y().story}</p>`,
    );
  }
  let j = 0,
    F = -1,
    T = null;
  const yt = (t) => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  function bt() {
    j++;
    T = null;
    c.pause();
    F = -1;
  }
  function D() {
    m === "read" &&
      ((getById("play").innerHTML = i(c.paused ? "play" : "pause")),
      getById("play").setAttribute("aria-label", c.paused ? "继续朗读" : "暂停朗读"));
  }
  function z() {
    if (m !== "read" || F < 0) return;
    const t = h[F],
      e = c.currentTime || 0,
      a = t.times.filter((s) => s <= e + 0.045).length - 1;
    getById("verses")
      .querySelectorAll("button")
      .forEach((s, o) => s.classList.toggle("now", a === o));
    (document.activeElement !== getById("seek") || !getById("seek").matches(":active")) &&
      (getById("seek").value = Math.round((e * 1e3) / t.length));
    getById("pos").textContent = yt(e);
  }
  function G() {
    const t = ++j;
    c.playbackRate = n.speed;
    c.play().catch((e) => {
      t === j && m === "read" && e.name !== "AbortError" && (D(), S("点播放键再听一次吧"));
    });
  }
  function X(t) {
    c.readyState >= 1 ? ((c.currentTime = t), (T = null), z()) : (T = t);
  }
  c.onloadedmetadata = () => {
    F < 0 || (T !== null && X(T), (c.playbackRate = n.speed), z());
  };
  c.ontimeupdate = z;
  c.onplay = c.onpause = D;
  c.onended = () => {
    D();
    z();
  };
  function et(t) {
    const e = y();
    M(
      "read",
      "《" + e.title + "》",
      `<p class="author">${e.author}</p><div id="verses" class="${e.lines.length > 4 ? "lyrics" : ""}">${e.lines.map((a, s) => `<button data-line="${s}">${a}</button>`).join("")}</div>
 <div class="player"><button id="play" data-act="play" aria-label="播放朗读">${i("play")}</button><span id="pos">0:00</span><input id="seek" aria-label="朗读进度" type="range" min="0" max="1000" value="0"><span>${yt(e.length)}</span><button data-act="speed" id="speed" aria-label="切换语速">${n.speed}×</button></div>
 <p class="note">点诗句从这一句开始听，点倍速可调节语速。</p><button class="primary wide" data-act="close">返回旅程</button>`,
    );
    F = l;
    c.src = k(e.mp3);
    getById("seek").oninput = (a) => X((+a.target.value * e.length) / 1e3);
    t && G();
  }
  function Wt(t) {
    F < 0 || (X(y().times[t]), G());
  }
  const at = {
    map: () => mt(),
    stamps: Tt,
    close: W,
    retrylist: Vt,
    zoom: Yt,
    help: Pt,
    end: Ot,
    sound: () => {
      n.sound = !n.sound;
      Z();
      ct();
      n.sound ? N("tap") : A.pause();
      S(n.sound ? "游戏音效已开启" : "已关闭音效，仍可听诗");
    },
    hint: () => {
      x || (N("tap"), pt(), Y("锦囊 · " + lt(), "hinted"));
    },
    read: () => et(true),
    text: () => et(false),
    play: () => {
      c.paused ? G() : c.pause();
    },
    speed: () => {
      n.speed = n.speed === 1 ? 0.8 : n.speed === 0.8 ? 1.2 : 1;
      c.playbackRate = n.speed;
      getById("speed").textContent = n.speed + "×";
      Z();
    },
    again: () => g(l, d, true),
    next: () => {
      x && O === "next" && g(l + 1, false, true);
    },
    bonus: () => g(l, true, true),
    rebonus: () => g(l, true, true),
  };
  document.addEventListener("click", (t) => {
    const e = t.target.closest("button");
    if (!e || e.disabled || (m && !v.contains(e))) return;
    const a = e.dataset;
    a.ans != null
      ? Nt(e)
      : a.volume != null
        ? mt(+a.volume)
        : a.go != null
          ? g(+a.go % 24, +a.go >= 24, true)
          : a.detail != null
            ? Ct(+a.detail)
            : a.line != null
              ? Wt(+a.line)
              : a.act && at[a.act] && at[a.act]();
  });
  P.addEventListener("click", (t) => {
    t.target === P && W();
  });
  document.addEventListener("keydown", (t) => {
    var e;
    if (m) {
      if (t.key === "Escape") {
        W();
        return;
      }
      if (t.key === "Tab") {
        const a = v.querySelectorAll("button,input"),
          s = a[0],
          o = a[a.length - 1];
        t.shiftKey && [v, s].includes(document.activeElement)
          ? (t.preventDefault(), o.focus())
          : !t.shiftKey && document.activeElement === o && (t.preventDefault(), s.focus());
      }
    } else
      !t.repeat &&
        !t.ctrlKey &&
        !t.metaKey &&
        !t.altKey &&
        /^[1-4]$/.test(t.key) &&
        ((e = L.querySelectorAll(".choice")[Number(t.key) - 1]) == null || e.click());
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (c.pause(), A.pause());
  });
  ct();
  g();
  q || S("当前浏览器不能保存进度");
})();
