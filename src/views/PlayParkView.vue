<script setup lang="ts">
// 活动乐园（需求 P4）：和年级学科没有固定对应的活动，按 逻辑推理 / 口算游戏 / 语言趣味 / 小工具 分组。给孩子看封面、给家长看说明，不注音
import { ui } from '@/engine/i18n'
import { PARK_GROUPS, parkActivities } from '@/content/play'
import ActivityCards from '@/components/play/ActivityCards.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
</script>

<template>
  <div class="park page-width">
    <PageHeader back="/" :title="ui('play.park')" />
    <p class="lead">{{ ui('play.parkLead') }}</p>
    <div v-for="g in PARK_GROUPS" :key="g" class="group" :data-group="g">
      <h2>{{ ui(`play.group.${g}`) }}</h2>
      <ActivityCards :items="parkActivities(g)" big />
    </div>
  </div>
</template>

<style scoped>
.park {
  padding-block: 10px 40px;
}
.park :deep(.page-header) {
  padding-inline: 0;
}
.lead {
  max-width: 760px;
  color: var(--c-text-light);
  font-size: 16px;
  line-height: 1.75;
}
.group {
  margin-top: 28px;
}
h2 {
  margin-bottom: 14px;
  padding-left: 12px;
  border-left: 5px solid var(--c-accent);
  font-size: 20px;
  line-height: 1.35;
}
</style>
