/**
 * 学习活动的查询（需求 P1–P5）：某个知识点 / 单元 / 册配套哪些、推荐哪些，活动页的地址。
 * 数据在 activities.ts；各处入口都从这里取。首页不引这个模块（那张表不进首屏）。
 */
import type { Course, Unit } from '@/types/models'
import { courseOfKp, kpsOfUnit, liveCourses } from '@/engine/catalog'
import { ACTIVITIES, type Activity, type ParkGroup } from './activities'

export { PARK_GROUPS, type Activity, type ParkGroup } from './activities'

/** 四种挂法：知识点 id、单元 id、「课程 id」（两册都算）/「课程 id/册」、「课程 id#词」 */
const kpHit = (at: string, kpId: string, courseId: string): boolean => {
  const [course, word] = at.split('#')
  return word === undefined ? at === kpId : course === courseId && kpId.split('-').slice(2).join('-').split('-').includes(word)
}
const volHit = (at: string, courseId: string, sem: number): boolean => at === courseId || at === `${courseId}/${sem}`

const pick = (test: (x: Activity) => boolean): Activity[] => ACTIVITIES.filter(test)

export type Tier = 'for' | 'see' | 'park'
export const tierOf = (x: Activity): Tier => (x.for.length ? 'for' : x.see.length ? 'see' : 'park')
/** 三层各多少个（帮助页、分享图、宣传片里的数都从这里算） */
export const activityCounts = (): Record<Tier | 'all', number> => {
  const n = (t: Tier): number => pick((x) => tierOf(x) === t).length
  return { all: ACTIVITIES.length, for: n('for'), see: n('see'), park: n('park') }
}
export const activityById = (id: string): Activity | undefined => ACTIVITIES.find((x) => x.id === id)
export const parkActivities = (group: ParkGroup): Activity[] => pick((x) => x.park === group)

/** 地图：这个单元的配套活动（挂在单元上的 + 挂在它的知识点上的，按数据表的顺序、不重复） */
export function unitActivities(course: Course, unit: Unit): Activity[] {
  const kps = kpsOfUnit(course, unit.id)
  return pick((x) => x.for.some((at) => at === unit.id || kps.some((k) => kpHit(at, k.id, course.id))))
}

/** 从地图的单元里打开：挂在某个知识点上的带上那个知识点（能直达那一课），挂在整个单元上的带册 */
export function unitFrom(x: Activity, course: Course, unit: Unit): PlayFrom {
  const kp = kpsOfUnit(course, unit.id).find((k) => x.for.some((at) => kpHit(at, k.id, course.id)))
  return kp ? { kp: kp.id } : { course: course.id, sem: unit.semester }
}

/**
 * 地图最后：整册的配套活动（按年级 / 按册的综合练习）与这一册的推荐活动。
 * 推荐里只列挂在整册上的；挂在某个知识点上的在那个知识点的设置页里推荐，不在这里再堆一遍。
 */
export function volumeActivities(courseId: string, sem: number): { whole: Activity[]; see: Activity[] } {
  const whole = pick((x) => x.for.some((at) => volHit(at, courseId, sem)))
  return { whole, see: pick((x) => !whole.includes(x) && x.see.some((at) => volHit(at, courseId, sem))) }
}

/** 知识点设置页、练习结算页：这个知识点（含它的单元）的配套活动与推荐活动 */
export function kpActivities(kpId: string): { match: Activity[]; see: Activity[] } {
  const info = courseOfKp(kpId)
  if (!info) return { match: [], see: [] }
  const hit = (at: string): boolean => at === info.kp.unitId || kpHit(at, kpId, info.course.id)
  const match = pick((x) => x.for.some(hit))
  return { match, see: pick((x) => !match.includes(x) && x.see.some(hit)) }
}

/** 从哪里打开的：知识点，或某门课的某一册 */
export type PlayFrom = { kp: string } | { course: string; sem: number } | null

export function playPath(id: string, from: PlayFrom = null): string {
  if (!from) return `/play/${id}`
  return `/play/${id}?` + ('kp' in from ? `kp=${from.kp}` : `course=${from.course}&sem=${from.sem}`)
}

/** 活动页地址里的「从哪来」→ 年级 / 册 / 回哪去；认不出来的当从活动乐园来 */
export function playOrigin(query: Record<string, unknown>): { at: { grade: number; sem: 1 | 2; kpId?: string } | null; back: string; subject?: string } {
  const kpId = typeof query.kp === 'string' ? query.kp : undefined
  const info = kpId ? courseOfKp(kpId) : undefined
  if (kpId && info) {
    const sem = info.course.units.find((u) => u.id === info.kp.unitId)?.semester ?? 1
    return { at: { grade: Number(info.grade.id.slice(1)), sem, kpId }, back: `/battle/new/${kpId}`, subject: info.subject.theme }
  }
  const live = liveCourses().find((c) => c.course.id === query.course)
  if (live) {
    const sem = query.sem === '2' ? 2 : 1
    return {
      at: { grade: Number(live.grade.id.slice(1)), sem },
      back: `/s/${live.course.subjectId}/g/${live.course.gradeId}${sem === 2 ? '?sem=2' : ''}`,
      subject: live.subject.theme,
    }
  }
  return { at: null, back: '/play' }
}

/** public/play/ 里的文件。分级阅读的六个年级（c093–c098）合用一个目录，是里面的 1.html … 6.html */
export function playSrc(id: string): string {
  const n = Number(id.slice(1))
  const page = id.startsWith('c') && n >= 93 && n <= 98 ? `c093/${n - 92}.html` : `${id}/index.html`
  return `${import.meta.env.BASE_URL}play/${page}`
}
export const playCover = (id: string): string => `${import.meta.env.BASE_URL}play/covers/${id}.webp`
