// @vitest-environment happy-dom
// 英雄对决舞台上的 HUD（B77 / B79）：体力 = (目标分 − 对方的分) × 100，招式打到了才掉；能量、连击、大招光带、K.O.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { setLang } from '@/engine/i18n'
import { beginPlay, createMatch, startMatch } from '@/battle/match'
import { hitDelayMs } from '@/battle/duel'
import type { MatchState, SeqEvent } from '@/battle/protocol'
import DuelHud from '@/components/battle/duel/DuelHud.vue'
import HeroPortrait from '@/components/battle/duel/HeroPortrait.vue'

function shown(w: { element: Element }): string {
  const clone = w.element.cloneNode(true) as Element
  clone.querySelectorAll('rt').forEach((rt) => rt.remove())
  return clone.textContent ?? ''
}

function playing(vsRobot = false): MatchState {
  const m = startMatch(
    createMatch({
      kpId: 's1-04-simple-addsub',
      skin: 'duel',
      players: [
        { id: 'a', name: '乐乐', team: 'red', avatar: 'bear' },
        vsRobot ? { id: 'ai', name: '机器人', team: 'blue', kind: 'ai' } : { id: 'b', name: '小宇', team: 'blue', avatar: 'rabbit' },
      ],
    }),
    { a: 1, b: 2, ai: 2 },
    1000,
  )
  return beginPlay(m, 4000)
}
/** 红 / 蓝队得到 score 分，答对的那个人连对 streak 题 */
function scored(s: MatchState, red: number, blue: number, streaks: { a?: number; b?: number } = {}): MatchState {
  return {
    ...s,
    score: { red, blue },
    players: s.players.map((p) => ({ ...p, streak: (p.team === 'red' ? streaks.a : streaks.b) ?? p.streak })),
  }
}
const point = (seq: number, team: 'red' | 'blue', streak: number): SeqEvent => ({ seq, e: { type: 'point', team, playerId: team === 'red' ? 'a' : 'b', streak } })
const hp = (w: ReturnType<typeof mount>, team: string) => Number(w.find(`.plate[data-team="${team}"]`).attributes('data-hp'))

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  vi.useRealTimers()
  setLang('zh')
})

