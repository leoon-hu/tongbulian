"use strict";

(() => {
  const [f, b, z, ze, qe] = [
      [
        ["河池洋沙湖波", "氵氵氵氵氵", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "35442880422f"],
        ["松树杨柳桃桥", "木木木木木", [4, 4, 4, 4, 4], [4, 4, 4, 4, 4], "c5b756df5b85"],
        ["花苗芽荷菊莲", "艹艹艹艹艹", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "024779ca951f"],
        ["招摇投探描挥", "扌扌扌扌扌", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "e02524f68bf6"],
        ["吹呼鸣呐吟嘴", "口口口口口", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "15f6be38a77f"],
        ["晴明暖晒晓旷", "日日日日日", [4, 4, 4, 4, 4], [4, 4, 4, 4, 4], "f762e739af1f"],
        ["伴优伟停修健", "亻亻亻亻亻", [2, 2, 2, 2, 2], [2, 2, 2, 2, 2], "faf35325e30e"],
        ["诗读谈评议诺", "讠讠讠讠讠", [2, 2, 2, 2, 2], [2, 2, 2, 2, 2], "e16f0d5c1fc7"],
        ["跑跳路距踪蹄", "足足足足足", [7, 7, 7, 7, 7], [7, 7, 7, 7, 7], "6fdceb4158c6"],
        ["字室宅守宙窗", "宀宀宀宀宀", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "03c7143f3ade"],
        ["蛙蚊蝶虹蚁蝉", "虫虫虫虫虫", [6, 6, 6, 6, 6], [6, 6, 6, 6, 6], "62d6785fad84"],
        ["城坡墙堤址增", "土土土土土", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "9bf9306aa899"],
        ["忘愿感态忠悲", "心心心心心", [-4, -4, -4, -4, -4], [-4, -4, -4, -4, -4], "78a8f1d2e5ba"],
        ["灯燃烁煤熄炊", "火火火火火", [4, 4, 4, 4, 4], [4, 4, 4, 4, 4], "004599b4d1a0"],
        ["针钢铜锤镜锄", "钅钅钅钅钅", [5, 5, 5, 5, 5], [5, 5, 5, 5, 5], "d5d5b64dd957"],
        ["肚胆腕腮腊腾", "月月月月月", [4, 4, 4, 4, 4], [4, 4, 4, 4, 4], "8a3168c7fbea"],
        ["笛箱筷笋等签", "竹竹竹竹竹", [6, 6, 6, 6, 6], [6, 6, 6, 6, 6], "46c8ea6e2008"],
        ["红细纹绳绘缓", "纟纟纟纟纟", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "8631c5182507"],
        ["惊忧惧怀悦惯", "忄忄忄忄忄", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "c8b10ec7634f"],
        ["鸭鸽鹃鸥鹊鸦", "鸟鸟鸟鸟鸟", [-5, -5, -5, -5, -5], [-5, -5, -5, -5, -5], "e091050e7930"],
        ["连达选适迈迁", "辶辶辶辶辶", [-3, -3, -3, -3, -3], [-3, -3, -3, -3, -3], "304179604508"],
        ["径待徐徊彻律", "彳彳彳彳彳", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "e846c7b05e3e"],
        ["岭峰峡峻崖岗", "山山山山山", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "9071d24bb5b9"],
        ["床店庭序庆鹰", "广广广广广", [3, 3, 3, 3, 3], [3, 3, 3, 3, 3], "f9c5e572e2c8"],
        ["晴明肚坡波河", "日月土皮氵", [4, -4, -3, -5, 3], [4, 4, 3, -5, 3], "1b69a355ff3c"],
        ["跑跳眺盯灯烁", "足兆目丁火", [7, -6, 5, -2, 4], [7, -6, 5, -2, 4], "b0224249329c"],
        ["字宙邮邻岭峰", "宀由阝令山", [3, -5, -2, 5, 3], [3, 5, -2, -5, 3], "2f1ce4d01da5"],
        ["鸽鸣吹欧鸥鸭", "鸟口欠区鸟", [-5, 3, -4, 4, -5], [-5, 3, -4, 4, -5], "f13986f1a089"],
        ["河洋详诗待径", "氵羊讠寺彳", [3, -6, 2, -6, 3], [3, -6, 2, -6, 3], "64f14d72c964"],
        ["纹蚊虹红细苗", "文虫工纟田", [-4, 6, -3, 3, -5], [-4, 6, -3, 3, -5], "38bb4482c4a8"],
        ["莲苗雷霜箱筷", "艹田雨相竹", [3, -5, 8, -9, 6], [3, -5, 8, -9, 6], "7312742d0b3a"],
        ["红细苗花华博", "纟田艹化十", [3, -5, 3, -4, -2], [3, -5, 3, 4, 2], "78214e437d67"],
        ["腮明晨震霜箱", "月日辰雨相", [4, 4, -7, 8, -9], [-4, 4, -7, 8, -9], "2aa832510991"],
        ["庆床桃跳路络", "广木兆足各", [3, -4, -6, 7, -6], [3, 4, -6, 7, -6], "ba2f4a8c533c"],
        ["怀惊景香秋燃", "忄京日禾火", [3, -8, 4, 5, -4], [3, -8, -4, 5, 4], "5684c3d8e193"],
        ["粒粮浪波坡城", "米良氵皮土", [6, -7, 3, -5, 3], [6, -7, 3, -5, 3], "89d88bb7ec9f"],
      ],
      {
        河: ["hé", "江河", "c2b5f06ee04a"],
        池: ["chí", "水池", "15cd3e02f56e"],
        洋: ["yáng", "海洋", "2c6e53f0b286"],
        沙: ["shā", "沙滩", "f7cde504500b"],
        湖: ["hú", "湖水", "bc6d876393ce"],
        波: ["bō", "波浪", "e004685c3fdc"],
        松: ["sōng", "松鼠", "18eaca4d3c16"],
        树: ["shù", "树叶", "a7bb2150ca09"],
        杨: ["yáng", "白杨", "62652cf71cef"],
        柳: ["liǔ", "柳树", "67842bf34bc1"],
        桃: ["táo", "桃花", "b84b8bca88a5"],
        桥: ["qiáo", "石桥", "7459bb941437"],
        花: ["huā", "鲜花", "d91bea041de9"],
        苗: ["miáo", "禾苗", "0258a8017d7d"],
        芽: ["yá", "发芽", "85057251b29f"],
        荷: ["hé", "荷花", "9a8dcd44b9b8"],
        菊: ["jú", "菊花", "831b3af9a553"],
        莲: ["lián", "莲花", "ec6d00b48b7a"],
        招: ["zhāo", "招手", "1d512a5fc1ac"],
        摇: ["yáo", "摇头", "f5ace6e49a4f"],
        投: ["tóu", "投球", "c23ecb862691"],
        探: ["tàn", "探索", "70d0b9e8b3e1"],
        描: ["miáo", "描写", "6914baf5577c"],
        挥: ["huī", "指挥", "7bdb0b21f257"],
        吹: ["chuī", "吹风", "156ef0a2f1cd"],
        呼: ["hū", "呼吸", "b5686eb7cefd"],
        鸣: ["míng", "鸣叫", "4021063b9d01"],
        呐: ["nà", "呐喊", "4a410c13b6bb"],
        吟: ["yín", "吟唱", "b5fe1b4ead7c"],
        嘴: ["zuǐ", "嘴巴", "71639499a1e2"],
        晴: ["qíng", "晴天", "5ad5d85664b8"],
        明: ["míng", "明天", "1a81e6814921"],
        暖: ["nuǎn", "温暖", "6f19c9be25c3"],
        晒: ["shài", "晒干", "6fc2eeea1081"],
        晓: ["xiǎo", "拂晓", "32c855564cbd"],
        旷: ["kuàng", "旷野", "573807fdb9f5"],
        伴: ["bàn", "伙伴", "4a9388de6f4a"],
        优: ["yōu", "优秀", "a48e918e4c54"],
        伟: ["wěi", "伟大", "43b1124ead9f"],
        停: ["tíng", "停车", "5689500011f1"],
        修: ["xiū", "修理", "3c32d4efc551"],
        健: ["jiàn", "健康", "2909834670e5"],
        诗: ["shī", "古诗", "61971992034d"],
        读: ["dú", "读书", "c8c0f28f8efa"],
        谈: ["tán", "交谈", "c4b4dfb338b8"],
        评: ["píng", "评价", "b0f7b650f312"],
        议: ["yì", "商议", "af745e646201"],
        诺: ["nuò", "承诺", "4c43715ea4f0"],
        跑: ["pǎo", "跑步", "c592c569bb83"],
        跳: ["tiào", "跳绳", "40bb10a046b9"],
        路: ["lù", "道路", "106e181e7127"],
        距: ["jù", "距离", "215bf5795aa4"],
        踪: ["zōng", "跟踪", "eba3f42c1186"],
        蹄: ["tí", "马蹄", "e26f9ce0463a"],
        字: ["zì", "汉字", "e5c5c7341a7c"],
        室: ["shì", "教室", "d1b89acef118"],
        宅: ["zhái", "住宅", "d74735d11c5b"],
        守: ["shǒu", "守护", "f4ed796e300c"],
        宙: ["zhòu", "宇宙", "4c94819dcf75"],
        窗: ["chuāng", "窗户", "a2ad97931b8d"],
        蛙: ["wā", "青蛙", "0dd04de9233c"],
        蚊: ["wén", "蚊子", "af9562bd4628"],
        蝶: ["dié", "蝴蝶", "6b13399052df"],
        虹: ["hóng", "彩虹", "e1eb7a41def8"],
        蚁: ["yǐ", "蚂蚁", "4ca1a928a323"],
        蝉: ["chán", "蝉鸣", "b73e6720ca72"],
        城: ["chéng", "城市", "9d4ba6e74114"],
        坡: ["pō", "山坡", "b6b7ad398e07"],
        墙: ["qiáng", "围墙", "749eb7e1233e"],
        堤: ["dī", "河堤", "1fc82b67d2a0"],
        址: ["zhǐ", "地址", "c069b7993397"],
        增: ["zēng", "增加", "4dec6b48aef0"],
        忘: ["wàng", "忘记", "03a47ed892e6"],
        愿: ["yuàn", "愿望", "700a0b109ab2"],
        感: ["gǎn", "感动", "745bcd28cc41"],
        态: ["tài", "形态", "6989f9054f26"],
        忠: ["zhōng", "忠心", "2b907bf858ae"],
        悲: ["bēi", "悲伤", "11ddc4576ff7"],
        灯: ["dēng", "灯光", "176d24797360"],
        燃: ["rán", "燃烧", "b49280aec026"],
        烁: ["shuò", "闪烁", "e5b05a11bafe"],
        煤: ["méi", "煤炭", "52ab162a43c6"],
        熄: ["xī", "熄灭", "f24ee4bd5a6e"],
        炊: ["chuī", "炊烟", "49c2c6c0834b"],
        针: ["zhēn", "针线", "1c59ed0b03f7"],
        钢: ["gāng", "钢铁", "db5fcaae6f7c"],
        铜: ["tóng", "铜铃", "4463c1c25ce7"],
        锤: ["chuí", "铁锤", "5515d41d0bbf"],
        镜: ["jìng", "镜子", "d2de6ac0ceb9"],
        锄: ["chú", "锄头", "9f8555f0b737"],
        肚: ["dù", "肚皮", "b8bc7ac43e2c"],
        胆: ["dǎn", "胆子", "e072a5bca0ca"],
        腕: ["wàn", "手腕", "4a4412883585"],
        腮: ["sāi", "腮红", "98a5ab6a78f2"],
        腊: ["là", "腊月", "996974f49445"],
        腾: ["téng", "腾飞", "ab00c2210efa"],
        笛: ["dí", "笛子", "6eebfa6e9845"],
        箱: ["xiāng", "箱子", "03131b04e168"],
        筷: ["kuài", "筷子", "6767cf82a05e"],
        笋: ["sǔn", "竹笋", "0bf01907156a"],
        等: ["děng", "等待", "0548826c1af8"],
        签: ["qiān", "签字", "d117de57f322"],
        红: ["hóng", "红旗", "fdccf74abdad"],
        细: ["xì", "细雨", "913299662e78"],
        纹: ["wén", "波纹", "25d401d56c6d"],
        绳: ["shéng", "绳子", "de047ce2e271"],
        绘: ["huì", "绘画", "58121c0253e2"],
        缓: ["huǎn", "缓慢", "ae9f352a8d24"],
        惊: ["jīng", "惊喜", "e18c102b5d8c"],
        忧: ["yōu", "忧愁", "365f32617059"],
        惧: ["jù", "恐惧", "ff95d04eb98d"],
        怀: ["huái", "怀抱", "4453065fd48d"],
        悦: ["yuè", "喜悦", "503c9b6023e0"],
        惯: ["guàn", "习惯", "23a2e1e4299d"],
        鸭: ["yā", "烤鸭", "0beaa6c2ed5e"],
        鸽: ["gē", "鸽子", "0d408872d01a"],
        鹃: ["juān", "杜鹃", "3ab2a07fe62b"],
        鸥: ["ōu", "海鸥", "b5622b03e089"],
        鹊: ["què", "喜鹊", "ba02ddbc020f"],
        鸦: ["yā", "乌鸦", "04ca4a3033b5"],
        连: ["lián", "连忙", "07141efe2547"],
        达: ["dá", "到达", "6137d8afcfc6"],
        选: ["xuǎn", "选择", "00da949352c3"],
        适: ["shì", "合适", "91f2a214b97c"],
        迈: ["mài", "迈步", "7a9f45a1ad64"],
        迁: ["qiān", "迁移", "5d2912fcccd5"],
        径: ["jìng", "小径", "078b0c3092bb"],
        待: ["dài", "等待", "6d85bfb3a456"],
        徐: ["xú", "徐缓", "cd5ee6d587cc"],
        徊: ["huái", "徘徊", "c03500282893"],
        彻: ["chè", "彻底", "b4004eef3b16"],
        律: ["lǜ", "纪律", "0256b1e16e38"],
        岭: ["lǐng", "山岭", "7998eb6006fa"],
        峰: ["fēng", "山峰", "c02dfa45261e"],
        峡: ["xiá", "峡谷", "a4445e878213"],
        峻: ["jùn", "严峻", "69ae07f847e8"],
        崖: ["yá", "悬崖", "8a02387467d5"],
        岗: ["gǎng", "岗位", "965d492afbae"],
        床: ["chuáng", "木床", "675d16e7cf54"],
        店: ["diàn", "商店", "822841494cab"],
        庭: ["tíng", "家庭", "8956d380e3ff"],
        序: ["xù", "顺序", "95bfd017342a"],
        庆: ["qìng", "庆祝", "0f09af68ed2d"],
        鹰: ["yīng", "老鹰", "383bedd96da4"],
        眺: ["tiào", "眺望", "5f4227bf0dd4"],
        盯: ["dīng", "盯住", "9b37a2f1bd95"],
        邮: ["yóu", "邮票", "0d43631749fe"],
        邻: ["lín", "邻居", "c6d087514d13"],
        欧: ["ōu", "欧洲", "e6f5f1ffda69"],
        详: ["xiáng", "详细", "f61e7bfa98a8"],
        雷: ["léi", "雷雨", "97e0c10d1e27"],
        霜: ["shuāng", "秋霜", "c8e0012a7ab6"],
        华: ["huá", "中华", "945d70032bd3"],
        博: ["bó", "博士", "b0f57f131054"],
        晨: ["chén", "早晨", "f61a99fe4954"],
        震: ["zhèn", "地震", "be94fb6f3fd0"],
        络: ["luò", "网络", "ed0db0de4e68"],
        景: ["jǐng", "风景", "c43ca42b47b6"],
        香: ["xiāng", "香味", "58a2d4f50ee8"],
        秋: ["qiū", "秋天", "5cc6227b698d"],
        粒: ["lì", "颗粒", "f740e09ebb54"],
        粮: ["liáng", "粮食", "b88d1395ae78"],
        浪: ["làng", "浪花", "735ff7065b17"],
      },
      {
        氵: ["三点水", "三点水常和水有关，三笔是点、点、提。"],
        木: ["木字旁", "木在左边做偏旁，最后一笔捺变成点。"],
        艹: ["草字头", "草字头像两株小草，常出现在植物的名字里。"],
        扌: ["提手旁", "提手旁的字常跟手的动作有关。"],
        口: ["口字旁", "找左边的小口，许多字和说话、发声有关。"],
        日: ["日字旁", "日字旁常和阳光、时间有关，留意框里的一横。"],
        亻: ["单人旁", "单人旁一撇一竖，常和人或人的活动有关。"],
        讠: ["言字旁", "言字旁常和语言有关，第二笔是横折提。"],
        足: ["足字旁", "足字旁常和脚、行走或运动有关，最后一笔是提。"],
        宀: ["宝盖头", "宝盖头像屋顶，第一笔是点。"],
        虫: ["虫字旁", "虫字旁常出现在小动物的名字里，也能用在“彩虹”的“虹”里。"],
        土: ["提土旁", "土在左边做偏旁，第三笔横变成提。"],
        心: ["心字底", "心字底常和心情、想法有关，注意卧钩和三个点。"],
        火: ["火字旁", "火字旁常和光、热或燃烧有关。"],
        钅: ["金字旁", "金字旁常见于金属和金属制品的名称中。"],
        月: ["月字旁", "月字旁在左边，有些字表示身体的部位。"],
        竹: ["竹字头", "竹字头像并排的两丛小竹子，竹制品的名称里很常见。"],
        纟: ["绞丝旁", "绞丝旁像弯曲的丝线，最后一笔是提。"],
        忄: ["竖心旁", "心在左边常写成竖心旁，许多字和心里的感受有关。"],
        鸟: ["鸟字旁", "鸟字旁在右边，看看你认识哪些鸟。"],
        辶: ["走之", "走之常和移动、行走有关，这些字都最后写走之。"],
        彳: ["双人旁", "双人旁是两撇一竖，和单人旁比一比。"],
        山: ["山字部件", "山可以在左边，也可以在上面，这些字都和山地有关。"],
        广: ["广字头", "广字头从上面和左边包住其他部件，和宝盖头不同。"],
        皮: ["皮字", ""],
        兆: ["兆字", ""],
        目: ["目字旁", ""],
        丁: ["丁字", ""],
        由: ["由字", ""],
        阝: ["右耳旁", ""],
        令: ["令字", ""],
        欠: ["欠字旁", ""],
        区: ["区字", ""],
        羊: ["羊字", ""],
        寺: ["寺字", ""],
        文: ["文字", ""],
        工: ["工字", ""],
        田: ["田字", ""],
        雨: ["雨字头", ""],
        相: ["相字", ""],
        化: ["化字", ""],
        十: ["十字", ""],
        辰: ["辰字", ""],
        各: ["各字", ""],
        京: ["京字", ""],
        禾: ["禾字", ""],
        米: ["米字旁", ""],
        良: ["良字", ""],
      },
      {
        氵: "松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        木: "池花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰",
        艹: "池松招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        扌: "池松花吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        口: "池松花晴伴跑城忘灯针肚笛红惊鸭连径峰床",
        日: "池松花招吹伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        亻: "池松花招吹晴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        讠: "池松花招吹晴伴跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        足: "池松花招吹晴伴诗字蛙城忘灯针肚笛红惊鸭连径峰床",
        宀: "池松花招吹晴伴诗跑蛙城忘灯针肚笛红惊鸭连径峰床",
        虫: "池松花招吹晴伴诗跑字城忘灯针肚笛红惊鸭连径峰床",
        土: "池松花招吹晴伴跑字忘灯针笛红惊鸭连径峰床",
        心: "池松花招吹晴伴诗跑字蛙城灯针肚笛红惊鸭连径峰床",
        火: "池松花招吹晴伴诗跑字蛙城忘针肚笛红惊鸭连径峰床",
        钅: "池松花招吹晴伴诗跑字蛙城忘灯肚笛红惊鸭连径峰床",
        月: "池松花招吹伴诗跑字蛙城忘灯针笛红惊鸭连径峰床",
        竹: "池松花招吹晴伴诗跑字蛙城忘灯针肚红惊鸭连径峰床",
        纟: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛惊鸭连径峰床",
        忄: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红鸭连径峰床",
        鸟: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊连径峰床",
        辶: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭径峰床",
        彳: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连峰床",
        山: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径床",
        广: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰",
        皮: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        兆: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        目: "池松花招吹伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        丁: "池松花招吹晴伴诗跑字蛙城忘针肚笛红惊鸭连径峰床",
        由: "池松花招吹晴伴诗跑字蛙城忘灯针肚红惊连径峰床",
        阝: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        令: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        欠: "池松花招晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        区: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        羊: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        寺: "池松花招吹晴伴跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        文: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        工: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛惊鸭连径峰床",
        田: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊连径峰床",
        雨: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        相: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        化: "池松招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        十: "池松花招吹晴跑字蛙忘灯肚笛红惊鸭连径峰床",
        辰: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        各: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        京: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红鸭连径峰床",
        禾: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        米: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
        良: "池松花招吹晴伴诗跑字蛙城忘灯针肚笛红惊鸭连径峰床",
      },
      "f1791616fcd2",
    ],
    select = (e) => document.querySelector(e),
    v = (e) => [...document.querySelectorAll(e)],
    ke = {
      grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      down: "M5 9l7 7 7-7",
      star: "M11 3Q12 1 13 3l2.5 5.1 5.8.8q2 .3.5 1.8l-4.2 4.2 1 6q.3 1.5-1.5.7L12 18.8l-5.2 2.8q-1.6.8-1.4-.8l1-5.9-4.2-4.2Q.7 9.2 2.6 9l5.9-.9z",
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8.7a4.8 4.8 0 0 1 0 6.6M18.7 5.7a9 9 0 0 1 0 12.6",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      help: "M2.5 12a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0M9 9a3 3 0 1 1 5 2.2c-1.3 1.1-2 1.2-2 2.7M12 17h.01",
      link: "M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7",
      swap: "M3 6h3c5 0 7 12 13 12h2m-3-3 3 3-3 3M3 18h3c1.4 0 2.6-1.1 3.5-2.5M14 8.5Q16 6 19 6h2m-3-3 3 3-3 3",
      bulb: "M9 18h6c0-4 4-4 4-9a7 7 0 1 0-14 0c0 5 4 5 4 9ZM10 21h4M12 17v-5m-2-2 2 2 2-2",
      again: "M3 4v7h7M3.1 11a9 9 0 1 1 1.5 6",
      book: "M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14M5 9h3M5 12h3",
      close: "M6 6l12 12M6 18 18 6",
      correct: "M4 13l5 5 11-12",
      spark: "M12 0Q14 10 24 12 14 14 12 24 10 14 0 12 10 10 12 0Z",
      go: "M4 12h15m-6-6 6 6-6 6",
    },
    h = (e, t = "") =>
      `<svg class="ico ${e} ${t}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ke[e]}"/></svg>`;
  for (let e of v("i")) e.outerHTML = h(e.textContent);
  const le = "xue.lang.chain.v2",
    n = {
      best: {},
      last: [0, 24],
      mode: 0,
      miss: [],
      sound: true,
      rounds: {},
    };
  try {
    const e = JSON.parse(localStorage.getItem(le));
    e && f[e.last[e.mode]] && e.rounds && Array.isArray(e.miss) && Object.assign(n, e);
  } catch {}
  const oe = (e) => (e < 24 ? "同旁接龙" : "换旁接龙"),
    Q = (e) => (e < 24 ? e + 1 : e - 23);
  let ce = true;
  function U() {
    select("#book em").hidden = !n.miss.length;
    try {
      localStorage.setItem(le, JSON.stringify(n));
    } catch {
      ce = false;
    }
  }
  const k = new Audio(),
    x = new Audio();
  k.preload = x.preload = "none";
  x.volume = 0.46;
  function re(e) {
    return "./audio/" + e + ".mp3";
  }
  function g(e) {
    n.sound && ((x.src = re(e)), x.play().catch(() => {}));
  }
  function V() {
    k.pause();
    x.pause();
    v(".playing").forEach((e) => e.classList.remove("playing"));
  }
  function Y(e, t, s = false) {
    (!n.sound && !s) ||
      (k.pause(),
      v(".playing").forEach((a) => a.classList.remove("playing")),
      t && t.classList.add("playing"),
      (k.src = re(b[e][2])),
      (k.onended = () => (t == null ? undefined : t.classList.remove("playing"))),
      k.play().catch((a) => {
        a.name !== "AbortError" &&
          (t == null || t.classList.remove("playing"), G("音频未能播放，请再点一次"));
      }));
  }
  function ue() {
    const e = select("#sound");
    e.innerHTML = h(n.sound ? "sound" : "mute");
    e.setAttribute("aria-label", n.sound ? "关闭声音" : "打开声音");
    e.setAttribute("aria-pressed", n.sound);
  }
  const de = {},
    X = {};
  window.longParts = (e) => Object.assign(de, e);
  function $(e) {
    return X[e]
      ? X[e]
      : (X[e] = new Promise((t) => {
          const s = document.createElement("script");
          s.src = "./glyphs/" + e + ".js";
          s.onload = () => t(true);
          s.onerror = () => {
            delete X[e];
            t(false);
          };
          document.head.append(s);
        }));
  }
  const A = (e) => f[e][0],
    j = (e) => f[e][1];
  function E(e, t = 0, s = false) {
    const a = de[e];
    if (!a) return `<span class="plain">${e}</span>`;
    const o = t > 0 ? t : a.length + t,
      r = t ? (t > 0 ? a.slice(0, o) : a.slice(o)).join("") : "",
      d = (t > 0 ? a.slice(o) : a.slice(0, o)).join("");
    return `<svg class="glyph" viewBox="-10 -907 1044 1030" aria-hidden="true"><g transform="scale(1,-1)" fill="currentColor">${s ? "" : `<path d="${d}"/>`}${r ? `<path class="red" d="${r}"/>` : ""}</g></svg>`;
  }
  function De() {
    const e = select(".target path.red");
    if (!e) return;
    const t = e.getBBox(),
      s = Math.max(t.width, t.height) * 1.03;
    e.closest("svg").setAttribute(
      "viewBox",
      [t.x + (t.width - s) / 2, -t.y - (t.height + s) / 2, s, s].join(" "),
    );
  }
  function _(e) {
    const t = [...e];
    for (let s = t.length - 1; s > 0; s--) {
      const a = Math.floor(Math.random() * (s + 1));
      [t[s], t[a]] = [t[a], t[s]];
    }
    return t;
  }
  const w = select("#veil"),
    ee = select("#content"),
    Pe = select("#actions"),
    P = select("#bubble");
  let i = 0,
    l = 0,
    L = [],
    Z = [],
    p = false,
    u = false,
    q = null,
    te = 0,
    H,
    se,
    Ve = 0;
  const O = () => j(i)[l],
    D = () => A(i)[l + 1],
    Ae = () => i * 5 + l,
    fe = () => (u ? 0 : l * 20 - L.filter((e) => e < l).length * 10),
    I = () => (L.length === 0 ? 3 : L.length < 3 ? 2 : 1);
  function G(e) {
    const t = select("#toast");
    clearTimeout(se);
    t.textContent = e;
    t.hidden = false;
    se = setTimeout(() => (t.hidden = true), 1900);
  }
  function ae(e) {
    const t = select("#pet");
    t.classList.remove("win", "oops");
    t.offsetWidth;
    t.classList.add(e);
  }
  function J() {
    select("#stage").textContent = u ? "错题练习" : "第 " + Q(i) + " 关";
    select("#levels").setAttribute("aria-label", select("#stage").textContent + "，选择关卡");
    select("#points").textContent = fe();
    v("#modes button").forEach((e, t) => e.setAttribute("aria-pressed", +(i >= 24) === t));
    select("#hint").innerHTML = l === 5 ? h("star") + "成绩" : h("bulb") + "提示";
  }
  async function m(e, t = -1, s = false) {
    const a = ++te;
    Le();
    V();
    clearTimeout(H);
    i = e;
    u = t >= 0;
    const o = +(e >= 24);
    u || ((n.last[o] = e), (n.mode = o));
    s && delete n.rounds[e];
    const r = n.rounds[e];
    l = u ? t : (r == null ? undefined : r.pos) || 0;
    L = u ? [] : (r == null ? undefined : r.penalty) || [];
    p = true;
    J();
    U();
    select("#line").replaceChildren();
    select("#tiles").replaceChildren();
    P.textContent = "小青龙正在准备字卡…";
    const d = await Promise.all([$(qe), $(f[e][4])]);
    if (a === te) {
      if (d.includes(false)) {
        P.innerHTML = '<button data-act="reload">字形加载失败，点此重试</button>';
        return;
      }
      p = false;
      pe();
    }
  }
  function he() {
    let e = A(i)[l],
      t = O();
    if (l === 5) {
      P.innerHTML = `<button class="ask success" data-act="result">接龙成功！${h("star")}</button><div class="sub">点击查看本关成绩</div>`;
      return;
    }
    const s = i < 24 ? z[t][0] : "跟着红色部件接",
      a = E(e, f[i][2][l], true);
    P.innerHTML = `<div class="ask" aria-label="找出带${z[t][0]}的字">找出带<span class="target">${a}</span>的字</div><div class="sub"><b>${s}</b><i></i>${u ? "错题重练" : "已接 " + l + " / 5"}</div>`;
    De();
  }
  function me(e = false) {
    let t = "";
    for (let s = 0; s < 6; s++)
      if ((s && (t += '<i class="arrowMark"></i>'), s <= l)) {
        const a = A(i)[s],
          o = s === l && l < 5 && !e ? f[i][2][s] : s === 0 ? f[i][2][0] : f[i][3][s - 1];
        t += `<button class="bead full" data-act="read" data-c="${a}" aria-label="点读${a}">${E(a, o)}</button>`;
      } else
        s === l + 1 && !e
          ? (t += '<div class="bead hot"><span>?</span></div>')
          : (t += `<div class="bead wait">${h("spark")}</div>`);
    select("#line").innerHTML = t;
  }
  function pe() {
    if ((J(), he(), me(), l === 5)) {
      select("#tiles").innerHTML =
        `<button class="shell doneTile" data-act="result">${h("star")}查看成绩</button><button class="shell doneTile" data-act="next">${B() ? "选择关卡" : "下一关"}${h("go")}</button>`;
      return;
    }
    const e = _(ze[O()])
      .filter((t) => !A(i).includes(t))
      .slice(0, 3);
    Z = _([D(), ...e]);
    select("#tiles").innerHTML = Z.map(
      (t, s) => `<button class="tile" data-act="choose" data-v="${s}" aria-label="${t}">${E(t)}</button>`,
    ).join("");
  }
  function be() {
    u ||
      (l < 5
        ? (n.rounds[i] = {
            pos: l,
            penalty: L,
          })
        : (delete n.rounds[i], (n.best[i] = Math.max(n.best[i] || 0, I()))));
    U();
  }
  function ye() {
    L.includes(l) || L.push(l);
    be();
  }
  function Ee(e, t) {
    if (p || l === 5 || !w.hidden) return;
    const s = Z[t],
      a = Ae();
    if (s !== D()) {
      p = true;
      ye();
      n.miss.includes(a) || n.miss.push(a);
      U();
      V();
      g("retry");
      ae("oops");
      e.classList.add("wrong");
      e.disabled = true;
      e.innerHTML += `<i class="badge">${h("close")}</i>`;
      const M = z[O()][0];
      P.innerHTML = `<div class="ask error">再找一找</div><div class="sub">“${s}”里没有${M}</div>`;
      H = setTimeout(() => {
        he();
        p = false;
      }, 880);
      return;
    }
    p = true;
    const o = L.includes(l),
      r = o ? 10 : 20,
      d = f[i][3][l];
    o || (n.miss = n.miss.filter((M) => M !== a));
    e.classList.remove("hint");
    e.classList.add("right");
    e.innerHTML = E(s, d) + `<i class="badge">${h("correct")}</i>`;
    v(".tile").forEach((M) => (M.disabled = true));
    l++;
    me(true);
    J();
    be();
    ae("win");
    g(!u && l === 5 ? "crown" : "star");
    Y(s, null);
    P.innerHTML = `<div class="ask success">接对啦！${u ? "" : `<small>+${r} 分</small>`}</div><div class="sub"><b>${s}　${b[s][0]}</b><i></i>${b[s][1]}</div>`;
    H = setTimeout(
      () => {
        if (((p = false), u)) {
          xe(o, s);
          return;
        }
        pe();
        l === 5 && C();
      },
      u || l === 5 ? 1270 : 940,
    );
  }
  function Te() {
    if (l === 5) {
      C();
      return;
    }
    if (p) return;
    const e = v(".tile")[Z.indexOf(D())];
    if (e.classList.contains("hint")) {
      Y(D(), e, true);
      return;
    }
    ye();
    e.classList.add("hint");
    e.innerHTML = E(D(), f[i][3][l]);
    Y(D(), e, true);
    G("看发光字卡里的红色部分");
  }
  function Le() {
    w.hidden ||
      ((w.hidden = true),
      (document.body.style.overflow = ""),
      q != null &&
        q.isConnected &&
        q.focus({
          preventScroll: true,
        }),
      (q = null));
  }
  function T(e, t, s = "", a = false) {
    a || V();
    w.hidden && (q = document.activeElement);
    select("#heading").textContent = e;
    ee.innerHTML = t;
    Pe.innerHTML = s;
    w.hidden = false;
    document.body.style.overflow = "hidden";
    ee.scrollTop = 0;
    select("#dialog").focus({
      preventScroll: true,
    });
  }
  const y = (e, t, s = true, a = 0) =>
      `<button data-act="${e}" data-v="${a}" class="${s ? "primary" : "shell"}">${t}</button>`,
    ge = (e, t = false) =>
      `<span class="stars ${t ? "bigStars" : ""}" aria-label="${e} 颗星">${[1, 2, 3].map((s) => h("star", s > e ? "faint" : "")).join("")}</span>`,
    ve = (e, t, s) =>
      `<div class="switch">${s.map((a, o) => `<button class="${t === o ? "current" : ""}" data-act="${e}" data-v="${o}">${a}</button>`).join("")}</div>`,
    B = () => i === 23 || i === 35;
  function W(e = +(i >= 24)) {
    const t = e ? 24 : 0,
      s = f.slice(t, e ? 36 : 24),
      a = s.filter((r, d) => n.best[d + t]).length,
      o = s
        .map(([r, d], M) => {
          const S = M + t,
            Me = e ? r[0] + " → " + r[5] : z[d[0]][0],
            F = n.rounds[S];
          return `<button class="${i === S ? "current" : ""}" data-act="jump" data-v="${S}">${Q(S)}<small>${Me}</small>${F ? `<small>已接 ${F.pos}/5</small>` : ge(n.best[S] || 0)}</button>`;
        })
        .join("");
    T(
      "选择关卡",
      ve("filter", e, ["同旁接龙", "换旁接龙"]) +
        `<p class="fine center">已过 ${a} / ${s.length} 关 · 任选一关开始接龙</p><div class="lvgrid">${o}</div>`,
    );
  }
  function R(e, t = 0) {
    const [s, a] = b[e];
    return `<button class="row" data-act="read" data-c="${e}" aria-label="点读${a}的${e}">${t ? E(e, t) : `<span class="plain">${e}</span>`}<span class="ex">${s}<small>${a}</small></span><span class="round">${h("sound")}</span></button>`;
  }
  function we() {
    return Array.from(A(i), (e, t) => R(e, t ? f[i][3][t - 1] : f[i][2][0])).join("");
  }
  function ne(e = 0) {
    Ve = e;
    let t = ve("tab", e, ["本关", "错题 " + n.miss.length, "全部生字"]);
    if (e)
      e === 1
        ? (t += n.miss.length
            ? '<p class="fine">点一题再接一次，独立答对就能移出错题本。</p>' +
              n.miss
                .map((s) => {
                  const a = Math.floor(s / 5),
                    o = s % 5,
                    r = j(a)[o];
                  return `<button class="row" data-act="exercise" data-v="${s}"><span class="plain">${A(a)[o]}</span><span class="ex">接出带${z[r][0]}的字<small>${oe(a)} · 第 ${Q(a)} 关</small></span><span class="go">重练 ›</span></button>`;
                })
                .join("")
            : '<p class="fine center">还没有错题，接错的字会记在这里。</p>')
        : (t +=
            '<input type="search" id="search" placeholder="搜汉字、拼音或组词" aria-label="搜索生字"><div id="catalog"></div>');
    else {
      const s = i < 24 ? z[j(i)[0]][1] : "从第二个字开始，红色部分和前一个字共有，另一个部件用来接下一个字。";
      t += `<p class="fine">${s}</p>${we()}`;
    }
    if ((T("生字本", t, y("close", "返回游戏")), e === 2)) {
      let a = function () {
        const o = s(select("#search").value.trim()),
          r = Object.keys(b).filter((d) => s(d + " " + b[d][0] + " " + b[d][1]).includes(o));
        select("#catalog").innerHTML =
          `<p class="fine">共 ${r.length} 个生字 · 点一下听读音和组词</p>` + r.map((d) => R(d)).join("");
      };
      const s = (o) =>
        o
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
      select("#search").oninput = a;
      a();
    }
  }
  function Se() {
    const e = document.createElement("div");
    e.id = "burst";
    e.setAttribute("aria-hidden", "true");
    e.innerHTML = Array.from(
      {
        length: 34,
      },
      (t, s) =>
        `<i style="left:${Math.random() * 100}%;background:${["#ffc552", "#09bc96", "#ffe697", "#fe7471", "#3c8cd7"][s % 5]};animation-delay:${Math.random() * 0.55}s"></i>`,
    ).join("");
    document.body.append(e);
    setTimeout(() => e.remove(), 2200);
  }
  function C() {
    const t =
        Object.keys(n.best).length === 36 ? "全部 36 关都通过啦！" : I() === 3 ? "完美接龙！" : "接龙成功！",
      s = i < 24 ? z[j(i)[0]][1] : "点字卡听组词，再找找相邻两个字共有的部件。";
    T(
      t,
      ge(I(), true) +
        `<p class="summary">${oe(i)} · 第 ${Q(i)} 关 · ${fe()} 分</p><p class="fine">${s}</p>${we()}`,
      y("restart", "再玩一次", false) + y("next", B() ? "选择关卡" : "下一关"),
      true,
    );
    Se();
  }
  let N = false;
  function ie(e) {
    N = false;
    m(Math.floor(e / 5), e % 5);
  }
  function xe(e, t) {
    N = true;
    T(
      e ? "再试一次吧" : "这一步接对了！",
      R(t, f[i][3][l - 1]) +
        `<p class="fine">${e ? "这次有提示或选错过，独立答对后就会移出错题本。" : "已移出错题本。"} 还剩 ${n.miss.length} 道错题。</p>`,
      y("back", "回到闯关", false) +
        (n.miss.length
          ? y("exercise", e ? "再试一次" : "下一道", true, e ? i * 5 + l - 1 : n.miss[0])
          : y("tab", "看看生字", true, 2)),
      true,
    );
  }
  function K() {
    if (u && N) {
      N = false;
      m(n.last[n.mode]);
      return;
    }
    Le();
    V();
  }
  function Xe() {
    T(
      "怎么玩",
      `<h3>同旁接龙</h3><p>每关先送你一个字，再接 5 个带相同偏旁的字。例如“河 → 池 → 洋”，都带三点水。</p><h3>换旁接龙</h3><p>找出跟最后一个字共用红色部件的字。接对后，红色会换到新字的另一部分。例如“晴”用日接“明”，“明”再用月接“肚”。这里按字形找部件。</p><h3>点一点，听一听</h3><p>点字卡作答，点上面的字珠听读音和组词。右上角可关闭音效和自动朗读。生字本里的错题能单独重练。</p><h3>怎样得星</h3><p>每步独立答对得 20 分，选错或用提示后接对得 10 分。满分 100 得三星，80 至 90 分得两星，其余得一星。</p><p class="fine">${ce ? "进度和错题保存在当前浏览器，清除本地数据后会丢失。" : "本机存储不可用，进度只能暂存到关闭网页前。"}</p>`,
      y("close", "继续接龙"),
    );
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-act]");
    if (!t || t.disabled) return;
    const { act: s, c: a } = t.dataset,
      o = +t.dataset.v;
    if (!(p && s !== "audio" && s !== "reload"))
      switch (s) {
        case "mode":
          (u || o !== n.mode) && (m(n.last[o]), g("sail"));
          break;
        case "levels":
          W();
          break;
        case "filter":
          W(o);
          break;
        case "jump":
          m(o);
          g("sail");
          break;
        case "next":
          B() ? W(+(i === 23)) : (m(i + 1), g("sail"));
          break;
        case "help":
          Xe();
          break;
        case "audio":
          V();
          n.sound = !n.sound;
          U();
          ue();
          g("tap");
          G(n.sound ? "已开启声音" : "音效和自动朗读已关，仍可主动点读");
          break;
        case "choose":
          Ee(t, o);
          break;
        case "result":
          C();
          break;
        case "read":
          Y(a, t, true);
          t.classList.contains("bead") && G(a + "　" + b[a][0] + "　" + b[a][1]);
          break;
        case "hint":
          Te();
          break;
        case "retry":
          u
            ? ie(i * 5 + l)
            : (l > 0 && l < 5) || (l === 0 && L.length)
              ? T(
                  "重玩本关？",
                  "<p>本关将从第一个字开始，保留已获得的星星和错题记录。</p>",
                  y("close", "继续接龙", false) + y("restart", "重新开始"),
                )
              : (m(i, -1, true), g("sail"));
          break;
        case "restart":
          m(i, -1, true);
          g("sail");
          break;
        case "reload":
          m(i, u ? l : -1);
          break;
        case "book":
          ne();
          break;
        case "tab":
          ne(o);
          break;
        case "exercise":
          ie(o);
          break;
        case "back":
          m(n.last[n.mode]);
          break;
        case "close":
          K();
          break;
      }
  });
  w.addEventListener("click", (e) => {
    e.target === w && K();
  });
  document.addEventListener("keydown", (e) => {
    var t;
    if (w.hidden) {
      !e.repeat && /^[1-4]$/.test(e.key) && ((t = v(".tile")[+e.key - 1]) == null || t.click());
      return;
    }
    if ((e.key === "Escape" && K(), e.key === "Tab")) {
      const s = v("#dialog button:not(:disabled),#dialog input");
      e.shiftKey && (document.activeElement === s[0] || document.activeElement === select("#dialog"))
        ? (e.preventDefault(), s[s.length - 1].focus())
        : !e.shiftKey && document.activeElement === s[s.length - 1] && (e.preventDefault(), s[0].focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && V();
  });
  ue();
  m(n.last[n.mode]);
})();
