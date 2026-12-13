// @vitest-environment happy-dom
// 英雄对决（B74–B81）：设置页的页签与选英雄、开战进竞技场（深色主题、舞台 + HUD）、打完「下一章」接着是英雄对决
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import router from '@/router'
import App from '@/App.vue'
import { setLang, ui } from '@/engine/i18n'
import { nextKp } from '@/engine/catalog'
import { DUEL_SKIN } from '@/battle/skins'
import { useBattleStore } from '@/stores/battle'
import { useRoomStore } from '@/stores/room'
import DuelHud from '@/components/battle/duel/DuelHud.vue'
import HeroPortrait from '@/components/battle/duel/HeroPortrait.vue'

vi.mock('@/battle/music', () => ({ startMusic: vi.fn(), stopMusic: vi.fn(), setMusicSprint: vi.fn(), musicPlaying: () => false }))
// 懒加载的视图先静态引一遍，路由跳转才等得到
import '@/views/battle/BattleSetupView.vue'
import '@/views/battle/BattleArenaView.vue'
import '@/views/TopicMapView.vue'

const BATTLE_KEY = 'tongbulian:battle'
/** 上册倒数第二个知识点：结果页「下一章」还有下一个 */
const KP = 's1-04-simple-addsub'

function shown(w: { element: Element }): string {
  const clone = w.element.cloneNode(true) as Element
  clone.querySelectorAll('rt').forEach((rt) => rt.remove())
  return clone.textContent ?? ''
}
async function settle(): Promise<void> {
  for (let i = 0; i < 5; i++) await flushPromises()
}
async function until(pred: () => boolean): Promise<void> {
  for (let i = 0; i < 200 && !pred(); i++) await flushPromises()
  expect(pred(), `现在的地址：${router.currentRoute.value.fullPath}`).toBe(true)
  await settle()
}
const pathIs = (path: string) => () => router.currentRoute.value.path === path
function correctOf(q: { answer: { kind: string; value?: number; choiceId?: string } }): number | string {
  return q.answer.kind === 'number' ? q.answer.value! : q.answer.choiceId!
}
/** 挂着的 App：每条用例完了都卸掉——路由是同一个，留着的旧 App 会跟着跳转、用它自己那份偏好把存档写回去 */
const mounted: VueWrapper[] = []
async function mountAt(path: string) {
  const pinia = createPinia()
  setActivePinia(pinia)
  await router.replace(path)
  await router.isReady()
  const w = mount(App, { global: { plugins: [router, pinia] } })
  mounted.push(w)
  await settle()
  return w
}
const savedPrefs = () => JSON.parse(localStorage.getItem(BATTLE_KEY) ?? '{}') as Record<string, unknown>

afterEach(() => {
  for (const w of mounted.splice(0)) {
    try {
      w.unmount()
    } catch {
      // 用例里已经卸过了
    }
  }
  vi.useRealTimers()
  localStorage.clear()
  setLang('zh')
})

