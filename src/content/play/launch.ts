/**
 * 打开活动时直接切到孩子正在学的年级 / 册 / 课（需求 P5）：活动自己都有选年级的开关，这里记着点哪几下。
 * 只有活动页（views/PlayView.vue）用，随它按需加载。
 *
 * 一步是：选择器（点它）/ [选择器, 值]（下拉框选到这个值）/ { text }（弹窗里文字以它开头的按钮，没有可用的属性时用）/
 * { hash }（活动自己的地址里带着是哪一篇，只能放第一步）。每一步等元素出来再点，等不到就停在那里，活动照常能用、孩子自己选。
 * 改了活动源码后跑 npm run play:check，会逐个年级打开核对切到了没有。
 */
export type LaunchStep = string | readonly [selector: string, value: string] | { text: string } | { hash: string }

/** 从哪里打开的：年级 1–6、册、（从知识点进来的）知识点 id */
export interface LaunchAt {
  grade: number
  sem: 1 | 2
  kpId?: string
}

const NUM = '一二三四五六'
/** 分三档的活动：一二年级 0、三四年级 1、五六年级 2 */
const band = (g: number): number => Math.floor((g - 1) / 2)
/** 数学森林的四片林区（1–2、2–3、3–4、5–6 年级）：各年级去哪一片 */
const grove = (g: number): number => [0, 1, 2, 2, 3, 3][g - 1]!
/** 十二册排成一列时是第几册，从 0 起 */
const vol = (at: LaunchAt): number => (at.grade - 1) * 2 + at.sem - 1
const volName = (at: LaunchAt): string => `${NUM[at.grade - 1]}年级${at.sem === 1 ? '上' : '下'}册`

/** 故事概括小课堂里的课文，按活动里的顺序 */
const STORIES = [
  'c1s1-08-wuya', 'c1s1-08-yudian', 'c1s2-03-gongji', 'c1s2-07-xiaohouzi',
  'c2s1-01-kedou', 'c2s1-08-zhichuan', 'c2s2-05-xiaoma', 'c2s2-07-zhizhu',
  'c3s1-08-simaguang', 'c3s1-04-niudu', 'c3s2-02-shouzhu', 'c3s2-02-lujiao',
  'c4s1-04-pangu', 'c4s1-07-wangrong', 'c4s2-06-wenyan', 'c4s2-08-juren',
  'c5s1-02-jiangxianghe', 'c5s1-03-hailibu', 'c5s2-02-houwang', 'c5s2-05-shuazili',
  'c6s1-04-qiao', 'c6s1-04-qiongren', 'c6s2-01-labazhou', 'c6s2-05-wenyan',
]
/** 文言文学习馆里课本的那几篇（文言文二则的给第一篇） */
const CLASSICS: Record<string, number> = {
  'c3s1-08-simaguang': 0,
  'c3s2-02-shouzhu': 1,
  'c4s1-04-jingwei': 2,
  'c4s1-07-wangrong': 3,
  'c4s2-06-wenyan': 4,
  'c5s1-08-guren': 6,
  'c5s2-06-maodun': 8,
  'c5s2-08-yangshi': 9,
  'c6s1-07-wenyan': 10,
  'c6s2-05-wenyan': 12,
}

const catalogGrade = (at: LaunchAt): LaunchStep[] => ['[data-act=catalog]', `[data-act=grade][data-v="${at.grade - 1}"]`]

