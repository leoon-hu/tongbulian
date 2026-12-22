/**
 * SEO 静态页与入口页文案（scripts/seo.mjs 在构建前调用，写进 public/ 与 index.html）。
 *
 * 应用是 hash 路由的单页：搜索引擎眼里整站只有一个地址（# 后面的路径不算）。所以给每个上线的「学科 × 年级」
 * 和每个知识点各生成一张不用 JS 的静态 HTML：单元 / 知识点目录、几道固定种子生成的示例题（题干、选项、答案
 * 都是文字），再链回应用里对应的练习。入口页 index.html 里 <!-- seo:head --> 与 <!-- seo:body --> 两段
 * （标题、描述、JSON-LD、应用挂载前的静态简介）也由这里生成，知识点数量随目录变，不手写。
 * 学习活动（需求 P11）：总页 activities/ 列出全部活动，写了正文的（play.ts）各有一张 activities/<id>.html，
 * 知识点页、课程页列出的活动和应用里的一样（同一份查询 content/play）。
 * 只做中文：静态页是给家长和搜索引擎看的，不注音、不朗读。绝对地址（canonical / og:url / sitemap）来自
 * 构建机的 SITE_URL，没有就不写。
 */
import type { Course, GradeMeta, KnowledgePoint, Question, StemPart, SubjectMeta, Unit } from '@/types/models'
import { createRng, getGenerator } from '@/engine'
import { SUBJECTS, kpsOfUnit, liveCourses as catalogCourses, semestersOf } from '@/engine/catalog'
import { translate } from '@/engine/i18n'
import { answerLabel } from '@/engine/answer'
import { AUTHOR_CONTACT, REPO_URL, SISTER_SITES } from '@/engine/sites'
import { type AnalyticsConfig, analyticsTag } from '@/engine/analytics'
import { SKINS } from '@/battle/skins'
import { HELP_LEAD, HELP_TITLE, helpGames, helpSections } from '@/help/content'
import { type Activity, PARK_GROUPS, type PlayFrom, kpActivities, parkActivities, playPath, tierOf, unitActivities, volumeActivities } from '@/content/play'
import { ACTIVITIES } from '@/content/play/activities'
import { EMOJI_ZH } from '@/content/math/shared/emoji'
import { KP_SEO as SEO_G1, type KpSeo } from '@/content/math/grade1/seo'
import { KP_SEO as SEO_G2 } from '@/content/math/grade2/seo'
import { KP_SEO as SEO_G3 } from '@/content/math/grade3/seo'
import { KP_SEO as SEO_G4 } from '@/content/math/grade4/seo'
import { KP_SEO as SEO_G5 } from '@/content/math/grade5/seo'
import { KP_SEO as SEO_G6 } from '@/content/math/grade6/seo'
import { KP_SEO as SEO_C1 } from '@/content/chinese/grade1/seo'
import { KP_SEO as SEO_C2 } from '@/content/chinese/grade2/seo'
import { KP_SEO as SEO_C3 } from '@/content/chinese/grade3/seo'
import { KP_SEO as SEO_C4 } from '@/content/chinese/grade4/seo'
import { KP_SEO as SEO_C5 } from '@/content/chinese/grade5/seo'
import { KP_SEO as SEO_C6 } from '@/content/chinese/grade6/seo'
import { KP_SEO as SEO_E3 } from '@/content/english/grade3/seo'
import { KP_SEO as SEO_E4 } from '@/content/english/grade4/seo'
import { KP_SEO as SEO_E5 } from '@/content/english/grade5/seo'
import { KP_SEO as SEO_E6 } from '@/content/english/grade6/seo'
import { KP_SEO as SEO_D1 } from '@/content/morality/grade1/seo'
import { KP_SEO as SEO_D2 } from '@/content/morality/grade2/seo'
import { KP_SEO as SEO_D3 } from '@/content/morality/grade3/seo'
import { KP_SEO as SEO_D4 } from '@/content/morality/grade4/seo'
import { KP_SEO as SEO_D5 } from '@/content/morality/grade5/seo'
import { KP_SEO as SEO_D6 } from '@/content/morality/grade6/seo'
// 语文、三年级数学的生成器在应用里按需加载（engine/catalog.ts 的 loadCourse）；静态页要跑遍所有知识点，这里直接导入
import '@/content/math/grade3'
import '@/content/math/grade4'
import '@/content/math/grade5'
import '@/content/math/grade6'
import '@/content/chinese/grade1'
import '@/content/chinese/grade2'
import '@/content/chinese/grade3'
import '@/content/chinese/grade4'
import '@/content/chinese/grade5'
import '@/content/chinese/grade6'
import '@/content/english/grade3'
import '@/content/english/grade4'
import '@/content/english/grade5'
import '@/content/english/grade6'
import '@/content/morality/grade1'
import '@/content/morality/grade2'
import '@/content/morality/grade3'
import '@/content/morality/grade4'
import '@/content/morality/grade5'
import '@/content/morality/grade6'

import { PLAY_SEO } from './play'

/** 每个知识点静态页的专属正文（怎么学 / 常见错误 / 家长怎么陪 / 搜索词），各内容包一份；没有的知识点就不出那几段 */
const KP_SEO: Record<string, KpSeo> = { ...SEO_G1, ...SEO_G2, ...SEO_G3, ...SEO_G4, ...SEO_G5, ...SEO_G6, ...SEO_C1, ...SEO_C2, ...SEO_C3, ...SEO_C4, ...SEO_C5, ...SEO_C6, ...SEO_E3, ...SEO_E4, ...SEO_E5, ...SEO_E6, ...SEO_D1, ...SEO_D2, ...SEO_D3, ...SEO_D4, ...SEO_D5, ...SEO_D6 }
/** 作者 / 发布者（JSON-LD 的 author / publisher，sameAs 指到仓库） */
const AUTHOR = { '@type': 'Person', name: 'leoon-hu', url: REPO_URL }

export const SITE_NAME = '同步练-对战版'
export const SITE_TAGLINE = '课本知识点对战学习'
/** 一句话定位（2026-09-21 用户定），入口页 / 静态页 / 分享图共用 */
export const SITE_PITCH = '把人教版课本的知识点测验变成游戏积分，谁先答对 8 题谁赢'
/** 站名的别名（搜索引擎把「同步练对战版」「同步练」也认到这个站上） */
export const SITE_ALT_NAMES = ['同步练对战版', '同步练', 'Chapter Practice · Battle']
/** 每个知识点页上示例题的数量：三档难度各几道 */
export const SAMPLES_PER_TIER = 2

const zh = (l: Parameters<typeof translate>[0]): string => translate(l, 'zh')
const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** 写进 <script type="application/ld+json"> 的 JSON：< 转义成 \u003c，文案里哪天出现 </script> 或 <!-- 也不会把脚本截断 */
const ldJson = (v: unknown, indent?: number): string => JSON.stringify(v, null, indent).replace(/</g, '\\u003c')

// ── 目录 ──────────────────────────────────────────────────────────────

export interface LiveCourse {
  subject: SubjectMeta
  grade: GradeMeta
  course: Course
  /** 「一年级数学」 */
  name: string
}

/** 上线的课程，带中文名「一年级数学」 */
export function liveCourses(): LiveCourse[] {
  return catalogCourses().map((lc) => ({ ...lc, name: zh({ k: 'course.name', p: { grade: lc.grade.title, subject: lc.subject.title } }) }))
}

/** 有生成器（真能练）的知识点 */
function liveKps(course: Course): KnowledgePoint[] {
  return course.knowledgePoints.filter((kp) => getGenerator(kp.id) !== undefined)
}

const semName = (s: 1 | 2): string => zh({ k: `sem.${s}` })
/** 这门课有哪几册：「上下册」，或者只有一册（平台上还没有另一册的课本时）就是那一册 */
const volsName = (course: Course): string => {
  const sems = semestersOf(course)
  return sems.length > 1 ? '上下册' : semName(sems[0]!)
}

/** 各学科怎么出题、答错怎么办（课程页 / 知识点页的描述与导语）：数学有教具演示，语文考认字的字不注音（需求 Y3） */
interface SubjectCopy {
  /** 课程页描述里的一句 */
  course: string
  /** 知识点页描述里的一句（描述限 150 字，要短） */
  kp: string
  /** 知识点页导语的后半段 */
  lead: (kp: KnowledgePoint) => string
}
const SUBJECT_COPY: Record<string, SubjectCopy> = {
  math: {
    course: '按 2022 版课标新教材随机出题，汉字标拼音、自动朗读，答错有教具演示',
    kp: '随机出题、汉字标拼音、自动朗读，答错有教具演示',
    lead: (kp) =>
      `题目都按课本要求随机出，每个汉字标拼音、每道题自动朗读，识字不多的孩子也能自己玩；答错显示正确答案${kp.questionTypes.includes('arith') ? '并演示算法' : '并用教具演示'}，不计时、不扣分。`,
  },
  english: {
    course: '按人教版 PEP 新教材逐单元出题，单词、字母、对话、句子都有，题目要求带拼音，单词和句子用英文朗读',
    kp: '单词和句子用英文朗读',
    // 按知识点是哪一部分说出题方式（字母课 / 拼读课 / 对话和单词）
    lead: (kp) => {
      const kind = kp.id.split('-').at(-1)
      const from =
        kind === 'letters'
          ? '题目都从这一课的字母和例词里出：大写选小写、听音选字母、字母表顺序、听单词选首字母、听音选拼读词……'
          : kind === 'spell'
            ? '题目都从这一课的拼读里出：听音在同组的词里选、补全字母、拼读儿歌的选词填空……'
            : '题目都从这一部分的单词、对话和句子里出：听音选单词、看图选单词、单词选意思、对话应答、选词填空……'
      return `${from}题目要求是中文、标拼音，单词和句子用英文朗读，听音题屏幕上不出现要听的词。答错显示正确答案并读一遍，不计时、不扣分。`
    },
  },
  morality: {
    course: '按统编新教材逐课出题，这样做对吗、哪种做法对、问答和儿歌填空，题目和选项都带拼音、都读出来',
    kp: '题目和选项带拼音、都读出来',
    lead: () =>
      '题目都从这一课的课本里出：这样做对吗、哪种做法是对的、问答、儿歌填空，考的是课本讲的道理、做法和常识。题目和选项都标拼音、都读出来，还不认字的孩子也能自己做。答错显示正确答案并读一遍，不计时、不扣分。',
  },
  chinese: {
    course: '按统编新教材逐课出题，识字、词语、拼音、课文填空、古诗都有，题目带拼音和朗读，考认字的字不标拼音',
    kp: '按课文出题、题目带拼音和朗读',
    lead: () =>
      '题目都从这一课的生字、课文或拼音里出：听音选字、看拼音选字、选词填空、数笔画、认偏旁……题目要求标拼音、每道题自动朗读；要认的字、要选的读音不标拼音也不读出来，考的就是认没认得。答错显示正确答案并读一遍，不计时、不扣分。',
  },
}
const copyOf = (c: Course): SubjectCopy => SUBJECT_COPY[c.subjectId] ?? SUBJECT_COPY.math!

/** 上线的课程按学科归在一起说：「一年级、二年级数学和一年级语文」；几门学科上线的年级一样就并成「一年级、二年级数学和语文」（三门以上用顿号：「数学、语文和道德与法治」） */
function coursesSummary(lcs: LiveCourse[]): string {
  const bySubject = new Map<string, string[]>()
  for (const lc of lcs) {
    const subject = zh(lc.subject.title)
    bySubject.set(subject, [...(bySubject.get(subject) ?? []), zh(lc.grade.title)])
  }
  const byGrades = new Map<string, string[]>()
  for (const [subject, grades] of bySubject) byGrades.set(gradeSpan(grades), [...(byGrades.get(gradeSpan(grades)) ?? []), subject])
  const and = (xs: string[]): string => (xs.length > 1 ? `${xs.slice(0, -1).join('、')}和${xs.at(-1)}` : xs[0]!)
  return [...byGrades].map(([grades, subjects]) => `${grades}${and(subjects)}`).join('、')
}
/** 年级列表：连着的三个以上缩成「一至五年级」，连着的两个写「三、四年级」，别的用顿号连（「一年级、三年级」） */
function gradeSpan(grades: string[]): string {
  const ORDER = ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级']
  const idx = grades.map((g) => ORDER.indexOf(g))
  const consecutive = idx.every((v, i) => v >= 0 && (i === 0 || v === idx[i - 1]! + 1))
  if (consecutive && grades.length >= 3) return `${grades[0]!.slice(0, 1)}至${grades[grades.length - 1]}`
  if (consecutive && grades.length === 2) return `${grades[0]!.slice(0, 1)}、${grades[1]}`
  return grades.join('、')
}
/** 列表标题里的单元编号：「第 3 单元」；没编号的综合与实践 / 数学游戏是「☆」 */
const unitNo = (u: Unit): string => (u.numbered === false ? '☆' : `第 ${u.order} 单元`)
/** 行文里的单元：「第 3 单元《认识立体图形》」，没编号的只写书名号 */
const unitLabel = (u: Unit): string => `${u.numbered === false ? '' : `第 ${u.order} 单元`}《${u.title}》`

// ── 地址（页面都在 <学科>/<年级>/ 下，两层深，回应用根是 ../../）────────────

export const coursePath = (c: Course): string => `${c.subjectId}/${c.gradeId}/`
export const kpPath = (c: Course, kp: KnowledgePoint): string => `${c.subjectId}/${c.gradeId}/${kp.id}.html`
const ROOT = '../../'
/** 帮助页在 help/ 下，一层深 */
export const HELP_PATH = 'help/'
const HELP_ROOT = '../'
/** 学习活动的总页与单页都在 activities/ 下，一层深 */
export const PLAY_DIR = 'activities/'
const PLAY_ROOT = '../'
const appMap = (c: Course): string => `${ROOT}#/s/${c.subjectId}/g/${c.gradeId}`
const appPractice = (c: Course, kp: KnowledgePoint): string => `${appMap(c)}/practice/${kp.id}`
/** 知识点的设置页（选怎么练：自己练或三种对战）：知识点页的主按钮深链到这里 */
const appBattle = (kp: KnowledgePoint): string => `${ROOT}#/battle/new/${kp.id}`

// ── 示例题：固定种子，三档难度各取几道不重复的题 ─────────────────────────

