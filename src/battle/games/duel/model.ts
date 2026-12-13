/**
 * 英雄对决的纯模型（需求 B78）：快照 + 事件 + 时间 → 场景数据（两个英雄的姿势、飞着的招式、命中的光圈、粒子、镜头晃动、大招时的压暗）。
 * 消耗型：我得 1 分，我的英雄出一招打中对方，对方挨了几下 = 我的分；连对到 3 的倍数那一下是大招（三连发，伤害一样）。
 * 不碰 canvas，随机数可注种子，node 里可测；渲染在 render.ts。
 */
import type { RNG } from '@/engine'
import type { Team } from '@/battle/protocol'
import { CAST_WINDUP, DUEL_TEAM, HEROES, SHOT_FLIGHT, ULT_CHARGE as CHARGE, heroKinds, isUlt, type HeroKind } from '@/battle/duel'
import type { GameEvent, GameState } from '@/battle/game/contract'
import { Actor, teamInput, type Gesture } from '@/battle/game/engine/act'
import { ParticlePool } from '@/battle/game/engine/particles'
import { Blinker, Decay, advancePhase } from '@/battle/game/engine/rig'
import { clamp, clamp01, ease, lerp } from '@/battle/game/engine/tween'
import { HERO_HEAD, REST_BACK, REST_HAND, restPose, type HeroPose } from '@/battle/game/sprites/hero'

export interface DuelGeometry {
  W: number
  H: number
  compact: boolean
  /** 英雄脚下的地面、地面与远景交界的地平线 */
  floorY: number
  horizonY: number
  /** 两个英雄站的 x（红左蓝右）与身高 */
  heroX: [number, number]
  heroH: number
}

/**
 * 舞台是一整块横着的盒子（B77）：英雄一左一右，中间留给飞着的招式；顶上一条是页面画的血条（游戏不画），
 * 英雄的身高按「地面到血条下沿」算，长耳朵也不顶到血条
 */
export function layoutDuel(W: number, H: number, compact: boolean): DuelGeometry {
  const hud = compact ? H * 0.24 : Math.min(H * 0.26, 78)
  const floorY = H * (compact ? 0.93 : 0.88)
  const heroH = Math.max(16, Math.min((floorY - hud * 0.55) * 0.76, W * 0.22))
  // 两个英雄各站在左右四分之一处（页面的伤害数字按这个位置摆），窄的盒子里别贴边、也别挤到一起
  const half = Math.max(heroH * 0.9, Math.min(W * 0.26, W / 2 - heroH * 0.55))
  return { W, H, compact, floorY, horizonY: floorY - heroH * 0.36, heroX: [W / 2 - half, W / 2 + half], heroH }
}

/** 抬手蓄力 → 招式飞过去；一次出招的整个动作 */
export const WINDUP = CAST_WINDUP
export const FLIGHT = SHOT_FLIGHT
export const CAST_TIME = 0.6
/** 大招：升空蓄力 → 三连发（每发隔 ULT_GAP）→ 落地 */
export const ULT_CHARGE = CHARGE
export const ULT_GAP = 0.12
export const ULT_SHOTS = 3
export const ULT_TIME = 1.3
/** 一次要补几下时错开（多设备丢了快照、一次来两分） */
export const STAGGER = 0.2
/** 一次差得太多（晚进来的观战者、测试里直接跳比分）就不一下一下打了，直接摆好 */
export const CATCH_UP_MAX = 2
/** 最后一下打中：被打飞 → 一屁股坐下 */
export const KO_FALL = 0.75
/** 减少动画时招式到位的时长 */
export const FLIGHT_REDUCED = 0.12
export const SPRINT_FROM = 2
export const FIREWORK_ROUNDS = 4
export const FIREWORK_GAP = 0.45
/** 命中的光圈显示多久 */
export const IMPACT_TIME = 0.42
/** 等答题时的小动作（B72）：英雄不挠头不蹦，只张望、挥手、点头、伸个懒腰 */
export const DUEL_GESTURES: readonly Gesture[] = ['look', 'wave', 'nod', 'stretch']

