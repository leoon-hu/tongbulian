/**
 * 英雄对决的英雄（需求 B76）：孩子自己的小动物（B66）换上英雄装——队色披风与头带、深色战衣、胸口一颗元素宝石、
 * 元素色的靴子与手套，前手托着一团元素光球；机器人那一队是一个披着披风的小机器人（屏幕脸、天线、胸口能量核）。
 * 原点在脚下正中，b 是身高；本地朝右画（招式往右出），朝左时镜像；整个按单位坐标画（缩放 b）。
 * 姿势（出招、挨打、欢呼、坐倒）由模型算成一组数（HeroPose），这里只负责画；页面上的头像（HeroPortrait）也用它。
 */
import type { Team } from '@/battle/protocol'
import { DUEL_TEAM, HEROES, type HeroKind } from '@/battle/duel'
import { clamp01 } from '../engine/tween'
import { FUR } from './tug'

export interface HeroPose {
  /** 面朝哪边（招式往哪边出）：1 右、−1 左 */
  dir: 1 | -1
  /** 时钟（秒）：披风与头带飘、光球转 */
  t: number
  /** 呼吸 −1…1：身子轻轻起伏 */
  breath: number
  /** 离地（单位 = 身高） */
  lift: number
  /** 前倾（弧度，负 = 往后仰），绕脚下 */
  lean: number
  /** 压扁拉长（以脚下为基准） */
  sx: number
  sy: number
  /** 前手 / 后手的位置（单位 = 身高，本地朝右，脚下为原点） */
  hand: { x: number; y: number }
  back: { x: number; y: number }
  /** 前手上的元素光球 0…1.6（按键蓄力、出招前最亮） */
  orb: number
  /** 披风被甩起来 0…1（出招、挨打、跳起来） */
  whip: number
  blink: number
  /** 笑眯眯 0…1、瞪大眼 0…1、挨打眯成「> <」0…1、晕（转圈的眼睛 + 头顶小星星）0…1 */
  happy: number
  wide: number
  hurt: number
  dizzy: number
  /** 坐倒 0…1（输了：一屁股坐在地上，不惨） */
  sit: number
  /** 全身的能量光 0…1（大招蓄力、冲刺） */
  aura: number
  alpha: number
}

/** 站着不动的姿势：页面上的头像、测试用 */
export function restPose(dir: 1 | -1 = 1): HeroPose {
  return {
    dir,
    t: 0,
    breath: 0,
    lift: 0,
    lean: 0,
    sx: 1,
    sy: 1,
    hand: { x: REST_HAND.x, y: REST_HAND.y },
    back: { x: REST_BACK.x, y: REST_BACK.y },
    orb: 0.35,
    whip: 0,
    blink: 0,
    happy: 0,
    wide: 0,
    hurt: 0,
    dizzy: 0,
    sit: 0,
    aura: 0,
    alpha: 1,
  }
}

/** 头的中心与半径、肩膀、手垂着时的位置（单位 = 身高） */
export const HERO_HEAD = { x: 0.03, y: -0.69, r: 0.235 } as const
export const HERO_SHOULDER = { front: { x: 0.1, y: -0.45 }, back: { x: -0.09, y: -0.455 } } as const
export const REST_HAND = { x: 0.25, y: -0.31 } as const
export const REST_BACK = { x: -0.18, y: -0.29 } as const
export const HERO_ARM = 0.3
/** 头顶离脚下多高（含耳朵 / 天线）：头顶的小图标、占地的测试按它 */
export function heroTop(kind: HeroKind): number {
  if (kind === 'rabbit') return 1.22
  if (kind === 'robot') return 1.1
  return 1.0
}

const INK = '#1d1838'
const SUIT = '#2b3277'
const SUIT_LIGHT = '#4350a8'

function ink(ctx: CanvasRenderingContext2D, lw: number, fill: string | CanvasGradient, line = INK): void {
  ctx.strokeStyle = line
  ctx.lineWidth = lw * 2
  ctx.stroke()
  ctx.fillStyle = fill
  ctx.fill()
}

/** 肩膀到手：够不着就拉直，够得着就在下面弯个手肘 */
function elbow(sx: number, sy: number, gx: number, gy: number): [number, number] {
  const dx = gx - sx
  const dy = gy - sy
  const d = Math.hypot(dx, dy)
  const mx = (sx + gx) / 2
  const my = (sy + gy) / 2
  if (d >= HERO_ARM || d < 1e-6) return [mx, my]
  const bend = Math.sqrt((HERO_ARM / 2) ** 2 - (d / 2) ** 2)
  let nx = -dy / d
  let ny = dx / d
  if (ny < 0) {
    nx = -nx
    ny = -ny
  }
  return [mx + nx * bend, my + ny * bend]
}