export function sampleQuestions(kpId: string, perTier = SAMPLES_PER_TIER): Question[] {
  const gen = getGenerator(kpId)
  if (!gen) return []
  const out: Question[] = []
  const seen = new Set<string>()
  const shapes = new Set<string>()
  // 同一档先挑「题型不同」的（题干文字去掉数字后的骨架不同），挑不满再放宽——不然同一个模板的两道题会连着出
  const shapeOf = (q: Question): string => q.stem.map((p) => (p.kind === 'text' ? zh(p.text).replace(/\d+/g, '#') : p.kind)).join('|')
  for (const d of [1, 2, 3] as const) {
    let got = 0
    for (const strict of [true, false]) {
      for (let seed = 1; seed <= 60 && got < perTier; seed++) {
        const q = gen(d, createRng(seed * 7 + d))
        if (seen.has(q.id)) continue
        const shape = shapeOf(q)
        if (strict && shapes.has(shape)) continue
        seen.add(q.id)
        shapes.add(shape)
        out.push(q)
        got += 1
      }
    }
  }
  return out
}

/** emoji 的中文名（content/math/shared/emoji.ts）：示例题里名词只有 emoji，搜索引擎认不出，补上「3 个苹果」 */
const emojiName = (icon: string): string | undefined => EMOJI_ZH[`emoji.${icon}`]
const icons = (icon: string, n: number): string => {
  const name = emojiName(icon)
  const pics = n <= 20 ? icon.repeat(n) : `${icon} × ${n}`
  return name ? `${pics}（${n} 个${name}）` : pics
}

