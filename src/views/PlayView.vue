<script setup lang="ts">
// 活动页（需求 P5）：一条窄栏 + 整块 iframe。活动是同源的静态网页（public/play/），打开后替孩子点到正在学的年级 / 册 / 课。
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { lang, ui } from '@/engine/i18n'
import { soundOn } from '@/engine/sound'
import { useProgressStore } from '@/stores/progress'
import { useSettingsStore } from '@/stores/settings'
import { activityById, playCover, playOrigin, playSrc } from '@/content/play'
import { launchSteps, type LaunchStep } from '@/content/play/launch'
import UiIcon from '@/components/ui/UiIcon.vue'

const route = useRoute()
const router = useRouter()
const settings = useSettingsStore()
const progress = useProgressStore()

const id = String(route.params.id)
const activity = activityById(id)
if (!activity) router.replace('/play')

const origin = playOrigin(route.query)
// 回到来的那一页；从练习结算来的回这个知识点的设置页（回练习页会又开一轮），直接打开地址的按地址里带的回
const came: unknown = window.history.state?.back
const back = typeof came === 'string' && came.startsWith('/') && !came.includes('/practice/') && !came.startsWith('/play/') ? came : origin.back

const steps = launchSteps(id, origin.at)
const [first] = steps
const hash = typeof first === 'object' && 'hash' in first ? `#${first.hash}` : ''
const src = activity ? playSrc(id) + hash : ''
const title = computed(() => (lang.value === 'en' ? activity?.en : activity?.title) ?? '')
watch(title, (v) => v && (document.title = `${v} · ${ui('brand.title')}`), { immediate: true })

const root = ref<HTMLElement>()
const frame = ref<HTMLIFrameElement>()
/** 切到这个年级了没有：核对脚本看的（scripts/play-check.mjs） */
const launched = ref(steps.length ? '' : 'none')
/** 载入、切年级的时候盖着封面，免得孩子看到活动自己跳来跳去 */
const covered = ref(true)
let gone = false
let coverTimer = 0

type PlayWindow = Window & { playBridge?: { setQuiet(on: boolean): void } }
const inner = (): PlayWindow | null => (frame.value?.contentWindow as PlayWindow | null | undefined) ?? null
function applySound(): void {
  inner()?.playBridge?.setQuiet(!soundOn.value)
}
watch(soundOn, applySound)

const wait = (ms: number): Promise<void> => new Promise((r) => window.setTimeout(r, ms))

/** 等这一步要点的东西出来（最多 5 秒），点它 / 选它 */
async function run(doc: Document, step: LaunchStep): Promise<boolean> {
  if (typeof step === 'object' && 'hash' in step) return true
  const find = (): HTMLElement | null | undefined => {
    if (typeof step === 'string') return doc.querySelector<HTMLElement>(step)
    if ('text' in step) return [...doc.querySelectorAll<HTMLElement>('dialog button, [role=dialog] button')].find((b) => b.getClientRects().length > 0 && b.textContent?.trim().startsWith(step.text))
    return doc.querySelector<HTMLElement>(step[0])
  }
  for (let i = 0; i < 50 && !gone; i++) {
    const el = find()
    // 按钮先等看得见（弹窗正在打开）；等了 1 秒还藏着，是手机上收起来了，照样能点。下拉框看不见也照样能选
    const value = typeof step === 'object' && !('text' in step) ? step[1] : undefined
    if (el && (value !== undefined || i >= 10 || el.getClientRects().length > 0)) {
      if (value !== undefined) {
        ;(el as HTMLSelectElement).value = value
        el.dispatchEvent(new Event('input', { bubbles: true }))
        el.dispatchEvent(new Event('change', { bubbles: true }))
      } else el.click()
      return true
    }
    await wait(100)
  }
  return false
}

async function onLoad(): Promise<void> {
  applySound()
  // 打开了就记一笔（需求 P12），卡片上画个小勾
  progress.markPlayed(id)
  const doc = frame.value?.contentDocument
  if (doc && steps.length) {
    // 最多盖 4 秒：切不过去就让孩子看见活动自己的首页，照常能用
    coverTimer = window.setTimeout(() => (covered.value = false), 4000)
    await wait(60)
    let done = 0
    for (const step of steps) {
      if (gone || !(await run(doc, step))) break
      done++
      await wait(120)
    }
    launched.value = done === steps.length ? 'ok' : `stuck:${done}`
    window.clearTimeout(coverTimer)
  }
  covered.value = false
  // 键盘操作的活动直接能按
  inner()?.focus()
}
onBeforeUnmount(() => {
  gone = true
  window.clearTimeout(coverTimer)
  if (full.value) document.exitFullscreen?.().catch(() => {})
})

