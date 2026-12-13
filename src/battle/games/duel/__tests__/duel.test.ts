import { describe, expect, it } from 'vitest'
import { createRng } from '@/engine'
import type { GameState } from '@/battle/game/contract'
import { stubCanvas, stubCtx } from '@/battle/game/__tests__/stub'
import { HERO_KINDS, type HeroKind } from '@/battle/duel'
import { drawHero, heroTop, restPose } from '@/battle/game/sprites/hero'
import { createDuelGame } from '..'
import { DuelModel, FLIGHT, IMPACT_TIME, KO_FALL, STAGGER, ULT_CHARGE, ULT_GAP, ULT_SHOTS, ULT_TIME, WINDUP, layoutDuel } from '../model'
import { FLASH_MAX, flashAlpha, renderBackground, renderDynamic, renderFrame } from '../render'

const snap = (red: number, blue: number, phase: GameState['phase'] = 'playing', winner: GameState['winner'] = null): GameState => ({
  red,
  blue,
  target: 8,
  phase,
  winner,
  lastPoint: null,
  avatars: { red: 'bear', blue: 'rabbit' },
})

function settle(m: DuelModel, seconds = ULT_TIME + STAGGER * 8 + KO_FALL + 1): void {
  for (let t = 0; t < seconds; t += 1 / 60) m.step(1 / 60)
}
function fresh(seed = 1, reducedMotion = false): DuelModel {
  const m = new DuelModel(createRng(seed), { reducedMotion })
  m.layout(1000, 300, false)
  m.setState(snap(0, 0, 'countdown'))
  m.setState(snap(0, 0, 'playing'))
  return m
}