export type FighterMood = 'idle' | 'ready' | 'win' | 'lose'

export class Fighter {
  readonly act: Actor
  readonly blink: Blinker
  /** 呼吸 / 原地蹦的相位 */
  breath: number
  hop: number
  /** 出招进行了多久（秒），−1 = 没在出招 */
  cast = -1
  castUlt = false
  /** 挨打：往后一仰、眯眼；被打退一小步 */
  hurt = new Decay(0.2)
  knock = new Decay(0.14)
  /** 被点了一下（B59）、能量一亮（连对、开始） */
  poke = new Decay(0.4)
  flare = new Decay(0.5)
  /** 答错：这一招没放出来，手上「噗」地冒一小团烟 */
  fizzle = new Decay(0.4)
  /** 被反超：一愣 */
  surprise = new Decay(0.5)
  mood: FighterMood = 'idle'
  moodT = 0
  /** 挨了几下（招式到了才算，画面上的；页面的血条按比分自己算） */
  taken = 0
  /** 被最后一下打飞后过了多久（秒），−1 = 没倒 */
  ko = -1

  constructor(
    readonly team: Team,
    rng: RNG,
  ) {
    this.act = new Actor(rng, DUEL_GESTURES)
    this.blink = new Blinker(rng)
    this.breath = rng.next() * Math.PI * 2
    this.hop = rng.next() * Math.PI * 2
  }

  setMood(m: FighterMood): void {
    if (this.mood !== m) {
      this.mood = m
      this.moodT = 0
    }
  }
}

/** 飞着的一招 */
export interface Shot {
  from: number
  target: number
  /** 0…1 飞到哪了；delay 是出手前还要等多久（抬手蓄力、大招升空、错开） */
  t: number
  delay: number
  ult: boolean
  /** 这一发算不算一下（大招的三连发只有第一发算，后两发是花） */
  damage: boolean
  /** 大招三连发里的第几发（弧线各不一样） */
  n: number
}

/** 命中的光圈 */
export interface Impact {
  x: number
  y: number
  t: number
  ult: boolean
  /** 谁打的（光圈用他的元素色） */
  from: number
}

export interface DuelOptions {
  reducedMotion: boolean
}

export class DuelModel {
  geo: DuelGeometry = layoutDuel(1000, 280, false)
  fighters: [Fighter, Fighter]
  kinds: [HeroKind, HeroKind] = ['bear', 'robot']
  shots: Shot[] = []
  impacts: Impact[] = []
  particles: ParticlePool
  /** 镜头晃动（命中）、全屏一闪（大招 / 最后一下，亮度封顶 0.3）、大招时把场景压暗 */
  shake = new Decay(0.12)
  flash = new Decay(0.1)
  dim = 0
  time = 0
  phase: GameState['phase'] = 'lobby'
  winner: Team | null = null
  target = 8
  sprint = false
  quality = 0
  /** 胜方的镜头特写 0…1（坐倒之后慢慢推近） */
  zoom = 0
  private ultAt: [number, number] = [-9, -9]
  private fireworkLeft = 0
  private fireworkT = 0
  private celebrated = false
  private readonly rng: RNG
  private readonly opts: DuelOptions

  constructor(rng: RNG, opts: DuelOptions = { reducedMotion: false }) {
    this.rng = rng
    this.opts = opts
    this.particles = new ParticlePool(96, () => rng.next())
    this.fighters = [new Fighter('red', rng), new Fighter('blue', rng)]
    this.layout(1000, 280, false)
  }

  get animated(): boolean {
    return !this.opts.reducedMotion
  }

  layout(W: number, H: number, compact: boolean): void {
    this.geo = layoutDuel(W, H, compact)
    // 位置都是按当前状态现算的，换了尺寸只要把飞着的招式与光圈收掉（下一帧按新尺寸接着画）
    for (const sh of this.shots) if (sh.damage) this.fighters[sh.target]!.taken += 1
    this.shots = []
    this.impacts = []
    this.particles.clear()
  }

  fighter(team: Team): Fighter {
    return this.fighters[team === 'red' ? 0 : 1]
  }

