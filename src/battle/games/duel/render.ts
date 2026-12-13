/**
 * 英雄对决的渲染（需求 B77 / B78）：夜空下的竞技场。
 * 背景层（夜空、星星、月亮、远山、看台上两种队色的灯、能量水晶、队旗、发亮的地板）画一次缓存到离屏 canvas；
 * 每帧画会动的：追光、脚下的光圈、两个英雄、飞着的招式（七种元素各一个样子）、命中的光圈、粒子、大招时压暗与聚气的光线、镜头晃动与特写。
 * 游戏里不写字：血条、伤害数字、K.O. 都是页面画的。
 */
import type { Team } from '@/battle/protocol'
import { DUEL_TEAM, HEROES, type HeroMeta } from '@/battle/duel'
import { drawActFx } from '@/battle/game/engine/act'
import { gradient } from '@/battle/game/engine/draw'
import { clamp01, ease } from '@/battle/game/engine/tween'
import { drawHero, star } from '@/battle/game/sprites/hero'
import { ULT_CHARGE, type DuelGeometry, type DuelModel, type Impact, type Shot } from './model'

const TEAMS: readonly Team[] = ['red', 'blue']

/** 固定种子的小随机数：星星、看台的灯每次画都在同一个位置 */
function seeded(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

export function renderBackground(ctx: CanvasRenderingContext2D, g: DuelGeometry): void {
  const { W, H, floorY, horizonY, heroH } = g
  const u = heroH / 150
  const rnd = seeded(20261)
  const cx = W / 2
  // 夜空
  ctx.fillStyle = gradient(ctx, 0, 0, 0, horizonY, [
    [0, '#090822'],
    [0.42, '#19144e'],
    [0.8, '#3a2a80'],
    [1, '#7b4aa6'],
  ])
  ctx.fillRect(0, 0, W, horizonY + 1)
  // 星星
  ctx.fillStyle = '#ffffff'
  for (let i = 0; i < 54; i++) {
    const sx = rnd() * W
    const sy = rnd() * horizonY * 0.78
    ctx.globalAlpha = 0.25 + rnd() * 0.65
    ctx.beginPath()
    ctx.arc(sx, sy, (0.5 + rnd() * 1.1) * Math.max(0.6, u), 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  // 月亮与月晕
  const mr = heroH * 0.34
  const my = horizonY - heroH * 0.6
  const halo = ctx.createRadialGradient(cx, my, mr * 0.6, cx, my, mr * 3.2)
  halo.addColorStop(0, 'rgba(255,232,170,0.42)')
  halo.addColorStop(0.4, 'rgba(210,150,255,0.16)')
  halo.addColorStop(1, 'rgba(120,90,255,0)')
  ctx.fillStyle = halo
  ctx.fillRect(cx - mr * 3.2, my - mr * 3.2, mr * 6.4, mr * 6.4)
  const moon = ctx.createRadialGradient(cx - mr * 0.3, my - mr * 0.3, mr * 0.1, cx, my, mr)
  moon.addColorStop(0, '#fffdf0')
  moon.addColorStop(1, '#ffe7a3')
  ctx.fillStyle = moon
  ctx.beginPath()
  ctx.arc(cx, my, mr, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(214,168,92,0.26)'
  for (const [dx, dy, r] of [
    [-0.35, -0.2, 0.2],
    [0.3, 0.25, 0.26],
    [0.2, -0.45, 0.12],
    [-0.4, 0.4, 0.1],
  ] as const) {
    ctx.beginPath()
    ctx.arc(cx + dx * mr, my + dy * mr, r * mr, 0, Math.PI * 2)
    ctx.fill()
  }
  // 远山两层
  for (const [h, color, step] of [
    [0.62, '#131040', 0.085],
    [0.38, '#1c1759', 0.06],
  ] as const) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(0, horizonY)
    let x = -W * 0.02
    let up = true
    while (x < W * 1.02) {
      const peak = heroH * h * (0.45 + rnd() * 0.55) * (0.55 + 0.45 * Math.abs(x - cx) / cx)
      ctx.lineTo(x, horizonY - (up ? peak : peak * 0.35))
      x += W * step * (0.6 + rnd() * 0.8)
      up = !up
    }
    ctx.lineTo(W, horizonY)
    ctx.closePath()
    ctx.fill()
  }
  // 看台：一条碗形的暗带，上面三排小灯——左边暖色（红队）、右边冷色（蓝队）
  const standTop = (x: number): number => horizonY - heroH * (0.15 + 0.13 * ((x - cx) / cx) ** 2)
  ctx.fillStyle = '#100d34'
  ctx.beginPath()
  ctx.moveTo(0, horizonY)
  for (let i = 0; i <= 24; i++) ctx.lineTo((W * i) / 24, standTop((W * i) / 24))
  ctx.lineTo(W, horizonY)
  ctx.closePath()
  ctx.fill()
  const warm = ['#ff8a4a', '#ffd166', '#ff5a6e', '#ffe9a8']
  const cool = ['#5fb4ff', '#7fe0ff', '#8f8bff', '#d6f2ff']
  const lights = Math.round(Math.min(150, W / 7))
  for (let i = 0; i < lights; i++) {
    const lx = rnd() * W
    const top = standTop(lx)
    const ly = top + (horizonY - top) * (0.18 + rnd() * 0.7)
    const set = lx < cx ? warm : cool
    ctx.fillStyle = set[Math.floor(rnd() * set.length)]!
    ctx.globalAlpha = 0.35 + rnd() * 0.6
    ctx.beginPath()
    ctx.arc(lx, ly, (0.9 + rnd() * 0.9) * Math.max(0.6, u), 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  // 地板：往远处收的光格
  ctx.fillStyle = gradient(ctx, 0, horizonY, 0, H, [
    [0, '#3a3088'],
    [0.35, '#221c5c'],
    [1, '#0e0b2c'],
  ])
  ctx.fillRect(0, horizonY, W, H - horizonY)
  const depth = H - horizonY
  const vanish = heroH * 0.55
  ctx.strokeStyle = 'rgba(150,130,255,0.2)'
  ctx.lineWidth = Math.max(1, u)
  ctx.beginPath()
  for (let k = -9; k <= 9; k++) {
    const x0 = cx + k * W * 0.062
    ctx.moveTo(x0, horizonY)
    ctx.lineTo(cx + (x0 - cx) * (1 + depth / vanish), H)
  }
  for (let i = 1; i <= 4; i++) {
    const y = horizonY + depth * (i / 4.4) ** 1.7
    ctx.moveTo(0, y)
    ctx.lineTo(W, y)
  }
  ctx.stroke()
  // 地板中间的圆环
  const ringY = floorY + heroH * 0.02
  ctx.strokeStyle = 'rgba(200,180,255,0.4)'
  ctx.lineWidth = Math.max(1.2, u * 2.4)
  ctx.beginPath()
  ctx.ellipse(cx, ringY, heroH * 0.95, heroH * 0.2, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(200,180,255,0.22)'
  ctx.lineWidth = Math.max(1, u * 1.4)
  ctx.beginPath()
  ctx.ellipse(cx, ringY, heroH * 0.6, heroH * 0.125, 0, 0, Math.PI * 2)
  ctx.stroke()
  // 地平线上一道发亮的边
  ctx.fillStyle = 'rgba(170,140,255,0.28)'
  ctx.fillRect(0, horizonY - u * 3, W, u * 6)
  ctx.fillStyle = '#c9b6ff'
  ctx.fillRect(0, horizonY - Math.max(0.6, u), W, Math.max(1.2, u * 2))
  crystal(ctx, cx, horizonY, heroH)
  // 两边的柱子与队旗
  if (W > heroH * 4.2) {
    TEAMS.forEach((team, i) => {
      const px = i === 0 ? W * 0.035 : W * 0.965
      banner(ctx, px, horizonY, heroH, team, i === 0 ? 1 : -1)
    })
  }
  // 英雄脚下各一片队色的光
  TEAMS.forEach((team, i) => {
    const c = DUEL_TEAM[team]
    const x = g.heroX[i]!
    ctx.save()
    ctx.translate(x, floorY + heroH * 0.02)
    ctx.scale(1, 0.24)
    const pool = ctx.createRadialGradient(0, 0, 0, 0, 0, heroH * 0.95)
    pool.addColorStop(0, c.light)
    pool.addColorStop(0.35, c.main)
    pool.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.globalAlpha = 0.5
    ctx.fillStyle = pool
    ctx.beginPath()
    ctx.arc(0, 0, heroH * 0.95, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  })
  // 四周压暗：顶上给页面的血条留一片暗底
  ctx.fillStyle = gradient(ctx, 0, 0, 0, H * 0.34, [
    [0, 'rgba(6,5,24,0.72)'],
    [1, 'rgba(6,5,24,0)'],
  ])
  ctx.fillRect(0, 0, W, H * 0.34)
  ctx.fillStyle = gradient(ctx, 0, 0, W * 0.14, 0, [
    [0, 'rgba(6,5,24,0.6)'],
    [1, 'rgba(6,5,24,0)'],
  ])
  ctx.fillRect(0, 0, W * 0.14, H)
  ctx.fillStyle = gradient(ctx, W, 0, W * 0.86, 0, [
    [0, 'rgba(6,5,24,0.6)'],
    [1, 'rgba(6,5,24,0)'],
  ])
  ctx.fillRect(W * 0.86, 0, W * 0.14, H)
}

/** 场地正中的能量水晶：石座上浮着一颗菱形的水晶（每帧另画一圈会呼吸的光） */
function crystal(ctx: CanvasRenderingContext2D, cx: number, baseY: number, b: number): void {
  // 石座
  ctx.fillStyle = '#17123f'
  ctx.beginPath()
  ctx.moveTo(cx - b * 0.2, baseY + b * 0.02)
  ctx.lineTo(cx - b * 0.12, baseY - b * 0.08)
  ctx.lineTo(cx + b * 0.12, baseY - b * 0.08)
  ctx.lineTo(cx + b * 0.2, baseY + b * 0.02)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#4a3f9c'
  ctx.fillRect(cx - b * 0.12, baseY - b * 0.09, b * 0.24, Math.max(1, b * 0.02))
  const cy = baseY - b * 0.3
  const w = b * 0.11
  const h = b * 0.19
  const body = gradient(ctx, cx - w, cy, cx + w, cy, [
    [0, '#7fe0ff'],
    [0.5, '#f1e9ff'],
    [1, '#b28cff'],
  ])
  ctx.fillStyle = body
  ctx.beginPath()
  ctx.moveTo(cx, cy - h)
  ctx.lineTo(cx + w, cy - h * 0.15)
  ctx.lineTo(cx, cy + h)
  ctx.lineTo(cx - w, cy - h * 0.15)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  ctx.beginPath()
  ctx.moveTo(cx, cy - h)
  ctx.lineTo(cx + w, cy - h * 0.15)
  ctx.lineTo(cx, cy - h * 0.02)
  ctx.lineTo(cx - w, cy - h * 0.15)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = 'rgba(40,30,110,0.5)'
  ctx.lineWidth = Math.max(0.8, b * 0.008)
  ctx.beginPath()
  ctx.moveTo(cx, cy - h)
  ctx.lineTo(cx, cy + h)
  ctx.moveTo(cx - w, cy - h * 0.15)
  ctx.lineTo(cx, cy - h * 0.02)
  ctx.lineTo(cx + w, cy - h * 0.15)
  ctx.stroke()
}

/** 柱子上挂一面队旗（队色的三角旗尾 + 一颗星） */
function banner(ctx: CanvasRenderingContext2D, x: number, baseY: number, b: number, team: Team, inward: 1 | -1): void {
  const c = DUEL_TEAM[team]
  const top = baseY - b * 1.5
  ctx.fillStyle = '#0f0c30'
  ctx.fillRect(x - b * 0.055, top, b * 0.11, b * 1.56)
  ctx.fillStyle = '#2c2570'
  ctx.fillRect(x - b * 0.055, top, b * 0.03, b * 1.56)
  ctx.fillStyle = '#3b3190'
  ctx.fillRect(x - b * 0.085, baseY - b * 0.02, b * 0.17, b * 0.08)
  const bx = x + inward * b * 0.07
  const bw = inward * b * 0.34
  const by = baseY - b * 1.02
  const bh = b * 0.62
  ctx.fillStyle = gradient(ctx, 0, by, 0, by + bh, [
    [0, c.main],
    [1, c.dark],
  ])
  ctx.beginPath()
  ctx.moveTo(bx, by)
  ctx.lineTo(bx + bw, by)
  ctx.lineTo(bx + bw, by + bh)
  ctx.lineTo(bx + bw / 2, by + bh * 0.78)
  ctx.lineTo(bx, by + bh)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = c.light
  ctx.fillRect(Math.min(bx, bx + bw), by, Math.abs(bw), Math.max(1.5, b * 0.035))
  ctx.fillStyle = '#fff3c4'
  star(ctx, bx + bw / 2, by + bh * 0.4, b * 0.085, -Math.PI / 2)
  ctx.fill()
}

/** 一闪最亮多少（白色盖在整个画面上的不透明度） */
export const FLASH_MAX = 0.3
/** 这一帧的闪光有多亮：封顶 FLASH_MAX；reduced-motion 不闪 */
export function flashAlpha(m: DuelModel): number {
  return m.animated ? Math.min(FLASH_MAX, Math.max(0, m.flash.value) * FLASH_MAX) : 0
}

/** 一帧：镜头（晃动 + 终局特写）下画背景与会动的部分 */
export function renderFrame(ctx: CanvasRenderingContext2D, m: DuelModel, bg: CanvasImageSource | null): void {
  const g = m.geo
  const { W, H, heroH } = g
  const animated = m.animated
  ctx.save()
  if (animated) {
    const k = m.shake.value
    if (k > 0.01) ctx.translate(Math.sin(m.time * 91) * k * heroH * 0.05, Math.cos(m.time * 73) * k * heroH * 0.035)
    if (m.zoom > 0.005 && m.winner) {
      // 终局特写：往胜方那边推近一点，负方还留在画面里
      const z = 1 + 0.12 * ease.inOutSine(clamp01(m.zoom))
      const f = m.chestAt(m.winner === 'red' ? 0 : 1)
      const fx = W / 2 + (f.x - W / 2) * 0.3
      const fy = g.floorY - heroH * 0.3
      ctx.translate(fx, fy)
      ctx.scale(z, z)
      ctx.translate(-fx, -fy)
    }
  }
  if (bg) ctx.drawImage(bg, 0, 0, W, H)
  else renderBackground(ctx, g)
  renderDynamic(ctx, m)
  ctx.restore()
  // 一闪（大招、最后一下）
  const fl = flashAlpha(m)
  if (fl > 0.01) {
    ctx.globalAlpha = fl
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, W, H)
    ctx.globalAlpha = 1
  }
}

export function renderDynamic(ctx: CanvasRenderingContext2D, m: DuelModel): void {
  const g = m.geo
  const { W, H, floorY, horizonY, heroH } = g
  const animated = m.animated
  const fancy = m.quality < 2
  const cx = W / 2
  // 能量水晶的光：平时慢慢呼吸，冲刺时更亮更快
  {
    const beat = animated ? 0.5 + 0.5 * Math.sin(m.time * (m.sprint ? 7 : 2.2)) : 0.5
    const r = heroH * (0.32 + 0.1 * beat + (m.sprint ? 0.08 : 0))
    const cy = horizonY - heroH * 0.3
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
    glow.addColorStop(0, 'rgba(240,230,255,0.75)')
    glow.addColorStop(0.4, m.sprint ? 'rgba(255,170,90,0.4)' : 'rgba(150,140,255,0.35)')
    glow.addColorStop(1, 'rgba(120,90,255,0)')
    ctx.fillStyle = glow
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2)
  }
  // 追光：从顶上照到英雄脚下，慢慢摆
  if (fancy) {
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    TEAMS.forEach((team, i) => {
      const c = DUEL_TEAM[team]
      const side = i === 0 ? -1 : 1
      const hx = m.heroXOf(i)
      for (let k = 0; k < 2; k++) {
        const sway = animated ? Math.sin(m.time * (0.6 + k * 0.27) + i * 2 + k * 1.9) : 0
        const topX = hx + side * heroH * (0.5 + k * 0.75) + sway * heroH * 0.22
        const beam = ctx.createLinearGradient(topX, 0, hx, floorY)
        beam.addColorStop(0, k === 0 ? c.light : c.main)
        beam.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.globalAlpha = k === 0 ? 0.2 : 0.13
        ctx.fillStyle = beam
        ctx.beginPath()
        ctx.moveTo(topX - heroH * 0.06, 0)
        ctx.lineTo(topX + heroH * 0.06, 0)
        ctx.lineTo(hx + heroH * 0.5, floorY + heroH * 0.04)
        ctx.lineTo(hx - heroH * 0.5, floorY + heroH * 0.04)
        ctx.closePath()
        ctx.fill()
      }
    })
    ctx.restore()
  }
  // 大招：把场景压暗，聚气的光线往出招的英雄身上收
  if (m.dim > 0.01) {
    ctx.globalAlpha = 0.52 * clamp01(m.dim)
    ctx.fillStyle = '#05041a'
    ctx.fillRect(-W * 0.1, -H * 0.1, W * 1.2, H * 1.2)
    ctx.globalAlpha = 1
  }
  m.fighters.forEach((f, i) => {
    if (!(f.cast >= 0 && f.castUlt && f.cast < ULT_CHARGE) || !fancy) return
    const meta = HEROES[m.kinds[i]!]
    const q = f.cast / ULT_CHARGE
    const c = m.chestAt(i)
    const lift = heroH * 0.24 * q
    ctx.strokeStyle = meta.glow
    ctx.lineCap = 'round'
    ctx.lineWidth = Math.max(1.2, heroH * 0.018)
    ctx.globalAlpha = 0.75
    ctx.beginPath()
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 + i
      const phase = (q * 2.2 + k * 0.137) % 1
      const r1 = heroH * (1.25 - phase * 0.9)
      const r0 = r1 + heroH * 0.22
      ctx.moveTo(c.x + Math.cos(a) * r0, c.y - lift + Math.sin(a) * r0 * 0.8)
      ctx.lineTo(c.x + Math.cos(a) * r1, c.y - lift + Math.sin(a) * r1 * 0.8)
    }
    ctx.stroke()
    ctx.globalAlpha = 1
  })
  // 脚下：影子 + 一圈队色的光环（能量亮起来时更亮）
  m.fighters.forEach((f, i) => {
    const c = DUEL_TEAM[f.team]
    const x = m.heroXOf(i)
    const pose = m.poseOf(i)
    const air = clamp01(pose.lift * 2)
    const pulse = animated ? 0.5 + 0.5 * Math.sin(m.time * 3 + i * 2) : 0.5
    ctx.globalAlpha = 0.5 * (1 - air * 0.5)
    ctx.fillStyle = '#05041a'
    ctx.beginPath()
    ctx.ellipse(x, floorY + heroH * 0.015, heroH * (0.3 - air * 0.08), heroH * 0.06, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 0.5 + 0.3 * pulse + 0.2 * clamp01(f.flare.value)
    ctx.strokeStyle = c.light
    ctx.lineWidth = Math.max(1.4, heroH * 0.022)
    ctx.beginPath()
    ctx.ellipse(x, floorY + heroH * 0.02, heroH * (0.42 + 0.03 * pulse), heroH * (0.095 + 0.008 * pulse), 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.globalAlpha = 1
  })
  // 英雄：正在出招的画在上面
  const order = m.fighters[0].cast >= 0 && m.fighters[1].cast < 0 ? [1, 0] : [0, 1]
  for (const i of order) {
    const f = m.fighters[i]!
    drawHero(ctx, m.heroXOf(i), floorY, heroH, m.kinds[i]!, f.team, m.poseOf(i))
  }
  // 答错：手上「噗」的一小团烟
  m.fighters.forEach((f, i) => {
    const k = f.fizzle.value
    if (k < 0.04) return
    const hand = m.handAt(i)
    const q = 1 - clamp01(k)
    ctx.fillStyle = '#c9c4e6'
    ctx.globalAlpha = clamp01(k * 1.3) * 0.8
    ctx.beginPath()
    for (const [dx, dy, r] of [
      [-0.07, -0.02, 0.07],
      [0.05, -0.06, 0.085],
      [0.0, 0.04, 0.06],
    ] as const) {
      const px = hand.x + dx * heroH * (1 + q)
      const py = hand.y + dy * heroH * (1 + q) - q * heroH * 0.12
      ctx.moveTo(px + r * heroH, py)
      ctx.arc(px, py, r * heroH * (0.6 + q * 0.7), 0, Math.PI * 2)
    }
    ctx.fill()
    ctx.globalAlpha = 1
  })
  for (const sh of m.shots) if (sh.delay <= 0) drawShot(ctx, m, sh, fancy)
  for (const im of m.impacts) drawImpact(ctx, m, im)
  if (fancy) m.particles.draw(ctx)
  // 头顶的小图标（B72）：想的泡泡、灯泡、汗珠
  m.fighters.forEach((f, i) => {
    if (f.ko >= 0 || f.cast >= 0) return
    const at = m.fxAnchor(i)
    drawActFx(ctx, at.x, at.y, heroH * 0.8, f.act.pose(), { side: i === 0 ? -1 : 1, quality: m.quality })
  })
}

/** 飞着的一招：后面拖几个越来越淡的影子，前面是这个元素自己的样子 */
function drawShot(ctx: CanvasRenderingContext2D, m: DuelModel, sh: Shot, fancy: boolean): void {
  const meta = HEROES[m.kinds[sh.from]!]
  const r = m.geo.heroH * (sh.ult ? 0.17 : 0.115)
  const at = m.shotAt(sh)
  const before = m.shotAt({ ...sh, t: Math.max(0, sh.t - 0.05) })
  const ang = Math.atan2(at.y - before.y, at.x - before.x) || (sh.from === 0 ? 0 : Math.PI)
  if (fancy && m.animated) {
    ctx.fillStyle = meta.main
    for (let k = 4; k >= 1; k--) {
      const tt = sh.t - k * 0.055
      if (tt <= 0) continue
      const p = m.shotAt({ ...sh, t: tt })
      ctx.globalAlpha = 0.34 - k * 0.065
      ctx.beginPath()
      ctx.arc(p.x, p.y, r * (1 - k * 0.15), 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }
  drawProjectile(ctx, at.x, at.y, r, ang, meta, m.time * (sh.from === 0 ? 1 : -1) + sh.n)
}

/** 七种元素的招式（朝 ang 飞）：火球、冰晶、闪电、风刃、竹叶、水泡、光弹 */
export function drawProjectile(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, ang: number, meta: HeroMeta, t: number): void {
  ctx.save()
  ctx.translate(x, y)
  // 一团光
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.3)
  glow.addColorStop(0, meta.glow)
  glow.addColorStop(0.35, meta.main)
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.globalAlpha *= 0.7
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(0, 0, r * 2.3, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha /= 0.7
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  switch (meta.element) {
    case 'fire': {
      ctx.rotate(ang)
      const flick = Math.sin(t * 40) * r * 0.18
      ctx.fillStyle = meta.main
      ctx.beginPath()
      ctx.moveTo(r, 0)
      ctx.bezierCurveTo(r, -r * 1.1, -r * 0.9, -r * 0.95, -r * 2.5, flick)
      ctx.bezierCurveTo(-r * 0.9, r * 0.95, r, r * 1.1, r, 0)
      ctx.fill()
      ctx.fillStyle = meta.glow
      ctx.beginPath()
      ctx.moveTo(r * 0.75, 0)
      ctx.bezierCurveTo(r * 0.75, -r * 0.7, -r * 0.5, -r * 0.55, -r * 1.4, -flick * 0.6)
      ctx.bezierCurveTo(-r * 0.5, r * 0.55, r * 0.75, r * 0.7, r * 0.75, 0)
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(r * 0.2, 0, r * 0.34, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'ice': {
      ctx.rotate(ang)
      ctx.fillStyle = meta.main
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = Math.max(1, r * 0.14)
      ctx.beginPath()
      ctx.moveTo(r * 1.5, 0)
      ctx.lineTo(0, -r * 0.62)
      ctx.lineTo(-r * 1.3, 0)
      ctx.lineTo(0, r * 0.62)
      ctx.closePath()
      for (const s of [-1, 1]) {
        ctx.moveTo(-r * 0.2, s * r * 0.5)
        ctx.lineTo(-r * 0.9, s * r * 1.15)
        ctx.lineTo(-r * 1.0, s * r * 0.4)
        ctx.closePath()
      }
      ctx.fill()
      ctx.stroke()
      ctx.fillStyle = meta.glow
      ctx.beginPath()
      ctx.moveTo(r * 1.5, 0)
      ctx.lineTo(0, -r * 0.62)
      ctx.lineTo(-r * 0.2, 0)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'thunder': {
      ctx.rotate(ang)
      const bolt = (): void => {
        ctx.beginPath()
        ctx.moveTo(-r * 2.2, -r * 0.2)
        ctx.lineTo(-r * 1.0, -r * 0.75)
        ctx.lineTo(-r * 0.7, -r * 0.05)
        ctx.lineTo(r * 0.3, -r * 0.6)
        ctx.lineTo(r * 0.45, r * 0.1)
        ctx.lineTo(r * 1.6, 0)
        ctx.lineTo(r * 0.2, r * 0.75)
        ctx.lineTo(r * 0.05, r * 0.15)
        ctx.lineTo(-r * 0.95, r * 0.7)
        ctx.lineTo(-r * 1.15, r * 0.1)
        ctx.closePath()
      }
      bolt()
      ctx.fillStyle = meta.main
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = Math.max(1, r * 0.16)
      ctx.stroke()
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(r * 0.9, r * 0.05, r * 0.28, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'wind': {
      ctx.rotate(t * 16)
      for (const [a, k] of [
        [0, 1],
        [Math.PI, 0.8],
      ] as const) {
        ctx.save()
        ctx.rotate(a)
        ctx.fillStyle = k === 1 ? meta.glow : meta.main
        ctx.beginPath()
        ctx.moveTo(-r * 0.2, -r * 1.25 * k)
        ctx.quadraticCurveTo(r * 1.5 * k, -r * 0.2, -r * 0.1, r * 1.25 * k)
        ctx.quadraticCurveTo(r * 0.6 * k, -r * 0.1, -r * 0.2, -r * 1.25 * k)
        ctx.fill()
        ctx.restore()
      }
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'leaf': {
      ctx.rotate(ang + Math.sin(t * 18) * 0.35)
      for (const [dx, dy, k, rot] of [
        [0, 0, 1, 0],
        [-r * 1.2, -r * 0.55, 0.6, 0.5],
        [-r * 1.3, r * 0.6, 0.55, -0.5],
      ] as const) {
        ctx.save()
        ctx.translate(dx, dy)
        ctx.rotate(rot)
        ctx.fillStyle = k === 1 ? meta.main : meta.dark
        ctx.beginPath()
        ctx.moveTo(r * 1.5 * k, 0)
        ctx.quadraticCurveTo(0, -r * 0.85 * k, -r * 1.3 * k, 0)
        ctx.quadraticCurveTo(0, r * 0.85 * k, r * 1.5 * k, 0)
        ctx.fill()
        ctx.strokeStyle = meta.glow
        ctx.lineWidth = Math.max(1, r * 0.12 * k)
        ctx.beginPath()
        ctx.moveTo(-r * 1.1 * k, 0)
        ctx.lineTo(r * 1.2 * k, 0)
        ctx.stroke()
        ctx.restore()
      }
      break
    }
    case 'water': {
      const wob = 1 + Math.sin(t * 22) * 0.07
      ctx.fillStyle = meta.main
      ctx.strokeStyle = meta.glow
      ctx.lineWidth = Math.max(1, r * 0.16)
      ctx.beginPath()
      ctx.ellipse(0, 0, r * 1.05 * wob, r * 1.05 / wob, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
      ctx.fillStyle = 'rgba(255,255,255,0.9)'
      ctx.beginPath()
      ctx.ellipse(-r * 0.35, -r * 0.4, r * 0.32, r * 0.2, -0.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.rotate(ang)
      ctx.fillStyle = meta.glow
      ctx.beginPath()
      ctx.arc(-r * 1.7, r * 0.3, r * 0.3, 0, Math.PI * 2)
      ctx.moveTo(-r * 2.2, -r * 0.4)
      ctx.arc(-r * 2.4, -r * 0.4, r * 0.2, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'light': {
      ctx.rotate(t * 5)
      ctx.strokeStyle = meta.glow
      ctx.lineWidth = Math.max(1, r * 0.14)
      ctx.beginPath()
      ctx.arc(0, 0, r * 1.25, 0, Math.PI * 1.5)
      ctx.stroke()
      ctx.fillStyle = meta.main
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4
        const rr = i % 2 === 0 ? r * 1.5 : r * 0.42
        if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr)
        else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr)
      }
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2)
      ctx.fill()
      break
    }
  }
  ctx.restore()
}

/** 命中：一圈往外扩的光环 + 一个亮芯 + 八道光芒 */
function drawImpact(ctx: CanvasRenderingContext2D, m: DuelModel, im: Impact): void {
  const meta = HEROES[m.kinds[im.from]!]
  const b = m.geo.heroH
  const t = clamp01(im.t)
  const k = ease.outCubic(t)
  const size = im.ult ? 1.35 : 1
  ctx.save()
  ctx.translate(im.x, im.y)
  ctx.globalAlpha = 1 - t
  ctx.strokeStyle = meta.glow
  ctx.lineWidth = Math.max(1.5, b * 0.05 * (1 - t))
  ctx.beginPath()
  ctx.arc(0, 0, b * (0.12 + 0.42 * k) * size, 0, Math.PI * 2)
  ctx.stroke()
  ctx.strokeStyle = meta.main
  ctx.lineWidth = Math.max(1, b * 0.03 * (1 - t))
  ctx.beginPath()
  ctx.arc(0, 0, b * (0.08 + 0.28 * k) * size, 0, Math.PI * 2)
  ctx.stroke()
  if (t < 0.45) {
    ctx.globalAlpha = 1 - t / 0.45
    ctx.fillStyle = '#ffffff'
    star(ctx, 0, 0, b * (0.16 + 0.2 * k) * size, t * 3)
    ctx.fill()
  }
  ctx.globalAlpha = (1 - t) * 0.9
  ctx.strokeStyle = '#ffffff'
  ctx.lineCap = 'round'
  ctx.lineWidth = Math.max(1, b * 0.022)
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3
    const r0 = b * (0.2 + 0.3 * k) * size
    const r1 = r0 + b * 0.12 * (1 - t) * size
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0)
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1)
  }
  ctx.stroke()
  ctx.restore()
}