export function drawHero(ctx: CanvasRenderingContext2D, x: number, y: number, b: number, kind: HeroKind, team: Team, p: HeroPose): void {
  if (p.alpha <= 0.01 || b <= 1) return
  const meta = HEROES[kind]
  const tc = DUEL_TEAM[team]
  const sit = clamp01(p.sit)
  ctx.save()
  if (p.alpha < 1) ctx.globalAlpha *= p.alpha
  ctx.translate(x, y - p.lift * b)
  if (p.lean || sit) ctx.rotate((p.lean - sit * 0.3) * p.dir)
  ctx.scale(b * p.dir * p.sx, b * p.sy)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  const lw = Math.max(1, 0.02 * b) / b
  // 坐倒：整个身子往下沉，腿往前伸
  const drop = sit * 0.17
  if (p.aura > 0.03) aura(ctx, meta.main, meta.glow, p.aura, p.t, drop)
  ctx.save()
  ctx.translate(0, drop + p.breath * 0.006)
  cape(ctx, tc.main, tc.dark, lw, p, sit)
  ctx.restore()
  legs(ctx, kind, meta.main, meta.glow, lw, sit, drop)
  ctx.save()
  ctx.translate(0, drop + p.breath * 0.006)
  arm(ctx, kind, HERO_SHOULDER.back.x, HERO_SHOULDER.back.y, p.back.x, p.back.y, lw, meta.glow, 0)
  torso(ctx, kind, meta.main, meta.glow, tc.light, lw)
  ctx.translate(0, p.breath * 0.005)
  // 手举过头顶时胳膊画在头后面（从脑后伸出来），不然一条胳膊横在脸上
  const raised = p.hand.y < HERO_HEAD.y - 0.12
  if (raised) arm(ctx, kind, HERO_SHOULDER.front.x, HERO_SHOULDER.front.y, p.hand.x, p.hand.y, lw, meta.glow, 1)
  if (kind === 'robot') robotHead(ctx, team, meta.main, meta.glow, lw, p)
  else critterHead(ctx, kind, team, meta.main, meta.glow, lw, p)
  if (!raised) arm(ctx, kind, HERO_SHOULDER.front.x, HERO_SHOULDER.front.y, p.hand.x, p.hand.y, lw, meta.glow, 1)
  // 光球浮在手心上面一点（手套露在外面，看得出是托着的）
  if (p.orb > 0.03) orb(ctx, p.hand.x + 0.03, p.hand.y - 0.085, meta.main, meta.glow, p.orb, p.t)
  if (p.dizzy > 0.03) dizzyStars(ctx, p.dizzy, p.t, heroTop(kind))
  ctx.restore()
  ctx.restore()
}

