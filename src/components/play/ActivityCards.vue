<script setup lang="ts">
import { computed, ref } from 'vue'
import { lang, ui } from '@/engine/i18n'
import { playCover, playPath, type Activity, type PlayFrom } from '@/content/play'
import { useProgressStore } from '@/stores/progress'

/**
 * 一组学习活动的卡片（需求 P2–P4）：封面 + 名字，点了进活动页。标题由用的地方写在 title 插槽里。
 * limit：多于这么多个先收起，点「全部 n 个」展开。big：活动乐园里的大卡，封面在上。
 * 打开过的在封面角上画一个小勾（需求 P12），没打开过的什么都不标。
 */
const props = withDefaults(
  defineProps<{ items: Activity[]; from?: PlayFrom | ((x: Activity) => PlayFrom); limit?: number; big?: boolean }>(),
  { from: null, limit: 0, big: false },
)
const progress = useProgressStore()
const open = ref(false)
const folded = computed(() => props.limit > 0 && !open.value && props.items.length > props.limit)
const shown = computed(() => (folded.value ? props.items.slice(0, props.limit) : props.items))
const linkOf = (x: Activity): string => playPath(x.id, typeof props.from === 'function' ? props.from(x) : props.from)
</script>

<template>
  <section v-if="items.length" class="activities" :class="{ big }">
    <h3 v-if="$slots.title" class="heading"><slot name="title" /></h3>
    <div class="cards">
      <RouterLink v-for="x in shown" :key="x.id" class="activity" :to="linkOf(x)" :data-play="x.id">
        <!-- 封面上方印着原来的名字，只露出下面的插画 -->
        <span class="art"><img :src="playCover(x.id)" width="256" height="256" alt="" loading="lazy" draggable="false" />
          <span v-if="progress.isPlayed(x.id)" class="played" role="img" :aria-label="ui('play.played')"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.4 5 8.7l4.5-5" /></svg></span>
        </span>
        <span class="name">{{ lang === 'en' ? x.en : x.title }}</span>
      </RouterLink>
    </div>
    <button v-if="folded" type="button" class="more" @click="open = true">{{ ui('play.all', { n: items.length }) }}</button>
  </section>
</template>

<style scoped>
.heading {
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 800;
  line-height: 1.5;
  color: var(--c-primary-dark);
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(210px, 100%), 1fr));
  gap: 12px;
}
.activity {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: var(--tap-min);
  padding: 7px 12px 7px 7px;
  border: 1px solid var(--c-edge);
  border-radius: 16px;
  background: var(--c-paper);
  box-shadow: 0 3px 0 var(--c-edge);
}
.art {
  position: relative;
  flex: none;
  width: 76px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 11px;
}
.art img {
  position: absolute;
  top: -41%;
  left: -6%;
  width: 112%;
  height: auto;
}
.played {
  position: absolute;
  right: 4px;
  bottom: 4px;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: #0b8a55;
}
.played svg {
  width: 12px;
  fill: none;
  stroke: #fff;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.big .played {
  right: 8px;
  bottom: 8px;
  width: 32px;
  height: 32px;
  border-width: 3px;
}
.big .played svg {
  width: 18px;
}
.name {
  min-width: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.activity:active,
.more:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 var(--c-edge);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .activity {
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .activity:not(:active):hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 0 var(--c-edge);
  }
}
.more {
  display: block;
  min-height: 48px;
  margin: 14px auto 0;
  padding: 0 24px;
  border-radius: 999px;
  background: var(--c-card);
  box-shadow: var(--shadow-card);
  color: var(--c-primary-dark);
  font-size: 16px;
  font-weight: 800;
}
.big .cards {
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 18px;
}
.big .activity {
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  padding: 8px 8px 12px;
  border-radius: 20px;
  text-align: center;
}
.big .art {
  width: 100%;
  border-radius: 14px;
}
.big .name {
  margin: auto 0;
  padding-top: 10px;
  font-size: 18px;
}
@media (max-width: 560px) {
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .activity {
    gap: 8px;
    padding: 6px 8px 6px 6px;
  }
  .art {
    width: 60px;
  }
  .name {
    font-size: 15px;
  }
  .name:lang(en) {
    font-size: 13px;
  }
  .big .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .big .name {
    font-size: 16px;
  }
}
</style>