  /** 朝 other 飞着的、算数的招式有几发 */
  private pending(other: number): number {
    let n = 0
    for (const sh of this.shots) if (sh.target === other && sh.damage) n++
    return n
  }

  setState(s: GameState): void {
    this.target = Math.max(1, s.target)
    const prevPhase = this.phase
    this.phase = s.phase
    this.winner = s.winner
    this.kinds = heroKinds(s.avatars)
    this.sprint = Math.max(s.red, s.blue) >= this.target - SPRINT_FROM && s.phase !== 'ended'
    const scores = [s.red, s.blue]
    const fresh = s.phase === 'lobby' || s.phase === 'countdown'
    this.fighters.forEach((f, i) => {
      f.act.animated = this.animated
      f.act.sync(s.phase, teamInput(s, f.team))
      const other = 1 - i
      const victim = this.fighters[other]!
      const want = clamp(scores[i]!, 0, this.target)
      const have = victim.taken + this.pending(other)
      if (fresh || want < victim.taken || want - have > CATCH_UP_MAX) {
        // 新一局 / 分数变少 / 一下差太多：直接摆好，不一下一下打
        victim.taken = want
        this.shots = this.shots.filter((sh) => sh.target !== other)
        if (f.cast >= 0) f.cast = -1
      } else if (want > have) {
        for (let k = 0; k < want - have; k++) this.fire(i, k)
      }
    })
    if (fresh) {
      for (const f of this.fighters) {
        f.setMood('ready')
        f.ko = -1
        f.cast = -1
        f.hurt.value = 0
        f.knock.value = 0
        f.fizzle.value = 0
      }
      this.particles.clear()
      this.impacts = []
      this.fireworkLeft = 0
      this.celebrated = false
      this.zoom = 0
      this.dim = 0
    } else if (s.phase === 'ended' && s.winner) {
      const w = s.winner === 'red' ? 0 : 1
      const loser = this.fighters[1 - w]!
      // 直接拿到一个已经结束的快照（晚进来的观战者）：负方已经坐在地上
      if (prevPhase !== 'playing' && prevPhase !== 'ended' && this.pending(1 - w) === 0) {
        loser.ko = KO_FALL + 1
        this.fighters[w]!.setMood('win')
        loser.setMood('lose')
        this.zoom = 1
      }
    } else {
      // 不在结束状态：上一局胜负的收尾收回去
      for (const f of this.fighters) {
        if (f.ko >= 0) f.ko = -1
        if (f.mood !== 'idle') f.setMood('idle')
      }
      this.fireworkLeft = 0
      this.celebrated = false
      this.zoom = 0
    }
    if (prevPhase === 'countdown' && s.phase === 'playing') this.go()
  }

  /** i 队的英雄出一招（第 k 发，一次补几下时错开）；连对到 3 的倍数那一下是大招 */
  private fire(i: number, k: number): void {
    const f = this.fighters[i]!
    const animated = this.animated
    const ult = animated && k === 0 && this.time - this.ultAt[i]! < 1.5
    if (ult) this.ultAt[i] = -9
    const wait = k * STAGGER
    if (ult) this.volley(i, wait)
    else this.shots.push({ from: i, target: 1 - i, t: 0, delay: animated ? WINDUP + wait : 0, ult: false, damage: true, n: 0 })
    if (k === 0) {
      f.cast = 0
      f.castUlt = ult
    }
  }

  /** 大招的三连发：第一发算数，后两发是花 */
  private volley(i: number, wait: number): void {
    for (let n = 0; n < ULT_SHOTS; n++) {
      this.shots.push({ from: i, target: 1 - i, t: 0, delay: ULT_CHARGE + wait + n * ULT_GAP, ult: true, damage: n === 0, n })
    }
  }

  private go(): void {
    for (const f of this.fighters) {
      f.flare.kick(1)
      f.poke.kick(0.7)
    }
  }