/** 全身的能量光：身后一团径向的光 + 几道往上蹿的光焰 */
function aura(ctx: CanvasRenderingContext2D, main: string, glow: string, k: number, t: number, drop: number): void {
  const a = clamp01(k)
  ctx.save()
  ctx.globalAlpha *= a * 0.75
  const g = ctx.createRadialGradient(0, -0.45 + drop, 0.05, 0, -0.45 + drop, 0.62)
  g.addColorStop(0, glow)
  g.addColorStop(0.45, main)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.ellipse(0, -0.45 + drop, 0.5, 0.66, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha *= 0.8
  ctx.fillStyle = glow
  ctx.beginPath()
  for (let i = 0; i < 5; i++) {
    const fx = -0.3 + i * 0.15
    const h = 0.22 + 0.12 * Math.sin(t * 9 + i * 1.7)
    const top = -0.86 - h * a + drop
    ctx.moveTo(fx - 0.05, -0.5 + drop)
    ctx.quadraticCurveTo(fx - 0.03, (top - 0.5) / 2, fx + 0.01 * Math.sin(t * 7 + i), top)
    ctx.quadraticCurveTo(fx + 0.04, (top - 0.5) / 2, fx + 0.05, -0.5 + drop)
    ctx.closePath()
  }
  ctx.fill()
  ctx.restore()
}

/** 披风：从肩膀往身后飘；whip 甩得更平更远 */
function cape(ctx: CanvasRenderingContext2D, main: string, dark: string, lw: number, p: HeroPose, sit: number): void {
  const w = clamp01(p.whip)
  const f1 = Math.sin(p.t * 3.1) * 0.022
  const f2 = Math.sin(p.t * 3.1 + 1.3) * 0.03
  const f3 = Math.sin(p.t * 4.3 + 0.6) * 0.018
  const tipX = -0.36 - w * 0.2 + f1
  const tipY = -0.1 - w * 0.3 + f2 - sit * 0.05
  const lowX = -0.1 - w * 0.12
  const lowY = -0.05 - w * 0.16 + f3 - sit * 0.02
  ctx.beginPath()
  ctx.moveTo(0.07, -0.5)
  ctx.lineTo(-0.11, -0.52)
  ctx.bezierCurveTo(-0.22, -0.5 - w * 0.06, -0.34 - w * 0.1, -0.36 - w * 0.2 + f1, tipX, tipY)
  ctx.quadraticCurveTo((tipX + lowX) / 2 + f3, (tipY + lowY) / 2 + 0.05, lowX, lowY)
  ctx.quadraticCurveTo(0.02, -0.12 - w * 0.08, 0.1, -0.2)
  ctx.closePath()
  const g = ctx.createLinearGradient(0, -0.5, tipX, tipY)
  g.addColorStop(0, main)
  g.addColorStop(1, dark)
  ink(ctx, lw, g)
  // 一道褶
  ctx.strokeStyle = dark
  ctx.lineWidth = lw * 1.2
  ctx.globalAlpha *= 0.6
  ctx.beginPath()
  ctx.moveTo(-0.13, -0.46)
  ctx.quadraticCurveTo(-0.22 - w * 0.08, -0.32 - w * 0.12, (tipX + lowX) / 2, (tipY + lowY) / 2 - 0.02)
  ctx.stroke()
  ctx.globalAlpha /= 0.6
}

function legs(ctx: CanvasRenderingContext2D, kind: HeroKind, main: string, glow: string, lw: number, sit: number, drop: number): void {
  const robot = kind === 'robot'
  const hipY = -0.25 + drop
  // 站着：两脚在身子下面；坐倒：两脚往前伸
  const feet: [number, number][] = [
    [0.1 + sit * 0.2, -0.035 + sit * 0.01],
    [-0.085 + sit * 0.27, -0.035 - sit * 0.005],
  ]
  ctx.beginPath()
  feet.forEach(([fx, fy], i) => {
    const hx = i === 0 ? 0.055 : -0.05
    ctx.moveTo(hx, hipY)
    ctx.quadraticCurveTo((hx + fx) / 2 + 0.03 - sit * 0.02, (hipY + fy) / 2 - sit * 0.03, fx, fy)
  })
  const w = robot ? 0.06 : 0.09
  ctx.strokeStyle = INK
  ctx.lineWidth = w + lw * 2
  ctx.stroke()
  ctx.strokeStyle = robot ? '#8892b8' : SUIT
  ctx.lineWidth = w
  ctx.stroke()
  // 靴子：元素色，鞋尖一道亮边
  ctx.beginPath()
  for (const [fx, fy] of feet) {
    ctx.moveTo(fx + 0.105, fy + 0.005)
    ctx.ellipse(fx + 0.025, fy + 0.005, 0.08, 0.046, 0, 0, Math.PI * 2)
  }
  ink(ctx, lw, main)
  ctx.fillStyle = glow
  ctx.beginPath()
  for (const [fx, fy] of feet) {
    ctx.moveTo(fx + 0.1, fy - 0.006)
    ctx.ellipse(fx + 0.065, fy - 0.008, 0.03, 0.016, -0.3, 0, Math.PI * 2)
  }
  ctx.fill()
}

function arm(ctx: CanvasRenderingContext2D, kind: HeroKind, sx: number, sy: number, gx: number, gy: number, lw: number, glow: string, front: 0 | 1): void {
  const robot = kind === 'robot'
  const [ex, ey] = elbow(sx, sy, gx, gy)
  ctx.beginPath()
  ctx.moveTo(sx, sy)
  ctx.quadraticCurveTo(ex, ey, gx, gy)
  const w = robot ? 0.05 : 0.078
  ctx.strokeStyle = INK
  ctx.lineWidth = w + lw * 2
  ctx.stroke()
  ctx.strokeStyle = robot ? '#8892b8' : front ? SUIT_LIGHT : SUIT
  ctx.lineWidth = w
  ctx.stroke()
  // 手套：白的，元素色的袖口
  ctx.beginPath()
  ctx.arc(gx, gy, 0.058, 0, Math.PI * 2)
  ink(ctx, lw, robot ? '#dfe5f5' : '#ffffff')
  ctx.strokeStyle = glow
  ctx.lineWidth = 0.022
  ctx.globalAlpha *= 0.9
  ctx.beginPath()
  const a = Math.atan2(sy - gy, sx - gx)
  ctx.arc(gx, gy, 0.058, a - 0.9, a + 0.9)
  ctx.stroke()
  ctx.globalAlpha /= 0.9
}

/** 身子：深色战衣、元素色的肩甲与腰带、胸口一颗发光的元素宝石、队色围巾 */
function torso(ctx: CanvasRenderingContext2D, kind: HeroKind, main: string, glow: string, scarf: string, lw: number): void {
  const robot = kind === 'robot'
  ctx.beginPath()
  if (robot) ctx.roundRect(-0.16, -0.52, 0.32, 0.3, 0.09)
  else ctx.ellipse(0, -0.37, 0.158, 0.155, 0, 0, Math.PI * 2)
  const g = ctx.createLinearGradient(0, -0.52, 0, -0.2)
  if (robot) {
    g.addColorStop(0, '#eef2ff')
    g.addColorStop(1, '#9aa5cc')
  } else {
    g.addColorStop(0, SUIT_LIGHT)
    g.addColorStop(1, SUIT)
  }
  ink(ctx, lw, g)
  // 腰带
  ctx.fillStyle = main
  ctx.beginPath()
  ctx.roundRect(-0.14, -0.275, 0.28, 0.04, 0.02)
  ctx.fill()
  ctx.fillStyle = '#ffe27a'
  ctx.beginPath()
  ctx.roundRect(0.0, -0.283, 0.06, 0.056, 0.012)
  ctx.fill()
  // 胸口的宝石（发光）
  ctx.save()
  ctx.globalAlpha *= 0.55
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(0.035, -0.385, 0.075, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
  ctx.beginPath()
  ctx.moveTo(0.035, -0.44)
  ctx.lineTo(0.082, -0.385)
  ctx.lineTo(0.035, -0.33)
  ctx.lineTo(-0.012, -0.385)
  ctx.closePath()
  ink(ctx, lw * 0.8, main)
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.moveTo(0.035, -0.428)
  ctx.lineTo(0.058, -0.39)
  ctx.lineTo(0.03, -0.392)
  ctx.closePath()
  ctx.fill()
  // 围巾（队色）：脖子上一圈
  ctx.beginPath()
  ctx.ellipse(0.015, -0.495, 0.135, 0.045, 0, 0, Math.PI * 2)
  ink(ctx, lw, scarf)
}

/** 头带（队色）+ 额头的元素宝石 + 脑后飘着的两条带子 */
function headband(ctx: CanvasRenderingContext2D, team: Team, main: string, glow: string, lw: number, p: HeroPose): void {
  const tc = DUEL_TEAM[team]
  const { x: hx, y: hy, r } = HERO_HEAD
  const w = clamp01(p.whip)
  // 带子（在头后面的一侧）
  ctx.beginPath()
  for (let i = 0; i < 2; i++) {
    const f = Math.sin(p.t * 5 + i * 1.4) * 0.03
    const ex = hx - r - 0.2 - w * 0.08 + i * 0.03
    const ey = hy - 0.02 + i * 0.07 - w * 0.12 + f
    ctx.moveTo(hx - r * 0.92, hy - 0.09)
    ctx.quadraticCurveTo(hx - r - 0.1, hy - 0.12 - w * 0.06 + f, ex, ey)
    ctx.lineTo(ex + 0.01, ey + 0.04)
    ctx.quadraticCurveTo(hx - r - 0.08, hy - 0.05 + f, hx - r * 0.9, hy - 0.045)
    ctx.closePath()
  }
  ink(ctx, lw, tc.main)
  // 头带本身：横过额头的一条弧带
  ctx.beginPath()
  ctx.moveTo(hx - r * 0.97, hy - 0.115)
  ctx.quadraticCurveTo(hx + 0.02, hy - 0.19, hx + r * 0.96, hy - 0.105)
  ctx.lineTo(hx + r * 0.99, hy - 0.055)
  ctx.quadraticCurveTo(hx + 0.02, hy - 0.135, hx - r * 0.99, hy - 0.06)
  ctx.closePath()
  ink(ctx, lw, tc.main)
  // 额头的宝石
  ctx.save()
  ctx.globalAlpha *= 0.6
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(hx + 0.065, hy - 0.135, 0.06, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
  ctx.beginPath()
  ctx.arc(hx + 0.065, hy - 0.135, 0.036, 0, Math.PI * 2)
  ink(ctx, lw * 0.8, main)
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(hx + 0.054, hy - 0.146, 0.012, 0, Math.PI * 2)
  ctx.fill()
}

function critterHead(ctx: CanvasRenderingContext2D, kind: Exclude<HeroKind, 'robot'>, team: Team, main: string, glow: string, lw: number, p: HeroPose): void {
  const [fur, accent] = FUR[kind]
  const { x: hx, y: hy, r } = HERO_HEAD
  const w = clamp01(p.whip)
  // 耳朵（在头后面）
  ctx.beginPath()
  if (kind === 'rabbit') {
    for (const dx of [-0.085, 0.095]) {
      const ex = hx + dx - w * 0.05
      const ey = hy - 0.33 + w * 0.03
      ctx.moveTo(ex + 0.052, ey)
      ctx.ellipse(ex, ey, 0.052, 0.17, dx * 0.9 - w * 0.5, 0, Math.PI * 2)
    }
  } else if (kind === 'cat') {
    for (const sd of [-1, 1]) {
      ctx.moveTo(hx + sd * 0.07, hy - 0.19)
      ctx.lineTo(hx + sd * 0.2, hy - 0.345)
      ctx.lineTo(hx + sd * 0.225, hy - 0.1)
      ctx.closePath()
    }
  } else if (kind === 'pig') {
    for (const sd of [-1, 1]) {
      ctx.moveTo(hx + sd * 0.06, hy - 0.2)
      ctx.quadraticCurveTo(hx + sd * 0.2, hy - 0.34, hx + sd * 0.25, hy - 0.2)
      ctx.quadraticCurveTo(hx + sd * 0.22, hy - 0.13, hx + sd * 0.19, hy - 0.1)
      ctx.closePath()
    }
  } else if (kind === 'monkey') {
    for (const sd of [-1, 1]) {
      ctx.moveTo(hx + sd * 0.25 + 0.075, hy + 0.005)
      ctx.arc(hx + sd * 0.25, hy + 0.005, 0.075, 0, Math.PI * 2)
    }
  } else {
    for (const sd of [-1, 1]) {
      ctx.moveTo(hx + sd * 0.17 + 0.08, hy - 0.18)
      ctx.arc(hx + sd * 0.17, hy - 0.18, 0.08, 0, Math.PI * 2)
    }
  }
  ink(ctx, lw, kind === 'panda' ? accent : fur)
  // 耳朵里面
  if (kind !== 'panda') {
    ctx.fillStyle = kind === 'pig' ? '#f08aa0' : accent
    ctx.beginPath()
    if (kind === 'rabbit') {
      for (const dx of [-0.085, 0.095]) {
        const ex = hx + dx - w * 0.05
        const ey = hy - 0.33 + w * 0.03
        ctx.moveTo(ex + 0.025, ey)
        ctx.ellipse(ex, ey, 0.025, 0.115, dx * 0.9 - w * 0.5, 0, Math.PI * 2)
      }
    } else if (kind === 'cat') {
      for (const sd of [-1, 1]) {
        ctx.moveTo(hx + sd * 0.11, hy - 0.2)
        ctx.lineTo(hx + sd * 0.19, hy - 0.3)
        ctx.lineTo(hx + sd * 0.2, hy - 0.15)
        ctx.closePath()
      }
    } else if (kind === 'monkey') {
      for (const sd of [-1, 1]) {
        ctx.moveTo(hx + sd * 0.25 + 0.042, hy + 0.005)
        ctx.arc(hx + sd * 0.25, hy + 0.005, 0.042, 0, Math.PI * 2)
      }
    } else if (kind === 'bear') {
      for (const sd of [-1, 1]) {
        ctx.moveTo(hx + sd * 0.17 + 0.042, hy - 0.18)
        ctx.arc(hx + sd * 0.17, hy - 0.18, 0.042, 0, Math.PI * 2)
      }
    }
    ctx.fill()
  }
  // 头
  ctx.beginPath()
  ctx.ellipse(hx, hy, r * 1.04, r * 0.96, 0, 0, Math.PI * 2)
  const hg = ctx.createRadialGradient(hx + 0.06, hy - 0.1, 0.02, hx, hy, r * 1.1)
  hg.addColorStop(0, lighten(fur))
  hg.addColorStop(1, fur)
  ink(ctx, lw, hg)
  // 脸上的浅色：猴子的心形脸、其它的口鼻
  const fo = 0.04
  const mx = hx + 0.02 + fo * 1.2
  const my = hy + 0.09
  if (kind === 'monkey') {
    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.ellipse(hx - 0.045 + fo, hy - 0.015, 0.085, 0.09, 0, 0, Math.PI * 2)
    ctx.moveTo(hx + 0.185 + fo, hy - 0.015)
    ctx.ellipse(hx + 0.1 + fo, hy - 0.015, 0.085, 0.09, 0, 0, Math.PI * 2)
    ctx.moveTo(mx + 0.13, my + 0.005)
    ctx.ellipse(mx, my + 0.005, 0.13, 0.085, 0, 0, Math.PI * 2)
    ctx.fill()
  } else if (kind !== 'panda') {
    ctx.fillStyle = kind === 'pig' ? '#fbc2cf' : accent
    ctx.beginPath()
    ctx.ellipse(mx, my, kind === 'pig' ? 0.085 : 0.105, kind === 'pig' ? 0.058 : 0.074, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  const eyes: [number, number][] = [
    [hx - 0.07 + fo, hy - 0.005],
    [hx + 0.1 + fo, hy - 0.005],
  ]
  if (kind === 'panda') {
    ctx.fillStyle = accent
    ctx.beginPath()
    for (const [ex, ey] of eyes) {
      ctx.moveTo(ex + 0.06, ey + 0.01)
      ctx.ellipse(ex, ey + 0.01, 0.06, 0.075, 0.25, 0, Math.PI * 2)
    }
    ctx.fill()
  }
  // 小猫额头的三道花纹
  if (kind === 'cat') {
    ctx.strokeStyle = '#d9913a'
    ctx.lineWidth = 0.016
    ctx.beginPath()
    for (const dx of [-0.05, 0, 0.05]) {
      ctx.moveTo(hx + 0.03 + dx, hy - r * 0.93 + Math.abs(dx) * 0.4)
      ctx.lineTo(hx + 0.03 + dx * 0.8, hy - r * 0.93 + 0.05)
    }
    ctx.stroke()
  }
  headband(ctx, team, main, glow, lw, p)
  face(ctx, eyes, kind === 'panda' ? '#ffffff' : '#241b3a', main, lw, p)
  // 鼻子（小猪是两个鼻孔）
  ctx.fillStyle = kind === 'pig' ? '#c9667e' : '#3b2a24'
  ctx.beginPath()
  if (kind === 'pig') {
    for (const dx of [-0.026, 0.026]) {
      ctx.moveTo(mx + dx + 0.014, my - 0.005)
      ctx.ellipse(mx + dx, my - 0.005, 0.014, 0.02, 0, 0, Math.PI * 2)
    }
  } else ctx.ellipse(mx + 0.012, my - 0.04, 0.03, 0.021, 0, 0, Math.PI * 2)
  ctx.fill()
  mouth(ctx, mx + (kind === 'pig' ? 0 : 0.012), my + (kind === 'pig' ? 0.055 : 0.012), lw, p)
  // 腮红
  ctx.save()
  ctx.globalAlpha *= 0.45
  ctx.fillStyle = '#ff8fa3'
  ctx.beginPath()
  ctx.ellipse(hx - 0.13 + fo, hy + 0.075, 0.035, 0.022, 0, 0, Math.PI * 2)
  ctx.moveTo(hx + 0.2 + fo * 0.5, hy + 0.075)
  ctx.ellipse(hx + 0.17 + fo * 0.5, hy + 0.075, 0.03, 0.022, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

/** 眼睛：平时是带元素色光圈的大眼睛（有高光）；眨眼、笑眯眯、挨打「> <」、晕了转圈 */
function face(ctx: CanvasRenderingContext2D, eyes: [number, number][], inkColor: string, main: string, lw: number, p: HeroPose): void {
  const line = Math.max(lw * 1.5, 0.022)
  if (p.dizzy > 0.5) {
    ctx.strokeStyle = inkColor
    ctx.lineWidth = line * 0.8
    ctx.beginPath()
    for (const [ex, ey] of eyes) {
      for (let a = 0; a < Math.PI * 3.4; a += 0.4) {
        const rr = 0.006 + a * 0.0042
        const px = ex + Math.cos(a + p.t * 5) * rr
        const py = ey + Math.sin(a + p.t * 5) * rr
        if (a === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
    }
    ctx.stroke()
    return
  }
  if (p.hurt > 0.5) {
    ctx.strokeStyle = inkColor
    ctx.lineWidth = line
    ctx.beginPath()
    eyes.forEach(([ex, ey], i) => {
      const s = i === 0 ? 1 : -1
      ctx.moveTo(ex - s * 0.032, ey - 0.03)
      ctx.lineTo(ex + s * 0.026, ey)
      ctx.lineTo(ex - s * 0.032, ey + 0.03)
    })
    ctx.stroke()
    return
  }
  if (p.happy > 0.45 && p.wide < 0.3) {
    ctx.strokeStyle = inkColor
    ctx.lineWidth = line
    ctx.beginPath()
    for (const [ex, ey] of eyes) {
      ctx.moveTo(ex - 0.038, ey + 0.016)
      ctx.quadraticCurveTo(ex, ey - 0.04, ex + 0.038, ey + 0.016)
    }
    ctx.stroke()
    return
  }
  if (p.blink > 0.5 && p.wide < 0.3) {
    ctx.strokeStyle = inkColor
    ctx.lineWidth = line
    ctx.beginPath()
    for (const [ex, ey] of eyes) {
      ctx.moveTo(ex - 0.035, ey)
      ctx.lineTo(ex + 0.035, ey)
    }
    ctx.stroke()
    return
  }
  const big = p.wide > 0.3 ? 1.18 : 1
  ctx.fillStyle = inkColor
  ctx.beginPath()
  for (const [ex, ey] of eyes) {
    ctx.moveTo(ex + 0.04 * big, ey)
    ctx.ellipse(ex, ey, 0.04 * big, 0.052 * big, 0, 0, Math.PI * 2)
  }
  ctx.fill()
  // 元素色的光圈（眼睛下半边）
  ctx.strokeStyle = main
  ctx.lineWidth = 0.014
  ctx.beginPath()
  for (const [ex, ey] of eyes) {
    ctx.moveTo(ex + 0.026 * big, ey + 0.012)
    ctx.arc(ex, ey + 0.008, 0.026 * big, 0.15, Math.PI - 0.15)
  }
  ctx.stroke()
  // 高光
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  for (const [ex, ey] of eyes) {
    ctx.moveTo(ex - 0.004, ey - 0.02)
    ctx.arc(ex - 0.014, ey - 0.02, 0.016 * big, 0, Math.PI * 2)
    ctx.moveTo(ex + 0.022, ey + 0.016)
    ctx.arc(ex + 0.016, ey + 0.016, 0.007, 0, Math.PI * 2)
  }
  ctx.fill()
  // 眉毛：往中间压一点，神气
  ctx.strokeStyle = inkColor
  ctx.lineWidth = line * 0.9
  ctx.beginPath()
  eyes.forEach(([ex, ey], i) => {
    const s = i === 0 ? 1 : -1
    ctx.moveTo(ex - s * 0.045, ey - 0.085 * big)
    ctx.lineTo(ex + s * 0.03, ey - 0.066 * big)
  })
  ctx.stroke()
}

function mouth(ctx: CanvasRenderingContext2D, mx: number, my: number, lw: number, p: HeroPose): void {
  ctx.strokeStyle = '#3b2a24'
  ctx.lineWidth = Math.max(lw * 1.2, 0.016)
  if (p.wide > 0.4 || p.hurt > 0.5 || p.dizzy > 0.5) {
    ctx.fillStyle = '#5a2a2a'
    ctx.beginPath()
    ctx.ellipse(mx, my + 0.012, 0.022, 0.026, 0, 0, Math.PI * 2)
    ctx.fill()
    return
  }
  if (p.happy > 0.45) {
    ctx.fillStyle = '#7a2f3a'
    ctx.beginPath()
    ctx.moveTo(mx - 0.045, my - 0.002)
    ctx.quadraticCurveTo(mx, my + 0.065, mx + 0.045, my - 0.002)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#ff9aa8'
    ctx.beginPath()
    ctx.ellipse(mx, my + 0.028, 0.02, 0.012, 0, 0, Math.PI * 2)
    ctx.fill()
    return
  }
  ctx.beginPath()
  ctx.moveTo(mx - 0.03, my)
  ctx.quadraticCurveTo(mx, my + 0.026, mx + 0.03, my - 0.002)
  ctx.stroke()
}

/** 机器人的头：圆角方头、深色屏幕脸（眼睛是两格元素色的灯）、头顶一根带光球的天线、两边的耳机 */
function robotHead(ctx: CanvasRenderingContext2D, team: Team, main: string, glow: string, lw: number, p: HeroPose): void {
  const { x: hx, y: hy } = HERO_HEAD
  const w = clamp01(p.whip)
  // 天线
  ctx.strokeStyle = INK
  ctx.lineWidth = 0.022 + lw * 2
  ctx.beginPath()
  ctx.moveTo(hx, hy - 0.2)
  ctx.quadraticCurveTo(hx - w * 0.04, hy - 0.28, hx - w * 0.07, hy - 0.34)
  ctx.stroke()
  ctx.strokeStyle = '#9aa5cc'
  ctx.lineWidth = 0.022
  ctx.stroke()
  ctx.save()
  ctx.globalAlpha *= 0.5 + 0.3 * Math.sin(p.t * 6)
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(hx - w * 0.07, hy - 0.355, 0.075, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
  ctx.beginPath()
  ctx.arc(hx - w * 0.07, hy - 0.355, 0.04, 0, Math.PI * 2)
  ink(ctx, lw, main)
  // 耳机
  ctx.beginPath()
  for (const sd of [-1, 1]) ctx.roundRect(hx + sd * 0.25 - 0.035, hy - 0.07, 0.07, 0.14, 0.03)
  ink(ctx, lw, DUEL_TEAM[team].main)
  // 头
  ctx.beginPath()
  ctx.roundRect(hx - 0.245, hy - 0.2, 0.49, 0.39, 0.12)
  const g = ctx.createLinearGradient(0, hy - 0.2, 0, hy + 0.19)
  g.addColorStop(0, '#f4f7ff')
  g.addColorStop(1, '#a9b3d6')
  ink(ctx, lw, g)
  // 屏幕
  ctx.beginPath()
  ctx.roundRect(hx - 0.175, hy - 0.125, 0.39, 0.25, 0.08)
  ink(ctx, lw * 0.8, '#161a3d')
  const eyes: [number, number][] = [
    [hx - 0.06, hy - 0.02],
    [hx + 0.115, hy - 0.02],
  ]
  ctx.save()
  ctx.strokeStyle = glow
  ctx.fillStyle = glow
  ctx.lineWidth = 0.026
  if (p.dizzy > 0.5 || p.hurt > 0.5) {
    ctx.beginPath()
    for (const [ex, ey] of eyes) {
      ctx.moveTo(ex - 0.03, ey - 0.03)
      ctx.lineTo(ex + 0.03, ey + 0.03)
      ctx.moveTo(ex + 0.03, ey - 0.03)
      ctx.lineTo(ex - 0.03, ey + 0.03)
    }
    ctx.stroke()
  } else if (p.happy > 0.45 || p.blink > 0.5) {
    ctx.beginPath()
    for (const [ex, ey] of eyes) {
      if (p.happy > 0.45) {
        ctx.moveTo(ex - 0.035, ey + 0.015)
        ctx.quadraticCurveTo(ex, ey - 0.04, ex + 0.035, ey + 0.015)
      } else {
        ctx.moveTo(ex - 0.035, ey)
        ctx.lineTo(ex + 0.035, ey)
      }
    }
    ctx.stroke()
  } else {
    const h = p.wide > 0.3 ? 0.085 : 0.066
    ctx.beginPath()
    for (const [ex, ey] of eyes) ctx.roundRect(ex - 0.03, ey - h / 2, 0.06, h, 0.02)
    ctx.fill()
  }
  // 嘴：一排小灯
  ctx.globalAlpha *= 0.85
  ctx.beginPath()
  const smile = p.happy > 0.45 ? 0.02 : p.hurt > 0.5 || p.dizzy > 0.5 ? -0.012 : 0.006
  for (let i = -2; i <= 2; i++) {
    const px = hx + 0.028 + i * 0.03
    const py = hy + 0.07 - Math.abs(i) * smile
    ctx.moveTo(px + 0.009, py)
    ctx.arc(px, py, 0.009, 0, Math.PI * 2)
  }
  ctx.fill()
  ctx.restore()
  // 屏幕上的一道反光
  ctx.save()
  ctx.globalAlpha *= 0.16
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.moveTo(hx - 0.14, hy - 0.11)
  ctx.lineTo(hx - 0.04, hy - 0.11)
  ctx.lineTo(hx - 0.12, hy + 0.02)
  ctx.lineTo(hx - 0.165, hy + 0.02)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

/** 手上的元素光球：一团径向的光 + 亮芯 + 绕着转的两粒小光点 */
function orb(ctx: CanvasRenderingContext2D, x: number, y: number, main: string, glow: string, k: number, t: number): void {
  const r = 0.06 + Math.min(1.6, k) * 0.075
  ctx.save()
  ctx.globalAlpha *= Math.min(1, 0.35 + k * 0.6)
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 1.9)
  g.addColorStop(0, '#ffffff')
  g.addColorStop(0.25, glow)
  g.addColorStop(0.6, main)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, r * 1.9, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(x, y, r * 0.42, 0, Math.PI * 2)
  for (let i = 0; i < 2; i++) {
    const a = t * 6 + i * Math.PI
    ctx.moveTo(x + Math.cos(a) * r * 1.15 + 0.012, y + Math.sin(a) * r * 0.7)
    ctx.arc(x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r * 0.7, 0.012, 0, Math.PI * 2)
  }
  ctx.fill()
  ctx.restore()
}

/** 坐倒后头顶转圈的小星星（不惨） */
function dizzyStars(ctx: CanvasRenderingContext2D, k: number, t: number, top: number): void {
  ctx.save()
  ctx.globalAlpha *= clamp01(k)
  ctx.fillStyle = '#ffe27a'
  ctx.strokeStyle = INK
  ctx.lineWidth = 0.012
  for (let i = 0; i < 3; i++) {
    const a = t * 3.2 + (i * Math.PI * 2) / 3
    const sx = HERO_HEAD.x + Math.cos(a) * 0.24
    const sy = -top - 0.04 + Math.sin(a) * 0.06
    star(ctx, sx, sy, 0.05 + 0.012 * Math.sin(a), a)
    ctx.stroke()
    ctx.fill()
  }
  ctx.restore()
}

export function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number): void {
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = rot + (i * Math.PI) / 5
    const rr = i % 2 === 0 ? r : r * 0.45
    const px = x + Math.cos(a) * rr
    const py = y + Math.sin(a) * rr
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
}

/** 颜色提亮一点（头顶的高光用）：#rrggbb → 往白色靠 22% */
function lighten(hex: string): string {
  const n = parseInt(hex.slice(1), 16)
  const mix = (c: number): number => Math.round(c + (255 - c) * 0.22)
  const r = mix((n >> 16) & 255)
  const g = mix((n >> 8) & 255)
  const b = mix(n & 255)
  return `rgb(${r},${g},${b})`
}