/** 题干片段的文字版：文字与算式照原样，教具说成一句话（示例题是给家长看的，能看懂题在问什么就行） */
export function stemText(part: StemPart): string {
  switch (part.kind) {
    case 'text':
      return zh(part.text)
    case 'expr':
      return part.expr
    case 'tenframe':
      return `（十格阵：${part.filled} 个${part.taken ? `，划掉 ${part.taken} 个` : ''}${part.extra ? `，另有 ${part.extra} 个` : ''}）`
    case 'objects':
      return icons(part.icon, part.count)
    case 'scatter': {
      const names = [...new Set(part.items.map(emojiName).filter((x): x is string => !!x))]
      return names.length ? `${part.items.join(' ')}（${names.join('、')}）` : part.items.join(' ')
    }
    case 'compare-rows':
      return part.rows.map((r) => icons(r.icon, r.count)).join('\n')
    case 'times-rows': {
      const name = emojiName(part.icon) ?? part.icon
      return part.rows
        .map((r) => `${r.who}：${`（${part.icon.repeat(part.per)}）`.repeat(Math.floor(r.count / part.per))}（${Math.floor(r.count / part.per)} 份，每份 ${part.per} 个${name}）`)
        .join('\n')
    }
    case 'clock':
      return `（钟面：${zh({ k: 'time.hm', p: { hour: part.hour, minute: part.minute } })}）`
    case 'money':
      return `（人民币：${part.pieces.map((p) => zh({ k: 'money.amount', p: { fen: p.fen } })).join('、')}）`
    case 'shape':
      return `（图形：${zh({ k: `shape.${part.shape}` })}）`
    case 'shape-group':
      return `（图形：${part.shapes.map((s) => zh({ k: `shape.${s}` })).join('、')}）`
    case 'tiles':
      return `（${part.rows} 排、每排 ${part.cols} 个小正方形拼成的图形）`
    case 'sequence':
      return part.cells.map((c) => (c.kind === 'item' ? c.label : '?')).join(' ')
    case 'lineup': {
      // 排成一列的方向：左右一排（默认）、上下一列（第一个在最上面）、前后一排（第一个在最前面）——静态页上写清楚，不然「谁在最上面」看着像答错了
      const row = part.items.map((it, i) => {
        const name = emojiName(it)
        const label = name ? `${it}${name}` : it
        return i === part.highlight ? `【${label}】` : label
      })
      if (part.axis === 'ud') return `（从上到下）${row.join('、')}`
      if (part.axis === 'fb') return `（从前到后）${row.join('、')}`
      return `（从左到右）${row.join('、')}`
    }
    case 'number-line':
      return `（数轴 ${part.from}~${part.to}${part.marks?.length ? `，标出 ${part.marks.join('、')}` : ''}）`
    case 'ruler':
      return part.mm ? `（毫米尺上从 ${part.from} 毫米到 ${part.to} 毫米的一条线段）` : `（尺子上从 ${part.from} 厘米到 ${part.to} 厘米的一条线段）`
    case 'scale':
      return `（秤面：指针指着 ${part.value}${part.unit === 'g' ? ' 克' : ' 千克'}）`
    case 'solid-scene':
      return part.arrangement === 'on' ? '（一个圆柱立在长方体上面）' : '（长方体右边立着一个圆柱）'
    case 'views':
      return `（${part.items.length > 1 ? `${part.items.length} 幅` : '一幅'}看到的样子）`
    case 'dice':
      return `（正方体的前面是 ${part.front}、上面是 ${part.top}、右面是 ${part.right}）`
    case 'net':
      return `（${part.cells.length} 个正方形连成的图形）`
    case 'geo':
      return part.alt
    case 'frac-shape':
      // 三年级分数 / 小数的平均分图：说成「圆平均分成 8 份，涂了 3 份」
      return part.items
        .map((p) => {
          const name = p.shape === 'polygon' ? ({ 5: '五边形', 6: '六边形', 8: '八边形' } as Record<number, string>)[p.parts] ?? '多边形' : ({ circle: '圆', 'circle-uneven': '圆', rect: '长方形', 'rect-h': '长方形', 'rect-uneven': '长方形', square: '正方形', 'square-diag': '正方形', triangle: '三角形', 'triangle-cut': '三角形', parallelogram: '平行四边形', cross: '十字形', board: '黑板报' } as Record<string, string>)[p.shape]
          const even = !['circle-uneven', 'rect-uneven', 'triangle-cut', 'board'].includes(p.shape)
          const whole = p.whole ? `${p.whole} 个涂满的${name}，还有一个` : ''
          const alt = p.alt?.length ? `，又用另一种颜色涂了 ${p.alt.length} 份` : ''
          return `（${whole}${name}${even ? '平均分成' : '分成大小不同的'} ${p.parts} 份，涂了 ${p.shaded.length} 份${alt}${p.label ? `，下面写着 ${p.label}` : ''}）`
        })
        .join('')
    case 'frac-line': {
      const total = part.units * part.per
      const head = part.ruler
        ? `（尺子 0~${total}${part.unit ? ` ${part.unit}` : ''}`
        : part.labels === false
          ? `（一条线段平均分成 ${total} 段`
          : `（数轴 0~${part.units}${part.unit ? ` ${part.unit}` : ''}，每 1 平均分成 ${part.per} 小格`
      const bracket = part.bracket ? (part.labels === false && !part.ruler ? `，括出其中 ${Math.abs(part.bracket[1] - part.bracket[0])} 段` : `，括出刻度 ${part.bracket[0]} 到 ${part.bracket[1]} 的一段`) : ''
      const arrow = part.arrow !== undefined ? `，箭头指着 0 后面第 ${part.arrow} 个小刻度` : ''
      return `${head}${bracket}${arrow}）`
    }
    case 'frac-set': {
      const name = part.icon === 'dot' ? '圆点' : (emojiName(part.icon) ?? part.icon)
      // 每份 1 个：没分组的一堆（涂了几个就说几个）
      if (part.per === 1) return `（${part.groups} 个${name}${part.shaded ? `，涂了 ${part.shaded} 个` : ''}）`
      return `（${part.groups * part.per} 个${name}，平均分成 ${part.groups} 份${part.shaded ? `，涂了 ${part.shaded} 份` : ''}）`
    }
    case 'vertical':
      return `（竖式：${part.a} ${part.op} ${part.b}）`
    case 'motion-figs':
      return `（${part.alt}）`
    case 'long-division': {
      // 除法竖式：商写的是什么（「?」是要填的空）、下面每一步写了什么
      const q = part.quotient ? `，商写的是 ${part.quotient.text === '?' ? '（　）' : part.quotient.text.replace(/ /g, '□')}` : ''
      const rows = part.rows?.length ? `，下面依次写着 ${part.rows.map((r) => (r.text === '?' ? '（　）' : r.text)).join('、')}` : ''
      const dividend = String(part.dividend)
        .split('')
        .map((c, i) => (i === part.box ? '□' : c))
        .join('')
      return `（除法竖式：${dividend} ÷ ${part.divisor}${q}${rows}）`
    }
    case 'blocks':
      return `（${part.groups} 组，每组 ${part.tens} 根十块条${part.ones ? `、${part.ones} 个小方块` : ''}）`
    case 'code-strip': {
      // 号码按括号分段写，标了名字的写上名字，标出颜色的一段加【】，标出的一位另外说
      let at = 0
      const segs = (part.segs ?? [part.digits.length]).map((len, k) => {
        const digits = part.digits.slice(at, at + len)
        at += len
        const name = part.names?.[k] ? zh(part.names[k]!) : ''
        const label = name ? `${name} ${digits}` : digits
        return k === part.mark ? `【${label}】` : label
      })
      const cell = part.cell === undefined ? '' : `，第 ${part.cell + 1} 位是 ${part.digits[part.cell]}`
      return `（号码：${segs.join(' | ')}${cell}）`
    }
    case 'angles':
      return `（${part.items.length} 个角）`
    case 'tally':
      // 记录单：「正」字说成几个整字加几画（1–4 画的字形打不出来），√ / ○ 说个数
      return `（记录单：${part.rows
        .map((r) => {
          const full = Math.floor(r.count / 5)
          const rest = r.count % 5
          const zheng = `${full ? `${full} 个「正」字` : ''}${full && rest ? '加 ' : ''}${rest ? `${rest} 画` : ''}`
          return `${zh(r.label)} ${r.mark === 'zheng' ? zheng : `${r.count} 个${r.mark === 'check' ? '√' : '○'}`}`
        })
        .join('；')}）`
    case 'stat-table':
      // 统计表：一行一行写出来，要填的格子写「?」
      return `（统计表${part.title ? `：${zh(part.title)}` : ''}）\n${part.rows.map((row) => row.map((c) => (c === null ? '?' : typeof c === 'number' ? String(c) : zh(c))).join(' | ')).join('\n')}`
    case 'calendar':
      return `（${zh(part.title)}的月历：1 日是星期${'一二三四五六日'[part.first - 1]}，这个月有 ${part.days} 天${part.mark?.length ? `，圈出了 ${part.mark.join('、')} 日` : ''}）`
    // 四年级数学 A
    case 'big-num': {
      // 大数卡：数照写（分级线写成「┊」，□ 照写）、读法照写；画横线的数字另外说；右边的「= ?万」写成「=（　）万」
      let main = part.words ? zh(part.words) : (part.n ?? '')
      if (!part.words && part.split && part.n) {
        const s = part.n
        const head = s.length % 4 || 4
        main = [s.slice(0, head), ...Array.from({ length: (s.length - head) / 4 }, (_, i) => s.slice(head + i * 4, head + i * 4 + 4))].join('┊')
      }
      const unit = part.unit === 'wan' ? '万' : part.unit === 'yi' ? '亿' : ''
      const rel = part.rel ? ` ${part.rel === '?' ? '□' : part.rel} ${part.rhs === '?' ? '（　）' : (part.rhs ?? '')}${unit}` : ''
      const marks = part.marks?.length && part.n ? `（画横线的是从左数第 ${part.marks.map((i) => i + 1).join('、')} 位上的 ${part.marks.map((i) => part.n![i]).join('、')}）` : ''
      return `${main}${rel}${marks}`
    }
    case 'counter': {
      // 计数器：每根杆上几颗珠子（没有珠子的杆不说）
      const PLACE = ['个位', '十位', '百位', '千位', '万位', '十万位', '百万位', '千万位', '亿位', '十亿位', '百亿位', '千亿位']
      const beads = part.beads.map((b, i) => (b ? `${PLACE[part.top - i]} ${b} 颗` : '')).filter(Boolean)
      return `（计数器：${beads.join('、')}）`
    }
    case 'abacus':
      return `（算盘：从左到右各档拨出的数是 ${part.n}，最右一档是个位）`
    case 'place-table': {
      const PLACE = ['个位', '十位', '百位', '千位', '万位', '十万位', '百万位', '千万位', '亿位', '十亿位', '百亿位', '千亿位']
      return `（数位顺序表：从${PLACE[part.top]}到个位${part.ask === undefined ? '' : `，从右数第 ${part.ask + 1} 列的数位和计数单位打了问号`}）`
    }
    // 四年级数学 B
    case 'protractor':
      return part.alt
    // 四年级数学 C
    case 'mul-vertical': {
      // 乘数是两位数的竖式：写好的竖式（看竖式答题 / 改错题）把两次乘得的数和积都写出来，箭头指着哪一行也说一下
      const w = part.work
      if (!w) return `（竖式：${part.a} × ${part.b}${part.zeros ? '，末尾的 0 写在竖式外面' : ''}）`
      const shift = w.flat ? '（和上一行对齐，没有左移）' : '（末位对齐十位）'
      const arrow = part.mark ? `，箭头指着 ${part.mark === 1 ? w.p1 : w.p2} 那一行` : ''
      return `（竖式：${part.a} × ${part.b}，下面依次写着 ${w.p1}、${w.p2}${shift}，积写着 ${w.sum}${arrow}）`
    }
    // 四年级数学 D
    case 'bar-chart': {
      // 条形统计图：横竖、1 格代表几（刻度没写数时只说每一条画了几格），每一条是多少；复式图每组一行
      const head = `（${part.dir === 'h' ? '横向' : '竖向'}${part.series.length > 1 ? '复式' : ''}条形统计图${part.title ? `「${zh(part.title)}」` : ''}，${zh(part.valueAxis)}，${part.hideScale ? '刻度上的数没有写' : `1 格代表 ${part.step}`}）`
      const val = (v: number | null): string => (v === null ? '?' : part.hideScale ? `${v / part.step} 格` : String(v))
      const rows = part.series.map((s) => `${s.name ? `${zh(s.name)}：` : ''}${part.cats.map((c, i) => `${zh(c)} ${val(s.values[i] ?? null)}`).join('、')}`)
      return `${head}\n${rows.join('\n')}`
    }
    case 'plan-map': {
      // 平面图（上北下南）：从北到南一排一排写，宝藏写在哪个地方的哪个角 / 哪一面
      const DIR = { n: '北', ne: '东北', e: '东', se: '东南', s: '南', sw: '西南', w: '西', nw: '西北' } as const
      const rowName = ['北边一排', '中间一排', '南边一排']
      const rows = part.cells.map((row, r) => `${rowName[r] ?? ''}：${row.map((c) => (c ? zh(c.label) : '空地')).join('、')}`)
      const marks = (part.marks ?? []).map((m) => {
        const place = part.cells[m.r]?.[m.c]
        return `${m.n}号宝藏在${place ? zh(place.label) : ''}的${DIR[m.at]}${m.at.length === 2 ? '角' : '面'}`
      })
      return `（${part.title ? `${zh(part.title)}，` : ''}平面图，上北下南、左西右东）\n${rows.join('；')}${marks.length ? `\n${marks.join('；')}` : ''}`
    }
    case 'compass': {
      // 指南针：打问号的那个字只说在圈上的哪个位置（说出方向就是答案）
      const SPOT = { n: '上面', ne: '右上', e: '右边', se: '右下', s: '下面', sw: '左下', w: '左边', nw: '左上' } as const
      return `（指南针：八个方向围成一圈，北在上面${part.ask ? `，${SPOT[part.ask]}那个方向的字换成了问号` : ''}）`
    }
    // 四年级数学下册 A
    case 'part-line': {
      // 线段图：几个分点的名字、每段上面写的数，整条下面写的总数（「?」照写）
      const names = part.names?.length ? `：${part.names.map((n) => zh(n)).join(' — ')}` : ''
      const total = part.total !== undefined ? `，整条线段下面标着 ${part.total}` : ''
      return `（线段图${names}，分成 ${part.parts.length} 段，上面依次标着 ${part.parts.map((p) => p.label).join('、')}${total}）`
    }
    case 'calc-tree': {
      // 树状图：一步一步写成「128 + 147 = □」，空框写「□」，要填的写「（　）」
      const box = (v: string): string => (v === '?' ? '（　）' : v === '' ? '□' : v)
      let prev = ''
      const steps = part.steps.map((s, i) => {
        const [x, y] = i === 0 ? [part.a, part.b] : s.left ? [s.n ?? '', prev] : [prev, s.n ?? '']
        prev = box(s.v)
        return `${x} ${s.op} ${y} = ${prev}`
      })
      return `（树状图：${steps.join('；')}）`
    }
    // 四年级数学下册 B
    // 四年级数学下册 C
    case 'dec-card': {
      // 小数卡：数照写，画横线的数字另外说；分数写成「47/1000」
      if (part.frac) return `（卡片上的分数：${part.sign ?? ''}${part.frac[0]}/${part.frac[1]}）`
      const n = part.n ?? ''
      const marks = part.marks?.length ? `（画横线的是 ${part.marks.map((i) => n[i]).join('、')}，从左数第 ${part.marks.map((i) => i + 1).join('、')} 个字）` : ''
      return `${n}${marks}`
    }
    case 'dec-scale': {
      // 米尺 / 直线：标的数从左到右写出来，每两个数之间几小格，箭头指着第几小格（指在两小格中间的写「第 3.5 小格」）
      const what = part.ruler ? '米尺' : '直线'
      const extra = part.extra ? `，最后一个数后面还有 ${part.extra} 小格` : ''
      const arrow = part.arrow === undefined ? '' : `，红箭头指着从左数第 ${part.arrow} 小格`
      // 六年级的直线：有的长刻度不写数（空串）就说第几个长刻度写着什么；线上的红点写出名字在第几小格
      const dots = part.points?.length ? `；线上的红点：${part.points.map((p) => `${zh(p.name)} 在从左数第 ${p.i} 小格`).join('，')}` : ''
      if (part.labels.every((l) => l !== '')) return `（${what}：刻度下面依次标着 ${part.labels.join('、')}，相邻两个数之间平均分成 ${part.per} 小格${extra}${arrow}${dots}）`
      const marks = part.labels.flatMap((l, i) => (l === '' ? [] : [`第 ${i + 1} 个下面写着 ${l}`])).join('，')
      return `（${what}：一共 ${part.labels.length} 个长刻度，${marks}，相邻两个长刻度之间平均分成 ${part.per} 小格${extra}${arrow}${dots}）`
    }
    case 'dec-table': {
      const NAME = (p: number): string => (p >= 0 ? ['个位', '十位', '百位', '千位', '万位'][p] ?? '' : ['十分位', '百分位', '千分位', '万分位'][-p - 1] ?? '')
      return `（小数的数位顺序表：整数部分从${NAME(part.top)}到个位，小数部分从十分位到${NAME(-part.dec)}${part.ask === undefined ? '' : '，有一位的数位和计数单位打了问号'}）`
    }
    // 四年级数学下册 D
    case 'dec-vertical': {
      // 小数竖式：从上到下的几个数（去掉排版用的空格）；小数点没上下对齐的（改错题）说一声；写好的得数照写
      const nums = part.lines.map((l) => l.trim())
      const width = Math.max(...part.lines.map((x) => x.length))
      const rows = part.lines.map((l) => l.padStart(width))
      const dots = rows.filter((l) => l.includes('.')).map((l) => l.indexOf('.'))
      // 整数（没有小数点）的个位要挨着小数点那一列（7.16 − 3 把 3 写在百分位上就是没对齐）
      const aligned = new Set(dots).size <= 1 && (dots.length === 0 || rows.every((l) => l.includes('.') || (l[dots[0]!] === ' ' && /\d/.test(l[dots[0]! - 1] ?? ''))))
      const res = part.result === undefined ? '' : `，横线下面写着 ${part.result.trim().replace(/\s+/g, ' ')}`
      return `（竖式：${nums.join(part.op === '-' ? ' − ' : ' + ')}${aligned ? '' : '，小数点没有上下对齐'}${res}）`
    }
    case 'even-out': {
      // 移多补少图：每人几个瓶子；画了平均数的虚线就说在几那里
      const rows = part.rows.map((r) => `${zh(r.name)} ${r.count} 个`).join('、')
      return `（空水瓶图：${rows}${part.avg === undefined ? '' : `；在 ${part.avg} 那里画了一条虚线，少的用虚线补上了空瓶`}）`
    }
    // 四年级数学下册 E
    case 'cube-solids': {
      // 观察物体（二）：小正方体搭的物体说「从上面看每格摞几个」（后排在前、前排在后，从左到右）；正方体和长方体说正方体放在哪一格
      const NUM = '①②③④⑤⑥⑦⑧'
      const solids = part.items.map((s, i) => {
        const no = part.numbered ? (NUM[i] ?? `${i + 1}.`) : ''
        if ('bar' in s) return `${no}一个正方体放在横放的长方体上面（长方体有 ${s.bar} 个正方体那么长），从左数第 ${s.on + 1} 格`
        const n = s.rows.flat().reduce((a, b) => a + b, 0)
        const R = s.rows.length
        if (R === 1) return `${no}${n} 个小正方体摆成一排，每摞的个数从左到右是 ${s.rows[0]!.join('、')}`
        const names = R === 2 ? ['后排', '前排'] : R === 3 ? ['后排', '中间一排', '前排'] : s.rows.map((_, r) => `从后往前第 ${r + 1} 排`)
        return `${no}${n} 个小正方体，从上面看每格摞几个：${s.rows.map((row, r) => `${names[r]} ${row.join(' ')}`).join('，')}`
      })
      return `（${solids.join('；')}）`
    }
    case 'cube-views': {
      // 看到的图形：从上到下一行一行写，■ 是小正方体的正方形、▤ 是长方体（橙色）、□ 是空着的地方
      const figs = part.items.map((f, i) => {
        const w = Math.max(...f.blocks.map((b) => b.x + (b.w ?? 1)))
        const h = Math.max(...f.blocks.map((b) => b.y + 1))
        const grid = Array.from({ length: h }, () => Array.from({ length: w }, () => '□'))
        for (const b of f.blocks) for (let k = 0; k < (b.w ?? 1); k++) grid[h - 1 - b.y]![b.x + k] = b.tone === 'bar' ? '▤' : '■'
        const head = `${part.numbered ? `${i + 1}：` : ''}${f.caption ? `${zh(f.caption)}：` : ''}`
        return `${head}${grid.map((row) => row.join('')).join('／')}`
      })
      return `（看到的图形　${figs.join('　')}）`
    }
    // 五年级数学 A
    case 'cube-top': {
      // 标数的俯视图：一行一行写（后排在上），每格写摞了几个，空着的写「空」
      const w = Math.max(...part.cells.map((c) => c.x + 1))
      const h = Math.max(...part.cells.map((c) => c.y + 1))
      const rows = Array.from({ length: h }, (_, r) =>
        Array.from({ length: w }, (_, x) => part.cells.find((c) => c.x === x && c.y === h - 1 - r)?.n ?? '空').join(' '),
      )
      return `（从上面看到的图形，每格写着这个位置摞了几个小正方体：${rows.join('／')}）`
    }
    case 'dial':
      return `（钟面，中心是点 O：${part.from === undefined ? '' : `指针原来指着 ${part.from}，`}现在指着 ${part.to}）`
    // 五年级数学 B
    case 'dec-mul': {
      // 小数乘法竖式：上下两个乘数（末尾对齐），横线下写好的积照写，没写就说空着
      const zeros = part.zeros ? '，整数乘数末尾的 0 写在竖式外面' : ''
      const res = part.product === undefined ? '，横线下面空着' : `，横线下面写着 ${part.product}`
      return `（竖式：${part.a} × ${part.b}，两个乘数末尾对齐${zeros}${res}）`
    }
    case 'ratio-lines': {
      // 小数倍的线段图：每行的名字、上面和下面标的字
      const rows = part.rows.map((r) => `${zh(r.name)}的线段上面标着 ${zh(r.top)}，下面标着 ${r.bottom}`).join('；')
      return `（线段图，第一条线段平均分成 ${part.per} 小段：${rows}）`
    }
    case 'fare-line': {
      // 分段计费的线段图：分点的名字、括出的几段和整条下面的字
      const names = (part.names ?? []).map((n) => zh(n)).filter(Boolean).join('、')
      const segs = part.parts.filter((x) => x.label !== '').map((x) => x.label).join('、')
      const total = part.total !== undefined ? `，整条线段下面标着 ${part.total}` : ''
      return `（线段图：标着 ${names}，上面括出的几段依次标着 ${segs}${total}）`
    }
    // 五年级数学 C
    case 'dec-division': {
      // 小数除法竖式：照课本写的除数、被除数，移小数点的说一声，商和下面每一步写了什么（「?」是要填的空）
      const moved = part.moved === undefined ? '' : '，除数和被除数的小数点向右移动了'
      const q = part.quotient ? `，商写的是 ${part.quotient.text === '?' ? '（　）' : part.quotient.text}` : ''
      const rows = part.rows?.length ? `，下面依次写着 ${part.rows.map((r) => r.text).join('、')}` : ''
      return `（除法竖式：${part.dividend} ÷ ${part.divisor}${moved}${q}${rows}）`
    }
    case 'draw-box': {
      // 摸球盒：每个盒子里几种颜色各几个（编号的写上编号）
      const CN: Record<string, string> = { red: '红', yellow: '黄', blue: '蓝', green: '绿', white: '白' }
      const what = part.piece === 'pawn' ? '棋子' : '球'
      const boxes = part.boxes.map((b, i) => `${part.numbered ? `${i + 1} 号` : ''}${part.bag ? '袋子' : '盒子'}里：${b.map((x) => `${CN[x.color]}${what} ${x.n} 个`).join('、')}`)
      return `（${boxes.join('；')}）`
    }
    case 'spinner': {
      // 转盘：平均分成几份、每种颜色几份
      const CN: Record<string, string> = { red: '红色', yellow: '黄色', blue: '蓝色', green: '绿色', white: '白色' }
      const wheels = part.items.map((w, i) => {
        const count = new Map<string, number>()
        for (const c of w) count.set(c, (count.get(c) ?? 0) + 1)
        return `${part.numbered ? `${i + 1} 号` : ''}转盘平均分成 ${w.length} 份：${[...count].map(([c, k]) => `${CN[c]} ${k} 份`).join('、')}`
      })
      return `（${wheels.join('；')}）`
    }
    // 五年级数学 D
    case 'pattern-dots': {
      // 找规律的图：拼桌子、圆片、棋子，一幅一句
      const figs = part.figs.map((f, i) => {
        const no = part.numbered ? `${i + 1}：` : ''
        if (f.t === 'tables') return `${no}${f.n} 张桌子拼成一排，每张桌子上下两边各坐 ${f.side} 人，两头各坐 1 人`
        if (f.t === 'rows') return `${no}圆片从上往下每排 ${f.counts.join('、')} 个`
        return `${no}${f.r} 行 ${f.r + 1} 列的棋子，从上往下第几行就有几个黑棋`
      })
      return `（${figs.join('；')}${part.more ? '……' : ''}）`
    }
    // 五年级数学 E
    // 五年级数学 F
    case 'hundred-chart': {
      // 百数表：从几到几、每行几个；画圈、画框、去掉的数照列出来
      const marks = [
        part.circled?.length ? `画圈的数：${part.circled.join('、')}` : '',
        part.boxed?.length ? `画框的数：${part.boxed.join('、')}` : '',
        part.crossed?.length ? `画斜线去掉的数：${part.crossed.join('、')}` : '',
      ].filter(Boolean)
      return `（${part.start} 到 ${part.start + part.count - 1} 的数表，每行 ${part.cols ?? 10} 个${marks.length ? `；${marks.join('；')}` : ''}）`
    }
    case 'digit-cards':
      return `（数字卡片：${Array.from(part.digits).map((c) => (c === '?' ? '□' : c)).join(' ')}）`
    case 'pair-tiles':
      return `（小方块每两个一列摆成两排：${part.groups.map((n) => `${n} 个`).join(' + ')}）`
    case 'balance': {
      // 天平：两边各放了几号、哪边低；没放上去的也说
      const names = (xs: string[]): string => (xs.every((x) => !x) ? `${xs.length} 个` : xs.map((x) => `${x} 号`).join('、'))
      const state = part.tilt === 'left' ? '左边低、右边高' : part.tilt === 'right' ? '右边低、左边高' : '平衡'
      const aside = part.aside?.length ? `，旁边还有 ${names(part.aside)}` : ''
      return `（天平：左边放 ${names(part.left)}，右边放 ${names(part.right)}，天平${state}${aside}）`
    }
    case 'notify-tree':
      return part.mode === 'group'
        ? `（分组通知图：老师先通知 ${part.groups ?? 3} 名同学，他们每人再通知本组的 ${part.per ?? 4} 名同学）`
        : `（通知图：接到通知的人都继续通知别人，画到第 ${part.minutes ?? 3} 分钟，圈里的数是第几分钟接到的通知）`
    // 五年级数学 G
    case 'box': {
      // 长方体 / 正方体：标的数按位置说（不说是长、宽还是高：有的题问的就是这个）；红棱、涂色的面、装水的容器另外说
      const EDGE = { l: '正面的底边', w: '右下往后斜的那条棱', h: '右前竖着的那条棱' } as const
      const FACE = { front: '前面', top: '上面', right: '右面' } as const
      const one = (b: (typeof part.items)[number]): string => {
        const name = b.water !== undefined ? '透明的长方体容器' : b.l === b.w && b.w === b.h ? '正方体' : '长方体'
        const lab = b.labels ?? {}
        const marks = (['l', 'w', 'h'] as const).filter((k) => lab[k]).map((k) => `${EDGE[k]}标着 ${lab[k]}`)
        const extra = [
          b.wire ? '看不见的棱画成虚线' : '',
          b.mark ? `${EDGE[b.mark]}画成红色` : '',
          b.face ? `${FACE[b.face]}涂了颜色` : '',
          b.open ? '没有盖' : '',
          b.grid ? '面上画着一格一格的小正方体' : '',
          b.water !== undefined ? `装着水${b.depth ? `，水深标着 ${b.depth}` : ''}${b.stone ? '，水底有一块石头' : ''}` : '',
        ].filter(Boolean)
        return `${name}${marks.length ? `：${marks.join('，')}` : ''}${extra.length ? `；${extra.join('，')}` : ''}`
      }
      return `（${part.items.map(one).join(part.arrow ? ' → ' : '；')}）`
    }
    case 'box-net':
    case 'nets': {
      // 展开图：一行一行写，■ 是一个面（写了字的写那个字）、□ 是空着的地方；几个编号的写成 ①…… ②……
      const rowsOf = (cells: { r: number; c: number; label?: Parameters<typeof zh>[0] }[]): string => {
        const rows = Math.max(...cells.map((c) => c.r)) + 1
        const cols = Math.max(...cells.map((c) => c.c)) + 1
        return Array.from({ length: rows }, (_, r) =>
          Array.from({ length: cols }, (_, c) => {
            const cell = cells.find((x) => x.r === r && x.c === c)
            return cell ? (cell.label !== undefined ? zh(cell.label) : '■') : '□'
          }).join(''),
        ).join('／')
      }
      if (part.kind === 'box-net') return `（长方体的展开图，格子大小不一样：${rowsOf(part.cells)}）`
      const NUM = '①②③④⑤⑥'
      return `（正方体的展开图　${part.items.map((cells, i) => `${NUM[i] ?? `${i + 1}.`}${rowsOf(cells)}`).join('　')}）`
    }
    case 'beaker': {
      const THING = { potato: '土豆', stone: '石块', egg: '鸡蛋' } as const
      const one = (b: (typeof part.items)[number]): string => `水面在 ${b.water} 毫升${b.thing ? `，水底有一个${THING[b.thing]}` : ''}`
      return `（${part.max} 毫升的烧杯：${part.items.map(one).join(part.arrow ? ' → ' : '；')}）`
    }
    // 五年级数学 H
    case 'frac-chain': {
      // 分数链：分数写成「2/3」、带分数「2又1/3」，要填的写「（　）」；弧形箭头写成「（从 1/2 到 2/4：分子 ×2，分母 ×2）」
      const side = (s: string): string => s.replace(/\?/g, '（　）')
      const terms = part.terms.map((x) => ('t' in x ? side(x.t) : `${x.w !== undefined ? `${side(x.w)}又` : ''}${side(x.n)}/${side(x.d)}`))
      const arcs = (part.arcs ?? []).map((a) => {
        const ways = [a.top ? `分子 ${side(a.top)}` : '', a.bottom ? `分母 ${side(a.bottom)}` : ''].filter(Boolean).join('，')
        return `（从 ${terms[a.from] ?? ''} 到 ${terms[a.to] ?? ''}：${ways}）`
      })
      return `${terms.join(' ')}${arcs.join('')}`
    }
    case 'venn': {
      // 集合图：两个圈的名字、三块里的数（问号那一块写「？」）、中间那块是什么
      const show = (key: 'only1' | 'both' | 'only2'): string => (part.ask === key ? '？' : part[key].join('，') || '（空）')
      const cap = part.caption ? `；中间相交的部分是${zh(part.caption)}` : ''
      return `（集合图：左边的圈是${zh(part.left)}，右边的圈是${zh(part.right)}；只在左边圈里的是 ${show('only1')}，中间相交的部分是 ${show('both')}，只在右边圈里的是 ${show('only2')}${cap}）`
    }
    // 五年级数学 I
    case 'line-chart': {
      // 折线统计图：单式 / 复式、纵轴每格代表几（折断号后从几起）、每条折线各个类别的数
      const scale = part.from === undefined ? `每格代表 ${part.step}` : `0 上面画了折断号，从 ${part.from} 起每格代表 ${part.step}`
      const head = `（${part.series.length > 1 ? '复式' : '单式'}折线统计图${part.title ? `「${zh(part.title)}」` : ''}，纵轴：${zh(part.valueAxis)}，${scale}；横轴：${zh(part.catAxis)}${part.numbers ? '；点旁边写着数' : ''}）`
      const rows = part.series.map((s) => `${s.name ? `${zh(s.name)}：` : ''}${part.cats.map((c, i) => `${zh(c)} ${s.values[i] ?? '—'}`).join('、')}`)
      return `${head}\n${rows.join('\n')}`
    }
    case 'seg-braces': {
      // 线段图：整条线段平均分成几段，上下的括号括出第几段到第几段、写着什么
      const where = (b: { from: number; to: number; side: 'top' | 'bottom'; label: string }): string =>
        `${b.side === 'top' ? '上面' : '下面'}的括号括出第 ${Math.min(b.from, b.to) + 1} 到第 ${Math.max(b.from, b.to)} 段，写着 ${b.label}`
      return `（一条线段平均分成 ${part.parts} 段；${part.braces.map(where).join('；')}）`
    }
    // 六年级数学 A
    case 'pair-grid':
    case 'bearing-map':
    case 'route-map':
      // 方格图、方向图、路线图：生成器写好的文字说明（只说图上有什么，不说出答案）
      return `（${part.alt}）`
    case 'pigeonholes': {
      const HOLDER = { cup: '笔筒', drawer: '抽屉', cage: '鸽笼' } as const
      return `（${part.counts.length} 个${HOLDER[part.holder]}，里面依次放了 ${part.counts.join('、')} 个${part.extra ? `，旁边有 ${part.extra} 个没放进去` : ''}）`
    }
    // 六年级数学 B
    case 'frac-area': {
      // 长方形面积图：分成几条几列；乘法说斜线、交叉线画在哪里，除法说虚线、涂色的条 / 列和括号（照图说，不算结果）
      const bits: string[] = [`横着平均分成 ${part.rows} 条，竖着平均分成 ${part.cols} 列`]
      const f = part.first
      if (f) {
        bits.push(f.along === 'row' ? `上面 ${f.n} 条画了斜线` : `左边 ${f.n} 列画了斜线`)
        const s = part.second
        if (s) bits.push(`斜线部分里${f.along === 'row' ? `${s.from === 'end' ? '右边' : '左边'} ${s.n} 列` : `${s.from === 'end' ? '下面' : '上面'} ${s.n} 条`}又画了交叉线`)
      }
      if (part.ghost) bits.push(f?.along === 'col' ? `右边 ${part.ghost} 列画的是虚线` : `下面 ${part.ghost} 条画的是虚线`)
      if (part.solid !== undefined && part.solid < part.rows) bits.push(`下面 ${part.solid} 条是实线，上面 ${part.rows - part.solid} 条画的是虚线`)
      const sh = part.shade
      if (sh?.cells.length) {
        const nums = [...sh.cells].sort((a, b) => a - b).map((c) => c + 1).join('、')
        bits.push(sh.along === 'row' ? `从下往上数第 ${nums} 条涂了色` : `从左往右数第 ${nums} 列涂了色`)
      }
      for (const b of part.braces ?? []) {
        const lo = Math.min(b.from, b.to)
        const hi = Math.max(b.from, b.to)
        bits.push(`${b.side === 'left' ? '左边' : '右边'}的括号括住下面数起第 ${lo + 1} 到第 ${hi} 条，写着 ${b.label}`)
      }
      return `（长方形面积图：${bits.join('；')}）`
    }
    case 'frac-bars': {
      // 线段图：每一行的名字、有几段、虚线段、括号括住的地方和写的数（照图说，不算结果）
      const seg = (p: number): string => (Number.isInteger(p) ? String(p) : String(Math.round(p * 100) / 100))
      const rows = part.rows.map((r) => {
        const bits = [`${r.name ? zh(r.name) : '线段'}：${seg(r.len)} 段那么长`]
        const parts = Math.round(r.parts ?? r.len)
        if (r.parts !== undefined && parts > 1 && parts !== r.len) bits.push(`平均分成 ${parts} 小段`)
        if (r.dash) bits.push(`从 ${seg(Math.min(...r.dash))} 段到 ${seg(Math.max(...r.dash))} 段画的是虚线`)
        for (const b of r.braces ?? []) bits.push(`${b.side === 'top' ? '上面' : '下面'}的括号括住 ${seg(Math.min(b.from, b.to))} 段到 ${seg(Math.max(b.from, b.to))} 段，写着 ${b.label}`)
        return bits.join('，')
      })
      const guides = Array.isArray(part.guides) ? `；在 ${part.guides.map(seg).join('、')} 段处画了红色竖虚线` : part.guides ? '；上下对齐的地方画了竖虚线' : ''
      return `（线段图，每段一样长，第一条平均分成 ${part.unit} 段：${rows.join('；')}${guides}）`
    }
    // 六年级数学 C
    // 六年级数学 D
    // 六年级数学 E
    // 六年级数学 F
    case 'thermo': {
      // 温度计：刻度范围、每格几摄氏度，每支液柱停在几摄氏度（读温度计的题，示例题的答案在后面另外写着）
      const one = (it: (typeof part.items)[number]): string => `${it.name ? `${zh(it.name)}：` : ''}液柱停在 ${it.value < 0 ? `−${-it.value}` : it.value} ℃`
      return `（温度计：${part.min < 0 ? `−${-part.min}` : part.min} ℃ 到 ${part.max} ℃，每小格 ${part.minor} ℃；${part.items.map(one).join('；')}）`
    }
    // 六年级数学 G
    case 'round-solid': {
      // 圆柱、圆锥立体图：编号的一组只说有几个（问的就是哪个是什么形状）；单个的说是什么、标着哪些数，
      // 字母标记只说标了哪几个字母（问的就是指着哪个部位）；组合体不说由什么组成（也是要问的）
      if (part.numbered) return `（${part.items.length} 个立体图形，下面编号 1 到 ${part.items.length}）`
      const NAME: Record<string, string> = { cylinder: '圆柱', cone: '圆锥', frustum: '立体图形', cut: '立体图形', sphere: '立体图形', silo: '组合的立体图形', hopper: '组合的立体图形', bottle: '瓶子' }
      const one = (s: (typeof part.items)[number]): string => {
        const lab = s.labels ?? {}
        const combo = s.shape === 'silo' || s.shape === 'hopper'
        const flipped = s.shape === 'bottle' && s.pose === 'down'
        const marks = [
          lab.r !== undefined ? `底面半径标着 ${lab.r}` : '',
          lab.d !== undefined ? `底面直径标着 ${lab.d}` : '',
          lab.h !== undefined ? `${combo ? '圆柱部分的高' : s.pose === 'side' ? '长度' : '高'}标着 ${lab.h}` : '',
          lab.h2 !== undefined ? `圆锥部分的高标着 ${lab.h2}` : '',
          lab.water !== undefined ? (flipped ? `没有水的部分高标着 ${lab.water}` : `水的高度标着 ${lab.water}`) : '',
          s.marks?.length ? `图上用字母 ${s.marks.map((m) => m.text).join('、')} 标出了几个部位` : '',
        ].filter(Boolean)
        const name = flipped ? '瓶口朝下放的瓶子' : s.pose === 'side' && s.shape === 'cylinder' ? '横放的圆柱' : NAME[s.shape]!
        return `${name}${marks.length ? `：${marks.join('，')}` : ''}`
      }
      return `（${part.items.map(one).join(part.arrow ? ' → ' : '；')}）`
    }
    // 六年级数学 H
    case 'prop-graph': {
      // 正比例 / 反比例图象：两条轴每格代表几、每组描的点和线、读图的虚线从哪里画起（那一头是「？」）、另外描的点
      const axis = (a: typeof part.x): string => `${zh(a.name)}，每格 ${a.step}`
      const LINE = { origin: '从 0 点连成一条直线', curve: '连成一条光滑的曲线', none: '' } as const
      const one = (s: (typeof part.series)[number]): string => {
        const line = LINE[s.line ?? 'none']
        return `${s.name ? `${zh(s.name)}：` : ''}描了 ${s.pts.map(([x, y]) => `(${x}, ${y})`).join('、')}${line ? `，${line}${s.extend ? '并延长' : ''}` : ''}`
      }
      const guide =
        part.guide?.x !== undefined
          ? `；从横轴上的 ${part.guide.x} 画虚线到线上，再画到纵轴（？）`
          : part.guide?.y !== undefined
            ? `；从纵轴上的 ${part.guide.y} 画虚线到线上，再画到横轴（？）`
            : ''
      const marks = part.marks?.length ? `；另外描了点 ${part.marks.map(([x, y]) => `(${x}, ${y})`).join('、')}` : ''
      return `（图象：横轴是${axis(part.x)}；纵轴是${axis(part.y)}；${part.series.map(one).join('；')}${guide}${marks}）`
    }
    case 'scale-bar':
      // 线段比例尺：左端 0、右端的数（要填的写「（　）」）和单位
      return `（线段比例尺：0 到 ${part.per === undefined ? '（　）' : part.per * (part.segs ?? 1)} ${zh(part.unit)}${(part.segs ?? 1) > 1 ? `，平均分成 ${part.segs} 段` : ''}）`
    // 语文（§9）
    case 'hanzi':
      return part.mark === undefined ? part.text : `${part.text}（红字：${Array.from(part.text)[part.mark]}）`
    case 'pinyin':
      return part.text
    case 'listen':
      return `（听音：${part.say}）`
    case 'picture':
      return part.say ? `${part.icon}（${part.say}）` : part.icon
    case 'verse': {
      if (!part.blank) return part.text
      const chars = Array.from(part.text)
      return `${chars.slice(0, part.blank[0]).join('')}（　）${chars.slice(part.blank[0] + part.blank[1]).join('')}`
    }
    // 英语（§11）：单词 / 句子照写，挖掉的词写「____」
    case 'english': {
      if (!part.blank) return part.text
      const chars = Array.from(part.text)
      return `${chars.slice(0, part.blank[0]).join('')}____${chars.slice(part.blank[0] + part.blank[1]).join('')}`
    }
  }
}

