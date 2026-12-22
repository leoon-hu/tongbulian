/**
 * 学习活动（需求 §13）：独立的互动小网页，静态文件在 public/play/<id>/（npm run play 生成），由 views/PlayView.vue 用 iframe 打开。
 *
 * 每个活动归一层，由它挂在哪里决定（tierOf）：
 *   for —— 内容就是课本里这一节 / 这一册在学的：「配套活动」，画在地图的单元下面、本册末尾，也在知识点的设置页里；
 *   see —— 不是课本这一节本身，但学这部分时有帮助：「推荐活动」，在知识点的设置页、练习结算页、地图末尾列出来；
 *   两样都没有 —— 和年级学科没有对应关系的，单独在「活动乐园」一页（views/PlayParkView.vue），按 park 分组；
 *     sums 是口算游戏：题目也按年级出，但同类的太多，每个年级的地图上只留 4–6 个，其余放这里。
 * 有 for 的可以同时有 see（比如分数实验室：三上配套、五下推荐）。
 *
 * 挂的地方（空格分隔）：知识点 id / 单元 id / 课程 id（两册都算）/「课程 id/册」/「课程 id#词」（这门课里 id 带「-词」的知识点，如 #garden 是语文园地）。
 * 目录里没有的 id 测试会报（__tests__/activities.test.ts）。选年级、直达关卡的办法在 launch.ts。
 */
/** 乐园里的几组，也是页面上的顺序 */
export const PARK_GROUPS = ['logic', 'sums', 'words', 'tools'] as const
export type ParkGroup = (typeof PARK_GROUPS)[number]

export interface Activity {
  id: string
  title: string
  en: string
  for: string[]
  see: string[]
  park?: ParkGroup
}

/** 一门学科的若干个年级：vols('math', 1, 6) → 'math-g1 … math-g6' */
const vols = (subject: string, from: number, to: number): string =>
  Array.from({ length: to - from + 1 }, (_, i) => `${subject}-g${from + i}`).join(' ')

const list = (s = ''): string[] => s.split(' ').filter(Boolean)
const a = (id: string, title: string, en: string, at: { for?: string; see?: string } | ParkGroup): Activity =>
  typeof at === 'string' ? { id, title, en, for: [], see: [], park: at } : { id, title, en, for: list(at.for), see: list(at.see) }

const MATH_ALL = vols('math', 1, 6)
const CN_ALL = vols('chinese', 1, 6)
// 各年级的古诗课（设置页里推荐古诗活动用）
const POEMS_1 = 'c1s1-05-jiangnan c1s2-04-jingyesi c1s2-06-gushi'
const POEMS_2 = 'chinese-g2#gushi'
const POEMS_3 = 'chinese-g3#gushi'
const POEMS_4 = 'chinese-g4#gushi chinese-g4#gushici'
const POEMS_5 = 'chinese-g5#gushi'
const POEMS_6 = 'chinese-g6#gushi chinese-g6#gushici'
const POEMS_ALL = [POEMS_1, POEMS_2, POEMS_3, POEMS_4, POEMS_5, POEMS_6].join(' ')
const CLASSICAL =
  'c3s1-08-simaguang c3s2-02-shouzhu c4s1-04-jingwei c4s1-07-wangrong c4s2-06-wenyan c5s1-08-guren c5s2-06-maodun c5s2-08-yangshi c6s1-07-wenyan c6s2-05-wenyan'