  onEvent(e: GameEvent): void {
    switch (e.type) {
      case 'answered': {
        const f = this.fighter(e.team)
        f.act.answered(e.correct)
        // 答对的那一拍就是出招，不用演员自带的「跳起来欢呼」
        if (e.correct) f.act.rightT = -1
        else if (this.phase === 'playing') f.fizzle.kick(1)
        break
      }
      case 'point': {
        if (!isUlt(e.streak) || !this.animated) break
        const i = e.team === 'red' ? 0 : 1
        // 事件和快照谁先到都行：这一下已经出手了（还在抬手）就改成大招，还没出手就记着
        const sh = this.shots.find((x) => x.from === i && x.damage && !x.ult && x.t === 0 && x.delay > 0)
        const f = this.fighters[i]!
        if (sh && f.cast >= 0 && f.cast < WINDUP) {
          const wait = Math.max(0, sh.delay - WINDUP)
          this.shots.splice(this.shots.indexOf(sh), 1)
          this.volley(i, wait)
          f.castUlt = true
        } else this.ultAt[i] = this.time
        break
      }
      case 'streak':
        this.fighter(e.team).flare.kick(1)
        break
      case 'countdown':
        for (const f of this.fighters) f.setMood('ready')
        break
      case 'go':
        this.go()
        break
      case 'lead':
        this.fighter(e.team === 'red' ? 'blue' : 'red').surprise.kick(1)
        this.fighter(e.team).flare.kick(0.8)
        break
      case 'nearWin':
        this.fighter(e.team).flare.kick(1)
        break
      case 'deuce':
        for (const f of this.fighters) f.flare.kick(1)
        break
      case 'half':
        this.poke(e.team)
        break
      default:
        break
    }
  }

  /** 点一下（B59）：英雄蹦一下、手上的光球一亮、迸几粒元素色的光点 */
  poke(team: Team): void {
    const i = team === 'red' ? 0 : 1
    const f = this.fighters[i]!
    f.poke.kick(1)
    f.flare.kick(0.8)
    if (!this.animated || this.quality >= 2) return
    const hand = this.handAt(i)
    const meta = HEROES[this.kinds[i]!]
    this.particles.emit({
      x: hand.x,
      y: hand.y,
      count: 6,
      speed: this.geo.heroH * 0.9,
      angle: -Math.PI / 2,
      spread: Math.PI * 1.6,
      life: 0.6,
      size: Math.max(1.6, this.geo.heroH * 0.03),
      colors: [meta.glow, meta.main, '#ffffff'],
      gravity: this.geo.heroH * 0.6,
      drag: 1.4,
    })
  }

  /** 终局特写（B63）要对准的点：这一队英雄的胸口 */
  focus(team: Team): { x: number; y: number } {
    const i = team === 'red' ? 0 : 1
    return this.chestAt(i)
  }

  degrade(level: number): void {
    this.quality = level
    if (level >= 2) this.particles.clear()
  }

  /** 英雄此刻站的 x：挨打退一小步、被最后一下打飞滑出去一段 */
  heroXOf(i: number): number {
    const g = this.geo
    const f = this.fighters[i]!
    const back = i === 0 ? -1 : 1
    let x = g.heroX[i]!
    if (this.animated) x += back * f.knock.value * g.heroH * 0.14
    if (f.ko >= 0) x += back * ease.outCubic(clamp01(f.ko / KO_FALL)) * g.heroH * (this.animated ? 0.42 : 0.25)
    return x
  }

  /** 英雄的胸口（招式打在这里、特写对准这里） */
  chestAt(i: number): { x: number; y: number } {
    const g = this.geo
    const f = this.fighters[i]!
    const sit = f.ko >= 0 ? clamp01((f.ko - KO_FALL * 0.6) / (KO_FALL * 0.4)) : 0
    return { x: this.heroXOf(i), y: g.floorY - g.heroH * (0.42 - sit * 0.16) }
  }

  /** 出招那只手伸出去的位置（招式从这里飞出去） */
  handAt(i: number): { x: number; y: number } {
    const g = this.geo
    const dir = i === 0 ? 1 : -1
    const p = this.poseOf(i)
    return { x: this.heroXOf(i) + dir * (p.hand.x + 0.03) * g.heroH, y: g.floorY - (p.lift - p.hand.y + 0.085) * g.heroH }
  }