export interface SampleText {
  stem: string[]
  choices?: string[]
  answer: string
}

export function questionText(q: Question): SampleText {
  return {
    stem: q.stem.map(stemText).filter((s) => s.length > 0),
    choices: q.input === 'choice' ? q.choices?.map((c) => zh(c.label)) : undefined,
    answer: zh(answerLabel(q)),
  }
}

// ── 页面骨架 ──────────────────────────────────────────────────────────

const STYLE = `
* { box-sizing: border-box; }
body { margin: 0; padding: 0 16px 48px; background: #fffcf5; color: #233750; font: 17px/1.7 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', system-ui, sans-serif; }
header, main, footer { max-width: 860px; margin: 0 auto; }
header { padding: 24px 0 16px; border-bottom: 1px solid #e5e3dc; margin-bottom: 24px; }
h1, h2, .brand { font-family: 'Yuanti SC', 'YouYuan', 'PingFang SC', 'Microsoft YaHei', sans-serif; }
a:focus-visible { outline: 3px solid #1766b7; outline-offset: 3px; }
.brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 800; font-size: clamp(16px, 4.35vw, 20px); color: inherit; text-decoration: none; text-wrap: balance; }
.brand img { width: 36px; height: 36px; border-radius: 9px; }
.crumbs { margin: 14px 0 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 4px 6px; font-size: 14px; color: #59697a; }
.crumbs li + li::before { content: '›'; margin-right: 6px; }
.crumbs a { color: inherit; }
h1 { font-size: clamp(24px, 6vw, 30px); text-wrap: balance; line-height: 1.35; margin: 8px 0 10px; }
h2 { font-size: 22px; margin: 32px 0 12px; }
h3 { font-size: 18px; margin: 20px 0 8px; }
p { margin: 0 0 10px; }
.lead { color: #42566c; }
.cta { display: inline-block; margin: 8px 0 4px; padding: 14px 28px; border-radius: 14px; background: #e65d18; color: #fff; font-weight: 800; font-size: 18px; text-decoration: none; box-shadow: 0 3px 0 #b3460c; }
.cta:active { transform: scale(0.97); }
.cta.secondary { background: #fff; color: #ab430e; box-shadow: inset 0 0 0 2px #f3bc81; margin-left: 10px; }
.note { margin-top: 10px; font-size: 14px; color: #59697a; }
ul.topics { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 8px; }
ul.topics li a, ul.topics li span { display: block; padding: 12px 16px; border-radius: 14px; background: #fff; color: inherit; text-decoration: none; box-shadow: 0 0 0 1px #e5e3dc, 0 3px 0 #e5e3dc; }
ul.topics li span { background: #ffe9c9; font-weight: 700; }
ul.topics li a:hover { background: #ffe9c9; color: #ab430e; }
ul.topics small { display: block; font-size: 14px; line-height: 1.55; color: #59697a; }
ol.samples { margin: 0; padding: 0; list-style: none; counter-reset: q; display: grid; gap: 10px; }
ol.samples > li { counter-increment: q; padding: 14px 16px 12px 52px; border-radius: 16px; background: #fff; position: relative; box-shadow: 0 0 0 1px #e5e3dc, 0 3px 0 #e5e3dc; }
ol.samples > li::before { content: counter(q); position: absolute; left: 14px; top: 12px; width: 28px; height: 28px; border-radius: 50%; background: #ffe3ac; color: #233750; font-weight: 800; text-align: center; line-height: 28px; font-size: 15px; }
.stem { white-space: pre-line; font-weight: 700; font-size: 19px; }
.choices { margin: 6px 0 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 14px; color: #42566c; }
.answer { margin: 6px 0 0; font-size: 15px; color: #59697a; }
.answer b { color: #ab430e; }
.sem { margin-top: 28px; }
.unit { margin: 24px 0; padding: 4px 0 0; }
.unit h3 { margin: 0 0 12px; border-left: 5px solid #f29a24; padding-left: 10px; }
.unit .no { color: #ab430e; margin-right: 6px; }
.links { display: flex; flex-wrap: wrap; gap: 8px 18px; }
ul.topics + .links { margin-top: 16px; }
.links a { color: #ab430e; font-weight: 700; text-decoration: none; }
footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #e5e3dc; font-size: 14px; color: #59697a; }
footer a { color: inherit; }
.contact summary { cursor: pointer; font-weight: 700; }
.contact img { display: block; max-width: 100%; height: auto; margin-top: 8px; border-radius: 12px; background: #fff; }
`.trim()