describe('英雄对决 · 模型（B77 / B78）', () => {
  it('0…8 × 0…8 每个比分落稳后：每边挨的下数 = 对方的分、招式都落了地；打完的一方坐下、对方欢呼；回到比赛中收回', () => {
    const m = new DuelModel(createRng(1))
    m.layout(1000, 300, false)
    for (let red = 0; red <= 8; red++) {
      for (let blue = 0; blue <= 8; blue++) {
        const won = red >= 8 ? 'red' : blue >= 8 ? 'blue' : null
        m.setState(snap(red, blue, won ? 'ended' : 'playing', won))
        settle(m)
        expect(m.fighters[1].taken, `${red}:${blue}`).toBe(red)
        expect(m.fighters[0].taken, `${red}:${blue}`).toBe(blue)
        expect(m.shots).toHaveLength(0)
        expect(m.impacts).toHaveLength(0)
        if (won) {
          const w = won === 'red' ? 0 : 1
          expect(m.fighters[1 - w]!.ko).toBeGreaterThanOrEqual(KO_FALL)
          expect(m.fighters[w]!.mood).toBe('win')
          expect(m.fighters[1 - w]!.mood).toBe('lose')
          expect(m.poseOf(1 - w).dizzy).toBeGreaterThan(0)
          expect(m.poseOf(1 - w).sit).toBeGreaterThan(0.9)
        } else {
          for (const f of m.fighters) {
            expect(f.ko).toBe(-1)
            expect(f.mood).toBe('idle')
          }
        }
      }
      m.setState(snap(red, 0))
      settle(m)
    }
  })

  it('得分：抬手 → 招式从出招的一方飞向对方 → 打到了对方才多挨一下、往后一仰；一次几分一下一下错开；差太多直接摆好', () => {
    const m = fresh(7)
    expect(m.kinds).toEqual(['bear', 'rabbit'])
    const x0 = m.heroXOf(1)
    m.setState(snap(1, 0))
    m.onEvent({ type: 'point', team: 'red', playerId: 'a', streak: 1 })
    expect(m.shots).toHaveLength(1)
    expect(m.shots[0]).toMatchObject({ from: 0, target: 1, ult: false, damage: true })
    expect(m.fighters[0].cast).toBe(0)
    expect(m.fighters[1].taken).toBe(0) // 还没打到
    // 抬手的时候招式还没出手
    for (let t = 0; t < WINDUP * 0.5; t += 1 / 120) m.step(1 / 120)
    expect(m.shots[0]!.t).toBe(0)
    for (let t = 0; t < WINDUP * 0.5 + FLIGHT * 0.5; t += 1 / 120) m.step(1 / 120)
    const mid = m.shotAt(m.shots[0]!)
    expect(mid.x).toBeGreaterThan(m.heroXOf(0))
    expect(mid.x).toBeLessThan(m.heroXOf(1))
    expect(m.fighters[1].taken).toBe(0)
    settle(m, FLIGHT * 0.6 + 0.02)
    expect(m.shots).toHaveLength(0)
    expect(m.fighters[1].taken).toBe(1)
    expect(m.impacts).toHaveLength(1)
    expect(m.fighters[1].hurt.value).toBeGreaterThan(0.5)
    expect(m.heroXOf(1)).toBeGreaterThan(x0) // 蓝队在右边，往后是往右
    expect(m.poseOf(1).hurt).toBeGreaterThan(0)
    expect(m.particles.count).toBeGreaterThan(0)
    settle(m, IMPACT_TIME + 1)
    expect(m.impacts).toHaveLength(0)
    expect(m.heroXOf(1)).toBeCloseTo(x0, 0)
    // 一次两分：两发错开
    m.setState(snap(3, 0))
    expect(m.shots).toHaveLength(2)
    expect(m.shots[1]!.delay - m.shots[0]!.delay).toBeCloseTo(STAGGER, 5)
    settle(m)
    expect(m.fighters[1].taken).toBe(3)
    // 一下差太多（断线重连）：不一下一下打
    m.setState(snap(3, 6))
    expect(m.shots).toHaveLength(0)
    expect(m.fighters[0].taken).toBe(6)
    expect(m.sprint).toBe(true)
    // 分数变少（新一局）：直接摆好
    m.setState(snap(0, 0, 'countdown'))
    expect(m.fighters.map((f) => f.taken)).toEqual([0, 0])
    expect(m.fighters.map((f) => f.mood)).toEqual(['ready', 'ready'])
    expect(m.particles.count).toBe(0)
  })

  it('连对满三题是大招：事件先到或快照先到都是三连发、只有第一发算数；蓄力时全场变暗；连对 1、2、4 题不是', () => {
    // 事件先到（多设备）
    const a = fresh(3)
    a.onEvent({ type: 'point', team: 'red', playerId: 'a', streak: 3 })
    a.setState(snap(1, 0))
    expect(a.shots).toHaveLength(ULT_SHOTS)
    expect(a.shots.every((s) => s.ult)).toBe(true)
    expect(a.shots.filter((s) => s.damage)).toHaveLength(1)
    expect(a.shots[0]!.delay).toBeCloseTo(ULT_CHARGE, 5)
    expect(a.shots[1]!.delay - a.shots[0]!.delay).toBeCloseTo(ULT_GAP, 5)
    expect(a.fighters[0].castUlt).toBe(true)
    let dim = 0
    let lift = 0
    for (let t = 0; t < ULT_CHARGE; t += 1 / 60) {
      a.step(1 / 60)
      dim = Math.max(dim, a.dim)
      lift = Math.max(lift, a.poseOf(0).lift)
    }
    expect(dim).toBeGreaterThan(0.6)
    expect(lift).toBeGreaterThan(0.1) // 升空蓄力
    expect(a.fighters[1].taken).toBe(0)
    settle(a)
    expect(a.fighters[1].taken).toBe(1) // 伤害和平常一样
    expect(a.dim).toBeLessThan(0.05)
    // 快照先到（单设备）：还在抬手就改成大招
    const b = fresh(4)
    b.setState(snap(0, 1))
    expect(b.shots).toHaveLength(1)
    expect(b.shots[0]!.ult).toBe(false)
    b.onEvent({ type: 'point', team: 'blue', playerId: 'b', streak: 6 })
    expect(b.shots).toHaveLength(ULT_SHOTS)
    expect(b.shots.every((s) => s.ult && s.from === 1)).toBe(true)
    expect(b.fighters[1].castUlt).toBe(true)
    settle(b)
    expect(b.fighters[0].taken).toBe(1)
    // 不是 3 的倍数：平常的一招
    for (const streak of [1, 2, 4, 5]) {
      const c = fresh(5)
      c.onEvent({ type: 'point', team: 'red', playerId: 'a', streak })
      c.setState(snap(1, 0))
      expect(c.shots, String(streak)).toHaveLength(1)
      expect(c.shots[0]!.ult).toBe(false)
    }
  })

  it('答错：手上的能量球散了，什么都不掉；答对不跳起来欢呼（那一拍是出招）；比赛外的答错不演', () => {
    const m = fresh(6)
    m.setState(snap(2, 1))
    settle(m)
    m.onEvent({ type: 'answered', playerId: 'b', team: 'blue', index: 3, correct: false, given: '9' })
    expect(m.fighters[1].fizzle.value).toBe(1)
    expect(m.fighters[0].fizzle.value).toBe(0)
    expect(m.shots).toHaveLength(0)
    settle(m, 2)
    expect(m.fighters.map((f) => f.taken)).toEqual([1, 2])
    m.onEvent({ type: 'answered', playerId: 'a', team: 'red', index: 3, correct: true, given: '1' })
    expect(m.fighters[0].act.rightT).toBe(-1)
    m.setState(snap(0, 0, 'countdown'))
    expect(m.fighters[1].fizzle.value).toBe(0)
    m.onEvent({ type: 'answered', playerId: 'b', team: 'blue', index: 0, correct: false, given: '9' })
    expect(m.fighters[1].fizzle.value).toBe(0)
  })

  it('一题里的表演（B72）：等久了头边冒泡泡；有人在按只亮他那一队；小图标画在头的外侧、不顶到盒子上面的血条里', () => {
    const m = fresh(8)
    m.setState(snap(3, 2))
    settle(m, 5)
    expect(m.fighters[0].act.pose().think).toBeGreaterThan(0.9)
    m.setState({ ...snap(3, 2), inputs: { red: '1' } })
    expect(m.fighters[0].act.bulbT).toBe(0)
    expect(m.fighters[1].act.bulbT).toBe(-1)
    for (const kinds of [['rabbit', 'robot'], ['bear', 'cat']] as [HeroKind, HeroKind][]) {
      m.setState({ ...snap(3, 2), avatars: { red: kinds[0] === 'robot' ? undefined : kinds[0], blue: kinds[1] === 'robot' ? undefined : kinds[1] } })
      for (let i = 0; i < 2; i++) {
        const at = m.fxAnchor(i)
        expect(at.y).toBeGreaterThan(m.geo.H * 0.2)
        expect(at.y).toBeLessThan(m.geo.floorY)
        // 往外侧（红队在左、蓝队在右）
        if (i === 0) expect(at.x).toBeLessThan(m.heroXOf(0))
        else expect(at.x).toBeGreaterThan(m.heroXOf(1))
      }
    }
  })

  it('连对、反超、还差一分、决胜题、到一半、点一下：各有一点小花样，不改体力', () => {
    const m = fresh(9)
    m.setState(snap(4, 4))
    settle(m)
    m.onEvent({ type: 'streak', team: 'red', playerId: 'a', n: 3 })
    expect(m.fighters[0].flare.value).toBe(1)
    m.onEvent({ type: 'lead', team: 'blue' })
    expect(m.fighters[0].surprise.value).toBe(1)
    m.onEvent({ type: 'nearWin', team: 'blue' })
    expect(m.fighters[1].flare.value).toBe(1)
    m.onEvent({ type: 'deuce' })
    expect(m.fighters.map((f) => f.flare.value)).toEqual([1, 1])
    m.fighters[0].poke.value = 0
    m.onEvent({ type: 'half', team: 'red' })
    expect(m.fighters[0].poke.value).toBe(1)
    m.fighters[1].poke.value = 0
    m.poke('blue')
    expect(m.fighters[1].poke.value).toBe(1)
    expect(m.poseOf(1).lift).toBeGreaterThan(0)
    expect(m.fighters.map((f) => f.taken)).toEqual([4, 4])
    expect(m.focus('red').x).toBeCloseTo(m.chestAt(0).x, 5)
  })

  it('终局：最后一招打到了负方才坐下转星星、胜方欢呼、放礼花、镜头推近；晚进来的观战者直接是收尾的样子', () => {
    const m = fresh(11)
    m.setState(snap(7, 5))
    settle(m)
    m.particles.clear()
    m.setState(snap(8, 5, 'ended', 'red'))
    m.onEvent({ type: 'point', team: 'red', playerId: 'a', streak: 1 })
    m.onEvent({ type: 'finished', winner: 'red' })
    expect(m.fighters[1].ko).toBe(-1) // 招式还在路上
    expect(m.sprint).toBe(false)
    settle(m, WINDUP + FLIGHT + 0.05)
    expect(m.fighters[1].taken).toBe(8)
    expect(m.fighters[1].ko).toBeGreaterThanOrEqual(0)
    expect(m.fighters.map((f) => f.mood)).toEqual(['win', 'lose'])
    expect(m.zoom).toBeLessThan(0.2)
    settle(m, KO_FALL + 2.5)
    expect(m.poseOf(1).dizzy).toBeGreaterThan(0)
    expect(m.poseOf(0).happy).toBeGreaterThan(0)
    expect(m.zoom).toBeGreaterThan(0.9)
    expect(m.particles.count).toBeGreaterThan(0)
    // 晚进来
    const late = new DuelModel(createRng(12))
    late.layout(1000, 300, false)
    late.setState(snap(3, 8, 'ended', 'blue'))
    expect(late.fighters[0].taken).toBe(8)
    expect(late.fighters[0].ko).toBeGreaterThanOrEqual(KO_FALL)
    expect(late.fighters.map((f) => f.mood)).toEqual(['lose', 'win'])
    expect(late.shots).toHaveLength(0)
    expect(late.zoom).toBe(1)
  })

  it('紧凑版、reduced-motion、降级都不抛错；几何自洽：两个英雄不出界、不重叠，头顶留得出血条的位置；10000 步很快', () => {
    for (const [W, H, compact] of [
      [1024, 269, false],
      [844, 117, true],
      [1366, 330, false],
      [640, 196, false],
      [568, 92, true],
    ] as const) {
      const g = layoutDuel(W, H, compact)
      expect(g.heroH).toBeGreaterThan(20)
      expect(g.floorY).toBeLessThanOrEqual(H)
      expect(g.floorY - g.heroH * heroTop('rabbit')).toBeGreaterThanOrEqual(-1)
      expect(g.heroX[0] - g.heroH * 0.5).toBeGreaterThanOrEqual(0)
      expect(g.heroX[1] + g.heroH * 0.5).toBeLessThanOrEqual(W)
      expect(g.heroX[1] - g.heroX[0]).toBeGreaterThan(g.heroH * 1.2)
      expect(g.horizonY).toBeLessThan(g.floorY)
    }
    const quiet = new DuelModel(createRng(3), { reducedMotion: true })
    quiet.layout(844, 117, true)
    expect(quiet.geo.compact).toBe(true)
    quiet.setState(snap(0, 0, 'countdown'))
    quiet.setState(snap(0, 0, 'playing'))
    quiet.onEvent({ type: 'point', team: 'red', playerId: 'a', streak: 3 })
    quiet.setState(snap(1, 0))
    expect(quiet.shots).toHaveLength(1) // 不放三连发
    expect(quiet.shots[0]!.ult).toBe(false)
    settle(quiet, 0.5)
    expect(quiet.fighters[1].taken).toBe(1)
    expect(quiet.particles.count).toBe(0)
    expect(quiet.shake.value).toBe(0)
    expect(quiet.poseOf(0).lift).toBe(0)
    quiet.setState(snap(8, 0, 'ended', 'red'))
    settle(quiet, 1)
    expect(quiet.fighters[1].ko).toBeGreaterThanOrEqual(KO_FALL)
    const m = fresh(5)
    m.degrade(2)
    m.setState(snap(1, 0))
    settle(m)
    m.poke('red')
    m.setState(snap(8, 0, 'ended', 'red'))
    settle(m)
    expect(m.particles.count).toBe(0)
    const t0 = performance.now()
    for (let i = 0; i < 10000; i++) m.step(1 / 60)
    expect(performance.now() - t0).toBeLessThan(400)
  })
})

