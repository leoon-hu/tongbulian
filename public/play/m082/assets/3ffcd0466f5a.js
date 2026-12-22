"use strict";

(() => {
  const getById = (e) => document.getElementById(e),
    k = [
      {
        title: "月台上的神秘箱",
        q: "哪只箱子里藏着星光车票？",
        clues: ["箱号比 12 大", "箱号比 20 小", "箱号的个位数字比 5 小"],
        opts: ["12号", "16号", "14号", "20号"],
        answer: 2,
        hint: "“比 12 大”不包括 12 本身。再看看每个箱号最右边的数字。",
        ex: "12 和 20 都在范围之外。16 的个位是 6，14 的个位是 4，只有 14 号符合三条线索。",
        voice: "det01",
        fail: ["12 号不满足“比 12 大”", "16 的个位是 6，比 5 大", "", "20 号不满足“比 20 小”"],
      },
      {
        title: "铃铛响了几声",
        q: "哪只箱子里传出了铃声？",
        clues: ["响了 2 轮，每轮一样多", "每轮比 3 声多，比 6 声少", "总声数和箱号相同，且不到 10"],
        opts: ["8号", "6号", "10号", "9号"],
        answer: 0,
        hint: "先找 3 和 6 中间的两个整数，再把每个数加两次。",
        ex: "每轮只能响 4 声或 5 声。两轮就是 8 声或 10 声，不到 10 声的只有 8 声。",
        voice: "det02",
        fail: ["", "6 声分两轮，每轮刚好 3 声", "10 声不满足“不到 10”", "9 声不能平均分成两轮"],
      },
      {
        title: "行李排排站",
        q: "哪只箱子属于列车长？",
        clues: ["箱号从左到右依次增大", "它不在两端", "紧挨它右边的是 9 号箱"],
        opts: ["3号", "5号", "7号", "9号"],
        answer: 2,
        hint: "在排好的队伍里找到 9 号。谁的右边紧挨着它？",
        ex: "从左到右是 3、5、7、9。去掉两端的 3 和 9，只有 7 号的右边紧挨着 9 号。",
        voice: "det03",
        fail: ["3 号在最左端", "5 号右边紧挨的是 7 号", "", "9 号在最右端"],
      },
      {
        title: "丢失的标签",
        q: "哪个箱号能补上标签的空位？",
        clues: ["标签从 2 号开始", "每次都加上同一个数", "前五个号是 2、5、8、空位、14"],
        opts: ["9号", "10号", "12号", "11号"],
        answer: 3,
        hint: "相邻两个标签相差多少？也可以从 14 往前推一步。",
        ex: "5 − 2 和 8 − 5 都是 3。8 ＋ 3 ＝ 11，再加 3 正好是 14。",
        voice: "det04",
        fail: ["9 和 8 只差 1，不是原来的间隔", "10 和 8 只差 2，再找找间隔", "12 和 8 差 4，再算一次", ""],
      },
      {
        title: "花园的钥匙",
        q: "花园钥匙放在哪只箱子里？",
        clues: ["箱号是一个两位数", "两个数字加起来是 9", "十位上的数比个位小 3"],
        opts: ["63号", "36号", "25号", "45号"],
        answer: 1,
        hint: "把十位和个位分开看。相加以后，还要比较谁大谁小。",
        ex: "25 的两个数字相加是 7。63 的十位更大，45 的两位只差 1。36 满足 3 ＋ 6 ＝ 9，6 − 3 ＝ 3。",
        voice: "det05",
        fail: ["63 的十位比个位大", "", "2 加 5 得 7，还不到 9", "4 和 5 只差 1"],
      },
      {
        title: "夜里的花香",
        q: "哪盆花最早散发香气？",
        clues: ["红花比紫花早", "金花比红花早", "青花比金花早"],
        opts: ["红花", "青花", "紫花", "金花"],
        answer: 1,
        hint: "把“比谁早”连起来，试着从最晚的紫花往前找。",
        ex: "从早到晚依次是青花、金花、红花、紫花，青花排在第一。",
        voice: "det06",
        fail: ["金花比红花更早", "", "红花比紫花更早", "还有一盆比金花更早"],
      },
      {
        title: "水壶的刻度",
        q: "哪盆花刚刚浇过水？",
        clues: ["壶里原有 20 杯水", "浇完这一盆，还剩 12 杯", "盆号就是这次用掉的杯数"],
        opts: ["12号", "6号", "10号", "8号"],
        answer: 3,
        hint: "把原有的水分成用掉的和剩下的两部分。",
        ex: "用原来的 20 杯减去剩下的 12 杯，20 − 12 ＝ 8。刚刚浇过的是 8 号。",
        voice: "det07",
        fail: ["12 杯是浇完后剩的", "用掉 6 杯会剩 14 杯", "用掉 10 杯会剩 10 杯", ""],
      },
      {
        title: "萤火虫来信",
        q: "萤火虫把信放在了哪盆花下？",
        clues: ["从左往右数，红、青、紫、金", "从红花向右跳 3 格，每格一盆", "再左跳 1 格，在落点放下信"],
        opts: ["红花", "青花", "紫花", "金花"],
        answer: 2,
        hint: "起点不算一步。用手指在四盆花上走一走。",
        ex: "从红花向右依次跳到青花、紫花、金花，再向左跳一格，落在紫花。",
        voice: "det08",
        fail: ["红花是起点，还没跳呢", "到金花后只往左跳 1 格", "", "跳到金花后还要往左跳"],
      },
      {
        title: "园丁的记号",
        q: "哪盆花是园丁选中的？",
        clues: ["盆号是双数", "盆号加 5，结果比 19 大", "盆号减 4，结果不到 14"],
        opts: ["16号", "15号", "14号", "18号"],
        answer: 0,
        hint: "双数可以两个两个分完。“比 19 大”和“不到 14”都不包括相等。",
        ex: "15 是单数。14 加 5 正好是 19，18 减 4 正好是 14，都不合适。16 加 5 是 21，减 4 是 12。",
        voice: "det09",
        fail: ["", "15 是单数", "14 加 5 等于 19，还不够大", "18 减 4 等于 14，还不够小"],
      },
      {
        title: "藏书票的去向",
        q: "哪盆花下压着藏书票？",
        clues: ["花盆从左到右编号 1 到 4", "这盆花与 1 号之间只隔一盆", "它右边还有一盆花"],
        opts: ["1号", "2号", "3号", "4号"],
        answer: 2,
        hint: "“隔着一盆”表示从 1 号要走两格。",
        ex: "1 号和 3 号中间有 2 号。3 号右边还剩 4 号一盆，所以藏书票就在 3 号下。",
        voice: "det10",
        fail: ["1 号就是用来数距离的起点", "2 号紧挨着 1 号，没有间隔", "", "4 号右边没有花盆"],
      },
      {
        title: "书架上的空位",
        q: "哪本书该放回空位？",
        clues: ["书号从左到右越来越大", "每个书号都是 6 的倍数", "空位在 18 号和 30 号之间"],
        opts: ["21号", "24号", "26号", "36号"],
        answer: 1,
        hint: "用六的乘法口诀。18 是 3 个 6，30 是 5 个 6。",
        ex: "在 3 个 6 和 5 个 6 之间，只有 4 个 6。6 × 4 ＝ 24，所以是 24 号。",
        voice: "det11",
        fail: ["21 不能被 6 整除", "", "26 不能被 6 整除", "36 比 30 大，超出范围"],
      },
      {
        title: "午夜借书单",
        q: "谁最后借走了书？",
        clues: ["小鹿在小熊之前借书", "小兔比小鹿还早", "松鼠借书时，小熊已经借好了"],
        opts: ["小鹿", "小熊", "小兔", "松鼠"],
        answer: 3,
        hint: "“已经借好了”说明谁先到？把四个名字按先后排一排。",
        ex: "小兔比小鹿早，小鹿比小熊早，小熊又比松鼠早。最后借书的是松鼠。",
        voice: "det12",
        fail: ["小鹿借完后，小熊才借", "小熊借完后，还有人来借", "小兔比小鹿还早", ""],
      },
      {
        title: "消失的书签",
        q: "书签原来夹在第几页？",
        clues: ["页码除以 4，余数是 1", "页码除以 3，没有余数", "页码比 15 大，比 30 小"],
        opts: ["21页", "25页", "27页", "9页"],
        answer: 0,
        hint: "先找能被 3 整除的页码，再用 4 个一组来分。",
        ex: "9 太小，25 不是 3 的倍数。27 除以 4 余 3。21 ＝ 4 × 5 ＋ 1，又是 3 的倍数。",
        voice: "det13",
        fail: ["", "25 除以 3 还有余数", "27 除以 4 余 3", "9 比 15 小，不在范围内"],
      },
      {
        title: "会变的书号",
        q: "哪一个书号被墨水遮住了？",
        clues: ["第一个书号是 3", "后一个是前一个的 2 倍再加 1", "被遮住的是第 4 个书号"],
        opts: ["15号", "29号", "31号", "32号"],
        answer: 2,
        hint: "已知第一个数，求第四个只要变化三次。每次先翻倍再加一。",
        ex: "从 3 开始，3 × 2 ＋ 1 ＝ 7，7 × 2 ＋ 1 ＝ 15，15 × 2 ＋ 1 ＝ 31。",
        voice: "det14",
        fail: ["15 是第三个，还差一步", "15 翻倍后要加 1", "", "15 翻倍后只加 1"],
      },
      {
        title: "航海图的秘密",
        q: "航海图藏在哪本书里？",
        clues: ["红书和青书中恰好有一本藏着图", "藏图的书还在馆内", "青书和金书都已被借出"],
        opts: ["红书", "青书", "紫书", "金书"],
        answer: 0,
        hint: "先按第一条缩小范围，再查这两本书的借阅记录。",
        ex: "只可能是红书或青书。青书已经借出，藏图的书却还在馆内，所以是红书。",
        voice: "det15",
        fail: ["", "青书已经被借出", "只在红书和青书之间找", "金书已经被借出"],
      },
      {
        title: "灯塔的信号",
        q: "哪艘船发出了求助信号？",
        clues: ["红船到港比金船晚", "紫船到得最早，青船最晚", "发信号的是第 2 艘到港的船"],
        opts: ["红船", "青船", "紫船", "金船"],
        answer: 3,
        hint: "先填好第一名和最后一名，再给剩下的两艘船排顺序。",
        ex: "紫船第一，青船第四。金船早于红船，所以金船第二，红船第三。",
        voice: "det16",
        fail: ["金船在红船之前到港", "青船是最后到的", "紫船最早到，排第一", ""],
      },
      {
        title: "不见的货箱",
        q: "哪艘船运来了货箱？",
        clues: ["一共有 34 箱货物", "除顶层外，每层放满 6 箱", "顶层不到 6 箱，顶层箱数就是船号"],
        opts: ["6号", "4号", "2号", "5号"],
        answer: 1,
        hint: "先把每层装满。最后一层的箱数就是除法中的余数。",
        ex: "34 ＝ 6 × 5 ＋ 4。装满 5 层后还剩 4 箱，所以是 4 号船。",
        voice: "det17",
        fail: ["顶层不满 6 箱", "", "拿走 2 箱，还剩 32 箱，分不完", "5 是装满的层数"],
      },
      {
        title: "船长的账本",
        q: "船长最后付了多少钱？",
        clues: ["每箱运费是 8 元", "运了 7 箱，还收了 6 元装船费", "总费用直接减免了 10 元"],
        opts: ["52元", "46元", "62元", "40元"],
        answer: 0,
        hint: "运费要按箱数乘，另外两笔费用各算一次。",
        ex: "7 箱的运费是 8 × 7 ＝ 56 元。加上 6 元，再减去 10 元，最后是 52 元。",
        voice: "det18",
        fail: ["", "46 元还没算装船费", "62 元还没有减免", "7 箱的运费先算 8 乘 7"],
      },
      {
        title: "河面上的倒影",
        q: "哪艘船的编号藏着暗号？",
        clues: ["船号是两位数，两个数字之和是 9", "交换两个数字，得到的新数更大", "新数比原数大 27"],
        opts: ["63号", "27号", "25号", "36号"],
        answer: 3,
        hint: "把每个船号的两个数字对调。先找变大的，再算相差多少。",
        ex: "63 对调后变小，25 的两个数字之和是 7。27 对调后增加 45，36 对调后增加 63 − 36 ＝ 27。",
        voice: "det19",
        fail: ["63 对调后变小了", "72 比 27 大 45", "2 加 5 得 7，和不对", ""],
      },
      {
        title: "渡口的脚印",
        q: "哪艘船把钟表匠送到了港口？",
        clues: ["四艘船各送一人，依次靠岸", "红船紧接在紫船后，青船最后", "金船最先到，钟表匠第 2 个到"],
        opts: ["红船", "青船", "紫船", "金船"],
        answer: 2,
        hint: "先把金船和青船安排好，再看剩下的一对谁先谁后。",
        ex: "金船第一，青船第四。剩下的两个位置按紫、红排列。钟表匠第二个到，坐的是紫船。",
        voice: "det20",
        fail: ["红船前面还有金船和紫船", "青船是最后到的", "", "金船是第一艘到的"],
      },
      {
        title: "钟楼的约定",
        q: "集合时间是几点几分？",
        clues: ["钟楼只在整点报时", "集合在上午 9 点和 10 点之间", "再过 25 分钟就到下次报时"],
        opts: ["9:25", "9:35", "9:45", "10:25"],
        answer: 1,
        hint: "把 10 点整想成 9 点 60 分，往前退 25 分钟。",
        ex: "10 点整往前退 25 分钟，是上午 9 时 35 分。注意 25 分钟是还要等的时间。",
        voice: "det21",
        fail: ["9 点 25 分还要等 35 分钟", "", "9 点 45 分只要再等 15 分钟", "集合在上午 10 点以前"],
      },
      {
        title: "错拨的怀表",
        q: "哪块怀表显示的是正确时间？",
        clues: ["现在是下午，按 24 时计时", "钟楼显示 15 时 08 分", "钟楼的钟比正确时间慢 17 分钟"],
        opts: ["14:51", "15:17", "15:25", "15:35"],
        answer: 2,
        hint: "慢了说明指针落在后面。要回到正确时间，应该往前拨还是往回拨？",
        ex: "慢了 17 分钟就要加上 17 分钟。15 时 08 分加 17 分钟是 15 时 25 分。",
        voice: "det22",
        fail: ["钟慢了，正确时间应该更晚", "从 15 时 08 分开始加", "", "从 08 分到 35 分有 27 分钟"],
      },
      {
        title: "钟声的间隔",
        q: "时钟敲 9 下要用多久？",
        clues: ["第 1 声和第 5 声相隔 8 秒", "相邻两声之间的间隔一样长", "从第 1 声响起计到第 9 声响起"],
        opts: ["16秒", "18秒", "14秒", "20秒"],
        answer: 0,
        hint: "用手指点五下，中间有几段空隙？敲九下又有几段？",
        ex: "5 下之间有 4 个间隔，每个间隔 8 ÷ 4 ＝ 2 秒。9 下有 8 个间隔，一共 16 秒。",
        voice: "det23",
        fail: ["", "9 声之间没有 9 个间隔", "14 秒只够 7 个间隔", "20 秒能走完 10 个间隔"],
      },
      {
        title: "守夜人的轮班",
        q: "下一次两人同来是几点？",
        clues: ["今晚 8 点整，两人刚一起到过", "一人每隔 12 分钟来一次", "另一人每隔 18 分钟来一次"],
        opts: ["8:18", "8:24", "8:30", "8:36"],
        answer: 3,
        hint: "把两人的到达时间各写一行，找第一次相同的分钟数。",
        ex: "第一人再过 12、24、36 分钟会到，第二人再过 18、36 分钟会到。第一次重合是晚上 8 时 36 分。",
        voice: "det24",
        fail: ["18 不是 12 的倍数", "24 分钟不是 18 的倍数", "30 分钟不是 12 的倍数", ""],
      },
      {
        title: "指针里的暗号",
        q: "哪块怀表藏着观星台的门卡？",
        clues: ["四块怀表显示的都是整点", "时针和分针的夹角是直角", "时针指向表盘的左半边"],
        opts: ["3点", "9点", "6点", "10点"],
        answer: 1,
        hint: "整点时分针指着 12。时针指着哪个数时正好向左？",
        ex: "3 点和 9 点时，两根指针相互垂直。时针指向左边的是 9 点。",
        voice: "det25",
        fail: ["3 点时，时针向右", "", "6 点时，两针夹角是平角", "10 点时，两针夹角是锐角"],
      },
      {
        title: "星光的分量",
        q: "哪颗宝石能点亮望远镜？",
        clues: ["四颗宝石一共重 80 克", "目标宝石占总重的四分之一", "标签上写着各自的重量"],
        opts: ["14克", "24克", "22克", "20克"],
        answer: 3,
        hint: "先把 80 克平均分成四份，再和标签上的重量比较。",
        ex: "80 ÷ 4 ＝ 20，目标宝石重 20 克。",
        voice: "det26",
        fail: ["14 克的 4 倍只有 56 克", "24 克的 4 倍有 96 克", "22 克的 4 倍有 88 克", ""],
      },
      {
        title: "天平的两端",
        q: "哪一颗是最重的宝石？",
        clues: ["红石和青石合起来与紫石一样重", "金石比红石轻", "每颗宝石都比 0 克重"],
        opts: ["红石", "青石", "紫石", "金石"],
        answer: 2,
        hint: "把紫石的重量拆成两块看。它会比其中任何一块轻吗？",
        ex: "紫石等于红石加青石，所以比这两颗都重。金石又比红石轻，最重的是紫石。",
        voice: "det27",
        fail: ["紫石比红石还多一颗青石的重量", "紫石比青石还多一颗红石的重量", "", "金石比红石轻"],
      },
      {
        title: "光束的密码",
        q: "星盘原来有几格能量？",
        clues: ["先用掉全部能量的三分之一", "再用掉剩下能量的一半", "最后只剩 12 格能量"],
        opts: ["24格", "36格", "30格", "48格"],
        answer: 1,
        hint: "从最后的 12 格往回推。第二次用掉一半，也就留下了一半。",
        ex: "第二次之前有 12 × 2 ＝ 24 格。这是原来的三分之二，每份 12 格，原来有 36 格。",
        voice: "det28",
        fail: ["24 格是第二次使用前的量", "", "30 格用掉三分之一只剩 20 格", "48 格按两步算，最后剩 16 格"],
      },
      {
        title: "星盘的比例",
        q: "星盘上有多少颗小星星？",
        clues: ["星星和月亮的个数比是 2 比 3", "月亮和太阳的个数比是 3 比 5", "三种图案一共 60 个"],
        opts: ["12", "15", "18", "30"],
        answer: 0,
        hint: "两个比中，月亮都占 3 份。算总份数时，月亮只算一次。",
        ex: "星星、月亮、太阳的个数比是 2 比 3 比 5。一共 10 份，每份 60 ÷ 10 ＝ 6，星星占 2 份，有 12 颗。",
        voice: "det29",
        fail: ["", "算总份数时，月亮只数一次", "18 是月亮的数量", "30 是太阳的数量"],
      },
      {
        title: "最后的星光",
        q: "哪颗宝石是真正的星光石？",
        clues: ["真石只有一颗，下面只有一句真话", "第一句说，真石是红色或青色", "第二句说，真石是红色"],
        opts: ["红石", "青石", "紫石", "金石"],
        answer: 1,
        hint: "假设真石是红色，两句话各是真是假？再逐一代入另外三种颜色。",
        ex: "若是红色，两句都真。若是紫色或金色，两句都假。只有青色能让第一句真、第二句假。",
        voice: "det30",
        fail: ["如果是红石，两句话都是真的", "", "如果是紫石，两句话都是假的", "如果是金石，两句话都是假的"],
      },
    ],
    F = {
      scene0: "art/a14e46611fc0.webp",
      narrow: "art/dd2110b98954.webp",
      scene1: "art/f6454f4056f1.webp",
      scene2: "art/d7da4adc10ad.webp",
      scene3: "art/b078e5751ceb.webp",
      scene4: "art/dfbd0a0d098c.webp",
      scene5: "art/9f2ae9cce1aa.webp",
      item0: "art/4848522bbba7.webp",
      item1: "art/04cdd907ea2e.webp",
      item2: "art/7b7e826eb17a.webp",
      item3: "art/4500daa78f0e.webp",
      item4: "art/19dfdec2cdf7.webp",
      item5: "art/7a39ea2c2bd1.webp",
      item6: "art/441283ecb034.webp",
      item7: "art/d41d16f1932e.webp",
      item8: "art/8ae026f08850.webp",
      item9: "art/7e6715a2bdb3.webp",
      item10: "art/d9314fdf2b1a.webp",
      item11: "art/c1d63d64b135.webp",
      item12: "art/d2ad862247a4.webp",
      item13: "art/db91f5bf4f44.webp",
      item14: "art/10a1c83fa583.webp",
      item15: "art/5b1f51cbe196.webp",
      item16: "art/827b657c9811.webp",
      item17: "art/46d364fdae0b.webp",
      item18: "art/1971e69773b5.webp",
      item19: "art/9be26a0e75ad.webp",
      item20: "art/db8c1350a427.webp",
      item21: "art/370025bc2a34.webp",
      item22: "art/633c15a575b4.webp",
      item23: "art/c95669f381be.webp",
    },
    I = {
      det01: "audio/baa3379f6d04.mp3",
      det02: "audio/5a6cf3ac86f3.mp3",
      det03: "audio/738254e3b1fe.mp3",
      det04: "audio/7e93675598ae.mp3",
      det05: "audio/10a0f6221293.mp3",
      det06: "audio/e1a6c313bedf.mp3",
      det07: "audio/6f45f39329b0.mp3",
      det08: "audio/769ee7d0c9fc.mp3",
      det09: "audio/b57952313120.mp3",
      det10: "audio/b00f49c05570.mp3",
      det11: "audio/c34c68b4e0de.mp3",
      det12: "audio/fe189af9af27.mp3",
      det13: "audio/83e712ef1dc1.mp3",
      det14: "audio/af5f1255ec88.mp3",
      det15: "audio/2401f68a5637.mp3",
      det16: "audio/8e7de7ab03aa.mp3",
      det17: "audio/e389fd92e915.mp3",
      det18: "audio/398b9e6e3ebd.mp3",
      det19: "audio/1949c071765a.mp3",
      det20: "audio/23146de74c55.mp3",
      det21: "audio/259998e94653.mp3",
      det22: "audio/cc4f1b3a1658.mp3",
      det23: "audio/ac41fe7938e0.mp3",
      det24: "audio/fcd4616aade1.mp3",
      det25: "audio/4ebb1becb582.mp3",
      det26: "audio/695e11ff7faf.mp3",
      det27: "audio/b4222e66c527.mp3",
      det28: "audio/5ef2f7e99645.mp3",
      det29: "audio/52621c8bf2b8.mp3",
      det30: "audio/61ae9ced6a77.mp3",
    };
  function M(e) {
    return "./" + e;
  }
  const U = ["星光车站", "秘密花房", "月影书馆", "灯塔港湾", "古老钟楼", "星空观测台"],
    C = ["数字与规律", "位置与比较", "排序与倍数", "运算与推理", "时间与间隔", "比例与真假"],
    G = ["箱子", "花盆", "书本", "帆船", "怀表", "宝石"],
    j = {
      book: '<path d="M3 6h18v14H3z" fill="#ffcd60" stroke="#ffde92"/><path d="M3 6V4h7l2 2M8 11h8m-8 4h5" stroke="#845327"/><path d="M3 6V4h7l2 2" stroke="#ffe6a3"/>',
      pen: '<path d="m6 14 12-12 4 4-12 12-6 2z" fill="#ffe298" stroke="#fed37e"/><path d="m15 5 4 4M7 14l3 3" stroke="#995628"/><path d="M11 21H21"/>',
      audio: '<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/><path d="M15 8q4 4 0 8M18 4q8 8 0 16"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2.5" fill="currentColor"/>',
      undo: '<path d="M5 4v6h6M5 10a8 8 0 1 1 .4 6"/>',
      light:
        '<path d="M9 16c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8Z" fill="#ffd858" stroke="#ffe9a5"/><path d="M10 19h4m-3 3h2"/><path d="M8 8q.3-2.6 3-3" stroke="white"/>',
      lens: '<circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6 6" stroke-width="4"/><path d="M7 10q0-3 3-3"/>',
      pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
      check: '<path d="m4 12 5 5 11-11" stroke-width="3.2"/>',
      close: '<path d="m5 5 14 14M5 19 19 5"/>',
      hand: '<path d="M9 12V5a1.7 1.7 0 0 1 3.4 0v6m0-1a1.7 1.7 0 0 1 3.4 0v2m0-1a1.7 1.7 0 0 1 3.4 0v2m0-1a1.5 1.5 0 0 1 3 0v3c0 8-10 9-13 5l-5-6q-.8-2.4 1.8-2l3 2v-2M4 4l1.5 1.5M10 0v.4M2 9h2" stroke-width="1.8"/>',
      arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
      again: '<path d="M4 8a9 9 0 1 1 0 8M2 3v6h6"/>',
      star: '<path d="m12 2 3.1 6.4 7 1-5.1 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-1Z" fill="currentColor"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4"/>',
    },
    r = (e) =>
      `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${j[e]}</svg>`;
  document.querySelectorAll("[data-i]").forEach((e) => (e.outerHTML = r(e.dataset.i)));
  const E = (e) => String(e).padStart(2, "0"),
    q = "starlightDeduction1",
    J = () => ({
      cross: 0,
      marks: 0,
      miss: 0,
      bad: false,
      done: false,
    }),
    Q = (e) => e.toString(2).split("1").length - 1;
  let s = {
    index: 0,
    sound: true,
    rows: k.map(J),
  };
  try {
    const e = JSON.parse(localStorage.getItem(q));
    e &&
      Number.isInteger(e.index) &&
      k[e.index] &&
      Array.isArray(e.rows) &&
      e.rows.length === k.length &&
      e.rows.every(
        (t) =>
          t &&
          Number.isInteger(t.cross) &&
          t.cross >= 0 &&
          t.cross < 15 &&
          Number.isInteger(t.marks) &&
          t.marks >= 0 &&
          t.marks < 8 &&
          Number.isInteger(t.miss),
      ) &&
      (s = e);
  } catch {}
  function x() {
    try {
      localStorage.setItem(q, JSON.stringify(s));
    } catch {}
  }
  const f = () => s.index,
    T = () => Math.floor(f() / 5),
    a = () => s.rows[f()],
    l = () => k[f()],
    Y = () => s.rows.filter((e) => e.done).length,
    D = () => s.rows.flatMap((e, t) => (e.bad ? [t] : []));
  let Z = false,
    y,
    N,
    w = "",
    V = "",
    m = null,
    v = null;
  const $ = k.map(() => []);
  function R(e) {
    clearTimeout(N);
    getById("toast").textContent = e;
    getById("toast").hidden = false;
    N = setTimeout(() => (getById("toast").hidden = true), 1900);
  }
  function p(e) {
    if (!s.sound) return;
    v && v.pause();
    const t = (v = new Audio(M("audio/fx/" + e + ".mp3")));
    t.volume = m && !m.paused ? 0.28 : 0.76;
    t.play().catch(() => {});
  }
  function P(e = false) {
    getById("hear").innerHTML = r(e ? "stop" : "audio") + (e ? "停止" : "听题");
    getById("hear").setAttribute("aria-label", e ? "停止朗读" : "朗读案情和三条线索");
  }
  function h() {
    m && (m.pause(), (m = null));
    P();
  }
  getById("hear").onclick = () => {
    if (m) return h();
    v && v.pause();
    const e = (m = new Audio(M(I[l().voice])));
    P(true);
    e.onended = () => {
      m === e && h();
    };
    e.play().catch(() => {
      m === e && (h(), R("语音暂时无法播放，请检查音频文件"));
    });
  };
  function z() {
    getById("sound").setAttribute("aria-pressed", s.sound);
    getById("sound").title = s.sound ? "关闭游戏音效" : "开启游戏音效";
    getById("sound").innerHTML = r(s.sound ? "audio" : "mute");
  }
  getById("sound").onclick = () => {
    s.sound = !s.sound;
    z();
    x();
    !s.sound && v && v.pause();
    R(s.sound ? "音效已开启" : "音效已关闭，仍可听题");
    p("tap");
  };
  function W() {
    const e = T(),
      t = e === 0 && window.innerWidth <= 700 ? "narrow" : "scene" + e;
    t !== V && ((getById("view").src = M(F[t])), (V = t), (getById("stage").dataset.scene = e));
  }
  window.addEventListener("resize", W);
  getById("sparks").innerHTML = Array.from(
    {
      length: 16,
    },
    (e, t) =>
      `<i style="left:${(t * 79 + 37) % 100}%;top:${(t * 23 + 19) % 74}%;animation-delay:-${t * 0.59}s"></i>`,
  ).join("");
  function X() {
    const e = T() * 5;
    getById("lights").innerHTML = Array.from(
      {
        length: 5,
      },
      (t, i) =>
        `<span class="${i + e === f() ? "active " : ""}${s.rows[e + i].done ? "complete" : ""}">${s.rows[e + i].done ? r("check") : ""}</span>`,
    ).join("");
    getById("lights").setAttribute("aria-label", "本场景第" + ((f() % 5) + 1) + "题，共5题");
  }
  function _(e) {
    return e.replace(/\d+/g, (t) => `<b>${t}</b>`);
  }
  function L() {
    const e = l();
    W();
    z();
    X();
    P();
    getById("code").textContent = "第 " + E(f() + 1) + " 案";
    getById("title").textContent = e.title;
    getById("location").innerHTML = r("pin") + U[T()];
    getById("question").textContent = e.q;
    getById("clues").innerHTML = e.clues
      .map(
        (t, i) =>
          `<button class="clue${t.replaceAll(" ", "").length > 14 ? " dense" : ""}" aria-pressed="${!!(a().marks & (1 << i))}" aria-label="线索${i + 1}，${t}，点按标记"><i>${i + 1}</i><span>${_(t)}</span><em>${r("check")}</em></button>`,
      )
      .join("");
    getById("items").innerHTML = e.opts
      .map(
        (t, i) =>
          `<button class="choice"><span class="object"><img draggable="false" src="${M(F["item" + (4 * T() + i)])}" alt=""><svg aria-hidden="true" viewBox="0 0 96 96"><path d="M17 18Q51 50 82 82M81 15Q39 50 16 80"/><path d="M17 18Q51 50 82 82M81 15Q39 50 16 80"/></svg></span><span class="tag${t.includes(":") ? " digits" : ""}">${t.replace(/^(\d+)(号|格|页|秒|克|元|点)$/, "$1<small>$2</small>")}</span></button>`,
      )
      .join("");
    document.querySelectorAll(".clue").forEach(
      (t, i) =>
        (t.onclick = () => {
          a().marks ^= 1 << i;
          x();
          t.setAttribute("aria-pressed", !!(a().marks & (1 << i)));
          p("tap");
        }),
    );
    document.querySelectorAll(".choice").forEach((t, i) => (t.onclick = () => K(i)));
    O();
  }
  function O() {
    const e = a().cross,
      t = 4 - Q(e),
      i = t === 1;
    document.querySelectorAll(".choice").forEach((c, g) => {
      const u = !!(e & (1 << g));
      c.setAttribute("aria-pressed", u);
      c.classList.toggle("last", i && !u);
      c.setAttribute("aria-label", l().opts[g] + (u ? "，已排除，点此恢复" : i ? "，已保留" : "，点此排除"));
    });
    getById("submit").disabled = !i;
    const n =
      w ||
      (e
        ? i
          ? "保留 " + l().opts[[1, 2, 4, 8].indexOf(15 - e)] + "，可以提交推理了"
          : "再排除 " + (t - 1) + " 个，点击叉号可恢复"
        : "点击排除不符合线索的选项");
    getById("feedback").className = w ? "wrong" : i ? "ready" : "";
    getById("feedback").innerHTML = r(w ? "info" : i ? "check" : "hand") + "<span>" + n + "</span>";
  }
  function K(e) {
    const t = 1 << e;
    if ((a().cross | t) === 15) {
      R("需要留一个答案，先恢复其他选项吧");
      return;
    }
    a().cross ^= t;
    w = "";
    p(a().cross & t ? "mark" : "undo");
    x();
    O();
  }
  getById("reset").onclick = () => {
    a().cross = 0;
    a().marks = 0;
    w = "";
    document.querySelectorAll(".clue").forEach((e) => e.setAttribute("aria-pressed", false));
    p("undo");
    x();
    O();
  };
  function B(e, t = false) {
    H();
    h();
    p("page");
    s.index = e;
    Z = t;
    w = "";
    (t || (a().done && Q(a().cross) === 3)) && ((a().cross = 0), (a().marks = 0), (a().miss = 0));
    x();
    L();
    window.scrollTo(0, 0);
  }
  function S(e, t = "") {
    getById("shade").hidden && (y = document.activeElement);
    getById("toast").hidden = true;
    getById("dialog").className = t;
    getById("dialog").innerHTML = `<button id="close" aria-label="关闭">${r("close")}</button>` + e;
    getById("shade").hidden = false;
    document.body.classList.add("modal");
    getById("dialog").scrollTop = 0;
    getById("close").onclick = H;
    getById("dialog").focus({
      preventScroll: true,
    });
  }
  function H() {
    getById("shade").hidden ||
      ((getById("shade").hidden = true),
      document.body.classList.remove("modal"),
      (getById("dialog").innerHTML = ""),
      (getById("burst").innerHTML = ""),
      y &&
        y.isConnected &&
        y.focus({
          preventScroll: true,
        }));
  }
  getById("shade").onclick = (e) => {
    e.target === getById("shade") && H();
  };
  function ee() {
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (getById("burst").innerHTML = Array.from(
        {
          length: 36,
        },
        (e, t) =>
          `<i style="left:${Math.random() * 99}%;background:${["#ffce50", "#ff997d", "#9bdeff", "#65edc9", "#fffbdd"][t % 5]};animation-delay:${Math.random() * 0.5}s"></i>`,
      ).join(""));
  }
  function te() {
    const e = l(),
      t = f(),
      i = D().filter((d) => d !== t),
      n = Z ? i[0] : t < 29 ? t + 1 : s.rows.findIndex((d) => !d.done),
      c = Y() === 30,
      g = Z
        ? i.length
          ? "下一道错题"
          : "查看案件簿"
        : n === -1
          ? "查看破案记录"
          : n % 5 === 0 && t % 5 === 4
            ? "前往" + U[n]
            : "下一案",
      u = c
        ? "30 案全部侦破！"
        : t % 5 === 4 && s.rows.slice(t - 4, t + 1).every((d) => d.done)
          ? U[T()] + " · 全部侦破"
          : "推理正确，破案啦！";
    S(
      `<div id="solved"><div class="trophy"><img src="${M(F["item" + (4 * T() + e.answer)])}" alt=""><b>已破案</b></div>
 <h2 id="caption">${u}</h2><div class="result">第 ${E(t + 1)} 案　·　${e.title}</div>
 <div class="explain"><strong>答案　${e.opts[e.answer]}</strong><p>${e.ex}</p></div><p class="total">累计破案 ${Y()} / 30</p>
 <button class="gold" id="next">${g}${r("arrow")}</button><button class="link" id="redo">${r("again")}再推理一次</button></div>`,
      "success",
    );
    getById("next").onclick = () => (n == null || n < 0 ? A() : B(n, Z));
    getById("redo").onclick = () => B(t, Z);
    ee();
  }
  getById("submit").onclick = () => {
    if (Q(a().cross) === 3) {
      if ((h(), a().cross & (1 << l().answer))) {
        const e = [1, 2, 4, 8].indexOf(15 - a().cross);
        a().bad = true;
        a().miss++;
        a().cross = 0;
        w = l().fail[e];
        x();
        p("retry");
        O();
        return;
      }
      a().miss === 0 && (a().bad = false);
      a().done = true;
      x();
      p("solve");
      X();
      te();
    }
  };
  function A() {
    h();
    p("page");
    S(
      `<h2 id="caption">案件簿</h2><div class="record"><b>已破案 ${Y()} / 30</b><button id="review">错题重查 ${D().length} ${r("arrow")}</button></div>
 <div class="chapters">${U.map(
   (e, t) => `<section><div class="topic"><h3>${e}</h3><small>${C[t]}</small></div>
 <div class="nums">${k
   .slice(t * 5, t * 5 + 5)
   .map((i, n) => {
     const c = t * 5 + n;
     return `<button data-id="${c}" class="${c === f() ? "now " : ""}${s.rows[c].done ? "won" : ""}" title="${i.title}" aria-label="第${c + 1}案 ${i.title}${s.rows[c].done ? " 已破案" : ""}">${E(c + 1)}${s.rows[c].done ? r("check") : ""}</button>`;
   })
   .join("")}</div></section>`,
 ).join("")}</div><div class="footnote">点击案号即可调查　·　勾号表示已破案</div>`,
      "archive",
    );
    getById("review").onclick = oe;
    document.querySelectorAll("[data-id]").forEach((e) => (e.onclick = () => B(+e.dataset.id)));
  }
  getById("book").onclick = A;
  function oe() {
    p("page");
    S(`<h2 id="caption">错题重查</h2><p class="detail">${D().length ? "重新调查时，第一次提交就答对的谜题会从这里移除。" : "暂时没有错题。需要再练的案件会收到这里。"}</p>
 <div class="wronglist">${D()
   .map((e) => `<button data-redo="${e}">${E(e + 1)}　${k[e].title}${r("arrow")}</button>`)
   .join("")}</div>
 <button class="link" id="toBook">返回案件簿</button>`);
    getById("toBook").onclick = A;
    document.querySelectorAll("[data-redo]").forEach((e) => (e.onclick = () => B(+e.dataset.redo, true)));
  }
  getById("hint").onclick = () => {
    h();
    p("hint");
    S(
      `<h2 id="caption">侦探提示</h2><p class="hinttext">${l().hint}</p>
 <div class="explain"><strong>怎样调查</strong><p>点线索做标记。点下方的${G[T()]}排除不合适的选项，再点一次就能恢复。留下唯一的答案，再提交推理。</p><p>点上方的铅笔，可以在草稿纸上写算式、画图。</p></div>
 ${a().miss >= 2 ? `<details><summary>查看推理过程</summary><p>${l().ex}</p></details>` : ""}<button class="gold" id="resume">继续调查${r("arrow")}</button>`,
      "hints",
    );
    getById("resume").onclick = H;
  };
  getById("pad").onclick = () => {
    p("page");
    S(
      `<h2 id="caption">侦探草稿纸</h2><div class="brief"><b>${l().q}</b>${l()
        .clues.map((d, b) => `<div>${b + 1}. ${d}</div>`)
        .join(
          "",
        )}<strong>${l().opts.join("　")}</strong></div><canvas width="1050" height="800" aria-label="用手指在这里写写画画"></canvas><div class="tools"><button id="backstep">撤销</button><button id="clear">清空</button><button id="ok">写好了</button></div>`,
      "notes",
    );
    const e = document.querySelector("canvas"),
      t = e.getContext("2d"),
      i = $[f()];
    let n = null,
      c;
    const g = (d) => {
      const b = e.getBoundingClientRect();
      return [((d.clientX - b.x) * 1050) / b.width, ((d.clientY - b.y) * 800) / b.height];
    };
    function u() {
      t.clearRect(0, 0, 1050, 800);
      t.lineWidth = 6;
      t.strokeStyle = "#14396d";
      t.lineCap = t.lineJoin = "round";
      for (const d of i) {
        t.beginPath();
        t.moveTo(...d[0]);
        t.lineTo(d[0][0] + 0.1, d[0][1]);
        for (const b of d) t.lineTo(...b);
        t.stroke();
      }
      getById("backstep").disabled = getById("clear").disabled = !i.length;
    }
    e.onpointerdown = (d) => {
      n == null && ((n = d.pointerId), e.setPointerCapture(n), (c = [g(d)]), i.push(c), u());
    };
    e.onpointermove = (d) => {
      d.pointerId === n && (c.push(g(d)), u());
    };
    e.onpointercancel = e.onpointerup = () => {
      n = null;
    };
    getById("backstep").onclick = () => {
      i.pop();
      u();
    };
    getById("clear").onclick = () => {
      i.length = 0;
      u();
    };
    getById("ok").onclick = H;
    u();
  };
  document.onkeydown = (e) => {
    if (!getById("shade").hidden) {
      if ((e.key === "Escape" && H(), e.key === "Tab")) {
        const t = [...getById("dialog").querySelectorAll("button:not(:disabled),summary")],
          i = t[0],
          n = t[t.length - 1];
        e.shiftKey &&
          (document.activeElement === i || document.activeElement === getById("dialog")) &&
          (e.preventDefault(), n.focus());
        !e.shiftKey && document.activeElement === n && (e.preventDefault(), i.focus());
      }
      return;
    }
    e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.repeat ||
      (/^[1-4]$/.test(e.key) && K(+e.key - 1),
      e.key === "Enter" && document.activeElement === document.body && getById("submit").click());
  };
  document.addEventListener("visibilitychange", () => {
    document.hidden && h();
  });
  L();
})();
