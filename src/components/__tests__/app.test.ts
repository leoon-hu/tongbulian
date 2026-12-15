// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import router from '@/router'
import App from '@/App.vue'
import AnswerPanel from '@/components/practice/AnswerPanel.vue'
import { hasBlank } from '@/components/practice/blank'
import { buildSession } from '@/engine'
import { setLang, ui } from '@/engine/i18n'
import { SKINS, chapterSkin, skinById } from '@/battle/skins'
import { avatarEmoji } from '@/battle/avatars'
import { liveCourses, nextKp } from '@/engine/catalog'
import { REPO_URL, SISTER_SITES } from '@/engine/sites'
import { coursePath } from '@/seo/site'
import { useInstallStore } from '@/stores/install'
import { useBattleStore } from '@/stores/battle'
import { useRoomStore } from '@/stores/room'
import { useVoiceStore } from '@/stores/voice'
import { COUNTDOWN_MS } from '@/battle/match'
import { ROTATE_HINT_MS } from '@/battle/layout'
import { setMusicSprint, startMusic, stopMusic } from '@/battle/music'

vi.mock('@/battle/music', () => ({ startMusic: vi.fn(), stopMusic: vi.fn(), setMusicSprint: vi.fn(), musicPlaying: () => false }))
import { FakeWs } from '@/battle/__tests__/fake-socket'
import { FakePc, fakePeerDeps, fakeStream } from '@/battle/__tests__/fake-rtc'
import { apply, autoStart, createRoom, join, snapshot, tick, type Room } from '../../../server/room'
import { AUTOCREATE_KEY, AUTOJOIN_KEY, reloadForNewVersion } from '@/engine/update'
import { APP_VERSION, noteUpdate } from '@/engine/version'

vi.mock('@/engine/update', async (orig) => ({ ...(await orig<typeof import('@/engine/update')>()), reloadForNewVersion: vi.fn(async () => true) }))
// 对战的三个视图是按需加载的：先静态导入一次，路由里的 import() 就不用在用例中途等模块转换
import '@/views/battle/BattleSetupView.vue'
import '@/views/battle/BattleArenaView.vue'
import '@/views/battle/BattleRoomView.vue'
// 「加入对战」面板在 App 里是按需加载的（N8）：这里先静态引一次，dynamic import 走缓存立刻就绪，用例不用等编译
import '@/components/battle/JoinSheet.vue'

/** 「加入对战」面板是按需加载的组件（N8）：点开后等它挂上 */
async function joinSheetShown(w: { find(sel: string): { exists(): boolean } }): Promise<void> {
  for (let i = 0; i < 200 && !w.find('.join-sheet').exists(); i++) await flushPromises()
  expect(w.find('.join-sheet').exists()).toBe(true)
}


// 语言是模块级单例 + 本地存储持久化——每个用例后复位，保证相互独立。
afterEach(() => {
  localStorage.clear()
  setLang('zh')
})

/** 页面上看得见的正文：去掉拼音注音（<rt>），否则「凑十法」会变成「凑còu十shí法fǎ」。 */
function shown(w: { element: Element }): string {
  const clone = w.element.cloneNode(true) as Element
  clone.querySelectorAll('rt').forEach((rt) => rt.remove())
  return clone.textContent ?? ''
}

// 一年级数学课程的导航路径
const MAP = '/s/math/g/g1'
const practice = (kpId: string): string => `${MAP}/practice/${kpId}`

/** 挂载完整应用（App + 路由 + Pinia + localStorage），验证集成无运行时错误。 */
async function mountAt(path: string, before?: () => void) {
  const pinia = createPinia()
  // 挂载前要先动 store 的（比如装假 socket，页面一挂就连）：先把这份 pinia 设成当前的
  setActivePinia(pinia)
  before?.()
  await router.replace(path)
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [router, pinia] } })
  await flushPromises() // 等待懒加载视图与首次渲染
  await flushPromises()
  return wrapper
}

