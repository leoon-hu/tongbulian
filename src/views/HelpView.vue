<script setup lang="ts">
// 帮助页（需求 F17）：学习内容 / 题目、对战玩法、规则、技巧、常见问题。内容在 help/content.ts，随语言切换；
// 给家长看的说明文字，不注音（与安装步骤面板同一类）；每节有锚点，设置页的「怎么玩」直接跳到规则。
import { computed, nextTick, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { lang, ui } from '@/engine/i18n'
import { HELP_LEAD, HELP_TITLE, helpGames, helpSections } from '@/help/content'
import PageHeader from '@/components/ui/PageHeader.vue'

const route = useRoute()
const sections = computed(() => helpSections(lang.value))
const games = computed(() => helpGames(lang.value))

function jump(): void {
  const id = route.hash.replace(/^#/, '')
  if (!id) return
  nextTick(() => document.getElementById(`help-${id}`)?.scrollIntoView({ block: 'start' }))
}
onMounted(jump)
watch(() => route.hash, jump)
</script>

<template>
  <div class="help page-width">
    <PageHeader back="/" :title="HELP_TITLE[lang]" />
    <p class="lead">{{ HELP_LEAD[lang] }}</p>
    <nav class="toc" :aria-label="HELP_TITLE[lang]">
      <a v-for="(s, i) in sections" :key="s.id" :href="`#/help#${s.id}`" :aria-current="route.hash === '#' + s.id ? 'location' : undefined">
        <span aria-hidden="true">0{{ i + 1 }}</span> {{ s.title }}
      </a>
    </nav>
    <section v-for="(s, n) in sections" :id="`help-${s.id}`" :key="s.id" class="sec">
      <h2><span class="number" aria-hidden="true">0{{ n + 1 }}</span>{{ s.title }}</h2>
      <template v-for="(b, i) in s.blocks" :key="i">
        <p v-if="b.kind === 'p'">{{ b.text }}</p>
        <ul v-else-if="b.kind === 'list'">
          <li v-for="(item, j) in b.items" :key="j">{{ item }}</li>
        </ul>
        <ol v-else-if="b.kind === 'steps'">
          <li v-for="(item, j) in b.items" :key="j">{{ item }}</li>
        </ol>
        <div v-else-if="b.kind === 'games'" class="games">
          <div v-for="g in games" :key="g.id" class="game">
            <span class="game-name"><span class="game-icon">{{ g.icon }}</span>{{ g.name }}</span>
            <span class="game-rule">{{ g.rule }}</span>
          </div>
        </div>
        <dl v-else-if="b.kind === 'faq'" class="faq">
          <template v-for="(item, j) in b.items" :key="j">
            <dt>{{ item.q }}</dt>
            <dd>{{ item.a }}<template v-if="item.link"> <a :href="item.link.url" target="_blank" rel="noopener">{{ item.link.text }} ↗</a></template></dd>
          </template>
        </dl>
      </template>
    </section>
    <p class="foot"><RouterLink to="/">{{ ui('nav.home') }}</RouterLink></p>
  </div>
</template>

<style scoped>
.help {
  padding: 24px 0 48px;
  font-size: 17px;
  line-height: 1.85;
  -webkit-user-select: text;
  user-select: text;
}
.help :deep(.page-header) { padding: 0; }
.help :deep(.title) { font: 800 28px/1.4 var(--font-display); }
.lead {
  color: var(--c-text-light);
  margin: 16px 0 24px;
}
.toc {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  align-content: start;
}
.toc a {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 7px 0;
  font-size: 16px;
  font-weight: 700;
}
.toc span, .number {
  color: var(--c-primary-dark);
  font-variant-numeric: tabular-nums;
}
.toc a:hover, .toc a[aria-current] { color: var(--c-primary-dark); }
.sec {
  scroll-margin-top: 16px;
  border-top: 1px solid var(--c-line);
  margin-top: 22px;
  padding-top: 22px;
}
.sec h2 {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  font: 800 var(--fs-lg)/1.4 var(--font-display);
}
.number {
  padding: 5px 9px;
  font-size: 16px;
  background: var(--c-paper);
  border-radius: 10px;
}
.sec p { margin-bottom: 12px; }
.sec ul, .sec ol { margin: 0 0 12px; padding-left: 1.5em; }
.sec li { margin: 8px 0; }
.sec li::marker { color: var(--c-primary-dark); font-weight: bold; }
.games {
  padding: 0 18px;
  background: white;
  border: 1px solid var(--c-line);
  border-radius: var(--radius-md);
}
.game {
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 3fr;
  gap: 2px 12px;
  padding: 14px 0;
}
.game + .game, .faq dd + dt { border-top: 1px dashed var(--c-line); }
.game-name, .faq dt { font-weight: 800; }
.game-icon { margin-right: 6px; }
.faq { margin: 0; }
.faq dt { padding-top: 10px; }
.faq dd { margin: 4px 0 12px; }
.foot { margin-top: 28px; text-align: center; }
.foot a, .faq a { color: var(--c-primary-dark); font-weight: 700; }
@media (min-width: 860px) {
  .help {
    display: grid;
    grid-template-columns: minmax(190px, 1fr) minmax(0, 3fr);
    column-gap: 4%;
  }
  .help :deep(.page-header), .lead, .foot { grid-column: 1 / -1; }
  .lead { padding-bottom: 22px; border-bottom: 1px solid var(--c-line); }
  .toc {
    position: sticky;
    top: 24px;
    align-self: start;
    flex-direction: column;
  }
  .toc a { padding: 8px 14px; border-radius: 10px; }
  .toc a:hover, .toc a[aria-current] { background: var(--c-paper); }
  .sec { grid-column: 2; }
  .sec:first-of-type { border-top: none; padding-top: 0; margin-top: 0; }
}
@media (max-width: 520px) {
  .help { padding-top: 16px; font-size: 16px; }
  .lead { margin-bottom: 10px; }
  .game { grid-template-columns: 1fr; }
}
</style>