  /** 招式此刻的位置：从出手的地方到对方胸口，带一点弧；大招的三发弧线各不一样 */
  shotAt(sh: Shot): { x: number; y: number } {
    const g = this.geo
    const dir = sh.from === 0 ? 1 : -1
    const from = { x: this.heroXOf(sh.from) + dir * 0.44 * g.heroH, y: g.floorY - g.heroH * (sh.ult ? 0.66 : 0.47) }
    const to = this.chestAt(sh.target)
    const t = clamp01(sh.t)
    const bow = sh.ult ? [0.34, -0.06, 0.2][sh.n % 3]! : 0.07
    const arc = this.animated ? Math.sin(t * Math.PI) * g.heroH * bow : 0
    return { x: lerp(from.x, to.x, t), y: lerp(from.y, to.y, t) - arc }
  }

  /** 招式到了：算数的那一发让对方多挨一下；光圈、粒子、晃动 */
  private land(sh: Shot): void {
    const g = this.geo
    const victim = this.fighters[sh.target]!
    const at = this.chestAt(sh.target)
    if (sh.damage) victim.taken = Math.min(this.target, victim.taken + 1)
    victim.hurt.kick(1)
    victim.knock.kick(sh.ult ? 1 : 0.7)
    this.impacts.push({ x: at.x, y: at.y, t: 0, ult: sh.ult, from: sh.from })
    if (this.impacts.length > 6) this.impacts.shift()
    // 最后一下：只认算数的那一发（大招后两发是花，不再晃、不再闪）
    const last = sh.damage && this.phase === 'ended' && victim.taken >= this.target && this.pending(sh.target) === 0
    if (!this.animated) return
    this.shake.kick(last ? 1 : sh.ult ? 0.8 : 0.45)
    // 一闪：大招只闪第一发那一下（三连发不连着闪），最后一下再闪一次
    if ((sh.ult && sh.damage) || last) this.flash.kick(last ? 1 : 0.6)
    if (this.quality >= 2) return
    const meta = HEROES[this.kinds[sh.from]!]
    const dir = sh.from === 0 ? 1 : -1
    this.particles.emit({
      x: at.x,
      y: at.y,
      count: sh.ult ? 12 : 9,
      speed: g.heroH * (sh.ult ? 2 : 1.5),
      angle: dir > 0 ? -0.35 : Math.PI + 0.35,
      spread: Math.PI * 1.25,
      life: 0.55,
      size: Math.max(1.8, g.heroH * 0.04),
      colors: [meta.glow, meta.main, '#ffffff'],
      shape: sh.n % 2 === 0 ? 'dot' : 'flake',
      gravity: g.heroH * 1.6,
      drag: 1.8,
    })
  }

  private firework(team: Team): void {
    if (!this.animated || this.quality >= 2) return
    const g = this.geo
    const i = team === 'red' ? 0 : 1
    const c = DUEL_TEAM[team]
    this.particles.emit({
      x: this.heroXOf(i) + (this.rng.next() - 0.5) * g.heroH * 1.6,
      y: g.floorY - g.heroH * (1.05 + this.rng.next() * 0.5),
      count: 18,
      speed: g.heroH * 1.1,
      angle: -Math.PI / 2,
      spread: Math.PI * 2,
      life: 1.2,
      size: Math.max(2, g.heroH * 0.038),
      colors: [c.main, c.light, '#ffe27a', '#ffffff'],
      shape: 'flake',
      gravity: g.heroH * 0.7,
      drag: 1.5,
    })
  }