describe('App 集成冒烟', () => {
  /** 路由跳转到按需加载的视图：轮询等条件成立（固定次数的 flushPromises 不够） */
  const until = async (pred: () => boolean): Promise<void> => {
    for (let i = 0; i < 200 && !pred(); i++) await flushPromises()
    expect(pred()).toBe(true)
    for (let i = 0; i < 5; i++) await flushPromises()
  }

  it('四门课按开课范围标明年级，点英语插画进入选册页', async () => {
    const w = await mountAt('/')
    try {
      const subjects = w.findAll('button.card.live')
      expect(subjects.map((s) => s.find('.card-title').text())).toEqual(['数学', '语文', '英语', '道德与法治'])
      expect(subjects.map((s) => s.find('.range').text())).toEqual(['1–6 年级', '1–6 年级', '3–6 年级', '1–6 年级'])
      await w.find('.english .card-icon').trigger('click')
      await vi.waitFor(() => expect(w.findAll('button.vol')).toHaveLength(8))
      expect(router.currentRoute.value.path).toBe('/s/english')
    } finally {
      w.unmount()
    }
  })

  it('首页：品牌名是唯一的 <h1>，底部有各上线课程的知识点清单链接（静态页地址）、页脚（版本卡片 → 开源 → 三个动作 → 更多应用）；子页标题跟随页面', async () => {
    const w = await mountAt('/')
    expect(w.findAll('h1')).toHaveLength(1)
    expect(w.find('h1').text()).toBe('同步练-对战版') // 品牌名 + 只给读屏器的「-」+ 「对战版」药丸：与 <title> / og:site_name 一致
    expect(shown(w.find('.hero'))).toContain('谁先答对 8 题谁赢')
    expect(w.find('main').exists()).toBe(true)
    const links = w.findAll('.about .about-links a')
    expect(links.map((a) => a.text())).toEqual(['一年级数学知识点清单', '二年级数学知识点清单', '三年级数学知识点清单', '四年级数学知识点清单', '五年级数学知识点清单', '六年级数学知识点清单', '一年级语文知识点清单', '二年级语文知识点清单', '三年级语文知识点清单', '四年级语文知识点清单', '五年级语文知识点清单', '六年级语文知识点清单', '三年级英语知识点清单', '四年级英语知识点清单', '五年级英语知识点清单', '六年级英语知识点清单', '一年级道德与法治知识点清单', '二年级道德与法治知识点清单', '三年级道德与法治知识点清单', '四年级道德与法治知识点清单', '五年级道德与法治知识点清单', '六年级道德与法治知识点清单'])
    expect(links.map((a) => a.attributes('href'))).toEqual(liveCourses().map((lc) => `./${coursePath(lc.course)}`))
    // 页脚从上到下：版本卡片、开源一句、三个动作、更多应用（F1，三个静态站同一套）
    const parts = w.findAll('footer.foot > *').map((e) => e.classes()[0])
    expect(parts).toEqual(['ver', 'foot-open', 'foot-actions', 'foot-sites'])
    expect(shown(w.find('footer.foot .ver'))).toContain('当前版本')
    expect(w.find('footer.foot .ver .ver-num').text()).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/)
    expect(w.find('footer.foot .ver-btn').text()).toBe('检查更新')
    expect(w.find('footer.foot .foot-sites-title').text()).toBe('更多应用')
    const sites = w.findAll('footer.foot .foot-sites a')
    expect(sites.map((a) => a.attributes('href'))).toEqual(SISTER_SITES.map((s) => s.url))
    expect(sites.map((a) => a.attributes('target'))).toEqual(['_blank', '_blank', '_blank'])
    expect(sites.map((a) => a.text())).toEqual(['AI加词背单词', '拼音学习机拼音点读、拼读、测验', '识字卡片2–4 岁看图听音认知卡片'])
    // 「开源」一句 + 三个动作：GitHub 源码是链接（新窗口），分享 / 联系站长是按钮
    expect(w.find('footer.foot .foot-open').text()).toContain('代码全部开源')
    const repo = w.find('footer.foot .foot-actions a')
    expect(repo.attributes('href')).toBe(REPO_URL)
    expect(repo.attributes('target')).toBe('_blank')
    // 「分享给朋友」：测试环境没有 navigator.share → 复制一段话并弹面板（jsdom 没有剪贴板，面板里写「把下面这段话发给朋友」）
    await w.find('footer.foot .share-btn').trigger('click')
    await flushPromises()
    const shareDialog = document.querySelector('[role="dialog"][aria-label="分享给朋友"]')
    expect(shareDialog?.querySelector('pre')?.textContent).toContain('同步练-对战版')
    expect(shareDialog?.querySelector('pre')?.textContent).toMatch(/https?:\/\//)
    ;(shareDialog?.querySelector('button.ghost') as HTMLButtonElement).click()
    await nextTick()
    expect(document.querySelector('[role="dialog"][aria-label="分享给朋友"]')).toBeNull()
    // 「联系站长」是按钮不是链接：点了弹面板，两张图并排——站长微信二维码、微信支付的赞助码，图下各一行小字；「知道了」关掉
    const contact = w.find('footer.foot .contact-btn')
    expect(contact.text()).toBe('联系站长')
    expect(document.querySelector('[role="dialog"] img')).toBeNull()
    await contact.trigger('click')
    const figs = [...document.querySelectorAll('[role="dialog"] figure')]
    expect(figs.map((f) => f.querySelector('img')?.getAttribute('src')?.replace(/^.*\//, ''))).toEqual(['wechat-qrcode.jpg', 'wechat-pay.jpg'])
    expect(figs.map((f) => f.querySelector('figcaption')?.textContent)).toEqual(['加站长微信', '支持赞助站长，继续优化本应用体验。'])
    ;(document.querySelector('[role="dialog"] button') as HTMLButtonElement).click()
    await nextTick()
    expect(document.querySelector('[role="dialog"] img')).toBeNull()
    w.unmount()

    const map = await mountAt(MAP)
    expect(map.findAll('h1')).toHaveLength(1)
    expect(document.title).toBe('一年级数学 · 同步练-对战版')
    map.unmount()
    const p = await mountAt(practice('s1-05-carry-add'))
    expect(document.title).toBe('9 加几 · 一年级数学 · 同步练-对战版')
    setLang('en')
    await flushPromises()
    expect(document.title).toBe('9 Plus a Number · Grade 1 Math · Chapter Practice · Battle')
    p.unmount()
  })

  it('知识点地图渲染出单元与知识点', async () => {
    const w = await mountAt(MAP)
    expect(shown(w)).toContain('9 加几')
    expect(shown(w)).toContain('上册')
    w.unmount()
  })

  it('数学的选年级页：一至五年级每一册单独一张卡（课本封面 + 「几年级 几册」），点哪一张就进那一册的地图；六年级占位（F1）', async () => {
    const w = await mountAt('/s/math')
    const vols = w.findAll('button.vol')
    expect(vols.map((v) => `${v.attributes('data-grade')}-${v.attributes('data-sem')}`)).toEqual(['g1-1', 'g1-2', 'g2-1', 'g2-2', 'g3-1', 'g3-2', 'g4-1', 'g4-2', 'g5-1', 'g5-2', 'g6-1', 'g6-2'])
    for (const v of vols) {
      const src = v.find('img.cover').attributes('src')!.replace(/^.*covers\//, 'covers/')
      expect(src).toBe(`covers/math-${v.attributes('data-grade')}-s${v.attributes('data-sem')}.webp`)
    }
    expect(shown(vols[3]!)).toContain('二年级')
    expect(shown(vols[3]!)).toContain('下册')
    expect(vols[3]!.find('img.cover').attributes('alt')).toContain('下册')
    // 数学一到六年级都上线了，没有「敬请期待」的卡（英语那一页才有）
    expect(w.findAll('button.card.soon')).toHaveLength(0)
    // 点二年级下册 → 地图直接是下册页签
    await vols[3]!.trigger('click')
    await until(() => router.currentRoute.value.name === 'topics')
    expect(router.currentRoute.value.path).toBe('/s/math/g/g2')
    expect(router.currentRoute.value.query.sem).toBe('2')
    w.unmount()
  })

  it('选年级页（英语）：三至六年级上下两册各一张封面卡；一、二年级是写明「人教版英语从三年级开始」的占位卡（R5）', async () => {
    const w = await mountAt('/s/english')
    const vols = w.findAll('button.vol')
    expect(vols.map((v) => `${v.attributes('data-grade')}-${v.attributes('data-sem')}`)).toEqual(['g3-1', 'g3-2', 'g4-1', 'g4-2', 'g5-1', 'g5-2', 'g6-1', 'g6-2'])
    expect(vols[0]!.find('img.cover').attributes('src')).toContain('covers/english-g3-s1.webp')
    expect(vols[3]!.find('img.cover').attributes('src')).toContain('covers/english-g4-s2.webp')
    expect(vols[7]!.find('img.cover').attributes('src')).toContain('covers/english-g6-s2.webp')
    const soon = w.findAll('button.card.soon')
    expect(soon.map((c) => c.attributes('data-grade'))).toEqual(['g1', 'g2'])
    expect(shown(soon[0]!)).toContain('人教版英语从三年级开始')
    expect(soon[0]!.classes()).toContain('noted')
    expect(shown(soon[1]!)).toContain('人教版英语从三年级开始')
    await vols[0]!.trigger('click')
    await until(() => router.currentRoute.value.name === 'topics')
    expect(router.currentRoute.value.path).toBe('/s/english/g/g3')
    w.unmount()
  })

  it('选年级页（道德与法治）：一至六年级上下两册各一张封面卡，没有占位卡（R4q–R4v）', async () => {
    const w = await mountAt('/s/morality')
    const vols = w.findAll('button.vol')
    expect(vols.map((v) => `${v.attributes('data-grade')}-${v.attributes('data-sem')}`)).toEqual(['g1-1', 'g1-2', 'g2-1', 'g2-2', 'g3-1', 'g3-2', 'g4-1', 'g4-2', 'g5-1', 'g5-2', 'g6-1', 'g6-2'])
    expect(vols[1]!.find('img.cover').attributes('src')).toContain('covers/morality-g1-s2.webp')
    expect(vols[3]!.find('img.cover').attributes('src')).toContain('covers/morality-g2-s2.webp')
    expect(vols[5]!.find('img.cover').attributes('src')).toContain('covers/morality-g3-s2.webp')
    expect(vols[7]!.find('img.cover').attributes('src')).toContain('covers/morality-g4-s2.webp')
    expect(vols[9]!.find('img.cover').attributes('src')).toContain('covers/morality-g5-s2.webp')
    expect(vols[11]!.find('img.cover').attributes('src')).toContain('covers/morality-g6-s2.webp')
    expect(w.findAll('button.card.soon')).toHaveLength(0)
    await vols[1]!.trigger('click')
    await until(() => router.currentRoute.value.name === 'topics')
    expect(router.currentRoute.value.path).toBe('/s/morality/g/g1')
    expect(router.currentRoute.value.query.sem).toBe('2')
    w.unmount()
  })

  it('选年级页：点上册的卡进上册的地图（地址不带 sem）', async () => {
    const w = await mountAt('/s/chinese')
    const vols = w.findAll('button.vol')
    expect(vols.map((v) => v.find('img.cover').attributes('src')!.replace(/^.*covers\//, 'covers/'))).toEqual([
      'covers/chinese-g1-s1.webp',
      'covers/chinese-g1-s2.webp',
      'covers/chinese-g2-s1.webp',
      'covers/chinese-g2-s2.webp',
      'covers/chinese-g3-s1.webp',
      'covers/chinese-g3-s2.webp',
      'covers/chinese-g4-s1.webp',
      'covers/chinese-g4-s2.webp',
      'covers/chinese-g5-s1.webp',
      'covers/chinese-g5-s2.webp',
      'covers/chinese-g6-s1.webp',
      'covers/chinese-g6-s2.webp',
    ])
    await vols[0]!.trigger('click')
    await until(() => router.currentRoute.value.name === 'topics')
    expect(router.currentRoute.value.path).toBe('/s/chinese/g/g1')
    expect(router.currentRoute.value.query.sem).toBeUndefined()
    w.unmount()
  })

  it('二年级数学地图：上册 6 个单元、下册 5 个单元，知识点都可点；综合与实践显示 ☆；练习页能渲染', async () => {
    const w = await mountAt('/s/math/g/g2')
    expect(shown(w)).toContain('1. 分类与整理')
    expect(shown(w)).toContain('☆ 校园小导游')
    expect(shown(w)).toContain('认识厘米和米')
    expect(shown(w)).toContain('1~6 的表内乘法')
    expect(shown(w)).not.toContain('万以内数的认识')
    expect(w.findAll('.unit')).toHaveLength(6)
    expect(w.findAll('.node.soon')).toHaveLength(0)
    const tab = w.findAll('button.tab').find((b) => b.text() === '下册')!
    await tab.trigger('click')
    await flushPromises()
    expect(shown(w)).toContain('☆ 时间在哪里')
    expect(shown(w)).toContain('万以内数的认识')
    expect(shown(w)).toContain('有余数的除法')
    expect(w.findAll('.unit')).toHaveLength(5)
    expect(w.findAll('.node.soon')).toHaveLength(0)
    w.unmount()

    const p = await mountAt('/s/math/g/g2/practice/m2s2-05-add')
    expect(shown(p)).toContain('加法')
    expect(p.find('.vertical').exists()).toBe(true)
    expect(p.findAll('button').length).toBeGreaterThan(0)
    expect(p.findAll('.dot')).toHaveLength(8)
    p.unmount()
  })

  it('一年级地图按新版教材：数学游戏显示 ☆，上册 6 个单元、下册 7 个单元', async () => {
    const w = await mountAt(MAP)
    expect(shown(w)).toContain('☆ 数学游戏')
    expect(shown(w)).toContain('1. 5 以内数的认识和加、减法')
    expect(w.findAll('.unit')).toHaveLength(6)
    const tab = w.findAll('button.tab').find((b) => b.text() === '下册')!
    await tab.trigger('click')
    await flushPromises()
    expect(shown(w)).toContain('☆ 欢乐购物街')
    expect(shown(w)).toContain('笔算加法')
    expect(w.findAll('.unit')).toHaveLength(7)
    w.unmount()
  })

  it('上册/下册用页签切换（只显示当前册的知识点）', async () => {
    const w = await mountAt(MAP)
    // 默认在上册：出现上册的「9 加几」，不出现下册的「十几减 9」
    expect(shown(w)).toContain('9 加几')
    expect(shown(w)).not.toContain('十几减 9')

    // 点「下册」页签
    const tab = w.findAll('button.tab').find((b) => b.text() === '下册')
    expect(tab).toBeTruthy()
    await tab!.trigger('click')
    await flushPromises()

    // 切到下册：出现「十几减 9」，不再出现上册的「9 加几」
    expect(shown(w)).toContain('十几减 9')
    expect(shown(w)).not.toContain('9 加几')
    w.unmount()
  })

  it('当前册记在地址里：切到下册地址带 ?sem=2，从下册的练习页 / 对战设置页返回还在下册（2026-09-22 用户报「不管从哪返回都回上册」）', async () => {
    const w = await mountAt(MAP)
    const tab = w.findAll('button.tab').find((b) => b.text() === '下册')!
    await tab.trigger('click')
    await flushPromises()
    expect(router.currentRoute.value.query.sem).toBe('2')
    expect(shown(w)).toContain('十几减 9')

    const tapNode = async (title: string): Promise<void> => {
      await w.findAll('.node-wrap').find((n) => shown(n).includes(title))!.find('.node-title').trigger('click')
      await flushPromises()
    }
    // 点下册的知识点 → 设置页选「自己练」开始 → 练习页的返回键 → 还是下册
    await tapNode('十几减 9')
    await until(() => router.currentRoute.value.name === 'battle-setup')
    await w.find('.mode[data-mode="practice"]').trigger('click')
    await w.find('.start-btn').trigger('click')
    await until(() => router.currentRoute.value.name === 'practice')
    expect(router.currentRoute.value.params.kpId).toBe('s2-02-borrow-sub')
    await w.find('.page-header .back').trigger('click')
    await until(() => router.currentRoute.value.name === 'topics')
    expect(router.currentRoute.value.query.sem).toBe('2')
    expect(shown(w)).toContain('十几减 9')
    expect(shown(w)).not.toContain('9 加几')

    // 设置页的返回键同样
    await tapNode('十几减 9')
    await until(() => router.currentRoute.value.name === 'battle-setup')
    await w.find('.page-header .back').trigger('click')
    await until(() => router.currentRoute.value.name === 'topics')
    expect(router.currentRoute.value.query.sem).toBe('2')
    expect(shown(w)).toContain('十几减 9')

    // 切回上册：地址不再带 sem；直接打开带 ?sem=2 的地址就是下册
    await w.findAll('button.tab').find((b) => b.text() === '上册')!.trigger('click')
    await flushPromises()
    expect(router.currentRoute.value.query.sem).toBeUndefined()
    expect(shown(w)).toContain('9 加几')
    await router.replace(`${MAP}?sem=2`)
    await flushPromises()
    expect(shown(w)).toContain('十几减 9')
    w.unmount()

    // 上册的知识点回来仍是上册
    const p = await mountAt(practice('s1-05-carry-add'))
    await p.find('.page-header .back').trigger('click')
    await until(() => router.currentRoute.value.name === 'topics')
    expect(router.currentRoute.value.query.sem).toBeUndefined()
    expect(shown(p)).toContain('9 加几')
    p.unmount()
  })

  it('练习页用真实题目渲染出作答按钮', async () => {
    const w = await mountAt(practice('s1-05-carry-add'))
    expect(shown(w)).toContain('9 加几')
    expect(w.findAll('button').length).toBeGreaterThan(0)
    w.unmount()
  })

  it('点知识点直接到「怎么练」（不弹选择面板，B26）：第一次默认选着「自己练」，点开始进练习页；下次进来默认选着上次开始时的那张卡（没有解锁；页签行没有对战开关）', async () => {
    const w = await mountAt(MAP)
    // 已去除解锁：地图上不再出现 🔒；也没有「⚔️ 对战」开关了（B26）
    expect(shown(w)).not.toContain('🔒')
    expect(w.find('.tab.battle').exists()).toBe(false)
    const nodes = w.findAll('button.node')
    expect(nodes.length).toBeGreaterThan(1)
    await nodes[1]!.trigger('click')
    await until(() => router.currentRoute.value.name === 'battle-setup')
    const kpId = String(router.currentRoute.value.params.kpId)
    expect(w.find('.entry-sheet').exists()).toBe(false)
    expect(shown(w)).toContain('怎么练')
    expect(w.findAll('.mode').map((m) => m.attributes('data-mode'))).toEqual(['practice', 'ai', 'duo', 'online'])
    expect(w.find('.mode.on').attributes('data-mode')).toBe('practice') // 第一次默认自己练
    expect(shown(w.find('.mode-desc'))).toContain('不用比快慢')
    await w.find('.start-btn').trigger('click')
    await until(() => router.currentRoute.value.name === 'practice')
    expect(router.currentRoute.value.params.kpId).toBe(kpId)
    expect(useBattleStore().prefs.mode).toBe('practice')
    w.unmount()
    // 上次开始时选的是两人一台：下次进来默认选着它
    localStorage.setItem('tongbulian:battle', JSON.stringify({ mode: 'duo' }))
    const w2 = await mountAt(`/battle/new/${kpId}`)
    await until(() => w2.find('.mode.on').exists())
    expect(w2.find('.mode.on').attributes('data-mode')).toBe('duo')
    w2.unmount()
  })

  it('点中/EN 开关后顶层选择页切到英文', async () => {
    const w = await mountAt('/')
    expect(shown(w)).toContain('同步练')
    expect(shown(w)).toContain('数学')

    // 点语言开关（中文时按钮显示 "EN"）
    const toggle = w.findAll('button').find((b) => b.text() === 'EN')
    expect(toggle).toBeTruthy()
    await toggle!.trigger('click')
    await flushPromises()

    // 品牌与学科名都变英文，且不再出现对应中文
    expect(shown(w)).toContain('Chapter Practice')
    expect(shown(w)).toContain('Math')
    expect(shown(w)).not.toContain('同步练')
    expect(shown(w)).not.toContain('数学')
    w.unmount()
  })

  it('点击知识节点下方状态即可手动切换已完成/未完成（无需做题）', async () => {
    const w = await mountAt(MAP)
    const badge = w.find('button.status')
    expect(badge.exists()).toBe(true)
    expect(badge.text()).toContain('未完成')

    await badge.trigger('click') // 手动标记完成
    await flushPromises()
    expect(w.find('button.status').text()).toContain('已完成')

    await w.find('button.status').trigger('click') // 再点切回未完成
    await flushPromises()
    expect(w.find('button.status').text()).toContain('未完成')
    w.unmount()
  })

  it('完成状态旁边有这一节的同步课视频链接（国家中小学智慧教育平台，新窗口打开）', async () => {
    const w = await mountAt(MAP)
    const wraps = w.findAll('.node-wrap').filter((n) => n.find('button.status').exists())
    expect(wraps.length).toBeGreaterThan(0)
    for (const n of wraps) {
      const a = n.find('.status-row a.video')
      expect(a.exists()).toBe(true)
      expect(a.attributes('href')).toMatch(/^https:\/\/basic\.smartedu\.cn\/syncClassroom\/classActivity\?activityId=/)
      expect(a.attributes('target')).toBe('_blank')
      expect(a.attributes('rel')).toContain('noopener')
      expect(a.text()).toContain('视频')
    }
    w.unmount()
  })

  it('平台上还没有这一节新教材同步课的挂替代视频：虚线框，精品课照写「视频」、旧教材的写「旧版」，提示里说明；新旧都没有的不显示', async () => {
    const w = await mountAt('/s/chinese/g/g3')
    await until(() => w.findAll('.status-row').length > 0)
    const link = (title: string) => w.findAll('.node-wrap').find((n) => n.find('.node-title').text() === title)!.find('a.video')
    const sync = link('花的学校')
    expect(sync.attributes('data-from')).toBe('sync')
    expect(sync.classes()).not.toContain('alt')
    const elite = link('语文园地二')
    expect(elite.attributes('data-from')).toBe('elite')
    expect(elite.classes()).toContain('alt')
    expect(elite.attributes('href')).toMatch(/^https:\/\/basic\.smartedu\.cn\/qualityCourse\?courseId=/)
    expect(elite.text()).toContain('视频')
    expect(elite.attributes('title')).toContain('精品课')
    const old = link('语文园地六')
    expect(old.attributes('data-from')).toBe('old')
    expect(old.classes()).toContain('alt')
    expect(old.attributes('href')).toMatch(/^https:\/\/basic\.smartedu\.cn\/syncClassroom\/classActivity\?activityId=/)
    expect(old.text()).toContain('旧版')
    expect(old.attributes('aria-label')).toContain('旧版教材')
    expect(link('语文园地八').exists()).toBe(false)
    w.unmount()
  })

  it('做完一整轮练习后，该知识点在地图上标记为「已完成」（不再有星星）', async () => {
    const pinia = createPinia()
    const kpId = 's1-05-carry-add'

    await router.replace(practice(kpId))
    await router.isReady()
    const w = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()

    // 逐题作答到结算：每题故意答错（-999 恒判错），走同步的「我知道了」分支，
    // 答错也算完成——验证「做完 = 已完成」不看正确率。
    for (let i = 0; i < 8; i++) {
      w.findComponent(AnswerPanel).vm.$emit('answer', -999)
      await flushPromises()
      const gotit = w.findAll('button').find((b) => shown(b) === '我知道了')
      expect(gotit, `第 ${i + 1} 题应出现「我知道了」`).toBeTruthy()
      await gotit!.trigger('click')
      await flushPromises()
    }
    expect(shown(w)).toContain('闯关完成') // 结算页
    expect(w.findAll('.dot.wrong')).toHaveLength(8) // 全答错：进度点全红
    expect(w.findAll('.dot.right')).toHaveLength(0)
    w.unmount()

    // 复用同一 pinia 回地图：该知识点显示「已完成」与这一轮的统计（8 题全错），已完成的不再有进度条
    await router.replace(MAP)
    const map = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()
    expect(shown(map)).toContain('已完成')
    const stats = map.find('.stats')
    expect(stats.exists()).toBe(true)
    expect(stats.find('.stat.total').text()).toBe('8 题')
    expect(stats.find('.stat.right').text()).toBe('对 0')
    expect(stats.find('.stat.wrong').text()).toBe('错 8')
    // 没做过的知识点不显示统计；做完的那个不再显示进度条（未完成的都有）
    expect(map.findAll('.stats')).toHaveLength(1)
    expect(map.findAll('.node-wrap').filter((n) => n.find('.round').exists() && n.find('.status.done').exists())).toHaveLength(0)
    expect(shown(map)).not.toContain('★') // 没有星级；单元标题前的「☆」是教材里综合与实践的记号，不是星级
    map.unmount()

    // 做满一轮后再进：开新的一轮，从第 1 题开始、统计重新计
    await router.replace(practice(kpId))
    const again = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()
    expect(again.findAll('.dot.right, .dot.wrong')).toHaveLength(0)
    expect(again.findAll('.dot.now')).toHaveLength(1)
    again.unmount()
    await router.replace(MAP)
    const map2 = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()
    expect(map2.findAll('.stats')).toHaveLength(0) // 新一轮还没答题，统计不显示
    expect(shown(map2)).toContain('已完成') // 已完成不因为新开一轮而丢
    map2.unmount()
  })

  it('结算页三个按钮（F7）：下一章进本册下一个知识点的练习、不练了回地图', async () => {
    const pinia = createPinia()
    const kpId = 's1-04-simple-addsub'
    await router.replace(practice(kpId))
    await router.isReady()
    const w = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()
    for (let i = 0; i < 8; i++) {
      w.findComponent(AnswerPanel).vm.$emit('answer', -999)
      await flushPromises()
      await w.findAll('button').find((b) => shown(b) === '我知道了')!.trigger('click')
      await flushPromises()
    }
    expect(shown(w.find('.summary .next-hint'))).toBe('下一章：9 加几')
    expect(w.findAll('.summary .actions .big-btn').map((b) => shown(b).trim())).toEqual(['下一章 ▶', '再练一次', '不练了'])
    await w.find('.summary .next-btn').trigger('click')
    await flushPromises()
    await flushPromises()
    expect(router.currentRoute.value.path).toBe(practice(nextKp(kpId)!))
    expect(shown(w.find('.page-header .title'))).toContain('9 加几')
    expect(w.findAll('.dot.now')).toHaveLength(1)
    w.unmount()

    // 本册最后一个（上册是「5、4、3、2 加几」）：没有下一章；「不练了」回这个知识点所在的地图
    await router.replace(practice('s1-05-add-5432'))
    const last = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()
    for (let i = 0; i < 8; i++) {
      last.findComponent(AnswerPanel).vm.$emit('answer', -999)
      await flushPromises()
      await last.findAll('button').find((b) => shown(b) === '我知道了')!.trigger('click')
      await flushPromises()
    }
    expect(last.find('.summary .next-btn').exists()).toBe(false)
    expect(shown(last.find('.summary .next-hint'))).toBe('这一册都练完啦！')
    await last.find('.summary .quit-btn').trigger('click')
    // 地图页是按需加载的：多等几轮
    for (let i = 0; i < 50 && router.currentRoute.value.path !== MAP; i++) {
      await flushPromises()
      await new Promise((r) => setTimeout(r, 10))
    }
    expect(router.currentRoute.value.path).toBe(MAP)
    last.unmount()
  })

  it('答案填在题目里（U5）：竖式题按的数字写在「?」和横线下面，键盘没有显示框；答错后空里是绿色的正确答案', async () => {
    const kpId = 's2-05-written-sub'
    let seed = 1
    while (!hasBlank(buildSession(kpId, 8, { seed })[0]!)) seed++
    const q = buildSession(kpId, 8, { seed })[0]!
    const answer = q.answer.kind === 'number' ? q.answer.value : NaN
    localStorage.setItem('tongbulian:v1', JSON.stringify({ version: 2, progress: { completed: {}, rounds: { [kpId]: { seed, results: [] } } }, settings: { soundEnabled: true, lang: 'zh' } }))
    const w = await mountAt(practice(kpId))
    expect(w.find('.numpad .display').exists()).toBe(false)
    expect(w.find('.question .fill-slot').text()).toBe('?')
    const key = (t: string) => w.findAll('.numpad .key').find((k) => k.text() === t)!
    const wrong = String(answer + 1)
    for (const d of wrong) await key(d).trigger('click')
    expect(w.find('.question .fill-slot').text()).toBe(wrong)
    expect(w.findAll('.question .vertical .answer .typed').map((c) => c.text()).join('')).toBe(wrong)
    await key('✓').trigger('click')
    await flushPromises()
    expect(w.find('.question .fill-slot.done').text()).toBe(String(answer))
    expect(w.find('.question .vertical .answer.done').exists()).toBe(true)
    expect(w.findAll('.question .vertical .answer .typed').map((c) => c.text()).join('')).toBe(String(answer))
    // 下一题：空又是「?」
    await w.findAll('button').find((b) => shown(b) === '我知道了')!.trigger('click')
    await flushPromises()
    if (hasBlank(buildSession(kpId, 8, { seed })[1]!)) expect(w.find('.question .fill-slot').text()).toBe('?')
    w.unmount()
  })

  it('无效的学科 / 年级 / 知识点地址都会被送回上一级或顶层', async () => {
    let w = await mountAt('/s/nope')
    expect(router.currentRoute.value.path).toBe('/')
    w.unmount()

    w = await mountAt('/s/math/g/g9')
    expect(router.currentRoute.value.path).toBe('/')
    w.unmount()

    w = await mountAt(practice('nope'))
    expect(router.currentRoute.value.path).toBe(MAP)
    w.unmount()
  })

  it('练习页题目可点读（第一行开头有喇叭）；顶部栏的声音开关会持久化', async () => {
    const w = await mountAt(practice('s1-05-carry-add'))
    expect(w.find('.question[role="button"]').exists()).toBe(true)
    expect(w.find('.question .speaker').exists()).toBe(true)
    const sound = w.find('button.sound')
    expect(sound.attributes('aria-pressed')).toBe('true')
    expect(sound.attributes('aria-label')).toBe('声音：开')
    await sound.trigger('click')
    await flushPromises()
    expect(sound.attributes('aria-pressed')).toBe('false')
    expect(sound.attributes('aria-label')).toBe('声音：关')
    expect(JSON.parse(localStorage.getItem('tongbulian:v1')!).settings.soundEnabled).toBe(false)
    w.unmount()
  })

  it('做到一半退出：地图上显示进度条，再进来从断点接着做同一组题', async () => {
    const pinia = createPinia()
    const kpId = 's1-00-count'
    await router.replace(practice(kpId))
    await router.isReady()
    let w = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()
    const firstIds = w.findAll('.dot').length // 8 个进度点
    expect(firstIds).toBe(8)
    // 答 3 题：错、错、对（答对的走 1.4 秒计时器，用假时钟推进）
    const wrongOnce = async () => {
      w.findComponent(AnswerPanel).vm.$emit('answer', -999)
      await flushPromises()
      await w.findAll('button').find((b) => shown(b) === '我知道了')!.trigger('click')
      await flushPromises()
    }
    await wrongOnce()
    await wrongOnce()
    vi.useFakeTimers()
    const q3 = w.findComponent(AnswerPanel).props('question')
    w.findComponent(AnswerPanel).vm.$emit('answer', q3.answer.kind === 'number' ? q3.answer.value : q3.answer.choiceId)
    await flushPromises()
    vi.advanceTimersByTime(1500)
    vi.useRealTimers()
    await flushPromises()
    const dots = w.findAll('.dot')
    expect(dots.map((d) => d.classes().filter((c) => c !== 'dot').join())).toEqual([
      'wrong', 'wrong', 'right', 'now', '', '', '', '',
    ])
    w.unmount()

    // 地图：该节点未完成，进度条前三格红红绿、统计是这一轮的 3 题；没开始的节点全灰、无统计
    await router.replace(MAP)
    const map = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()
    const bars = map.findAll('.round')
    expect(bars.length).toBeGreaterThan(1)
    expect(bars[0]!.findAll('.seg').map((s) => s.classes().filter((c) => c !== 'seg').join())).toEqual([
      'wrong', 'wrong', 'right', '', '', '', '', '',
    ])
    expect(bars[1]!.findAll('.seg.right, .seg.wrong')).toHaveLength(0)
    expect(map.find('.stats .stat.total').text()).toBe('3 题')
    expect(map.find('.stats .stat.right').text()).toBe('对 1')
    expect(map.find('.stats .stat.wrong').text()).toBe('错 2')
    expect(map.findAll('.stats')).toHaveLength(1)
    map.unmount()

    // 再进练习页：从第 4 题接着做，前 3 个点的颜色恢复
    await router.replace(practice(kpId))
    w = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()
    expect(w.findAll('.dot').slice(0, 4).map((d) => d.classes().filter((c) => c !== 'dot').join())).toEqual([
      'wrong', 'wrong', 'right', 'now',
    ])
    w.unmount()
  })

  it('首页顶部的安装提示条（F16）：拿到安装事件才显示「安装」，关掉后 3 天内不再出现、写进单独的 key', async () => {
    const pinia = createPinia()
    await router.replace('/')
    await router.isReady()
    let w = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    await flushPromises()
    // 测试环境不是触屏、也没有安装事件：默认不显示
    const store = useInstallStore(pinia)
    expect(w.find('.install').exists()).toBe(false)

    // 模拟 Chrome 发来的 beforeinstallprompt：出现提示条，主按钮是「安装」
    let prompted = 0
    const fakePrompt = Object.assign(new Event('beforeinstallprompt'), {
      prompt: async () => {
        prompted += 1
      },
      userChoice: Promise.resolve({ outcome: 'dismissed' as const }),
    })
    store.$patch({ prompt: fakePrompt })
    await flushPromises()
    expect(w.find('.install').exists()).toBe(true)
    expect(shown(w)).toContain('安装 同步练')
    expect(w.find('.install-btn').text()).toBe('安装')

    // 点「安装」→ 调了系统框；用户拒绝 → 当关掉，3 天内不再出现
    await w.find('.install-btn').trigger('click')
    await flushPromises()
    await flushPromises()
    expect(prompted).toBe(1)
    expect(w.find('.install').exists()).toBe(false)
    const until = JSON.parse(localStorage.getItem('tongbulian:install')!).until as number
    expect(until - Date.now()).toBeGreaterThan(3 * 24 * 3600 * 1000 - 5000)
    expect(until - Date.now()).toBeLessThanOrEqual(3 * 24 * 3600 * 1000)
    w.unmount()

    // 静默期内再拿到事件也不出现
    w = mount(App, { global: { plugins: [router, pinia] } })
    await flushPromises()
    store.$patch({ prompt: fakePrompt })
    await flushPromises()
    expect(w.find('.install').exists()).toBe(false)
    w.unmount()
  })

  it('英文模式下练习页题目用英文渲染', async () => {
    // 先在顶层切到英文（写入持久化），再进入练习页
    const home = await mountAt('/')
    await home.findAll('button').find((b) => b.text() === 'EN')!.trigger('click')
    await flushPromises()
    home.unmount()

    const w = await mountAt(practice('s1-03-solid-shapes'))
    expect(shown(w)).toContain('Solid Shapes')
    // 该知识点题干为「这是什么图形？/数一数，有几个X？」——英文下不应出现中文题干
    expect(shown(w)).not.toContain('这是什么图形')
    expect(shown(w)).not.toContain('数一数')
    w.unmount()
  })
})

describe('对战模式（§8，第 1 阶段：单设备）', () => {
  const BATTLE_KEY = 'tongbulian:battle'
  const KP = 's1-05-carry-add'

  /** 竞技场与皮肤组件都是按需加载的，多刷几轮 */
  async function settle(): Promise<void> {
    for (let i = 0; i < 5; i++) await flushPromises()
  }
  /** 等到条件成立（路由跳转要等懒加载的视图），最多刷 200 轮 */
  async function until(pred: () => boolean): Promise<void> {
    for (let i = 0; i < 200 && !pred(); i++) await flushPromises()
    expect(pred()).toBe(true)
    await settle()
  }
  const pathIs = (path: string) => () => router.currentRoute.value.path === path
  function fakeTimers(): void {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
  }
  function correctOf(q: { answer: { kind: string; value?: number; choiceId?: string } }): number | string {
    return q.answer.kind === 'number' ? q.answer.value! : q.answer.choiceId!
  }

  afterEach(() => {
    vi.useRealTimers()
  })

  it('地图上点知识点 → 设置页只有四张卡和开始；⚙️ 配置里才有快慢 / 选游戏 / 名字；点开始不问名字直接进竞技场，名字是随机到的小动物（无全局顶栏；设置页标题「练习」、问「怎么练？」）', async () => {
    const w = await mountAt(MAP)
    await w.find('.node.open').trigger('click')
    await until(pathIs('/battle/new/s1-00-count'))
    expect(shown(w.find('.page-header'))).toContain('练习')
    expect(shown(w.find('.page-header'))).not.toContain('对战')
    expect(shown(w)).toContain('怎么练？')
    expect(document.title).toMatch(/^练习 · /)
    // 页面默认不问名字、不展示机器人快慢 / 选游戏 / 名字
    expect(w.find('.sheet').exists()).toBe(false)
    expect(shown(w)).not.toContain('机器人快慢')
    expect(w.find('.skins').exists()).toBe(false)
    expect(w.find('.name-chip').exists()).toBe(false)
    // 四张「怎么练」卡各有一幅示意图（B27），自己练在第一张：自己练一台竖着的手机，打机器人 / 两人一台一台横着的，各用各的两台；只有打机器人那张画机器人、只有自己练画书
    const pics = w.findAll('.mode .mode-pic')
    expect(pics.length).toBe(4)
    expect(pics.map((p) => p.findAll('.phone').length)).toEqual([1, 1, 1, 2])
    expect(pics.map((p) => p.find('.robot').exists())).toEqual([false, true, false, false])
    expect(pics.map((p) => p.find('.book').exists())).toEqual([true, false, false, false])
    expect(pics.map((p) => p.findAll('.person').length)).toEqual([1, 1, 2, 2])
    // ⚙️ 配置：机器人快慢默认中、选游戏默认高亮按章节排到的那个（没有「按章节」这张卡）、名字
    await w.find('.config-btn').trigger('click')
    expect(shown(w.find('.config'))).toContain('机器人快慢')
    expect(shown(w.find('.config .level.on'))).toContain('跟着你') // 默认「跟着你」（B60）
    expect(w.findAll('.config .level')).toHaveLength(4)
    const tiles = w.findAll('.config .skins .tile')
    expect(tiles.some((t) => shown(t).includes('按章节'))).toBe(false) // 没有「按章节」这张卡
    expect(tiles).toHaveLength(SKINS.length + 1) // 🎲 随机 + 每种游戏
    const onIndex = tiles.findIndex((t) => t.classes('on'))
    expect(SKINS[onIndex - 1]!.id).toBe(chapterSkin('s1-00-count'))
    expect(shown(w.find('.config'))).toContain('我的名字')
    // 名字那一格显示现在随机到的名字与小动物，带 🎲（B17）
    const ids = useBattleStore().identities()
    expect(shown(w.find('.config .name-chip.red .nm'))).toBe(`${avatarEmoji(ids.me.avatar)}${ids.me.name}`)
    expect(w.find('.config .name-chip.red .dice').exists()).toBe(true)
    expect(ids.me.avatar).not.toBe(ids.right.avatar)
    const other = SKINS.find((sk) => sk.id !== chapterSkin('s1-00-count'))!
    await tiles[SKINS.indexOf(other) + 1]!.trigger('click') // 换一种，只算这一次
    await w.find('.config .done').trigger('click')
    expect(w.find('.config').exists()).toBe(false)
    const store = useBattleStore()
    expect(JSON.parse(localStorage.getItem(BATTLE_KEY) ?? '{}').skin).toBeUndefined() // 不记偏好
    // 选打机器人（默认选着的是自己练）点开始：不问名字，直接进竞技场；名字与小动物是随机点选的（B17），不记进偏好
    await w.find('.mode[data-mode="ai"]').trigger('click')
    await w.find('.start-btn').trigger('click')
    await until(pathIs('/battle/local/s1-00-count'))
    expect(w.find('.sheet').exists()).toBe(false)
    expect(store.state!.players[0]).toMatchObject({ name: ids.me.name, avatar: ids.me.avatar })
    expect(JSON.parse(localStorage.getItem(BATTLE_KEY)!).names.me).toBe('')
    expect(router.currentRoute.value.query.mode).toBe('ai')
    expect(w.find('.app-header').exists()).toBe(false)
    expect(w.find('.arena').exists()).toBe(true)
    expect(w.find('.countdown').exists()).toBe(true)
    expect(store.state!.skin).toBe(other.id)
    // 下次进设置页又回到按章节排到的游戏
    await router.push('/battle/new/s1-00-count')
    await until(pathIs('/battle/new/s1-00-count'))
    await w.find('.config-btn').trigger('click')
    const again = w.findAll('.config .skins .tile')
    expect(SKINS[again.findIndex((t) => t.classes('on')) - 1]!.id).toBe(chapterSkin('s1-00-count'))
    w.unmount()
  })

  it('手机竖着拿：竞技场自己转成横的（B30）——根上 rotated 类 + 旋转的内联样式、按转过来的高度算紧凑版；「请把手机横过来」画在 body 上、到时消失；视口真转成横的就撤掉旋转', async () => {
    fakeTimers()
    const size = (width: number, height: number): void => {
      window.innerWidth = width
      window.innerHeight = height
      window.dispatchEvent(new Event('resize'))
    }
    try {
      size(390, 844)
      const w = await mountAt(`/battle/local/${KP}?mode=ai`)
      await settle()
      const arena = w.find('.arena')
      expect(arena.classes()).toEqual(expect.arrayContaining(['rotated', 'compact']))
      expect(arena.attributes('style')).toContain('rotate(90deg) translateY(-100%)')
      expect(arena.attributes('style')).toContain('position: fixed')
      expect(document.body.querySelector('.rotate')).not.toBeNull()
      vi.advanceTimersByTime(ROTATE_HINT_MS)
      await settle()
      expect(document.body.querySelector('.rotate')).toBeNull()
      // 系统真把视口转成横的（Safari 没锁方向）：撤掉旋转，还是紧凑版
      size(844, 390)
      await settle()
      expect(w.find('.arena').classes()).not.toContain('rotated')
      expect(w.find('.arena').attributes('style') ?? '').not.toContain('rotate(')
      expect(w.find('.arena').classes()).toContain('compact')
      // 又竖回来：再转、再提醒一次
      size(390, 844)
      await settle()
      expect(w.find('.arena').classes()).toContain('rotated')
      expect(document.body.querySelector('.rotate')).not.toBeNull()
      // iPad：既不转也不紧凑
      size(1024, 768)
      await settle()
      expect(w.find('.arena').classes()).not.toContain('rotated')
      expect(w.find('.arena').classes()).not.toContain('compact')
      expect(document.body.querySelector('.rotate')).toBeNull()
      w.unmount()
    } finally {
      size(1024, 768)
    }
  })

  it('打机器人打完：结果页「下一章」→ 同样的人换到本册下一个知识点接着打（竞技场不重挂、地址跟着换、游戏按那一章排定）；「不玩了」回地图', async () => {
    fakeTimers()
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ names: { me: '小兔', left: '', right: '' } }))
    // 上册倒数第二个知识点（「8、7、6 加几」），下一章是上册最后一个「5、4、3、2 加几」
    const FIRST = 's1-05-add-876'
    const LAST = 's1-05-add-5432'
    const w = await mountAt(`/battle/local/${FIRST}?mode=ai`)
    await settle()
    const store = useBattleStore()
    expect(store.state?.kpId).toBe(FIRST)
    store.beginPlay()
    await settle()
    const arenaEl = w.find('.arena').element
    for (let i = 0; i < 8; i++) {
      store.submit('left', correctOf(store.questionOf(store.state!.players[0]!)))
      vi.advanceTimersByTime(1500)
    }
    await settle()
    expect(store.state!.phase).toBe('ended')
    vi.advanceTimersByTime(3100)
    await settle()
    expect(w.find('.result').exists()).toBe(true)
    expect(w.findAll('.result .big-btn')).toHaveLength(3) // 下一章 / 再来一局 / 不玩了，与房间里一样
    expect(shown(w.find('.result'))).not.toContain('换个游戏')
    expect(shown(w.find('.result .next-hint'))).toContain(ui(`kp.${LAST}`))
    await w.find('.result .next-btn').trigger('click')
    await until(pathIs(`/battle/local/${LAST}`))
    expect(router.currentRoute.value.query.mode).toBe('ai')
    expect(store.state?.kpId).toBe(LAST)
    expect(store.state?.phase).toBe('countdown')
    expect(store.state?.skin).toBe(chapterSkin(LAST))
    expect(store.state?.players.map((p) => [p.name, p.kind])).toEqual([
      ['小兔', 'human'],
      ['', 'ai'],
    ])
    expect(w.find('.arena').element).toBe(arenaEl) // 没重挂载：全屏、游戏宿主都还在
    expect(w.find('.result').exists()).toBe(false)
    expect(w.find('.countdown').exists()).toBe(true)
    // 打到底：最后一个知识点没有「下一章」，「不玩了」回地图
    store.beginPlay()
    await settle()
    for (let i = 0; i < 8; i++) {
      store.submit('left', correctOf(store.questionOf(store.state!.players[0]!)))
      vi.advanceTimersByTime(1500)
    }
    await settle()
    vi.advanceTimersByTime(3100)
    await settle()
    expect(w.find('.result .next-btn').exists()).toBe(false)
    expect(shown(w.find('.result .next-hint'))).toContain('打完啦')
    await w.find('.result .quit-btn').trigger('click')
    await until(pathIs(MAP))
    expect(store.state).toBeNull()
    w.unmount()
  })

  it('两人同屏：左右各一个可操作的区域，红队答对 8 题出结果页，「再来一局」重新倒数', async () => {
    fakeTimers()
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ names: { me: '小兔', left: '', right: '小虎' }, skin: 'tug' }))
    const w = await mountAt(`/battle/local/${KP}?mode=duo`)
    await settle()
    const store = useBattleStore()
    expect(store.state?.phase).toBe('countdown')
    store.beginPlay()
    await settle()
    expect(w.findAll('.team')).toHaveLength(2)
    expect(w.findAll('.row.operable')).toHaveLength(2)
    expect(w.findAll('.mask')).toHaveLength(0) // 两边都是自己：不盖遮罩、不标「我」
    expect(w.findAll('.me-tag')).toHaveLength(0)
    // 名字前带小动物（B66）：没选的是随机到的，两边不一样（B17）
    const [redP, blueP] = store.state!.players
    expect(redP!.avatar).not.toBe(blueP!.avatar)
    expect(w.find('.team.red .team-name').text()).toBe(`${avatarEmoji(redP!.avatar)}小兔`)
    expect(w.find('.team.blue .team-name').text()).toBe(`${avatarEmoji(blueP!.avatar)}小虎`)
    expect(w.find(`.strip.${skinById(chapterSkin(KP))!.slot}`).exists()).toBe(true) // 游戏按章节排定

    // 第一题从界面上答：数字键盘按数字再 ✓，选择题点正确的那张卡
    const left = store.state!.players[0]!
    const q = store.questionOf(left)
    const ans = q.answer
    const redRow = w.find('.team.red .row.operable')
    if (ans.kind === 'number') {
      for (const d of String(ans.value)) {
        await redRow.findAll('.key').find((k) => k.text() === d)!.trigger('click')
      }
      await redRow.find('.key.ok').trigger('click')
    } else {
      const i = q.choices!.findIndex((c) => c.id === ans.choiceId)
      await redRow.findAll('.cards .card')[i]!.trigger('click')
    }
    await flushPromises()
    expect(store.state!.score.red).toBe(1)
    expect(w.find('.team.red .score').text()).toBe('1')
    expect(w.find('.team.red .feedback.right').exists()).toBe(true)
    vi.advanceTimersByTime(700)
    await flushPromises()
    expect(w.find('.team.red .feedback').exists()).toBe(false)

    for (let i = 1; i < 8; i++) {
      store.submit('left', correctOf(store.questionOf(store.state!.players[0]!)))
      // 连对 3 / 5 题、到 7 分会弹提示（B5a），反馈窗口延长到 1.4 秒
      vi.advanceTimersByTime(1500)
    }
    await settle()
    expect(store.state!.phase).toBe('ended')
    expect(w.find('.result').exists()).toBe(false) // 先播胜利动画
    vi.advanceTimersByTime(3100)
    await settle()
    expect(w.find('.result').exists()).toBe(true)
    expect(shown(w)).toContain('红队获胜')
    expect(shown(w)).toContain('差一点点')
    expect(w.find('.result .score').text().replace(/\s/g, '')).toBe('8:0')

    await w.findAll('.result .big-btn')[0]!.trigger('click') // 再来一局
    await settle()
    expect(store.state!.phase).toBe('countdown')
    expect(store.state!.score).toEqual({ red: 0, blue: 0 })
    expect(w.find('.countdown').exists()).toBe(true)
    w.unmount()
    expect(store.state).toBeNull()
  })

  it('打机器人：只有左边可操作，机器人那行是「作答显示」；退出要确认后回地图', async () => {
    fakeTimers()
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ names: { me: '小兔', left: '', right: '' }, skin: 'rocket' }))
    const w = await mountAt(`/battle/local/${KP}?mode=ai`)
    await settle()
    const store = useBattleStore()
    store.beginPlay()
    await settle()
    expect(w.findAll('.row.operable')).toHaveLength(1)
    expect(shown(w.find('.team.red .me-tag'))).toBe('我')
    expect(w.find('.team.red .mask').exists()).toBe(false)
    expect(shown(w.find('.team.blue .mask'))).toContain('对方')
    expect(w.find('.watching').exists()).toBe(false)
    expect(shown(w.find('.team.blue .team-name'))).toBe('机器人')
    expect(w.find('.team.blue .watch').exists()).toBe(true)
    expect(shown(w.find('.team.blue'))).toContain('想一想')
    expect(w.find(`.strip.${skinById(chapterSkin(KP))!.slot}`).exists()).toBe(true)

    await w.find('.bar-btn').trigger('click')
    expect(shown(w)).toContain('要退出比赛吗')
    await w.findAll('.confirm .big-btn')[1]!.trigger('click')
    await until(pathIs(MAP))
    expect(store.state).toBeNull()
    w.unmount()
  })

  it('练习页页头没有 ⚔️ 了（入口只在地图的选择面板）；没有名字时直接打开竞技场地址也直接开一局（随机的名字，左右不一样）', async () => {
    const w = await mountAt(practice(KP))
    expect(w.find('.battle-btn').exists()).toBe(false)
    w.unmount()

    const w2 = await mountAt(`/battle/local/${KP}?mode=duo`)
    await flushPromises()
    expect(router.currentRoute.value.path).toBe(`/battle/local/${KP}`)
    const store = useBattleStore()
    const [l, r] = store.state!.players
    expect(l!.name).toBeTruthy()
    expect(r!.name).toBeTruthy()
    expect(l!.name).not.toBe(r!.name)
    expect(l!.avatar).not.toBe(r!.avatar)
    expect(w2.find('.team.red .team-name').text()).toBe(`${avatarEmoji(l!.avatar)}${l!.name}`)
    w2.unmount()
  })
})

