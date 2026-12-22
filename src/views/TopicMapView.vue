<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { KnowledgePoint } from '@/types/models'
import { ROUND_SIZE, hasGenerator } from '@/engine'
import { getCourse, getSubject, kpsOfUnit } from '@/engine/catalog'
import { kpTitle, ui, unitTitle } from '@/engine/i18n'
import { useProgressStore } from '@/stores/progress'
import PageHeader from '@/components/ui/PageHeader.vue'
import SubjectArt from '@/components/ui/SubjectArt.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import { videoOf } from '@/content/videos'
import { unitActivities, unitFrom, volumeActivities, type Activity } from '@/content/play'
import ActivityCards from '@/components/play/ActivityCards.vue'

// 某「学科×年级」的知识点地图。无效课程回顶层。
const route = useRoute()
const router = useRouter()
const progress = useProgressStore()

const subjectId = computed(() => String(route.params.subjectId))
const gradeId = computed(() => String(route.params.gradeId))
const subject = computed(() => getSubject(subjectId.value))
const course = computed(() => getCourse(subjectId.value, gradeId.value))

if (!course.value) router.replace('/')

const semesters = computed(() => {
  const units = course.value?.units ?? []
  return [
    { semester: 1 as const, units: units.filter((u) => u.semester === 1) },
    { semester: 2 as const, units: units.filter((u) => u.semester === 2) },
  ].filter((s) => s.units.length > 0)
})

// 上册/下册切页签：只渲染当前册，避免竖着堆太长。当前册记在地址里（`?sem=2`）：从下册的练习页 / 对战页
// 「返回」带着它回来就还在下册，浏览器的返回键、刷新也一样（2026-09-22 用户报「不管从哪返回都回上册」）。
const semFromRoute = (): 1 | 2 => (route.query.sem === '2' ? 2 : 1)
const activeSem = ref<1 | 2>(semFromRoute())
watch(
  () => route.query.sem,
  () => {
    if (route.name === 'topics') activeSem.value = semFromRoute()
  },
)
function switchSem(sem: 1 | 2): void {
  activeSem.value = sem
  void router.replace({ query: sem === 2 ? { sem: '2' } : {} })
}
const activeUnits = computed(() => {
  const list = semesters.value
  const current = list.find((s) => s.semester === activeSem.value)
  return (current ?? list[0])?.units ?? []
})

// 学习活动（P2）：每个单元的配套活动，这一册最后是整册活动与推荐活动
const byUnit = computed(() => {
  const out: Record<string, Activity[]> = {}
  if (course.value) for (const u of activeUnits.value) out[u.id] = unitActivities(course.value, u)
  return out
})
const volume = computed(() => volumeActivities(course.value?.id ?? '', activeSem.value))
const volumeFrom = computed(() => ({ course: course.value?.id ?? '', sem: activeSem.value }))

const doneCount = computed(
  () => course.value?.knowledgePoints.filter((kp) => progress.isCompleted(kp.id)).length ?? 0,
)

// 所有知识点默认可选；仅未上线（无生成器）的显示为「敬请期待」且不可点。
type NodeStatus = 'open' | 'soon'

function statusOf(kp: KnowledgePoint): NodeStatus {
  return hasGenerator(kp.id) ? 'open' : 'soon'
}

const SEGMENTS = Array.from({ length: ROUND_SIZE }, (_, i) => i)

// 「▶ 视频」（F2）：这一节的同步课；平台上还没有的是替代视频（这一节的精品课 / 旧教材里对应的课），虚线框标出来，
// 旧教材的写「旧版」，提示里说是哪来的
type VideoLink = { url: string; from: string; alt: boolean; label: string; hint: string }
const videoLinks = computed(() => {
  const links: Record<string, VideoLink> = {}
  for (const kp of course.value?.knowledgePoints ?? []) {
    const v = videoOf(kp.id)
    if (!v) continue
    const old = v.from === 'old' || v.from === 'old-elite'
    links[kp.id] = {
      url: v.url,
      from: v.from,
      alt: v.from !== 'sync',
      label: old ? 'status.videoOld' : 'status.video',
      hint: v.from === 'sync' ? 'status.videoHint' : old ? 'status.videoHintOld' : 'status.videoHintElite',
    }
  }
  return links
})

// 点知识点直接进它的设置页（B26）：自己练与三种对战都在「怎么练」里选
function tapNode(kp: KnowledgePoint): void {
  if (statusOf(kp) !== 'open') return
  router.push(`/battle/new/${kp.id}`)
}
</script>

