import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getGenerator } from '@/engine'
import { courseOfKp, semestersOf } from '@/engine/catalog'
import { activityById, kpActivities, playOrigin, playPath, unitActivities, volumeActivities } from '@/content/play'
import { ACTIVITIES, type Activity } from '@/content/play/activities'
import { PLAY_SEO } from '../play'
import { PLAY_DIR, STATIC_DIRS, coursePath, hasPlayPage, homeBody, kpPath, liveCourses, playPagePath, staticPages } from '../site'

// 学习活动的静态页（需求 P11）
const SITE = 'https://example.com'
const len = (s: string): number => [...s].length
/** 要单独成页的：挂到具体知识点、单元的配套活动（整册的不算），和活动乐园的逻辑推理一组 */
const needsPage = (x: Activity): boolean => x.park === 'logic' || x.for.some((at) => !/^[a-z]+-g\d(\/\d)?$/.test(at))

describe('学习活动的文案', () => {
  const entries = Object.entries(PLAY_SEO)

  it('编号都是活动表里的；介绍一句话、长短合适；三段正文要么都写要么都不写', () => {
    for (const [id, p] of entries) {
      expect(activityById(id), id).toBeTruthy()
      // 写的时候按 25–45 字，这里放宽几个字
      expect(len(p.intro), `${id} 的 intro：${p.intro}`).toBeGreaterThanOrEqual(20)
      expect(len(p.intro), `${id} 的 intro：${p.intro}`).toBeLessThanOrEqual(50)
      expect(p.intro, id).toMatch(/[。！]$/)
      const body = [p.what, p.how, p.learn]
      expect(new Set(body.map((s) => s === undefined)).size, `${id} 的三段没写全`).toBe(1)
      for (const s of body) {
        if (s === undefined) continue
        // 写的时候按 40–90 字
        expect(len(s), `${id}：${s}`).toBeGreaterThanOrEqual(36)
        expect(len(s), `${id}：${s}`).toBeLessThanOrEqual(100)
        expect(s, id).toMatch(/[。！]$/)
      }
    }
    // 介绍各写各的，不能两个活动一句话
    expect(new Set(entries.map(([, p]) => p.intro)).size).toBe(entries.length)
  })

  it('不写解锁、离线、排行，数学活动不出现「方程」（数学史长廊除外），没有别的牌子、没有标签', () => {
    const bad = entries.flatMap(([id, p]) => {
      const text = [p.intro, p.what, p.how, p.learn].filter(Boolean).join('\n')
      const found = text.match(/解锁|离线|断网|不联网|没有网|排行|排名|tongbulian|学而思|作业帮|猿辅导|小猿|[<>]|\u200b/gi) ?? []
      return [...found, ...(id !== 'm078' && text.includes('方程') ? ['方程'] : [])].map((w) => `${id} ${w}`)
    })
    expect(bad).toEqual([])
  })

  it('三段正文只给要单独成页的', () => {
    expect(ACTIVITIES.filter((x) => hasPlayPage(x) && !needsPage(x)).map((x) => x.id)).toEqual([])
  })

  it('每个活动都有一句介绍，要单独成页的都有三段正文', () => {
    expect(ACTIVITIES.filter((x) => !PLAY_SEO[x.id]).map((x) => x.id), '还没写介绍的').toEqual([])
    expect(ACTIVITIES.filter((x) => needsPage(x) && !hasPlayPage(x)).map((x) => x.id), '还没写正文的').toEqual([])
  })

  it('文案不进应用：只有静态页引它', () => {
    const files = (readdirSync('src', { recursive: true }) as string[]).filter((f) => /\.(ts|vue)$/.test(f) && !f.includes('__tests__') && !f.startsWith('seo'))
    expect(files.filter((f) => /from '[^']*\/seo\/(play|site)'|import\('[^']*\/seo\/(play|site)'\)/.test(readFileSync(`src/${f}`, 'utf8')))).toEqual([])
  })
})