describe('对战模式（§8，第 2 阶段：多设备房间）', () => {
  const BATTLE_KEY = 'tongbulian:battle'
  /** 结果页「下一章」还有下一个的知识点（上册最后一个是 s1-05-add-5432，nextKp 给 null） */
  const KP = 's1-04-simple-addsub'
  const CODE = 'ABC234'
  let seedN = 0
  const seeds = (): number => ++seedN

  async function settle(): Promise<void> {
    for (let i = 0; i < 5; i++) await flushPromises()
  }
  async function until(pred: () => boolean): Promise<void> {
    for (let i = 0; i < 200 && !pred(); i++) await flushPromises()
    expect(pred()).toBe(true)
    await settle()
  }
  const pathIs = (path: string) => () => router.currentRoute.value.path === path

  afterEach(() => {
    vi.useRealTimers()
    FakeWs.reset()
  })

  it('设置页「各用各的」→ 建房间 → 只有三个二维码（红队 / 蓝队 / 观战 + 链接 + 复制 + 一句说明）→ 两队都有人后服务器自动开始 → 建房的设备只观战 → 结果页三个键「下一章」「再来一局」「不玩了」没有「换个游戏」→ 下一章同一房间换成本册下一个知识点 → 有人点不玩了大家回地图', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ names: { me: '小兔', left: '', right: '' } }))
    const w = await mountAt(`/battle/new/${KP}`)
    const room = useRoomStore()
    const battle = useBattleStore()
    room.useFactory((url) => new FakeWs(url))
    const me = battle.prefs.clientId
    const online = w.find('.mode[data-mode="online"]')
    expect(online.attributes('disabled')).toBeUndefined()
    await online.trigger('click')
    expect(shown(w.find('.start-btn'))).toContain('建房间')
    expect(w.find('.setup .join').exists()).toBe(false) // 没有「输入房间号加入」（顶栏的「加入对战」不算）
    await w.find('.start-btn').trigger('click')
    const ws = FakeWs.last()
    ws.open()
    expect(ws.msgs.map((m) => m.type)).toEqual(['hello', 'create'])
    expect(ws.msgs[1]).toMatchObject({ type: 'create', kpId: KP, skin: chapterSkin(KP) })

    let r: Room = createRoom({ code: CODE, kpId: KP, skin: 'race', host: { clientId: me, name: '小兔' }, version: 'v1', now: 1000 })
    const push = (): void => ws.receive({ type: 'state', room: snapshot(r), you: me, now: 5000 })
    const applyAndPush = (from: string, msg: Parameters<typeof apply>[2], now: number): void => {
      const res = apply(r, from, msg, now, seeds)
      r = res.room
      for (const e of res.effects) if (e.type === 'event') ws.receive({ type: 'event', e: e.e })
      push()
    }
    push()
    await until(pathIs(`/battle/${CODE}`))
    expect(document.title).toContain(CODE)
    // 二维码页：三张卡各有链接与复制，一句说明；没有名单、开始键、更多
    expect(w.find('.codes-page').exists()).toBe(true)
    const cards = w.findAll('.code-card')
    expect(cards).toHaveLength(3)
    expect(cards[0]!.find('.url').text()).toContain(`#/battle/${CODE}?t=red`)
    expect(cards[1]!.find('.url').text()).toContain(`#/battle/${CODE}?t=blue`)
    expect(cards[2]!.find('.url').text()).toContain(`#/battle/${CODE}?t=watch`)
    expect(cards.every((c) => c.find('.chip').exists())).toBe(true)
    // 每张卡的链接下面写着 6 位数字口令（B19），三位一组
    expect(cards[0]!.find('.pass b').text()).toBe(`${r.passcodes.red.slice(0, 3)} ${r.passcodes.red.slice(3)}`)
    expect(cards[1]!.find('.pass b').text().replace(/\s/g, '')).toBe(r.passcodes.blue)
    expect(cards[2]!.find('.pass b').text().replace(/\s/g, '')).toBe(r.passcodes.watch)
    expect(shown(w)).toContain('扫码进入')
    expect(shown(w.find('.code-card.red .who'))).toContain('等待扫码')
    expect(w.find('.start-btn').exists()).toBe(false)
    expect(w.find('.more-toggle').exists()).toBe(false)
    expect(w.find('.skins').exists()).toBe(false)

    expect(w.find('.chip.enter').exists()).toBe(false) // 还没人进来：没有「以 X 队进入」
    expect(w.find('.enter-hint').exists()).toBe(false)
    expect(shown(w.find('.code-card.red .chip.copy'))).toContain('复制链接')
    const redHtml = w.find('.code-card.red').html()
    expect(redHtml.indexOf('class="pass"')).toBeLessThan(redHtml.indexOf('qr-wrap')) // 口令在二维码上方
    // 红队扫码进来：码下面写谁进了；蓝队还没人，不开始；蓝队卡与观战卡出现进入键、红队卡没有、说明写红队已进入
    r = join(r, { clientId: 'rrrrrr', name: '小猫', t: 'red', version: 'v1' }, 2500).room
    push()
    await settle()
    expect(shown(w.find('.code-card.red .who'))).toContain('小猫')
    expect(w.find('.code-card.red .chip.enter').exists()).toBe(false)
    expect(shown(w.find('.code-card.blue .chip.enter'))).toContain('以蓝队进入')
    expect(shown(w.find('.code-card.watch .chip.enter'))).toContain('以观战方进入')
    expect(shown(w.find('.enter-hint'))).toContain('红队已进入')
    // 以观战方进入：到连接状态窗口（自己仍是观战），「显示二维码」回来
    await w.find('.code-card.watch .chip.enter').trigger('click')
    expect(w.find('.codes-page').exists()).toBe(false)
    expect(w.find('.wait').exists()).toBe(true)
    expect(shown(w.find('.sides li.red'))).toContain('小猫')
    await w.find('.wait .chip.codes-btn').trigger('click')
    expect(w.find('.codes-page').exists()).toBe(true)
    expect(autoStart(r, 2600, seeds).room).toBe(r)
    expect(w.find('.arena').exists()).toBe(false)
    // 蓝队进来：服务器自动开始
    r = join(r, { clientId: 'bbbbbb', name: '小虎', t: 'blue', version: 'v1' }, 2700).room
    const auto = autoStart(r, 3000, seeds)
    expect(auto.room.match?.phase).toBe('countdown')
    r = auto.room
    for (const e of auto.effects) if (e.type === 'event') ws.receive({ type: 'event', e: e.e })
    push()
    await settle()
    expect(w.find('.app-header').exists()).toBe(false)
    expect(w.find('.arena').exists()).toBe(true)
    expect(w.find('.countdown').exists()).toBe(true)
    r = tick(r, 3000 + COUNTDOWN_MS).room
    ws.receive({ type: 'event', e: { type: 'go' } })
    push()
    await settle()
    expect(w.findAll('.row.operable')).toHaveLength(0) // 建房的设备只观战
    expect(w.findAll('.watch')).toHaveLength(2)
    expect(w.findAll('.mask')).toHaveLength(0)
    expect(w.findAll('.me-tag')).toHaveLength(0)
    expect(shown(w.find('.bar .watching'))).toContain('观战中')
    expect(w.find('.team.red .team-name').text()).toBe('小猫')
    expect(w.find('.team.blue .team-name').text()).toBe('小虎')

    for (let i = 0; i < 8; i++) applyAndPush('rrrrrr', { type: 'answer', index: i, given: '7', correct: true }, 8000 + i)
    await settle()
    expect(battle.state!.phase).toBe('ended')
    vi.advanceTimersByTime(3100)
    await settle()
    expect(w.find('.result').exists()).toBe(true)
    expect(shown(w)).toContain('红队获胜')
    // 线上：下一章（最大）+ 再来一局 + 不玩了，三个角色一样，没有「换个游戏」；上面写着下一章是哪个知识点
    const NEXT = nextKp(KP)!
    expect(NEXT).toBeTruthy()
    expect(w.findAll('.result .big-btn')).toHaveLength(3)
    expect(shown(w.find('.result .quit-btn'))).toContain('不玩了')
    expect(shown(w.find('.result'))).not.toContain('换个游戏')
    expect(shown(w.find('.result'))).not.toContain('等主持人')
    expect(w.find('.result .next-btn').exists()).toBe(true)
    expect(shown(w.find('.result .next-hint'))).toContain(ui(`kp.${NEXT}`))
    ws.sent.length = 0
    await w.findAll('.result .big-btn')[1]!.trigger('click') // 再来一局
    expect(ws.msgs).toEqual([{ type: 'rematch' }])
    applyAndPush(me, { type: 'rematch' }, 20_000)
    await settle()
    expect(w.find('.countdown').exists()).toBe(true)
    expect(battle.state?.kpId).toBe(KP)
    // 打完再点「下一章」：同一房间换成本册下一个知识点与它按章节排到的游戏，服务器直接开新一局倒数
    r = tick(r, 20_000 + COUNTDOWN_MS).room
    ws.receive({ type: 'event', e: { type: 'go' } })
    push()
    await settle()
    for (let i = 0; i < 8; i++) applyAndPush('bbbbbb', { type: 'answer', index: i, given: '7', correct: true }, 30_000 + i)
    await settle()
    vi.advanceTimersByTime(3100)
    await settle()
    expect(shown(w.find('.result'))).toContain('蓝队获胜')
    ws.sent.length = 0
    await w.find('.result .next-btn').trigger('click')
    expect(ws.msgs).toEqual([{ type: 'next', kpId: NEXT, skin: chapterSkin(NEXT) }])
    applyAndPush(me, { type: 'next', kpId: NEXT, skin: chapterSkin(NEXT) }, 40_000)
    await settle()
    expect(w.find('.result').exists()).toBe(false)
    expect(w.find('.countdown').exists()).toBe(true)
    expect(battle.state?.kpId).toBe(NEXT)
    expect(battle.state?.skin).toBe(chapterSkin(NEXT))
    expect(battle.state?.score).toEqual({ red: 0, blue: 0 })
    expect(router.currentRoute.value.path).toBe(`/battle/${CODE}`) // 还在同一个房间
    // 再打完一局，红队手机点了「不玩了」：服务器关房间发 closed → 这台（观战）也自动回地图
    r = tick(r, 40_000 + COUNTDOWN_MS).room
    ws.receive({ type: 'event', e: { type: 'go' } })
    push()
    await settle()
    for (let i = 0; i < 8; i++) applyAndPush('rrrrrr', { type: 'answer', index: i, given: '7', correct: true }, 50_000 + i)
    await settle()
    vi.advanceTimersByTime(3100)
    await settle()
    expect(w.find('.result .quit-btn').exists()).toBe(true)
    ws.receive({ type: 'error', error: 'closed' })
    await until(pathIs(MAP))
    expect(battle.state).toBeNull()
    expect(w.find('.app-header').exists()).toBe(true)
    w.unmount()
  })

  it('建房的设备退出比赛：✕ → 确认 → 发 leave 回地图', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ names: { me: '小兔', left: '', right: '' } }))
    const w = await mountAt(`/battle/new/${KP}`)
    const room = useRoomStore()
    const battle = useBattleStore()
    room.useFactory((url) => new FakeWs(url))
    const me = battle.prefs.clientId
    await w.find('.mode[data-mode="online"]').trigger('click')
    await w.find('.start-btn').trigger('click')
    const ws = FakeWs.last()
    ws.open()
    let r: Room = createRoom({ code: CODE, kpId: KP, skin: 'race', host: { clientId: me, name: '小兔' }, version: 'v1', now: 1000 })
    const push = (): void => ws.receive({ type: 'state', room: snapshot(r), you: me, now: 5000 })
    push()
    await until(pathIs(`/battle/${CODE}`))
    r = join(r, { clientId: 'rrrrrr', name: '小猫', t: 'red', version: 'v1' }, 2500).room
    r = join(r, { clientId: 'bbbbbb', name: '小虎', t: 'blue', version: 'v1' }, 2700).room
    const auto = autoStart(r, 3000, seeds)
    r = auto.room
    for (const e of auto.effects) if (e.type === 'event') ws.receive({ type: 'event', e: e.e })
    push()
    await settle()
    expect(w.find('.arena').exists()).toBe(true)

    ws.sent.length = 0
    await w.find('.bar-btn').trigger('click')
    await w.findAll('.confirm .big-btn')[1]!.trigger('click')
    await until(pathIs(MAP))
    expect(ws.msgs.map((m) => m.type)).toContain('leave')
    expect(ws.closed).toBe(true)
    expect(battle.state).toBeNull()
    expect(w.find('.app-header').exists()).toBe(true)
    w.unmount()
  })

  it('页面版本旧了（B43）：打开房间链接收到 version → 显示「正在更新到新版本」并自动重载，不出「刷新一下」；建房时遇到 → 记下重载后接着建房，重载后设置页自动建房；输口令时遇到 → 重载后自动打开面板接着进', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ names: { me: '小兔', left: '', right: '' } }))
    const reload = vi.mocked(reloadForNewVersion)
    reload.mockClear()
    const fake = (): void => useRoomStore().useFactory((url) => new FakeWs(url))
    // ① 房间链接（有名字：一挂就连）
    let w = await mountAt(`/battle/${CODE}?t=red`, fake)
    let room = useRoomStore()
    await settle()
    let ws = FakeWs.last()
    ws.open()
    ws.receive({ type: 'error', error: 'version' })
    await settle()
    expect(reload).toHaveBeenCalledTimes(1)
    expect(shown(w.find('.room-msg'))).toContain('正在更新到新版本')
    expect(shown(w.find('.room-msg'))).not.toContain('刷新')
    w.unmount()
    // ② 建房
    w = await mountAt(`/battle/new/${KP}`)
    room = useRoomStore()
    room.useFactory((url) => new FakeWs(url))
    await w.find('.mode[data-mode="online"]').trigger('click')
    await w.find('.start-btn').trigger('click')
    ws = FakeWs.last()
    ws.open()
    ws.receive({ type: 'error', error: 'version' })
    await settle()
    expect(sessionStorage.getItem(AUTOCREATE_KEY)).toBe(KP)
    expect(shown(w.find('.start-btn'))).toContain('正在更新')
    expect(w.find('.room-error').exists()).toBe(false)
    vi.advanceTimersByTime(9000) // 建房超时不再触发
    await settle()
    expect(w.find('.room-error').exists()).toBe(false)
    w.unmount()
    // 重载后：设置页自动建房
    w = await mountAt(`/battle/new/${KP}`, fake)
    room = useRoomStore()
    await settle()
    expect(sessionStorage.getItem(AUTOCREATE_KEY)).toBeNull()
    ws = FakeWs.last()
    ws.open()
    expect(ws.msgs.map((m) => m.type)).toEqual(['hello', 'create'])
    w.unmount()
    // ③ 口令：重载后自动打开面板、用记下的口令接着查
    sessionStorage.setItem(AUTOJOIN_KEY, '654321')
    w = await mountAt('/', fake)
    room = useRoomStore()
    await settle()
    await joinSheetShown(w)
    expect(sessionStorage.getItem(AUTOJOIN_KEY)).toBeNull()
    ws = FakeWs.last()
    ws.open()
    expect(ws.msgs.map((m) => m.type)).toEqual(['hello', 'lookup'])
    expect(ws.msgs[1]).toEqual({ type: 'lookup', pass: '654321' })
    w.unmount()
  })

  it('建房的设备自己上场（B20）：红队进来后点「以蓝队进入」→ 发 team → 两队齐了自动开始 → 本机只有蓝队那行可操作、不是观战', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ names: { me: '小兔', left: '', right: '' } }))
    const w = await mountAt(`/battle/new/${KP}`)
    const room = useRoomStore()
    const battle = useBattleStore()
    room.useFactory((url) => new FakeWs(url))
    const me = battle.prefs.clientId
    await w.find('.mode[data-mode="online"]').trigger('click')
    await w.find('.start-btn').trigger('click')
    const ws = FakeWs.last()
    ws.open()
    let r: Room = createRoom({ code: CODE, kpId: KP, skin: 'race', host: { clientId: me, name: '小兔' }, version: 'v1', now: 1000 })
    const push = (): void => ws.receive({ type: 'state', room: snapshot(r), you: me, now: 5000 })
    push()
    await until(pathIs(`/battle/${CODE}`))
    r = join(r, { clientId: 'rrrrrr', name: '小猫', t: 'red', version: 'v1' }, 2500).room
    push()
    await settle()
    ws.sent.length = 0
    await w.find('.code-card.blue .chip.enter').trigger('click')
    expect(ws.msgs).toEqual([{ type: 'team', role: 'blue' }])
    r = apply(r, me, { type: 'team', role: 'blue' }, 3000, seeds).room
    const auto = autoStart(r, 3100, seeds)
    expect(auto.room.match?.phase).toBe('countdown')
    r = auto.room
    for (const e of auto.effects) if (e.type === 'event') ws.receive({ type: 'event', e: e.e })
    push()
    await settle()
    expect(w.find('.codes-page').exists()).toBe(false)
    expect(w.find('.countdown').exists()).toBe(true)
    r = tick(r, 3100 + COUNTDOWN_MS).room
    ws.receive({ type: 'event', e: { type: 'go' } })
    push()
    await settle()
    expect(w.findAll('.row.operable')).toHaveLength(1)
    expect(w.find('.team.blue .me-tag').exists()).toBe(true)
    expect(w.find('.bar .watching').exists()).toBe(false)
    expect(battle.state!.players.map((p) => [p.id, p.team]).sort()).toEqual([[me, 'blue'], ['rrrrrr', 'red']].sort()) // 参赛者按进房顺序：建房的在前
    w.unmount()
  })

  it('全局顶栏「🔑 加入对战」（首页就有，设置页页头没有）→ 输 6 位口令（只收数字）→ 口令不对提示 → 对的口令服务器回房间号与身份 → 以那个身份进房看到连接状态窗口', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ names: { me: '小兔', left: '', right: '' } }))
    const w = await mountAt('/')
    const room = useRoomStore()
    const battle = useBattleStore()
    room.useFactory((url) => new FakeWs(url))
    const me = battle.prefs.clientId
    expect(w.find('.join-btn').exists()).toBe(false)
    expect(shown(w.find('.app-header .nav-btn.join'))).toContain('加入对战')
    await w.find('.app-header .nav-btn.join').trigger('click')
    await joinSheetShown(w)
    const input = w.find('.join-sheet input')
    await input.setValue('12ab34')
    expect((input.element as HTMLInputElement).value).toBe('1234')
    expect(w.find('.join-sheet .big-btn').attributes('disabled')).toBeDefined()
    await input.setValue('123456')
    expect(w.find('.join-sheet .big-btn').attributes('disabled')).toBeUndefined()
    await w.find('form.join-sheet').trigger('submit')
    let ws = FakeWs.last()
    ws.open()
    // 小动物没选：带随机到的那只，并告诉服务器是随机的（B17）
    expect(ws.msgs).toEqual([
      { type: 'hello', clientId: me, name: '小兔', version: expect.any(String), avatar: battle.identities().me.avatar, auto: { avatar: true } },
      { type: 'lookup', pass: '123456' },
    ])
    expect(shown(w.find('.join-sheet .big-btn'))).toContain('正在连接')
    // 口令不对：留在面板里提示，按钮放开，连接断掉
    ws.receive({ type: 'error', error: 'noRoom' })
    await settle()
    expect(shown(w.find('.join-sheet .error'))).toContain('口令不对')
    expect(ws.closed).toBe(true)
    expect(w.find('.join-sheet .big-btn').attributes('disabled')).toBeUndefined()
    // 对的口令：found → 按蓝队链接的方式进房
    await w.find('.join-sheet input').setValue('654321')
    await w.find('form.join-sheet').trigger('submit')
    ws = FakeWs.last()
    ws.open()
    expect(ws.msgs[1]).toEqual({ type: 'lookup', pass: '654321' })
    ws.receive({ type: 'found', code: CODE, t: 'blue' })
    await until(pathIs(`/battle/${CODE}`))
    expect(router.currentRoute.value.query.t).toBe('blue')
    expect(w.find('.join-sheet').exists()).toBe(false)
    const ws3 = FakeWs.last()
    expect(ws3).not.toBe(ws)
    ws3.open()
    expect(ws3.msgs[0]).toMatchObject({ type: 'hello', clientId: me, code: CODE, t: 'blue' })
    let r: Room = createRoom({ code: CODE, kpId: KP, skin: 'race', host: { clientId: 'hhhhhh', name: '主持' }, version: 'v1', now: 1000, passcodes: { red: '111111', blue: '654321', watch: '333333' } })
    r = join(r, { clientId: me, name: '小兔', t: 'blue', version: 'v1' }, 2000).room
    ws3.receive({ type: 'state', room: snapshot(r), you: me, now: 5000 })
    await settle()
    expect(w.find('.wait').exists()).toBe(true)
    expect(shown(w.find('.sides li.blue'))).toContain('小兔')
    w.unmount()
  })

  it('建房连不上服务：8 秒后提示、按钮放开；没名字点建房间也不问、直接建房', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    const w = await mountAt(`/battle/new/${KP}`)
    const room = useRoomStore()
    room.useFactory((url) => new FakeWs(url))
    await w.find('.mode[data-mode="online"]').trigger('click')
    await w.find('.start-btn').trigger('click')
    await flushPromises()
    expect(w.find('.sheet').exists()).toBe(false)
    expect(FakeWs.all).toHaveLength(1)
    vi.advanceTimersByTime(8100)
    await settle()
    expect(shown(w)).toContain('连不上对战服务')
    expect(w.find('.start-btn').attributes('disabled')).toBeUndefined()
    expect(FakeWs.last().closed).toBe(true)
    w.unmount()
  })

  it('扫红队码进来：不问名字，带房间号与身份、随机的名字与小动物 hello → 三方连接状态窗口（红队有我、蓝队还没有人）→ 蓝队进来服务器自动开始 → 只有自己那行可操作；房间关了给提示能回去', async () => {
    const w = await mountAt(`/battle/${CODE}?t=red`, () => useRoomStore().useFactory((url) => new FakeWs(url)))
    const battle = useBattleStore()
    await settle()
    expect(w.find('.sheet').exists()).toBe(false)
    const ws = FakeWs.last()
    ws.open()
    const me = battle.prefs.clientId
    const id = battle.identities().me
    expect(ws.msgs[0]).toMatchObject({ type: 'hello', code: CODE, t: 'red', name: id.name, avatar: id.avatar, auto: { name: true, avatar: true } })
    expect(shown(w)).toContain('正在连接')

    let r: Room = createRoom({ code: CODE, kpId: KP, skin: 'race', host: { clientId: 'hhhhhh', name: '小兔' }, version: 'v1', now: 1000 })
    r = join(r, { clientId: me, name: '小猫', t: 'red', version: 'v1' }, 2000).room
    const push = (): void => ws.receive({ type: 'state', room: snapshot(r), you: me, now: 5000 })
    push()
    await settle()
    expect(w.find('.wait').exists()).toBe(true)
    expect(w.find('.codes-page').exists()).toBe(false)
    expect(shown(w.find('.wait'))).toContain('等大家进来')
    expect(shown(w.find('.sides li.red'))).toContain('我')
    expect(shown(w.find('.sides li.blue'))).toContain('等待连接')
    expect(w.find('.sides li.blue .dots').exists()).toBe(true)
    expect(w.find('.sides li.red .dots').exists()).toBe(false)
    expect(shown(w.find('.sides li.watch'))).toContain('1')
    expect(w.find('.start-btn').exists()).toBe(false)

    r = join(r, { clientId: 'bbbbbb', name: '小虎', t: 'blue', version: 'v1' }, 2500).room
    const auto = autoStart(r, 3000, seeds)
    r = auto.room
    for (const e of auto.effects) if (e.type === 'event') ws.receive({ type: 'event', e: e.e })
    push()
    await settle()
    expect(w.find('.arena').exists()).toBe(true)
    r = tick(r, 3000 + COUNTDOWN_MS).room
    ws.receive({ type: 'event', e: { type: 'go' } })
    push()
    await settle()
    expect(w.findAll('.row.operable')).toHaveLength(1)
    expect(w.find('.team.red .row.operable').exists()).toBe(true)
    expect(shown(w.find('.team.red .me-tag'))).toBe('我')
    expect(shown(w.find('.team.blue .mask'))).toContain('对方')
    expect(w.find('.watching').exists()).toBe(false)

    ws.receive({ type: 'error', error: 'closed' })
    await settle()
    expect(shown(w)).toContain('房间已关闭')
    await w.find('.room-msg .big-btn').trigger('click')
    await until(pathIs(MAP))
    w.unmount()
  })

  it('语音（B57）：连接状态窗口有 🎤 与「一个屋子里就不用开」，点了才申请麦克风 → 发 voice:true 与 turn → 对方开了麦就建连接发 offer、名单里带 🎤；进竞技场顶栏也有 🎤、自己那行名字旁有 🎤；关掉发 voice:false 断连接；单设备竞技场没有 🎤', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    FakePc.reset()
    const stream = fakeStream()
    const w = await mountAt(`/battle/${CODE}?t=red`, () => {
      // 身份定成 aaaaaa：比主持人 hhhhhh 小，语音连接由我发 offer
      localStorage.setItem(BATTLE_KEY, JSON.stringify({ clientId: 'aaaaaa', names: { me: '小兔', left: '', right: '' } }))
      useRoomStore().useFactory((url) => new FakeWs(url))
      useVoiceStore().useDeps({ getUserMedia: async () => stream, supported: () => true, peer: fakePeerDeps() })
    })
    const battle = useBattleStore()
    const ws = FakeWs.last()
    ws.open()
    const me = battle.prefs.clientId
    expect(me).toBe('aaaaaa')
    let r: Room = createRoom({ code: CODE, kpId: KP, skin: 'race', host: { clientId: 'hhhhhh', name: '主持' }, version: 'v1', now: 1000 })
    r = join(r, { clientId: me, name: '小兔', t: 'red', version: 'v1' }, 2000).room
    const push = (): void => ws.receive({ type: 'state', room: snapshot(r), you: me, now: 5000 })
    push()
    await settle()
    expect(w.find('.wait .mic-btn').exists()).toBe(true)
    expect(w.find('.wait .mic-btn.on').exists()).toBe(false)
    expect(shown(w.find('.wait .voice-hint'))).toContain('一个屋子里')
    expect(ws.msgs.filter((m) => m.type === 'voice' || m.type === 'turn')).toEqual([])

    await w.find('.wait .mic-btn').trigger('click')
    await settle()
    expect(ws.msgs.filter((m) => m.type === 'voice')).toEqual([{ type: 'voice', on: true }])
    expect(ws.msgs.some((m) => m.type === 'turn')).toBe(true)
    expect(w.find('.wait .mic-btn.on').exists()).toBe(true)
    // 建连接前先等 ICE 清单：服务器回 turn（这里没配 TURN，只有 STUN）才建；我开了麦就向房间里所有人建连接，主持人没开麦也收得到（只收）
    expect(FakePc.all).toHaveLength(0)
    ws.receive({ type: 'turn', iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }], ttl: 0 })
    await settle()
    expect(FakePc.all).toHaveLength(1)
    expect(ws.msgs.find((m) => m.type === 'rtc')).toMatchObject({ type: 'rtc', to: 'hhhhhh', data: { sdp: { type: 'offer' } } })
    r = apply(r, me, { type: 'voice', on: true }, 2100, seeds).room
    push()
    await settle()
    expect(shown(w.find('.sides li.red'))).toContain('🎤')
    expect(shown(w.find('.sides li.watch'))).not.toContain('🎤')
    expect(FakePc.all).toHaveLength(1) // 快照没变什么，连接留着

    // 主持人也开了麦（都开着、aaaaaa < hhhhhh 还是我发）：这一对的配置变了，整条重建；他的 answer 回来进新连接
    r = apply(r, 'hhhhhh', { type: 'voice', on: true }, 2500, seeds).room
    push()
    await settle()
    expect(FakePc.all).toHaveLength(2)
    expect(FakePc.all[0]!.closed).toBe(true)
    expect(ws.msgs.filter((m) => m.type === 'rtc')).toHaveLength(2)
    ws.receive({ type: 'rtc', from: 'hhhhhh', data: { sdp: { type: 'answer', sdp: 'a' } } })
    await settle()
    expect(FakePc.last().remote?.type).toBe('answer')

    // 蓝队进来（没开麦）自动开始 → 我也向他建一条；竞技场：顶栏 🎤 开着，我这行名字旁有 🎤，蓝队没有
    r = join(r, { clientId: 'bbbbbb', name: '小虎', t: 'blue', version: 'v1' }, 2600).room
    const auto = autoStart(r, 3000, seeds)
    r = auto.room
    for (const e of auto.effects) if (e.type === 'event') ws.receive({ type: 'event', e: e.e })
    push()
    await settle()
    expect(FakePc.all).toHaveLength(3)
    expect(ws.msgs.filter((m) => m.type === 'rtc').at(-1)).toMatchObject({ type: 'rtc', to: 'bbbbbb', data: { sdp: { type: 'offer' } } })
    expect(w.find('.arena').exists()).toBe(true)
    expect(w.find('.arena .bar .mic-btn.on').exists()).toBe(true)
    expect(w.find('.team.red .row .mic').exists()).toBe(true)
    expect(w.find('.team.blue .row .mic').exists()).toBe(false)

    await w.find('.arena .bar .mic-btn').trigger('click')
    await settle()
    expect(ws.msgs.filter((m) => m.type === 'voice').at(-1)).toEqual({ type: 'voice', on: false })
    // 关了麦：我发的连接都关掉（主持人还开着麦，会重建一条只收的给我）
    expect(FakePc.all.every((pc) => pc.closed)).toBe(true)
    expect(stream.stopped).toBe(1)
    expect(w.find('.arena .bar .mic-btn.on').exists()).toBe(false)
    expect(w.find('.team.red .row .mic').exists()).toBe(false)
    w.unmount()

    const w2 = await mountAt(`/battle/local/${KP}?mode=ai`)
    expect(w2.find('.arena').exists()).toBe(true)
    expect(w2.find('.mic-btn').exists()).toBe(false)
    w2.unmount()
  })
})

