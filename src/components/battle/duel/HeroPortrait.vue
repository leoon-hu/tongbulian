<script setup lang="ts">
// 英雄的头像（需求 B76）：一小块 canvas，用和游戏里同一套画法画英雄的头与肩（或全身），血条旁、选英雄、开场 VS 都用它。
// 只在英雄 / 队伍 / 表情 / 尺寸变了时重画，不跑动画循环；环境没有 canvas（测试）就什么都不画。
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Team } from '@/battle/protocol'
import type { HeroKind } from '@/battle/duel'
import { deviceScale, fitCanvas } from '@/battle/game/engine/canvas'
import { drawHero, heroTop, restPose } from '@/battle/game/sprites/hero'

const props = withDefaults(
  defineProps<{
    kind: HeroKind
    team: Team
    /** 朝哪边：1 右（红队在左、朝右）、−1 左 */
    dir?: 1 | -1
    /** bust = 头和肩（血条旁的小头像）；full = 全身（选英雄、开场 VS） */
    view?: 'bust' | 'full'
    /** 表情：平时 / 挨打 / 开心 / 晕 */
    mood?: 'idle' | 'hurt' | 'happy' | 'dizzy'
  }>(),
  { dir: 1, view: 'bust', mood: 'idle' },
)

const box = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
let observer: ResizeObserver | null = null

function draw(): void {
  const el = box.value
  const cv = canvas.value
  if (!el || !cv) return
  const w = el.clientWidth
  const h = el.clientHeight
  if (w < 2 || h < 2) return
  const ctx = fitCanvas(cv, w, h, deviceScale())
  if (!ctx) return
  ctx.clearRect(0, 0, w, h)
  const pose = restPose(props.dir)
  pose.t = 0.4
  pose.orb = props.view === 'full' ? 0.7 : 0
  if (props.mood === 'hurt') pose.hurt = 1
  else if (props.mood === 'happy') pose.happy = 1
  else if (props.mood === 'dizzy') pose.dizzy = 1
  if (props.view === 'full') {
    // 全身：头顶（含耳朵）到脚下撑满高度，左右留出披风与光球
    const top = heroTop(props.kind) + 0.04
    const b = Math.min(h / (top + 0.08), w / 0.92)
    drawHero(ctx, w / 2 + props.dir * b * 0.04, h - b * 0.06, b, props.kind, props.team, pose)
  } else {
    // 头和肩：头占大半，长耳朵允许顶出去一点
    const b = Math.min(w, h) / 0.6
    drawHero(ctx, w / 2 - props.dir * b * 0.035, h + b * 0.37, b, props.kind, props.team, pose)
  }
}

onMounted(() => {
  draw()
  if (typeof ResizeObserver === 'function' && box.value) {
    observer = new ResizeObserver(() => draw())
    observer.observe(box.value)
  }
})
onBeforeUnmount(() => observer?.disconnect())
watch([() => props.kind, () => props.team, () => props.dir, () => props.view, () => props.mood], () => draw())
</script>

<template>
  <span ref="box" class="hero-portrait" :class="[team, view]" :data-hero="kind" aria-hidden="true">
    <canvas ref="canvas" />
  </span>
</template>

<style scoped>
.hero-portrait {
  position: relative;
  display: block;
  overflow: hidden;
}
.hero-portrait canvas {
  position: absolute;
  inset: 0;
  display: block;
}
</style>