  step(dt: number): void {
    this.time += dt
    const animated = this.animated
    this.shake.step(dt)
    this.flash.step(dt)
    // 招式
    for (let s = 0; s < this.shots.length; s++) {
      const sh = this.shots[s]!
      if (sh.delay > 0) {
        sh.delay -= dt
        if (sh.delay > 0) continue
      }
      sh.t += dt / (animated ? FLIGHT : FLIGHT_REDUCED)
    }
    for (let s = this.shots.length - 1; s >= 0; s--) {
      const sh = this.shots[s]!
      if (sh.t >= 1) {
        this.shots.splice(s, 1)
        this.land(sh)
      }
    }
    for (let k = this.impacts.length - 1; k >= 0; k--) {
      const im = this.impacts[k]!
      im.t += dt / IMPACT_TIME
      if (im.t >= 1) this.impacts.splice(k, 1)
    }
    let charging = false
    this.fighters.forEach((f, i) => {
      f.moodT += dt
      f.act.animated = animated
      f.act.step(dt)
      f.blink.step(dt)
      f.hurt.step(dt)
      f.knock.step(dt)
      f.poke.step(dt)
      f.flare.step(dt)
      f.fizzle.step(dt)
      f.surprise.step(dt)
      if (animated) {
        // 体力见底的喘得快；倒数时原地蹦
        const low = this.target - f.taken <= SPRINT_FROM && this.phase === 'playing'
        f.breath = advancePhase(f.breath, dt, low ? 1.6 : 0.55)
        f.hop = advancePhase(f.hop, dt, f.mood === 'ready' ? 1.8 : f.mood === 'win' ? 1.4 : 0.5)
      }
      if (f.cast >= 0) {
        f.cast += dt
        if (f.castUlt && f.cast < ULT_CHARGE + ULT_GAP * ULT_SHOTS) charging = true
        if (f.cast >= (f.castUlt ? ULT_TIME : CAST_TIME)) f.cast = -1
      }
      if (f.ko >= 0) f.ko += dt
      // 最后一下到了：负方被打飞、坐倒；胜方欢呼
      if (this.phase === 'ended' && this.winner && f.team !== this.winner && f.ko < 0 && f.taken >= this.target && this.pending(i) === 0) {
        f.ko = animated ? 0 : KO_FALL
        f.setMood('lose')
        this.fighters[1 - i]!.setMood('win')
      }
    })
    this.dim += ((charging ? 1 : 0) - this.dim) * Math.min(1, dt * 9)
    // 赢了：负方坐下之后放几轮队色的礼花，镜头慢慢推近胜方
    if (this.phase === 'ended' && this.winner) {
      const loser = this.fighters[this.winner === 'red' ? 1 : 0]!
      const down = loser.ko >= KO_FALL
      if (down && !this.celebrated) {
        this.celebrated = true
        this.fireworkLeft = FIREWORK_ROUNDS
        this.fireworkT = FIREWORK_GAP
      }
      this.zoom += ((down ? 1 : 0) - this.zoom) * Math.min(1, dt * 2.2)
    }
    if (this.fireworkLeft > 0 && this.winner) {
      this.fireworkT += dt
      if (this.fireworkT >= FIREWORK_GAP) {
        this.fireworkT = 0
        this.fireworkLeft -= 1
        this.firework(this.winner)
      }
    }
    this.particles.step(dt)
  }