<template>
  <div v-if="course && subject" class="home page-width">
    <div class="topbar">
      <PageHeader :back="`/s/${subjectId}`">
        <template #title>
          <SubjectArt class="subject" :subject="subject.theme" />
          {{ ui('course.name', { grade: { k: 'grade.' + gradeId }, subject: subject.title }) }}
        </template>
        <span class="ctx-sub">{{ ui('home.lit', { n: doneCount }) }}</span>
      </PageHeader>
      <nav v-if="semesters.length > 1" class="tabs">
        <button
          v-for="sem in semesters"
          :key="sem.semester"
          class="tab"
          :class="{ active: sem.semester === activeSem }"
          :aria-pressed="sem.semester === activeSem"
          @click="switchSem(sem.semester)"
        >
          {{ ui('sem.' + sem.semester) }}
        </button>
      </nav>
    </div>

    <section class="map">
      <div v-for="unit in activeUnits" :key="unit.id" class="unit">
        <h2 class="unit-title">{{ unit.numbered === false ? '☆' : `${unit.order}.` }} {{ unitTitle(unit) }}</h2>
        <div class="nodes">
          <div v-for="kp in kpsOfUnit(course, unit.id)" :key="kp.id" class="node-wrap">
            <button
              class="node"
              :class="statusOf(kp)"
              :disabled="statusOf(kp) === 'soon'"
              @click="tapNode(kp)"
            >
              <span class="node-icon" aria-hidden="true">{{ kp.icon }}</span>
              <span class="node-title">{{ kpTitle(kp) }}</span>
              <UiIcon v-if="statusOf(kp) === 'open'" name="next" />
            </button>
            <!-- 完成状态 + 这一节在国家中小学智慧教育平台的视频（新窗口打开，F2） -->
            <div v-if="statusOf(kp) === 'open'" class="status-row">
              <button
                type="button"
                class="status"
                :class="progress.isCompleted(kp.id) ? 'done' : 'todo'"
                :title="ui('status.toggleHint')"
                :aria-pressed="progress.isCompleted(kp.id)"
                @click="progress.toggleCompleted(kp.id)"
              >
                {{ ui(progress.isCompleted(kp.id) ? 'status.done' : 'status.todo') }}
              </button>
              <a
                v-if="videoLinks[kp.id]"
                class="video"
                :class="{ alt: videoLinks[kp.id].alt }"
                :data-from="videoLinks[kp.id].from"
                :href="videoLinks[kp.id].url"
                target="_blank"
                rel="noopener"
                :title="ui(videoLinks[kp.id].hint)"
                :aria-label="ui(videoLinks[kp.id].hint)"
              >{{ ui(videoLinks[kp.id].label) }}</a>
            </div>
            <span v-else-if="statusOf(kp) === 'soon'" class="soon-tag">{{ ui('home.soon') }}</span>
            <!-- 未完成的：这一轮做到第几题（答对绿、答错红；中途退出会记住，下次接着做） -->
            <div
              v-if="statusOf(kp) === 'open' && !progress.isCompleted(kp.id)"
              class="round"
              role="progressbar"
              :aria-label="kpTitle(kp)"
              :aria-valuenow="progress.answeredOf(kp.id)"
              :aria-valuemax="ROUND_SIZE"
              :title="ui('status.roundProgress', { n: progress.answeredOf(kp.id), total: ROUND_SIZE })"
            >
              <span
                v-for="i in SEGMENTS"
                :key="i"
                class="seg"
                :class="{ right: progress.resultsOf(kp.id)[i] === true, wrong: progress.resultsOf(kp.id)[i] === false }"
              />
            </div>
            <!-- 这一轮的统计（已答 / 对 / 错）：答过才显示，做满一轮后下次进来会重新计 -->
            <span v-if="progress.statsOf(kp.id).total > 0" class="stats">
              <span class="stat total">{{ ui('stats.total', { n: progress.statsOf(kp.id).total }) }}</span>
              <span class="stat right">{{ ui('stats.right', { n: progress.statsOf(kp.id).correct }) }}</span>
              <span class="stat wrong">{{ ui('stats.wrong', { n: progress.statsOf(kp.id).wrong }) }}</span>
            </span>
          </div>
        </div>
        <ActivityCards class="unit-play" :items="byUnit[unit.id] ?? []" :from="(x) => unitFrom(x, course!, unit)" :limit="8">
          <template #title>{{ ui('play.for') }}</template>
        </ActivityCards>
      </div>
      <!-- 换册时重新收起 -->
      <div v-if="volume.whole.length" :key="`whole-${activeSem}`" class="play-block volume-play">
        <h2 class="play-title">{{ ui('play.whole') }}</h2>
        <ActivityCards :items="volume.whole" :from="volumeFrom" :limit="8" />
      </div>
      <div v-if="volume.see.length" :key="`see-${activeSem}`" class="play-block volume-see">
        <h2 class="play-title">{{ ui('play.see') }}</h2>
        <ActivityCards :items="volume.see" :from="volumeFrom" :limit="8" />
      </div>
    </section>

  </div>