describe('英雄对决 · 渲染冒烟', () => {
  it('七个英雄、两队、几种姿势在假 ctx 上都画得出来，save / restore 成对', () => {
    for (const kind of HERO_KINDS) {
      for (const team of ['red', 'blue'] as const) {
        const ctx = stubCtx()
        const dir = team === 'red' ? 1 : -1
        drawHero(ctx, 100, 200, 120, kind, team, restPose(dir))
        drawHero(ctx, 100, 200, 120, kind, team, { ...restPose(dir), hurt: 1, dizzy: 1, sit: 1, orb: 0 })
        drawHero(ctx, 100, 200, 120, kind, team, { ...restPose(dir), happy: 1, hand: { x: 0.3, y: -1 }, aura: 1, lift: 0.2 })
        expect(ctx.calls.length, kind).toBeGreaterThan(100)
        expect(ctx.count('save'), kind).toBe(ctx.count('restore'))
      }
    }
  })

  it('背景与每帧动态的绘制调用有上限（大招 + 终局礼花时最多），降级后更少；闪光不超过 0.3', () => {
    const m = fresh(2)
    const bg = stubCtx()
    renderBackground(bg, m.geo)
    expect(bg.calls.length).toBeGreaterThan(100)
    expect(bg.calls.length).toBeLessThan(2500)
    expect(bg.count('save')).toBe(bg.count('restore'))
    m.onEvent({ type: 'point', team: 'red', playerId: 'a', streak: 3 })
    m.setState({ ...snap(1, 0), inputs: { blue: '12' } })
    let most = 0
    for (let i = 0; i < 90; i++) {
      m.step(1 / 60)
      const d = stubCtx()
      renderFrame(d, m, null)
      most = Math.max(most, d.calls.length)
      expect(d.count('save')).toBe(d.count('restore'))
    }
    m.setState(snap(8, 0, 'ended', 'red'))
    for (let i = 0; i < 200; i++) {
      m.step(1 / 60)
      if (i % 10 !== 0) continue
      const d = stubCtx()
      renderDynamic(d, m)
      most = Math.max(most, d.calls.length)
      expect(d.count('save')).toBe(d.count('restore'))
    }
    expect(most).toBeGreaterThan(300)
    expect(most).toBeLessThan(2500)
    // 降级：去掉拖尾、聚光灯与粒子
    const low = fresh(2)
    low.degrade(3)
    low.setState(snap(1, 0))
    low.step(WINDUP + FLIGHT * 0.5)
    const d = stubCtx()
    renderDynamic(d, low)
    const full = fresh(2)
    full.setState(snap(1, 0))
    full.step(WINDUP + FLIGHT * 0.5)
    const f = stubCtx()
    renderDynamic(f, full)
    expect(d.calls.length).toBeLessThan(f.calls.length)
    // 闪光：亮度封顶；一个大招只闪一下（三连发不连着闪），最后一下再闪一次；reduced-motion 不闪
    const lit = fresh(2)
    lit.flash.kick(5)
    expect(FLASH_MAX).toBeLessThanOrEqual(0.3)
    expect(flashAlpha(lit)).toBe(FLASH_MAX)
    const still = fresh(2, true)
    still.flash.kick(1)
    expect(flashAlpha(still)).toBe(0)
    for (const final of [false, true]) {
      const u = fresh(2)
      if (final) {
        u.setState(snap(7, 0))
        for (let i = 0; i < 400; i++) u.step(1 / 60)
      }
      u.onEvent({ type: 'point', team: 'red', playerId: 'a', streak: 3 })
      u.setState(final ? snap(8, 0, 'ended', 'red') : snap(1, 0))
      let flashes = 0
      let prev = u.flash.value
      for (let i = 0; i < 120; i++) {
        u.step(1 / 60)
        if (u.flash.value > prev) flashes++
        prev = u.flash.value
      }
      expect(flashes, final ? '最后一下是大招' : '大招').toBe(1)
    }
  })
})

