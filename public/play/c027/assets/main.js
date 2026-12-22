"use strict";

(() => {
  const [u, Se] = [
      [
        [
          "蝶舞花间",
          ["S", "L"],
          ["", "蝴蝶", "飞舞。"],
          [
            ["金色的", "美丽的", "轻盈的"],
            ["在花丛中", "在阳光下", "在花朵上方"],
          ],
          "加上翅膀的颜色和飞舞的地方，画面就更清楚了。",
          "蝴蝶在花苞上睡觉。",
          "蝴蝶飞舞。",
          "金色的蝴蝶在花丛中飞舞。",
          "金色的蜜蜂在花丛中飞舞。",
          "蜜蜂",
          "蝴蝶",
        ],
        [
          "池中小鱼",
          ["S", "L"],
          ["", "小鱼", "游泳。"],
          [
            ["红色的", "摆着尾巴的", "活泼的"],
            ["在池塘里", "在水草间", "在清澈的水里"],
          ],
          "谁在游泳？看看小鱼的颜色，再找找它游过的地方。",
          "水草在水里摇摆。",
          "小鱼游泳。",
          "红色的小鱼在池塘里游泳。",
          "红色的小鱼在池塘里睡着了。",
          "睡着了",
          "游泳",
        ],
        [
          "草地上的兔子",
          ["S", "M"],
          ["", "小兔", "吃草。"],
          [
            ["雪白的", "长耳朵的", "毛茸茸的"],
            ["低着头", "津津有味地", "一口一口地"],
          ],
          "“雪白的”说的是小兔，“低着头”说的是吃草时的样子。",
          "小兔在草地上睡着了。",
          "小兔吃草。",
          "雪白的小兔低着头吃草。",
          "雪白的小羊低着头吃草。",
          "小羊",
          "小兔",
        ],
        [
          "山间日出",
          ["T", "M"],
          ["", "太阳", "升起来了。"],
          [
            ["清晨", "一大早", "天刚亮时"],
            ["慢慢地", "悄悄地", "一点一点地"],
          ],
          "说说什么时候看到太阳，再说它是怎么升起来的。",
          "傍晚，太阳慢慢落山了。",
          "太阳升起来了。",
          "清晨，太阳慢慢地升起来了。",
          "清晨，月亮慢慢地升起来了。",
          "月亮",
          "太阳",
        ],
        [
          "弟弟的小画",
          ["L", "M"],
          ["弟弟", "", "画画。"],
          [
            ["在书桌前", "在家里", "在窗边"],
            ["认真地", "拿着彩笔", "专心地"],
          ],
          "要补充弟弟在哪里画画，还能说说他是怎么画的。",
          "弟弟在桌边读绘本。",
          "弟弟画画。",
          "弟弟在书桌前认真地画画。",
          "弟弟在书桌前认真地写字。",
          "写字",
          "画画",
        ],
        [
          "小狗来啦",
          ["S", "M"],
          ["", "小狗", "跑来了。"],
          [
            ["棕色的", "活泼的", "耳朵软软的"],
            ["摇着尾巴", "欢快地", "一路小跳着"],
          ],
          "一个动作能让人看出小狗见到你时有多开心。",
          "小狗蹲在门口等我。",
          "小狗跑来了。",
          "棕色的小狗摇着尾巴跑来了。",
          "棕色的小狗摇着尾巴跑远了。",
          "跑远了",
          "跑来了",
        ],
        [
          "闪闪的星",
          ["S", "L"],
          ["", "星星", "闪烁。"],
          [
            ["明亮的", "调皮的", "一颗颗"],
            ["在夜空中", "在云朵旁", "在屋顶上方"],
          ],
          "先说星星是什么样的，再想想在哪里可以看到它们。",
          "月亮从云后探出头。",
          "星星闪烁。",
          "明亮的星星在夜空中闪烁。",
          "明亮的灯光在夜空中闪烁。",
          "灯光",
          "星星",
        ],
        [
          "池塘嬉戏",
          ["N", "L"],
          ["", "小鸭", "戏水。"],
          [
            ["两只", "一对", "两只毛茸茸的"],
            ["在池塘里", "在荷叶旁", "在水面上"],
          ],
          "数一数有几只小鸭，再把戏水的地方补进去。",
          "两只小鸭在草地上走路。",
          "小鸭戏水。",
          "两只小鸭在池塘里戏水。",
          "两只小鹅在池塘里戏水。",
          "小鹅",
          "小鸭",
        ],
        [
          "风筝上天",
          ["S", "M"],
          ["", "风筝", "飞起来了。"],
          [
            ["红色的", "拖着长尾巴的", "燕子形的"],
            ["迎着风", "晃晃悠悠地", "慢慢地"],
          ],
          "先看风筝的样子，再看它怎样离开地面。",
          "红风筝掉到了地上。",
          "风筝飞起来了。",
          "红色的风筝迎着风飞起来了。",
          "红色的气球迎着风飞起来了。",
          "气球",
          "风筝",
        ],
        [
          "课间跳绳",
          ["T", "L"],
          ["", "妹妹", "跳绳。"],
          [
            ["下课后", "上午", "课间"],
            ["在操场上", "在大树旁", "在阳光下"],
          ],
          "先写跳绳的时间，再写地点，时间词后停一停。",
          "哥哥在操场上踢球。",
          "妹妹跳绳。",
          "下课后，妹妹在操场上跳绳。",
          "下课后，姐姐在操场上跳绳。",
          "姐姐",
          "妹妹",
        ],
        [
          "秋叶飘飘",
          ["S", "M"],
          ["", "树叶", "飘落。"],
          [
            ["金黄的", "一片片", "轻薄的"],
            ["慢慢地", "打着旋儿", "轻轻地"],
          ],
          "试着用“打着旋儿”写出树叶落下来时转圈的样子。",
          "树枝上长出了新叶。",
          "树叶飘落。",
          "金黄的树叶慢慢地飘落。",
          "金黄的花瓣慢慢地飘落。",
          "花瓣",
          "树叶",
        ],
        [
          "竹林午餐",
          ["S", "M"],
          ["", "熊猫", "吃竹子。"],
          [
            ["圆滚滚的", "可爱的", "黑白相间的"],
            ["津津有味地", "坐在地上", "慢条斯理地"],
          ],
          "想想熊猫是什么样子，又是用什么姿势吃竹子的。",
          "熊猫在竹林里睡大觉。",
          "熊猫吃竹子。",
          "圆滚滚的熊猫津津有味地吃竹子。",
          "圆滚滚的熊猫津津有味地吃苹果。",
          "苹果",
          "竹子",
        ],
        [
          "枝头歌声",
          ["S", "L", "M"],
          ["", "小鸟", "", "唱歌。"],
          [
            ["可爱的", "毛茸茸的", "圆滚滚的"],
            ["在枝头", "在树上", "在花丛旁"],
            ["欢快地", "放声", "轻轻地"],
          ],
          "“的”前面的词描写小鸟，“地”前面的词告诉我们它怎样唱歌。",
          "可爱的小鸟在枝头搭起了新窝。",
          "小鸟唱歌。",
          "可爱的小鸟在枝头欢快地唱歌。",
          "可爱的小鸟在枝头欢快地跳舞。",
          "跳舞",
          "唱歌",
        ],
        [
          "树下书声",
          ["T", "L", "M"],
          ["", "同学们", "", "读书。"],
          [
            ["清晨", "午后", "课间"],
            ["在树下", "在草坪上", "在校园里"],
            ["大声地", "专心地", "捧着书本"],
          ],
          "时间放在句首，地点放在动作前，读一读是否顺口。",
          "同学们在树下一起玩游戏。",
          "同学们读书。",
          "清晨，同学们在树下大声地读书。",
          "清晨，同学们在树下大声地唱歌。",
          "唱歌",
          "读书",
        ],
        [
          "湖上小舟",
          ["N", "L", "M"],
          ["", "小船", "", "漂荡。"],
          [
            ["一艘", "一艘木制的", "一艘空荡荡的"],
            ["在湖面上", "在水波间", "在群山的倒影里"],
            ["轻轻地", "随风", "悠悠地"],
          ],
          "先把目光放在小船上，再用地点和动作写出湖面的安静。",
          "游客们在船上静静地看风景。",
          "小船漂荡。",
          "一艘小船在湖面上轻轻地漂荡。",
          "一片落叶在湖面上轻轻地漂荡。",
          "落叶",
          "小船",
        ],
        [
          "爷爷的小花园",
          ["T", "L", "M"],
          ["", "爷爷", "", "浇花。"],
          [
            ["早上", "傍晚", "放晴后"],
            ["在院子里", "在花架旁", "在家门口"],
            ["细心地", "提着水壶", "弯着腰"],
          ],
          "从爷爷手里的东西或身体的姿势入手，把浇花写具体。",
          "爷爷在院子里给花草剪枝。",
          "爷爷浇花。",
          "早上，爷爷在院子里细心地浇花。",
          "早上，奶奶在院子里细心地浇花。",
          "奶奶",
          "爷爷",
        ],
        [
          "冬日来信",
          ["S", "M", "B"],
          ["", "雪花", "飘落", "。"],
          [
            ["洁白的", "晶莹的", "轻盈的"],
            ["纷纷", "静静地", "从空中"],
            ["，像一片片鹅毛", "，像漫天的白花瓣", "，像蒲公英的种子"],
          ],
          "把雪花比作轻小的事物，想想它们的样子或动作哪里相似。",
          "雪花落地后很快化成了水。",
          "雪花飘落。",
          "洁白的雪花纷纷飘落，像一片片鹅毛。",
          "洁白的柳絮纷纷飘落，像一片片鹅毛。",
          "柳絮",
          "雪花",
        ],
        [
          "绿茵场上",
          ["T", "L", "M"],
          ["", "孩子们", "", "踢足球。"],
          [
            ["放学后", "周末", "下午"],
            ["在草地上", "在操场上", "在球场上"],
            ["兴高采烈地", "尽情地", "分成两队"],
          ],
          "“兴高采烈地”能写出孩子们踢球时的心情。",
          "孩子们在球场边为队员加油。",
          "孩子们踢足球。",
          "放学后，孩子们在草地上兴高采烈地踢足球。",
          "放学后，孩子们在草地上兴高采烈地踢毽子。",
          "踢毽子",
          "踢足球",
        ],
        [
          "花间小客",
          ["N", "L", "M"],
          ["", "蜜蜂", "", "采蜜。"],
          [
            ["一只", "一只勤劳的", "一只小小的"],
            ["在花丛里", "在金黄的花朵上", "在花园里"],
            ["忙碌地", "拍打着翅膀", "专心地"],
          ],
          "用数量、地点和动作把镜头对准一只小蜜蜂。",
          "一只蝴蝶轻轻地落在花瓣上。",
          "蜜蜂采蜜。",
          "一只蜜蜂在花丛里忙碌地采蜜。",
          "一只蝴蝶在花丛里忙碌地采蜜。",
          "蝴蝶",
          "蜜蜂",
        ],
        [
          "窗上的雨",
          ["S", "M", "O"],
          ["", "雨点", "敲打", "窗户。"],
          [
            ["密密的", "豆大的", "晶亮的"],
            ["噼里啪啦地", "接连不断地", "急促地"],
            ["我房间的", "紧闭的", "沾满水珠的"],
          ],
          "“噼里啪啦”把声音写了进来，闭上眼睛也能感受到雨。",
          "我站在窗边听着沙沙的风声。",
          "雨点敲打窗户。",
          "密密的雨点噼里啪啦地敲打我房间的窗户。",
          "密密的雨点噼里啪啦地敲打我家的屋顶。",
          "屋顶",
          "窗户",
        ],
        [
          "小猫的午觉",
          ["S", "L", "M"],
          ["", "小猫", "", "睡觉。"],
          [
            ["橘色的", "毛茸茸的", "贪睡的"],
            ["在窗台上", "在阳光下", "在窗边"],
            ["蜷成一团", "安安静静地", "枕着爪子"],
          ],
          "把睡觉的姿势写出来，读者就能想象小猫的样子。",
          "橘色的小猫在窗边伸懒腰。",
          "小猫睡觉。",
          "橘色的小猫在窗台上蜷成一团睡觉。",
          "橘色的小狗在窗台上蜷成一团睡觉。",
          "小狗",
          "小猫",
        ],
        [
          "丰收时节",
          ["T", "M", "O"],
          ["", "农民", "收割", "稻谷。"],
          [
            ["金秋时节", "晴朗的早晨", "秋天"],
            ["弯着腰", "抓紧时间", "忙着"],
            ["沉甸甸的", "金黄的", "成熟的"],
          ],
          "“沉甸甸的”写出了稻谷的分量，也让人感受到丰收。",
          "农民在田里种下嫩绿的秧苗。",
          "农民收割稻谷。",
          "金秋时节，农民弯着腰收割沉甸甸的稻谷。",
          "金秋时节，农民弯着腰收割沉甸甸的高粱。",
          "高粱",
          "稻谷",
        ],
        [
          "山林里的溪水",
          ["S", "L", "M"],
          ["", "小溪", "", "流淌。"],
          [
            ["清澈的", "银亮的", "弯弯曲曲的"],
            ["在林间", "在山谷里", "在石头之间"],
            ["欢快地", "静静地", "叮叮咚咚地"],
          ],
          "“叮叮咚咚地”写声音，“欢快地”像是给小溪添了心情。",
          "小溪边的野花开了。",
          "小溪流淌。",
          "清澈的小溪在林间欢快地流淌。",
          "清澈的泉水在林间欢快地流淌。",
          "泉水",
          "小溪",
        ],
        [
          "厨房里的香味",
          ["T", "L", "M"],
          ["", "妈妈", "", "做饭。"],
          [
            ["中午", "周末", "放学前"],
            ["在厨房里", "在灶台边", "在家里"],
            ["系着围裙", "哼着小曲", "熟练地"],
          ],
          "听见的歌声、看见的衣着，都可以成为写动作的好材料。",
          "妈妈在厨房里洗碗。",
          "妈妈做饭。",
          "中午，妈妈在厨房里系着围裙做饭。",
          "中午，爸爸在厨房里系着围裙做饭。",
          "爸爸",
          "妈妈",
        ],
        [
          "海边的鼓声",
          ["T", "S", "M", "O"],
          ["", "", "海浪", "拍打", "礁石。"],
          [
            ["清晨", "涨潮时", "海风吹来时"],
            ["汹涌的", "翻滚的", "雪白的"],
            ["一下又一下地", "猛烈地", "接连不断地"],
            ["岸边的", "黑色的", "海边粗糙的"],
          ],
          "海浪和礁石都可以描写。注意把修饰语放在各自对应的事物前面。",
          "海风吹过礁石，卷起一阵咸味。",
          "海浪拍打礁石。",
          "清晨，汹涌的海浪一下又一下地拍打岸边的礁石。",
          "清晨，汹涌的海浪一下又一下地拍打岸边的渔船。",
          "渔船",
          "礁石",
        ],
        [
          "最后的冲刺",
          ["T", "S", "M", "O"],
          ["", "", "运动员", "冲向", "终点。"],
          [
            ["最后一圈时", "加油声响起时", "比赛快结束时"],
            ["穿红背心的", "满头大汗的", "跑在最前面的"],
            ["咬紧牙关", "挥动双臂", "拼尽全力"],
            ["前方的", "不远处的", "近在眼前的"],
          ],
          "把镜头拉近，写运动员的表情或动作，让读者感受到冲刺的力量。",
          "运动员冲过终点后放慢了脚步。",
          "运动员冲向终点。",
          "最后一圈时，穿红背心的运动员咬紧牙关冲向前方的终点。",
          "最后一圈时，穿红背心的运动员咬紧牙关冲向前方的弯道。",
          "弯道",
          "终点",
        ],
        [
          "山顶的白云",
          ["T", "N", "M", "O"],
          ["", "", "白云", "飘过", "山顶。"],
          [
            ["午后", "风起时", "雨过天晴时"],
            ["一朵朵", "几朵轻盈的", "一片片"],
            ["慢悠悠地", "无声地", "随着微风"],
            ["青翠的", "高高的", "沐浴着阳光的"],
          ],
          "想想云朵移动的速度，挑一个与整幅画面相称的词。",
          "白云静静地停在山脚下。",
          "白云飘过山顶。",
          "午后，一朵朵白云慢悠悠地飘过青翠的山顶。",
          "午后，一朵朵白云慢悠悠地飘过青翠的山谷。",
          "山谷",
          "山顶",
        ],
        [
          "灯下的身影",
          ["T", "L", "M", "O"],
          ["", "老师", "", "批改", "作业。"],
          [
            ["夜深了", "晚饭后", "夜幕降临时"],
            ["在灯下", "在书桌前", "在办公室里"],
            ["一丝不苟地", "低着头", "逐字逐句地"],
            ["同学们的", "一摞厚厚的", "刚收上来的"],
          ],
          "“逐字逐句地”比“认真地”更具体。留意作业是谁的、有多少。",
          "老师在灯下准备明天的教案。",
          "老师批改作业。",
          "夜深了，老师在灯下一丝不苟地批改同学们的作业。",
          "夜深了，老师在灯下一丝不苟地批改同学们的试卷。",
          "试卷",
          "作业",
        ],
        [
          "夏夜的微光",
          ["T", "N", "L", "B"],
          ["", "", "萤火虫", "飞舞", "。"],
          [
            ["夏夜", "天刚黑时", "月亮升起时"],
            ["一群", "几只", "一群小小的"],
            ["在草丛间", "在溪边", "在夜色里"],
            ["，像会移动的小星星", "，像一盏盏小灯笼", "，像跳动的金色音符"],
          ],
          "比喻要有相似点。萤火虫的亮光和星星很像，它们的飞行又让人想到跳跃。",
          "夜空里的星星在静静地闪烁。",
          "萤火虫飞舞。",
          "夏夜，一群萤火虫在草丛间飞舞，像会移动的小星星。",
          "夏夜，一群萤火虫在草丛间休息，像一盏盏小灯笼。",
          "休息",
          "飞舞",
        ],
        [
          "沙漠驼队",
          ["T", "N", "M", "O"],
          ["", "", "骆驼", "穿过", "沙漠。"],
          [
            ["夕阳西下时", "黄昏", "暮色中"],
            ["一队", "一行", "几峰高大的"],
            ["缓慢地", "迈着稳稳的步子", "不紧不慢地"],
            ["金色的", "辽阔的", "起伏如波浪的"],
          ],
          "选择能表现行走节奏的词语，再写出沙漠的色彩或广阔。",
          "骆驼在沙漠边的绿洲停了下来。",
          "骆驼穿过沙漠。",
          "夕阳西下时，一队骆驼缓慢地穿过金色的沙漠。",
          "夕阳西下时，一队骆驼缓慢地穿过金色的草原。",
          "草原",
          "沙漠",
        ],
        [
          "聚光灯下",
          ["T", "S", "L", "M"],
          ["", "", "小女孩", "", "拉小提琴。"],
          [
            ["演出开始后", "灯光亮起时", "掌声停下后"],
            ["穿蓝裙的", "扎着马尾的", "神情专注的"],
            ["在舞台上", "在聚光灯下", "在音乐厅里"],
            ["闭着眼睛", "全神贯注地", "随着节拍"],
          ],
          "先交代场景，再写人物。留意描写神情的词和描写演奏的词是否重复。",
          "小女孩在掌声中走下舞台。",
          "小女孩拉小提琴。",
          "演出开始后，穿蓝裙的小女孩在舞台上闭着眼睛拉小提琴。",
          "演出开始后，穿蓝裙的小女孩在舞台上闭着眼睛拉二胡。",
          "拉二胡",
          "拉小提琴",
        ],
        [
          "春燕掠水",
          ["T", "N", "M", "O"],
          ["", "", "燕子", "掠过", "湖面。"],
          [
            ["春日的早晨", "微风拂过时", "雨停后"],
            ["两只", "两只轻巧的", "一对"],
            ["斜着身子", "轻快地", "张开双翅"],
            ["平静的", "波光粼粼的", "明镜般的"],
          ],
          "“掠过”本身就带有轻快的感觉。可以再补充燕子的姿态和湖面的样子。",
          "两只燕子在柳树上筑巢。",
          "燕子掠过湖面。",
          "春日的早晨，两只燕子斜着身子掠过平静的湖面。",
          "春日的早晨，两只燕子斜着身子掠过平静的海面。",
          "海面",
          "湖面",
        ],
        [
          "雾中的山村",
          ["T", "S", "M", "O"],
          ["", "", "晨雾", "笼罩", "村庄。"],
          [
            ["日出前", "天刚蒙蒙亮时", "太阳升起时"],
            ["乳白色的", "薄纱般的", "朦胧的"],
            ["轻轻地", "悄无声息地", "静静地"],
            ["山脚下的", "静谧的", "远处的"],
          ],
          "“薄纱般的”把雾的颜色和轻柔感写了出来。再试试用声音衬托安静。",
          "午后的阳光驱散了村庄上空的雾。",
          "晨雾笼罩村庄。",
          "日出前，乳白色的晨雾轻轻地笼罩山脚下的村庄。",
          "日出前，乳白色的晨雾轻轻地笼罩山脚下的城市。",
          "城市",
          "村庄",
        ],
        [
          "渔船归来",
          ["T", "N", "M", "O"],
          ["", "", "渔船", "驶进", "港湾。"],
          [
            ["傍晚", "夕阳西下时", "灯塔亮起时"],
            ["几艘", "两艘满载鱼虾的", "一艘艘"],
            ["缓缓地", "披着晚霞", "乘着微风"],
            ["宁静的", "熟悉的", "洒满金光的"],
          ],
          "保留“驶进”的方向。写船的状态和港湾的光线，让读者看到归航的时刻。",
          "渔船乘着晨风驶出了港湾。",
          "渔船驶进港湾。",
          "傍晚，几艘渔船缓缓地驶进宁静的港湾。",
          "傍晚，几艘渔船缓缓地驶出宁静的港湾。",
          "驶出",
          "驶进",
        ],
        [
          "柳枝舞起来",
          ["T", "S", "M", "O"],
          ["", "", "春风", "吹拂", "柳枝。"],
          [
            ["午后", "阳光明媚的早晨", "燕子飞过时"],
            ["和煦的", "暖暖的", "柔和的"],
            ["轻轻地", "一阵阵地", "悄悄地"],
            ["河边的", "嫩绿的", "垂到水面的"],
          ],
          "把“什么样的风”和“什么样的柳枝”分开考虑，读时删去意思重复的词。",
          "孩子们在河边欣赏柳树。",
          "春风吹拂柳枝。",
          "午后，和煦的春风轻轻地吹拂河边的柳枝。",
          "午后，和煦的春风轻轻地吹拂河边的芦苇。",
          "芦苇",
          "柳枝",
        ],
        [
          "院子里的月光",
          ["T", "S", "M", "O"],
          ["", "", "月光", "洒在", "院子里。"],
          [
            ["夜深了", "入夜后", "云朵散开时"],
            ["银白色的", "清亮的", "如水的"],
            ["透过树梢", "静静地", "无声地"],
            ["铺着青石板的", "宁静的", "花香四溢的"],
          ],
          "在“院子”前加上具体特征，比只说“美丽的”更能让人看到画面。",
          "阳光透过树梢，洒在小路上。",
          "月光洒在院子里。",
          "夜深了，银白色的月光透过树梢洒在铺着青石板的院子里。",
          "夜深了，银白色的月光透过树梢洒在铺着青石板的小路上。",
          "小路上",
          "院子里",
        ],
      ],
      [
        "a583839035",
        "319806ee97",
        "d0fa1e17dc",
        "b6793d9580",
        "b7141be4a9",
        "c991e67cf9",
        "196ac84647",
        "4706d5f40c",
        "65c6f4b661",
        "d6a1e0ec09",
        "55a0b51f42",
        "61539eb49e",
        "be89b97669",
        "30ba020468",
        "c1ccb8f833",
        "c47c31edb4",
        "3e5d23d4ff",
        "c288bc98d7",
        "813e2cd72d",
        "b2f7c66113",
        "cb8387ec87",
        "d2e6e32772",
        "d7356b8ae4",
        "013ce530ce",
        "2caa0c5d97",
        "960770728d",
        "529a35ab8b",
        "a97cba27e0",
        "523a06943f",
        "f4bae8bfbd",
        "6fe389eaa7",
        "4b7527849e",
        "abd0d3d177",
        "67165eedfc",
        "e4bf0cd7b4",
        "ea09ae8d02",
        "f0f05ad357",
        "34b42d305a",
        "e401d81b24",
        "f240ee33ae",
        "21b193a7d4",
        "c2b814bd0f",
        "aa461110c5",
        "d1848cb5c2",
        "696cdc169f",
        "9fbf7e43d2",
        "e0a70bd575",
        "b120041562",
        "17c1fc28a4",
        "cf06c1d18e",
        "04f56cf06e",
        "4135223e84",
        "f562312ec1",
        "e2975848ba",
        "ae7c4c16e0",
        "a426ff8701",
        "f52f602d5e",
        "ffa4d85aba",
        "a21ddd3805",
        "6ea0c24b69",
        "b51f5a3fa5",
        "e7c17fa62f",
        "0870b2a729",
        "d3f89fcef0",
        "c380e31ddd",
        "a322651423",
        "a2aa3342bf",
        "eed9df4d81",
        "e1ea5f7357",
        "3438022971",
        "3b99a8f73b",
        "79774705fd",
      ],
    ],
    se = (e) => "./" + e,
    n = (e) => document.querySelector(e),
    ve = (e) => Array.from(document.querySelectorAll(e)),
    fe = (e) => String(e).padStart(2, "0"),
    I = (e) => se("assets/" + fe(e) + ".webp"),
    b = (e) =>
      String(e ?? "").replace(
        /[<>&"']/g,
        (t) =>
          ({
            "<": "&lt;",
            ">": "&gt;",
            "&": "&amp;",
            '"': "&quot;",
            "'": "&#39;",
          })[t],
      ),
    S = (e) => 'aria-label="' + b(e) + '" title="' + b(e) + '"',
    T = (e, t) => `<span class="${e}">${t}</span>`,
    xe = {
      pic: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 17l5-5 4 4 4-6 5 6M11 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",
      cup: "M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 6m11-6h4q0 7-5 6M12 15v5m-4 1h8",
      book: "M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1Zm9 1v15",
      stack: "M2 8l10-5 10 5-10 5zM5 10v6q7 6 14 0v-6m3-2v7",
      down: "M6 9l6 6 6-6",
      right: "M9 5l7 7-7 7",
      left: "M15 5l-7 7 7 7",
      speaker: "M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      expand: "M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6",
      pen: "m4 15 12-12q1-1 3 1l1 1q2 2 1 3L9 20l-6 1zM14 5l5 5",
      pencil: "m13 6 5 5M4 15 16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM4 15l5 5M14 21h7",
      reset: "M4 4v6h6M4 10A8 8 0 1 1 5 17",
      plus: "M5 12h14M12 5v14",
      close: "M6 6l12 12M18 6 6 18",
      check: "M4 12l5 5L20 6",
      bulb: "M9 21h6m-6-4c0-4-4-4-4-9A7 7 0 0 1 19 8c0 5-4 5-4 9zM12 17v-6M10 9l2 2 2-2",
      S: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 10v.7m6-.7v.7M9 14q3 4 6 0",
      L: "M12 22S4 15 4 9a8 8 0 0 1 16 0c0 6-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
      M: "M2 8h9a3 3 0 1 0-3-3M4 12h15a3 3 0 1 0-3-3M3 16h10a3 3 0 1 1-3 3",
      T: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6v6l4 2",
      N: "M10 4 7 20M17 4l-3 16M4 9h16M3 15h16",
      B: "m10 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM19 3v5m-2.5-2.5h5M18 17v3m-1.5-1.5h3",
      O: "M19 3Q2 3 4 14c1 7 17 9 15-11ZM3 21l11-11",
      copy: "M8 8h13v13H8ZM4 16H3V3h13v1",
      trash: "M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7",
      download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
      arrow: "M3 12h17m-7-7 7 7-7 7",
      pause: "M8 5h2v14H8zM15 5h2v14h-2z",
      target: "M22 12a10 10 0 1 1-10-10M18 12a6 6 0 1 1-6-6m0 6 6-6v-2l3-2v2h2l-2 2h-3",
    },
    r = (e, t = 20) =>
      `<svg width="${t}" height="${t}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linejoin="round" stroke-linecap="round"><path d="${xe[e]}"/></svg>`,
    ae = (e) =>
      `<svg width="34" height="34" aria-hidden="true" viewBox="0 0 40 40" stroke-linecap="round" stroke-linejoin="round">${e === "pencil" ? '<path fill="#ffe09a" stroke="#cf8631" stroke-width="1.4" d="m6 34 2-10L27 5l8 8-19 19Z"/><path fill="#ffac28" d="m9 24 15-16 8 8-16 15-2-4-3-1Z"/><path d="m6 34 6-1-5-5" fill="#264775"/><path d="m23 10 7 7" stroke="white" stroke-width="3"/><path d="m25 7 3-3q2-2 5 1l3 3q2 2 0 4l-3 3Z" fill="#fa8385"/><path d="M7 14 3 11M13 10l-1-5M21 33h14" stroke-width="2.8" stroke="#4c96ff"/>' : '<path fill="#ffc52a" stroke="#ee9702" stroke-width="1.5" d="M14 28c0-6-6-6-6-13a12 12 0 0 1 24 0c0 7-6 8-6 13Z" transform="translate(0 3) scale(1 .92)"/><path d="M13 16q1-5 6-6" fill="none" stroke="white" stroke-width="3"/><path d="M20 28v-8m-4-3 4 4 4-4" fill="none" stroke="#eb8910" stroke-width="2.5"/><path d="M15 30h10m-9 4h8m-6 3h4" stroke="#4786eb" stroke-width="2.8"/><path d="M5 9 2 7m3 14-3 1M35 9l3-2m-3 14 3 1" stroke="#ffb018" stroke-width="2.6"/>'}</svg>`,
    he = "xl-grow-v1",
    q = ["一二年级", "三四年级", "五六年级"];
  let i = {
      grade: 1,
      heads: [0, 0, 0],
      sound: true,
      docs: {},
      drafts: {},
      quiz: [],
    },
    Z = true,
    V = 0,
    z;
  try {
    Object.assign(i, JSON.parse(localStorage.getItem(he) || "{}"));
  } catch {
    Z = false;
  }
  let de,
    oe = false;
  const h = (e, t = 2200) => {
    clearTimeout(de);
    n("#notice").textContent = e;
    n("#notice").classList.add("up");
    de = setTimeout(() => n("#notice").classList.remove("up"), t);
  };
  function y() {
    try {
      localStorage.setItem(he, JSON.stringify(i));
      Z = true;
    } catch {
      Z && h("本机存储不可用，请在关闭前导出句子");
      Z = false;
    }
  }
  const f = () => i.grade,
    J = () => i.heads[f()],
    M = () => f() * 12 + J(),
    m = () => u[M()],
    Ce = () => ({
      words: [],
      manual: false,
      text: "",
    }),
    v = () => (i.drafts[M()] ??= Ce()),
    W = () =>
      Array.from(
        {
          length: 12,
        },
        (e, t) => f() * 12 + t,
      ),
    ne = () => W().filter((e) => i.docs[e]).length,
    Y = () =>
      (i.quiz[f()] ??= {
        pos: 0,
        answers: {},
        order: W(),
        review: false,
      }),
    F = () => Y().order[Y().pos],
    o = (e, t, a = "", s = "", l = "") =>
      `<button class="${a}" data-a="${e}" data-n="${s}" ${l}>${t}</button>`;
  let w = -1,
    K = n("#voice"),
    U = n("#fx");
  function N(e, t = "") {
    return o(
      "voice",
      r(e === w ? "pause" : "speaker", 22) + t,
      "voice" + (e === w ? " active" : ""),
      e,
      S(e === w ? "停止播放" : e % 2 ? "朗读参考句" : "朗读原句"),
    );
  }
  function me() {
    ve("[data-a=voice]").forEach((e) => {
      const t = +e.dataset.n,
        a = t === w;
      e.classList.toggle("active", a);
      e.querySelector("svg").outerHTML = r(a ? "pause" : "speaker", 22);
      e.title = a ? "停止播放" : t % 2 ? "朗读参考句" : "朗读原句";
      e.setAttribute("aria-label", e.title);
    });
  }
  function H() {
    K.pause();
    w = -1;
    me();
  }
  K.onended = H;
  function De(e) {
    if (w === e) return H();
    U.pause();
    H();
    w = e;
    me();
    K.src = se("audio/" + Se[e] + ".mp3");
    K.play().catch((t) => {
      e === w && t.name !== "AbortError" && (H(), h("播放未成功，请再点一次"));
    });
  }
  function B(e = "tap") {
    !i.sound || w >= 0 || ((U.src = se("audio/" + e + ".mp3")), (U.volume = 0.42), U.play().catch(() => {}));
  }
  function be() {
    n("#nav").innerHTML = ["看图扩句", "扩句挑战", "我的句子"]
      .map((t, a) =>
        o(
          "tab",
          r(["pic", "cup", "book"][a], 21) + t,
          V === a ? "active" : "",
          a,
          V === a ? 'aria-current="page"' : "",
        ),
      )
      .join("");
    n("#grade").innerHTML = r("stack", 22) + q[f()] + r("down", 15);
    const e = n("#sound");
    e.innerHTML = r(i.sound ? "speaker" : "mute", 21);
    e.title = i.sound ? "关闭游戏音效" : "开启游戏音效";
    e.setAttribute("aria-label", e.title);
    e.setAttribute("aria-pressed", i.sound);
  }
  function g(e, t, a = "") {
    H();
    n("#overlay").hidden && (z = document.activeElement);
    n("#overlay").hidden = false;
    document.body.classList.add("locked");
    n("#modal").className = a;
    n("#modal").innerHTML =
      `<div class="row"><h2 id="mt">${e}</h2>${o("close", r("close"), "close", "", S("关闭"))}</div>${t}`;
    n("#modal").scrollTop = 0;
    (n("#modal input") || n("#modal .close")).focus({
      preventScroll: true,
    });
  }
  function R() {
    n("#overlay").hidden ||
      (H(),
      (n("#overlay").hidden = true),
      (n("#modal").innerHTML = ""),
      document.body.classList.remove("locked"),
      z != null &&
        z.isConnected &&
        z.focus({
          preventScroll: true,
        }));
  }
  function Be() {
    g(
      "选择年级",
      `<p class="muted">每个学段都有 12 幅图，练习进度分别保留。</p>${q.map((e, t) => o("level", `<strong>${e}</strong><span>补充 ${t + 2} 处细节</span>${t === f() ? r("check") : r("right", 16)}`, t === f() ? "level on" : "level", t)).join("")}`,
    );
  }
  function Ue() {
    g(
      q[f()] + " · 选择题目",
      `<p class="muted">已完成 ${ne()} / 12 题</p><div class="map">${W()
        .map((e, t) =>
          o(
            "goto",
            `<img src="${I(e)}" alt=""><span>${fe(t + 1)} ${u[e][0]}</span>${i.docs[e] ? T("mark", r("check", 15)) : ""}`,
            e === M() ? "current" : "",
            e,
          ),
        )
        .join("")}</div>`,
      "wide",
    );
  }
  function ge(e) {
    return `<section class="scene sheet"><button data-a="zoom" data-n="${e}" class="photo" aria-label="放大查看${u[e][0]}"><img fetchpriority="high" draggable="false" src="${I(e)}" alt="${u[e][0]}">${T("zoom", r("expand", 19))}</button><div class="original"><span class="tag">原句</span><strong>${u[e][6]}</strong>${N(e * 2)}</div></section>`;
  }
  function Re() {
    let e = J();
    return `<div class="toolbar"><div class="track">${o("map", r("grid", 19) + "选题" + r("down", 14), "picker")}<div class="counter">第 <b>${e + 1}</b> <span>/ 12</span> 题</div><div class="meter">${W()
      .map((t, a) =>
        o(
          "goto",
          "",
          a === e ? "now" : i.docs[t] ? "done" : "",
          t,
          S("第" + (a + 1) + "题" + (i.docs[t] ? "，已完成" : "")),
        ),
      )
      .join(
        "",
      )}</div></div><div class="paging">${o("prev", r("left", 16) + "上一题", "step", "", e === 0 ? "disabled" : "")}${o("next", (e === 11 ? "本组小结" : "下一题") + r("right", 16), "step next")}</div></div>`;
  }
  const Ve = {
      S: "什么样的",
      N: "有多少",
      L: "在哪里",
      M: "怎么样",
      T: "什么时候",
      B: "像什么",
      O: "什么样的",
    },
    j = {
      S: "样子",
      N: "数量",
      L: "地点",
      M: "动作",
      T: "时间",
      B: "比喻",
      O: "特征",
    },
    ke = {
      S: "gold",
      N: "gold",
      L: "green",
      M: "purple",
      T: "blue",
      B: "pink",
      O: "green",
    },
    P = (e) => e.replace(/^，/, "");
  function G(e) {
    const [, t, a] = m(),
      s = t[e];
    let l = a[e + 1].split(/[。了]/)[0];
    return s === "M"
      ? "怎样" + l
      : s === "O"
        ? "什么样的" + l.replace(/里$/, "")
        : s === "S" && t.includes("O")
          ? "什么样的" + l
          : Ve[s];
  }
  function ye(e) {
    const [, t, , a] = m(),
      s = t[e],
      l = v().words[e],
      c = a[e],
      p = l && !c.includes(l);
    return `<div class="label">${r(s, 20)}${G(e)}？</div><div class="words">${c.map((d, k) => o("word", P(d), d === l ? "word selected" : "word", e * 3 + k, 'aria-pressed="' + (l === d) + '"')).join("")}${o("custom", r("pen", 15) + (p ? b(P(l)) : "自填"), p ? "word selected homemade" : "homemade", e, S("自己填写" + j[s]))}</div>`;
  }
  function We() {
    return m()[1]
      .map(
        (e, t) =>
          `<div id="g${t}" class="group ${ke[e]}${m()[3][t].join("").length > 12 ? " long" : ""}">${ye(t)}</div>`,
      )
      .join("");
  }
  function A(e = false) {
    const [, t, a] = m(),
      s = v().words;
    let l = a[0];
    t.forEach((c, p) => {
      const d = s[p],
        k = d ? d + (c === "T" ? "，" : "") : "";
      l +=
        (e
          ? o(
              "slot",
              d ? b(k) : r("plus", 16) + j[c],
              "slot " + ke[c] + (d ? " filled" : ""),
              p,
              S("选择" + j[c]),
            )
          : k) + a[p + 1];
    });
    return l;
  }
  function re() {
    const e = v();
    return `<div class="row"><h2>${ae("pencil")}我的扩写</h2><div class="switch">${["选词扩写", "自己写"].map((t, a) => o("mode", t, e.manual === !!a ? "active" : "", a, 'aria-pressed="' + (e.manual === !!a) + '"')).join("")}</div></div>
 ${e.manual ? `<div class="inputbox"><textarea id="manual" rows="2" placeholder="保留原句的意思，写出你看到或想到的细节。" maxlength="120" aria-label="自己写扩句">${b(e.text)}</textarea><div class="count"><span id="count">${e.text.length}</span> / 120</div></div>` : '<div id="live" class="live" aria-live="polite">' + A(true) + "</div>"}
 <div class="actions">${o("hint", r("bulb", 20) + "扩写提示", "link")}<div>${o("ref", r("book", 19) + "看参考句", "outline")}${o("finish", r("check", 20) + "完成扩写", "primary")}</div></div>`;
  }
  function ze() {
    return (
      Re() +
      `<div class="desk">${ge(M())}<section class="sheet details"><div class="row"><h2>${ae("light")}给句子添细节</h2>${o("reset", r("reset", 17) + "重选", "reset")}</div>${We()}</section></div><section id="write" class="sheet write">${re()}</section>${o("jump", "", "mini")}`
    );
  }
  const Me = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  function we(e) {
    e == null ||
      e.scrollIntoView({
        block: "center",
        behavior: Me(),
      });
  }
  function Le(e) {
    const t = n("#g" + e);
    (t.getBoundingClientRect().top < 0 || t.getBoundingClientRect().bottom > window.innerHeight) && we(t);
    t.classList.remove("flash");
    t.offsetWidth;
    t.classList.add("flash");
  }
  function O() {
    const e = n(".mini");
    if (!e) return;
    const t = n("#live"),
      a = !!(oe && t && t.getBoundingClientRect().top > innerHeight - 24);
    e.classList.toggle("show", a);
    a && (e.style.top = Math.max(6, n(".toolbar").getBoundingClientRect().bottom + 16) + "px");
  }
  function $(e) {
    const t = v();
    t.manual && ((t.manual = false), (n("#write").innerHTML = re()), h("已切回选词扩写，自己写的草稿还在"));
    y();
    n("#g" + e).innerHTML = ye(e);
    n("#live").innerHTML = A(true);
    n(".mini").innerHTML = "<span>" + b(A()) + "</span>" + r("down", 18);
    oe = true;
    O();
    B();
  }
  function Ee(e) {
    const t = m()[1][e],
      a = v().words[e] || "",
      s = m()[3][e].includes(a) ? "" : P(a);
    g(
      G(e) + "？",
      `<label for="term">自己填一个词或短语</label><input type="text" id="term" value="${b(s)}" maxlength="16" autocomplete="off" placeholder="比如${P(m()[3][e][0])}"><p class="muted">${t === "B" ? "用“像……”写个比喻，逗号会自动补上。" : t === "T" ? "句首的逗号会自动补上。" : "最多 16 个字，读一读放进句子里是否通顺。"}</p><div class="bottom">${o("clear", a ? "去掉这个词" : "取消", "outline", e)}${o("apply", "填入句子", "primary", e)}</div>`,
    );
  }
  function Je(e) {
    let t = n("#term")
      .value.trim()
      .replace(/^[，,]+|[，,。！？!?.、]+$/g, "")
      .trim();
    if (!/[\u3400-\u9fffA-Za-z0-9]/.test(t)) {
      h("请先写一个词");
      n("#term").focus();
      return;
    }
    m()[1][e] === "B" && (t = "，" + (t.startsWith("像") ? "" : "像") + t);
    v().words[e] = t;
    R();
    $(e);
  }
  function _(e) {
    return `<div class="entry"><span>原句</span><div><b>${u[e][6]}</b>${N(e * 2)}</div></div>`;
  }
  function He(e) {
    return `<div class="entry answer"><span>参考句</span><div><b>${u[e][7]}</b>${N(e * 2 + 1)}</div></div>`;
  }
  const ee = (e) => `<div class="advice">${r("bulb", 21)}<span>${u[e][4]}</span></div>`;
  function ie() {
    return v().manual ? v().text.trim() : A();
  }
  function te(e = false, t = "") {
    const a = M(),
      s = ie(),
      c =
        s && s !== u[a][6]
          ? `<div class="entry me"><span>我的扩写${e ? " · 已收入我的句子" : ""}</span><div><b>${b(s)}</b>${o("copy", r("copy", 19), "reset", "", S("复制我的扩写"))}</div></div>`
          : "";
    g(
      e ? "写好啦！" : t ? "再读一读" : "对照参考句",
      _(a) +
        c +
        He(a) +
        (t ? `<p class="feedback">${t}</p>` : ee(a)) +
        `<div class="bottom">${o("close", e ? "再改一改" : "继续写", "outline")}${e ? o("next", (J() === 11 ? "本组小结" : "下一题") + r("arrow", 18), "primary") : t ? o("override", "确认保留原意，收录", "primary") : o("hint", r("bulb", 18) + "看提示", "primary")}</div>`,
      "compare",
    );
  }
  function pe(e = false) {
    var le;
    const t = v(),
      a = ie(),
      s = M(),
      [, l, c, p, , , d] = m(),
      k = l.findIndex((C, D) => !t.words[D]);
    if (!t.manual && k >= 0) {
      Le(k);
      h("还可以补一处细节。" + G(k) + "？");
      return;
    }
    const x = (C) => C.replace(/[^\u3400-\u9fffA-Za-z0-9]/g, "");
    if (x(a).length <= x(d).length) {
      h("给原句加上新的细节，再试一次。");
      (le = n("#manual")) == null || le.focus();
      return;
    }
    if ((t.manual || p.some((C, D) => !C.includes(t.words[D]))) && !e) {
      let C = x(a),
        D = x(d),
        X = 0;
      for (let Ze of C) Ze === D[X] && X++;
      let ce =
        X !== D.length
          ? "有些原句里的字换了或调了位置。请确认还是同一件事。"
          : "读一读，谁在做什么变了吗？加的词放在这里通顺吗？";
      /[。！？!?.”]$/.test(a) || (ce += " 句末还可以补上标点。");
      te(false, ce);
      return;
    }
    i.docs[s] = {
      v: a,
      at: Date.now(),
      draft: JSON.parse(JSON.stringify(t)),
    };
    y();
    L(false);
    te(true);
    B(ne() === 12 ? "crown" : "star");
    Z || h("当前仅临时保存，关闭前请导出句子");
  }
  function Ae() {
    const e = W().find((t) => !i.docs[t]);
    g(
      "本组小结",
      `<div class="score">${r("cup", 46)}<strong>${ne()} / 12</strong><span>${q[f()]} · 已完成扩写</span></div><p>${e === undefined ? "这一组完成啦！现在去挑战一下，看看哪句扩写保留了原意。" : "没有完成的题目可以接着练，之前的草稿会保留。"}</p><div class="bottom">${o("tab", "我的句子", "outline", 2)}${e === undefined ? o("tab", "开始挑战", "primary", 1) : o("goto", "继续练习", "primary", e)}</div>`,
    );
  }
  function qe() {
    return W()
      .filter((e) => i.docs[e])
      .sort((e, t) => i.docs[t].at - i.docs[e].at);
  }
  function Ne() {
    const e = qe();
    return `<section class="sheet library"><div class="row"><h2>${ae("pencil")}我的句子 <em>${e.length} / 12</em></h2>${o("export", r("download", 18) + "导出文本", "outline", "", e.length ? "" : "disabled")}</div>
 <p class="muted">${q[f()]} · ${Z ? "仅保存在当前浏览器，每题保留最近完成的一句。" : "当前浏览器无法长期保存，请及时导出。"}</p>
 ${e.length ? `<div class="entries">${e.map((t) => `<article><img loading="lazy" alt="${u[t][0]}" src="${I(t)}"><div><div class="sub">${u[t][6]}${N(t * 2)}</div><strong>${b(i.docs[t].v)}</strong><div class="links">${o("edit", r("pen", 16) + "修改", "link", t)}${o("see", r("book", 17) + "参考句", "link", t)}${o("copyDoc", r("copy", 16) + "复制", "link", t)}${o("remove", r("trash", 17), "reset", t, S("删除"))}</div></div></article>`).join("")}</div>` : `<div class="empty">${r("book", 60)}<h3>还没有收藏的句子</h3><p>在看图扩句里点击“完成扩写”，句子就会出现在这里。</p>${o("tab", "去写一句" + r("arrow", 19), "primary", 0)}</div>`}</section>`;
  }
  function Qe() {
    const e =
      q[f()] +
      ` · 我的扩写\r
\r
` +
      qe().map(
        (s) =>
          "第 " +
          ((s % 12) + 1) +
          " 题 · " +
          u[s][0] +
          `\r
原句　` +
          u[s][6] +
          `\r
扩写　` +
          i.docs[s].v,
      ).join(`\r
\r
`);
    let t = URL.createObjectURL(
        new Blob(["\uFEFF", e], {
          type: "text/plain;charset=utf-8",
        }),
      ),
      a = document.createElement("a");
    a.href = t;
    a.download = q[f()] + "-我的扩写.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(t), 3e4);
  }
  async function ue(e) {
    try {
      await navigator.clipboard.writeText(e);
      h("已复制");
    } catch {
      const t = document.createElement("textarea");
      t.value = e;
      t.className = "clipboard";
      (n("#overlay").hidden ? document.body : n("#modal")).appendChild(t);
      t.select();
      let a = false;
      try {
        a = document.execCommand("copy");
      } catch {}
      t.remove();
      a ? h("已复制") : g("长按复制", `<textarea readonly rows="5">${b(e)}</textarea>`);
    }
  }
  function Te(e) {
    const t = u[e],
      a = [t[7], t[8], t[5]];
    return [
      [2, 0, 1],
      [1, 2, 0],
      [0, 1, 2],
      [1, 0, 2],
      [0, 2, 1],
      [2, 1, 0],
    ][[3, 1, 4, 2, 0, 5, 1, 0, 2, 5, 4, 3][(e + 5 * Math.floor(e / 12)) % 12]].map((s) => [s, a[s]]);
  }
  function Ye() {
    const e = Y(),
      t = e.order.length,
      a = e.order.filter((d) => e.answers[d] === 0).length;
    if (e.pos >= t)
      return `<section class="sheet library cheer"><div class="score">${r("cup", 60)}<h2>${a === t ? "全部答对啦！" : "本轮挑战完成"}</h2><strong>${a} / ${t}</strong><span>${q[f()]} · 答对题数</span></div><div class="bottom">${o("again", "再来一轮", "outline")}${a === t ? o("tab", "看图扩句", "primary", 0) : o("retry", "重练错题 · " + (t - a), "primary")}</div></section>`;
    const s = F(),
      l = u[s],
      c = e.answers[s],
      p = c !== undefined;
    return `<div class="toolbar"><div class="track">${r("cup", 22)}<b>${e.review ? "错题重练" : "扩句挑战"}</b><div class="counter">第 <b>${e.pos + 1}</b> <span>/ ${t}</span> 题</div></div><strong class="result">答对 ${a} 题</strong></div>
 <div class="desk play">${ge(s)}<section class="sheet details quiz"><h2>哪一句加了细节，又保留了原意？</h2>${Te(
   s,
 )
   .map(([d, k], x) =>
     o(
       "answer",
       T("letter", "ABC"[x]) + T("option", k) + (p && d === 0 ? r("check") : p && d === c ? r("close") : ""),
       "choice" + (p ? (d === 0 ? " yes" : d === c ? " no" : "") : ""),
       d,
       p ? "disabled" : "",
     ),
   )
   .join("")}</section></div>
 ${p ? `<div class="sheet response"><div><h3>${c === 0 ? "答对了！" : "一起看看原句"}</h3><p>${c === 0 ? l[4] : c === 1 ? "原句中是“" + l[10] + "”，这句却换成了“" + l[9] + "”。扩写时要保留原意。" : "这句换了原来的事情。读一读“" + l[6] + "”，再看看绿色的句子。"}</p></div><div class="bottom">${N(s * 2 + 1, "听参考句")}${o("continue", (e.pos === t - 1 ? "查看结果" : "下一题") + r("arrow", 18), "primary")}</div></div>` : ""}`;
  }
  function L(e = true) {
    R();
    H();
    oe = false;
    be();
    n("#app").innerHTML = (V === 0 ? ze : V === 1 ? Ye : Ne)();
    e && window.scrollTo(0, 0);
  }
  function E(e) {
    V = 0;
    i.grade = Math.floor(e / 12);
    i.heads[f()] = e % 12;
    y();
    L();
  }
  function Q() {
    y();
    L();
  }
  function Ke(e) {
    const t = v();
    t.manual !== !!e &&
      (e && !t.text && !t.started && ((t.text = t.words.some(Boolean) ? A() : ""), (t.started = true)),
      (t.manual = !!e),
      y(),
      (n("#write").innerHTML = re()),
      O(),
      e && n("#manual").focus());
  }
  function Pe(e) {
    const t = i.drafts[e],
      a = i.docs[e].draft;
    t && JSON.stringify(t) !== JSON.stringify(a)
      ? g(
          "继续哪一份？",
          `<p>这一题还有一份不同的草稿。</p><div class="bottom">${o("goto", "继续草稿", "outline", e)}${o("restore", "用已收录句替换草稿", "primary", e)}</div>`,
        )
      : E(e);
  }
  document.addEventListener("click", (e) => {
    if (e.target === n("#overlay")) {
      R();
      return;
    }
    const t = e.target.closest("button[data-a]");
    if (!t || t.disabled) return;
    const a = t.dataset.a,
      s = Number(t.dataset.n),
      l = Y();
    switch (a) {
      case "voice":
        De(s);
        break;
      case "sound":
        i.sound = !i.sound;
        U.pause();
        y();
        be();
        B();
        h(i.sound ? "已开启游戏音效" : "已关闭游戏音效，仍可点读");
        break;
      case "grade":
        Be();
        break;
      case "level":
        i.grade = s;
        Q();
        break;
      case "tab":
        V = s;
        L();
        break;
      case "map":
        Ue();
        break;
      case "prev":
        J() > 0 && E(M() - 1);
        break;
      case "next":
        J() === 11 ? Ae() : E(M() + 1);
        break;
      case "goto":
        E(s);
        break;
      case "zoom":
        g(u[s][0], `<img class="big" src="${I(s)}" alt="${u[s][0]}">`, "wide");
        break;
      case "close":
        R();
        break;
      case "slot":
        Le(s);
        break;
      case "jump":
        we(n("#write"));
        break;
      case "reset": {
        v().words.some(Boolean) ? ((v().words = []), y(), L(false), B()) : h("每组选一个词，也可以自填");
        break;
      }
      case "custom":
        Ee(s);
        break;
      case "apply":
        Je(s);
        break;
      case "clear":
        v().words[s] && ((v().words[s] = ""), $(s));
        R();
        break;
      case "word": {
        const c = Math.floor(s / 3),
          p = m()[3][c][s % 3],
          d = v();
        d.words[c] = d.words[c] === p ? "" : p;
        $(c);
        break;
      }
      case "mode":
        Ke(s);
        break;
      case "hint":
        g(
          "扩写提示",
          _(M()) +
            ee(M()) +
            "<p>想一想，" +
            m()[1]
              .map((c, p) => G(p) + "？")
              .join("") +
            "</p>" +
            o("close", "我来试试", "primary full"),
        );
        break;
      case "ref":
        te();
        break;
      case "finish":
        pe();
        break;
      case "override":
        pe(true);
        break;
      case "edit":
        Pe(s);
        break;
      case "restore":
        i.drafts[s] = JSON.parse(JSON.stringify(i.docs[s].draft));
        E(s);
        break;
      case "remove":
        g(
          "删除这句扩写？",
          "<p>" +
            b(i.docs[s].v) +
            '</p><p>删除后，草稿也会一起清除。</p><div class="bottom">' +
            o("close", "保留", "outline") +
            o("delete", "确认删除", "primary", s) +
            "</div>",
        );
        break;
      case "delete":
        delete i.docs[s];
        delete i.drafts[s];
        y();
        L(false);
        h("已删除");
        break;
      case "copy":
        ue(ie());
        break;
      case "copyDoc":
        ue(i.docs[s].v);
        break;
      case "see":
        g(
          "对照参考句",
          _(s) +
            '<div class="entry me"><span>我的扩写</span><div><b>' +
            b(i.docs[s].v) +
            "</b></div></div>" +
            He(s) +
            ee(s),
          "compare",
        );
        break;
      case "export":
        Qe();
        break;
      case "answer": {
        if (l.answers[F()] !== undefined) return;
        l.answers[F()] = s;
        y();
        L(false);
        B(s === 0 ? "star" : "retry");
        n(".response").getBoundingClientRect().bottom > innerHeight &&
          n(".response").scrollIntoView({
            block: "end",
            behavior: Me(),
          });
        break;
      }
      case "continue":
        l.pos++;
        Q();
        l.pos === l.order.length && B("crown");
        break;
      case "again":
        i.quiz[f()] = null;
        Q();
        break;
      case "retry":
        i.quiz[f()] = {
          pos: 0,
          answers: {},
          order: l.order.filter((c) => l.answers[c] !== 0),
          review: true,
        };
        Q();
        break;
    }
  });
  document.addEventListener("input", (e) => {
    e.target.id === "manual" &&
      ((v().text = e.target.value), (n("#count").textContent = e.target.value.length), y());
  });
  document.addEventListener("keydown", (e) => {
    if (!n("#overlay").hidden) {
      if (e.key === "Escape") {
        R();
        return;
      }
      if (e.key === "Enter" && !e.isComposing && e.target.id === "term") {
        n("[data-a=apply]").click();
        return;
      }
      if (e.key === "Tab") {
        let t = ve("#modal :is(button:not(:disabled),input,textarea)"),
          a = t[0],
          s = t[t.length - 1];
        e.shiftKey && document.activeElement === a
          ? (e.preventDefault(), s.focus())
          : !e.shiftKey && document.activeElement === s && (e.preventDefault(), a.focus());
      }
    }
  });
  window.addEventListener("scroll", O, {
    passive: true,
  });
  window.addEventListener("resize", O, {
    passive: true,
  });
  window.addEventListener("pagehide", () => {
    H();
    U.pause();
  });
  L();
  Z || h("此浏览器只能临时保存，关闭前请导出。", 4e3);
})();