describe('首页页脚的版本卡片（F1 版本与更新）', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    sessionStorage.clear()
  })

  it('检查更新：服务器上是同一个版本 → 已是最新，并给「重新安装」；没网 → 提示连上网再检查，「重新安装」也不清缓存', async () => {
    const fetch = vi.fn(async (_url: string) => ({ ok: true, json: async () => ({ version: APP_VERSION }) }))
    vi.stubGlobal('fetch', fetch)
    const w = await mountAt('/')
    await w.find('.ver-btn').trigger('click')
    await flushPromises()
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(String(fetch.mock.calls[0][0])).toMatch(/^version\.json\?t=\d+$/)
    expect(w.find('.ver-status').text()).toBe('✓ 已是最新版本')
    expect(w.find('.ver-redo').text()).toBe('重新安装')
    // 切英文：卡片跟着换
    setLang('en')
    await flushPromises()
    expect(w.find('.ver-btn').text()).toBe('Check for updates')
    expect(w.find('.ver-status').text()).toBe('✓ Up to date')
    setLang('zh')
    await flushPromises()
    // 没网时点「重新安装」：先确认连不上，就不清缓存（清了缓存页面就打不开了），说没联网
    const onLine = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    const del = vi.fn()
    vi.stubGlobal('caches', { keys: async () => ['audio'], delete: del })
    await w.find('.ver-redo').trigger('click')
    await flushPromises()
    expect(del).not.toHaveBeenCalled()
    expect(w.find('.ver-status').text()).toBe('没有联网，连上网再检查')
    await w.find('.ver-btn').trigger('click')
    await flushPromises()
    onLine.mockRestore()
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(w.find('.ver-status').text()).toBe('没有联网，连上网再检查')
    expect(w.find('.ver-redo').exists()).toBe(false)
    w.unmount()
  })

  it('刚为更新重新载入过：版本到了说「已更新」，没到说「更新没有完成」并给「重新安装」；只说一次', async () => {
    noteUpdate('update', APP_VERSION)
    const w = await mountAt('/')
    expect(w.find('.ver-status').text()).toBe('✓ 已更新到最新版本')
    w.unmount()
    const again = await mountAt('/')
    expect(again.find('.ver-status').text()).toBe('')
    again.unmount()
    noteUpdate('update', '2099-01-01 00:00')
    const stale = await mountAt('/')
    expect(stale.find('.ver-status').text()).toBe('更新没有完成，还是旧版本')
    expect(stale.find('.ver-redo').exists()).toBe(true)
    stale.unmount()
  })
})

