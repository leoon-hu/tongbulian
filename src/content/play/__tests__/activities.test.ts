import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { allCourses, liveCourses, semestersOf } from '@/engine/catalog'
import { ACTIVITIES, PARK_GROUPS } from '../activities'
import { activityById, kpActivities, parkActivities, playOrigin, playPath, playSrc, tierOf, unitActivities, unitFrom, volumeActivities } from '..'
import { LAUNCHABLE, launchSteps } from '../launch'

// 活动表对目录、对 public/play/ 里的文件（需求 §13）
const kps = allCourses().flatMap((c) => c.knowledgePoints.map((k) => ({ ...k, course: c })))
const units = new Set(allCourses().flatMap((c) => c.units.map((u) => u.id)))
const kpIds = new Set(kps.map((k) => k.id))

describe('学习活动', () => {
  it('编号不重复，每个活动归一层', () => {
    expect(new Set(ACTIVITIES.map((x) => x.id)).size).toBe(ACTIVITIES.length)
    for (const x of ACTIVITIES) {
      expect(x.title && x.en, x.id).toBeTruthy()
      expect(!!x.park, x.id).toBe(tierOf(x) === 'park')
      expect(x.for.filter((at) => x.see.includes(at)), x.id).toEqual([])
    }
    const n = { for: 0, see: 0, park: 0 }
    for (const x of ACTIVITIES) n[tierOf(x)]++
    expect(n.park).toBe(PARK_GROUPS.flatMap(parkActivities).length)
    expect(n.for).toBeGreaterThan(100)
  })

  it('挂的知识点、单元、课程、册都在目录里', () => {
    const courses = new Map(liveCourses().map((c) => [c.course.id, c.course]))
    const bad: string[] = []
    for (const x of ACTIVITIES)
      for (const at of [...x.for, ...x.see]) {
        const [head, word] = at.split('#') as [string, string | undefined]
        if (word !== undefined) {
          if (!courses.get(head)?.knowledgePoints.some((k) => k.id.split('-').slice(2).includes(word))) bad.push(`${x.id} ${at}`)
          continue
        }
        const [id, sem] = head.split('/') as [string, string | undefined]
        const course = courses.get(id)
        if (course ? sem !== undefined && !semestersOf(course).includes(Number(sem) as 1 | 2) : !kpIds.has(at) && !units.has(at)) bad.push(`${x.id} ${at}`)
      }
    expect(bad).toEqual([])
  })

  it('页面与封面都在，用的是公共样式和声音桥接，没有别的来源的脚本', () => {
    for (const x of ACTIVITIES) {
      const file = `public${playSrc(x.id).replace(/^\.?\//, '/')}`
      expect(existsSync(file), file).toBe(true)
      const html = readFileSync(file, 'utf8')
      expect(html, x.id).toContain(`data-activity="${x.id}"`)
      expect(html, x.id).toMatch(/<script src="\.\.\/bridge\.js\?v=\w+"><\/script>/)
      expect(html, x.id).toMatch(/href="\.\.\/activity\.css\?v=\w+"/)
      expect(html, x.id).not.toMatch(/<script[^>]+src="(https?:)?\/\//)
      expect(html.includes('data-subject='), x.id).toBe(!x.park)
      expect(statSync(`public/play/covers/${x.id}.webp`).size, x.id).toBeLessThan(40_000)
    }
    for (const f of ['activity.css', 'bridge.js']) expect(readFileSync(`public/play/${f}`, 'utf8'), `${f} 改了要跑 npm run play -- --shell`).toBe(readFileSync(`scripts/play/${f}`, 'utf8'))
  })

  it('数学、语文每一册都有整册活动；一个知识点列出来的不会多到翻不完', () => {
    for (const { course } of liveCourses())
      for (const sem of semestersOf(course)) {
        const { whole, see } = volumeActivities(course.id, sem)
        if (['math', 'chinese'].includes(course.subjectId)) expect(whole.length, `${course.id}/${sem}`).toBeGreaterThan(3)
        expect(whole.filter((x) => see.includes(x))).toEqual([])
      }
    const many = kps.map((k) => ({ id: k.id, ...kpActivities(k.id) })).filter((k) => k.match.length > 12 || k.see.length > 12)
    expect(many.map((k) => `${k.id} ${k.match.length}+${k.see.length}`)).toEqual([])
  })

  it('同类口算每个年级的地图上只留 4–6 个，其余在乐园的口算游戏里', () => {
    const SUMS = ['m068', 'm056', 'm081', 'm069', 'm074', 'm103', ...parkActivities('sums').map((x) => x.id)]
    for (let g = 1; g <= 6; g++)
      for (const sem of [1, 2]) {
        const n = volumeActivities(`math-g${g}`, sem).whole.filter((x) => SUMS.includes(x.id)).length
        expect(n, `math-g${g}/${sem}`).toBe(g <= 2 ? 6 : 4)
      }
  })

  it('活动里没有解锁链；数学活动不出现「方程」（数学史故事里的除外）', () => {
    const scripts = (id: string): string =>
      (readdirSync(`public/play/${id}`, { recursive: true }) as string[])
        .filter((f) => f.endsWith('.js'))
        .map((f) => readFileSync(`public/play/${id}/${f}`, 'utf8'))
        .join('\n')
    const bad = ACTIVITIES.filter((a) => existsSync(`public/play/${a.id}`)).flatMap(({ id }) => {
      const js = scripts(id)
      // 「第一关，或者前一关过了」这种判断，和写给孩子看的那句话
      const found = [...js.matchAll(/解锁下一关|解锁这一步|\(e\) => e(?: % \d+)? === 0 \|\| [^;\n]*- 1/g)].map((m) => `${id} ${m[0]}`)
      return id.startsWith('m') && id !== 'm078' && js.includes('方程') ? [...found, `${id} 方程`] : found
    })
    expect(bad).toEqual([])
  })

  it('知识点 → 配套与推荐；单元里汇总；打开时带上知识点或册', () => {
    expect(kpActivities('s2-07-money').match.map((x) => x.id)).toContain('m058')
    expect(kpActivities('c3s1-08-simaguang').match.map((x) => x.id)).toContain('c084')
    expect(kpActivities('没有')).toEqual({ match: [], see: [] })
    const math1 = liveCourses().find((c) => c.course.id === 'math-g1')!.course
    const u5 = math1.units.find((u) => u.id === 's1u5')!
    const inU5 = unitActivities(math1, u5)
    expect(new Set(inU5).size).toBe(inU5.length)
    expect(unitFrom(activityById('m034')!, math1, u5)).toEqual({ course: 'math-g1', sem: 1 })
    expect(unitFrom(activityById('m083')!, math1, u5)).toEqual({ kp: 's1-05-carry-add' })
  })

  it('活动页地址 ↔ 年级、册、回哪去', () => {
    const q = (path: string) => Object.fromEntries(new URLSearchParams(path.split('?')[1]))
    expect(playOrigin(q(playPath('m058', { kp: 's2-07-money' })))).toEqual({ at: { grade: 1, sem: 2, kpId: 's2-07-money' }, back: '/battle/new/s2-07-money', subject: 'math' })
    expect(playOrigin(q(playPath('c036', { course: 'chinese-g4', sem: 2 })))).toMatchObject({ at: { grade: 4, sem: 2 }, back: '/s/chinese/g/g4?sem=2' })
    expect(playOrigin(q(playPath('m065')))).toEqual({ at: null, back: '/play' })
    expect(playOrigin({ kp: 'x', course: 'y' })).toEqual({ at: null, back: '/play' })
    expect(playSrc('c095')).toMatch(/play\/c093\/3\.html$/)
  })

  it('直达年级的步骤：编号都是上线的活动，每一册都给得出，没有从哪来就不动', () => {
    for (const id of LAUNCHABLE) {
      expect(activityById(id), id).toBeTruthy()
      expect(launchSteps(id, null)).toEqual([])
      if (id === 'c051' || id === 'c084') continue
      for (let grade = 1; grade <= 6; grade++) for (const sem of [1, 2] as const) expect(JSON.stringify(launchSteps(id, { grade, sem })), id).not.toMatch(/undefined|NaN|\[\]/)
    }
    expect(launchSteps('c084', { grade: 3, sem: 1, kpId: 'c3s1-08-simaguang' })).toEqual([{ hash: 'read/0' }])
    for (const id of ['c051', 'c084']) for (const at of activityById(id)!.for) if (kpIds.has(at)) expect(launchSteps(id, { grade: 1, sem: 1, kpId: at }).length, `${id} ${at}`).toBeGreaterThan(0)
  })
})