describe('英雄对决：设置页（B75 / B76）', () => {
  it('第三个页签「英雄对决」：三张卡（没有自己练）、说明、选英雄面板、金色的「开战」；配置里没有选游戏', async () => {
    const w = await mountAt(`/battle/new/${KP}`)
    expect(w.find('.hero-select').exists()).toBe(false)
    await w.find('.format[data-format="duel"]').trigger('click')
    expect(shown(w.find('.format.on'))).toContain('英雄对决')
    const cards = w.findAll('.mode[data-duel-mode]')
    expect(cards.map((c) => c.attributes('data-duel-mode'))).toEqual(['ai', 'duo', 'online'])
    expect(cards.map((c) => c.find('.mode-pic').exists())).toEqual([true, true, true])
    expect(w.find('.mode.on').attributes('data-duel-mode')).toBe('ai')
    expect(w.findAll('.mode[data-mode]')).toHaveLength(0)
    expect(shown(w.find('.mode-desc'))).toBe(ui('battle.duel.ai.desc'))
    const panel = w.find('.hero-select')
    expect(panel.exists()).toBe(true)
    expect(shown(panel.find('.hs-title'))).toContain('选英雄')
    expect(shown(panel.find('.hs-rule'))).toBe(ui('battle.duel.tip'))
    const btn = w.find('.start-btn')
    expect(btn.classes()).toContain('duel')
    expect(shown(btn)).toContain('开战')
    // 配置面板：这个页签下没有「选游戏」
    await w.find('.config-btn').trigger('click')
    await settle()
    expect(document.body.textContent).not.toContain('选游戏')
  })

  it('选英雄：打机器人时 P2 是光能机器人；点头像换上并记进偏好（英雄就是我的小动物）；🎲 回到随机；两人一台两边各一排、互不相同', async () => {
    const w = await mountAt(`/battle/new/${KP}`)
    const store = useBattleStore()
    await w.find('.format[data-format="duel"]').trigger('click')
    let cards = w.findAll('.hs-card')
    expect(cards.map((c) => c.find('.hs-tag').text())).toEqual(['P1', 'P2'])
    expect(cards[1]!.attributes('data-hero')).toBe('robot')
    expect(shown(cards[1]!)).toContain('光能机器人')
    expect(shown(cards[1]!)).toContain('激光光炮')
    expect(shown(cards[1]!.find('.hs-name'))).toBe('机器人')
    expect(w.find('.hs-vs').text()).toBe('VS')
    // 没选过：随机到的那个，骰子亮着
    expect(w.findAll('.hs-picks')).toHaveLength(1)
    const picks = w.findAll('.hs-picks .hs-pick')
    expect(picks.map((p) => p.attributes('data-pick'))).toEqual(['random', 'bear', 'pig', 'panda', 'monkey', 'rabbit', 'cat'])
    expect(w.find('.hs-pick.on').attributes('data-pick')).toBe('random')
    expect(cards[0]!.find('.hs-dice').exists()).toBe(true)
    expect(cards[0]!.attributes('data-hero')).toBe(store.identities().me.avatar)
    await w.find('.hs-pick[data-pick="cat"]').trigger('click')
    expect(store.prefs.avatars.me).toBe('cat')
    expect(savedPrefs().avatars).toMatchObject({ me: 'cat' })
    cards = w.findAll('.hs-card')
    expect(cards[0]!.attributes('data-hero')).toBe('cat')
    expect(shown(cards[0]!)).toContain('闪电小猫')
    expect(shown(cards[0]!)).toContain('雷霆一击')
    expect(cards[0]!.find('.hs-dice').exists()).toBe(false)
    expect(w.find('.hs-pick.on').attributes('data-pick')).toBe('cat')
    expect(cards[0]!.findComponent(HeroPortrait).props()).toMatchObject({ kind: 'cat', team: 'red', view: 'full' })
    await w.find('.hs-pick[data-pick="random"]').trigger('click')
    expect(store.prefs.avatars.me).toBeNull()
    // 两人一台
    await w.find('.mode[data-duel-mode="duo"]').trigger('click')
    expect(shown(w.find('.mode-desc'))).toBe(ui('battle.duel.duo.desc'))
    cards = w.findAll('.hs-card')
    expect(cards[1]!.attributes('data-hero')).not.toBe('robot')
    expect(cards[1]!.attributes('data-hero')).not.toBe(cards[0]!.attributes('data-hero'))
    const groups = w.findAll('.hs-picks')
    expect(groups.map((g) => g.attributes('data-side'))).toEqual(['me', 'right'])
    expect(groups.map((g) => g.find('.hs-picks-tag').text())).toEqual(['P1', 'P2'])
    await groups[1]!.find('.hs-pick[data-pick="panda"]').trigger('click')
    expect(store.prefs.avatars.right).toBe('panda')
    expect(w.findAll('.hs-card')[1]!.attributes('data-hero')).toBe('panda')
    expect(shown(w.findAll('.hs-card')[1]!)).toContain('竹林飞叶')
    // 各用各的：对手还不知道是谁
    if (useRoomStore().available) {
      await w.find('.mode[data-duel-mode="online"]').trigger('click')
      const rival = w.findAll('.hs-card')[1]!
      expect(rival.classes()).toContain('unknown')
      expect(rival.find('.hs-mystery').exists()).toBe(true)
      expect(shown(rival.find('.hs-name'))).toBe('对手')
      expect(w.findAll('.hs-picks')).toHaveLength(1)
      expect(shown(w.find('.start-btn'))).toContain(ui('room.create'))
    }
  })

  it('页签与卡记进偏好：下次进来还是英雄对决、上次那张卡；存档里不认识的值回到默认', async () => {
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ v: 2, format: 'duel', duelMode: 'duo', avatars: { me: 'pig', right: 'monkey' } }))
    const w = await mountAt(`/battle/new/${KP}`)
    expect(w.find('.format.on').attributes('data-format')).toBe('duel')
    expect(w.find('.mode.on').attributes('data-duel-mode')).toBe('duo')
    expect(w.findAll('.hs-card').map((c) => c.attributes('data-hero'))).toEqual(['pig', 'monkey'])
    w.unmount()
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ format: 'nope', duelMode: 'practice' }))
    setActivePinia(createPinia())
    const store = useBattleStore()
    expect(store.prefs.format).toBe('battle')
    expect(store.prefs.duelMode).toBe('ai')
  })
})