describe('帮助页（F17）', () => {
  it('首页页脚链到帮助页；帮助页五节都在、对战一节在前、规则一节列出每种游戏；切英文标题跟着换；标题栏是「帮助与说明 · 同步练-对战版」', async () => {
    const w = await mountAt('/')
    const link = w.find('.about-help a')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('#/help')
    await router.push('/help')
    await flushPromises()
    await flushPromises()
    const text = shown(w)
    for (const t of ['学习内容与题目', '对战怎么玩', '游戏规则', '游戏技巧', '常见问题']) expect(text).toContain(t)
    expect(text.indexOf('对战怎么玩')).toBeLessThan(text.indexOf('学习内容与题目'))
    expect(w.findAll('.game')).toHaveLength(SKINS.length)
    expect(text).toContain('谁先答对 8 题谁赢')
    expect(text).toContain('火箭就升高一段')
    expect(document.title).toBe('帮助与说明 · 同步练-对战版')
    // 版本与更新挪到了首页页脚（F1），帮助页里不再有
    expect(w.find('#help-version').exists()).toBe(false)
    expect(text).not.toContain('检查更新')
    setLang('en')
    await flushPromises()
    expect(shown(w)).toContain('Rules')
    expect(shown(w)).not.toContain('游戏规则')
    expect(document.title).toBe('Help & guide · Chapter Practice · Battle')
    w.unmount()
  })

  it('设置页「怎么练」：选中哪张卡，下面出一行对应的说明；页头没有「加入对战」（它在全局顶栏）', async () => {
    localStorage.setItem('tongbulian:battle', JSON.stringify({ names: { me: '小兔', left: '', right: '' } }))
    const w = await mountAt('/battle/new/s1-05-carry-add')
    expect(shown(w.find('.mode-desc'))).toContain('不用比快慢') // 默认选着自己练
    await w.find('.mode[data-mode="ai"]').trigger('click')
    expect(shown(w.find('.mode-desc'))).toContain('机器人有自己的题')
    await w.find('.mode[data-mode="duo"]').trigger('click')
    expect(shown(w.find('.mode-desc'))).toContain('一台平板横着放')
    await w.find('.mode[data-mode="online"]').trigger('click')
    expect(shown(w.find('.mode-desc'))).toContain('输口令')
    // 说明在说明框里，尖角按 --i / --n 指着选中的那张（第 4 张，共 4 张）；「怎么练？」在玩法页签上面
    const detail = w.find('.detail')
    expect(detail.find('.mode-desc').exists()).toBe(true)
    expect(detail.attributes('style')).toContain('--i: 3')
    expect(detail.attributes('style')).toContain('--n: 4')
    expect(w.find('.label + .formats').exists()).toBe(true)
    // 页头两个键：图标与文字分开（手机上只留图标），读屏念完整的
    expect(w.find('.config-btn .act-icon').text()).toBe('⚙️')
    expect(w.find('.config-btn').attributes('aria-label')).toBe('⚙️ 配置')
    expect(w.find('.page-header .join-btn').exists()).toBe(false)
    expect(w.find('.app-header .nav-btn.join').exists()).toBe(true)
    w.unmount()
  })

  it('对战设置页页头有「⚙️ 配置」和「怎么玩」，怎么玩指向帮助页的规则一节', async () => {
    localStorage.setItem('tongbulian:battle', JSON.stringify({ names: { me: '小兔', left: '', right: '小虎' }, skin: 'race', aiLevel: 'mid' }))
    const w = await mountAt('/battle/new/s1-00-count')
    expect(w.find('.config-btn').exists()).toBe(true)
    for (let i = 0; i < 50 && !w.find('.howto').exists(); i++) await flushPromises()
    const a = w.find('.howto')
    expect(a.exists()).toBe(true)
    expect(a.attributes('href')).toBe('#/help#rules')
    w.unmount()
  })
})