describe('英雄对决 · HUD（B77 / B79）', () => {
  it('两边各一块：头像、P1 / P2、名字、满体力 800 / 800、三格空的能量；中间 VS 与用时；机器人写「机器人」、是光能机器人', () => {
    const w = mount(DuelHud, { props: { state: playing(), events: [], elapsed: '00:07' } })
    const plates = w.findAll('.plate')
    expect(plates.map((p) => p.attributes('data-team'))).toEqual(['red', 'blue'])
    expect(plates.map((p) => p.find('.tag').text())).toEqual(['P1', 'P2'])
    expect(plates.map((p) => p.find('.name').text())).toEqual(['乐乐', '小宇'])
    expect(plates.map((p) => p.find('.hp-num').text().replace(/\s/g, ''))).toEqual(['800/800', '800/800'])
    expect(plates.map((p) => p.find('.hp-fill').attributes('style'))).toEqual(['width: 100%;', 'width: 100%;'])
    expect(plates.map((p) => p.findAll('.energy i')).map((l) => l.length)).toEqual([3, 3])
    expect(w.findAll('.energy i.on')).toHaveLength(0)
    expect(w.find('.combo').exists()).toBe(false)
    expect(w.find('.vs').text()).toBe('VS')
    expect(w.find('.clock').text()).toBe('00:07')
    expect(w.findAllComponents(HeroPortrait).map((p) => p.props('kind'))).toEqual(['bear', 'rabbit'])
    expect(w.find('.dmg').exists()).toBe(false)
    expect(w.find('.ult').exists()).toBe(false)
    expect(w.find('.ko').exists()).toBe(false)
    const robot = mount(DuelHud, { props: { state: playing(true), events: [], elapsed: '00:00' } })
    expect(robot.findAll('.name').map((n) => n.text())).toEqual(['乐乐', '机器人'])
    expect(robot.findAllComponents(HeroPortrait).map((p) => p.props('kind'))).toEqual(['bear', 'robot'])
  })

  it('红队答对一题：蓝队的体力等招式打到了才掉 100、跳出「−100」、头像一震；能量亮一格；连对两题写「连击 ×2」', async () => {
    const s0 = playing()
    const w = mount(DuelHud, { props: { state: s0, events: [], elapsed: '00:01' } })
    await w.setProps({ state: scored(s0, 1, 0, { a: 1 }), events: [point(1, 'red', 1)] })
    expect(hp(w, 'blue')).toBe(800) // 招式还在路上
    expect(w.find('.dmg').exists()).toBe(false)
    expect(w.findAll('.plate.red .energy i.on')).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(hitDelayMs(false) - 20)
    expect(hp(w, 'blue')).toBe(800)
    await vi.advanceTimersByTimeAsync(40)
    expect(hp(w, 'blue')).toBe(700)
    expect(hp(w, 'red')).toBe(800)
    expect(w.find('.plate.blue .hp-fill').attributes('style')).toBe('width: 87.5%;')
    expect(w.find('.plate.blue .hp-num').text().replace(/\s/g, '')).toBe('700/800')
    const dmg = w.find('.dmg')
    expect(dmg.text()).toBe('−100')
    expect(dmg.classes()).toContain('blue')
    expect(dmg.classes()).not.toContain('big')
    expect(w.find('.plate.blue').classes()).toContain('hit')
    expect(w.findAllComponents(HeroPortrait)[1]!.props('mood')).toBe('hurt')
    expect(w.find('.ult').exists()).toBe(false)
    await vi.advanceTimersByTimeAsync(1000)
    expect(w.find('.dmg').exists()).toBe(false)
    expect(w.find('.plate.blue').classes()).not.toContain('hit')
    await w.setProps({ state: scored(s0, 2, 0, { a: 2 }), events: [point(1, 'red', 1), point(2, 'red', 2)] })
    expect(w.findAll('.plate.red .energy i.on')).toHaveLength(2)
    expect(shown(w.find('.plate.red .combo'))).toBe('连击×2')
    expect(w.find('.plate.blue .combo').exists()).toBe(false)
    await vi.advanceTimersByTimeAsync(600)
    expect(hp(w, 'blue')).toBe(600)
  })

  it('连对满三题是大招：横过一条写着大招名字的光带（注音）、三格能量一起亮，蓄力更久才打到，伤害还是 100、数字更大；光带过一会儿收起', async () => {
    const s0 = scored(playing(), 2, 0, { a: 2 })
    const w = mount(DuelHud, { props: { state: s0, events: [point(1, 'red', 1), point(2, 'red', 2)], elapsed: '00:09' } })
    expect(hp(w, 'blue')).toBe(600) // 挂上来时直接是当时的体力
    await w.setProps({ state: scored(s0, 3, 0, { a: 3 }), events: [point(1, 'red', 1), point(2, 'red', 2), point(3, 'red', 3)] })
    const ult = w.find('.ult')
    expect(ult.exists()).toBe(true)
    expect(ult.classes()).toContain('red')
    expect(shown(ult)).toBe('大招烈焰流星')
    expect(ult.find('rt').exists()).toBe(true)
    expect(w.findAll('.plate.red .energy i.on')).toHaveLength(3)
    expect(w.find('.plate.red .energy').classes()).toContain('burst')
    await vi.advanceTimersByTimeAsync(hitDelayMs(false) + 20)
    expect(hp(w, 'blue')).toBe(600) // 大招要蓄力，比平常晚
    await vi.advanceTimersByTimeAsync(hitDelayMs(true) - hitDelayMs(false))
    expect(hp(w, 'blue')).toBe(500)
    expect(w.find('.dmg').text()).toBe('−100')
    expect(w.find('.dmg').classes()).toContain('big')
    await vi.advanceTimersByTimeAsync(1400)
    expect(w.find('.ult').exists()).toBe(false)
    // 连对归到这一轮的第 0 格（3 % 3）
    expect(w.findAll('.plate.red .energy i.on')).toHaveLength(0)
    expect(shown(w.find('.plate.red .combo'))).toBe('连击×3')
    // 蓝队的大招用蓝队英雄的名字
    await w.setProps({ state: scored(s0, 3, 1, { a: 0, b: 3 }), events: [point(4, 'blue', 3)] })
    expect(shown(w.find('.ult'))).toBe('大招冰雪风暴')
    expect(w.find('.ult').classes()).toContain('blue')
    // 英文界面
    setLang('en')
    await w.vm.$nextTick()
    expect(w.find('.ult').text()).toContain('Blizzard')
  })

  it('体力见底的一方条子变红闪；最后一下打到了才是 0 并砸下 K.O.，头像一个欢呼一个转星星；结果页出来后 K.O. 收起；新一局回满', async () => {
    const s0 = scored(playing(), 7, 6)
    const w = mount(DuelHud, { props: { state: s0, events: [], elapsed: '01:20' } })
    expect(hp(w, 'blue')).toBe(100)
    expect(hp(w, 'red')).toBe(200)
    expect(w.find('.plate.blue').classes()).toContain('low')
    expect(w.find('.duel-hud').classes()).toContain('sprint')
    await w.setProps({ state: { ...scored(s0, 8, 6), phase: 'ended', winner: 'red' }, events: [point(1, 'red', 1)] })
    expect(w.find('.ko').exists()).toBe(false) // 招式还在路上
    await vi.advanceTimersByTimeAsync(hitDelayMs(false) + 20)
    expect(hp(w, 'blue')).toBe(0)
    expect(w.find('.plate.blue').classes()).toContain('out')
    expect(w.find('.ko').exists()).toBe(true)
    expect(w.find('.ko').text()).toBe('K.O.')
    expect(w.findAllComponents(HeroPortrait).map((p) => p.props('mood'))).toEqual(['happy', 'dizzy'])
    expect(w.find('.duel-hud').classes()).not.toContain('sprint')
    await w.setProps({ quiet: true })
    expect(w.find('.ko').exists()).toBe(false)
    // 再来一局：倒数时直接回满，播报都收起
    await w.setProps({ state: { ...scored(s0, 0, 0), phase: 'countdown', winner: null }, quiet: false })
    expect([hp(w, 'red'), hp(w, 'blue')]).toEqual([800, 800])
    expect(w.find('.ko').exists()).toBe(false)
    expect(w.find('.dmg').exists()).toBe(false)
  })

  it('几个人一队的房间：标牌写队名、名字后面带人数；紧凑版带 compact 类名；卸载后不再有计时器回调', async () => {
    const base = playing()
    const team: MatchState = { ...base, players: [...base.players, { ...base.players[0]!, id: 'c', name: '丁丁' }] }
    const w = mount(DuelHud, { props: { state: team, events: [], elapsed: '00:00', compact: true } })
    expect(w.find('.duel-hud').classes()).toContain('compact')
    expect(w.findAll('.tag').map((t) => t.text())).toEqual(['红队', '蓝队'])
    expect(w.find('.plate.red .name').text()).toBe('乐乐 +1')
    await w.setProps({ state: scored(team, 1, 0), events: [point(1, 'red', 1)] })
    w.unmount()
    expect(() => vi.advanceTimersByTime(3000)).not.toThrow()
  })
})

describe('英雄对决 · 头像（B76）', () => {
  it('画在 canvas 上：没有 2D 上下文（测试环境）也不抛错；换英雄 / 换心情不抛错', async () => {
    const w = mount(HeroPortrait, { props: { kind: 'bear', team: 'red' } })
    expect(w.find('canvas').exists()).toBe(true)
    await w.setProps({ kind: 'robot', team: 'blue', mood: 'dizzy', view: 'full', dir: -1 })
    await w.setProps({ mood: 'happy' })
    w.unmount()
  })
})