</template>

<style scoped>
.home { padding-bottom: 32px; }
.topbar, .tabs, .node, .status-row, .video, .stats {
  display: flex;
  align-items: center;
}
.topbar {
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin: 24px 0 28px;
}
.topbar :deep(.page-header) { padding: 0; }
.topbar :deep(.body) { gap: 2px; }
.topbar :deep(.title) { font: 800 clamp(21px, 2.4vw, 28px)/1.4 var(--font-display); }
.subject { width: 52px; }
.ctx-sub {
  font-size: 15px;
  color: var(--c-text-light);
}
.tabs {
  gap: 6px;
  padding: 4px;
  background: #fff;
  border-radius: 16px;
  border: 1px solid var(--c-line);
}
.tab {
  flex: 1;
  min-width: 112px;
  min-height: 44px;
  padding: 4px 15px;
  border-radius: 12px;
  background: transparent;
  font-size: 17px;
  font-weight: 700;
  color: var(--c-text-light);
}
.tab:hover { background: var(--c-paper); }
.tab.active {
  background: var(--c-primary);
  color: white;
}
.unit,
.play-block { margin: 0 0 30px; }
.unit-title,
.play-title {
  padding-left: 12px;
  border-left: 5px solid var(--c-accent);
  font-size: 20px;
  margin-bottom: 14px;
  line-height: 1.35;
}
.unit-play { margin-top: 18px; }
.nodes {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}
.node-wrap {
  display: flex;
  flex-direction: column;
  padding: 0 14px 12px;
  gap: 6px;
  background: white;
  border: 1px solid var(--c-line);
  border-radius: 18px;
  box-shadow: 0 3px 0 var(--c-line);
}
.node {
  flex: 1;
  padding: 14px;
  margin: 0 -14px;
  min-height: 82px;
  gap: 10px;
  background: none;
  border-radius: 18px;
  text-align: left;
}
.node.open:hover { color: var(--c-primary-dark); }
.node.open:hover .node-icon { transform: rotate(-5deg); }
.node.open:active { transform: scale(.97); }
.node svg {
  flex: none;
  color: var(--c-primary);
  width: 17px;
}
.node-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  font-size: 27px;
  background: var(--c-paper);
  border-radius: var(--radius-md);
}
.node-title {
  flex: 1;
  overflow-wrap: anywhere;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.4;
}
.node.soon { opacity: .6; cursor: not-allowed; }
.soon-tag { color: var(--c-text-light); font-size: 14px; }
.status-row {
  justify-content: space-between;
  flex-wrap: wrap;
  border-top: 1px dashed var(--c-line);
  padding-top: 4px;
  gap: 2px;
}
.status, .video {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  min-height: 36px;
  background: none;
  color: var(--c-text-light);
  padding: 0 4px;
}
.status.done { color: #087449; }
.video { color: var(--c-primary-dark); }
.video.alt {
  border-radius: 8px;
  border: 1px dashed currentColor;
  min-height: 30px;
}
.status:hover, .video:hover { text-decoration: underline; }
.round {
  display: flex;
  gap: 4px;
}
.seg {
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: var(--c-line);
}
.seg.right { background: var(--c-green); }
.seg.wrong { background: var(--c-red); }
.stats {
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px 8px;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
}
.stat { white-space: nowrap; }
.stat.total { color: var(--c-text-light); }
.stat.right { color: var(--c-green); }
.stat.wrong { color: var(--c-red); }
@media (max-width: 1040px) {
  .nodes { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 740px) {
  .nodes { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px; }
  .unit-title,
  .play-title { font-size: 18px; margin-bottom: 12px; }
  .unit,
  .play-block { margin-bottom: 24px; }
  .tab { min-width: 84px; }
}
@media (max-width: 560px) {
  .topbar { margin: 16px 0 22px; }
  .tabs { width: 100%; }
  .node-wrap { padding: 0 9px 10px; gap: 4px; }
  .node {
    flex-direction: column;
    justify-content: center;
    gap: 6px;
    padding: 12px 8px 6px;
    margin: 0 -9px;
    text-align: center;
  }
  .node svg { display: none; }
  .node-icon { width: 44px; height: 44px; font-size: 25px; }
  .node-title { flex: none; font-size: 16px; }
  .status, .video { font-size: 13px; padding: 0 2px; }
  .status-row:lang(en) { justify-content: space-around; }
  .stats { font-size: 12px; gap: 1px 5px; }
}
</style>