interface PageMeta {
  /** 相对站点根的路径（course 页以 / 结尾） */
  path: string
  title: string
  description: string
  jsonLd: Record<string, unknown>[]
  /** 这一页的搜索词（知识点页从 KP_SEO 来）；没有就不写 keywords */
  keywords?: string[]
  /** 不进 sitemap、不索引（404 页） */
  noindex?: boolean
  /** 只有这一页用的样式（每页都内联一份 STYLE，别往那里加只有几页用的） */
  style?: string
}

function absoluteTags(siteUrl: string, path: string): string {
  if (!siteUrl) return ''
  const url = `${siteUrl}/${path}`
  return [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/og.png" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${SITE_NAME}：${SITE_PITCH}" />`,
    `<meta name="twitter:image" content="${siteUrl}/og.png" />`,
  ].join('\n    ')
}

/** 微信 / QQ 分享卡片认页面里第一张 ≥ 300×300 的图与 itemprop 三件套：把 512 的图标放在最前面（显示成 36px 的品牌图） */
function shareHints(root: string, title: string, description: string): string {
  return [
    `<meta itemprop="name" content="${esc(title)}" />`,
    `<meta itemprop="description" content="${esc(description)}" />`,
    `<meta itemprop="image" content="${root}icon-512.png" />`,
  ].join('\n    ')
}

/** 页脚 / 入口页的「开源」一句 + GitHub 链接（engine/sites.ts 的 REPO_URL），与首页底部同一句（open.claim 词条） */
function openSourceLine(): string {
  return `${esc(zh({ k: 'open.claim' }))}<a href="${REPO_URL}">${esc(zh({ k: 'open.repo' }))}</a>`
}

/** 页脚 / 入口页的「更多应用」一行：同一作者的另外三个站（engine/sites.ts），中文文案 */
function sisterLinks(): string {
  const links = SISTER_SITES.map(
    (site) => `<a href="${site.url}">${esc(zh({ k: `sites.${site.id}` }))}</a>（${esc(zh({ k: `sites.${site.id}.desc` }))}）`,
  )
  return `${esc(zh({ k: 'sites.more' }))}：${links.join('、')}`
}

/**
 * 页脚 / 入口页的「联系站长」：折叠着的站长微信二维码，下面接着一句「支持赞助站长…」+ 微信支付的赞助码
 * （engine/sites.ts 的 AUTHOR_CONTACT），不跑 JS 也能展开。
 * 尺寸写在属性上（200 宽、按原图比例算高），入口页的静态简介没有这份样式也不会撑满一屏。
 */
function contactBlock(root: string): string {
  const w = 200
  const img = (file: string, alt: string, width: number, height: number) =>
    `<img src="${root}${file}" alt="${esc(alt)}" width="${w}" height="${Math.round((w * height) / width)}" loading="lazy" />`
  const qr = img(AUTHOR_CONTACT.qr, zh({ k: 'contact.alt' }), AUTHOR_CONTACT.qrWidth, AUTHOR_CONTACT.qrHeight)
  const pay = img(AUTHOR_CONTACT.pay, zh({ k: 'contact.payAlt' }), AUTHOR_CONTACT.payWidth, AUTHOR_CONTACT.payHeight)
  return `<details class="contact"><summary>${esc(zh({ k: 'contact.link' }))}</summary><p>${esc(zh({ k: 'contact.hint' }))}</p>${qr}<p>${esc(zh({ k: 'contact.sponsor' }))}</p>${pay}</details>`
}

function page(meta: PageMeta, siteUrl: string, crumbs: { href?: string; text: string }[], body: string, analytics: AnalyticsConfig | null): string {
  const fullTitle = `${meta.title} · ${SITE_NAME}`
  // 回站点根的相对路径按页面深度算：<学科>/<年级>/ 下两层是 ../../，help/ 下一层是 ../；
  // 404 页会在任何地址上被服务器直接吐出来（error_page），只能用根路径
  const root = meta.path === NOT_FOUND_FILE ? '/' : '../'.repeat(meta.path.split('/').length - 1)
  const crumbHtml = crumbs
    .map((c) => `<li>${c.href ? `<a href="${c.href}">${esc(c.text)}</a>` : esc(c.text)}</li>`)
    .join('')
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.text,
      ...(c.href && siteUrl ? { item: new URL(c.href, `${siteUrl}/${meta.path}`).href } : {}),
    })),
  }
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(fullTitle)}</title>
    <meta name="description" content="${esc(meta.description)}" />${meta.keywords?.length ? `\n    <meta name="keywords" content="${esc(meta.keywords.join(','))}" />` : ''}
    <meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />
    <meta name="author" content="${AUTHOR.name}" />
    <meta name="applicable-device" content="pc,mobile" />
    <meta http-equiv="Cache-Control" content="no-transform" />
    <meta name="theme-color" content="#ffffff" />
    <link rel="icon" type="image/svg+xml" href="${root}favicon.svg" />
    <link rel="icon" type="image/png" sizes="192x192" href="${root}icon-192.png" />
    <link rel="apple-touch-icon" href="${root}apple-touch-icon.png" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:title" content="${esc(meta.title)}" />
    <meta property="og:description" content="${esc(meta.description)}" />
    <meta property="og:locale" content="zh_CN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(meta.title)}" />
    <meta name="twitter:description" content="${esc(meta.description)}" />
    ${shareHints(root, fullTitle, meta.description)}
    ${absoluteTags(siteUrl, meta.path)}
    <script type="application/ld+json">${ldJson([breadcrumb, ...meta.jsonLd])}</script>${analytics ? `\n    ${analyticsTag(analytics)}` : ''}
    <style>
${STYLE}${meta.style ? `\n${meta.style}` : ''}
    </style>
  </head>
  <body>
    <header>
      <a class="brand" href="${root}"><img src="${root}icon-512.png" alt="${SITE_NAME}" width="36" height="36" />${SITE_NAME} · ${SITE_TAGLINE}</a>
      <ol class="crumbs">${crumbHtml}</ol>
    </header>
    <main>
${body}
    </main>
    <footer>
      <p>${SITE_NAME}：${SITE_PITCH}——打机器人、两人一台或各用各的设备，也能一个人安静地练；题目按人教版教材单元随机出，题目标拼音、每道题自动朗读；免费、无广告、不用注册，可以添加到主屏幕像 App 一样全屏打开。</p>
      <p><a href="${root}">打开${SITE_NAME}</a> · <a href="${root}${PLAY_DIR}">学习活动</a>（配课本的互动小游戏） · <a href="${root}${HELP_PATH}">帮助与说明</a>（对战玩法、规则、技巧、学习内容、常见问题）</p>
      <p>${openSourceLine()}</p>
      <p>${sisterLinks()}</p>
      ${contactBlock(root)}
    </footer>
  </body>
</html>
`
}

const webApp = (siteUrl: string): Record<string, unknown> => ({
  '@type': 'WebApplication',
  name: SITE_NAME,
  alternateName: SITE_ALT_NAMES,
  applicationCategory: 'EducationalApplication',
  author: AUTHOR,
  ...(siteUrl ? { url: `${siteUrl}/` } : {}),
})

// ── 课程页：<学科>/<年级>/ ──────────────────────────────────────────────

function coursePage(lc: LiveCourse, siteUrl: string, analytics: AnalyticsConfig | null): string {
  const { course, name } = lc
  const kps = liveKps(course)
  const units = course.units.filter((u) => kpsOfUnit(course, u.id).some((kp) => getGenerator(kp.id)))
  const title = `${name}练习题与对战游戏｜人教版${volsName(course)} ${kps.length} 个知识点`
  const description = `人教版${name}${volsName(course)} ${kps.length} 个知识点的在线练习题：${copyOf(course).course}；每个知识点也能打一局对战游戏。免费、无广告。`
  const sems = ([1, 2] as const).map((s) => ({ s, units: units.filter((u) => u.semester === s) })).filter((x) => x.units.length)
  const body = `
    <h1>${esc(name)} · 人教版知识点对战与练习</h1>
    <p class="lead">${esc(description)}</p>
    <a class="cta" href="${appMap(course)}">打开${esc(name)}地图</a>
    <p class="note">在地图上点一个知识点，选「打机器人」「两人一台」或「各用各的」就能打一局，选「自己练」就是安静地练。下面每个知识点的链接里有几道示例题。</p>
${sems
  .map(
    ({ s, units: us }) => `
    <section class="sem">
      <h2>${esc(name)}${semName(s)}</h2>
${us
  .map(
    (u) => `
      <div class="unit" id="u-${u.id}">
        <h3><span class="no">${esc(unitNo(u))}</span>${esc(u.title)}</h3>
        <ul class="topics">
${kpsOfUnit(course, u.id)
  .filter((kp) => getGenerator(kp.id))
  .map((kp) => `          <li><a href="${kp.id}.html">${kp.icon} ${esc(kp.title)}</a></li>`)
  .join('\n')}
        </ul>
      </div>`,
  )
  .join('')}
    </section>`,
  )
  .join('')}${wholeActivities(course)}
    <h2>其它年级</h2>
    <p class="links">${liveCourses()
      .filter((o) => o.course.id !== course.id)
      .map((o) => `<a href="${ROOT}${coursePath(o.course)}">${esc(o.name)}</a>`)
      .join('')}<a href="${ROOT}">${SITE_NAME}首页</a></p>`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${name} · 人教版知识点对战与练习`,
    description,
    inLanguage: 'zh-CN',
    author: AUTHOR,
    isPartOf: webApp(siteUrl),
    hasPart: sems.map(({ s, units: us }) => ({
      '@type': 'ItemList',
      name: `${name}${semName(s)}`,
      itemListElement: us.flatMap((u) =>
        kpsOfUnit(course, u.id)
          .filter((kp) => getGenerator(kp.id))
          .map((kp) => ({
            '@type': 'ListItem',
            name: `${unitLabel(u)} ${kp.title}`,
            ...(siteUrl ? { url: `${siteUrl}/${kpPath(course, kp)}` } : {}),
          })),
      ).map((item, i) => ({ ...item, position: i + 1 })),
    })),
  }
  return page(
    { path: coursePath(course), title, description, jsonLd: [jsonLd] },
    siteUrl,
    [{ href: ROOT, text: SITE_NAME }, { text: name }],
    body,
    analytics,
  )
}

// ── 知识点页：<学科>/<年级>/<知识点 id>.html ─────────────────────────────

function kpPage(lc: LiveCourse, kp: KnowledgePoint, siteUrl: string, analytics: AnalyticsConfig | null): string {
  const { course, name } = lc
  const unit = course.units.find((u) => u.id === kp.unitId)!
  const sem = semName(unit.semester)
  // 英语的知识点标题里已经有「Unit 3」，这里只写单元名（不然描述超过 150 字）
  const where = `人教版${name}${sem}${course.subjectId === 'english' ? `《${unit.title}》` : unitLabel(unit)}`
  const extra = KP_SEO[kp.id]
  // 标题连站名不超过 42 个字：太长的课题（「夺取抗日战争和人民解放战争的胜利」）省掉「练习题」
  const title = [`${kp.title}练习题｜人教版${name}${sem}`, `${kp.title}｜人教版${name}${sem}`].find((t) => [...`${t} · ${SITE_NAME}`].length <= 42) ?? `${kp.title}｜${name}${sem}`
  const description = `${where}「${kp.title}」的在线练习题：${copyOf(course).kp}；也能打一局对战游戏（打机器人、两人一台或多设备组队，谁先答对 8 题谁赢）。免费、无广告。${extra ? `附示例题与答案、怎么学、常见错误与家长陪练建议。` : '附示例题与答案。'}`
  const samples = sampleQuestions(kp.id).map(questionText)
  const siblings = kpsOfUnit(course, unit.id).filter((k) => getGenerator(k.id))
  // 本册按目录顺序的上一个 / 下一个（跨单元也算），每页都有出入链
  const all = liveKps(course)
  const at = all.findIndex((k) => k.id === kp.id)
  const prev = at > 0 ? all[at - 1] : undefined
  const next = at >= 0 && at < all.length - 1 ? all[at + 1] : undefined
  const body = `
    <h1>${esc(kp.title)}：${esc(name)}${esc(sem)}练习题与对战游戏</h1>
    <p class="lead">${esc(where)}的知识点「${esc(kp.title)}」。可以打一局：答对一题得 1 分，谁先答对 8 题谁赢，打机器人、两人一台平板，或者每人一台设备扫码组队，${SKINS.length} 种游戏画面跟着比分走；也可以安静地练：每轮 8 题，做完打勾。${esc(copyOf(course).lead(kp))}</p>
    <p><a class="cta" href="${appBattle(kp)}">⚔️ 打一局：${esc(kp.title)}</a><a class="cta secondary" href="${appPractice(course, kp)}">安静地练</a></p>
    <p class="note">用数字键盘或四选一卡片作答，在手机、平板、电脑的浏览器里直接用；也可以添加到主屏幕像 App 一样全屏打开。</p>
    <h2>示例题目（每次练习都是随机生成的新题）</h2>
    <ol class="samples">
${samples
  .map(
    (s) => `      <li>
        <p class="stem">${esc(s.stem.join('\n'))}</p>${
          s.choices
            ? `\n        <ul class="choices">${s.choices.map((c, i) => `<li>${String.fromCharCode(65 + i)}. ${esc(c)}</li>`).join('')}</ul>`
            : ''
        }
        <p class="answer">答案：<b>${esc(s.answer)}</b></p>
      </li>`,
  )
  .join('\n')}
    </ol>${
      extra
        ? `
    <h2>${esc(kp.title)}怎么学</h2>
    <p>${esc(extra.learn)}</p>
    <h3>常见错误</h3>
    <p>${esc(extra.mistakes)}</p>
    <h3>家长怎么陪</h3>
    <p>${esc(extra.parent)}</p>`
        : ''
    }${
      prev || next
        ? `
    <p class="links">${prev ? `<a href="${prev.id}.html" rel="prev">← 上一个：${esc(prev.title)}</a>` : ''}${next ? `<a href="${next.id}.html" rel="next">下一个：${esc(next.title)} →</a>` : ''}</p>`
        : ''
    }${kpActivityList(kp)}${
      siblings.length > 1
        ? `
    <h2>${esc(unitLabel(unit))}的其它知识点</h2>
    <ul class="topics">
${siblings
  .map((k) =>
    k.id === kp.id
      ? `      <li><span>${k.icon} ${esc(k.title)}</span></li>`
      : `      <li><a href="${k.id}.html">${k.icon} ${esc(k.title)}</a></li>`,
  )
  .join('\n')}
    </ul>`
        : ''
    }
    <h2>更多</h2>
    <p class="links"><a href="./">${esc(name)}全部知识点</a>${liveCourses()
      .filter((o) => o.course.id !== course.id)
      .map((o) => `<a href="${ROOT}${coursePath(o.course)}">${esc(o.name)}</a>`)
      .join('')}<a href="${ROOT}">${SITE_NAME}首页</a></p>`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${kp.title}练习题与对战游戏`,
    description,
    inLanguage: 'zh-CN',
    learningResourceType: '对战游戏与同步练习',
    educationalLevel: `小学${zh(lc.grade.title)}`,
    educationalUse: 'practice',
    teaches: `${where} ${kp.title}`,
    audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
    isAccessibleForFree: true,
    about: `${where} ${kp.title}`,
    author: AUTHOR,
    ...(extra ? { keywords: extra.keywords.join(',') } : {}),
    isPartOf: webApp(siteUrl),
  }
  return page(
    { path: kpPath(course, kp), title, description, jsonLd: [jsonLd], keywords: extra?.keywords },
    siteUrl,
    [
      { href: ROOT, text: SITE_NAME },
      { href: './', text: name },
      { href: `./#u-${unit.id}`, text: `${sem} ${unitLabel(unit)}` },
      { text: kp.title },
    ],
    body,
    analytics,
  )
}

