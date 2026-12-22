(() => {
  const [m, B] = [
      [
        {
          name: "立春",
          py: ["lì", "chūn"],
          phrase: "东风解冻，万物迎春",
          nature: "古人把“东风解冻”当作早春的信号。南方有的地方树芽已露尖，北方的河面还可能结着冰。",
          custom: "立春时，有些人家用薄薄的春饼卷起新鲜蔬菜，吃上一口，叫作“咬春”。",
          tryit: "选一根树枝，今天和一周后各画一次，看看芽尖变了吗？",
          q: "二十四节气从哪一个开始？",
          choices: ["立春", "春分", "雨水"],
          why: "“立”有开始的意思。按传统的四季顺序，先立春，接着才是雨水和惊蛰。",
          speech: "立是开始的意思。春天从这里翻开第一页。天气还有些冷，仔细看，枝头的小芽已经在悄悄准备了。",
          audio: "b04e8004539f",
        },
        {
          name: "雨水",
          py: ["yǔ", "shuǐ"],
          phrase: "细雨入土，草木萌动",
          nature: "种子吸足了水会变得鼓鼓的。在温度和空气也合适时，有些种子会先伸出一小截白根。",
          custom: "春雨来得正是时候，农家忙着整地、备种。雨少的地方，还要想办法把水分留在土里。",
          tryit: "下雨时隔窗听一听，雨点落在树叶上和屋檐上的声音有什么不同？",
          q: "雨水节气的名字提醒我们什么？",
          choices: ["降雨渐渐增多", "每天都下大雨", "河水全部结冰"],
          why: "“雨水”说的是一段时间里的降水变化。河流、山地和城市的雨量各有不同。",
          speech: "天气回暖，许多地方的降雨渐渐多了起来。小雨钻进泥土，给等着发芽的种子送去一份礼物。",
          audio: "b66aa41989fc",
        },
        {
          name: "惊蛰",
          py: ["jīng", "zhé"],
          phrase: "春雷初响，蛰虫渐醒",
          nature: "“蛰”是动物躲藏起来、减少活动的状态。土壤慢慢变暖以后，藏在土里的小动物也开始活动了。",
          custom: "山西等地有惊蛰吃梨的习俗。田里的农人也要抓紧时间准备春耕，留心作物有没有虫害。",
          tryit: "在不翻动泥土的情况下，观察花坛旁有哪些小动物在活动。",
          q: "什么变化更能让越冬的小虫活跃起来？",
          choices: ["气温逐渐回升", "雷声越来越响", "花瓣颜色变深"],
          why: "气温和地温升高会影响小虫的活动。即使没有听见春雷，也可能看见它们。",
          speech: "春雷一响，小虫子就被叫醒了吗？其实，天气渐渐变暖，才是许多小动物重新活跃起来的原因。",
          audio: "114632cd6671",
        },
        {
          name: "春分",
          py: ["chūn", "fēn"],
          phrase: "昼夜平分，纸鸢乘风",
          nature: "太阳直射赤道附近，南北半球的白天都接近十二小时。此后，北半球白天渐长，南半球正好相反。",
          custom: "有人在春分玩竖蛋游戏，比谁先让鸡蛋站稳。只要找到合适的支点，别的日子也能竖起来。",
          tryit: "在日历上找出本地的日出和日落时间，算算白天大约有几个小时。",
          q: "春分过后，我国的白天会怎样变？",
          choices: ["逐渐变长", "逐渐变短", "一直是十二小时"],
          why: "春分过后，到夏至以前，我国大部分地区的日出和日落之间隔得越来越久。",
          speech: "这一天，白天和黑夜差不多一样长。接下来，在我们生活的北半球，白天会一天天变长。",
          audio: "bbf94373b82c",
        },
        {
          name: "清明",
          py: ["qīng", "míng"],
          phrase: "风清景明，踏青寻春",
          nature: "柳树长出新叶，花朵引来蜜蜂。南北各地回暖的脚步不同，同一种花也可能在不同时间开放。",
          custom: "人们常在清明祭扫、追念亲人，也会外出踏青。江南一些地方还用艾草汁等做碧绿的青团。",
          tryit: "跟家人聊一聊，记下一件长辈小时候春游的趣事。",
          q: "哪个节气也有祭扫、踏青的节日习俗？",
          choices: ["清明", "小满", "白露"],
          why: "清明有两重身份，既是节气，也是人们怀念亲人、踏青赏春的传统节日。",
          speech: "草木换上鲜亮的新衣，春天的颜色更浓了。人们会在这时祭扫，怀念亲人，也会结伴去踏青。",
          audio: "de7d22cec2ad",
        },
        {
          name: "谷雨",
          py: ["gǔ", "yǔ"],
          phrase: "雨润百谷，茶山新绿",
          nature: "谷雨前后，气温升高，雨水滋润田地。江南的茶树冒出嫩芽，北方一些地方则开始播种春玉米。",
          custom: "南方一些茶区会采制“谷雨茶”。茶农将鲜叶采下，再用不同的工艺把绿叶制成茶。",
          tryit: "看图找一找，茶山上一行行弯曲的茶树，像不像山坡上的等高线？",
          q: "春天最后一个节气是哪一个？",
          choices: ["谷雨", "清明", "雨水"],
          why: "按节气的顺序，清明之后是谷雨，接下来就要迎接立夏了。",
          speech: "谷物也爱喝水。春天的最后一个节气到了，适时的雨水能帮田里的小苗扎下根，长出新叶。",
          audio: "e98c6c6ce06f",
        },
        {
          name: "立夏",
          py: ["lì", "xià"],
          phrase: "绿荫渐浓，小荷初露",
          nature: "池塘里的荷叶起初像卷起的小纸筒，慢慢伸展开。有些贴着水面，有些会高高地举在水上。",
          custom: "江南有些孩子会玩“斗蛋”。大家拿着煮熟的鸡蛋，用蛋尖碰蛋尖，比一比谁的蛋壳更结实。",
          tryit: "仔细看图，蜻蜓停在什么地方？找一找周围有几片荷叶。",
          q: "哪个词最能说明“立夏”的意思？",
          choices: ["夏季开始", "夏天最热", "夏天结束"],
          why: "“立”表示开端。立夏标志传统夏季开始，最炎热的时段通常还在后面。",
          speech: "夏天的第一站到了。日照时间变长，许多植物加快了生长的脚步。池塘里的小荷叶也探出了头。",
          audio: "347bad819fcd",
        },
        {
          name: "小满",
          py: ["xiǎo", "mǎn"],
          phrase: "麦粒渐满，田间飘香",
          nature: "小麦把养分送进籽粒，种子逐渐变得饱满，这个过程叫“灌浆”。南方有些地方此时也迎来更多雨水。",
          custom: "过去，江南水乡的人们会在小满前后用水车把水送进稻田。水车一转，水就沿着水槽往高处走。",
          tryit: "找一张青麦穗和一张成熟麦穗的照片，比较颜色和籽粒的形状。",
          q: "“小满”中的“满”可以指麦粒怎样了？",
          choices: ["逐渐饱满", "已经落光", "刚刚发芽"],
          why: "这时许多小麦的籽粒正在灌浆，还没有完全成熟，所以叫“小满”。",
          speech: "看，麦穗里的籽粒正在慢慢鼓起来，却还没有完全成熟。这种将满未满的样子，就藏在节气名里。",
          audio: "b2c726ba27cb",
        },
        {
          name: "芒种",
          py: ["máng", "zhòng"],
          phrase: "麦浪翻金，稻田插秧",
          nature: "有些麦穗顶端长着细长的硬刺，叫作“芒”。麦收过后，农人常常赶着在同一块地里种下一茬庄稼。",
          custom: "长江流域一些地方要抢收成熟的小麦，还要赶紧栽下水稻秧苗。收和种赶在一起，农人可忙了。",
          tryit: "找一幅麦穗的近照，试着画出麦粒和一根根麦芒。",
          q: "“芒种”的“芒”指的是什么？",
          choices: ["麦穗等的细刺", "芒果的果核", "田里的小水沟"],
          why: "“芒”可以指麦、稻等作物穗上的细刺。芒种前后正是许多地方农忙的时候。",
          speech: "麦穗上细细的尖刺叫作芒。这时候，有的农民忙着收麦子，有的忙着插秧，田野里可热闹了。",
          audio: "8a5a54bcb1be",
        },
        {
          name: "夏至",
          py: ["xià", "zhì"],
          phrase: "日长影短，盛夏初至",
          nature:
            "同一地点、同一根直杆，在正午前后会留下影子。我国北回归线以北的地方，夏至正午的影子通常全年最短。",
          custom: "不少地方有夏至吃面的习惯。新麦收获后，磨成面粉，做成热汤面或凉面，都能尝到麦香。",
          tryit: "用日历查查家乡夏至和冬至的日落时刻，哪一天更晚？",
          q: "在我国，哪个节气的白天通常最长？",
          choices: ["夏至", "冬至", "秋分"],
          why: "夏至时北半球朝向太阳的一侧得到较长时间的日照。白天最长，气温却未必最高。",
          speech: "在我国大部分地方，这一天的白天是一年中最长的。太阳早早上班，到了傍晚还舍不得回家。",
          audio: "fb11f266f588",
        },
        {
          name: "小暑",
          py: ["xiǎo", "shǔ"],
          phrase: "绿树鸣蝉，暑风渐起",
          nature: "树上响亮的蝉声大多来自雄蝉。它们让腹部的发音膜快速振动，声音便一阵一阵地传开了。",
          custom: "有些地方会在小暑前后“尝新”，把刚收获的粮食做成饭，和家人分享这一年的新滋味。",
          tryit: "在树荫下安静听一分钟，分辨蝉声、鸟鸣和风吹叶子的声音。",
          q: "“小暑”里的“暑”指什么？",
          choices: ["炎热", "收获", "凉风"],
          why: "“暑”说的是天气热。小暑表示炎热加深，后面还有大暑。",
          speech: "暑就是炎热的意思。天气越来越热，树上的蝉唱起了歌，更热的日子可能还在后头呢。",
          audio: "91e8d7217d34",
        },
        {
          name: "大暑",
          py: ["dà", "shǔ"],
          phrase: "荷花映日，盛暑正浓",
          nature: "有时午后天空会冒出高大的云团，像一座座白山。湿热的空气不断向上升，就可能形成雷阵雨。",
          custom: "浙江台州一些地方有“送大暑船”的民俗。人们制作船只、举行仪式，寄托平安度夏的愿望。",
          tryit: "看看荷叶上圆圆的水珠，猜猜它们滚动时会不会把叶片打湿。",
          q: "大暑过后，紧接着是什么节气？",
          choices: ["立秋", "小暑", "处暑"],
          why: "大暑排在夏季的最后。接着是立秋，过了立秋才到处暑。",
          speech: "许多地方迎来一年里最热的一段日子。池塘里，绿荷叶撑起一把把小伞，粉红的荷花开得正好。",
          audio: "c3c2d7b3c3fe",
        },
        {
          name: "立秋",
          py: ["lì", "qiū"],
          phrase: "一叶轻落，秋意初来",
          nature:
            "白天慢慢缩短，早晚可能先有一丝凉意。有些地方还会出现一段炎热天气，人们常把它叫作“秋老虎”。",
          custom: "一些地方有“咬秋”的习俗。人们切开西瓜，一家人围坐着吃几块，和暑热的夏天道别。",
          tryit: "找一棵熟悉的落叶树，记下你第一次发现它的叶子变黄的日期。",
          q: "到了立秋，天气通常会立刻凉快吗？",
          choices: ["不一定，可能仍热", "一定马上变冷", "各地都会降霜"],
          why: "节气有固定的顺序，各地的冷热却受到纬度、海拔等因素的影响。",
          speech: "秋天在节气表上报到了，暑气却不一定马上离开。留心看，树梢上有没有悄悄变黄的叶子？",
          audio: "d1f4069198cc",
        },
        {
          name: "处暑",
          py: ["chǔ", "shǔ"],
          phrase: "暑气渐消，云高天远",
          nature: "“处”在这里有止息的意思。北方不少地方早晚转凉，有些候鸟也开始为漫长的迁徙积蓄力气。",
          custom: "秋天临近，农人开始查看早熟作物的成熟情况，安排收割和晾晒。各地秋收的日子并不相同。",
          tryit: "看一看傍晚的云，画出它的轮廓，过十分钟再添上变化。",
          q: "处暑带来的消息是哪一个？",
          choices: ["暑气渐退", "酷暑刚刚开始", "冬季已经开始"],
          why: "把“处”理解为止息，就容易记住处暑是暑热逐渐退去的时节。",
          speech: "暑气渐渐退场，早晚开始有了凉意。不过在一些地方，午后的太阳还会让人想起盛夏。",
          audio: "2861b1dea738",
        },
        {
          name: "白露",
          py: ["bái", "lù"],
          phrase: "露凝草尖，晨光如珠",
          nature: "晴朗的夜里，地面和草叶向外散热，温度下降。清晨的露珠反射着亮光，远看像一片白色的小珍珠。",
          custom: "有些茶区会在白露前后采制秋茶，称为“白露茶”。同一棵茶树，不同时节采下的茶叶风味也会不同。",
          tryit: "早晨看一看草叶，中午再来看。那些亮晶晶的小水珠还在吗？",
          q: "露珠里的水主要从哪里来？",
          choices: ["空气里的水蒸气", "草叶上的小冰块", "月亮洒下的水"],
          why: "水蒸气遇上足够凉的草叶，会凝成小水滴。即使夜里没有下雨，清晨也可能有露水。",
          speech: "夜里，草叶慢慢变凉。空气里的水蒸气遇到凉凉的叶子，凝成一颗颗小水珠，这就是露水。",
          audio: "25217758e003",
        },
        {
          name: "秋分",
          py: ["qiū", "fēn"],
          phrase: "昼夜平分，稻谷飘香",
          nature: "秋分时，太阳又直射赤道附近。北方有的田野一片金黄，南方的一些晚稻还在生长。",
          custom: "我国把每年秋分这一天定为中国农民丰收节。各地用晒秋、展示农产品等方式庆祝收获。",
          tryit: "在餐桌上找三种来自田里的食物，猜猜它们是植物的种子、根还是果实。",
          q: "秋分以后，北半球的夜晚怎样变化？",
          choices: ["逐渐变长", "逐渐变短", "一直不变"],
          why: "秋分和春分都昼夜近乎等长。秋分以后到冬至，北半球的夜晚会越来越长。",
          speech: "白天和黑夜又差不多一样长了。和春分不同，秋分过后，我国大部分地方的夜晚会越来越长。",
          audio: "9b24bd7f4872",
        },
        {
          name: "寒露",
          py: ["hán", "lù"],
          phrase: "露冷风清，菊花初绽",
          nature: "“寒”比“白”多添了一层凉意。我国北方一些地方已能见到初霜，南方不少地方仍是秋高气爽的天气。",
          custom: "秋日里，人们常出门登高、观赏菊花。花瓣有的细得像丝，有的弯起来像小勺子。",
          tryit: "在图中找出两种颜色的菊花，用“有的……有的……”说说它们的模样。",
          q: "白露和寒露，哪一个排在后面？",
          choices: ["寒露", "白露", "两个在同一天"],
          why: "从白露到寒露，中间隔着秋分。随着秋天加深，清晨的凉意也更明显。",
          speech: "清晨的露珠透着凉意，天气比白露时更冷了。金黄的菊花陆续开放，给深秋添上了亮丽的颜色。",
          audio: "4c53274a6189",
        },
        {
          name: "霜降",
          py: ["shuāng", "jiàng"],
          phrase: "薄霜初见，枫叶染红",
          nature: "比起露珠，霜需要更低的表面温度。深秋的夜里，草叶、屋顶有时会铺上一层白色小冰晶。",
          custom: "一些地方在这时采摘柿子、制作柿饼。橙红的柿子排满晒架，给秋天添了一道风景。",
          tryit: "把霜和露珠画在两片叶子上，想一想，哪一种是固体？",
          q: "叶片上的白霜是什么？",
          choices: ["细小的冰晶", "落下来的白沙", "一颗颗小水滴"],
          why: "霜是水蒸气在很冷的物体表面直接凝华成的冰晶。小水滴聚在草尖上，常常是露珠。",
          speech: "霜是从天上掉下来的吗？当草叶足够冷，空气里的水蒸气能在上面直接变成细小的冰晶。",
          audio: "15c02f5a2d3e",
        },
        {
          name: "立冬",
          py: ["lì", "dōng"],
          phrase: "秋收冬藏，万物渐静",
          nature: "一些落叶树把水分和养分留在枝干和根里，叶子纷纷飘落。许多小动物也在为越冬做准备。",
          custom: "北方一些地方有立冬吃饺子的习惯。过去的人们还会把白菜、萝卜等放进菜窖，留到冬天慢慢吃。",
          tryit: "找两棵不同的树，一棵落叶，一棵常绿。观察它们的叶片有什么区别。",
          q: "“立冬”在四季节气中排在哪里？",
          choices: ["冬季的第一站", "秋季的第一站", "冬季的最后一站"],
          why: "和立春、立夏、立秋一样，立冬里的“立”也表示开始。",
          speech: "冬天的第一个节气来了。过去，人们把收获的粮食和蔬菜储藏起来，准备迎接漫长的冬天。",
          audio: "1181b70502fe",
        },
        {
          name: "小雪",
          py: ["xiǎo", "xuě"],
          phrase: "寒云渐起，初雪轻盈",
          nature: "气温降低后，北方一些地方可能迎来初雪。是否下雪，还得看空气里有没有足够的水汽等条件。",
          custom: "一些地方开始腌菜、做腊味。过去没有冰箱，人们会用盐腌、风干等办法把食物保存得久一点。",
          tryit: "问问家人，家乡冬天常下雪吗？记下你见过的第一场雪或冬雨。",
          q: "到了小雪，全国都会下雪吗？",
          choices: ["要看各地天气", "全国一起下雪", "只有山顶会下雪"],
          why: "我国各地的气温、水汽不同。小雪是节气名，无法用它预报某地当天的天气。",
          speech:
            "到了小雪，窗外一定飘着雪花吗？这个名字提醒我们天气更冷了，能不能见到雪，还要看当地的天气。",
          audio: "3a1568bd1294",
        },
        {
          name: "大雪",
          py: ["dà", "xuě"],
          phrase: "雪落松枝，山川披白",
          nature: "蓬松的雪里藏着许多细小的空气空隙。空气不容易传热，所以雪层能帮助土壤保温。",
          custom: "北方的孩子常在雪后堆雪人、印脚印。没有雪的地方，也能剪出六瓣的纸雪花装点窗户。",
          tryit: "把一朵雪花想象成六条伸开的手臂，给每一条手臂添上相同的花纹。",
          q: "厚厚的新雪为什么像一床棉被？",
          choices: ["雪里藏着许多空气", "雪会自己发热", "雪能把风变成热气"],
          why: "疏松的雪里有许多空气，能减慢热量散失，所以覆盖在地上有一定的保温作用。",
          speech: "和小雪时相比，许多地方下雪的机会更多了。厚厚的积雪像一床棉被，能减慢土里的热量散失。",
          audio: "0024c75a51c3",
        },
        {
          name: "冬至",
          py: ["dōng", "zhì"],
          phrase: "长夜到头，白昼渐长",
          nature:
            "冬至时，太阳直射南回归线附近。我国大多数地方的太阳正午高度很低，地面上树木的影子拖得很长。",
          custom: "北方不少家庭包饺子，南方有些家庭煮汤圆。人们还从冬至开始“数九”，每九天算一个“九”。",
          tryit: "画九朵梅花，每朵画九片花瓣。从冬至起每天涂一片，算一算能涂多少天。",
          q: "从冬至开始数九，九个九天共几天？",
          choices: ["八十一天", "九十天", "十八天"],
          why: "一九是九天，九个九天就是九乘九，合起来八十一天。",
          speech: "在我国大部分地方，今天的白天是一年中最短的。从这以后，白天又会一点一点地变长。",
          audio: "2d7b0f5a255a",
        },
        {
          name: "小寒",
          py: ["xiǎo", "hán"],
          phrase: "寒枝栖鸟，蜡梅送香",
          nature: "有的蜡梅在寒风里开出黄色小花。花瓣光亮，像涂了薄蜡。蜡梅和常说的梅花是不同的植物。",
          custom: "民间从冬至起数九。小寒常常赶上“二九”和“三九”，人们用数九歌记住冬天的冷暖变化。",
          tryit: "画一枝黄色蜡梅，再画一枝红梅，比一比花瓣的形状和数量。",
          q: "名字里有个“小”，小寒一定比大寒暖和吗？",
          choices: ["不一定", "一定更暖", "两天气温完全一样"],
          why: "冷暖还要看地区和年份。有些地方，小寒这段时间反而比大寒时更冷。",
          speech: "名字里虽然有个小字，寒意却一点也不小。我国不少地方在这时，已经进入了一年中最冷的时段。",
          audio: "56403da645de",
        },
        {
          name: "大寒",
          py: ["dà", "hán"],
          phrase: "岁寒花开，静待春归",
          nature: "许多树的枝头早已长出冬芽。芽鳞像一层层小外套，保护着里面还没有展开的嫩叶或花。",
          custom: "大寒常常接近春节。有的人家开始扫尘、剪窗花、备年货，在忙忙碌碌中迎接新年。",
          tryit: "闭上眼睛，从立冬开始按顺序说出六个冬季节气，最后再接上春天的第一站。",
          q: "走过大寒，下一个节气是什么？",
          choices: ["立春", "小寒", "冬至"],
          why: "二十四节气在一年中循环往复。大寒是第二十四个，接下来又从立春开始。",
          speech:
            "这是二十四节气中的最后一站。寒风里，有些地方的梅花已经绽放。再往前一步，我们就要迎来立春了。",
          audio: "b5596b09e129",
        },
      ],
      {
        2026: [4, 18, 5, 20, 5, 20, 5, 21, 5, 21, 7, 23, 7, 23, 7, 23, 8, 23, 7, 22, 7, 22, 5, 20],
        2027: [4, 19, 6, 21, 5, 20, 6, 21, 6, 21, 7, 23, 8, 23, 8, 23, 8, 23, 7, 22, 7, 22, 5, 20],
        2028: [4, 19, 5, 20, 4, 19, 5, 20, 5, 21, 6, 22, 7, 22, 7, 22, 8, 23, 7, 22, 6, 21, 6, 20],
        2029: [3, 18, 5, 20, 4, 20, 5, 21, 5, 21, 7, 22, 7, 23, 7, 23, 8, 23, 7, 22, 7, 21, 5, 20],
        2030: [4, 18, 5, 20, 5, 20, 5, 21, 5, 21, 7, 23, 7, 23, 7, 23, 8, 23, 7, 22, 7, 22, 5, 20],
      },
    ],
    select = (e) => document.querySelector(e),
    C = (e) => Array.from(document.querySelectorAll(e)),
    se = (e) => "./art/" + e + ".webp",
    te = (e) => "./audio/" + e + ".mp3",
    ue = {
      calendar:
        "M4 5h16q1 0 1 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 1-2ZM7 3v4m10-4v4M3 10h18m-13 4h1m3 0h1m3 0h1M8 17h1m3 0h1",
      book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14",
      song: "M9 17V6l12-3v12M9 17c0 4-7 5-7 1s7-5 7-1Zm12-2c0 4-7 5-7 1s7-5 7-1ZM9 10l12-3",
      quiz: "M7 3h10v6q0 6-5 7-5-1-5-7ZM7 5H2q0 6 6 7m9-7h5q0 6-6 7M12 16v5m-4 0h8",
      star: "m12 2 3.1 6.3 7 .95-5.1 5 1.2 7L12 18l-6.2 3.25 1.2-7-5.1-5 7-.95Z",
      next: "m9 5 7 7-7 7",
      prev: "m15 5-7 7 7 7",
      arrow: "M3 12h17m-6-6 6 6-6 6",
      close: "M5 5l14 14m0-14L5 19",
      check: "m4 12 5.5 5.5L20 6",
      pause: "M9 5v14m6-14v14",
      sound: "M3 9h4l5-5v16l-5-5H3ZM16 8q3 4 0 8M19 5q6 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3ZM17 10l5 5m0-5L17 15",
      wave: "M3 10v4m4.5-8v12M12 3v18m4.5-15v12m4.5-8v4",
      again: "M4 10a8 8 0 1 1 1 7M4 5v5h5",
      down: "M5 9l7 7 7-7",
      leaf: "M4 17C-2 6 13 7 21 2c1 11-2 20-14 17m-5 3q2-7 13-12",
      sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM2 12h2m16 0h2M12 2v2m0 16v2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
      lamp: "M7 5h10c6 1 6 11 0 12H7C1 16 1 6 7 5ZM8 3h8M8 19h8m-4 0v3m-2-17q-5 6 0 12m4-12q5 6 0 12",
      info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 7v.2m0 4v6",
      search: "M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5.5 5.5 5.5M7 11q0-3 3-4",
      expand: "M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",
    },
    i = (e, s = 21, t = false) =>
      `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${t ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${e === "pause" ? 4 : 1.9}" stroke-linejoin="round" stroke-linecap="round"><path d="${ue[e]}"/></svg>`,
    pe = [
      `<path d="M19 24Q25 5 40 7Q39 21 19 24" fill="#62a766"/><path d="M20 24Q34 15 40 27Q29 34 20 24" fill="#8cb244"/><path d="M24 19L35 11" stroke="#e1e298" stroke-width="1.3"/>${Array.from(
        {
          length: 5,
        },
        (e, s) =>
          `<path d="M16 22Q5 12 12 6Q14 4 16 8Q20 3 22 8Q25 13 16 22Z" transform="rotate(${s * 72} 16 21)" fill="${s % 2 ? "#f18d94" : "#ffadb0"}"/>`,
      ).join(
        "",
      )}<circle cx="16" cy="21" r="4.4" fill="#e46b56"/><circle cx="16" cy="21" r="2.5" fill="#ffe47d"/>`,
      '<path fill="#4a9779" d="M19 31Q4 22 0 33Q14 41 21 33Q31 39 41 31Q33 25 19 31"/><path fill="#ffaaa3" d="M20 31Q3 30 3 10Q18 13 20 31Q19 15 37 10Q36 29 20 31"/><path fill="#f27688" d="M20 31Q6 23 20 2Q34 22 20 31"/><path d="M20 31Q3 31 0 20Q11 20 20 31Q29 20 40 20Q37 32 20 31" fill="#ffcec0"/>',
      '<path d="M20 1L25 13 31 9 28 21 39 16 36 23 40 24 28 31 29 35 20 32 9 35 12 31 0 24 4 23 1 16 12 21 9 9 15 13Z" fill="#ed8141"/><path d="M20 7v32M8 22l12 8 12-8" stroke="#b94d24" fill="none" stroke-width="1.8"/>',
      '<g fill="none" stroke="#6ea6bc" stroke-width="3" stroke-linecap="round">' +
        [0, 60, 120]
          .map((e) => `<path d="M20 2v36M14 6l6 6 6-6M14 34l6-6 6 6" transform="rotate(${e} 20 20)"/>`)
          .join("") +
        "</g>",
    ],
    U = (e) => `<svg class="botanical" aria-hidden="true" viewBox="0 0 40 40">${pe[e]}</svg>`,
    X = ["春季", "夏季", "秋季", "冬季"];
  const he = "日一二三四五六",
    D = select("#hero"),
    me = select("#strip"),
    fe = select("#lesson"),
    f = select("#panel"),
    g = select("#curtain"),
    d = select("#speech"),
    y = select("#fx"),
    ae = "tbl-solar-terms.1",
    ve = (e) => String(e).padStart(2, "0"),
    W = new Date(),
    ke = B[W.getFullYear()] ? W.getFullYear() : 2026;
  let o = {
    year: ke,
    liked: [],
    heard: [],
    cleared: [],
    missed: [],
    sound: true,
  };
  try {
    const e = JSON.parse(localStorage.getItem(ae));
    e &&
      B[e.year] &&
      ["liked", "heard", "cleared", "missed"].every(
        (s) => Array.isArray(e[s]) && e[s].every((t) => Number.isInteger(t) && m[t]),
      ) &&
      (o = e);
  } catch {}
  function E() {
    try {
      localStorage.setItem(ae, JSON.stringify(o));
    } catch {}
  }
  function Y(e, s, t = true) {
    o[e] = o[e].filter((a) => a !== s);
    t && o[e].push(s);
    E();
  }
  let l = 0,
    M = -1,
    b = false,
    V = 0,
    j = null,
    v = null,
    P = "",
    J = o.year;
  const ne = (e) => ((Math.floor(e / 2) + 1) % 12) + 1,
    F = (e, s = o.year) => ne(e) + "月" + B[s][e] + "日",
    G = (e, s = o.year) => s + "年" + F(e, s),
    $ = (e) => "星期" + he[new Date(o.year, ne(e) - 1, B[o.year][e]).getDay()],
    n = (e, s, t = "", a = "", c = "") =>
      `<button type="button" data-act="${e}" class="${t}" ${a ? 'aria-label="' + a + '"' : ""} ${c}>${s}</button>`,
    H = (e) => 'aria-pressed="' + e + '"',
    A = (e, s = "", t = "") => `<img src="${se(e)}" draggable="false" class="${s}" alt="${t}">`;
  function I(e) {
    const s = select("#message");
    s.textContent = e;
    s.classList.add("on");
    clearTimeout(V);
    V = setTimeout(() => s.classList.remove("on"), 1800);
  }
  function w(e) {
    b || !o.sound || (y.pause(), (y.volume = 0.45), (y.src = te(e)), y.play().catch(() => {}));
  }
  function q() {
    d.onended = d.onerror = null;
    d.pause();
    y.pause();
    M = -1;
    b = false;
    T();
  }
  function ye(e) {
    if (M === e && !d.paused) {
      d.pause();
      b = false;
      T();
      return;
    }
    y.pause();
    M !== e && (q(), (M = e), (d.src = te(m[e].audio)));
    const s = () => {
      M === e && (q(), I("没有打开录音，请再试一次"));
    };
    d.onerror = s;
    d.onended = () => {
      Y("heard", e);
      q();
      ce();
    };
    b = true;
    T();
    d.play().catch((t) => {
      t.name !== "AbortError" && s();
    });
  }
  d.onpause = () => {
    d.paused && ((b = false), T());
  };
  d.ontimeupdate = () => {
    C(".bar").forEach(
      (e) => (e.style.width = (M !== -1 && d.duration ? (d.currentTime / d.duration) * 100 : 0) + "%"),
    );
  };
  function T() {
    C("[data-act=listen]").forEach((s) => {
      const t = M === l;
      s.classList.toggle("playing", t && b);
      s.innerHTML = i(t && b ? "pause" : "wave", 21) + (t ? (b ? "暂停" : "继续") : "听讲解");
    });
    const e = select(".subtitles");
    e && ((e.hidden = M !== l), e.setAttribute("aria-hidden", String(e.hidden)));
  }
  const oe = () => n("listen", i("wave") + "听讲解", "solid listen");
  function N(e, s = "like") {
    const t = o.liked.includes(e);
    return n("star-" + e, i("star", 21, t), s, (t ? "取消收藏" : "收藏") + m[e].name, H(t));
  }
  function ie() {
    select("nav").innerHTML = [
      ["calendar", "calendar", "节气日历"],
      ["song", "book", "节气歌"],
      ["quiz", "quiz", "趣味答题"],
      ["likes", "star", "我的收藏"],
    ]
      .map(([e, s, t]) =>
        n(
          e,
          i(s, 20) +
            "<span>" +
            (e === "song" ? t : '<span class="long">' + t.slice(0, 2) + "</span>" + t.slice(2)) +
            "</span>",
          "tool",
          t,
        ),
      )
      .join("");
    select("#footerTools").innerHTML =
      n("info", i("info", 16) + "节气小百科") +
      n("bell", i(o.sound ? "sound" : "mute", 17) + (o.sound ? "音效开" : "音效关"), "", "", H(o.sound));
  }
  function R() {
    const e = l,
      s = m[e],
      t = Math.floor(e / 6);
    document.body.dataset.season = t;
    const a = e
      ? A("p" + e, "paint", s.name + "插画")
      : `<picture><source media="(max-width:700px)" srcset="${se("small")}">${A("spring", "paint", "燕子掠过春江，桃花映着远山")}</picture>`;
    D.className = e === 0 ? "first" : "";
    D.innerHTML = `<div class="picture">${a}</div><div class="glaze"></div>
 <div class="heroCopy">
 <div class="title"><h2 aria-label="${s.name}">${s.py.map((c, r) => `<span><small>${c}</small>${s.name[r]}</span>`).join("")}</h2><i class="seal">${X[t]}</i></div>
 ${n("calendar", i("calendar", 18) + G(e) + "<span>" + $(e) + "</span>", "today", "查看节气日历，" + G(e) + $(e))}
 <p class="phrase">${s.phrase}</p>
 <div class="actions">${oe()}${N(e)}</div></div>
 ${n("expand", i("expand", 18), "expand", "放大插画")}
 <div class="arrows">${n("prev", i("prev", 18), "", "上一个节气")}<span><b>${ve(e + 1)}</b> / 24</span>${n("next", i("next", 18), "", "下一个节气")}</div>
 <div class="subtitles" hidden><p>${s.speech}</p><div class="bar"></div></div>`;
    select("#seasons").innerHTML = X.map((c, r) => n("season-" + r, U(r) + c, "season", "", H(r === t))).join(
      "<i></i>",
    );
    me.innerHTML = m
      .slice(6 * t, 6 * t + 6)
      .map((c, r) => {
        const p = 6 * t + r;
        return n(
          "term-" + p,
          `${A("t" + p)}<span><b>${c.name}</b><small>${F(p)}</small></span>${e === p ? "<em>" + i("check", 15) + "</em>" : ""}`,
          "term",
          "",
          H(e === p),
        );
      })
      .join("");
    fe.innerHTML = `<div class="sectionTitle"><h2>${i("book", 23)}${s.name}小课堂</h2>${n("info", "什么是节气？" + i("next", 15), "plain")}</div>
 <div class="topics">${["节气解读", "自然物候", "农事与民俗"].map((c, r) => `<article><h3>${i(["sun", "leaf", "lamp"][r], 22)}${c}</h3><p>${[s.speech, s.nature, s.custom][r]}</p></article>`).join("")}</div>
 <article class="experiment"><div><h3>${i("search", 22)}观察小任务</h3><p>${s.tryit}</p></div>${n("play-" + t, "考考我" + i("arrow", 18), "solid")}</article>`;
    T();
  }
  function ce() {
    const e = select("#stats");
    e &&
      (e.innerHTML = ["heard", "liked", "cleared"]
        .map(
          (s, t) =>
            `<span><b>${o[s].length}<small> /24</small></b>${["已听讲解", "已收藏", "已答对"][t]}</span>`,
        )
        .join(""));
  }
  function S(e) {
    q();
    g.hidden || Q();
    l = (e + 24) % 24;
    R();
    scrollTo(0, 0);
    w("page");
  }
  function k(e, s, t, a = "") {
    g.hidden && (j = document.activeElement);
    P = e;
    f.className = a;
    g.hidden = false;
    document.body.classList.add("fixed");
    f.innerHTML = `<div class="modaltop"><h2 id="dialogName">${s}</h2>${n("close", i("close"), "circle", "关闭")}</div>${t}`;
    f.scrollTop = 0;
    f.focus({
      preventScroll: true,
    });
    ce();
    T();
  }
  function Q() {
    (P === "quiz" || P === "full") && q();
    P = "";
    f.innerHTML = "";
    g.hidden = true;
    document.body.classList.remove("fixed");
    j &&
      j.isConnected &&
      j.focus({
        preventScroll: true,
      });
  }
  function _() {
    const e = J,
      s = [
        22,
        23,
        ...Array.from(
          {
            length: 22,
          },
          (t, a) => a,
        ),
      ];
    k(
      "calendar",
      "节气日历",
      `<div class="year">${n("year-" + (e - 1), i("prev"), "circle", "上一年", e === 2026 ? "disabled" : "")}<b>${e} 年</b>${n("year-" + (e + 1), i("next"), "circle", "下一年", e === 2030 ? "disabled" : "")}</div>
 <div class="dates">${s.map((t) => n("choose-" + t, `<b>${m[t].name}</b><small>${F(t, e)}</small>`, "d" + (t >> 0) + " grp" + Math.floor(t / 6), "", H(t === l))).join("")}</div>
 <p class="hint">按公历月份排列，日期以北京时间为准。点击节气可查看这一年的图鉴。</p>`,
    );
  }
  function ee() {
    const e = o.liked.slice().sort((s, t) => s - t);
    k(
      "likes",
      "我的收藏",
      `<div id="stats"></div>${e.length ? e.map((s) => `<div class="saved">${n("term-" + s, A("t" + s) + "<b>" + m[s].name + "</b><small>" + F(s) + "</small>")}${N(s, "unlike")}</div>`).join("") : `<div class="empty">${i("star", 44)}<b>还没有收藏节气</b><p>点插画旁的星星，收藏你喜欢的节气。</p>${n("close", "去看图鉴", "solid")}</div>`}
 <p class="hint">学习记录仅保存在当前浏览器。${n("reset", "清除记录", "plain")}</p>`,
    );
  }
  function Me() {
    k(
      "song",
      "节气歌",
      `<p class="sub">读一读，记住四季的顺序。点歌诀下的节气名可以翻到对应的图鉴。</p>
 <div class="rhymes">${["春雨惊春清谷天", "夏满芒夏暑相连", "秋处露秋寒霜降", "冬雪雪冬小大寒"]
   .map(
     (e, s) =>
       `<article class="grp${s}"><h3>${U(s)}${e}</h3><div>${m
         .slice(s * 6, s * 6 + 6)
         .map((t, a) => n("term-" + (s * 6 + a), t.name))
         .join("")}</div></article>`,
   )
   .join("")}</div>
 <p class="hint">歌诀里两个“雪”先后指小雪、大雪。“小大寒”连着小寒和大寒。</p>`,
    );
  }
  function be() {
    k(
      "info",
      "什么是节气？",
      `<div class="intro"><h3>太阳帮我们记时间</h3><p>地球绕太阳公转。从地球上看，太阳一年中在星空里走过的路线像一个圆圈。人们把这个圆圈分成 24 等份，每走过 15 度，就到了一个新的节气。两个节气之间大约隔半个月。</p>
 <h3>看懂一年里的变化</h3><p>每季有 6 个节气。“四立”是春夏秋冬的起点，“二分”时昼夜接近等长，“二至”让我们看见一年中白天最长和最短的时候。</p>
 <h3>留心身边的物候</h3><p>花开、叶落、虫鸣、候鸟迁徙，都是动植物随季节变化的现象，叫作物候。我国各地气候不同，图画里的风景和农事习俗只是一部分地方的例子。</p>
 <p class="hint">节气日期据香港天文台 2026—2030 年公历与农历对照表。内容参考中国气象局、中国非物质文化遗产网和中国科学院地理科学与资源研究所的科普资料。</p></div>
 ${n("calendar", "查看节气日历" + i("arrow", 18), "solid")}`,
    );
  }
  function K(e) {
    e = [...e];
    for (let s = e.length - 1; s > 0; s--) {
      const t = Math.floor(Math.random() * (s + 1));
      [e[s], e[t]] = [e[t], e[s]];
    }
    return e;
  }
  function le() {
    k(
      "quiz",
      "趣味答题",
      `<div id="stats"></div><p class="sub">选择一个季节试试吧！每季 6 题，答完能查看成绩和解析。</p>
 <div class="games">${X.map((e, s) => n("play-" + s, U(s) + e + "篇<small>" + o.cleared.filter((t) => Math.floor(t / 6) === s).length + "/6</small>", "grp" + s)).join("")}</div>
 <div class="row">${n("play-4", "四季混合 · 8 题", "solid")}${n("play-5", "错题本（" + o.missed.length + "）", "outline", "", o.missed.length ? "" : "disabled")}</div>`,
    );
  }
  function Se(e) {
    const s = (a) => [0, 1, 2, 3, 4, 5].map((c) => 6 * a + c),
      t =
        e === 5
          ? K(o.missed)
          : e === 4
            ? K([0, 1, 2, 3].flatMap((a) => K(s(a)).slice(0, 2)))
            : [l, ...K(s(e)).filter((a) => a !== l)];
    if ((e < 4 && !s(e).includes(l) && t.shift(), !t.length)) {
      le();
      return;
    }
    v = {
      s: e,
      ids: t,
      no: 0,
      mistakes: [],
      order: K([0, 1, 2]),
      chosen: null,
    };
    O();
  }
  function O() {
    const { s: e, ids: s, no: t, mistakes: a, order: c, chosen: r } = v,
      p = s.length,
      x = e === 5 ? "错题本" : e === 4 ? "四季混合" : X[e] + "篇";
    if (t === p) {
      w(a.length ? "seal" : "crown");
      k(
        "quiz",
        x + " · 成绩",
        `<div class="score">${i("quiz", 50)}<b>答对 ${p - a.length} / ${p} 题</b><p>${a.length ? "点节气名，回到图鉴找线索。" : "全部答对啦！你是节气小达人！"}</p></div>
  <div class="review">${s.map((h) => n("term-" + h, i(a.includes(h) ? "again" : "check", 17) + m[h].name, a.includes(h) ? "bad" : "")).join("")}</div>
  <div class="row">${n("quiz", "选择主题", "outline")}${a.length ? n("play-5", "重做错题", "solid") : n("play-" + (e < 4 ? (e + 1) % 4 : 4), e < 4 ? "挑战" + X[(e + 1) % 4] : "再来一局", "solid")}</div>`,
      );
      return;
    }
    const re = s[t],
      Z = m[re],
      L = r !== null;
    k(
      "quiz",
      x + " · 第 " + (t + 1) + " / " + p + " 题",
      `<div class="meter"><i style="width:${((t + Number(L)) / p) * 100}%"></i></div>
 <h3 class="prompt">${Z.q}</h3><div class="options">${c.map((h, de) => n("answer-" + h, `<span>${"ABC"[de]}</span>${Z.choices[h]}${L && (h === 0 || h === r) ? i(h === 0 ? "check" : "close", 18) : ""}`, L ? (h === 0 ? "yes" : h === r ? "no" : "") : "", "", L ? "disabled" : "")).join("")}</div>
 ${L ? `<div class="explain" role="status"><b>${r ? "再读读这条线索" : "答对啦！"}</b><p>${Z.why}</p></div><div class="row">${n("quiz", "选择主题", "plain")}${n("advance", (t + 1 === p ? "看成绩" : "下一题") + i("arrow", 17), "solid")}</div>` : '<p class="hint">选一个你认为正确的答案。</p>'}`,
    );
  }
  function Ke(e) {
    if (v.chosen !== null) return;
    v.chosen = e;
    const s = v.ids[v.no];
    e
      ? (v.mistakes.push(s), Y("missed", s), w("learn"))
      : (Y("missed", s, false), Y("cleared", s), w("seal"));
    O();
    select("[data-act=advance]").getBoundingClientRect().bottom > f.getBoundingClientRect().bottom &&
      (f.scrollTop = f.scrollHeight);
  }
  function qe(e) {
    const [s, t] = e.split("-"),
      a = Number(t);
    switch ((["calendar", "song", "quiz", "likes", "info", "play"].includes(s) && q(), s)) {
      case "next":
      case "prev":
        S(l + (s === "next" ? 1 : -1));
        break;
      case "season":
        S(a * 6);
        break;
      case "term":
        S(a);
        break;
      case "listen":
        ye(l);
        break;
      case "star": {
        const c = !o.liked.includes(a);
        if ((Y("liked", a, c), a === l && (D.querySelector(".like").outerHTML = N(a)), P === "likes")) {
          const r = f.scrollTop;
          ee();
          f.scrollTop = r;
        }
        I(c ? "已收藏" + m[a].name : "已取消收藏");
        w("note");
        break;
      }
      case "bell":
        o.sound = !o.sound;
        E();
        y.pause();
        ie();
        I(o.sound ? "操作音效已开启" : "操作音效已关闭，讲解仍可点听");
        w("note");
        break;
      case "calendar":
        J = o.year;
        _();
        break;
      case "year":
        B[a] && ((J = a), _());
        break;
      case "choose":
        o.year = J;
        E();
        S(a);
        break;
      case "likes":
        ee();
        break;
      case "song":
        Me();
        break;
      case "info":
        be();
        break;
      case "close":
        Q();
        break;
      case "reset":
        k(
          "reset",
          "清除学习记录？",
          '<p class="sub">此浏览器中的收藏、听读和答题记录都将被清除，无法恢复。</p><div class="row">' +
            n("likes", "保留记录", "solid") +
            n("erase", "确认清除", "outline") +
            "</div>",
        );
        break;
      case "erase":
        Object.assign(o, {
          liked: [],
          missed: [],
          cleared: [],
          heard: [],
        });
        E();
        Q();
        R();
        I("学习记录已清除");
        break;
      case "expand": {
        const c = m[l];
        k(
          "full",
          c.name + " · " + F(l),
          A(l ? "p" + l : "spring", "fullArt", c.phrase) +
            `<p class="sub">${c.speech}</p><div class="row">${oe()}${n("close", "返回图鉴", "outline")}</div>`,
          "big",
        );
        break;
      }
      case "quiz":
        le();
        break;
      case "play":
        Se(a);
        break;
      case "answer":
        Ke(a);
        break;
      case "advance":
        v.no++;
        v.chosen = null;
        v.order = K([0, 1, 2]);
        O();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === g) {
      Q();
      return;
    }
    const s = e.target.closest("button[data-act]");
    s && !s.disabled && qe(s.dataset.act);
  });
  document.addEventListener("keydown", (e) => {
    if (g.hidden) {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      e.key === "ArrowLeft" && S(l - 1);
      e.key === "ArrowRight" && S(l + 1);
      return;
    }
    if ((e.key === "Escape" && Q(), e.key === "Tab")) {
      const s = C("#panel button:not(:disabled)"),
        t = s[0],
        a = s[s.length - 1];
      e.shiftKey && (document.activeElement === t || document.activeElement === f)
        ? (a.focus(), e.preventDefault())
        : !e.shiftKey && document.activeElement === a && (t.focus(), e.preventDefault());
    }
  });
  let z;
  D.addEventListener(
    "touchstart",
    (e) => {
      z = e.touches.length === 1 && !e.target.closest("button") ? e.touches[0] : null;
    },
    {
      passive: true,
    },
  );
  D.addEventListener(
    "touchend",
    (e) => {
      if (!z || !e.changedTouches.length) return;
      const s = e.changedTouches[0],
        t = s.clientX - z.clientX,
        a = s.clientY - z.clientY;
      z = null;
      Math.abs(t) > 60 && Math.abs(t) > Math.abs(a) * 1.7 && S(l + (t < 0 ? 1 : -1));
    },
    {
      passive: true,
    },
  );
  document.addEventListener("visibilitychange", () => {
    document.hidden && (d.pause(), y.pause());
  });
  ie();
  R();
})();