// 全屏（iPhone 的 Safari 没有网页全屏，不画这个键）
const canFull = typeof document !== 'undefined' && !!document.fullscreenEnabled
const full = ref(false)
const onFull = (): void => {
  full.value = !!root.value && document.fullscreenElement === root.value
}
onMounted(() => document.addEventListener('fullscreenchange', onFull))
onBeforeUnmount(() => document.removeEventListener('fullscreenchange', onFull))
function toggleFull(): void {
  if (full.value) void document.exitFullscreen().catch(() => {})
  else void root.value?.requestFullscreen().catch(() => {})
}
</script>

<template>
  <div v-if="activity" ref="root" class="play" :data-launched="launched">
    <header class="bar">
      <button type="button" class="tool back" :aria-label="ui('chooser.back')" @click="router.push(back)"><UiIcon name="back" /></button>
      <div class="names">
        <h1 class="title">{{ title }}</h1>
        <p v-if="lang === 'en'" class="note">{{ ui('play.chineseOnly') }}</p>
      </div>
      <button v-if="canFull" type="button" class="tool full" :aria-label="ui(full ? 'play.exitFull' : 'play.full')" @click="toggleFull">
        <UiIcon :name="full ? 'shrink' : 'full'" />
      </button>
      <button
        type="button"
        class="tool sound"
        :class="{ off: !settings.soundEnabled }"
        :aria-label="ui(settings.soundEnabled ? 'nav.soundOn' : 'nav.soundOff')"
        :aria-pressed="settings.soundEnabled"
        @click="settings.toggleSound()"
      >
        <UiIcon :name="settings.soundEnabled ? 'sound' : 'quiet'" />
      </button>
    </header>
    <div class="stage">
      <iframe ref="frame" :src="src" :title="title" allow="fullscreen; microphone; autoplay; clipboard-write" @load="onLoad" />
      <Transition name="cover">
        <div v-if="covered" class="cover" aria-hidden="true">
          <span><img :src="playCover(id)" width="256" height="256" alt="" /></span>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.play {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: var(--c-bg);
}
.bar {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: calc(6px + env(safe-area-inset-top, 0px)) calc(12px + env(safe-area-inset-right, 0px)) 6px calc(12px + env(safe-area-inset-left, 0px));
  border-bottom: 1px solid var(--c-line);
  background: #fff;
}
.tool {
  flex: none;
  display: grid;
  place-items: center;
  width: 48px;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--c-card);
  color: var(--c-text);
}
.tool.back {
  background: var(--c-paper);
  color: var(--c-primary-dark);
}
.tool:hover {
  background: var(--c-paper);
}
.tool:active {
  transform: translateY(2px);
}
.sound.off {
  color: var(--c-text-light);
}
.names {
  flex: 1;
  min-width: 0;
  min-height: 0;
}
.title {
  overflow: hidden;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 900;
  line-height: 1.3;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.note {
  color: var(--c-text-light);
  font-size: 13px;
  line-height: 1.2;
}
.stage {
  position: relative;
  flex: 1;
  min-height: 0;
  margin-bottom: env(safe-area-inset-bottom, 0px);
}
iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}
.cover {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: var(--c-bg);
}
.cover span {
  position: relative;
  width: min(240px, 50%);
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 28px;
  box-shadow: 0 4px 0 var(--c-line);
}
.cover img {
  position: absolute;
  top: -41%;
  left: -6%;
  width: 112%;
  height: auto;
}
.cover-leave-active {
  transition: opacity 0.2s ease;
}
.cover-leave-to {
  opacity: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .cover span {
    animation: breathe 1.1s ease-in-out infinite alternate;
  }
}
@keyframes breathe {
  to {
    transform: scale(1.05);
  }
}
/* 手机横着：栏挪到左边竖着，把高度留给活动 */
@media (max-height: 480px) and (orientation: landscape) {
  .play {
    flex-direction: row;
  }
  .bar {
    flex-direction: column;
    padding: 8px 6px 8px calc(6px + env(safe-area-inset-left, 0px));
    border: 0;
    border-right: 1px solid var(--c-line);
  }
  .title {
    max-height: 100%;
    writing-mode: vertical-rl;
    font-size: 16px;
  }
  .title:lang(en),
  .note {
    display: none;
  }
  .stage {
    margin: 0 env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) 0;
  }
}
</style>