// ── 帮助页：help/ ────────────────────────────────────────────────────────

/** 帮助页（需求 F17）：和应用里的帮助页同一份内容，只有中文；常见问题以 FAQPage 结构化数据给搜索引擎 */
function helpPage(siteUrl: string, analytics: AnalyticsConfig | null): string {
  const sections = helpSections('zh')
  const games = helpGames('zh')
  const title = `${SITE_NAME}怎么玩：对战规则、技巧、学习内容与常见问题`
  const description = `${HELP_LEAD.zh}同一个知识点的课本题，红队和蓝队各答各的；打机器人、两人一台，或者各用各的设备扫码进同一个房间，${games.length} 种游戏画面跟着比分走。`
  const render = (b: ReturnType<typeof helpSections>[number]['blocks'][number]): string => {
    switch (b.kind) {
      case 'p':
        return `    <p>${esc(b.text)}</p>`
      case 'list':
        return `    <ul>\n${b.items.map((i) => `      <li>${esc(i)}</li>`).join('\n')}\n    </ul>`
      case 'steps':
        return `    <ol>\n${b.items.map((i) => `      <li>${esc(i)}</li>`).join('\n')}\n    </ol>`
      case 'games':
        return `    <ul class="topics">\n${games.map((g) => `      <li><span>${g.icon} ${esc(g.name)}</span><br />${esc(g.rule)}</li>`).join('\n')}\n    </ul>`
      case 'faq':
        return b.items.map((i) => `    <h3>${esc(i.q)}</h3>\n    <p>${esc(i.a)}${i.link ? ` <a href="${i.link.url}">${esc(i.link.text)}</a>` : ''}</p>`).join('\n')
    }
  }
  const body = `
    <h1>${esc(HELP_TITLE.zh)}</h1>
    <p class="lead">${esc(HELP_LEAD.zh)}</p>
    <a class="cta" href="${HELP_ROOT}">打开${SITE_NAME}</a>
    <p class="links">${sections.map((s) => `<a href="#${s.id}">${s.icon} ${esc(s.title)}</a>`).join('')}</p>
${sections
  .map(
    (s) => `
    <section id="${s.id}" class="sem">
      <h2>${s.icon} ${esc(s.title)}</h2>
${s.blocks.map(render).join('\n')}
    </section>`,
  )
  .join('')}
    <h2>去对战、去练习</h2>
    <p class="links">${liveCourses()
      .map((o) => `<a href="${HELP_ROOT}${coursePath(o.course)}">${esc(o.name)}</a>`)
      .join('')}<a href="${HELP_ROOT}">${SITE_NAME}首页</a></p>`
  const faq = sections.find((s) => s.id === 'faq')?.blocks.find((b) => b.kind === 'faq')
  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      inLanguage: 'zh-CN',
      author: AUTHOR,
      isPartOf: webApp(siteUrl),
    },
  ]
  if (faq && faq.kind === 'faq') {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.items.map((i) => ({
        '@type': 'Question',
        name: i.q,
        acceptedAnswer: { '@type': 'Answer', text: i.link ? `${i.a}${i.link.text} ${i.link.url}` : i.a },
      })),
    })
  }
  return page({ path: HELP_PATH, title, description, jsonLd }, siteUrl, [{ href: HELP_ROOT, text: SITE_NAME }, { text: HELP_TITLE.zh }], body, analytics)
}

// ── 学习活动：activities/ 总页与 activities/<id>.html（需求 P11）─────────────

/** 单独成页的活动：play.ts 里写了正文的 */
export const hasPlayPage = (x: Activity): boolean => PLAY_SEO[x.id]?.what !== undefined
export const playPagePath = (x: Activity): string => `${PLAY_DIR}${x.id}.html`
/** 静态页里一个活动链到哪：有单页的去单页，没有的直接在应用里打开（带上从哪来，打开就在那个年级） */
const playHref = (x: Activity, root: string, from: PlayFrom): string => (hasPlayPage(x) ? `${root}${playPagePath(x)}` : appPlay(x, root, from))
const appPlay = (x: Activity, root: string, from: PlayFrom): string => esc(`${root}#${playPath(x.id, from)}`)
/** 标题里的断行点（零宽空格）只给应用排版用 */
const plain = (s: string): string => s.replace(/\u200b/g, '')

/** 一个活动挂到的一个单元：whole = 挂的是整个单元；kps 是其中的哪些知识点 */
interface PlayUnit {
  lc: LiveCourse
  unit: Unit
  whole: boolean
  kps: KnowledgePoint[]
}
interface PlayPlaces {
  units: PlayUnit[]
  /** 挂在整册上的 */
  vols: { lc: LiveCourse; sem: 1 | 2 }[]
}
type PlaceIndex = Map<string, { for: PlayPlaces; see: PlayPlaces }>

/** 活动 → 配套、推荐给哪些单元 / 知识点 / 册。从应用用的那几个查询反过来建，静态页写的和应用里列的不会不一样 */
let placeIndex: PlaceIndex | undefined
function placesOf(x: Activity): { for: PlayPlaces; see: PlayPlaces } {
  if (!placeIndex) {
    const index: PlaceIndex = new Map(ACTIVITIES.map((a) => [a.id, { for: { units: [], vols: [] }, see: { units: [], vols: [] } }]))
    for (const lc of liveCourses()) {
      for (const unit of lc.course.units) {
        for (const kp of kpsOfUnit(lc.course, unit.id).filter((k) => getGenerator(k.id))) {
          const { match, see } = kpActivities(kp.id)
          for (const [tier, items] of [['for', match], ['see', see]] as const)
            for (const a of items) {
              const units = index.get(a.id)![tier].units
              const last = units.at(-1)
              if (last?.unit === unit) last.kps.push(kp)
              else units.push({ lc, unit, whole: a[tier].includes(unit.id), kps: [kp] })
            }
        }
      }
      for (const sem of semestersOf(lc.course)) {
        const { whole, see } = volumeActivities(lc.course.id, sem)
        for (const a of whole) index.get(a.id)!.for.vols.push({ lc, sem })
        for (const a of see) index.get(a.id)!.see.vols.push({ lc, sem })
      }
    }
    placeIndex = index
  }
  return placeIndex.get(x.id)!
}

/** 这个活动主要跟着哪一层看：配套的看配套，只有推荐的看推荐 */
const mainPlaces = (x: Activity): PlayPlaces => placesOf(x)[tierOf(x) === 'see' ? 'see' : 'for']