  /** 英雄此刻的姿势：呼吸、等答题的小动作、正在按（蓄力）、出招、挨打、欢呼、坐倒 */
  poseOf(i: number): HeroPose {
    const f = this.fighters[i]!
    const dir: 1 | -1 = i === 0 ? 1 : -1
    const animated = this.animated
    const a = f.act.pose()
    const p = restPose(dir)
    p.t = this.time + i * 1.7
    p.breath = animated ? Math.sin(f.breath) : 0
    p.blink = f.blink.value
    p.sx = a.sx
    p.sy = a.sy
    p.lean = a.lean * 0.6 + a.shake
    p.lift = a.lift
    p.wide = Math.max(a.wide, f.surprise.value > 0.35 ? 1 : 0)
    p.happy = a.happy
    const hand = { x: REST_HAND.x, y: REST_HAND.y }
    const back = { x: REST_BACK.x, y: REST_BACK.y }
    const move = (h: { x: number; y: number }, x: number, y: number, k: number): void => {
      h.x = lerp(h.x, x, k)
      h.y = lerp(h.y, y, k)
    }
    // 等答题的小动作
    if (a.wave > 0.02) move(hand, 0.27, -0.76 + Math.sin(a.beat) * 0.05, a.wave)
    if (a.scratch > 0.02) move(back, -0.1, -0.9, a.scratch)
    if (a.arms > 0.02) {
      move(hand, 0.2, -0.9, a.arms)
      move(back, -0.16, -0.9, a.arms)
    }
    // 正在按：前手托着光球举到胸前，越按越亮
    move(hand, 0.28, -0.44, a.typing)
    p.orb = 0.32 + a.typing * 0.5 + a.press * 0.35 + f.flare.value * 0.7 + f.poke.value * 0.4
    p.aura = f.flare.value * 0.55
    if (this.sprint && animated) p.aura = Math.max(p.aura, 0.16 + 0.08 * Math.sin(p.t * 6))
    if (f.poke.value > 0.02 && animated) p.lift += Math.sin(clamp01(f.poke.value) * Math.PI) * 0.1
    // 倒数：摆好架势原地蹦
    if (f.mood === 'ready') {
      move(hand, 0.25, -0.47, 1)
      move(back, -0.1, -0.42, 1)
      p.orb = Math.max(p.orb, 0.6)
      if (animated) p.lift += Math.abs(Math.sin(f.hop)) * 0.05
    }
    // 答错：光球「噗」地灭了，手一摊
    const fz = f.fizzle.value
    if (fz > 0.02) {
      p.orb *= 1 - clamp01(fz * 1.4)
      move(hand, 0.3, -0.4, clamp01(fz))
    }
    if (f.cast >= 0) this.castPose(f, p, hand, back, animated)
    // 挨打：往后一仰、眯眼、披风被掀起来
    const h = f.hurt.value
    if (h > 0.02 && f.ko < 0) {
      if (animated) {
        p.lean -= 0.32 * h
        p.sx *= 1 - 0.06 * h
        p.sy *= 1 + 0.04 * h
      }
      p.hurt = h > 0.3 ? 1 : 0
      p.whip = Math.max(p.whip, h)
      move(hand, 0.12, -0.5, h * 0.7)
      move(back, -0.2, -0.5, h * 0.7)
    }
    // 赢了：举着拳头蹦
    if (f.mood === 'win') {
      const k = clamp01(f.moodT / 0.3)
      move(hand, 0.3, -1.0, k)
      move(back, -0.2, -0.3, k)
      p.happy = 1
      p.orb = Math.max(p.orb, 0.9)
      p.aura = Math.max(p.aura, 0.45)
      if (animated) {
        p.lift += Math.abs(Math.sin(f.hop)) * 0.14 * k
        p.whip = Math.max(p.whip, 0.4 * Math.abs(Math.sin(f.hop)))
      }
    }
    // 被最后一下打飞：往后划一道弧 → 一屁股坐下，头顶转小星星
    if (f.ko >= 0) {
      const k = clamp01(f.ko / KO_FALL)
      const sit = clamp01((k - 0.6) / 0.4)
      p.lift = animated ? Math.sin(Math.min(1, k / 0.6) * Math.PI) * 0.34 * (1 - sit) : 0
      p.lean = animated ? -0.7 * Math.sin(Math.min(1, k / 0.6) * Math.PI) : 0
      p.sit = sit
      p.hurt = k < 1 ? 1 : 0
      p.dizzy = k >= 1 ? 1 : 0
      p.happy = 0
      p.wide = 0
      p.orb = 0
      p.aura = 0
      p.whip = 1 - sit
      p.sx = 1
      p.sy = sit > 0 && animated ? 1 - 0.08 * Math.sin(clamp01((f.ko - KO_FALL) / 0.25) * Math.PI) : 1
      move(hand, 0.24, -0.2, 1)
      move(back, -0.2, -0.16, 1)
    }
    if (!animated) {
      p.sx = 1
      p.sy = 1
      p.lean = 0
      if (f.ko < 0) p.lift = 0
    }
    p.hand = hand
    p.back = back
    return p
  }

