<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ui } from '@/engine/i18n'
import { useSettingsStore } from '@/stores/settings'
import { joinOpen, roomAvailable } from '@/battle/lite'
import RubyText from '@/components/ui/RubyText.vue'
import UiIcon from '@/components/ui/UiIcon.vue'

defineProps<{ compact?: boolean }>()
const route = useRoute()
const settings = useSettingsStore()
const titleTag = computed(() => (route.path === '/' ? 'h1' : 'span'))
const mark = `${import.meta.env.BASE_URL}favicon.svg`
</script>

<template>
  <header class="app-header" :class="{ compact }">
    <div class="page-width bar">
      <RouterLink class="brand" to="/" :title="ui('nav.home')">
        <img :src="mark" class="brand-icon" width="50" height="47" alt="" />
        <component :is="titleTag" class="brand-title">
          <span class="brand-name">{{ ui('brand.name') }}</span><span class="sr-only">-</span>
          <span class="brand-badge">{{ ui('brand.edition') }}</span>
        </component>
      </RouterLink>
      <nav class="nav">
        <RouterLink class="nav-btn home" to="/"><UiIcon name="home" />{{ ui('nav.home') }}</RouterLink>
        <RouterLink class="nav-btn help" to="/help"><UiIcon name="help" />{{ ui('nav.help') }}</RouterLink>
        <button
          class="nav-btn sound"
          :class="{ off: !settings.soundEnabled }"
          :aria-label="ui(settings.soundEnabled ? 'nav.soundOn' : 'nav.soundOff')"
          :aria-pressed="settings.soundEnabled"
          @click="settings.toggleSound()"
        >
          <UiIcon :name="settings.soundEnabled ? 'sound' : 'quiet'" />
        </button>
        <button class="nav-btn lang" :aria-label="settings.lang === 'zh' ? 'English' : '中文'" @click="settings.toggleLanguage()">
          <UiIcon name="globe" />{{ settings.lang === 'zh' ? 'EN' : '中' }}
        </button>
        <button v-if="roomAvailable" type="button" class="nav-btn join" @click="joinOpen = true">
          <UiIcon name="game" /><RubyText :text="{ k: 'room.join' }" />
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: #fff;
  border-bottom: 1px solid var(--c-line);
}
.bar, .brand, .brand-title, .nav, .nav-btn {
  display: flex;
  align-items: center;
}
.bar {
  justify-content: space-between;
  min-height: 80px;
  gap: 8px;
}
.brand {
  gap: 10px;
}
.brand-title {
  font-family: var(--font-display);
  font-size: 29px;
  line-height: 1.2;
  letter-spacing: .02em;
  font-weight: 900;
  white-space: nowrap;
  gap: 8px;
}
.brand-name {
  -webkit-text-stroke: .025em;
}
.brand-badge {
  padding: 4px 8px;
  border-radius: 9px 9px 9px 2px;
  color: #fff;
  background: #e85b19;
  font-size: 14px;
  transform: rotate(-5deg);
}
.nav {
  gap: 8px;
}
.nav-btn {
  justify-content: center;
  background: transparent;
  color: var(--c-text);
  gap: 7px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 12px;
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
  border-radius: 12px;
  transition: background-color .15s, transform .15s;
}
.nav-btn svg {
  width: 21px;
  height: 21px;
}
.nav-btn.router-link-active {
  color: #c84c0b;
  background: #fff1e4;
}
.help {
  margin-right: 18px;
  position: relative;
}
.help::after {
  content: '';
  position: absolute;
  right: -14px;
  height: 22px;
  border-right: 1px solid var(--c-line);
}
.sound.off {
  color: var(--c-text-light);
}
.join {
  margin-left: 10px;
  padding: 0 20px;
  min-height: 46px;
  border-radius: 16px;
  background: #eb5b18;
  box-shadow: 0 3px 0 #cf4910;
  color: white;
  --c-text: white;
  font-size: 17px;
}
.join svg {
  width: 26px;
  height: 26px;
}
.join :deep(rt) {
  opacity: 1;
}
@media (hover: hover) {
  .nav-btn:not(.join):hover { background: #f6f4ed; }
  .join:hover { background: #cf490b; transform: translateY(-1px); }
}
.nav-btn:active { transform: translateY(2px); }
.compact .bar { min-height: 60px; }
.compact .brand-icon { width: 38px; height: auto; }
.compact .brand-title { font-size: 22px; }
@media (max-width: 1000px) {
  .nav, .brand { gap: 4px; }
  .nav-btn { padding-inline: 8px; }
  .join { padding-inline: 14px; }
  .brand-title { font-size: 22px; }
  .brand-icon { width: 38px; height: auto; }
  .bar { min-height: 68px; }
}
@media (max-width: 910px) {
  :lang(en) .home, :lang(en) .help { display: none; }
}
@media (max-width: 720px) {
  /* 小屏点品牌回首页，帮助链接保留在玩法介绍和设置页。 */
  .home, .help, .lang svg { display: none; }
  .nav { gap: 0; }
  .bar { min-height: 62px; gap: 0; width: calc(100% - 24px); }
  .nav-btn { padding: 0; }
  .join { gap: 5px; margin: 0 0 2px 4px; padding: 0 11px; font-size: 15px; min-height: 40px; border-radius: 13px; }
  .join svg { width: 21px; }
  .brand-title { gap: 5px; }
  .brand-badge { font-size: 11px; padding: 3px 5px; }
  :lang(en) .brand-title { white-space: normal; font-size: 16px; line-height: 1.05; }
  :lang(en) .brand-name { max-width: 5em; }
}
@media (max-width: 420px) {
  .brand-badge:lang(en) { position: absolute; clip-path: inset(50%); }
}
@media (max-width: 385px) {
  .brand-badge { position: absolute; clip-path: inset(50%); }
  :lang(en) .join svg { display: none; }
  .brand-icon, .compact .brand-icon { width: 32px; }
}
@media (max-width: 360px) {
  .join svg { display: none; }
  .brand-title, .compact .brand-title { font-size: 19px; }
  :lang(en) .brand-icon { display: none; }
}
</style>
