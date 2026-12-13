/**
 * 英雄对决（需求 B74–B81）：把模型与渲染组装成 GameModule。
 * 背景层缓存到离屏 canvas（尺寸变了才重画），每帧只画会动的部分；降级 3 级时像素比降到 1。
 * 舞台是上方一整块大盒子（皮肤的 slot = stage），高不到 150 像素算手机紧凑版。
 */
import { createRng } from '@/engine'
import type { GameHostInfo, GameModule, GameState } from '@/battle/game/contract'
import { fitCanvas } from '@/battle/game/engine/canvas'
import { DuelModel } from './model'
import { renderBackground, renderFrame } from './render'

/** 盒子高不到这么多就按紧凑版排（手机横屏） */
export const COMPACT_BELOW = 150

export function createDuelGame(): GameModule {
  let canvas: HTMLCanvasElement | null = null
  let ctx: CanvasRenderingContext2D | null = null
  let bg: HTMLCanvasElement | null = null
  let width = 1
  let height = 1
  let dpr = 1
  let compact = false
  /** 页面说的紧凑版（手机横屏）；盒子自己矮于 COMPACT_BELOW 也算 */
  let hostCompact = false
  let quality = 0
  let model: DuelModel | null = null

  function effectiveDpr(): number {
    return quality >= 3 ? 1 : dpr
  }

  function makeBackground(): void {
    bg = null
    if (!model || typeof document === 'undefined') return
    try {
      const off = document.createElement('canvas')
      const octx = fitCanvas(off, width, height, effectiveDpr())
      if (!octx) return
      renderBackground(octx, model.geo)
      bg = off
    } catch {
      bg = null
    }
  }

  function relayout(): void {
    if (!canvas || !model) return
    ctx = fitCanvas(canvas, width, height, effectiveDpr())
    model.layout(width, height, compact)
    makeBackground()
  }

  return {
    meta: { id: 'duel' },
    mount(host: GameHostInfo) {
      canvas = host.canvas
      width = host.width
      height = host.height
      dpr = host.dpr
      hostCompact = host.compact
      compact = hostCompact || host.height < COMPACT_BELOW
      model = new DuelModel(createRng(), { reducedMotion: host.reducedMotion })
      relayout()
    },
    setState(s: GameState) {
      model?.setState(s)
    },
    onEvent(e) {
      model?.onEvent(e)
    },
    poke(_x, _y, team) {
      model?.poke(team)
    },
    focus(team) {
      return model?.focus(team) ?? null
    },
    resize(w, h, d) {
      width = w
      height = h
      dpr = d
      compact = hostCompact || h < COMPACT_BELOW
      relayout()
    },
    tick(dt) {
      if (!model) return
      model.step(dt)
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      renderFrame(ctx, model, bg)
    },
    pause() {},
    resume() {},
    degrade(level) {
      quality = level
      model?.degrade(level)
      if (level >= 3) relayout()
    },
    destroy() {
      ctx = null
      canvas = null
      bg = null
      model = null
    },
  }
}