const LAUNCH: Record<string, (at: LaunchAt) => LaunchStep[]> = {
  m056: catalogGrade,
  m048: ({ grade }) => ['#grade', `[data-level="${band(grade)}"]`],
  m062: (at) => ['#scope', ['#book', String(vol(at))], { text: '开始检查' }],
  m068: ({ grade }) => ['#grade', { text: `${NUM[grade - 1]}年级` }],
  m069: ({ grade }) => ['[data-a=subject]', `[data-a=grade][data-v="${grade - 1}"]`, { text: '综合练习' }],
  m077: ({ grade }) => ['#score [data-act=map]', `[data-act=tab][data-v="${grove(grade)}"]`, `[data-act=level][data-v="${grove(grade) * 6}"]`],
  m076: ({ grade }) => [`[data-act=grade][data-v="${grade - 1}"]`],
  m081: ({ grade }) => [`[data-do=grade-${grade - 1}]`],
  m086: ({ grade }) => [`[data-a="grade:${grade - 1}"]`],
  m087: ({ grade }) => ['#grade', `[data-grade="${band(grade)}"]`],
  m115: (at) => [`[data-act="book:${vol(at)}"]`],
  m116: ({ grade }) => [`[data-act=grade][data-n="${grade - 1}"]`],
  m120: ({ grade }) => [['#grade', String(grade)]],
  m122: ({ grade }) => ['[data-do=grades]', `[data-do=choose][data-i="${band(grade)}"]`],
  m123: (at) => [`[data-a="term:${vol(at)}"]`],
  m137: (at) => [`[data-act=term][data-v="${vol(at)}"]`],
  c009: ({ grade }) => ['#grade', `[data-do=switchBand][data-value="${band(grade)}"]`],
  c010: ({ grade }) => [`[data-a=grade][data-v="${band(grade)}"]`],
  c011: ({ grade }) => ['#switch', `[data-grade="${grade - 1}"]`],
  c015: (at) => [['#grade', volName(at)]],
  c016: ({ grade }) => ['[data-act=config]', `[data-act=grade][data-v="${grade}"]`, { text: '确定' }],
  c017: ({ grade }) => [['#filter', String(grade)], '#items .entry', '#play[aria-label="暂停"]'], // 点开一首会自己读起来，停下来等孩子点
  c021: ({ grade }) => [`[data-do=grade][data-v="${grade - 1}"]`],
  c024: ({ grade, sem }) => ['#book', `[data-grade="${grade - 1}"]`, `[data-half="${sem - 1}"]`],
  c025: (at) => ['#book', `[data-go=book][data-v="${vol(at)}"]`],
  c027: ({ grade }) => ['#grade', `[data-a=level][data-n="${band(grade)}"]`],
  c028: ({ grade }) => ['#grade', `[data-grade="${grade - 1}"]`],
  c036: (at) => ['[data-go=books]', `[data-book="${vol(at)}"]`],
  c039: ({ grade }) => ['#levels', `[data-grade="${grade - 1}"]`],
  c044: ({ grade }) => ['#grade', `[data-stage="${band(grade)}"]`],
  c050: ({ grade }) => ['#level', `[data-l="${(grade - 1) * 3}"]`],
  c051: ({ kpId }) => (kpId && STORIES.includes(kpId) ? ['[data-a=library]', `[data-a=select][data-v="${STORIES.indexOf(kpId)}"]`] : []),
  c052: ({ grade, sem }) => ['#book', `[data-grade="${grade - 1}"]`, `[data-term="${sem - 1}"]`],
  c062: ({ grade }) => ['[data-do=routes]', `[data-do=line-${band(grade)}]`, { text: '进入' }],
  c065: (at) => ['[data-a=scope]', ['#volume', volName(at)], '[data-a=none]', '[data-a=all]', '[data-a=apply]'],
  c066: (at) => [['#grade', volName(at)]],
  c071: ({ grade }) => ['#grade', `[data-grade="${grade - 1}"]`],
  c072: ({ grade }) => ['#grade', `[data-go=setGrade][data-id="${grade - 1}"]`],
  c075: ({ grade }) => [['#band', String(band(grade))]],
  c079: ({ grade }) => [`[data-do="grade:${band(grade)}"]`],
  c082: ({ grade }) => [`[data-action="grade:${band(grade)}"]`],
  c084: ({ kpId }) => (kpId && kpId in CLASSICS ? [{ hash: `read/${CLASSICS[kpId]}` }] : []),
  c085: ({ grade }) => [`[data-a=grade][data-x="${grade}"]`],
  c088: ({ grade }) => ['[data-a=grade]', `[data-a=set-${Math.min(grade, 2) - 1}]`],
  c092: ({ grade }) => [`[data-do="grade:${band(grade)}"]`],
}

export function launchSteps(id: string, at: LaunchAt | null): LaunchStep[] {
  return at ? (LAUNCH[id]?.(at) ?? []) : []
}

/** 有选年级开关的活动（核对脚本与测试用） */
export const LAUNCHABLE: readonly string[] = Object.keys(LAUNCH)