describe('英雄对决 · 游戏模块（B34 契约）', () => {
  it('挂载 → 喂状态 / 事件 → 逐帧 → 改尺寸 → 降级 → 点一下 → 终局特写 → 卸载，全程不抛错；没有 ctx 也不抛错', () => {
    for (const ctx of [stubCtx(), null]) {
      const game = createDuelGame()
      expect(game.meta.id).toBe('duel')
      // 没挂载时什么都不做
      game.tick(1 / 60)
      game.setState(snap(1, 0))
      expect(game.focus?.('red')).toBeNull()
      game.mount({ canvas: stubCanvas(ctx), width: 1000, height: 300, dpr: 2, compact: false, reducedMotion: false })
      game.setState(snap(0, 0, 'countdown'))
      game.onEvent({ type: 'countdown' })
      game.setState(snap(0, 0, 'playing'))
      game.onEvent({ type: 'go' })
      for (let red = 0; red <= 8; red++) {
        const won = red >= 8
        game.setState(snap(red, Math.min(red, 3), won ? 'ended' : 'playing', won ? 'red' : null))
        game.onEvent({ type: 'point', team: 'red', playerId: 'a', streak: red })
        if (won) game.onEvent({ type: 'finished', winner: 'red' })
        for (let i = 0; i < 20; i++) game.tick(1 / 60)
      }
      game.poke?.(100, 100, 'red')
      const at = game.focus?.('red')
      expect(at && at.x > 0 && at.y > 0).toBe(true)
      game.resize(844, 117, 3)
      game.degrade?.(1)
      game.degrade?.(3)
      game.tick(1 / 60)
      game.pause()
      game.resume()
      if (ctx) expect(ctx.calls.length).toBeGreaterThan(500)
      game.destroy()
      game.tick(1 / 60)
    }
  })
})
