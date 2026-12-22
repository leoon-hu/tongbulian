<script setup lang="ts">
import { computed } from 'vue'
import { kpActivities } from '@/content/play'
import RubyText from '@/components/ui/RubyText.vue'
import ActivityCards from './ActivityCards.vue'

/** 一个知识点的配套活动与推荐活动（需求 P3）：设置页的「开始」下面、练习结算的按钮下面。没有就什么都不画 */
const props = defineProps<{ kpId: string }>()
const found = computed(() => kpActivities(props.kpId))
</script>

<template>
  <div v-if="found.match.length || found.see.length" class="kp-activities">
    <ActivityCards class="match" :items="found.match" :from="{ kp: kpId }" :limit="6">
      <template #title><RubyText :text="{ k: 'play.for' }" /></template>
    </ActivityCards>
    <ActivityCards class="see" :items="found.see" :from="{ kp: kpId }" :limit="6">
      <template #title><RubyText :text="{ k: 'play.see' }" /></template>
    </ActivityCards>
  </div>
</template>

<style scoped>
.kp-activities {
  display: grid;
  gap: 24px;
  padding: 24px 16px 32px;
}
.kp-activities :deep(.heading) {
  line-height: 2;
  font-size: var(--fs-md);
}
</style>
