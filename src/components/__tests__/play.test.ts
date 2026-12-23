// @vitest-environment happy-dom
// 学习活动（需求 §13）挂在整站里的样子：首页入口、地图、设置页、结算页、活动乐园、活动页的返回与声音
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import router from '@/router'
import App from '@/App.vue'
import KpActivities from '@/components/play/KpActivities.vue'
import { activityCounts, kpActivities, PARK_GROUPS, parkActivities } from '@/content/play'
import { ROUND_SIZE } from '@/engine/session'
import { setLang, ui } from '@/engine/i18n'
// 按需加载的视图先静态引一次，路由跳转时不用等编译
import '@/views/PlayParkView.vue'
import '@/views/PlayView.vue'
import '@/views/battle/BattleSetupView.vue'

const KP = 's2-07-money'

let app: VueWrapper | undefined
beforeAll(() => {
  // 不真去取活动网页：这里只看外面这一层，活动本身由核对脚本在真浏览器里开
  ;(window as unknown as { happyDOM: { settings: { disableIframePageLoading: boolean } } }).happyDOM.settings.disableIframePageLoading = true
})
afterEach(() => {
  app?.unmount()
  app = undefined
  localStorage.clear()
  setLang('zh')
})

async function mountAt(path: string): Promise<VueWrapper> {
  const pinia = createPinia()
  setActivePinia(pinia)
  await router.replace(path)
  await router.isReady()
  // replace 会留着上一条用例的来路，这里当作直接打开的地址
  window.history.replaceState({ ...window.history.state, back: null }, '')
  app = mount(App, { global: { plugins: [router, pinia] } })
  await flushPromises()
  await flushPromises()
  return app
}
async function until(ok: () => boolean): Promise<void> {
  for (let i = 0; i < 200 && !ok(); i++) await new Promise((r) => setTimeout(r, 5))
  expect(ok()).toBe(true)
}
const ids = (w: VueWrapper, sel: string): (string | undefined)[] => w.findAll(`${sel} .activity`).map((x) => x.attributes('data-play'))

describe('学习活动（§13）', () => {
  it('活动总页（静态页 activities/）从首页和乐园页底下都点得进去，乐园页写着一共几个', async () => {
    const w = await mountAt('/')
    expect(w.find('.about-help .all-play').attributes('href')).toBe('./activities/')
    await w.find('.park-link').trigger('click')
    await until(() => w.find('.park').exists())
    const link = w.find('.park .all-play')
    expect(link.attributes('href')).toBe('./activities/')
    expect(link.text()).toContain(`全部 ${activityCounts().all} 个`)
  })

  it('首页有「活动乐园」入口；乐园里分组列着、一共就是没有挂课本的那些，点了进活动页', async () => {
    const w = await mountAt('/')
    await w.find('.park-link').trigger('click')
    await until(() => w.find('.park').exists())
    const all = PARK_GROUPS.flatMap((g) => {
      expect(ids(w, `[data-group="${g}"]`)).toEqual(parkActivities(g).map((x) => x.id))
      return parkActivities(g)
    })
    await w.find(`[data-play="${all[0]!.id}"]`).trigger('click')
    await until(() => w.find('.play').exists())
    expect(router.currentRoute.value.fullPath).toBe(`/play/${all[0]!.id}`)
    expect(w.find('iframe').attributes('src')).toContain(`play/${all[0]!.id}/index.html`)
  })

  it('地图：活动列在单元的知识点下面，不算进单元数；从单元里打开带着知识点', async () => {
    const w = await mountAt('/s/math/g/g1?sem=2')
    expect(w.findAll('.unit')).toHaveLength(7) // 下册 7 个单元，和没有活动时一样
    const money = w.findAll('.unit').find((u) => u.find(`[data-play="m058"]`).exists())!
    expect(money.find('[data-play="m058"]').attributes('href')).toContain(`/play/m058?kp=${KP}`)
    expect(w.find('.volume-play .activity').exists()).toBe(true)
  })

  it('知识点设置页列出配套与推荐；没有活动的知识点什么都不画', async () => {
    const w = await mountAt(`/battle/new/${KP}`)
    const { match } = kpActivities(KP)
    expect(match.length).toBeGreaterThan(0)
    expect(ids(w, '.kp-activities .match')).toEqual(match.slice(0, 6).map((x) => x.id))
    const none = mount(KpActivities, { props: { kpId: 'no-such-kp' } })
    expect(none.find('.kp-activities').exists()).toBe(false)
    none.unmount()
  })

  it('练习页做题时没有活动，做完一轮才列出来', async () => {
    localStorage.setItem('tongbulian:v1', JSON.stringify({ version: 2, progress: { completed: {}, rounds: { [KP]: { seed: 1, results: Array(ROUND_SIZE - 1).fill(true) } } }, settings: { soundEnabled: false, lang: 'zh' } }))
    const w = await mountAt(`/s/math/g/g1/practice/${KP}`)
    expect(w.find('.stage').exists()).toBe(true)
    expect(w.find('.kp-activities').exists()).toBe(false)
  })

  it('活动页：不放全局顶栏，换成学科的颜色；直接打开地址的，返回按地址里带的回设置页', async () => {
    const w = await mountAt(`/play/m058?kp=${KP}`)
    expect(w.find('.play .title').text()).toBe('认识人民币')
    expect(document.title).toContain('认识人民币')
    expect(document.documentElement.dataset.theme).toBe('math')
    expect(w.find('.app-header').exists()).toBe(false)
    await w.find('.play .back').trigger('click')
    await until(() => router.currentRoute.value.path === `/battle/new/${KP}`)
  })

  it('从地图点进活动，返回还是那张地图的那一册', async () => {
    const w = await mountAt('/s/math/g/g1?sem=2')
    await w.find('[data-play="m058"]').trigger('click')
    await until(() => w.find('.play').exists())
    await w.find('.play .back').trigger('click')
    await until(() => router.currentRoute.value.fullPath === '/s/math/g/g1?sem=2')
  })

  it('活动页的声音键就是全站的声音开关；英文界面提示活动是中文的', async () => {
    const w = await mountAt('/play/m065')
    expect(w.find('.play .note').exists()).toBe(false)
    const on = w.find('.play .sound').attributes('aria-pressed')
    await w.find('.play .sound').trigger('click')
    expect(w.find('.play .sound').attributes('aria-pressed')).not.toBe(on)
    setLang('en')
    await flushPromises()
    expect(w.find('.play .note').text()).toBe(ui('play.chineseOnly'))
    expect(w.find('.play .title').text()).not.toMatch(/[一-鿿]/)
  })

  it('打开过的活动在卡片上画一个小勾（P12），别的不标；知识点不算完成', async () => {
    const w = await mountAt('/s/math/g/g1?sem=2')
    expect(w.find('.activity .played').exists()).toBe(false)
    await w.find('[data-play="m058"]').trigger('click')
    await until(() => w.find('.play').exists())
    await w.find('.play iframe').trigger('load')
    await w.find('.play .back').trigger('click')
    await until(() => w.find('[data-play="m058"]').exists())
    expect(w.find('[data-play="m058"] .played').attributes('aria-label')).toBe(ui('play.played'))
    expect(new Set(w.findAll('.activity:has(.played)').map((x) => x.attributes('data-play')))).toEqual(new Set(['m058']))
    expect(w.find('.status.done').exists()).toBe(false)
  })

  it('没有这个活动：回活动乐园', async () => {
    const w = await mountAt('/play/zzz')
    await until(() => w.find('.park').exists())
    expect(router.currentRoute.value.path).toBe('/play')
  })
})