/** 活动表里写在最前面的那个地方：算哪个学科、哪个年级的，从哪里打开；乐园里的没有 */
function firstPlace(x: Activity): { lc: LiveCourse; from: PlayFrom } | null {
  const at = x.for[0] ?? x.see[0]
  if (!at) return null
  const { units, vols } = mainPlaces(x)
  const courseId = at.split(/[#/]/)[0]!
  const vol = vols.find((v) => v.lc.course.id === courseId)
  const place = units.find((u) => u.unit.id === at || u.kps.some((k) => k.id === at)) ?? (vol ? undefined : units.find((u) => u.lc.course.id === courseId))
  if (place) {
    const kp = place.kps.find((k) => k.id === at) ?? place.kps[0]!
    return { lc: place.lc, from: place.whole ? { course: place.lc.course.id, sem: place.unit.semester } : { kp: kp.id } }
  }
  return vol ? { lc: vol.lc, from: { course: vol.lc.course.id, sem: vol.sem } } : null
}

/** 涉及的课程（按目录顺序、不重复） */
function placeCourses(p: PlayPlaces): LiveCourse[] {
  const ids = new Set([...p.units, ...p.vols].map((x) => x.lc.course.id))
  return liveCourses().filter((lc) => ids.has(lc.course.id))
}
/** 「四年级数学下册」；一门课两册都有写「一年级数学」；好几门写「一至三年级数学」 */
function placeSpan(p: PlayPlaces): string {
  const lcs = placeCourses(p)
  if (lcs.length !== 1) return coursesSummary(lcs)
  const sems = new Set([...p.units.map((u) => u.unit.semester), ...p.vols.map((v) => v.sem)])
  return `${lcs[0]!.name}${sems.size === 1 ? semName([...sems][0]!) : ''}`
}
/** 挂到的单元 / 知识点的名字：整个单元挂的写单元名（语文的单元名是「阅读」「识字」，看不出是哪个，写第几单元） */
const placeNames = (p: PlayPlaces): string[] =>
  p.units.flatMap((u) =>
    u.whole ? [u.lc.course.subjectId === 'chinese' && u.unit.numbered !== false ? unitNo(u.unit) : `「${plain(u.unit.title)}」`] : u.kps.map((k) => `「${plain(k.title)}」`),
  )
/** 简短的一句：「四年级数学下册「鸡兔同笼」」；多了只写前两个 +「等 24 处」；跟着整册走的只写年级 */
function placeText(p: PlayPlaces): string {
  const names = p.vols.length ? [] : placeNames(p)
  return `${placeSpan(p)}${names.slice(0, 2).join('、').replace('」、「', '」「')}${names.length > 2 ? `等 ${names.length} 处` : ''}`
}

const introOf = (x: Activity): string => PLAY_SEO[x.id]?.intro ?? ''
/** 一格：名字，下面一句介绍（还没写的只有名字） */
const playItem = (x: Activity, root: string, from: PlayFrom): string =>
  `      <li><a href="${playHref(x, root, from)}">${esc(x.title)}${introOf(x) ? `<small>${esc(introOf(x))}</small>` : ''}</a></li>`

/** 知识点页的「配套活动」「推荐活动」：和应用里这个知识点的设置页列的一样；没有就什么都不写。推荐的只写名字，页面别太长 */
function kpActivityList(kp: KnowledgePoint): string {
  const { match, see } = kpActivities(kp.id)
  const from = { kp: kp.id }
  return `${
    match.length
      ? `
    <h2>${zh({ k: 'play.for' })}</h2>
    <ul class="topics play-for">
${match.map((x) => playItem(x, ROOT, from)).join('\n')}
    </ul>`
      : ''
  }${
    see.length
      ? `
    <h2>${zh({ k: 'play.see' })}</h2>
    <p class="links play-see">${see.map((x) => `<a href="${playHref(x, ROOT, from)}">${esc(x.title)}</a>`).join('')}</p>`
      : ''
  }`
}

/** 课程页的「整册活动」：上下册合在一起列一次（按年级出题的两册都有） */
function wholeActivities(course: Course): string {
  const items = new Map<Activity, 1 | 2>()
  for (const sem of semestersOf(course)) for (const x of volumeActivities(course.id, sem).whole) if (!items.has(x)) items.set(x, sem)
  if (!items.size) return ''
  return `
    <h2>${zh({ k: 'play.whole' })}</h2>
    <ul class="topics play-for">
${[...items].map(([x, sem]) => playItem(x, ROOT, { course: course.id, sem })).join('\n')}
    </ul>
    <p class="links"><a href="${ROOT}${PLAY_DIR}">全部学习活动 →</a></p>`
}

const PLAY_STYLE = `
.toc { margin: 18px 0; padding: 12px 18px; border-radius: 16px; background: #fff; box-shadow: 0 0 0 1px #e5e3dc; }
.toc p { display: flex; flex-wrap: wrap; gap: 0 16px; margin: 4px 0; }
.toc a { padding: 4px 0; color: #ab430e; text-decoration: none; }
.toc b { flex: 0 0 11em; padding: 4px 0; }
@media (max-width: 560px) { .toc b { flex-basis: 100%; padding-bottom: 0; } }
h2, h3 { scroll-margin-top: 12px; }
.acts { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); gap: 4px 28px; }
.acts li { padding: 10px 0; border-bottom: 1px solid #e5e3dc; font-size: 15px; line-height: 1.6; }
.acts a { font-size: 17px; font-weight: 700; color: #ab430e; text-decoration: none; }
.acts small { display: block; font-size: 13px; color: #59697a; }
.play-top { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 16px; }
.play-top > div { flex: 1 1 300px; }
.art { position: relative; flex: none; width: 228px; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 16px; box-shadow: 0 0 0 1px #e5e3dc, 0 3px 0 #e5e3dc; }
.art img { position: absolute; top: -41%; left: -6%; width: 112%; height: auto; }
.books { margin: 0; padding-left: 1.2em; }
.books a { color: #ab430e; }
`.trim()

interface PlayGroup {
  id: string
  title: string
  items: Activity[]
}
interface PlaySection {
  title: string
  note: string
  groups: PlayGroup[]
}

/** 总页的分节：学科 × 配套 / 推荐，里面按年级；最后是活动乐园各组。每个活动只出现一次 */
function playSections(): PlaySection[] {
  const sections: PlaySection[] = []
  const firsts = new Map(ACTIVITIES.map((x) => [x, firstPlace(x)]))
  for (const subject of SUBJECTS) {
    for (const tier of ['for', 'see'] as const) {
      const items = ACTIVITIES.filter((x) => tierOf(x) === tier && firsts.get(x)?.lc.subject.id === subject.id)
      if (!items.length) continue
      // 跟着整册走的配套（按年级出题）、推荐给四个以上年级的，单独一组；其余归到最先挂的那个年级
      const wide = (x: Activity): boolean => (tier === 'for' ? !placesOf(x).for.units.length : placeCourses(placesOf(x).see).length > 3)
      const grades = subject.grades.map((g) => ({
        id: `${subject.id}-${tier}-${g.id}`,
        title: zh(g.title),
        items: items.filter((x) => !wide(x) && firsts.get(x)!.lc.grade.id === g.id),
      }))
      sections.push({
        title: `${zh(subject.title)} · ${zh({ k: `play.${tier}` })}`,
        note: tier === 'for' ? '玩的内容就是课本里在学的，后面写着配哪一课。' : '不是课本里的这一课，学到这部分时玩一玩有帮助。',
        groups: [...grades, { id: `${subject.id}-${tier}-all`, title: tier === 'for' ? zh({ k: 'play.whole' }) : '好几个年级都能玩', items: items.filter(wide) }].filter((g) => g.items.length),
      })
    }
  }
  sections.push({
    title: zh({ k: 'play.park' }),
    note: '不跟着哪一册课本走，想玩哪个点哪个。',
    groups: PARK_GROUPS.map((g) => ({ id: `park-${g}`, title: zh({ k: `play.group.${g}` }), items: parkActivities(g) })),
  })
  return sections
}

/** 总页里没有单页的活动从哪打开：只跟一个年级的带上那个年级，跨年级的不带（打开后自己选） */
const listFrom = (x: Activity): PlayFrom => (placeCourses(mainPlaces(x)).length === 1 ? firstPlace(x)!.from : null)

function activitiesPage(siteUrl: string, analytics: AnalyticsConfig | null): string {
  const n = ACTIVITIES.length
  const sections = playSections()
  const title = `小学数学、语文互动小游戏：${n} 个学习活动，配人教版课本`
  const description = `${n} 个小学生学习活动，按人教版课本归好类：数学、语文每个年级的配套小游戏和推荐活动，还有数独、推理、猜谜语。每个一句话说清玩什么，配套的写着配课本哪一课；在浏览器里点开就玩，免费、无广告。`
  const item = (x: Activity): string => {
    const tier = tierOf(x)
    return `        <li><a href="${playHref(x, PLAY_ROOT, listFrom(x))}">${esc(x.title)}</a>${introOf(x) ? `<br />${esc(introOf(x))}` : ''}${
      tier === 'park' ? '' : `<small>${tier === 'for' ? '配套' : '推荐'}：${esc(placeText(mainPlaces(x)))}</small>`
    }</li>`
  }
  const body = `
    <h1>学习活动：配着课本玩的互动小游戏</h1>
    <p class="lead">${esc(description)}</p>
    <nav class="toc" aria-label="目录">
${sections.map((s) => `      <p><b>${esc(s.title)}</b>${s.groups.map((g) => `<a href="#${g.id}">${esc(g.title)}</a>`).join('')}</p>`).join('\n')}
    </nav>
${sections
  .map(
    (s) => `
    <section class="sem">
      <h2>${esc(s.title)}（${s.groups.reduce((sum, g) => sum + g.items.length, 0)} 个）</h2>
      <p class="note">${esc(s.note)}</p>
${s.groups
  .map(
    (g) => `      <h3 id="${g.id}">${esc(g.title)}</h3>
      <ul class="acts">
${g.items.map(item).join('\n')}
      </ul>`,
  )
  .join('\n')}
    </section>`,
  )
  .join('')}
    <h2>按课本练习、对战</h2>
    <p class="links">${liveCourses()
      .map((o) => `<a href="${PLAY_ROOT}${coursePath(o.course)}">${esc(o.name)}</a>`)
      .join('')}<a href="${PLAY_ROOT}">${SITE_NAME}首页</a></p>`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    inLanguage: 'zh-CN',
    author: AUTHOR,
    isPartOf: webApp(siteUrl),
    hasPart: {
      '@type': 'ItemList',
      name: '学习活动',
      itemListElement: ACTIVITIES.filter(hasPlayPage).map((x, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: x.title,
        ...(siteUrl ? { url: `${siteUrl}/${playPagePath(x)}` } : {}),
      })),
    },
  }
  return page({ path: PLAY_DIR, title, description, jsonLd: [jsonLd], style: PLAY_STYLE }, siteUrl, [{ href: PLAY_ROOT, text: SITE_NAME }, { text: '学习活动' }], body, analytics)
}

/** 推荐给的地方超过这么多个就只写年级 */
const SEE_MAX = 6
const RELATED_MAX = 8

/** 「配套课本」一节：每个单元一行，链到知识点页（整个单元都配套的链到课程页的那个单元，后面照样列知识点） */
function playBooks(x: Activity): string {
  const { for: match, see } = placesOf(x)
  const kpLink = (u: PlayUnit, k: KnowledgePoint): string => `<a href="${PLAY_ROOT}${kpPath(u.lc.course, k)}">${esc(plain(k.title))}</a>`
  const row = (u: PlayUnit): string =>
    `      <li>人教版${esc(u.lc.name)}${semName(u.unit.semester)} <a href="${PLAY_ROOT}${coursePath(u.lc.course)}#u-${u.unit.id}">${esc(plain(unitLabel(u.unit)))}</a>：${u.kps.map((k) => kpLink(u, k)).join('、')}</li>`
  const seeKps = see.units.reduce((n, u) => n + u.kps.length, 0)
  const seeLine =
    see.vols.length || seeKps > SEE_MAX
      ? placeCourses(see)
          .map((lc) => `<a href="${PLAY_ROOT}${coursePath(lc.course)}">${esc(lc.name)}</a>`)
          .join('、')
      : see.units.flatMap((u) => u.kps.map((k) => `${esc(u.lc.name)}${semName(u.unit.semester)}「${kpLink(u, k)}」`)).join('、')
  return `
    <h2>配套课本</h2>
${
  match.units.length
    ? `    <ul class="books">
${match.units.map(row).join('\n')}
    </ul>`
    : `    <p>这个活动不跟着哪一册课本走，什么时候想换换脑筋都可以玩。</p>`
}${seeLine ? `\n    <p class="note">学到这些内容时也推荐玩：${seeLine}</p>` : ''}`
}

/** 单页底部的其它活动：先列同单元的，不够再补同一门课里别的配套活动（活动表里挨得近的先列，内容最像，也不会每页都是同样几个）；乐园的列同一组 */
function relatedActivities(x: Activity): { title: string; items: Activity[] }[] {
  if (x.park) return [{ title: `其它${zh({ k: `play.group.${x.park}` })}活动`, items: parkActivities(x.park).filter((o) => o !== x) }]
  const units = placesOf(x).for.units
  const near = [...new Set(units.flatMap((u) => unitActivities(u.lc.course, u.unit)))].filter((o) => o !== x).slice(0, RELATED_MAX)
  const lc = firstPlace(x)!.lc
  const away = (o: Activity): number => Math.abs(ACTIVITIES.indexOf(o) - ACTIVITIES.indexOf(x))
  const more = ACTIVITIES.filter((o) => o !== x && !near.includes(o) && placesOf(o).for.units.some((u) => u.lc.course.id === lc.course.id))
    .sort((p, q) => away(p) - away(q))
    .slice(0, RELATED_MAX - near.length)
  return [
    { title: '同单元的其它活动', items: near },
    { title: `${lc.name}的其它活动`, items: more },
  ].filter((g) => g.items.length)
}

/** 单页的标题：连站名不超过 42 个字，写得下就带上课本那一课的名字（活动名里已经有的不重复） */
function playTitle(x: Activity): string {
  const name = x.title.includes('游戏') ? x.title : `${x.title}互动小游戏`
  if (!placesOf(x).for.units.length) return `${name}｜小学生逻辑推理在线玩`
  const span = placeSpan(placesOf(x).for)
  const lesson = placeNames(placesOf(x).for)
  const options = [...(lesson.length === 1 && lesson[0] !== `「${x.title}」` ? [`${name}｜人教版${span}${lesson[0]}`] : []), `${name}｜人教版${span}`, `${name}｜${span}`]
  return options.find((t) => [...`${t} · ${SITE_NAME}`].length <= 42) ?? `${name}｜人教版小学${zh(firstPlace(x)!.lc.subject.title)}`
}