describe('学习活动的静态页', () => {
  const pages = staticPages(SITE)
  const byPath = new Map(pages.map((p) => [p.path, p.html]))
  const index = byPath.get(PLAY_DIR)!
  const singles = ACTIVITIES.filter(hasPlayPage)
  /** 一段 HTML 里列出来的活动，按出现的顺序：链到单页的、直接在应用里打开的都算 */
  const listed = (html: string): string[] => [...html.matchAll(/href="[^"]*(?:activities\/|#\/play\/)([mc]\d{3})\b[^"]*"/g)].map((m) => m[1]!)
  const section = (html: string, title: string): string => html.split(`<h2>${title}</h2>`)[1]?.split('<h2>')[0] ?? ''

  it('总页列出全部活动、每个一次，有单页的链到单页、没有的在应用里打开，页首目录的锚点都在', () => {
    expect(listed(index).sort()).toEqual(ACTIVITIES.map((x) => x.id).sort())
    for (const x of ACTIVITIES) {
      expect(index, x.id).toMatch(new RegExp(hasPlayPage(x) ? `href="../activities/${x.id}\\.html">${x.title}</a>` : `href="../#/play/${x.id}(\\?[^"]*)?">${x.title}</a>`))
      if (PLAY_SEO[x.id]) expect(index).toContain(PLAY_SEO[x.id]!.intro)
    }
    const anchors = [...index.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]!)
    expect(anchors.length).toBeGreaterThan(20)
    for (const a of anchors) expect(index.split(`id="${a}"`).length, a).toBe(2)
    expect(index).toContain('<h3 id="park-logic">逻辑推理</h3>')
  })

  it('知识点页列的配套、推荐活动和应用里的一样、顺序也一样；没有的不画', () => {
    let some = 0
    for (const lc of liveCourses())
      for (const kp of lc.course.knowledgePoints.filter((k) => getGenerator(k.id))) {
        const html = byPath.get(kpPath(lc.course, kp))!
        const { match, see } = kpActivities(kp.id)
        expect(listed(section(html, '配套活动')), kp.id).toEqual(match.map((x) => x.id))
        expect(listed(section(html, '推荐活动')), kp.id).toEqual(see.map((x) => x.id))
        expect(html.includes('<h2>配套活动</h2>'), kp.id).toBe(match.length > 0)
        expect(html.includes('<h2>推荐活动</h2>'), kp.id).toBe(see.length > 0)
        some += match.length + see.length ? 1 : 0
      }
    expect(some).toBeGreaterThan(300)
  })

  it('课程页列整册活动，没有的学科不画', () => {
    for (const { course } of liveCourses()) {
      const html = byPath.get(coursePath(course))!
      const whole = new Set(semestersOf(course).flatMap((sem) => volumeActivities(course.id, sem).whole.map((x) => x.id)))
      expect(listed(section(html, '整册活动')), course.id).toEqual([...whole])
      expect(html.includes('<h2>整册活动</h2>'), course.id).toBe(whole.size > 0)
    }
  })

  it('在应用里打开的链接：活动、知识点、课程都在', () => {
    for (const [path, html] of byPath)
      for (const m of new Set([...html.matchAll(/#(\/play\/[^"]+)"/g)].map((x) => x[1]!))) {
        const url = new URL(m.replace(/&amp;/g, '&'), 'http://x')
        expect(activityById(url.pathname.slice('/play/'.length)), `${path} ${m}`).toBeTruthy()
        if (url.search) expect(playOrigin(Object.fromEntries(url.searchParams)).at, `${path} ${m}`).toBeTruthy()
      }
  })

  it('单页：三段正文、封面只露下半张、按钮带着年级打开、配套的知识点互相链接、面包屑回总页', () => {
    expect(singles.length).toBeGreaterThan(0)
    // 每个知识点的配套活动先查一次，别给每个单页都把全部知识点查一遍
    const matches = liveCourses().flatMap(({ course }) =>
      course.units.flatMap((u) => course.knowledgePoints.filter((k) => k.unitId === u.id && getGenerator(k.id)).map((k) => ({ id: k.id, match: kpActivities(k.id).match }))),
    )
    for (const x of singles) {
      const html = byPath.get(playPagePath(x))!
      const p = PLAY_SEO[x.id]!
      expect(html).toContain(`<h1>${x.title}</h1>`)
      for (const s of [p.intro, p.what!, p.how!, p.learn!]) expect(html, x.id).toContain(s)
      expect(html).toContain(`<span class="art"><img src="../play/covers/${x.id}.webp" alt="${x.title}的插画" width="256" height="256" loading="lazy" /></span>`)
      expect(existsSync(`public/play/covers/${x.id}.webp`), x.id).toBe(true)
      expect(html).toContain('<a href="./">学习活动</a>')
      const cta = html.match(/<a class="cta" href="\.\.\/#([^"]+)">打开这个活动<\/a>/)![1]!.replace(/&amp;/g, '&')
      if (x.park) expect(cta).toBe(playPath(x.id))
      else expect(playOrigin(Object.fromEntries(new URL(cta, 'http://x').searchParams)).at, cta).toBeTruthy()
      // 配套课本：列的知识点就是应用里会列出这个活动的那些，两边互相链得到
      const books = section(html, '配套课本').split('学到这些内容时也推荐玩')[0]!
      const linked = [...books.matchAll(/href="\.\.\/[a-z]+\/g\d\/([^"]+)\.html"/g)].map((m) => m[1]!)
      const expected = matches.filter((m) => m.match.includes(x)).map((m) => m.id)
      expect(linked, x.id).toEqual(expected)
      expect(expected.length > 0, x.id).toBe(!x.park)
      // 同单元的其它活动不会列到自己
      const near = listed(section(html, '同单元的其它活动'))
      expect(near).not.toContain(x.id)
      for (const kpId of expected) {
        const { course, kp } = courseOfKp(kpId)!
        const unit = course.units.find((u) => u.id === kp.unitId)!
        if (near.length < 8) for (const o of unitActivities(course, unit)) if (o !== x) expect(near, `${x.id} ${kpId}`).toContain(o.id)
      }
    }
  })

  it('标题各不相同；每页页脚和入口页简介都链到总页；重新生成前会清掉旧页', () => {
    const titles = pages.filter((p) => p.path.startsWith(PLAY_DIR)).map((p) => p.html.match(/<title>([^<]+)<\/title>/)![1]!)
    expect(new Set(titles).size).toBe(titles.length)
    for (const p of pages) expect(p.html, p.path).toMatch(/<a href="(\/|(\.\.\/)+)activities\/">学习活动<\/a>/)
    expect(homeBody()).toContain('<a href="./activities/">')
    expect(homeBody()).toContain(`${ACTIVITIES.length} 个互动小活动`)
    expect(STATIC_DIRS).toContain('activities')
  })
})
