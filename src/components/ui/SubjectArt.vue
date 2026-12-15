<script setup lang="ts">
defineProps<{ subject: string }>()
</script>

<template>
  <span class="subject-art" :class="subject" aria-hidden="true" />
</template>

<style scoped>
.subject-art {
  display: inline-block;
  flex: none;
  aspect-ratio: 3 / 2;
  background: url('@/assets/school/subjects.webp') no-repeat 0 0 / 200% 200%;
}
.chinese { background-position: 100% 0; }
.english { background-position: 0 100%; }
.morality { background-position: 100% 100%; }
</style>