function activityPage(x: Activity, siteUrl: string, analytics: AnalyticsConfig | null): string {
  const copy = PLAY_SEO[x.id]!
  const places = placesOf(x).for
  const inBook = places.units.length > 0
  const title = playTitle(x)
  const description = `${copy.intro}${inBook ? `配套人教版${placeText(places)}。` : ''}在手机、平板、电脑的浏览器里打开就能玩，免费、无广告。`
  const body = `
    <h1>${esc(x.title)}</h1>
    <div class="play-top">
      <span class="art"><img src="${PLAY_ROOT}play/covers/${x.id}.webp" alt="${esc(x.title)}的插画" width="256" height="256" loading="lazy" /></span>
      <div>
        <p class="lead">${esc(copy.intro)}</p>
        <a class="cta" href="${appPlay(x, PLAY_ROOT, firstPlace(x)?.from ?? null)}">打开这个活动</a>
        <p class="note">在手机、平板、电脑的浏览器里直接玩，免费、无广告、不用注册。</p>
      </div>
    </div>
    <h2>玩什么</h2>
    <p>${esc(copy.what ?? '')}</p>
    <h2>怎么玩</h2>
    <p>${esc(copy.how ?? '')}</p>
    <h2>练什么</h2>
    <p>${esc(copy.learn ?? '')}</p>${playBooks(x)}${relatedActivities(x)
      .map(
        (g) => `
    <h2>${esc(g.title)}</h2>
    <p class="links">${g.items.map((o) => `<a href="${playHref(o, PLAY_ROOT, firstPlace(o)?.from ?? null)}">${esc(o.title)}</a>`).join('')}</p>`,
      )
      .join('')}
    <h2>更多</h2>
    <p class="links"><a href="./">全部学习活动</a>${placeCourses(places)
      .map((o) => `<a href="${PLAY_ROOT}${coursePath(o.course)}">${esc(o.name)}全部知识点</a>`)
      .join('')}<a href="${PLAY_ROOT}">${SITE_NAME}首页</a></p>`
  const grades = [...new Set(placeCourses(places).map((lc) => `小学${zh(lc.grade.title)}`))]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: x.title,
    description,
    inLanguage: 'zh-CN',
    learningResourceType: '互动小游戏',
    ...(grades.length ? { educationalLevel: grades } : {}),
    educationalUse: 'practice',
    teaches: copy.learn,
    ...(inBook ? { about: `人教版${placeText(places)}` } : {}),
    audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
    isAccessibleForFree: true,
    author: AUTHOR,
    isPartOf: webApp(siteUrl),
  }
  return page(
    { path: playPagePath(x), title, description, jsonLd: [jsonLd], style: PLAY_STYLE },
    siteUrl,
    [{ href: PLAY_ROOT, text: SITE_NAME }, { href: './', text: '学习活动' }, { text: x.title }],
    body,
    analytics,
  )
}

// ── 全部静态页 + robots / sitemap ──────────────────────────────────────

export interface StaticPage {
  /** 相对 public/ 的文件路径 */
  file: string
  /** 相对站点根的地址（sitemap 用） */
  path: string
  html: string
  /** 不进 sitemap（404 页） */
  noindex?: boolean
}

/** 404 页（`404.html`，服务器 error_page 指过来，仍回 404 状态）：品牌 + 回首页 / 各年级 / 帮助的链接，不索引 */
export const NOT_FOUND_FILE = '404.html'
function notFoundPage(siteUrl: string, analytics: AnalyticsConfig | null): string {
  const body = `
    <h1>这个地址没有内容</h1>
    <p class="lead">可能是链接打错了，或者这一页已经搬走。下面这些都在：</p>
    <p class="links"><a href="/">${SITE_NAME}首页</a>${liveCourses()
      .map((o) => `<a href="/${coursePath(o.course)}">${esc(o.name)}练习题</a>`)
      .join('')}<a href="/${HELP_PATH}">帮助与说明</a></p>`
  return page(
    { path: NOT_FOUND_FILE, title: '找不到这一页', description: `${SITE_NAME}：这个地址没有内容，回首页看看。`, jsonLd: [], noindex: true },
    siteUrl,
    [{ href: '/', text: SITE_NAME }, { text: '找不到这一页' }],
    body,
    analytics,
  )
}

/** analytics：访问统计标签（需求 N7），构建脚本按 .env 算出来传进来；null = 不加 */
export function staticPages(siteUrl: string, analytics: AnalyticsConfig | null = null): StaticPage[] {
  const out: StaticPage[] = []
  for (const lc of liveCourses()) {
    out.push({ file: `${coursePath(lc.course)}index.html`, path: coursePath(lc.course), html: coursePage(lc, siteUrl, analytics) })
    for (const kp of liveKps(lc.course)) {
      out.push({ file: kpPath(lc.course, kp), path: kpPath(lc.course, kp), html: kpPage(lc, kp, siteUrl, analytics) })
    }
  }
  out.push({ file: `${PLAY_DIR}index.html`, path: PLAY_DIR, html: activitiesPage(siteUrl, analytics) })
  for (const x of ACTIVITIES.filter(hasPlayPage)) out.push({ file: playPagePath(x), path: playPagePath(x), html: activityPage(x, siteUrl, analytics) })
  out.push({ file: `${HELP_PATH}index.html`, path: HELP_PATH, html: helpPage(siteUrl, analytics) })
  out.push({ file: NOT_FOUND_FILE, path: NOT_FOUND_FILE, html: notFoundPage(siteUrl, analytics), noindex: true })
  return out
}

/** 静态页所在的顶层目录（= 学科 id + 学习活动 + help），脚本重新生成前先清掉，改了知识点 id 不会留下旧页 */
export const STATIC_DIRS: string[] = [...SUBJECTS.map((s) => s.id), 'activities', 'help']

/** SEO 工具的外链爬虫（Semrush、Ahrefs、Moz）整站拒掉：抓来的数据卖给它们自己的付费用户，不带来访客 */
const BLOCKED_CRAWLERS = ['SemrushBot', 'AhrefsBot', 'DotBot']

export function robotsTxt(siteUrl: string): string {
  const blocked = BLOCKED_CRAWLERS.map((ua) => `User-agent: ${ua}\n`).join('') + 'Disallow: /\n\n'
  return `${blocked}User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ''}`
}

/**
 * sitemap：首页 + 全部可索引的静态页。lastmod 是构建这一天（Bing / 百度按它安排重抓；页面每次发布都可能变——
 * 统计标签、目录、文案），传进来是为了测试可复现；changefreq / priority 给百度看（Google 忽略）
 */
export function sitemapXml(siteUrl: string, lastmod: string = new Date().toISOString().slice(0, 10)): string {
  const pages = staticPages(siteUrl).filter((p) => !p.noindex)
  const entries = [
    { loc: `${siteUrl}/`, priority: '1.0', changefreq: 'weekly' },
    ...pages.map((p) => ({ loc: `${siteUrl}/${p.path}`, priority: p.path.endsWith('/') ? '0.8' : '0.6', changefreq: p.path.endsWith('/') ? 'weekly' : 'monthly' })),
  ]
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.map((e) => `  <url><loc>${e.loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`).join('\n') +
    '\n</urlset>\n'
  )
}

// ── 入口页 index.html 的两段 ─────────────────────────────────────────────

/** 入口页的标题 / 描述 / 关键词等（首页与 JSON-LD 共用的一组文案） */
export function homeMeta(): {
  title: string
  description: string
  ogDescription: string
  keywords: string
  grades: string
  subjects: string
  summary: string
  kpCount: number
} {
  const lcs = liveCourses()
  const kpCount = lcs.reduce((n, lc) => n + liveKps(lc.course).length, 0)
  const grades = gradeSpan([...new Set(lcs.map((lc) => zh(lc.grade.title)))])
  const subjectIds = [...new Set(lcs.map((lc) => lc.subject.id))]
  const subjects = [...new Set(lcs.map((lc) => zh(lc.subject.title)))].join('、')
  // 知识点数按学科合计（逐门课列的话，三年级数学加进来描述就超过 160 字了）
  const bySubject = new Map<string, number>()
  for (const lc of lcs) bySubject.set(zh(lc.subject.title), (bySubject.get(zh(lc.subject.title)) ?? 0) + liveKps(lc.course).length)
  const list = `${[...bySubject].map(([s, n]) => `${s} ${n} 个`).join('、')}知识点`
  // 各学科家长会搜的词
  const subjectWords: Record<string, string[]> = { math: ['小学数学对战游戏', '口算练习'], chinese: ['小学语文对战游戏', '识字拼音练习'], english: ['小学英语对战游戏', '英语单词练习'], morality: ['小学道德与法治练习题', '道德与法治对战游戏'] }
  return {
    title: `${SITE_NAME}：人教版小学${subjects}练习题变对战游戏（${grades}，带拼音朗读）`,
    description: `${SITE_NAME}：人教版${grades}${subjects}练习题——${SITE_PITCH}；打机器人、两人一台或多设备扫码组队，${SKINS.length} 种游戏画面；${list}，也能一个人练；汉字标拼音、自动朗读；免费、无广告。`,
    ogDescription: `${SITE_PITCH}：打机器人、两人一台或多设备组队，${SKINS.length} 种游戏画面；${list}；带拼音和朗读，免费、无广告。`,
    keywords: [
      SITE_NAME,
      ...SITE_ALT_NAMES.slice(0, 2),
      ...lcs.map((lc) => `${lc.name}练习题`),
      ...lcs.map((lc) => `人教版${lc.name}`),
      ...subjectIds.flatMap((id) => subjectWords[id] ?? []),
      '儿童对战学习',
      '在线练习',
    ].join(','),
    grades,
    subjects,
    summary: coursesSummary(lcs),
    kpCount,
  }
}

export function homeHead(): string {
  const m = homeMeta()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'WebSite'],
    url: '__SITE_URL__/',
    name: SITE_NAME,
    alternateName: SITE_ALT_NAMES,
    author: AUTHOR,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    inLanguage: ['zh-CN', 'en'],
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
    audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
    featureList: `课本知识点测验变成游戏积分，谁先答对 8 题谁赢；对战模式（打机器人 / 两人一台 / 多设备房间，${SKINS.length} 种实时绘图的游戏画面）；人教版${m.summary}共 ${m.kpCount} 个知识点随机出题，也能单独练；题目标拼音；题目自动朗读；数学答错教具演示；语文识字、拼音、课文与古诗逐课出题；中英文切换；可添加到主屏幕`,
    description: m.ogDescription,
  }
  // JSON-LD 一行一个键：没配置 SITE_URL 时构建插件会把含 __SITE_URL__ 的那一行整行删掉，其余仍是合法 JSON
  const ld = ldJson(jsonLd, 2)
    .split('\n')
    .map((line) => `      ${line}`)
    .join('\n')
  return `    <title>${esc(m.title)}</title>
    <meta name="description" content="${esc(m.description)}" />
    <meta name="keywords" content="${esc(m.keywords)}" />
    <meta property="og:title" content="${esc(m.title)}" />
    <meta property="og:description" content="${esc(m.ogDescription)}" />
    <meta name="twitter:title" content="${esc(m.title)}" />
    <meta name="twitter:description" content="${esc(m.ogDescription)}" />
    <script type="application/ld+json">
${ld}
    </script>`
}

export function homeBody(): string {
  const m = homeMeta()
  const lcs = liveCourses()
  const soon = SUBJECTS.filter((s) => s.status !== 'live').map((s) => zh(s.title))
  // 还在做的：没上线的学科，或上线的学科里还有「敬请期待」的年级（带说明的占位卡不算：英语一、二年级本来不设）；都做完了就不写
  const pending = soon.length > 0 || SUBJECTS.some((s) => s.grades.some((g) => g.status !== 'live' && !g.note))
  const soonLine = soon.length ? `其它年级和${soon.join('、')}陆续补充。` : pending ? '其它年级陆续补充。' : ''
  const sections = lcs
    .map((lc) => {
      const kps = liveKps(lc.course)
      const units = lc.course.units.filter((u) => kpsOfUnit(lc.course, u.id).some((kp) => getGenerator(kp.id)))
      return `        <h2>${esc(lc.name)}练习题（${volsName(lc.course)} ${units.length} 个单元、${kps.length} 个知识点）</h2>
        <p>${kps.map((kp) => `<a href="./${kpPath(lc.course, kp)}">${esc(kp.title)}</a>`).join('，')}。</p>
        <p><a href="./${coursePath(lc.course)}">查看${esc(lc.name)}全部知识点、示例题与对战入口 →</a></p>`
    })
    .join('\n')
  return `      <main class="prerender">
        <img src="./icon-512.png" alt="${SITE_NAME}" width="72" height="72" />
        <h1>${SITE_NAME} · ${SITE_TAGLINE}</h1>
        <p>
          儿童互动对战学习：${SITE_PITCH}——答对一题，小乌龟就往前跑一格、火箭升高一段、楼再盖一层。题目按现行人教版教材（2022 版课标新教材）的单元随机出，现在有${esc(m.summary)}${soon.length ? '，其它年级与学科陆续补充' : pending ? '，其它年级陆续补充' : ''}；练的是课本，玩的是游戏。题目标拼音、每道题自动朗读，识字不多的孩子也能自己玩；数学题答错当场用十格阵、钟面、人民币、尺子、竖式等教具演示，语文按课出识字、拼音、课文填空与古诗，要认的字不标拼音；英语的单词和句子用英文朗读；道德与法治按课出「这样做对吗」、问答和儿歌填空。免费、无广告、不用注册，可以添加到主屏幕像 App 一样全屏打开。现在${esc(m.summary)}共 ${m.kpCount} 个知识点可对战、可练。
        </p>
        <h2>对战怎么玩</h2>
        <p>同一个知识点的课本题，红队和蓝队各答各的，谁先答对 8 题谁赢：可以打机器人（三档速度），可以两个人一台平板左右分屏，也可以每人一台设备扫码进同一个房间（两队各最多 6 人，还能观战）；每答对一题，${SKINS.length} 种实时绘图的游戏画面就走一步（${esc(SKINS.map((s) => zh({ k: `skin.${s.id}` })).join('、'))}），开局先讲一句规则，得分有音效和语音提示。不想比的时候，直接点知识点就是一份安静的同步练习：一轮 8 题，做完打勾。</p>
${sections}
${soonLine ? `        <p>${esc(soonLine)}</p>
` : ''}        <h2>学习活动</h2>
        <p>除了对战和练习，还有 ${ACTIVITIES.length} 个互动小活动：和课本某一课配套的，按年级出题的，还有数独、猜谜语这些换换脑筋的，点开就能玩。</p>
        <p><a href="./${PLAY_DIR}">按年级看全部学习活动 →</a></p>
        <p><a href="./${HELP_PATH}">帮助与说明：对战玩法、规则、技巧、学习内容、常见问题 →</a></p>
        <p>${openSourceLine()}</p>
        <p>${sisterLinks()}</p>
        ${contactBlock('./')}
      </main>`
}

const HEAD_RE = /(<!-- seo:head -->)[\s\S]*?(\n\s*<!-- \/seo:head -->)/
const BODY_RE = /(<!-- seo:body -->)[\s\S]*?(\n\s*<!-- \/seo:body -->)/

/** 把 index.html 里两段标记之间的内容换成当前目录生成的；标记缺失就报错（别悄悄什么都不做） */
export function applyHome(html: string): string {
  if (!HEAD_RE.test(html) || !BODY_RE.test(html)) throw new Error('index.html 缺 <!-- seo:head --> / <!-- seo:body --> 标记')
  // 用函数替换：生成的内容里可能有 $，不能当替换模板
  return html
    .replace(HEAD_RE, (_m, a: string, b: string) => `${a}\n${homeHead()}${b}`)
    .replace(BODY_RE, (_m, a: string, b: string) => `${a}\n${homeBody()}${b}`)
}
