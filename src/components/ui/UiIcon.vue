<script setup lang="ts">
const paths = {
  home: 'M3 10 12 2.8l9 7.2v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2Z',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4.7 2.5c-1 .6-1.7 1-1.7 2.4M12 17h.01',
  sound: 'M11 4 5.8 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.8l5.2 4ZM15 8q4 4 0 8m3-11q7 7 0 14',
  quiet: 'M11 4 5.8 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.8l5.2 4Zm5 5 6 6m0-6-6 6',
  game: 'M8 5.5h8q4.3 0 5 5l1 6c.5 3.3-2.4 4.3-4.5 2L15 16H9l-2.5 2.5c-2.1 2.3-5 1.3-4.5-2l1-6q.7-5 5-5ZM6 11h4M8 9v4m7-1h.01M18 10h.01',
  back: 'M20 12H4m7-7-7 7 7 7',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  next: 'm9 5 7 7-7 7',
  book: 'M12 6C9 4 6 4 2 4v15q6-1 10 1 4-2 10-1V4c-4 0-7 0-10 2Zm0 0v14',
  play: 'M9 7v10l8-5Z',
  full: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  shrink: 'M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
}
defineProps<{ name: keyof typeof paths }>()
</script>

<template>
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
    <path :d="paths[name]" />
  </svg>
</template>
