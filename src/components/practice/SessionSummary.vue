<script setup lang="ts">
import BigButton from '@/components/ui/BigButton.vue'
import RubyText from '@/components/ui/RubyText.vue'

/**
 * 一轮做完的结算（F7）：按钮和对战结果页一样是三个——下一章（本册目录里的下一个知识点，占一整行）、
 * 再练一次、不练了（回地图）；本册最后一个知识点没有下一章，写「这一册都练完啦！」，再练一次变成绿色。
 * next：下一个知识点的 id，null = 本册最后一个。
 */
defineProps<{
  correct: number
  total: number
  next: string | null
}>()
const emit = defineEmits<{ next: []; retry: []; home: [] }>()
</script>

<template>
  <div class="summary">
    <h2 class="title"><RubyText :text="{ k: 'summary.success' }" /></h2>
    <svg class="done-badge" viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <circle cx="40" cy="40" r="37" fill="var(--c-paper)" />
      <circle cx="40" cy="40" r="30" fill="var(--c-green)" />
      <path d="m25 41 10 10 20-22" fill="none" stroke="white" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <p class="score">
      <RubyText :text="{ k: 'summary.scorePre' }" /><strong>{{ correct }}</strong> / {{ total }}
      <RubyText :text="{ k: 'summary.scorePost' }" />
    </p>
    <div class="side">
      <p v-if="next" class="next-hint"><RubyText :text="{ k: 'summary.next' }" />：<RubyText :text="{ k: `kp.${next}` }" /></p>
      <p v-else class="next-hint done"><RubyText :text="{ k: 'summary.lastChapter' }" /></p>
      <div class="actions">
        <BigButton v-if="next" color="green" class="next-btn" @click="emit('next')"><RubyText :text="{ k: 'summary.next' }" /> ▶</BigButton>
        <BigButton :color="next ? 'blue' : 'green'" class="retry-btn" @click="emit('retry')"><RubyText :text="{ k: 'summary.retry' }" /></BigButton>
        <BigButton color="ghost" class="quit-btn" @click="emit('home')"><RubyText :text="{ k: 'summary.quit' }" /></BigButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.summary {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  margin: 18px 16px;
  padding: 24px 14px;
  border: 1px solid var(--c-line);
  border-radius: var(--radius-lg);
  background: white;
}
.title {
  font-size: var(--fs-xl);
}
.done-badge {
  animation: pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
@keyframes pop {
  from {
    transform: scale(0) rotate(-30deg);
  }
  to {
    transform: scale(1) rotate(0);
  }
}
.score {
  font-size: var(--fs-lg);
}
.score strong {
  color: var(--c-primary-dark);
  font-size: var(--fs-xl);
}
.side {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 440px;
  margin-top: 4px;
}
.next-hint {
  font-size: var(--fs-md);
  font-weight: 700;
  color: var(--c-text-light);
  text-align: center;
}
.next-hint.done {
  color: var(--c-primary-dark);
}
/* 同对战结果页（B9）：下一章占一整行，再练一次 + 不练了并排；没有下一章时两个并排 */
.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.actions .big-btn {
  padding: 0 6px;
  font-size: clamp(18px, 5vw, var(--fs-lg));
  white-space: nowrap;
}
.actions .next-btn {
  grid-column: 1 / -1;
}
@media (max-width: 370px) {
  .actions .big-btn:lang(en) { white-space: normal; }
}
@media (prefers-reduced-motion: reduce) {
  .done-badge { animation: none; }
}
</style>