describe('表情与点游戏（B58 / B59）', () => {
  const settle = async (): Promise<void> => {
    for (let i = 0; i < 6; i++) await flushPromises()
  }
  it('两人一台：顶栏左右各一排 4 个表情键，点了从那边飞出来、机器人不回；打机器人只有红队那排，点了机器人过一会儿回一个；点游戏盒子出涟漪', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem('tongbulian:battle', JSON.stringify({ names: { me: '小兔', left: '', right: '小虎' } }))
    const w = await mountAt('/battle/local/s1-04-simple-addsub?mode=duo')
    await settle()
    const store = useBattleStore()
    store.beginPlay()
    await settle()
    expect(w.findAll('.bar .emotes')).toHaveLength(2)
    expect(w.findAll('.bar .emotes.side-red .emote-btn')).toHaveLength(4)
    expect(w.findAll('.bar .emotes.side-blue .emote-btn')).toHaveLength(4)
    expect(w.find('.emote-layer').exists()).toBe(true)
    expect(w.findAll('.emote-layer .emote')).toHaveLength(0)
    await w.find('.emotes.side-blue [data-emote="wow"]').trigger('click')
    await settle()
    expect(w.findAll('.emote-layer .emote.from-blue')).toHaveLength(1)
    expect(w.find('.emote-layer .emote').text()).toBe('😱')
    vi.advanceTimersByTime(1200)
    await settle()
    expect(w.findAll('.emote-layer .emote')).toHaveLength(1) // 两人一台没有机器人回应
    vi.advanceTimersByTime(600)
    await settle()
    expect(w.findAll('.emote-layer .emote')).toHaveLength(0)
    // 点游戏盒子：涟漪。游戏模块按需加载，宿主挂上游戏（data-status 不再是 loading）之前点了不算——
    // 固定几次 settle 在单独跑或整套测试一起跑时偶尔等不到，这里等动态导入落地、宿主挂上再点
    for (let i = 0; i < 20 && w.find('.strip .game-host').attributes('data-status') === 'loading'; i++) {
      await vi.dynamicImportSettled()
      await settle()
    }
    expect(w.find('.strip .game-host').attributes('data-status')).not.toBe('loading')
    await w.find('.strip canvas').trigger('pointerdown', { clientX: 30, clientY: 30 })
    await settle()
    expect(w.findAll('.strip .ripple')).toHaveLength(1)
    w.unmount()

    const w2 = await mountAt('/battle/local/s1-04-simple-addsub?mode=ai')
    await settle()
    store.beginPlay()
    await settle()
    expect(w2.findAll('.bar .emotes')).toHaveLength(1)
    expect(w2.find('.bar .emotes.side-red').exists()).toBe(true)
    await w2.find('.emotes.side-red [data-emote="cheer"]').trigger('click')
    await settle()
    expect(w2.findAll('.emote-layer .emote.from-red')).toHaveLength(1)
    vi.advanceTimersByTime(1000)
    await settle()
    expect(w2.findAll('.emote-layer .emote.from-blue')).toHaveLength(1)
    expect(w2.find('.emote-layer .emote.from-blue').text()).toBe('😎')
    w2.unmount()
  })
})