describe('英雄对决：竞技场（B78 / B79）', () => {
  it('开战：进竞技场、地址带着 skin；深色主题、横贯顶部的舞台、HUD 两条 800 的体力；队区与题目照旧；偏好记住', async () => {
    localStorage.setItem(BATTLE_KEY, JSON.stringify({ v: 2, names: { me: '乐乐', left: '', right: '' }, avatars: { me: 'bear', right: null } }))
    const w = await mountAt(`/battle/new/${KP}`)
    await w.find('.format[data-format="duel"]').trigger('click')
    await w.find('.start-btn').trigger('click')
    await until(pathIs(`/battle/local/${KP}`))
    expect(router.currentRoute.value.query).toEqual({ mode: 'ai', skin: DUEL_SKIN })
    const store = useBattleStore()
    expect(store.state?.skin).toBe(DUEL_SKIN)
    expect(savedPrefs()).toMatchObject({ format: 'duel', duelMode: 'ai' })
    const arena = w.find('.arena')
    expect(arena.classes()).toContain('theme-duel')
    expect(w.find('.strip.stage').exists()).toBe(true)
    const hud = w.findComponent(DuelHud)
    expect(hud.exists()).toBe(true)
    expect(hud.findAll('.plate').map((p) => p.attributes('data-hp'))).toEqual(['800', '800'])
    expect(hud.findAll('.name').map((n) => n.text())).toEqual(['乐乐', '机器人'])
    expect(hud.findAllComponents(HeroPortrait).map((p) => p.props('kind'))).toEqual(['bear', 'robot'])
    // 两个队区和作答区还在
    expect(w.findAll('.team')).toHaveLength(2)
    // 规则卡讲的是英雄对决
    expect(shown(w.find('.countdown'))).toContain('英雄对决开始啦')
  })

  it('直接开带 skin 的地址（刷新）也是英雄对决；别的游戏不带深色主题', async () => {
    const w = await mountAt(`/battle/local/${KP}?mode=duo&skin=${DUEL_SKIN}`)
    await settle()
    expect(useBattleStore().state?.skin).toBe(DUEL_SKIN)
    expect(w.find('.arena').classes()).toContain('theme-duel')
    expect(w.findComponent(DuelHud).findAll('.tag').map((t) => t.text())).toEqual(['P1', 'P2'])
    w.unmount()
    const plain = await mountAt(`/battle/local/${KP}?mode=ai`)
    await settle()
    expect(plain.find('.arena').classes()).not.toContain('theme-duel')
    expect(plain.findComponent(DuelHud).exists()).toBe(false)
    expect(plain.find('.strip.stage').exists()).toBe(false)
  })

  it('打完一局：对方的体力一格一格掉到 0，结果页照旧三个按钮；「下一章」接着是英雄对决、地址还带着 skin', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] })
    const w = await mountAt(`/battle/local/${KP}?mode=ai&skin=${DUEL_SKIN}`)
    await settle()
    const store = useBattleStore()
    store.beginPlay()
    await settle()
    const hud = w.findComponent(DuelHud)
    const blueHp = () => Number(hud.find('.plate.blue').attributes('data-hp'))
    // 先让页面看到新比分（HUD 这时才开始等招式飞到），再推进时间
    const hit = async (): Promise<void> => {
      store.submit('left', correctOf(store.questionOf(store.state!.players[0]!)))
      await settle()
      vi.advanceTimersByTime(1500)
      await settle()
    }
    await hit()
    expect(store.state!.score.red).toBe(1)
    expect(blueHp()).toBe(700)
    for (let i = 1; i < 8; i++) await hit()
    expect(store.state!.phase).toBe('ended')
    expect(blueHp()).toBe(0)
    vi.advanceTimersByTime(3100)
    await settle()
    expect(w.find('.result').exists()).toBe(true)
    expect(w.findAll('.result .big-btn')).toHaveLength(3)
    expect(hud.find('.ko').exists()).toBe(false) // 结果页出来了，K.O. 收起
    const next = nextKp(KP)!
    await w.find('.result .next-btn').trigger('click')
    await until(pathIs(`/battle/local/${next}`))
    expect(router.currentRoute.value.query).toEqual({ mode: 'ai', skin: DUEL_SKIN })
    expect(store.state?.kpId).toBe(next)
    expect(store.state?.skin).toBe(DUEL_SKIN)
    expect(w.find('.arena').classes()).toContain('theme-duel')
    expect(blueHp()).toBe(800)
  })
})
