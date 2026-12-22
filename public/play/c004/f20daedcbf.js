(() => {
  const x = [
      [
        [
          "。",
          "句号",
          "一句话平静地说完了，就用句号收尾。",
          "小火车到站了。",
          "像一个空心的小圆圈，写在左下方。",
        ],
        [
          "？",
          "问号",
          "用疑问的语气提出问题，句末用问号。",
          "你想坐摩天轮吗？",
          "看看说话的人是不是在提问。",
        ],
        [
          "！",
          "感叹号",
          "表示强烈的感情或语气，句末用感叹号。",
          "这里的夜景真美啊！",
          "惊喜、赞叹、大声呼喊时都可能用到它。",
        ],
        [
          "，",
          "逗号",
          "一句话还没说完，中间需要停顿时，常用逗号。",
          "下了小火车，我们去看花。",
          "像一颗带着小尾巴的豆子，停一下再往下读。",
        ],
        [
          "、",
          "顿号",
          "把几个并列的词语排在一起，词语之间常用顿号。",
          "篮子里有苹果、梨和桃子。",
          "斜斜的一小点，常用来隔开同一类事物。",
        ],
        [
          "：",
          "冒号",
          "提示下面要说的话，或引出列举的内容。",
          "我带了三样东西：水、面包和雨伞。",
          "上下两点竖着站，后面还有具体内容。",
        ],
        [
          "“”",
          "双引号",
          "直接引用别人说的话，要把原话放在一对引号里。",
          "妈妈说：“我们出发吧！”",
          "前后成对。完整的原话独立成句时，句末点号放在后引号里面。",
        ],
        [
          "《》",
          "书名号",
          "标明书、文章、电影等作品的名称。",
          "我最喜欢读《小王子》。",
          "像两对小尖角，开口朝着作品名。",
        ],
        [
          "；",
          "分号",
          "在两个或几个并列的分句之间，可以用分号隔开。",
          "山上，松树挺立；山下，小溪流淌。",
          "并列的分句里已经有了逗号，用分号能分清层次。",
        ],
        [
          "……",
          "省略号",
          "表示列举还没完，或者话没有说完。",
          "天上有白云、风筝、气球……",
          "六个点排在中间，占两个字的位置。",
        ],
        [
          "——",
          "破折号",
          "可以引出对前面内容的解释，也能表示声音拉长。",
          "这是我的新伙伴——小白兔。",
          "一条长横线，占两个字的位置，中间不断开。",
        ],
        [
          "（）",
          "括号",
          "补充说明句子里的某个词语，可以用括号把说明括起来。",
          "我的弟弟（六岁）喜欢画画。",
          "读一读，去掉括号里的补充说明，句子仍然通顺。",
        ],
      ],
      [
        ["游乐园今天开门了。", "在平静地告诉大家一件事。"],
        ["你最喜欢哪个项目？", "“哪个”说明说话人在询问选择。"],
        ["哇，摩天轮真高啊！", "“哇”和“真高啊”表达了强烈的惊叹。"],
        ["小兔买了一张车票。", "在讲小兔买车票这件事。"],
        ["我们可以上车了吗？", "“吗”提示这句话是在发问。"],
        ["太好了，我们出发啦！", "从“太好了”能听出兴奋的心情。"],
        ["是谁吹响了口哨？", "想知道吹口哨的人是谁。"],
        ["快看，好大一座城堡！", "说话人兴奋地请大家看城堡。"],
        ["小河上有一座石桥。", "平静地介绍小河上的石桥。"],
        ["气球飞到哪里去了？", "“哪里”是在问地点。"],
        ["这朵花多么漂亮啊！", "“多么漂亮啊”是强烈的赞美。"],
        ["姐姐坐在窗边看书。", "在叙述姐姐正在做的事。"],
        ["别碰，杯子很烫！", "短促有力的声音在提醒大家注意。"],
        ["晚会几点开始？", "说话人想知道开始的时间。"],
        ["同学们排好了队。", "说明排队这件事已经完成。"],
        ["你选红色还是蓝色？", "“还是”连接两个选项，想让对方回答。"],
        ["我们终于赢啦！", "“终于”和“啦”表达胜利后的兴奋。"],
        ["我把照片放进了相册。", "在平静地讲照片放在了哪里。"],
        ["我不知道他住在哪儿。", "虽然有“哪儿”，说话人只是在陈述自己不知道。"],
        ["难道这不是你的书吗？", "反问也有疑问语气，句末用问号。"],
        ["啊，小心脚下的台阶！", "带着急切的语气提醒对方。"],
        ["老师告诉我怎样种花。", "在叙述老师教了什么，没有直接发问。"],
        ["谁不喜欢快乐的节日呢？", "这是反问，用提问的方式表达喜欢。"],
        ["这次旅行多么难忘啊！", "“多么难忘啊”表达强烈的感受。"],
        ["你也来参加比赛吗？", "直接询问对方是否参赛。"],
        ["我也来参加比赛了。", "平静地说明自己参加了比赛。"],
        ["太棒了，你也来啦！", "感叹对方到来，表达惊喜。"],
        ["哪一站可以换车？", "在询问车站的名字。"],
        ["我知道哪一站可以换车。", "说话人是在告诉别人自己知道答案。"],
        ["好险啊，差一点就迟到了！", "一句感叹里藏着紧张和庆幸。"],
      ],
      [
        ["小松鼠住在树洞里|", 0, "平静地说明小松鼠住在哪里。", 1, 2],
        ["你会用树叶做书签吗|", 1, "说话人期待一个回答。", 2, 0],
        ["哇，这个南瓜可真大呀|", 2, "看到大南瓜时发出强烈的赞叹。", 0, 1],
        ["王老师今天带我们去哪里参观|", 1, "直接询问参观的地点。", 0, 3],
        ["弟弟每天给小花浇水|", 0, "在陈述弟弟的小习惯。", 1, 3],
        ["加油，加油，快冲过终点线呀|", 2, "赛场上用力呐喊，语气很强烈。", 1, 3],
        ["天一亮|小鸟就唱起了歌。", 3, "“天一亮”和后面的内容连在一起，中间稍作停顿。", 4, 0],
        ["文具盒里有铅笔|橡皮和尺子。", 4, "铅笔、橡皮、尺子是并列的文具名称。", 0, 5],
        ["如果明天不下雨|我们就去野餐。", 3, "“如果……就……”连成一句话，条件和结果之间可以停顿。", 4, 1],
        ["我带了三种水果|香蕉、橙子和梨。", 5, "先总说三种水果，再引出具体的名称。", 4, 1],
        ["春|夏、秋、冬，四季各有各的美。", 4, "这里在依次列出四个季节。", 5, 0],
        ["集合时，老师大声说|“请大家排好队！”", 5, "“老师大声说”在前面，提示后面的原话。", 3, 4],
        ["我向同学推荐一本书，叫|小鲤鱼跳龙门|。", 7, "标出一本书的名字。", 6, 11],
        ["小熊问：|谁送我一罐蜂蜜呀？|", 6, "小熊说的原话要用一对双引号括起来。", 7, 11],
        ["我的小猫|两个月大|特别爱睡觉。", 11, "年龄是对小猫的补充说明。", 7, 6],
        ["我们今天学习了课文|荷花|。", 7, "课文的题目也要用书名号。", 11, 6],
        ["|请慢走！|小兔挥了挥手。", 6, "前半句是小兔说的原话，感叹号也在引号里。", 7, 11],
        ["小华的家乡|浙江杭州|有美丽的西湖。", 11, "地名在这里补充说明家乡的位置。", 6, 7],
        ["花坛里有月季、百合、菊花|", 9, "花的种类很多，这里想表示还没列举完。", 2, 4],
        ["“呜|”小火车拉长了汽笛声。", 10, "一条长横线用来表示声音的延长。", 5, 4],
        ["白天，太阳照着大地|夜晚，月亮陪着星星。", 8, "白天和夜晚两幅画面并列，分句内部已有逗号。", 4, 5],
        ["我最好的朋友|小安，今天搬家了。", 10, "“小安”解释了前面说的朋友是谁。", 4, 8],
        ["“我还想说|”她的话没说完，铃就响了。", 9, "后面的话被铃声打断了。", 5, 0],
        ["这里，孩子们在唱歌|那里，老人们在打拳。", 8, "两处场景并列，各自内部已经有停顿。", 5, 4],
        ["他想知道小兔为什么会迟到|", 0, "这是在叙述他的想法，整句话没有向别人发问。", 1, 4],
        ["你是想看表演，还是去坐小火车|", 1, "提出两个选项，请对方作出选择。", 0, 3],
        ["“别跑|”妈妈急得大喊。", 2, "妈妈大声制止，语气急切。", 1, 3],
        ["“明天，”老师说|“我们到湖边写生。”", 3, "说话人的提示语插在同一句话中间，后面用逗号。", 5, 4],
        ["有三位同学报名|小宁、小雨和小川。", 5, "冒号引出三位同学的名字。", 8, 4],
        ["溪水清清的，能看见水底的石子|小鱼和水草。", 4, "石子、小鱼和水草是列举出来的三样东西。", 8, 5],
        ["“你读过|西游记|吗？”哥哥问。", 7, "这是一部作品的名字，即使在对话中也要用书名号。", 6, 11],
        ["面对大家，小鹿说：|谢谢你们的帮助！|", 6, "标出小鹿亲口说出的完整句子。", 7, 11],
        ["运动会将在六月一日|星期一|举行。", 11, "星期几是对日期的补充说明。", 7, 6],
        ["春天，果树开花了|秋天，果子成熟了。", 8, "两个季节的景象相互对照，分句中已有逗号。", 4, 5],
        ["游乐园里有旋转木马、摩天轮、碰碰车|", 9, "只说出一部分项目，还想留给大家接着数。", 4, 1],
        ["我来到今天的最后一站|星光城堡。", 10, "最后一站是哪儿？后面的名字用来解释前面的词语。", 4, 8],
      ],
      [
        ["清早，我背上了书包|我和小雨一起上学。", 0, 1, "第一句话平静地交代动作，没有在提问。", 4],
        ["小猫不见了。它会躲在哪里呢|", 1, 0, "后一句想知道小猫的位置，是个问句。", 3],
        ["风筝飞上了天。哇，飞得可真高啊|", 2, 1, "“哇”和“可真高啊”表达惊叹。", 4],
        ["下课了。大家有的跳绳，有的踢球|", 0, 4, "一句平静的叙述说完了。", 1],
        ["我打开书包，拿出课本。你带书了吗|", 1, 4, "“你带书了吗”是向对方提问。", 3],
        ["球进了！我们赢啦|全场都在欢呼。", 2, 4, "“我们赢啦”是兴奋的欢呼声。", 1],
        ["春天来了。公园里有桃花|梨花和杏花。", 4, 5, "这里并列列出三种花，桃花并不包含梨花和杏花。", 8],
        ["雨停了。推开窗户|我闻到了花香。", 3, 4, "前后是两个相连的动作，中间需要短暂停顿。", 5],
        ["小兔站了起来，大声说|“让我来！”", 5, 4, "“大声说”在前面，后面紧跟着小兔说的原话。", 8],
        ["我爱画画。只要有空|我就拿出画笔。", 3, 4, "“只要”和“就”连成一句话，中间用逗号停顿。", 1],
        ["书架上有三类书|故事书、漫画书和科普书。", 5, 4, "先说总数，再列出具体的三类书。", 1],
        ["音乐会开始了。小羊|小兔、小鹿一起上台了。", 4, 1, "三个并列的名字之间用顿号。", 5],
        ["爸爸说：“今天去郊游。”我问：“要带水吗|”", 1, 4, "我在询问是否需要带水，问号要写在后引号里面。", 3],
        ["“天黑了，”妈妈说|“我们回家吧。”", 3, 5, "提示语在一句话的中间，“说”后面用逗号。", 4],
        ["天亮了。东边，太阳升起|西边，月亮隐去。", 8, 4, "东西两处景象并列，分句内已经有逗号。", 5],
        ["“叮|”清脆的铃声拖得长长的。", 10, 4, "这里特意把铃声拉长，破折号能表现出来。", 5],
        ["“我本来想|”他没说完，就低下了头。", 9, 5, "话只说到一半，用六个点表示没说完。", 0],
        [
          "大家都知道他去了哪里|只有我还没听说。",
          0,
          1,
          "有“哪里”也要看整句话。第一句是在陈述大家都知道。",
          4,
        ],
      ],
    ],
    F = [
      "./art/daf248d7ae.webp",
      "./art/17ebad9adf.webp",
      "./art/7643468d04.webp",
      "./art/9bd02b4848.webp",
      "./art/9991db8446.webp",
      "./art/5cd0ea5cd2.webp",
      "./art/2fc89f22ee.webp",
      "./art/9a29402fac.webp",
    ],
    ki = [
      "./audio/n01.mp3",
      "./audio/e01.mp3",
      "./audio/n02.mp3",
      "./audio/e02.mp3",
      "./audio/n03.mp3",
      "./audio/e03.mp3",
      "./audio/n04.mp3",
      "./audio/e04.mp3",
      "./audio/n05.mp3",
      "./audio/e05.mp3",
      "./audio/n06.mp3",
      "./audio/e06.mp3",
      "./audio/n07.mp3",
      "./audio/e07.mp3",
      "./audio/n08.mp3",
      "./audio/e08.mp3",
      "./audio/n09.mp3",
      "./audio/e09.mp3",
      "./audio/n10.mp3",
      "./audio/e10.mp3",
      "./audio/n11.mp3",
      "./audio/e11.mp3",
      "./audio/n12.mp3",
      "./audio/e12.mp3",
      "./audio/q01.mp3",
      "./audio/q02.mp3",
      "./audio/q03.mp3",
      "./audio/q04.mp3",
      "./audio/q05.mp3",
      "./audio/q06.mp3",
      "./audio/q07.mp3",
      "./audio/q08.mp3",
      "./audio/q09.mp3",
      "./audio/q10.mp3",
      "./audio/q11.mp3",
      "./audio/q12.mp3",
      "./audio/q13.mp3",
      "./audio/q14.mp3",
      "./audio/q15.mp3",
      "./audio/q16.mp3",
      "./audio/q17.mp3",
      "./audio/q18.mp3",
      "./audio/q19.mp3",
      "./audio/q20.mp3",
      "./audio/q21.mp3",
      "./audio/q22.mp3",
      "./audio/q23.mp3",
      "./audio/q24.mp3",
      "./audio/q25.mp3",
      "./audio/q26.mp3",
      "./audio/q27.mp3",
      "./audio/q28.mp3",
      "./audio/q29.mp3",
      "./audio/q30.mp3",
    ],
    ji = {
      tap: "./audio/fx/tap.mp3",
      star: "./audio/fx/star.mp3",
      sail: "./audio/fx/sail.mp3",
      retry: "./audio/fx/retry.mp3",
      crown: "./audio/fx/crown.mp3",
      shore: "./audio/fx/shore.mp3",
    },
    [L, $i, Ti, Pi] = x,
    t = (i) => document.querySelector(i),
    $ = t("main"),
    fi = t("header"),
    ei = t("#park"),
    d = t("dialog"),
    bi = {
      star: '<path fill="#ffcb25" stroke="#ee8c14" d="M10.6 3a1.55 1.55 0 0 1 2.8 0l2.1 4.55 5.1.65a1.55 1.55 0 0 1 .9 2.65l-3.8 3.6.95 5.1a1.55 1.55 0 0 1-2.3 1.58L12 18.65l-4.35 2.48a1.55 1.55 0 0 1-2.3-1.58l.95-5.1-3.8-3.6a1.55 1.55 0 0 1 .9-2.65l5.1-.65Z"/><path stroke="white" d="m11 8 1-2"/>',
      volume:
        '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
      silent: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
      fs: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
      shrink: '<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.8 2.8 0 1 1 4.2 2.5Q12 12.6 12 14m0 3v.1"/>',
      back: '<path d="m14 5-7 7 7 7"/>',
      next: '<path d="m10 5 7 7-7 7"/>',
      close: '<path d="m6 6 12 12m0-12L6 18"/>',
      ok: '<path d="m4 12 5 5L20 6" stroke-width="3.4"/>',
      book: '<g transform="rotate(-10 12 12)" stroke="#9450d5"><rect x="4" y="2" width="16" height="20" rx="3" fill="#bb83ff"/><path d="M20 18H7a2 2 0 0 0 0 4h13Z" fill="#fff"/><path fill="#ffeb85" stroke="#fff4bd" d="m12 5 1.1 2.7 3 .2-2.2 2 .6 3L12 11.3l-2.5 1.6.6-3-2.2-2 3-.2Z"/></g>',
      pencil:
        '<g transform="rotate(9 12 12)" stroke="#dc782a"><rect width="15" height="19" x="4" y="3" rx="3" fill="#ffbb3c"/><path stroke="#fff" d="M8 8h6m-6 4h4"/><path d="m11 20 1-5 7-8 4 3-8 9Z" fill="#ff796a" stroke="#b65139"/></g>',
      trophy:
        '<path d="M6 6H2q1 8 6 7m10-7h4q-1 8-6 7M12 15v5m-4 1h8" stroke="#df8622"/><path fill="#ffce29" stroke="#df8622" d="M5 3h14q0 13-7 13T5 3Z"/><path d="M8 6q0 3 1 4" stroke="white"/>',
      loop: '<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
      flag: '<path d="M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',
    };
  function r(i) {
    return `<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${bi[i]}</svg>`;
  }
  function g(i, e = "") {
    return `<img class="${e}" alt="" src="${F[i]}" draggable="false">`;
  }
  function a(i, e, n = "", l = "", s = "") {
    return `<button type="button" class="${n}" data-do="${i}" ${l ? `aria-label="${l}" title="${l}"` : ""} ${s}>${e}</button>`;
  }
  function f(i, e, n) {
    return a(i, r(e), "circle", n);
  }
  const si = "xl.park.punctuation.1";
  let p = {
      got: {},
      miss: {},
      cup: 0,
      sound: true,
    },
    ni = false;
  try {
    const i = JSON.parse(localStorage.getItem(si));
    i && i.got && i.miss && (p = i);
  } catch {}
  function Z() {
    try {
      localStorage.setItem(si, JSON.stringify(p));
    } catch {
      ni || ((ni = true), S("浏览器限制了存储，本次进度仅在当前页面保留"));
    }
  }
  const h = ["标点摩天轮", "听音小火车", "气球填空", "改错碰碰车", "城堡挑战赛", "错题本"],
    V = [
      [],
      ["进站啦", "窗外的风景", "听听谁在喊", "想一想再答", "相似的句子"],
      ["给句子收尾", "中间停一停", "成对好伙伴", "停顿有层次", "语气小侦探", "标点大集合"],
      ["句末小侦探", "寻找小停顿", "标点巡逻队"],
    ],
    ti = [
      "点摩天轮上的标点，听名称和例句。学完一个，点“我记住了”领星星。",
      "听一句话，选出适合的句末标点。听不清可以重听，也可以查看文字。",
      "看清句子，选择合适的标点气球。一对标点可以一次填入两处。",
      "每段话里都有一处用错的标点。先找出它，再选正确的标点换上。",
      "从三个练习项目中各抽三道题，答完九题就能拿到城堡印章。",
    ],
    v = (i) =>
      Array.from(
        {
          length: i,
        },
        (e, n) => n,
      ),
    z = (i) => v(x[i].length).map((e) => i + "-" + e),
    Y = (i) => (i === 4 ? p.cup : z(i).filter((e) => p.got[e]).length),
    H = (i) => (i === 4 ? 9 : x[i].length),
    W = (i) => Y(i) === H(i),
    ui = () => v(4).reduce((i, e) => i + Y(e), 0),
    O = () => Object.keys(p.miss),
    R = ["#239cf2", "#ff7940", "#ff5989", "#9065f6", "#f8a512"],
    Ci = ["#1165c8", "#d8421d", "#d32968", "#6744c8", "#df7115"],
    J = (i) => `--coat:${R[i]};--edge:${Ci[i]}`;
  let ri = -1,
    I = null,
    q = 0,
    oi,
    K = new Audio(),
    M = new Audio();
  function w() {
    var i;
    M.pause();
    (i = t(".voicing")) == null || i.classList.remove("voicing");
  }
  function k(i) {
    p.sound && ((K.src = ji[i]), (K.volume = 0.49), K.play().catch(() => {}));
  }
  function li(i, e) {
    w();
    M.src = ki[i];
    e.classList.add("voicing");
    const n = () => e.classList.remove("voicing");
    M.onended = n;
    M.play().catch((l) => {
      n();
      l.name !== "AbortError" && S("这段录音暂时无法播放，请查看文字");
    });
  }
  const y = t("#tip");
  function S(i) {
    clearTimeout(oi);
    d.open ? d.append(y) : document.body.append(y);
    y.textContent = i;
    y.classList.add("show");
    oi = setTimeout(() => y.classList.remove("show"), 2400);
  }
  function mi() {
    const i = t("#sparkles");
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (i.innerHTML = v(38)
        .map(
          (e) =>
            `<i style="left:${Math.random() * 100}%;background:${R[e % 5]};animation-delay:${Math.random() * 0.28}s;--drift:${Math.random() * 270 - 135}px"></i>`,
        )
        .join(""));
  }
  function D() {
    const i = document.fullscreenEnabled;
    fi.innerHTML =
      (ri === -1 ? "" : a("map", r("back") + "地图", "pill back", "返回游园地图")) +
      a("book", r("star") + `<b>${ui()}</b><small>/ 96</small>`, "pill stars", "我的星星与游园手册") +
      `<div class="tools">${f("sound", p.sound ? "volume" : "silent", p.sound ? "关闭游戏音效" : "开启游戏音效")}${f("help", "help", "玩法说明")}${i ? f("fs", document.fullscreenElement ? "shrink" : "fs", document.fullscreenElement ? "退出全屏" : "全屏展示") : ""}</div>`;
  }
  function T(i) {
    w();
    d.open && d.close();
    ri = i;
    ei.className = i === -1 ? "home" : "inside";
    ei.style.cssText = J(i >= 0 && i < 5 ? i : 0);
    D();
    window.scrollTo(0, 0);
  }
  function G() {
    T(-1);
    I = null;
    const i = Array.from("标点符号游乐园")
      .map(
        (e, n) =>
          `<span style="--i:${[5, 0, -4, -5, -4, 0, 5][n]};--color:${["#1687ef", "#1b9dee", "#1687ef", "#1687ef", "#ff8a13", "#ff6547", "#ff7c1b"][n]}">${e}</span>`,
      )
      .join("");
    $.innerHTML = `<div class="brand"><h1 aria-label="标点符号游乐园">${i}</h1><div class="slogan">点一点游乐设施，收集 5 枚印章</div></div>
 <div class="grounds">${v(5)
   .map((e) =>
     a(
       "enter:" + e,
       g(e) +
         `<span class="sign">${h[e]}</span><span class="tag">${W(e) ? r("ok") + "已盖章" : e === 4 ? "随机 9 题" : Y(e) + " / " + H(e)}</span>`,
       "ride r" + e,
       h[e],
       'style="' + J(e) + '"',
     ),
   )
   .join("")}</div>
 <div class="dock">${a("book", r("book") + "游园手册", "pill")}${a("help", g(5), "guide", "小兔教我玩")}${a("review", r("pencil") + "错题本" + (O().length ? `<em>${O().length}</em>` : ""), "pill")}</div>`;
    document.querySelectorAll(".brand h1 span").forEach((e) => (e.dataset.s = e.textContent));
  }
  function b(i, e) {
    w();
    d.className = "";
    d.innerHTML = `<div class="dialogHead"><h2 id="dialogTitle">${i}</h2>${f("close", "close", "关闭")}</div><div class="dialogBody">${e}</div>`;
    d.open || d.showModal();
    d.scrollTop = 0;
  }
  function qi() {
    b(
      "小兔教你玩",
      `<div class="how">${ti.map((i, e) => a("enter:" + e, g(e) + `<span><b>${h[e]}</b>${i}</span>` + r("next"))).join("")}</div>
 <p class="note">每学会一个标点或答对一道新题，都能得到一颗星。答错的题会收入错题本，在错题本里独立答对就能移出。音效开关不影响主动点读。</p>`,
    );
  }
  function Si() {
    const i = v(5).filter(W).length;
    b(
      "我的游园手册",
      `<div class="stat">${r("star")} ${ui()} / 96 颗星 <span></span> ${r("trophy")} ${i} / 5 枚印章</div><div class="how seals">${v(
        5,
      )
        .map((e) =>
          a(
            "enter:" + e,
            g(e) +
              `<span><b>${h[e]}</b><progress max="${H(e)}" value="${Y(e)}"></progress> ${Y(e)}/${H(e)}</span>` +
              (W(e) ? "<strong>已盖章</strong>" : r("next")),
          ),
        )
        .join("")}</div>
 ${i === 5 ? a("award", r("trophy") + "领取游园奖状", "primary wide") : '<p class="note">完成每个项目就能盖章。集齐 5 枚印章，领取专属游园奖状。进度保存在本机浏览器中。</p>'}
 <div class="bottomRow">${a("review", "错题本（" + O().length + "）", "link")}${a("confirm", "重置进度", "link minor")}</div>`,
    );
  }
  function wi(i) {
    const e = V[i];
    b(
      h[i],
      `<div class="intro">${g(i)}<p>${ti[i]}</p></div><div class="how routes">${e
        .map((n, l) => {
          const s = z(i)
            .slice(6 * l, 6 * l + 6)
            .filter((o) => p.got[o]).length;
          return a(
            "trip:" + i + "," + l,
            `<em>${l + 1}</em><b>${n}</b><span>${s === 6 ? r("ok") : s + "/6"}</span>` + r("next"),
          );
        })
        .join("")}</div>`,
    );
  }
  function yi(i) {
    i === 0
      ? Zi(
          Math.max(
            0,
            z(0).findIndex((e) => !p.got[e]),
          ),
        )
      : i === 4
        ? di()
        : wi(i);
  }
  function pi() {
    if (!O().length)
      return b(
        "错题本",
        `<div class="blank">${g(5)}<h3>暂时没有错题</h3><p>遇到难题时，我会自动帮你记在这里。</p>${a("map", "去游园", "primary")}</div>`,
      );
    b(
      "错题本",
      `<p class="note">共 ${O().length} 道。每次最多练 6 道，第一次就答对的题会自动移出。</p><div class="how routes">${[
        1, 2, 3,
      ]
        .map((i) => {
          const e = O().filter((n) => n.startsWith(i + "-")).length;
          return e ? a("redo:" + i, g(i) + `<b>${h[i]}</b><span>${e} 道</span>` + r("next")) : "";
        })
        .join("")}</div>${a("redo:0", "开始复习", "primary wide")}`,
    );
  }
  const Ki = [
    '<circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" stroke-width="5.4"/>',
    '<path d="M14 16C14 3 36 3 35 16c0 8-11 6-11 14" stroke="currentColor" stroke-width="6.4" stroke-linecap="round" fill="none"/><circle cx="24" cy="40" r="3.9"/>',
    '<path d="M20 9Q20 5 24 5T28 9L27 27Q27 31 24 31T21 27Z"/><circle cx="24" cy="39" r="4.2"/>',
    '<path d="M16 37Q25 32 24 26a8 8 0 1 1 8-8Q36 33 18 40Z"/>',
    '<path d="M15 14Q29 18 35 29Q37 34 33 36T26 33Q21 24 12 17Z"/>',
    '<circle cx="24" cy="14" r="5.4"/><circle cx="24" cy="34" r="5.4"/>',
    '<path d="M11 11Q1 16 2 27a5 5 0 1 0 5-5q0-4 6-9Z M22 11Q12 16 13 27a5 5 0 1 0 5-5q0-4 6-9Z M37 36q10-5 9-16a5 5 0 1 0-5 5q0 4-6 9Z M26 36q10-5 9-16a5 5 0 1 0-5 5q0 4-6 9Z"/>',
    '<path d="M11 9 3 24l8 15M19 9l-8 15 8 15M29 9l8 15-8 15M37 9l8 15-8 15" stroke="currentColor" stroke-width="4.1" fill="none"/>',
    '<circle cx="24" cy="12" r="5.4"/><path d="M18 40Q25 36 24 32a6 6 0 1 1 6-6Q33 38 20 43Z"/>',
    v(6)
      .map((i) => `<circle cx="${4 + i * 8}" cy="24" r="2.7"/>`)
      .join(""),
    '<rect x="1" y="21.6" width="46" height="4.8" rx="1"/>',
    '<path d="M16 7Q1 24 16 41M32 7Q47 24 32 41" stroke="currentColor" stroke-width="5.2" stroke-linecap="round" fill="none"/>',
  ];
  function P(i) {
    return `<svg class="glyph" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">${Ki[i]}</svg>`;
  }
  function Ii(i) {
    return i !== "……" && i !== "——" ? i : `<span class="longMark">${i}${P(i === "……" ? 9 : 10)}</span>`;
  }
  let B = 0;
  function ci(i, e, n = "") {
    return `<div class="sceneHead"><h1>${h[i]}</h1><b>${e}</b>${n}</div>`;
  }
  function Zi(i) {
    T(0);
    I = null;
    B = 0;
    q = 0;
    $.innerHTML =
      ci(0, "点吊舱，认标点") +
      `<div class="lesson">
 <div class="wheel"><div class="feet"></div><div class="rotor"><div class="ring"></div>
 ${L.map((e, n) => `<i style="--angle:${30 * n}deg"></i>`).join("")}
 ${L.map((e, n) => a("learn:" + n, P(n), "seat", e[1], 'style="--x:' + 50 * Math.sin((Math.PI * n) / 6) + "%;--y:" + -50 * Math.cos((Math.PI * n) / 6) + "%;" + J(n % 5) + '"')).join("")}
 </div><div class="hub">${g(5)}</div></div>
 <section class="paper" id="lessonCard" aria-live="polite"></section></div>`;
    _(i);
  }
  function _(i) {
    w();
    B += (((i - q + 18) % 12) - 6) * -30;
    t(".wheel").style.setProperty("--turn", B + "deg");
    q = i;
    document.querySelectorAll(".seat").forEach((m, u) => {
      m.classList.toggle("selected", u === i);
      m.classList.toggle("collected", !!p.got["0-" + u]);
      m.setAttribute("aria-pressed", String(u === i));
    });
    const [e, n, l, s, o] = L[i],
      c =
        i === 9 || i === 10
          ? s.replace(e, "<mark>" + Ii(e) + "</mark>")
          : s
              .split("")
              .map((m) => (e.includes(m) ? "<mark>" + m + "</mark>" : m))
              .join("");
    t("#lessonCard").innerHTML =
      `<div class="topic"><div class="token">${P(i)}</div><h2>${n}</h2>${f("say:" + i * 2, "volume", "读标点名称")}<small>${i + 1} / 12</small></div>
 <p class="rule">${l}</p>
 ${a("say:" + (i * 2 + 1), `<span>${c}</span>` + r("volume"), "example", "读例句，" + s)}
 <p class="memo">${r("star")}<span>${o}</span></p>
 <div class="arrows">${f("learn:" + ((i + 11) % 12), "back", "上一个标点")}${a("remember", p.got["0-" + i] ? r("ok") + (W(0) ? "已学会" : "学下一个") : r("star") + "我记住了", "primary")}${f("learn:" + ((i + 1) % 12), "next", "下一个标点")}</div>`;
  }
  function Yi() {
    const i = "0-" + q,
      e = !!p.got[i];
    if (((p.got[i] = 1), Z(), D(), W(0))) {
      Oi(0);
      return;
    }
    k(e ? "tap" : "star");
    e || S("记住了" + L[q][1] + "，星星 +1");
    _(
      v(12)
        .map((n) => (q + n + 1) % 12)
        .find((n) => !p.got["0-" + n]),
    );
  }
  function X(i) {
    const e = [...i];
    for (let n = e.length - 1; n > 0; n--) {
      const l = Math.floor(Math.random() * (n + 1));
      [e[n], e[l]] = [e[l], e[n]];
    }
    return e;
  }
  function ai(i, e) {
    ii(i, z(i).slice(e * 6, e * 6 + 6), e);
  }
  function di() {
    ii(4, X([1, 2, 3].flatMap((i) => X(z(i)).slice(0, 3))));
  }
  function Ji(i) {
    const e = O()
      .filter((n) => !i || n.startsWith(i + "-"))
      .slice(0, 6);
    if (!e.length) return pi();
    ii(5, e, i);
  }
  function ii(i, e, n = 0) {
    T(i);
    I = {
      m: i,
      list: e,
      n,
      pos: 0,
      score: 0,
      earned: 0,
      before: v(5).map(W),
    };
    Li();
  }
  function U(i, e, n) {
    let l = 0;
    const s = [6, 7, 11].includes(e) ? L[e][0].split("") : [L[e][0]];
    return i.replace(/\|/g, () =>
      n ? `<mark>${Ii(s[l++])}</mark>` : '<span class="gap" aria-label="空格"></span>',
    );
  }
  function zi(i) {
    const e = i.s.split("|");
    let n = 0;
    function l(o, c = false) {
      var C;
      const m = n++;
      c && (i.hit = m);
      let u = ((C = L.find(([N]) => N.includes(o))) == null ? undefined : C[1]) || o;
      return a("spot:" + m, o, "spot", u + "，第" + (m + 1) + "处");
    }
    const s = (o) => o.replace(/……|——|[。！？，、：；“”《》（）]/g, (c) => l(c));
    return s(e[0]) + l(L[i.wrong][0], true) + s(e[1]);
  }
  function Li() {
    w();
    const { m: i, n: e, list: n, pos: l } = I,
      s = n[l],
      [o, c] = s.split("-").map(Number),
      m = x[o][c],
      u = (I.q = {
        kind: o,
        i: c,
        id: s,
        done: false,
        errors: 0,
        selected: false,
        tried: {},
        heard: false,
      });
    o === 1
      ? ((u.s = m[0].slice(0, -1) + "|"),
        (u.a = L.findIndex(([j]) => j === m[0].slice(-1))),
        (u.why = m[1]),
        (u.options = [0, 1, 2]))
      : o === 2
        ? (([u.s, u.a, u.why] = m), (u.options = X([u.a, m[3], m[4]])))
        : (([u.s, u.a, u.wrong, u.why] = m), (u.options = X([u.a, u.wrong, m[4]])));
    const C = i === 4 || i === 5 ? h[o] : "第 " + (e + 1) + " 站 · " + V[i][e],
      N = i < 4 ? a("enter:" + i, "选关", "soft") : "",
      gi = n.map((j, A) => `<i class="${A < l ? "past" : A === l ? "now" : ""}"></i>`).join(""),
      hi = o === 1 ? "听语气，选出句末的标点" : o === 2 ? "选一个气球，补全句子" : "找一找，哪个标点用错了？";
    let Wi =
      o === 1
        ? `<div class="listen">${a("listen", r("volume") + "听一听", "primary listenBtn")}${a("show", "查看文字", "link")}</div><div class="line" hidden>${U(u.s, u.a, false)}</div>`
        : `<div class="line">${o === 2 ? U(u.s, u.a, false) : zi(u)}</div>`;
    $.innerHTML =
      ci(i, C, N) +
      `<section class="paper quiz type${o}" style="${J(o)}">
 <div class="track"><div class="road">${gi}${g(o, "vehicle")}</div><b>${l + 1} / ${n.length}</b></div>
 <h2 id="question">${hi}</h2>
 <div class="task">${Wi}</div>
 <div class="options" ${o === 3 ? "hidden" : ""}>${u.options.map((j, A) => a("choose:" + j, `<span class="ball">${P(j)}</span><b>${L[j][1]}</b>`, "option", L[j][1], 'style="' + J([0, 2, 3][A]) + '"')).join("")}</div>
 <div class="feedback" role="status"></div>
 <div class="action">${a("hint", r("star") + "给点提示", "soft hint")}</div></section>`;
    const Q = t(".vehicle");
    Q.style.left = (l * 100) / (n.length - 1) + "%";
    l > 0 &&
      Q.animate &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      Q.animate(
        [
          {
            transform: "translateX(-105%)",
          },
          {
            transform: "translateX(-50%)",
          },
        ],
        {
          duration: 500,
          easing: "ease-out",
        },
      );
    window.scrollTo(0, 0);
  }
  function E(i, e = "") {
    const n = t(".feedback");
    n.className = "feedback " + e;
    n.innerHTML = i;
  }
  function Di() {
    const i = I.q;
    i.kind === 1 && ((t(".line").hidden = false), (t('[data-do="show"]').hidden = true));
    E(r("star") + "<span>" + i.why + "</span>", "clue");
  }
  function vi(i) {
    const e = I.q;
    e.errors++;
    delete p.miss[e.id];
    p.miss[e.id] = 1;
    Z();
    k("retry");
    E("<span>" + i + "</span>", "oops");
  }
  function Ai(i, e) {
    const n = I.q;
    if (!(n.done || n.selected)) {
      if (i !== n.hit) {
        e.classList.add("shaken");
        setTimeout(() => e.classList.remove("shaken"), 500);
        vi("这里的标点用对了，再找一找。");
        return;
      }
      n.selected = true;
      e.classList.add("spotted");
      for (const l of document.querySelectorAll(".spot")) l.disabled = true;
      t(".options").hidden = false;
      t("#question").textContent = "找到了！换成哪个标点呢？";
      E("");
      k("sail");
    }
  }
  function Mi(i, e) {
    const { m: n, pos: l, list: s, q: o } = I;
    if (o.done || (o.kind === 3 && !o.selected)) return;
    if (o.kind === 1 && !o.heard && t(".line").hidden) {
      S("先点“听一听”，也可以查看文字");
      return;
    }
    if (i !== o.a) {
      e.disabled = true;
      e.classList.add("no");
      vi(
        o.errors ? "想一想，" + o.why : i === o.wrong ? "这是原来的标点，试试换一个。" : "再试一次。" + o.why,
      );
      return;
    }
    o.done = true;
    o.errors || (I.score++, n === 5 && delete p.miss[o.id]);
    const c = !p.got[o.id];
    c && I.earned++;
    p.got[o.id] = 1;
    n === 4 && (p.cup = Math.max(p.cup, l + 1));
    Z();
    D();
    k("star");
    t(".line").innerHTML = U(o.s, o.a, true);
    t(".line").hidden = false;
    o.kind === 1 && (t('[data-do="show"]').hidden = true);
    for (const m of document.querySelectorAll(".option")) m.disabled = true;
    e.classList.add("yes");
    t("#question").innerHTML =
      r("ok") + "答对啦！" + (c ? '<span class="gain">' + r("star") + " +1</span>" : "");
    t(".now").classList.add("past");
    E(`<span><b>${L[o.a][1]}　</b>${o.why}</span>`, "good");
    t(".action").innerHTML = a("next", (l + 1 === s.length ? "查看成绩" : "下一题") + r("next"), "primary");
    o.kind === 2 && mi();
    t(".action").getBoundingClientRect().bottom > innerHeight &&
      t(".action").scrollIntoView({
        block: "nearest",
      });
  }
  function Hi() {
    I != null && I.q.done && (++I.pos === I.list.length ? Oi(I.m) : Li());
  }
  function Oi(i) {
    T(i);
    mi();
    k("crown");
    const e = I,
      n = i === 0 ? [0] : v(5).filter((c) => W(c) && !e.before[c]),
      l = i === 0 ? "12 种标点全部学完啦！" : `本轮首次答对 <b>${e.score} / ${e.list.length}</b> 题`;
    let s =
      i === 0
        ? a("enter:1", "去听音小火车", "primary")
        : i < 4 && e.n + 1 < V[i].length
          ? a("trip:" + i + "," + (e.n + 1), "去下一站" + r("next"), "primary")
          : i === 5 && O().length
            ? a("review", "继续复习", "primary")
            : a("book", "查看游园手册", "primary");
    const o = i && i !== 5 ? a("replay", r("loop") + "再玩一次", "soft") : "";
    $.innerHTML = `<section class="paper result">${g(i === 5 ? 5 : i)}<h1>${i === 5 ? "复习完成！" : i === 4 ? "挑战成功！" : "太棒啦！"}</h1><p>${l}</p>
 ${i === 0 ? "" : `<p>${r("star")} 新收获 ${e.earned} 颗星</p>`}
 ${n.length ? `<div class="stamp">${r("trophy")} 获得${n.map((c) => "「" + h[c] + "」").join("")}印章</div>` : ""}
 ${O().length ? a("review", "错题本还有 " + O().length + " 道，去巩固", "link") : ""}
 <div class="arrows">${o}${s}</div>${a("map", "返回游园地图", "link minor")}</section>`;
  }
  function Xi() {
    if (!v(5).every(W)) return;
    b(
      "游园奖状",
      `<div class="awards"><label>获奖人 <input id="name" maxlength="10" placeholder="填写姓名（可选）" autocomplete="off"></label><canvas width="1200" height="880" hidden></canvas><img id="diploma" alt="标点小达人奖状" style="margin-top:14px;user-select:auto;-webkit-touch-callout:default"><p class="note">姓名只用于在本机绘制奖状。也可以长按上方奖状保存图片。</p>${a("save", "保存奖状", "primary wide")}</div>`,
    );
    const i = t("canvas"),
      e = i.getContext("2d"),
      n = () => {
        e.fillStyle = "#fffbea";
        e.fillRect(0, 0, 1200, 880);
        e.strokeStyle = "#f1ae26";
        e.lineWidth = 10;
        e.strokeRect(32, 32, 1136, 816);
        e.lineWidth = 2;
        e.strokeRect(49, 49, 1102, 782);
        for (let s = 0; s < 5; s++) {
          e.save();
          e.translate(150 + 225 * s, 650);
          e.fillStyle = R[s];
          e.beginPath();
          for (let o = 0; o < 10; o++) {
            const c = (o * Math.PI) / 5,
              m = o % 2 ? 22 : 43;
            e.lineTo(m * Math.sin(c), -m * Math.cos(c));
          }
          e.fill();
          e.restore();
        }
        function l(s, o, c, m = "#244e7d", u = 600, C = 1e3) {
          e.fillStyle = m;
          e.font = `bold ${c}px "Microsoft YaHei",sans-serif`;
          e.textAlign = "center";
          e.fillText(s, u, o, C);
        }
        l("标 点 符 号 游 乐 园", 140, 40, "#ce7926");
        l("标点小达人", 275, 100);
        l((t("#name").value.trim() || "小小探险家") + " 同学", 410, 57, "#c96822");
        l("认识了 12 种标点，完成了 84 道练习和城堡挑战", 500, 35);
        l("集齐五枚游园印章，特颁此状！", 558, 35);
        v(5).forEach((s) => l(h[s], 742, 26, "#355c91", 150 + 225 * s, 200));
        l(new Date().toLocaleDateString("zh-CN"), 815, 25, "#916634");
        t("#diploma").src = i.toDataURL("image/png");
      };
    t("#name").oninput = n;
    n();
  }
  const xi = {
    map: G,
    book: Si,
    help: qi,
    close: () => d.close(),
    review: pi,
    enter: yi,
    redo: Ji,
    award: Xi,
    sound: () => {
      p.sound = !p.sound;
      K.pause();
      Z();
      D();
      S(p.sound ? "游戏音效已开启" : "游戏音效已关闭，点读仍可使用");
      k("tap");
    },
    fs: async () => {
      try {
        await (document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen());
      } catch {
        S("此浏览器暂不支持全屏");
      }
    },
    confirm: () =>
      b(
        "重置进度",
        `<p>要清空这台设备上本游戏的星星、印章和错题吗？此操作无法撤销。</p><div class="arrows">${a("book", "保留进度", "primary")}${a("reset", "确认清空", "soft")}</div>`,
      ),
    reset: () => {
      p = {
        got: {},
        miss: {},
        cup: 0,
        sound: p.sound,
      };
      Z();
      G();
    },
    save: () => {
      const i = document.createElement("a");
      i.download = "标点小达人.png";
      i.href = t("#diploma").src;
      i.click();
    },
    learn: _,
    trip: ai,
    say: li,
    remember: Yi,
    spot: Ai,
    choose: Mi,
    hint: Di,
    next: Hi,
    show: () => {
      t(".line").hidden = false;
      t('[data-do="show"]').hidden = true;
    },
    listen: (i, e) => {
      I.q.heard = true;
      e.innerHTML = r("volume") + "再听一次";
      li(I.q.i + 24, e);
    },
    replay: () => (I.m === 4 ? di() : ai(I.m, I.n)),
  };
  document.addEventListener("click", (i) => {
    const e = i.target.closest("button[data-do]");
    if (!e || e.disabled) return;
    const [n, l] = e.dataset.do.split(":");
    ["enter", "trip", "redo"].includes(n)
      ? k("shore")
      : ["sound", "say", "listen", "choose", "spot", "remember", "next"].includes(n) || k("tap");
    const s = l ? l.split(",").map(Number) : [null];
    xi[n](...s, e);
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (w(), K.pause());
  });
  document.addEventListener("fullscreenchange", D);
  d.addEventListener("click", (i) => {
    if (i.target !== d) return;
    const e = d.getBoundingClientRect();
    (i.clientX < e.left || i.clientX > e.right || i.clientY < e.top || i.clientY > e.bottom) && d.close();
  });
  t("#scenery").innerHTML =
    `<picture><source media="(max-aspect-ratio: 4/5)" srcset="${F[7]}"><img src="${F[6]}" alt="" fetchpriority="high"></picture>`;
  G();
})();
