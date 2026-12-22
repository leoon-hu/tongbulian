(() => {
  const vi = (e) => e,
    E = {
      花: [
        ["夜来风雨声", "花落知多少", 1, "春晓", "唐", "孟浩然"],
        ["迟日江山丽", "春风花草香", 1, "绝句（迟日江山丽）", "唐", "杜甫"],
        ["接天莲叶无穷碧", "映日荷花别样红", 1, "晓出净慈寺送林子方（其二）", "宋", "杨万里"],
        ["停车坐爱枫林晚", "霜叶红于二月花", 1, "山行", "唐", "杜牧"],
        ["桃花潭水深千尺", "不及汪伦送我情", 0, "赠汪伦", "唐", "李白"],
        ["去年今日此门中", "人面桃花相映红", 1, "题都城南庄", "唐", "崔护"],
        ["解落三秋叶", "能开二月花", 1, "风", "唐", "李峤"],
        ["晓看红湿处", "花重锦官城", 1, "春夜喜雨", "唐", "杜甫"],
        ["故人西辞黄鹤楼", "烟花三月下扬州", 1, "黄鹤楼送孟浩然之广陵", "唐", "李白"],
        ["西塞山前白鹭飞", "桃花流水鳜鱼肥", 1, "渔歌子·西塞山前白鹭飞", "唐", "张志和"],
        ["茅檐长扫净无苔", "花木成畦手自栽", 1, "书湖阴先生壁（其一）", "宋", "王安石"],
        ["梅子金黄杏子肥", "麦花雪白菜花稀", 1, "四时田园杂兴（其二十五）", "宋", "范成大"],
      ],
      月: [
        ["床前明月光", "疑是地上霜", 0, "静夜思", "唐", "李白"],
        ["举头望明月", "低头思故乡", 0, "静夜思", "唐", "李白"],
        ["明月松间照", "清泉石上流", 0, "山居秋暝", "唐", "王维"],
        ["秦时明月汉时关", "万里长征人未还", 0, "出塞（其一）", "唐", "王昌龄"],
        ["月落乌啼霜满天", "江枫渔火对愁眠", 0, "枫桥夜泊", "唐", "张继"],
        ["小时不识月", "呼作白玉盘", 0, "古朗月行（节选）", "唐", "李白"],
        ["海上生明月", "天涯共此时", 0, "望月怀远", "唐", "张九龄"],
        ["可怜九月初三夜", "露似真珠月似弓", 1, "暮江吟", "唐", "白居易"],
        ["解落三秋叶", "能开二月花", 1, "风", "唐", "李峤"],
        ["不知细叶谁裁出", "二月春风似剪刀", 1, "咏柳", "唐", "贺知章"],
        ["故人西辞黄鹤楼", "烟花三月下扬州", 1, "黄鹤楼送孟浩然之广陵", "唐", "李白"],
        ["停车坐爱枫林晚", "霜叶红于二月花", 1, "山行", "唐", "杜牧"],
      ],
      风: [
        ["夜来风雨声", "花落知多少", 0, "春晓", "唐", "孟浩然"],
        ["迟日江山丽", "春风花草香", 1, "绝句（迟日江山丽）", "唐", "杜甫"],
        ["不知细叶谁裁出", "二月春风似剪刀", 1, "咏柳", "唐", "贺知章"],
        ["春风又绿江南岸", "明月何时照我还", 0, "泊船瓜洲", "宋", "王安石"],
        ["儿童散学归来早", "忙趁东风放纸鸢", 1, "村居", "清", "高鼎"],
        ["随风潜入夜", "润物细无声", 0, "春夜喜雨", "唐", "杜甫"],
        ["野火烧不尽", "春风吹又生", 1, "赋得古原草送别（节选）", "唐", "白居易"],
        ["君看一叶舟", "出没风波里", 1, "江上渔者", "宋", "范仲淹"],
        ["羌笛何须怨杨柳", "春风不度玉门关", 1, "凉州词（其一）", "唐", "王之涣"],
        ["千里黄云白日曛", "北风吹雁雪纷纷", 1, "别董大（其一）", "唐", "高适"],
        ["黄师塔前江水东", "春光懒困倚微风", 1, "江畔独步寻花（其五）", "唐", "杜甫"],
        ["湖光秋月两相和", "潭面无风镜未磨", 1, "望洞庭", "唐", "刘禹锡"],
      ],
      雪: [
        ["孤舟蓑笠翁", "独钓寒江雪", 1, "江雪", "唐", "柳宗元"],
        ["窗含西岭千秋雪", "门泊东吴万里船", 0, "绝句（两个黄鹂鸣翠柳）", "唐", "杜甫"],
        ["千里黄云白日曛", "北风吹雁雪纷纷", 1, "别董大（其一）", "唐", "高适"],
        ["欲将轻骑逐", "大雪满弓刀", 1, "塞下曲（其三）", "唐", "卢纶"],
        ["遥知不是雪", "为有暗香来", 0, "梅花", "宋", "王安石"],
        ["梅子金黄杏子肥", "麦花雪白菜花稀", 1, "四时田园杂兴（其二十五）", "宋", "范成大"],
        ["草枯鹰眼疾", "雪尽马蹄轻", 1, "观猎", "唐", "王维"],
        ["柴门闻犬吠", "风雪夜归人", 1, "逢雪宿芙蓉山主人", "唐", "刘长卿"],
        ["终南阴岭秀", "积雪浮云端", 1, "终南望余雪", "唐", "祖咏"],
        ["路出寒云外", "人归暮雪时", 1, "送李端", "唐", "卢纶"],
        ["梅须逊雪三分白", "雪却输梅一段香", 1, "雪梅（其一）", "宋", "卢钺"],
        ["头上红冠不用裁", "满身雪白走将来", 1, "画鸡", "明", "唐寅"],
      ],
      春: [
        ["春眠不觉晓", "处处闻啼鸟", 0, "春晓", "唐", "孟浩然"],
        ["迟日江山丽", "春风花草香", 1, "绝句（迟日江山丽）", "唐", "杜甫"],
        ["竹外桃花三两枝", "春江水暖鸭先知", 1, "惠崇春江晚景（其一）", "宋", "苏轼"],
        ["不知细叶谁裁出", "二月春风似剪刀", 1, "咏柳", "唐", "贺知章"],
        ["春风又绿江南岸", "明月何时照我还", 0, "泊船瓜洲", "宋", "王安石"],
        ["好雨知时节", "当春乃发生", 1, "春夜喜雨", "唐", "杜甫"],
        ["谁言寸草心", "报得三春晖", 1, "游子吟", "唐", "孟郊"],
        ["野火烧不尽", "春风吹又生", 1, "赋得古原草送别（节选）", "唐", "白居易"],
        ["羌笛何须怨杨柳", "春风不度玉门关", 1, "凉州词（其一）", "唐", "王之涣"],
        ["黄师塔前江水东", "春光懒困倚微风", 1, "江畔独步寻花（其五）", "唐", "杜甫"],
        ["日出江花红胜火", "春来江水绿如蓝", 1, "忆江南·江南好", "唐", "白居易"],
        ["爆竹声中一岁除", "春风送暖入屠苏", 1, "元日", "宋", "王安石"],
      ],
      山: [
        ["白日依山尽", "黄河入海流", 0, "登鹳雀楼", "唐", "王之涣"],
        ["千山鸟飞绝", "万径人踪灭", 0, "江雪", "唐", "柳宗元"],
        ["远上寒山石径斜", "白云生处有人家", 0, "山行", "唐", "杜牧"],
        ["两岸猿声啼不住", "轻舟已过万重山", 1, "早发白帝城", "唐", "李白"],
        ["不识庐山真面目", "只缘身在此山中", 1, "题西林壁", "宋", "苏轼"],
        ["黄河远上白云间", "一片孤城万仞山", 1, "凉州词（其一）", "唐", "王之涣"],
        ["但使龙城飞将在", "不教胡马度阴山", 1, "出塞（其一）", "唐", "王昌龄"],
        ["寒雨连江夜入吴", "平明送客楚山孤", 1, "芙蓉楼送辛渐（其一）", "唐", "王昌龄"],
        ["千里莺啼绿映红", "水村山郭酒旗风", 1, "江南春", "唐", "杜牧"],
        ["京口瓜洲一水间", "钟山只隔数重山", 1, "泊船瓜洲", "宋", "王安石"],
        ["一水护田将绿绕", "两山排闼送青来", 1, "书湖阴先生壁（其一）", "宋", "王安石"],
        ["水光潋滟晴方好", "山色空蒙雨亦奇", 1, "饮湖上初晴后雨（其二）", "宋", "苏轼"],
      ],
      水: [
        ["白毛浮绿水", "红掌拨清波", 0, "咏鹅", "唐", "骆宾王"],
        ["桃花潭水深千尺", "不及汪伦送我情", 0, "赠汪伦", "唐", "李白"],
        ["竹外桃花三两枝", "春江水暖鸭先知", 1, "惠崇春江晚景（其一）", "宋", "苏轼"],
        ["水光潋滟晴方好", "山色空蒙雨亦奇", 0, "饮湖上初晴后雨（其二）", "宋", "苏轼"],
        ["天门中断楚江开", "碧水东流至此回", 1, "望天门山", "唐", "李白"],
        ["西塞山前白鹭飞", "桃花流水鳜鱼肥", 1, "渔歌子·西塞山前白鹭飞", "唐", "张志和"],
        ["日出江花红胜火", "春来江水绿如蓝", 1, "忆江南·江南好", "唐", "白居易"],
        ["千里莺啼绿映红", "水村山郭酒旗风", 1, "江南春", "唐", "杜牧"],
        ["卷地风来忽吹散", "望湖楼下水如天", 1, "六月二十七日望湖楼醉书（其一）", "宋", "苏轼"],
        ["泉眼无声惜细流", "树阴照水爱晴柔", 1, "小池", "宋", "杨万里"],
        ["黄师塔前江水东", "春光懒困倚微风", 0, "江畔独步寻花（其五）", "唐", "杜甫"],
        ["遥望洞庭山水翠", "白银盘里一青螺", 0, "望洞庭", "唐", "刘禹锡"],
      ],
      云: [
        ["只在此山中", "云深不知处", 1, "寻隐者不遇", "唐", "贾岛"],
        ["远上寒山石径斜", "白云生处有人家", 1, "山行", "唐", "杜牧"],
        ["朝辞白帝彩云间", "千里江陵一日还", 0, "早发白帝城", "唐", "李白"],
        ["众鸟高飞尽", "孤云独去闲", 1, "独坐敬亭山", "唐", "李白"],
        ["又疑瑶台镜", "飞在青云端", 1, "古朗月行（节选）", "唐", "李白"],
        ["半亩方塘一鉴开", "天光云影共徘徊", 1, "观书有感（其一）", "宋", "朱熹"],
        ["野径云俱黑", "江船火独明", 0, "春夜喜雨", "唐", "杜甫"],
        ["黄河远上白云间", "一片孤城万仞山", 0, "凉州词（其一）", "唐", "王之涣"],
        ["千里黄云白日曛", "北风吹雁雪纷纷", 0, "别董大（其一）", "唐", "高适"],
        ["黑云翻墨未遮山", "白雨跳珠乱入船", 0, "六月二十七日望湖楼醉书（其一）", "宋", "苏轼"],
        ["回看射雕处", "千里暮云平", 1, "观猎", "唐", "王维"],
        ["终南阴岭秀", "积雪浮云端", 1, "终南望余雪", "唐", "祖咏"],
      ],
      日: [
        ["白日依山尽", "黄河入海流", 0, "登鹳雀楼", "唐", "王之涣"],
        ["日照香炉生紫烟", "遥看瀑布挂前川", 0, "望庐山瀑布（其二）", "唐", "李白"],
        ["接天莲叶无穷碧", "映日荷花别样红", 1, "晓出净慈寺送林子方（其二）", "宋", "杨万里"],
        ["迟日江山丽", "春风花草香", 0, "绝句（迟日江山丽）", "唐", "杜甫"],
        ["青青园中葵", "朝露待日晞", 1, "长歌行", "汉", "乐府民歌"],
        ["朝辞白帝彩云间", "千里江陵一日还", 1, "早发白帝城", "唐", "李白"],
        ["两岸青山相对出", "孤帆一片日边来", 1, "望天门山", "唐", "李白"],
        ["锄禾日当午", "汗滴禾下土", 0, "悯农（其二）", "唐", "李绅"],
        ["千里黄云白日曛", "北风吹雁雪纷纷", 0, "别董大（其一）", "唐", "高适"],
        ["日出江花红胜火", "春来江水绿如蓝", 0, "忆江南·江南好", "唐", "白居易"],
        ["千门万户曈曈日", "总把新桃换旧符", 0, "元日", "宋", "王安石"],
        ["梅子黄时日日晴", "小溪泛尽却山行", 0, "三衢道中", "宋", "曾几"],
      ],
      江: [
        ["江南可采莲", "莲叶何田田", 0, "江南", "汉", "乐府民歌"],
        ["孤舟蓑笠翁", "独钓寒江雪", 1, "江雪", "唐", "柳宗元"],
        ["迟日江山丽", "春风花草香", 0, "绝句（迟日江山丽）", "唐", "杜甫"],
        ["日出江花红胜火", "春来江水绿如蓝", 1, "忆江南·江南好", "唐", "白居易"],
        ["野径云俱黑", "江船火独明", 1, "春夜喜雨", "唐", "杜甫"],
        ["至今思项羽", "不肯过江东", 1, "夏日绝句", "宋", "李清照"],
        ["孤帆远影碧空尽", "唯见长江天际流", 1, "黄鹤楼送孟浩然之广陵", "唐", "李白"],
        ["朝辞白帝彩云间", "千里江陵一日还", 1, "早发白帝城", "唐", "李白"],
        ["月落乌啼霜满天", "江枫渔火对愁眠", 1, "枫桥夜泊", "唐", "张继"],
        ["竹外桃花三两枝", "春江水暖鸭先知", 1, "惠崇春江晚景（其一）", "宋", "苏轼"],
        ["过江千尺浪", "入竹万竿斜", 0, "风", "唐", "李峤"],
        ["江上往来人", "但爱鲈鱼美", 0, "江上渔者", "宋", "范仲淹"],
      ],
      雨: [
        ["夜来风雨声", "花落知多少", 0, "春晓", "唐", "孟浩然"],
        ["好雨知时节", "当春乃发生", 0, "春夜喜雨", "唐", "杜甫"],
        ["清明时节雨纷纷", "路上行人欲断魂", 0, "清明", "唐", "杜牧"],
        ["水光潋滟晴方好", "山色空蒙雨亦奇", 1, "饮湖上初晴后雨（其二）", "宋", "苏轼"],
        ["南朝四百八十寺", "多少楼台烟雨中", 1, "江南春", "唐", "杜牧"],
        ["黑云翻墨未遮山", "白雨跳珠乱入船", 1, "六月二十七日望湖楼醉书（其一）", "宋", "苏轼"],
        ["绿遍山原白满川", "子规声里雨如烟", 1, "乡村四月", "宋", "翁卷"],
        ["寒雨连江夜入吴", "平明送客楚山孤", 0, "芙蓉楼送辛渐（其一）", "唐", "王昌龄"],
        ["渭城朝雨浥轻尘", "客舍青青柳色新", 0, "送元二使安西", "唐", "王维"],
        ["春潮带雨晚来急", "野渡无人舟自横", 0, "滁州西涧", "唐", "韦应物"],
        ["天街小雨润如酥", "草色遥看近却无", 0, "早春呈水部张十八员外（其一）", "唐", "韩愈"],
        ["客从东方来", "衣上灞陵雨", 1, "长安遇冯着", "唐", "韦应物"],
      ],
      夜: [
        ["夜来风雨声", "花落知多少", 0, "春晓", "唐", "孟浩然"],
        ["随风潜入夜", "润物细无声", 0, "春夜喜雨", "唐", "杜甫"],
        ["姑苏城外寒山寺", "夜半钟声到客船", 1, "枫桥夜泊", "唐", "张继"],
        ["夜发清溪向三峡", "思君不见下渝州", 0, "峨眉山月歌", "唐", "李白"],
        ["月黑雁飞高", "单于夜遁逃", 1, "塞下曲（其三）", "唐", "卢纶"],
        ["葡萄美酒夜光杯", "欲饮琵琶马上催", 0, "凉州词（其一）", "唐", "王翰"],
        ["寒雨连江夜入吴", "平明送客楚山孤", 0, "芙蓉楼送辛渐（其一）", "唐", "王昌龄"],
        ["昼出耘田夜绩麻", "村庄儿女各当家", 0, "四时田园杂兴（其三十一）", "宋", "范成大"],
        ["人闲桂花落", "夜静春山空", 1, "鸟鸣涧", "唐", "王维"],
        ["柴门闻犬吠", "风雪夜归人", 1, "逢雪宿芙蓉山主人", "唐", "刘长卿"],
        ["明朝驿使发", "一夜絮征袍", 1, "子夜吴歌（冬歌）", "唐", "李白"],
        ["林暗草惊风", "将军夜引弓", 1, "塞下曲（四首之二）", "唐", "卢纶"],
      ],
      天: [
        ["两个黄鹂鸣翠柳", "一行白鹭上青天", 1, "绝句（两个黄鹂鸣翠柳）", "唐", "杜甫"],
        ["孤帆远影碧空尽", "唯见长江天际流", 1, "黄鹤楼送孟浩然之广陵", "唐", "李白"],
        ["天街小雨润如酥", "草色遥看近却无", 0, "早春呈水部张十八员外（其一）", "唐", "韩愈"],
        ["飞流直下三千尺", "疑是银河落九天", 1, "望庐山瀑布（其二）", "唐", "李白"],
        ["莫愁前路无知己", "天下谁人不识君", 1, "别董大（其一）", "唐", "高适"],
        ["九曲黄河万里沙", "浪淘风簸自天涯", 1, "浪淘沙（其一）", "唐", "刘禹锡"],
        ["卷地风来忽吹散", "望湖楼下水如天", 1, "六月二十七日望湖楼醉书（其一）", "宋", "苏轼"],
        ["三万里河东入海", "五千仞岳上摩天", 1, "秋夜将晓出篱门迎凉有感（其二）", "宋", "陆游"],
        ["半亩方塘一鉴开", "天光云影共徘徊", 1, "观书有感（其一）", "宋", "朱熹"],
        ["天门中断楚江开", "碧水东流至此回", 0, "望天门山", "唐", "李白"],
        ["月落乌啼霜满天", "江枫渔火对愁眠", 0, "枫桥夜泊", "唐", "张继"],
        ["接天莲叶无穷碧", "映日荷花别样红", 0, "晓出净慈寺送林子方（其二）", "宋", "杨万里"],
      ],
      人: [
        ["千山鸟飞绝", "万径人踪灭", 1, "江雪", "唐", "柳宗元"],
        ["遥知兄弟登高处", "遍插茱萸少一人", 1, "九月九日忆山东兄弟", "唐", "王维"],
        ["空山不见人", "但闻人语响", 1, "鹿柴", "唐", "王维"],
        ["醉卧沙场君莫笑", "古来征战几人回", 1, "凉州词（其一）", "唐", "王翰"],
        ["秦时明月汉时关", "万里长征人未还", 1, "出塞（其一）", "唐", "王昌龄"],
        ["劝君更尽一杯酒", "西出阳关无故人", 1, "送元二使安西", "唐", "王维"],
        ["莫愁前路无知己", "天下谁人不识君", 1, "别董大（其一）", "唐", "高适"],
        ["春潮带雨晚来急", "野渡无人舟自横", 1, "滁州西涧", "唐", "韦应物"],
        ["路人借问遥招手", "怕得鱼惊不应人", 1, "小儿垂钓", "唐", "胡令能"],
        ["远上寒山石径斜", "白云生处有人家", 1, "山行", "唐", "杜牧"],
        ["清明时节雨纷纷", "路上行人欲断魂", 1, "清明", "唐", "杜牧"],
        ["粉骨碎身浑不怕", "要留清白在人间", 1, "石灰吟", "明", "于谦"],
      ],
      秋: [
        ["窗含西岭千秋雪", "门泊东吴万里船", 0, "绝句（两个黄鹂鸣翠柳）", "唐", "杜甫"],
        ["湖光秋月两相和", "潭面无风镜未磨", 0, "望洞庭", "唐", "刘禹锡"],
        ["春种一粒粟", "秋收万颗子", 1, "悯农（其一）", "唐", "李绅"],
        ["常恐秋节至", "焜黄华叶衰", 0, "长歌行", "汉", "乐府民歌"],
        ["解落三秋叶", "能开二月花", 0, "风", "唐", "李峤"],
        ["不知明镜里", "何处得秋霜", 1, "秋浦歌（其十五）", "唐", "李白"],
        ["天地英雄气", "千秋尚凛然", 1, "蜀先主庙", "唐", "刘禹锡"],
        ["愁因薄暮起", "兴是清秋发", 1, "秋登兰山寄张五", "唐", "孟浩然"],
        ["不觉碧山暮", "秋云暗几重", 1, "听蜀僧濬弹琴", "唐", "李白"],
        ["古台摇落后", "秋日望乡心", 1, "秋日登吴公台上寺远眺", "唐", "刘长卿"],
        ["近种篱边菊", "秋来未着花", 1, "寻陆鸿渐不遇", "唐", "皎然"],
        ["云中君不见", "竟夕自悲秋", 1, "楚江怀古", "唐", "马戴"],
      ],
      柳: [
        ["两个黄鹂鸣翠柳", "一行白鹭上青天", 0, "绝句（两个黄鹂鸣翠柳）", "唐", "杜甫"],
        ["渭城朝雨浥轻尘", "客舍青青柳色新", 1, "送元二使安西", "唐", "王维"],
        ["最是一年春好处", "绝胜烟柳满皇都", 1, "早春呈水部张十八员外（其一）", "唐", "韩愈"],
        ["草长莺飞二月天", "拂堤杨柳醉春烟", 1, "村居", "清", "高鼎"],
        ["羌笛何须怨杨柳", "春风不度玉门关", 0, "凉州词（其一）", "唐", "王之涣"],
        ["忽过新丰市", "还归细柳营", 1, "观猎", "唐", "王维"],
        ["岭猿同旦暮", "江柳共风烟", 1, "新年作", "唐", "刘长卿"],
        ["云霞出海曙", "梅柳渡江春", 1, "和晋陵陆丞相早春游望", "唐", "杜审言"],
        ["复值接舆醉", "狂歌五柳前", 1, "辋川闲居赠裴秀才迪", "唐", "王维"],
        ["小雨纤纤风细细", "万家杨柳青烟里", 1, "渔家傲·小雨纤纤风细细", "宋", "朱服"],
        ["波上马嘶看棹去", "柳边人歇待船归", 1, "利州南渡", "唐", "温庭筠"],
        ["春城无处不飞花", "寒食东风御柳斜", 1, "寒食", "唐", "韩翃"],
      ],
      鸟: [
        ["春眠不觉晓", "处处闻啼鸟", 1, "春晓", "唐", "孟浩然"],
        ["千山鸟飞绝", "万径人踪灭", 0, "江雪", "唐", "柳宗元"],
        ["众鸟高飞尽", "孤云独去闲", 0, "独坐敬亭山", "唐", "李白"],
        ["蝉噪林逾静", "鸟鸣山更幽", 1, "入若耶溪", "南朝梁", "王籍"],
        ["春去花还在", "人来鸟不惊", 1, "画", "古诗", "佚名"],
        ["花隐掖垣暮", "啾啾栖鸟过", 1, "春宿左省", "唐", "杜甫"],
        ["漠漠帆来重", "冥冥鸟去迟", 1, "赋得暮雨送李曹", "唐", "韦应物"],
        ["江雨霏霏江草齐", "六朝如梦鸟空啼", 1, "金陵图", "唐", "韦庄"],
        ["梦中未比丹青见", "暗里忽惊山鸟啼", 1, "鹧鸪天·肥水东流无尽期", "宋", "姜夔"],
        ["月出惊山鸟", "时鸣春涧中", 0, "鸟鸣涧", "唐", "王维"],
        ["江碧鸟逾白", "山青花欲燃", 0, "绝句二首（其二）", "唐", "杜甫"],
        ["侧见双翠鸟", "巢在三珠树", 0, "感遇（四首之一）", "唐", "张九龄"],
      ],
      草: [
        ["迟日江山丽", "春风花草香", 1, "绝句（迟日江山丽）", "唐", "杜甫"],
        ["离离原上草", "一岁一枯荣", 0, "赋得古原草送别（节选）", "唐", "白居易"],
        ["草长莺飞二月天", "拂堤杨柳醉春烟", 0, "村居", "清", "高鼎"],
        ["天街小雨润如酥", "草色遥看近却无", 1, "早春呈水部张十八员外（其一）", "唐", "韩愈"],
        ["蓬头稚子学垂纶", "侧坐莓苔草映身", 1, "小儿垂钓", "唐", "胡令能"],
        ["谁言寸草心", "报得三春晖", 0, "游子吟", "唐", "孟郊"],
        ["独怜幽草涧边生", "上有黄鹂深树鸣", 0, "滁州西涧", "唐", "韦应物"],
        ["白云依静渚", "春草闭闲门", 1, "寻南溪常道士", "唐", "刘长卿"],
        ["种豆南山下", "草盛豆苗稀", 1, "归园田居（其三）", "东晋", "陶渊明"],
        ["出塞复入塞", "处处黄芦草", 1, "塞上曲", "唐", "王昌龄"],
        ["新年都未有芳华", "二月初惊见草芽", 1, "春雪", "唐", "韩愈"],
        ["南北驱驰报主情", "江花边草笑平生", 1, "马上作", "明", "戚继光"],
      ],
      红: [
        ["白毛浮绿水", "红掌拨清波", 1, "咏鹅", "唐", "骆宾王"],
        ["接天莲叶无穷碧", "映日荷花别样红", 1, "晓出净慈寺送林子方（其二）", "宋", "杨万里"],
        ["停车坐爱枫林晚", "霜叶红于二月花", 1, "山行", "唐", "杜牧"],
        ["春色满园关不住", "一枝红杏出墙来", 1, "游园不值", "宋", "叶绍翁"],
        ["桃花一簇开无主", "可爱深红爱浅红", 1, "江畔独步寻花（其五）", "唐", "杜甫"],
        ["等闲识得东风面", "万紫千红总是春", 1, "春日", "宋", "朱熹"],
        ["晓看红湿处", "花重锦官城", 0, "春夜喜雨", "唐", "杜甫"],
        ["日出江花红胜火", "春来江水绿如蓝", 0, "忆江南·江南好", "唐", "白居易"],
        ["千里莺啼绿映红", "水村山郭酒旗风", 0, "江南春", "唐", "杜牧"],
        ["素手青条上", "红妆白日鲜", 1, "子夜吴歌（春歌）", "唐", "李白"],
        ["寥落古行宫", "宫花寂寞红", 1, "行宫", "唐", "元稹"],
        ["绿蚁新醅酒", "红泥小火炉", 1, "问刘十九", "唐", "白居易"],
      ],
      白: [
        ["白日依山尽", "黄河入海流", 0, "登鹳雀楼", "唐", "王之涣"],
        ["白毛浮绿水", "红掌拨清波", 0, "咏鹅", "唐", "骆宾王"],
        ["远上寒山石径斜", "白云生处有人家", 1, "山行", "唐", "杜牧"],
        ["白发三千丈", "缘愁似个长", 0, "秋浦歌（其十五）", "唐", "李白"],
        ["小时不识月", "呼作白玉盘", 1, "古朗月行（节选）", "唐", "李白"],
        ["小娃撑小艇", "偷采白莲回", 1, "池上（其二）", "唐", "白居易"],
        ["两个黄鹂鸣翠柳", "一行白鹭上青天", 1, "绝句（两个黄鹂鸣翠柳）", "唐", "杜甫"],
        ["遥望洞庭山水翠", "白银盘里一青螺", 1, "望洞庭", "唐", "刘禹锡"],
        ["黑云翻墨未遮山", "白雨跳珠乱入船", 1, "六月二十七日望湖楼醉书（其一）", "宋", "苏轼"],
        ["梅子金黄杏子肥", "麦花雪白菜花稀", 1, "四时田园杂兴（其二十五）", "宋", "范成大"],
        ["粉骨碎身浑不怕", "要留清白在人间", 1, "石灰吟", "明", "于谦"],
        ["黄河远上白云间", "一片孤城万仞山", 0, "凉州词（其一）", "唐", "王之涣"],
      ],
    },
    pi = "",
    Zi = "e398c57500",
    gi = {},
    select = (i) => document.querySelector(i),
    B = (i) => Array.from(document.querySelectorAll(i)),
    o = (i, e) => (select(i).innerHTML = e),
    xi = {
      tiles:
        '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M17.5 14v7M14 17.5h7"/>',
      feather: '<path d="M3 22 16 9M6 19l1-7 9-9q5-2 6 3l-2 6-5 1 3 1-5 4z"/>',
      duel: '<circle cx="9" cy="8" r="3.6"/><path d="M2 20q0-6 7-6t7 6M16 4.5q6 3 0 7m2 3q4 1 4 5"/>',
      book: '<path d="M2 4q5-1 10 2 5-3 10-2v15q-5-1-10 2-5-3-10-2ZM12 6v15"/>',
      help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.6 2.55A3 3 0 0 0 12 14m0 3v.2"/>',
      sound: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
      bulb: '<path d="M9 17h6q0-2 2-4a7 7 0 1 0-10 0q2 2 2 4ZM10 20h4m-3 2h2M9 9q0-3 3-3"/>',
      tick: '<path d="m4 12 5 5 11-11" stroke-width="2.4"/>',
      close: '<path d="M6 6l12 12M6 18 18 6"/>',
      arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      right: '<path d="m9 5 7 7-7 7"/>',
      undo: '<path d="m9 5-7 6 7 6M3 11h11q7 0 7 8"/>',
      change: '<path d="M3 7h17l-4-4M21 17H4l4 4"/>',
      refresh: '<path d="M4 10a8.4 8.4 0 1 1 1 7M4 4v6h6"/>',
      glass: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
      time: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v7l4 1"/>',
      flag: '<path d="M5 21V3q4-2 8 1t7 0v10q-3 3-7 0t-8-1"/>',
      flower:
        Array.from(
          {
            length: 5,
          },
          (i, e) =>
            '<path transform="rotate(' +
            e * 72 +
            ' 12 12)" d="M12 13C5 8 7-1 12 3C17-1 19 8 12 13" fill="currentColor" stroke="none"/>',
        ).join("") + '<circle cx="12" cy="12" r="1.8" fill="#fff4cb" stroke="none"/>',
    },
    W = (i, e = 20) =>
      '<svg aria-hidden="true" class="ico" width="' +
      e +
      '" height="' +
      e +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">' +
      xi[i] +
      "</svg>",
    D = (i) =>
      Array.from(
        {
          length: i,
        },
        (e, u) => u,
      ),
    x = (i) => {
      i = i.slice();
      for (let e = i.length - 1; e > 0; e--) {
        let u = Math.floor(Math.random() * (e + 1));
        [i[e], i[u]] = [i[u], i[e]];
      }
      return i;
    },
    r = (i, e, u = "") => '<button id="' + i + '" class="' + u + '">' + e + "</button>",
    Xi = ["点字成诗", "自由飞花", "双人对诗"],
    Di = ["tiles", "feather", "duel"],
    R = Object.keys(E),
    h = ["青竹", "红梅"],
    Ci = "tbl.flowers.game.1";
  let S = {
      sound: true,
      key: "花",
      stats: {},
      saved: null,
    },
    A = true;
  try {
    const i = JSON.parse(localStorage.getItem(Ci));
    i && i.stats && R.includes(i.key) && (S = i);
  } catch {
    A = false;
  }
  const V = () => {
      try {
        localStorage.setItem(Ci, JSON.stringify(S));
        A = true;
      } catch {
        A = false;
      }
    },
    Z = select("#audio"),
    O = select("#shade"),
    U = select("#dialog");
  let ri,
    y,
    X = 0,
    m = 0,
    a = S.key,
    n,
    p,
    t,
    f = null,
    Y,
    k,
    g,
    di = false;
  function v(i) {
    var e;
    if (S.sound)
      try {
        Z.pause();
        Z.src = gi[i] || "./audio/" + i + ".mp3";
        (e = Z.play()) == null || e.catch(() => {});
      } catch {}
  }
  function _(i) {
    clearTimeout(ri);
    select("#toast").textContent = i;
    select("#toast").classList.add("show");
    ri = setTimeout(() => select("#toast").classList.remove("show"), 2100);
  }
  function $() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      (o(
        "#petals",
        D(16)
          .map(
            (i) =>
              '<i style="--px:' +
              Math.floor(Math.random() * 99) +
              "%;--delay:" +
              Math.random() * 0.45 +
              's"></i>',
          )
          .join(""),
      ),
      setTimeout(() => o("#petals", ""), 2500));
  }
  function d() {
    X++;
    O.hidden = true;
    document.body.classList.remove("lock");
    y != null &&
      y.isConnected &&
      !y.disabled &&
      y.focus({
        preventScroll: true,
      });
  }
  function w(i, e, u = "") {
    O.hidden && (y = document.activeElement);
    O.hidden = false;
    document.body.classList.add("lock");
    X++;
    U.className = u;
    U.innerHTML =
      '<div class="modalHead"><h3 id="cap">' +
      i +
      '</h3><button id="close" aria-label="关闭">' +
      W("close", 23) +
      "</button></div>" +
      e;
    U.scrollTop = 0;
    select("#close").focus({
      preventScroll: true,
    });
    return X;
  }
  function ii() {
    const i = m === 2 && t.active;
    o(
      "nav",
      Xi.map(
        (e, u) =>
          '<button data-mode="' +
          u +
          '" aria-pressed="' +
          (m === u) +
          '">' +
          W(Di[u]) +
          "<span>" +
          e +
          "</span></button>",
      ).join(""),
    );
    o("#sound", W(S.sound ? "sound" : "mute", 21));
    select("#sound").title = S.sound ? "关闭音效" : "打开音效";
    select("#sound").setAttribute("aria-label", select("#sound").title);
    select("#sound").setAttribute("aria-pressed", S.sound);
    o("#help", W("help") + "玩法");
    o("#lib", W("book") + "诗库");
    select("#lib").disabled = select("#help").disabled = !!i;
    o("#change", W(i ? "flag" : "change", 17) + (i ? "结束对局" : "换令字"));
    select("#key").textContent = a;
  }
  function Ki() {
    const i = D(5)
      .map(
        (e) =>
          '<path transform="rotate(' +
          72 * e +
          ' 60 60)" d="M60 64 C25 40 32 3 52 6 Q57 6 60 10 Q63 6 68 6 C88 3 95 40 60 64" fill="url(#pink)" stroke="#e99988" stroke-width="1.1"/>',
      )
      .join("");
    o(
      "#bloom",
      '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="pink" x2="0" y2="1"><stop stop-color="#f9b4a5"/><stop offset=".29" stop-color="#ffded0"/><stop offset="1" stop-color="#fff6db"/></linearGradient></defs>' +
        i +
        '<circle cx="60" cy="60" r="36" fill="#fff7df" stroke="#cc9250" stroke-width="1"/><circle cx="60" cy="60" r="32.7" fill="none" stroke="#ebc892" stroke-width=".9"/></svg>',
    );
  }
  const Q = (i) => i.split(a).join("<em>" + a + "</em>"),
    z = (i) => i[1] + " · " + i[2] + "《" + i[0] + "》";
  function ci(i, e, u) {
    o(
      "#meter",
      "<b>第 <strong>" +
        Math.min(5, i + 1) +
        "</strong> / 5 " +
        (m ? "句" : "题") +
        '</b><div class="dots">' +
        D(5)
          .map(
            (I) =>
              '<span class="' +
              (I < i + Number(u) ? "filled" : I === i ? "here" : "") +
              '">' +
              W("flower", 16) +
              "</span>",
          )
          .join("") +
        "</div>",
    );
    select("#meter").title = "当前 " + e + " 分";
  }
  function H(i) {
    const e = select("#status");
    e && ((e.textContent = i), e.classList.toggle("error", !!i));
  }
  function wi(i, e, u) {
    const I = i === 0 ? "点字成诗" : "自由飞花",
      s = i + a,
      L = S.stats[s] || 0;
    S.stats[s] = Math.max(L, e);
    V();
    w(
      a + "字令 · 完成",
      '<div class="summary"><h4>' +
        I +
        "</h4><b>" +
        e +
        " <small>/ 100 分</small></b><p>本令最佳 " +
        S.stats[s] +
        ' 分</p></div><div class="verses">' +
        u +
        '</div><div class="pair">' +
        r("other", "换令字", "line") +
        r("again", "再来一局", "primary") +
        "</div>",
      "result",
    );
    v("crown");
  }
  function ei(i, e, u = "") {
    return (
      '<div class="record">' +
      (u ? "<b>" + u + "</b>" : "") +
      "<strong>" +
      Q(e) +
      "</strong><small>" +
      z(i) +
      "</small></div>"
    );
  }
  function Mi() {
    w(
      "玩法说明",
      '<div class="rules"><h4>点字成诗</h4><p>看令字和已给的半句，按顺序点字补齐诗句。点已填的字可以撤掉它。每局 5 题，每题 20 分。用过提示或答错后再答对得 10 分，查看答案得 0 分。</p><h4>自由飞花</h4><p>每次输入含令字的一句诗，令字在哪个位置都可以。连写相邻的上下句也算一次。集齐 5 句，独立答对每句 20 分，获得提示后每句 10 分。</p><h4>双人对诗</h4><p>两人共用一台设备，轮流接诗，想好了再答。答对得 1 分，想不出就点“让题”，对方得 1 分。先到 3 分获胜。</p><h4>判题规则</h4><p>自由飞花和双人对诗按本地诗库匹配，每句至少 3 个字，忽略空格和标点。不能重复已经用过的含令字诗句。未收录的诗句或不同版本的写法可能无法识别。</p><p class="muted">点字进度、音效和最佳成绩仅存在当前浏览器。换令字会开始新一局。</p></div>' +
        r("closeHelp", "开始玩", "primary"),
    );
  }
  function oi() {
    const i =
      '<p class="muted">选择一个令字，开始新一局</p><div class="keys">' +
      R.map(
        (e) => '<button data-key="' + e + '" class="' + (e === a ? "chosen" : "") + '">' + e + "</button>",
      ).join("") +
      "</div>" +
      r("random", W("change") + "随机换一个", "primary");
    w("选择令字", i);
  }
  function ui(i = false) {
    const e = (n == null ? undefined : n.key) === a ? n.ids : [],
      u = D(E[a].length);
    n = {
      key: a,
      ids: i ? u.slice(0, 5) : x(u.filter((I) => !e.includes(I))).slice(0, 5),
      i: 0,
      points: 0,
      log: [],
    };
    ki();
  }
  function q() {
    return E[a][n.ids[n.i]];
  }
  function ki() {
    const i = q(),
      e = i[i[2]],
      u = x(Array.from("风夜花水山雪云日月灯春草落星心人知林").filter((s) => !e.includes(s))).slice(0, 2);
    let I = x([...e, ...u]);
    !n.i && a === "花" && n.ids[0] === 0 && (I = [e[3], "雨", e[0], e[4], e[2], "春", e[1]]);
    I.join("").includes(e) && I.reverse();
    Object.assign(n, {
      solved: false,
      help: false,
      error: false,
      tiles: I,
      picked: [],
      bonus: 0,
    });
    j();
  }
  function j() {
    S.saved = n;
    V();
  }
  function Ai(i) {
    return ei([i[3], i[4], i[5]], i[0] + "，" + i[1]);
  }
  function Hi() {
    wi(0, n.points, n.ids.map((i) => Ai(E[a][i])).join(""));
  }
  function Ii() {
    const i = n,
      e = q(),
      u = e[2],
      I = e[u],
      s = i.solved;
    ci(i.i, i.points, s);
    const L =
        '<div class="slots ' + (I.length === 7 ? "seven" : "") + '" id="slots" aria-label="待填诗句"></div>',
      b = '<div class="given">' + Q(e[1 - u]) + (u ? "，" : "。") + "</div>";
    o(
      "#area",
      '<div class="couplet">' +
        (u ? b + L : L + b) +
        "</div>" +
        (s
          ? '<div class="answered"><b>' +
            W(i.bonus ? "tick" : "book", 19) +
            (i.bonus ? "答对了，得 " + i.bonus + " 分" : "一起读一读") +
            "</b><span>" +
            z(e.slice(3)) +
            '</span></div><div class="actionbar">' +
            r("goNext", i.i === 4 ? "查看成绩" : "下一题 " + W("arrow"), "primary") +
            "</div>"
          : '<div id="status" aria-live="polite"></div><div id="tiles" class="' +
            (i.tiles.length === 9 ? "nine" : "") +
            '">' +
            i.tiles
              .map(
                (C, K) =>
                  '<button data-pick="' + K + '" class="' + (C === a ? "hit" : "") + '">' + C + "</button>",
              )
              .join("") +
            '</div><div class="actionbar">' +
            r("hint", W("bulb") + (i.help ? "再提示" : "提示"), "line") +
            r("check", "确认诗句 " + W("tick"), "primary") +
            r("undo", W("undo") + "撤回", "line") +
            "</div>"),
    );
    si();
  }
  function si() {
    const i = n,
      e = q(),
      u = e[e[2]],
      I = i.picked.map((s) => i.tiles[s]).join("");
    o(
      "#slots",
      D(u.length)
        .map((s, L) => {
          const b = i.solved ? u[L] : I[L] || "";
          return (
            '<button class="' +
            (b ? "has " : "") +
            (b === a ? "hit " : "") +
            (L === I.length ? "next" : "") +
            '" ' +
            (b && !i.solved
              ? 'data-remove="' + L + '" aria-label="撤掉' + b + '"'
              : 'disabled aria-label="第' + (L + 1) + '个位置"') +
            ">" +
            b +
            "</button>"
          );
        })
        .join(""),
    );
    !i.solved &&
      (B("[data-pick]").forEach((s, L) => {
        s.disabled = i.picked.includes(L);
        s.classList.toggle("used", s.disabled);
      }),
      (select("#check").disabled = I.length !== u.length),
      (select("#undo").disabled = !I.length),
      o("#status", "点选下方汉字，补出含“<em>" + a + "</em>”的" + (e[2] ? "下一句" : "上一句")),
      select("#status").classList.remove("error"));
  }
  function Oi(i) {
    const e = q();
    if (!(n.solved || n.picked.includes(i))) {
      if (n.picked.length >= e[e[2]].length) {
        _("已填满，点上方的字可以撤掉");
        return;
      }
      n.picked.push(i);
      v("tap");
      j();
      si();
    }
  }
  function li(i) {
    n.solved || !n.picked.length || (n.picked.splice(i, 1), v("tap"), j(), si());
  }
  function Fi() {
    const i = q(),
      e = i[i[2]];
    n.help = true;
    j();
    select("#hint").lastChild.textContent = "再提示";
    w(
      "诗句提示",
      '<p class="muted">' +
        z(i.slice(3)) +
        '</p><p class="clue">' +
        [...e].map((u, I) => (I === 0 || I === e.length - 1 || u === a ? Q(u) : "○")).join(" ") +
        '</p><p class="muted">本题答对得 10 分，直接看答案得 0 分。</p><div class="pair">' +
        r("showAnswer", "看答案", "line") +
        r("tryAgain", "继续想想", "primary") +
        "</div>",
    );
    v("tap");
  }
  function N(i = false) {
    const e = n;
    if (e.solved) return;
    const u = q(),
      I = u[u[2]],
      s = e.picked.map((L) => e.tiles[L]).join("");
    if ((i && d(), !i)) {
      if (s.length !== I.length) return;
      if (I !== s) {
        e.error = true;
        j();
        v("retry");
        const L = [...I].findIndex((b, C) => b !== s[C]);
        H("第 " + (L + 1) + " 个字再想想，点已填的字可以撤掉。");
        B("#slots button")[L].classList.add("wrong");
        return;
      }
    }
    e.solved = true;
    e.bonus = i ? 0 : e.help || e.error ? 10 : 20;
    e.points += e.bonus;
    j();
    Ii();
    v(i ? "sail" : "star");
    i || $();
  }
  function Gi() {
    if (n.solved) {
      if (n.i === 4) {
        Hi();
        return;
      }
      n.i++;
      ki();
      Ii();
      v("sail");
    }
  }
  const F = (i) => i.replace(/[\s。，、？！：；“”‘’「」『』﹑,.!?;:·《》"'（）()—…\-]/g, "");
  function yi() {
    return (
      Y ||
      ((Y = (
        pi
          ? Promise.resolve(pi)
          : new Promise((i, e) => {
              const u = document.createElement("script");
              u.src = "./assets/" + Zi + ".js";
              u.onerror = () => {
                u.remove();
                e(new Error("data"));
              };
              u.onload = () => {
                const I = window.petalBook;
                delete window.petalBook;
                u.remove();
                I ? i(I) : e(new Error("data"));
              };
              document.head.append(u);
            })
      )
        .then((i) => {
          f = vi(i);
          k = new Map();
          g = new Map();
          f.forEach((e, u) => {
            const I = e[3].map(F);
            for (let s = 0; s < I.length; s++) {
              const L = I[s];
              if (L && (L.length >= 3 && !k.has(L) && k.set(L, u), s + 1 < I.length)) {
                const b = L + I[s + 1];
                g.has(b) || g.set(b, [L, I[s + 1], u]);
              }
            }
          });
          di = true;
        })
        .catch((i) => {
          throw ((Y = null), i);
        })),
      Y)
    );
  }
  function Ei(i, e) {
    const u = F(i);
    if (!u) return "先输入一句诗吧。";
    if (!u.includes(a)) return "这句里还没有令字“" + a + "”。";
    if (u.length < 3) return "请写出完整的诗句，至少 3 个字。";
    if (!/^[㐀-鿿\u{20000}-\u{323AF}]+$/u.test(u)) return "请只输入中文诗句，不用写作者和篇名。";
    let I = [],
      s;
    if (k.has(u)) ((I = [u]), (s = k.get(u)));
    else if (g.has(u)) {
      const L = g.get(u);
      s = L[2];
      I = L.slice(0, 2).filter((b) => b.length >= 3 && b.includes(a));
    }
    return I.length
      ? I.some((L) => e.includes(L))
        ? "这句已经用过了，换一句试试。"
        : {
            s: I[0],
            id: s,
            taken: I,
          }
      : "本地诗库暂未收录这个写法，请核对或换一句。";
  }
  function Qi() {
    return Array.from(k, ([i, e]) => ({
      s: i,
      id: e,
    })).filter((i) => i.s.includes(a));
  }
  function ni(i) {
    return i.map((e) => ei(f[e.id], e.s, e.player !== undefined ? h[e.player] : "")).join("");
  }
  async function Wi() {
    if (m === 2 && t.active) return;
    const i = w("诗句库", '<div id="shelf"><p class="muted">正在打开诗库…</p></div>', "library");
    try {
      await yi();
    } catch {
      X === i && o("#shelf", '<p class="muted">暂时无法读取诗库。</p>' + r("libRetry", "重试", "primary"));
      return;
    }
    if (i !== X) return;
    o(
      "#shelf",
      '<label class="searchbox">' +
        W("glass") +
        '<input type="search" id="query" maxlength="40" placeholder="搜诗句、篇名或作者" autocomplete="off"></label><div class="filters">' +
        r("related", "含“" + a + "”的诗句") +
        r("all", "全部诗句") +
        '</div><p id="found"></p><div id="hits"></div>',
    );
    let e = true;
    function u() {
      const I = F(select("#query").value);
      select("#related").classList.toggle("chosen", e);
      select("#all").classList.toggle("chosen", !e);
      const s = [];
      for (const [C, K] of k) {
        if (e && !C.includes(a)) continue;
        const ti = f[K];
        (I && !C.includes(I) && !F(ti[0]).includes(I) && !ti[2].includes(I)) ||
          s.push({
            s: C,
            id: K,
          });
      }
      select("#found").textContent = "共 " + s.length + " 句";
      o("#hits", "");
      let L = 0;
      function b() {
        if (
          (select("#hits").insertAdjacentHTML("beforeend", ni(s.slice(L, L + 25))), (L += 25), L < s.length)
        ) {
          const C = document.createElement("button");
          C.className = "line";
          C.textContent = "查看更多";
          C.onclick = () => {
            C.remove();
            b();
          };
          select("#hits").appendChild(C);
        }
      }
      s.length ? b() : o("#hits", '<p class="muted">没找到匹配项，试试其他关键词。</p>');
    }
    select("#query").oninput = u;
    select("#related").onclick = () => {
      e = true;
      u();
    };
    select("#all").onclick = () => {
      e = false;
      u();
    };
    u();
  }
  function hi() {
    return (
      '<form id="verseForm"><input id="entry" autocomplete="off" spellcheck="false" maxlength="55" enterkeyhint="done" aria-label="输入含' +
      a +
      '的诗句" placeholder="输入含“' +
      a +
      '”的诗句"><button id="send" type="submit" class="primary">提交' +
      W("arrow", 18) +
      '</button></form><div id="status" aria-live="polite"></div>'
    );
  }
  function fi() {
    const i = select("#entry");
    i.oninput = () => {
      m === 1 && (p.typed = i.value);
      H("");
    };
    select("#verseForm").onsubmit = (e) => {
      e.preventDefault();
      M || Ti();
    };
    i.oncompositionstart = () => {
      M = true;
    };
    i.oncompositionend = () => {
      M = false;
    };
    M = false;
  }
  let M = false;
  function Li() {
    p = {
      items: [],
      used: [],
      typed: "",
      points: 0,
      hint: null,
    };
  }
  function ji() {
    const i = p.items.length === 5;
    ci(Math.min(4, p.items.length), p.points, i);
    const e = p.items[p.items.length - 1];
    let u = "<h2>接一句带“<em>" + a + "</em>”的诗</h2>";
    i
      ? (u =
          "<h2>五句飞花，挑战成功</h2>" +
          r("scoreFree", "查看成绩", "primary") +
          r("history", W("book") + "本局诗句", "textbtn"))
      : (u +=
          '<p class="muted">令字位置不限，也可以连写上下句</p>' +
          hi() +
          '<div class="actionbar">' +
          r("hint", W("bulb") + "提示", "line") +
          r("history", W("book") + "已接 " + p.items.length + " 句", "line") +
          "</div>");
    o(
      "#area",
      '<div class="free">' +
        u +
        (e ? '<div class="recent">' + ei(f[e.id], e.s, "+" + e.plus + " 分") + "</div>" : "") +
        "</div>",
    );
    i || (fi(), (select("#entry").value = p.typed));
  }
  function zi() {
    if (!p.hint) {
      const I = Qi().filter(({ s }) => [5, 7].includes(s.length) && !p.used.includes(s));
      p.hint = x(I.slice(0, 10))[0];
    }
    const { s: i, id: e } = p.hint,
      u = Array.from(i, (I, s) => (I === a || !s || s === i.length - 1 ? Q(I) : "○")).join(" ");
    w(
      "想想这首诗",
      '<p class="muted">' +
        z(f[e]) +
        '</p><p class="clue">' +
        u +
        '</p><p class="muted">获得提示后，本次答对得 10 分。</p>' +
        r("back", "继续接诗", "primary"),
    );
    v("tap");
  }
  function qi() {
    wi(1, p.points, ni(p.items));
  }
  function Ti() {
    if (m === 2 && !t.active) return;
    if (m === 1 && p.items.length >= 5) return;
    const i = Ei(select("#entry").value, m === 1 ? p.used : t.used);
    if (typeof i == "string") {
      H(i);
      v("retry");
      return;
    }
    if (m === 2) {
      G("hit", i);
      return;
    }
    i.plus = p.hint ? 10 : 20;
    p.points += i.plus;
    p.items.push(i);
    p.used.push(...i.taken);
    p.hint = null;
    p.typed = "";
    v("star");
    ji();
    p.items.length === 5
      ? ($(), qi())
      : (H("答对了！再来一句。"),
        select("#status").classList.remove("error"),
        select("#entry").focus({
          preventScroll: true,
        }));
  }
  function T() {
    t = {
      players: [0, 0],
      turn: 0,
      items: [],
      used: [],
      active: false,
      round: 0,
      win: -1,
      tip: "",
    };
  }
  function Ui() {
    return (
      '<div class="board">' +
      h
        .map(
          (i, e) =>
            '<span class="team ' +
            (t.win < 0 && e === t.turn ? "up" : "") +
            '">' +
            i +
            " <strong>" +
            t.players[e] +
            "</strong></span>",
        )
        .join("<b>:</b>") +
      "</div>"
    );
  }
  function ai() {
    const i = t;
    o(
      "#meter",
      i.active
        ? "<b>第 " + (i.round + 1) + " 回合</b>"
        : "<b>双人对诗</b>",
    );
    let e = Ui();
    i.win >= 0
      ? (e += "<h2>" + h[i.win] + " 获胜</h2>" + r("nextDuel", "再来一局", "primary"))
      : i.active
        ? (e +=
            "<h2>轮到" +
            h[i.turn] +
            "，请接诗</h2>" +
            hi() +
            r("pass", W("flag", 17) + "让题，对方得 1 分", "textbtn"))
        : (e +=
            "<h2>" +
            (i.round ? "请交给" + h[i.turn] + "作答" : "双人轮流，先得 3 分获胜") +
            '</h2><p class="muted">' +
            (i.round ? i.tip : "共用一台设备，想好了再接，青竹先答") +
            "</p>" +
            r("startTurn", i.round ? "开始下一回合" : "开始对诗", "primary"));
    i.round && (e += r("history", W("book", 17) + "本局诗句 · " + i.items.length, "textbtn"));
    o("#area", '<div class="duel">' + e + "</div>");
    ii();
    i.active &&
      (fi(),
      select("#entry").focus({
        preventScroll: true,
      }));
  }
  function Pi() {
    t.active || t.win >= 0 || ((t.active = true), ai(), v("tap"));
  }
  function G(i, e) {
    const u = t;
    if (!u.active) return;
    u.active = false;
    O.hidden || d();
    const I = i === "hit",
      s = I ? u.turn : 1 - u.turn;
    I && ((e.player = u.turn), u.items.push(e), u.used.push(...e.taken));
    u.players[s]++;
    u.round++;
    u.turn = 1 - u.turn;
    u.tip = (I ? "答对了" : "本回合让题") + "，" + h[s] + "得 1 分";
    u.players[s] >= 3 ? ((u.win = s), v("crown"), $()) : v(I ? "star" : "retry");
    ai();
    window.scrollTo(0, 0);
  }
  document.addEventListener("visibilitychange", () => document.hidden && Z.pause());
  let J = null;
  function mi(i) {
    J = i;
    w(
      "结束本局？",
      '<p class="muted">当前对局的比分会清空。</p><div class="pair">' +
        r("back", "继续对诗", "line") +
        r("quit", "结束对局", "primary") +
        "</div>",
    );
  }
  function c() {
    if ((ii(), (select("#area").className = "mode" + m), !m)) {
      Ii();
      return;
    }
    if (!di) {
      o("#meter", "");
      o("#area", '<div class="loading">正在准备诗句…</div>');
      yi()
        .then(() => {
          m && c();
        })
        .catch(() => {
          m &&
            o(
              "#area",
              '<div class="loading">诗库暂未加载，请检查文件后重试。' +
                r("reload", "重新加载", "primary") +
                "</div>",
            );
        });
      return;
    }
    m === 1 ? ji() : ai();
  }
  function Ni(i) {
    if (i !== m) {
      if (m === 2 && (t.active || t.round) && t.win < 0) {
        mi(() => {
          m = i;
          c();
        });
        return;
      }
      m = i;
      c();
      v("sail");
    }
  }
  function Ji(i, e = false) {
    const u = () => {
      a = i;
      S.key = i;
      ui(!e && i === "花" && (n == null ? undefined : n.key) !== "花");
      Li();
      T();
      c();
      v("sail");
    };
    if ((d(), m === 2 && (t.active || t.round) && t.win < 0)) {
      mi(u);
      return;
    }
    u();
  }
  function bi() {
    d();
    m === 1 ? Li() : m === 2 ? T() : ui();
    v("sail");
    c();
  }
  function Bi() {
    const i = m === 1 ? p.items : t.items;
    w(
      "本局诗句",
      i.length
        ? '<div class="verses">' + ni(i) + "</div>"
        : '<p class="muted">还没有接过诗，快来试试吧。</p>',
    );
  }
  const P = {
    help: Mi,
    lib: Wi,
    libRetry: Wi,
    sound: () => {
      Z.pause();
      S.sound = !S.sound;
      V();
      ii();
      v("tap");
      _(S.sound ? "音效已开启" : "音效已关闭");
    },
    close: d,
    back: d,
    closeHelp: d,
    tryAgain: d,
    change: () => {
      m === 2 && t.active ? mi(() => c()) : oi();
    },
    random: () => Ji(x(R.filter((i) => i !== a))[0]),
    other: oi,
    again: bi,
    reload: c,
    hint: () => (m === 0 ? Fi() : zi()),
    undo: () => li(n.picked.length - 1),
    check: () => N(),
    showAnswer: () => N(true),
    goNext: Gi,
    history: Bi,
    scoreFree: qi,
    nextDuel: bi,
    startTurn: Pi,
    pass: () => G("pass"),
    quit: () => {
      d();
      T();
      J == null || J();
      J = null;
    },
  };
  document.addEventListener("click", (i) => {
    var I;
    const e = i.target.closest("button");
    if (!e || e.disabled || e.id === "send") return;
    const u = e.dataset;
    "mode" in u
      ? Ni(+u.mode)
      : "pick" in u
        ? Oi(+u.pick)
        : "remove" in u
          ? li(+u.remove)
          : "key" in u
            ? Ji(u.key)
            : (I = P[e.id]) == null || I.call(P);
  });
  O.addEventListener("click", (i) => {
    i.target === O && d();
  });
  document.addEventListener("keydown", (i) => {
    if (!(i.isComposing || i.metaKey || i.ctrlKey || i.altKey)) {
      if (!O.hidden) {
        if ((i.key === "Escape" && d(), i.key === "Tab")) {
          const e = B("#dialog button,#dialog input"),
            u = e[0],
            I = e[e.length - 1];
          ((i.shiftKey && document.activeElement === u) || (!i.shiftKey && document.activeElement === I)) &&
            (i.preventDefault(), (i.shiftKey ? I : u).focus());
        }
        return;
      }
      m !== 0 ||
        n.solved ||
        (i.key === "Backspace" && (i.preventDefault(), li(n.picked.length - 1)),
        /^[1-9]$/.test(i.key) && +i.key <= n.tiles.length && Oi(+i.key - 1),
        i.key === "Enter" && document.activeElement.tagName !== "BUTTON" && N());
    }
  });
  Ki();
  var Si;
  S.saved && S.saved.key === a && ((Si = S.saved.ids) == null ? undefined : Si.length) === 5
    ? (n = S.saved)
    : ui(true);
  Li();
  T();
  c();
  A || _("当前浏览器无法保存进度");
})();