describe('机器人会说话（B61）', () => {
  it('打机器人：开局不说话（会压在第一题的读题上）；机器人说话时它那一行冒气泡（带拼音）；两人一台没有气泡', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem('tongbulian:battle', JSON.stringify({ names: { me: '小兔', left: '', right: '小虎' } }))
    const w = await mountAt('/battle/local/s1-04-simple-addsub?mode=ai')
    const settle = async (): Promise<void> => {
      for (let i = 0; i < 6; i++) await flushPromises()
    }
    await settle()
    const store = useBattleStore()
    store.beginPlay()
    await settle()
    vi.advanceTimersByTime(500)
    await settle()
    expect(w.find('.robot-say').exists()).toBe(false)
    expect(store.robotLine).toBeNull()
    // 什么时候说、说多久由 store 管（stores/__tests__/battle.test.ts）；这里看气泡画在机器人那一行、带拼音
    store.robotLine = { id: 1, key: 'robot.lead' }
    await settle()
    const bubble = w.find('.team.blue .robot-say')
    expect(bubble.exists()).toBe(true)
    expect(shown(bubble)).toContain('我领先啦')
    expect(bubble.html()).toMatch(/<rt[\s>]/)
    store.robotLine = null
    await settle()
    expect(w.find('.robot-say').exists()).toBe(false)
    w.unmount()
    const w2 = await mountAt('/battle/local/s1-04-simple-addsub?mode=duo')
    await settle()
    store.beginPlay()
    vi.advanceTimersByTime(1000)
    await settle()
    expect(w2.find('.robot-say').exists()).toBe(false)
    w2.unmount()
  })
})