  /** 出招的姿势：普通一招 = 抬手 → 往前一推 → 收回；大招 = 升空举起光球 → 连推三下 → 落地 */
  private castPose(f: Fighter, p: HeroPose, hand: { x: number; y: number }, back: { x: number; y: number }, animated: boolean): void {
    const q = f.cast
    const set = (h: { x: number; y: number }, x: number, y: number): void => {
      h.x = x
      h.y = y
    }
    if (!f.castUlt) {
      if (q < WINDUP) {
        const k = q / WINDUP
        set(hand, lerp(hand.x, -0.02, k), lerp(hand.y, -0.52, k))
        if (animated) p.lean -= 0.2 * k
        p.orb = 0.6 + k * 0.9
      } else if (q < WINDUP + 0.22) {
        const k = ease.outBack(clamp01((q - WINDUP) / 0.12))
        set(hand, lerp(-0.02, 0.4, k), lerp(-0.52, -0.47, k))
        set(back, lerp(back.x, -0.22, k), lerp(back.y, -0.36, k))
        if (animated) {
          p.lean += 0.26 * Math.min(1, k)
          p.sx *= 1 + 0.05 * Math.min(1, k)
        }
        p.whip = Math.max(p.whip, 0.9)
        p.orb = 0.25
      } else {
        const k = ease.inOutSine(clamp01((q - WINDUP - 0.22) / (CAST_TIME - WINDUP - 0.22)))
        set(hand, lerp(0.4, hand.x, k), lerp(-0.47, hand.y, k))
        if (animated) p.lean += 0.26 * (1 - k)
        p.whip = Math.max(p.whip, 0.9 * (1 - k))
        p.orb = lerp(0.25, p.orb, k)
      }
      return
    }
    const release = ULT_CHARGE
    const done = ULT_CHARGE + ULT_GAP * ULT_SHOTS + 0.1
    if (q < release) {
      const k = ease.outCubic(q / release)
      set(hand, lerp(hand.x, 0.22, k), lerp(hand.y, -1.04, k))
      set(back, lerp(back.x, -0.2, k), lerp(back.y, -0.98, k))
      if (animated) {
        p.lift += 0.24 * k
        p.sy *= 1 + 0.06 * k
      }
      p.orb = 0.8 + (q / release) * 0.8
      p.aura = Math.max(p.aura, k)
      p.whip = Math.max(p.whip, 0.5 + 0.3 * Math.sin(q * 30))
    } else if (q < done) {
      const n = Math.floor((q - release) / ULT_GAP)
      const k = clamp01(((q - release) % ULT_GAP) / (ULT_GAP * 0.5))
      const punch = n < ULT_SHOTS ? ease.outBack(k) : 1
      set(hand, lerp(0.16, 0.42, punch), lerp(-0.72, -0.56, punch))
      set(back, -0.2, -0.5)
      if (animated) {
        p.lift += 0.24
        p.lean += 0.3
      }
      p.orb = 0.5
      p.aura = 1
      p.whip = 1
    } else {
      const k = ease.inOutSine(clamp01((q - done) / (ULT_TIME - done)))
      set(hand, lerp(0.42, hand.x, k), lerp(-0.56, hand.y, k))
      set(back, lerp(-0.2, back.x, k), lerp(-0.5, back.y, k))
      if (animated) {
        p.lift += 0.24 * (1 - k)
        p.lean += 0.3 * (1 - k)
        p.sy *= 1 - 0.08 * Math.sin(k * Math.PI)
      }
      p.aura = Math.max(p.aura, 1 - k)
      p.whip = Math.max(p.whip, 1 - k)
    }
  }

  /**
   * 头顶的小图标（想的泡泡、灯泡、汗珠）画在哪：头的外侧、和头一样高——
   * 正上方是页面的血条，长耳朵的英雄再往上就顶出盒子了
   */
  fxAnchor(i: number): { x: number; y: number } {
    const g = this.geo
    const dir = i === 0 ? 1 : -1
    const f = this.fighters[i]!
    const p = this.poseOf(i)
    const sit = f.ko >= 0 ? p.sit * 0.17 : 0
    return { x: this.heroXOf(i) + dir * (HERO_HEAD.x - 0.3) * g.heroH, y: g.floorY - (0.6 + p.lift - sit) * g.heroH }
  }
}
