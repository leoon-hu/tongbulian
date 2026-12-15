<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { GradeMeta, Semester } from '@/types/models'
import { coverOf, getCourse, getSubject, semestersOf } from '@/engine/catalog'
import { t, ui } from '@/engine/i18n'
import SubjectArt from '@/components/ui/SubjectArt.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import RubyText from '@/components/ui/RubyText.vue'

// 选年级页：某学科下的一~六年级。上线的年级每一册单独一张卡（F1）——课本封面 + 「一年级 上册」，
// 点哪一张就进那一册的知识点地图（下册带 ?sem=2）；上线的年级里还没有内容的那一册（平台上还没有那一册的课本时）
// 是一张「几年级 下册 · 敬请期待」占位卡，一行仍是一个年级的上下册；soon 年级一个年级一张占位卡（目录里给了 note 的写它，
// 英语一、二年级是「人教版英语从三年级开始」）；无效学科回顶层。
const route = useRoute()
const router = useRouter()

const subjectId = computed(() => String(route.params.subjectId))
const subject = computed(() => getSubject(subjectId.value))

if (!subject.value) router.replace('/')

function openVolume(g: GradeMeta, sem: Semester): void {
  router.push({ path: `/s/${subjectId.value}/g/${g.id}`, query: sem === 2 ? { sem: '2' } : {} })
}

/** 这个年级的上下两册：有内容的给封面地址与说明，还没有的 src 为空（画占位卡）；没上线 / 没有课程的年级没有 */
function volumesOf(g: GradeMeta): { sem: Semester; src: string | null; alt: string }[] {
  const course = g.status === 'live' ? getCourse(subjectId.value, g.id) : undefined
  if (!course || !subject.value) return []
  const name = t({ k: 'course.name', p: { grade: g.title, subject: subject.value.title } })
  const has = semestersOf(course)
  return ([1, 2] as const).map((sem) => ({
    sem,
    // public/ 里的图片：base 是 './'，拼 BASE_URL 才能在子路径下也对
    src: has.includes(sem) ? `${import.meta.env.BASE_URL}${coverOf(course.id, sem)}` : null,
    alt: `${name} ${t({ k: `sem.${sem}` })}`,
  }))
}
</script>

<template>
  <div v-if="subject" class="picker page-width">
    <PageHeader back="/">
      <template #title>
        <SubjectArt class="subject" :subject="subject.theme" />
        {{ t(subject.title) }}
      </template>
      <span class="picker-title">{{ ui('chooser.pickGrade') }}</span>
    </PageHeader>
    <div class="grid">
      <template v-for="g in subject.grades" :key="g.id">
        <template v-if="g.status === 'live'">
          <template v-for="v in volumesOf(g)" :key="v.sem">
            <button
              v-if="v.src"
              class="vol"
              :data-grade="g.id"
              :data-sem="v.sem"
              :aria-label="v.alt"
              @click="openVolume(g, v.sem)"
            >
              <img class="cover" :src="v.src" :alt="v.alt" width="240" height="339" loading="lazy" decoding="async" />
              <span class="vol-title">
                <RubyText :text="g.title" />
                <RubyText class="vol-sem" :text="{ k: `sem.${v.sem}` }" />
              </span>
            </button>
            <button v-else class="card soon" :data-grade="g.id" :data-sem="v.sem" disabled>
              <span class="card-title">{{ t(g.title) }} {{ t({ k: `sem.${v.sem}` }) }}</span>
              <span class="soon-tag">{{ ui('chooser.soon') }}</span>
            </button>
          </template>
        </template>
        <button v-else class="card soon" :class="{ noted: g.note }" :data-grade="g.id" disabled>
          <span class="card-title">{{ t(g.title) }}</span>
          <span class="soon-tag">{{ g.note ? t(g.note) : ui('chooser.soon') }}</span>
        </button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.picker {
  padding-bottom: 32px;
}
.picker :deep(.page-header) {
  padding: clamp(18px, 2.5vw, 30px) 0;
}
.picker :deep(.body) {
  align-items: center;
  flex-flow: row wrap;
  gap: 2px 18px;
}
.picker :deep(.title) {
  font: 800 clamp(22px, 3.2vw, 30px)/1.25 var(--font-display);
}
.subject { width: 62px; }
.picker-title {
  color: var(--c-text-light);
  font-weight: 600;
  font-size: 17px;
}
.grid {
  display: grid;
  /* 始终为偶数列，每个年级两册放在一起。 */
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 22px 14px;
}
.vol, .soon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 20px 4px 12px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--c-line);
  background: var(--c-card);
  box-shadow: 0 3px 0 var(--c-line);
  transition: transform .14s, background-color .14s;
}
.cover {
  display: block;
  width: 78%;
  height: auto;
  aspect-ratio: 240 / 339;
  border-radius: 3px 7px 7px 3px;
  box-shadow: 1px 2px 1px #c9c6b8, 1px 5px 10px #2e3d5421;
  background: var(--c-paper);
}
.vol-title {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: center;
  gap: 0 6px;
  font-size: clamp(16px, 1.55vw, 18px);
  font-weight: 800;
}
.vol-title > * { white-space: nowrap; }
.vol-sem { color: var(--c-primary-dark); }
@media (hover: hover) {
  .vol:hover { background: var(--c-paper); border-color: var(--c-edge); transform: translateY(-3px); }
}
.vol:active { transform: translateY(2px); }
.soon {
  justify-content: center;
  cursor: not-allowed;
  color: var(--c-text-light);
  border: 2px dashed var(--c-locked);
  box-shadow: none;
  background: transparent;
  gap: 6px;
  padding: 14px;
}
.card-title { font-size: 19px; font-weight: 700; }
.soon-tag { font-size: 14px; }
@media (max-width: 1020px) {
  .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (max-width: 680px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px; }
  .vol { padding: 14px 2px 10px; gap: 10px; }
  .cover { max-width: 148px; }
  .vol-title { font-size: clamp(14px, 4.3vw, 18px); }
  .subject { width: 46px; }
  .picker-title { font-size: 15px; }
  .picker :deep(.body) { column-gap: 10px; }
}
</style>