describe('决胜题与终局特写（B62 / B63）', () => {
  it('7 : 7 竞技场带 deuce（四周呼吸光）；到 8 分半秒后 finale：游戏盒子放大、镜头对准赢的那一边，3 秒出结果页时收回', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem('tongbulian:battle', JSON.stringify({ names: { me: '小兔', left: '', right: '小虎' } }))
    const w = await mountAt('/battle/local/s1-04-simple-addsub?mode=duo')
    const settle = async (): Promise<void> => {
      for (let i = 0; i < 6; i++) await flushPromises()
    }
    await settle()
    const store = useBattleStore()
    store.beginPlay()
    await settle()
    expect(w.find('.arena').classes()).not.toContain('deuce')
    store.state = { ...store.state!, score: { red: 7, blue: 7 } }
    await settle()
    expect(w.find('.arena').classes()).toContain('deuce')
    // 蓝队赢：特写对准下面那条道
    store.state = { ...store.state!, score: { red: 7, blue: 8 }, phase: 'ended', winner: 'blue', endedAt: Date.now() }
    await settle()
    expect(w.find('.arena').classes()).not.toContain('deuce')
    expect(w.find('.arena').classes()).not.toContain('finale')
    vi.advanceTimersByTime(600)
    await settle()
    expect(w.find('.arena').classes()).toContain('finale')
    // 镜头对准游戏报的蓝队角色位置（盒子里的像素；happy-dom 量不到尺寸，盒子是 1 × 1，位置被夹在里面）
    expect(w.find('.strip').attributes('style')).toMatch(/--finale-origin: \d+px \d+px/)
    expect(w.find('.result').exists()).toBe(false)
    vi.advanceTimersByTime(2500)
    await settle()
    expect(w.find('.result').exists()).toBe(true)
    expect(w.find('.arena').classes()).not.toContain('finale')
    w.unmount()
  })
})

describe('结果页回放与错题（B69）', () => {
  it('打完一局：结果页有比分走势与我答错的题；「再练一遍」退出竞技场去这个知识点的练习页', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem('tongbulian:battle', JSON.stringify({ names: { me: '小兔', left: '', right: '小虎' } }))
    const correctOf = (q: { answer: { kind: string; value?: number; choiceId?: string } }): number | string => (q.answer.kind === 'number' ? q.answer.value! : q.answer.choiceId!)
    const settle = async (): Promise<void> => {
      for (let i = 0; i < 6; i++) await flushPromises()
    }
    const w = await mountAt('/battle/local/s1-04-simple-addsub?mode=duo')
    await settle()
    const store = useBattleStore()
    store.beginPlay()
    await settle()
    store.submit('left', 'nope')
    vi.advanceTimersByTime(1500)
    for (let i = 0; i < 8; i++) {
      store.submit('left', correctOf(store.questionOf(store.state!.players[0]!)))
      vi.advanceTimersByTime(1500)
    }
    await settle()
    expect(store.state!.phase).toBe('ended')
    vi.advanceTimersByTime(3100)
    await settle()
    expect(w.find('.result .timeline').exists()).toBe(true)
    expect(w.findAll('.result .wrong-item')).toHaveLength(1)
    await w.find('.result .practice-btn').trigger('click')
    for (let i = 0; i < 40 && router.currentRoute.value.path !== '/s/math/g/g1/practice/s1-04-simple-addsub'; i++) await flushPromises()
    expect(router.currentRoute.value.path).toBe('/s/math/g/g1/practice/s1-04-simple-addsub')
    expect(store.state).toBeNull()
    w.unmount()
  })
})

describe('我的小动物（B66）', () => {
  it('配置面板里选小动物（我 / 两人一台右边各一排：🎲 随机 + 6 只）记进偏好；竞技场队名条与结果页名字前带它；🎲 回到随机', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem('tongbulian:battle', JSON.stringify({ names: { me: '小兔', left: '', right: '小虎' } }))
    const settle = async (): Promise<void> => {
      for (let i = 0; i < 6; i++) await flushPromises()
    }
    const w = await mountAt('/battle/new/s1-04-simple-addsub')
    await settle()
    await w.find('.config-btn').trigger('click')
    expect(w.findAll('.config .avatars')).toHaveLength(2)
    expect(w.findAll('.config .avatars')[0]!.findAll('.avatar-btn')).toHaveLength(7)
    expect(w.findAll('.config .avatars')[0]!.find('.avatar-btn.on').attributes('data-avatar')).toBe('random') // 默认没选 = 随机
    await w.findAll('.config .avatars')[0]!.find('[data-avatar="rabbit"]').trigger('click')
    await w.findAll('.config .avatars')[1]!.find('[data-avatar="cat"]').trigger('click')
    const store = useBattleStore()
    expect(store.prefs.avatars).toEqual({ me: 'rabbit', right: 'cat' })
    await w.find('.config .done').trigger('click')
    w.unmount()
    const w2 = await mountAt('/battle/local/s1-04-simple-addsub?mode=duo')
    await settle()
    store.beginPlay()
    await settle()
    expect(w2.find('.team.red .team-name').text()).toBe('🐰小兔')
    expect(w2.find('.team.blue .team-name').text()).toBe('🐱小虎')
    w2.unmount()
    // 🎲 回到随机：偏好里是 null，开局时右边随机到一只不是左边的
    const w3 = await mountAt('/battle/new/s1-04-simple-addsub')
    await settle()
    await w3.find('.config-btn').trigger('click')
    await w3.findAll('.config .avatars')[1]!.find('[data-avatar="random"]').trigger('click')
    const store3 = useBattleStore()
    expect(store3.prefs.avatars).toEqual({ me: 'rabbit', right: null })
    expect(store3.identities().right.avatar).not.toBe('rabbit')
    w3.unmount()
  })

  it('配置里改名字：面板里有「🎲 随机」，没自定义时就选着它、输入框里提示现在随机到的名字；选了现成名字就用它，再点 🎲 存回随机', async () => {
    const w = await mountAt('/battle/new/s1-04-simple-addsub')
    await flushPromises()
    const store = useBattleStore()
    await w.find('.config-btn').trigger('click')
    await w.find('.config .name-chip.red').trigger('click')
    const sheet = w.find('form.sheet')
    expect(sheet.find('.chip.random.on').exists()).toBe(true)
    expect(sheet.findAll('.chip')).toHaveLength(6) // 🎲 + 5 个现成名字
    expect(sheet.find('input').attributes('placeholder')).toBe(store.identities().me.name)
    expect(sheet.find('.big-btn').attributes('disabled')).toBeUndefined()
    const pick = sheet.findAll('.chip')[1]!
    await pick.trigger('click')
    expect(sheet.find('.chip.random.on').exists()).toBe(false)
    await sheet.trigger('submit')
    expect(store.prefs.names.me).toBe(pick.text())
    expect(shown(w.find('.config .name-chip.red .nm'))).toContain(pick.text())
    expect(w.find('.config .name-chip.red .dice').exists()).toBe(false)
    await w.find('.config .name-chip.red').trigger('click')
    await w.find('form.sheet .chip.random').trigger('click')
    await w.find('form.sheet').trigger('submit')
    expect(store.prefs.names.me).toBe('')
    expect(w.find('.config .name-chip.red .dice').exists()).toBe(true)
    w.unmount()
  })
})

describe('背景音乐（B68 / B73）', () => {
  it('开打就放这个游戏自己的曲子，到 6 分加快，打完停；配置里关了不放；🔇 静音不放', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    localStorage.setItem('tongbulian:battle', JSON.stringify({ names: { me: '小兔', left: '', right: '小虎' } }))
    const settle = async (): Promise<void> => {
      for (let i = 0; i < 6; i++) await flushPromises()
    }
    vi.mocked(startMusic).mockClear()
    vi.mocked(stopMusic).mockClear()
    vi.mocked(setMusicSprint).mockClear()
    const w = await mountAt('/battle/local/s1-04-simple-addsub?mode=duo')
    await settle()
    const store = useBattleStore()
    expect(vi.mocked(startMusic)).not.toHaveBeenCalled() // 倒数不放
    store.beginPlay()
    await settle()
    expect(vi.mocked(startMusic)).toHaveBeenCalledWith(chapterSkin('s1-04-simple-addsub'), false)
    store.state = { ...store.state!, score: { red: 6, blue: 2 } }
    await settle()
    expect(vi.mocked(setMusicSprint)).toHaveBeenCalledWith(true)
    store.state = { ...store.state!, score: { red: 8, blue: 2 }, phase: 'ended', winner: 'red', endedAt: Date.now() }
    await settle()
    expect(vi.mocked(stopMusic)).toHaveBeenCalled()
    // 配置里关了：再开一局不放
    store.prefs.music = false
    store.rematch()
    store.beginPlay()
    await settle()
    vi.mocked(startMusic).mockClear()
    store.state = { ...store.state!, score: { red: 1, blue: 0 } }
    await settle()
    expect(vi.mocked(startMusic)).not.toHaveBeenCalled()
    store.prefs.music = true
    await settle()
    expect(vi.mocked(startMusic)).toHaveBeenCalledTimes(1)
    w.unmount()
    expect(vi.mocked(stopMusic)).toHaveBeenCalled()
    // 配置面板里有开关
    const w2 = await mountAt('/battle/new/s1-04-simple-addsub')
    await settle()
    await w2.find('.config-btn').trigger('click')
    const store2 = useBattleStore() // 新挂载 = 新的 pinia
    expect(w2.find('.config .music-toggle').classes()).toContain('on')
    await w2.find('.config .music-toggle').trigger('click')
    expect(store2.prefs.music).toBe(false)
    expect(w2.find('.config .music-toggle').classes()).not.toContain('on')
    w2.unmount()
  })
})