export const ACTIVITIES: readonly Activity[] = [
  // ── 数学：和课本的某一节对得上的 ──────────────────────────────────
  a('m111', '物数对应小课堂', 'Match Things and Numbers', { for: 's1-00-count s1-01-num-5 s1-02-num-10' }),
  a('m097', '数字小学', 'Number School', { for: 's1-01-num-5 s1-02-num-10 s2-03-num-100' }),
  a('m053', '排队做操', 'Line Up for Exercise', { for: 's1-00-position s1-01-ordinal' }),
  a('m052', '排队小管家', 'Queue Keeper', { for: 's1-01-ordinal' }),
  a('m060', '身高排队', 'Line Up by Height', { see: 's1-00-compare s1-01-ordinal m2s1-05-measure' }),
  a('m094', '数字分合小游戏', 'Split and Join Numbers', { for: 's1-01-compose-5 s1-02-compose-10' }),
  a('m083', '数学消消乐', 'Make Ten Bubbles', { for: 's1-02-compose-10 s1-05-carry-add' }),
  a('m032', '加法启蒙', 'First Steps in Adding', { for: 's1-01-addsub-5 s1-02-addsub-10' }),
  a('m035', '减法启蒙', 'First Steps in Subtracting', { for: 's1-01-addsub-5 s1-02-addsub-10' }),
  a('m098', '数字找家', 'Bring the Numbers Home', { for: 's1-01-addsub-5 s1-02-addsub-10' }),
  a('m096', '数字连线', 'Join the Numbers', { for: 's1-02-num-10 s2-03-compare-100' }),
  a('m002', '比较大小', 'Which Is Bigger?', { for: 's1-01-num-5 s1-02-num-10 s2-03-compare-100 m2s2-04-compare' }),
  a('m095', '数字积木', 'Number Blocks', { for: 's1-04-num-20 s2-03-num-100' }),
  a('m003', '拨数字', 'Bead Counter', { for: 's1-04-num-20 s2-03-num-100 m2s2-04-num-1000 m2s2-04-num-10000' }),
  a('m034', '加减进退', 'Carry and Borrow', { for: 's1u5 s2u2' }),
  a('m104', '算数侦探', 'Sum Detective', { for: 's2u4', see: 's1u5 s2u2' }),
  a('m130', '移多补少', 'Even Them Out', { for: 's2-06-diff m4s2-08-average' }),
  a('m058', '认识人民币', 'Get to Know Our Money', { for: 's2-07-money' }),
  a('m084', '数学小超市', 'Maths Supermarket', { for: 's2-07-money m4s1-05-price', see: 'd4s1-10-gouwu d4s2-05-heli' }),
  a('m099', '水果超市', 'Fruit Market', { for: 's2-07-money m4s1-05-price' }),
  a('m101', '松鼠文具店', 'Squirrel’s Stationery Shop', { for: 's2-07-money m4s1-05-price m3s2-07-addsub', see: 'd4s1-11-xiaofei d4s2-04-maidongxi' }),
  a('m092', '数字餐厅', 'Number Restaurant', { for: 's2-07-money m4s1-05-price' }),
  a('m033', '加法小超市', 'Adding Prices', { for: 's2-07-money m3s2-07-addsub' }),
  a('m021', '方位大冒险', 'Direction Adventure', { for: 's1-00-position m2s1-04-directions' }),
  a('m020', '儿童竖式练习器', 'Column Sums', { for: 's2u5 m2s2u5 m3s1-05-written-mul m3s2-02-written' }),
  a('m014', '乘法组成练习', 'Build a Multiplication', { for: 'm2s1-02-mult-intro' }),
  a('m080', '数学甜品店', 'Maths Dessert Shop', { for: 'm2s1-02-mult-intro m2s1-03-share' }),
  a('m013', '乘法计算星球', 'Planet Multiplication', { for: 'm2s1-02-mult-intro m3s1-05-written-mul m4s1-04-written' }),
  a('m038', '九九乘法口诀表', 'Times Table Chart', { for: 'm2s1-02-table-6 m2s1-06-table-9' }),
  a('m117', '乘法小火车', 'Times Table Train', { for: 'm2s1-02-table-6 m2s1-06-table-9' }),
  a('m012', '乘法机器人', 'Times Table Robot', { for: 'm2s1-02-table-6 m2s1-06-table-9' }),
  a('m011', '乘除法游乐园', 'Multiply and Divide Park', { for: 'm2s1-06-table-9 m2s1-06-div-9' }),
  a('m088', '数学园艺师', 'Maths Gardener', { for: 'm2s1-02-mult-addsub m2s1-03-div-solve m2s1-06-two-questions' }),
  a('m022', '分铅笔', 'Share the Pencils', { for: 'm2s1-03-share' }),
  a('m016', '除法甜品屋', 'Division Bakery', { for: 'm2s1-03-share m2s1-03-div-parts m2s2-02-rem-solve' }),
  a('m009', '乘除大变身', 'Star Magic: × and ÷', { for: 'm2s1-03-div-parts m2s1-03-div-6 m2s1-06-div-9' }),
  a('m010', '乘除法变身', 'From × to ÷', { for: 'm2s1-03-div-6 m2s1-06-div-9' }),
  a('m134', '长度估算', 'Guess the Length', { for: 'm2s1-05-cm-m m2s1-05-measure m3s1-03-mm-dm m3s1-03-choose-unit' }),
  a('m059', '认识时钟互动课堂', 'Clock Class', { for: 'm2s2-01-clock-hour m2s2-01-time-read' }),
  a('m118', '时钟学习乐园', 'Clock Park', { for: 'm2s2-01-clock-hour m2s2-01-time-read m2s2-01-time-calc' }),
  a('m121', '时间认知练习器', 'Time Trainer', { for: 'm2s2-01-time-read m2s2-01-time-calc' }),
  a('m064', '时间侦探', 'Time Detective', { for: 'm2s2-01-time-read m2s2-01-time-calc' }),
  a('m131', '有余数的除法', 'Division with Remainders', { for: 'm2s2u2' }),
  a('m005', '曹冲称象', 'Weighing an Elephant', { for: 'm3s1u4', see: 'c6s1-07-wenyan' }),
  a('m029', '果蔬称重小铺', 'Weigh the Fruit', { for: 'm3s1u4' }),
  a('m057', '趣味平衡秤', 'Balance the Scales', { for: 'm3s1u4' }),
  a('m079', '数学体检中心', 'Maths Check-up', { for: 'm3s1-03-convert m3s1-04-mass-units m2s1-05-cm-m' }),
  a('m045', '两步计算', 'Two-Step Train', { for: 'm3s1u2' }),
  a('m133', '运算顺序迷宫', 'Order of Operations Maze', { for: 'm3s1u2 m4s2-01-brackets' }),
  a('m112', '物体等分小课堂', 'Equal Parts', { for: 'm3s1-08-unit-frac' }),
  a('m055', '切披萨学分数', 'Pizza Fractions', { for: 'm3s1-08-unit-frac m3s1-08-frac' }),
  a('m106', '甜蜜分蛋糕', 'Share the Cake', { for: 'm3s1-08-unit-frac m3s1-08-frac m3s1-08-frac-calc', see: 'm2s1-03-share' }),
  a('m025', '分数实验室', 'Fraction Lab', { for: 'm3s1u8 m5s2-05-meaning m5s2-05-property' }),
  a('m023', '分数记忆翻牌', 'Fraction Memory Cards', { for: 'm3s1-08-frac m5s2-05-property m5s2-05-reduce m5s2-05-decimal' }),
  a('m100', '水果拼盘', 'Fruit Platter', { for: 'm3s1-08-frac-of-set', see: 'm2s1-03-share' }),
  a('m050', '魔法绳', 'The Magic Rope', { for: 'm3s2-03-perimeter m3s2-04-rect-area' }),
  a('m054', '铺地板', 'Tile the Floor', { for: 'm3s2-04-area-units m3s2-04-rect-area m5s1-07-tiling' }),
  a('m019', '调查与统计', 'Survey and Count', { for: 'm3s2-05-record', see: 'm2s1-01-sorting' }),
  a('m114', '小小统计员', 'Little Statistician', { for: 'm3s2-05-record m4s1-07-single', see: 'm2s1-01-sorting' }),
  a('m061', '生日统计', 'Birthday Survey', { for: 'm3s2-05-record m4s1-07-single' }),
  a('m105', '天气统计', 'Weather Tally', { for: 'm3s2-05-record m4s1-07-single' }),
  a('m039', '看身高图表', 'Height Charts', { for: 'm4s1-07-single' }),
  a('m040', '看天气图表', 'Weather Charts', { for: 'm5s2u9', see: 'm4s1-07-single' }),
  a('m126', '星期转盘', 'Days of the Week Wheel', { for: 'm3s2-06-calendar' }),
  a('m036', '角度模拟测量器', 'Protractor Practice', { for: 'm4s1u3' }),
  a('m102', '速度小课堂', 'Speed, Time, Distance', { for: 'm4s1-05-speed' }),
  a('m128', '行驶问题', 'Journeys on the Island', { for: 'm4s1-05-speed' }),
  a('m046', '两车相遇', 'When Two Cars Meet', { for: 'm4s1-05-speed', see: 'm5s1-05-axbx' }),
  a('c045', '图形侦探', 'Shape Detective', { for: 'm4s1-06-parallelogram m4s1-06-trapezoid m4s2-05-traits', see: 'm3s2-03-polygons' }),
  a('m030', '鸡兔同笼', 'Chickens and Rabbits', { for: 'm4s2-10-chicken' }),
  a('m027', '概率实验室', 'Probability Lab', { for: 'm5s1u8' }),
  a('m113', '小猫概率实验室', 'Kitten’s Chance Lab', { for: 'm5s1u8' }),
  a('m129', '寻找质数', 'Hunt for Primes', { for: 'm5s2-02-prime' }),
  a('m001', '倍数接力', 'Multiples Relay', { for: 'm5s2-02-find', see: 'm2s1-06-table-9' }),
  a('m024', '分数加减法', 'Adding and Subtracting Fractions', { for: 'm5s2-07-same m5s2-07-diff', see: 'm3s1-08-frac-calc' }),
  a('m135', '找次品', 'Find the Odd Weight', { for: 'm5s2-10-defective' }),
  a('m026', '负数大作战', 'Negative Number Icefield', { for: 'm6s1-04-negative m6s2u1' }),

  // ── 数学：按年级 / 按册的综合练习 ─────────────────────────────────
  // m077、m087、m048 两个年级合用一档：只在这一档的题都学过的年级当配套，另一个年级当推荐（需求 P10）
  a('m123', '应用题大闯关', 'Word Problem Quest', { for: MATH_ALL }),
  a('m086', '数学应用题生成器', 'Word Problem Maker', { for: MATH_ALL }),
  a('m068', '数学闯关岛', 'Maths Quest Island', { for: MATH_ALL }),
  a('m056', '趣味口算', 'Balloon Sums', { for: MATH_ALL }),
  a('m081', '数学投篮游戏', 'Maths Basketball', { for: MATH_ALL }),
  a('m069', '数学大转盘', 'Maths Spinner', { for: MATH_ALL }),
  a('m077', '数学森林', 'Maths Forest', { for: 'math-g1 math-g2 math-g3 math-g6', see: 'math-g4 math-g5' }),
  a('m087', '数学游乐园', 'Maths Funfair', { for: 'math-g2 math-g4 math-g6', see: 'math-g1 math-g3 math-g5' }),
  a('m076', '数学情报分析局', 'Maths Intelligence Agency', { for: MATH_ALL }),
  a('m048', '旅行商人降妖记', 'The Travelling Merchant', { for: 'math-g1 math-g3 math-g6', see: 'math-g2 math-g4 math-g5' }),
  a('m120', '小学数学工具箱', 'Maths Toolbox', { see: MATH_ALL }),
  a('m103', '算式过山车', 'Roller Coaster Sums', { for: vols('math', 1, 2) }),
  a('m074', '数学迷宫', 'Maths Maze', { for: vols('math', 1, 2) }),

  // ── 数学：课本外、学这部分时有帮助的 ───────────────────────────────
  a('m115', '小学奥数大冒险', 'Maths Olympiad Adventure', { see: MATH_ALL }),
  a('m116', '奥数题学习平台', 'Olympiad Planet', { see: MATH_ALL }),
  a('m122', '小学数学思维挑战', 'Think Hard Maths', { see: MATH_ALL }),
  a('m137', '找规律训练营', 'Pattern Camp', { see: MATH_ALL }),
  a('m085', '数学小侦探', 'Little Maths Detective', { see: MATH_ALL }),
  a('m136', '找规律生成器', 'Pattern Maker', { see: vols('math', 1, 2) }),
  a('m028', '规律小侦探', 'Pattern Detective', { see: vols('math', 1, 2) }),
  a('m067', '数学串珠', 'Bead Patterns', { see: 'math-g1' }),
  a('m093', '数字城堡', 'Number Castle', { see: vols('math', 2, 3) }),
  a('m119', '数字接龙', 'Number Chain', { see: 's2-03-compare-100 m2s2-04-num-1000' }),
  a('m007', '差倍问题', 'Times and Difference', { see: 'm2s2-03-times m2s2-03-mul-div-solve m5s1-05-axbx' }),
  a('m047', '零件工厂', 'Parts Factory', { see: 'm2s2-03-times m2s2-03-mul-div-solve' }),
  a('m051', '逆向数学实验室', 'Working Backwards', { see: 'm2s2-05-relations m4s2-01-addsub m4s2-01-muldiv' }),
  a('m140', '指令大作战', 'Plan the Steps', { see: 'm3s1-02-steps m3s2-02-solve m4s2-01-solve' }),
  a('m017', '等量代换', 'Swap for the Same', { see: 'm3s1-04-weighing m5s1-05-equality' }),
  a('m018', '等量代换-甜点实验室', 'Swap for the Same: Dessert Lab', { see: 'm3s1-04-weighing m5s1-05-equality' }),
  a('m004', '彩灯循环乐园', 'Round and Round Lights', { see: 'm2s2-02-rem-solve m3s2-06-calendar' }),
  a('m006', '测影识节气', 'Shadows and Seasons', { see: 'm3s2-06-calendar c2s1-02-tianjia' }),
  a('m015', '抽24点', 'Make 24', { see: 'm3s1-02-parens m4s2-01-brackets' }),
  a('m073', '数学规律实验室', 'Maths Pattern Lab', { see: 'm4s1-04-pattern m5s1-05-axb' }),
  a('m107', '统筹规划', 'Plan Your Time', { see: 'm2s2-01-time-story m5s2-08-notify' }),
  a('m139', '值日统筹挑战赛', 'Classroom Duty Planner', { see: 'm5s2-08-notify d2s1-08-gongxian' }),
  a('m132', '圆周率背诵小能手', 'Remember Pi', { see: 'm6s1-05-circumference' }),
  a('m078', '数学史长廊', 'Hall of Maths History', { see: 'm5s1-06-parallelogram m6s1-05-circumference d3s1-05-kexuejia' }),

  // ── 语文：和课本的某一课、某个单元对得上的 ─────────────────────────
  a('c003', '笔画消消乐', 'Stroke Match', { for: 'c1s1u1' }),
  a('c077', '儿童识字乐园', 'Learn to Read Park', { for: 'c1s1u1' }),
  a('c089', '幼儿识字乐园', 'First Characters', { see: 'c1s1u1' }),
  a('c080', '趣味汉语拼音字母表', 'Pinyin Chart', { for: 'c1s1u2 c1s1u3 c1s1u4' }),
  a('c081', '趣味学生字', 'Tones and Characters', { for: 'c1s1u2 c1s1u3 c1s1u4' }),
  a('c061', '拼音大转盘', 'Pinyin Wheel', { for: 'c1s1-03-zcs c1s1-03-zhchshr c1s1-03-yw c1s1-04-ieveer c1s1-04-anen c1s1-04-angeng' }),
  a('c035', '绕口令擂台', 'Tongue Twisters', { see: 'c1s1-03-garden c1s1-04-garden c1s1-03-zhchshr' }),
  a('c023', '汉字拼拼乐', 'Build a Character', { for: 'c1s1-06-riyueming c1s2-01-caizimi' }),
  a('c060', '偏旁归类', 'Sort the Radicals', { for: 'c1s2-01-qingwa c2s1-02-shuzhi' }),
  a('c032', '偏旁接龙', 'Radical Chain', { for: 'c1s2-01-qingwa c2s1-02-shuzhi' }),
  a('c033', '偏旁接龙·换旁', 'Radical Chain: Swap', { for: 'c2s1-02-shuzhi c2s2-03-bei' }),
  a('c070', '字谜灯会', 'Character Riddle Fair', { for: 'c1s2-01-caizimi' }),
  a('c029', '量词购物袋', 'Measure Word Shopping', { for: 'c2s1-02-changjing', see: 'c1s1-06-garden' }),
  a('c053', '量词对对碰', 'Measure Word Match', { for: 'c2s1-02-changjing', see: 'c1s1-06-garden' }),
  a('c051', '故事概括小课堂', 'Tell the Story in Short', {
    for: 'c1s1-08-wuya c1s1-08-yudian c1s2-03-gongji c1s2-07-xiaohouzi c2s1-01-kedou c2s1-08-zhichuan c2s2-05-xiaoma c2s2-07-zhizhu c3s1-08-simaguang c3s1-04-niudu c3s2-02-shouzhu c3s2-02-lujiao c4s1-04-pangu c4s1-07-wangrong c4s2-06-wenyan c4s2-08-juren c5s1-02-jiangxianghe c5s1-03-hailibu c5s2-02-houwang c5s2-05-shuazili c6s1-04-qiao c6s1-04-qiongren c6s2-01-labazhou c6s2-05-wenyan',
  }),
  a('c084', '文言文学习馆', 'Classical Chinese Hall', { for: CLASSICAL }),
  a('c043', '四大名著书院', 'Four Great Novels', { for: 'c5s2u2' }),
  a('c049', '红楼梦游园记', 'Dream of the Red Chamber', { for: 'c5s2-02-honglou' }),

  // ── 语文：按年级 / 按册的综合练习 ─────────────────────────────────
  a('c025', '拼音消消乐·分课练', 'Pinyin Match by Lesson', { for: CN_ALL }),
  a('c024', '汉字拼音消消乐', 'Pinyin Match', { for: CN_ALL }),
  a('c036', '生字小岛', 'Character Island', { for: CN_ALL }),
  a('m062', '生字小检查', 'Character Check', { for: CN_ALL }),
  a('c052', '汉字拼图', 'Character Puzzle', { for: CN_ALL }),
  a('c093', '一年级阅读理解', 'Grade 1 Reading', { for: 'chinese-g1' }),
  a('c094', '二年级阅读理解', 'Grade 2 Reading', { for: 'chinese-g2' }),
  a('c095', '三年级阅读理解', 'Grade 3 Reading', { for: 'chinese-g3' }),
  a('c096', '四年级阅读理解', 'Grade 4 Reading', { for: 'chinese-g4' }),
  a('c097', '五年级阅读理解', 'Grade 5 Reading', { for: 'chinese-g5' }),
  a('c098', '六年级阅读理解', 'Grade 6 Reading', { for: 'chinese-g6' }),
  a('c072', '组词小火车', 'Word Train', { for: CN_ALL }),
  a('c071', '组词小果园', 'Word Orchard', { for: CN_ALL }),
  a('c010', '词语奇妙屋', 'House of Words', { for: CN_ALL }),
  a('c092', '字词大闯关', 'Word Quest', { for: CN_ALL }),
  a('c011', '错别字侦探社', 'Wrong Character Detectives', { for: CN_ALL }),
  a('c050', '错别字警局', 'Wrong Character Police', { for: CN_ALL }),
  a('c028', '连词成句', 'Make a Sentence', { for: CN_ALL }),
  a('c062', '语文知识智力快车', 'Chinese Quiz Express', { for: CN_ALL }),
  a('c066', '古诗抽背', 'Recite the Poems', { for: CN_ALL, see: POEMS_ALL }),
  a('c015', '古诗词卡抽背', 'Poem Recital Cards', { for: CN_ALL }),
  a('c065', '必背诗词在线考试', 'Poem Test', { for: CN_ALL }),
  a('c021', '古诗小状元', 'Poem Champion', { for: CN_ALL, see: POEMS_ALL }),
  a('c017', '古诗儿歌诵读', 'Poems and Rhymes Aloud', { for: CN_ALL, see: POEMS_ALL }),
  a('c039', '诗词连连看', 'Match the Lines', { for: CN_ALL, see: POEMS_ALL }),
  a('c016', '古诗大乱斗', 'Poem Battle', { for: CN_ALL }),
  a('c088', '小芽学堂', 'Little Sprout School', { for: `${vols('chinese', 1, 2)} ${vols('math', 1, 2)}` }),
  a('c085', '小学闯关乐园', 'Primary Quest Park', { for: `${CN_ALL} ${MATH_ALL}`, see: vols('english', 3, 6) }),

  // ── 语文：课本外、学这部分时有帮助的 ───────────────────────────────
  a('c018', '古诗识别', 'Guess the Poem', { see: `${POEMS_1} ${POEMS_2}` }),
  a('c078', '古诗词趣味螺丝钉', 'Poem Screws', { see: `${POEMS_1} ${POEMS_2}` }),
  a('c040', '诗词配方师', 'Poem Mixer', { see: POEMS_2 }),
  a('c022', '古诗“不正常”研究所', 'Odd Things in Poems', { see: `${POEMS_2} ${POEMS_3}` }),
  a('c019', '古诗天气预报', 'Poem Weather Report', { see: POEMS_3 }),
  a('c020', '古诗吐槽大会', 'Poets’ Comedy Night', { see: `${POEMS_3} ${POEMS_4}` }),
  a('c034', '七言诗识别', 'Seven-Word Lines', { see: `${POEMS_3} ${POEMS_4}` }),
  a('c037', '诗词穿越之旅', 'Travel Back to the Poets', { see: `${POEMS_4} ${POEMS_5}` }),
  a('c038', '诗词飞花令', 'Flying Flower Verses', { see: `${POEMS_5} ${POEMS_6}` }),
  a('c046', '古诗星图', 'Poem Star Map', { see: `${POEMS_5} ${POEMS_6}` }),
  a('c041', '诗人生谱', 'Lives of the Poets', { see: `${POEMS_5} ${POEMS_6}` }),
  a('c091', '古诗词抽背', 'Must-Know Poems', { see: 'c6s2u7' }),
  a('c030', '每日诗词', 'A Poem a Day', { see: `c6s2u7 ${vols('chinese', 3, 6)}` }),
  a('c073', '作诗挑战', 'Write a Poem', { see: 'c4s1-01-xiandaishi c4s2-03-duanshi chinese-g4' }),
  a('c048', '对联工坊', 'Couplet Workshop', { see: 'c1s1-06-duiyun c1s2-05-guduijin c6s2-01-chunjie chinese-g6#garden' }),
  a('c014', '二十四节气', 'The 24 Solar Terms', { see: 'c1s2-01-chunxia c2s1-02-tianjia c2s2-03-jieri d2s2-05-ziran' }),
  a('c026', '汉字组词对对碰', 'Word Pairs', { see: `chinese-g1#garden ${vols('chinese', 1, 2)}` }),
  a('c004', '标点符号游乐园', 'Punctuation Park', { see: 'chinese-g1#garden chinese-g2#garden chinese-g3#garden' }),
  a('c012', '的、地、得怎么用？', 'Which “de”?', { see: 'chinese-g2#garden chinese-g3#garden' }),
  a('c013', '看图猜词动作模仿秀', 'Act It Out', { see: 'chinese-g2#garden' }),
  a('c059', '汉字医院', 'Character Hospital', { see: 'chinese-g2#garden' }),
  a('c002', '按顺序写作文', 'Write in Order', { see: 'chinese-g2#garden chinese-g3#garden' }),
  a('c054', '缩句扩句训练营', 'Shorten and Expand', { see: 'chinese-g3#garden chinese-g4#garden' }),
  a('c006', '补充成语', 'Finish the Idiom', { see: 'c2s1-05-zuojing c2s2-05-yuyan c3s2-02-shouzhu' }),
  a('c005', '成语小剧场', 'Idiom Theatre', { see: 'c2s2-05-yuyan c3s2-02-shouzhu chinese-g3' }),
  a('c008', '成语小状元', 'Idiom Champion', { see: 'c2s1-05-zuojing chinese-g2#garden' }),
  a('m008', '成语密码局', 'Idiom Code Office', { see: vols('chinese', 1, 2) }),
  a('c007', '成语接龙', 'Idiom Chain', { see: 'chinese-g3#garden chinese-g4#garden' }),
  a('c047', '成语训练营', 'Idiom Camp', { see: 'chinese-g3#garden chinese-g3 chinese-g4' }),
  a('c064', '中华成语馆', 'Idiom Museum', { see: 'c4s1-04-garden c5s2-06-maodun chinese-g4#garden chinese-g5#garden' }),
  a('c031', '趣味歇后语', 'Two-Part Sayings', { see: 'chinese-g4#garden chinese-g5#garden' }),
  a('c055', '歇后语大厨', 'Sayings Chef', { see: 'chinese-g5#garden chinese-g5' }),
  a('c058', '谚语故事馆', 'Proverb Stories', { see: 'chinese-g3#garden chinese-g5#garden' }),
  a('c090', '语文消消乐', 'Chinese Match-Up', { see: vols('chinese', 3, 6) }),
  a('c027', '句子扩写训练', 'Grow a Sentence', { see: CN_ALL }),
  a('c044', '四季写作小课堂', 'Four Seasons Writing', { see: CN_ALL }),
  a('c075', '作文构建训练', 'Build an Essay', { see: CN_ALL }),
  a('c079', '满分作文生成器', 'Essay Planner', { see: CN_ALL }),
  a('c009', '成长加油站作文', 'Growing-Up Essays', { see: CN_ALL }),
  a('c074', '作文对比镜', 'Compare Two Essays', { see: 'chinese-g4#garden chinese-g6#garden' }),
  a('c076', '心理描写小剧场', 'Show the Feelings', { see: 'c5s2u5 chinese-g5#garden chinese-g6#garden' }),
  a('c086', '小学考试作文实战', 'Exam Essay Practice', { see: `chinese-g6#garden ${vols('chinese', 5, 6)}` }),
  a('c083', '童话王国创作坊', 'Fairy Tale Workshop', { see: 'c3s1u3 c3s2u5 c4s2u8' }),
  a('c057', '写景短文阅读训练', 'Reading: Scenery', { see: 'c3s1u6 c4s1-01-guanchao c4s1-06-yiheyuan c4s2u5 c5s1-07-diyichangxue c6s1-01-caoyuan' }),
  a('c069', '状物短文阅读训练', 'Reading: Animals and Things', { see: 'c3s2-01-yanzi c3s2-01-hehua c4s2-04-mao c4s2-04-muji c4s2-04-baie c5s1-01-luohuasheng c5s1-07-bailu' }),
  a('m124', '网络用语辨析', 'Internet Words', { see: 'd4s1-07-shenqi d4s1-09-shangwang' }),

  // ── 和年级学科没有对应关系的：活动乐园 ─────────────────────────────
  a('m065', '数独乐园', 'Sudoku Park', 'logic'),
  a('m108', '图形数独', 'Shape Sudoku', 'logic'),
  a('m125', '星际数独', 'Space Sudoku', 'logic'),
  a('m091', '数织像素画', 'Nonogram Pictures', 'logic'),
  a('m063', '施展魔方', '3D Magic Cube', 'logic'),
  a('m071', '数学方块大作战', 'Falling Blocks', 'logic'),
  a('m089', '数学找不同', 'Spot the Difference', 'logic'),
  a('m082', '数学推理侦探', 'Logic Detective', 'logic'),
  a('m049', '密码破译所', 'Code Breakers', 'logic'),
  a('m075', '数学破译局', 'Treasure Chest Codes', 'logic'),
  a('m037', '禁语王国', 'The Silent Kingdom', 'logic'),
  a('m138', '找找位置', 'Find Their Seats', 'logic'),
  a('m110', '蜗牛爬瓶子', 'Snail in a Bottle', 'logic'),
  a('m127', '星球计算法', 'Clocks on Other Planets', 'logic'),
  // 口算游戏：没留在各年级地图上的（同一套题的另一种玩法、和本站自己的对战重复的）
  a('m044', '快速口算', 'Mental Maths Race', 'sums'),
  a('m031', '积分转盘', 'Points Wheel', 'sums'),
  a('m041', '口算闯关', 'Mental Maths in Space', 'sums'),
  a('m042', '口算打地鼠', 'Whack-a-Mole Sums', 'sums'),
  a('m043', '口算挑战', 'Mental Maths Challenge', 'sums'),
  a('m090', '数学桌球', 'Maths Billiards', 'sums'),
  a('m072', '数学飞车赛', 'Maths Car Race', 'sums'),
  a('m070', '数学对战', 'Maths Duel', 'sums'),
  a('c063', '语文智取谜底', 'Lantern Riddles', 'words'),
  a('c087', '小学生谜语闯关', 'Riddle Quest', 'words'),
  a('m066', '数理诗社', 'Maths in Poems', 'words'),
  a('c082', '睡前语文话题库', 'Bedtime Talk Topics', 'words'),
  a('c042', '拾光日记', 'My Diary', 'tools'),
  a('c067', '阅读记录本', 'Reading Log', 'tools'),
  a('m141', '专注倒计时', 'Focus Timer', 'tools'),
]
