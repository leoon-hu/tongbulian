<script setup lang="ts">
// 选英雄（需求 B75 / B76）：设置页「英雄对决」页签下的那块深色面板。
// 上面一左一右两张英雄卡（P1 红 / P2 蓝）夹着 VS：打机器人时右边是机器人，两人一台时右边是第二个人的英雄，各用各的时右边是还不知道的对手；
// 下面一排头像：🎲（每次随机，B17）+ 6 个英雄，点了就换上并记进偏好——英雄就是「我的小动物」（B66），和配置面板里选的是同一个。
// 称号与大招名只显示（注音），不朗读。
import { computed } from 'vue'
import { ui } from '@/engine/i18n'
import { AVATARS, type AvatarId } from '@/battle/avatars'
import { HEROES, heroTitleKey, ultKey, type HeroKind } from '@/battle/duel'
import { useBattleStore, type DuelMode } from '@/stores/battle'
import RubyText from '@/components/ui/RubyText.vue'
import HeroPortrait from './HeroPortrait.vue'

const props = defineProps<{ mode: DuelMode }>()
const store = useBattleStore()
const ids = computed(() => store.identities())

type Side = 'me' | 'right'
interface Card {
  team: 'red' | 'blue'
  tag: string
  /** 谁的：能自己选的是 me / right，机器人与还没来的对手不能选 */
  side: Side | null
  kind: HeroKind | null
  name: string
  /** 没自己选过，用的是随机到的 */
  random: boolean
}
const cards = computed<Card[]>(() => {
  const me = ids.value.me
  const left: Card = { team: 'red', tag: 'P1', side: 'me', kind: me.avatar, name: me.name, random: store.prefs.avatars.me === null }
  if (props.mode === 'ai') return [left, { team: 'blue', tag: 'P2', side: null, kind: 'robot', name: ui('battle.robot'), random: false }]
  if (props.mode === 'duo') {
    const r = ids.value.right
    return [left, { team: 'blue', tag: 'P2', side: 'right', kind: r.avatar, name: r.name, random: store.prefs.avatars.right === null }]
  }
  return [left, { team: 'blue', tag: 'P2', side: null, kind: null, name: ui('battle.duel.rival'), random: false }]
})
/** 能选英雄的几边：打机器人 / 各用各的只有自己，两人一台两边都能选 */
const pickers = computed(() => cards.value.filter((c): c is Card & { side: Side } => c.side !== null))

function pick(side: Side, id: AvatarId | null): void {
  store.setAvatar(side, id)
}
</script>

<template>
  <section class="hero-select" :data-mode="mode">
    <h3 class="hs-title"><span aria-hidden="true">⚡</span> <RubyText :text="{ k: 'battle.duel.pick' }" /></h3>
    <div class="hs-stage">
      <template v-for="(c, i) in cards" :key="c.team">
        <span v-if="i === 1" class="hs-vs" aria-hidden="true">VS</span>
        <div class="hs-card" :class="[c.team, { unknown: !c.kind }]" :data-hero="c.kind ?? 'unknown'" :style="c.kind ? { '--el': HEROES[c.kind].main, '--el-glow': HEROES[c.kind].glow } : undefined">
          <div class="hs-who">
            <span class="hs-tag">{{ c.tag }}</span>
            <span class="hs-name">{{ c.name }}</span>
            <span v-if="c.random" class="hs-dice" :title="ui('battle.duel.random')">🎲</span>
          </div>
          <div class="hs-figure">
            <HeroPortrait v-if="c.kind" class="hs-hero" :kind="c.kind" :team="c.team" :dir="c.team === 'red' ? 1 : -1" view="full" />
            <span v-else class="hs-mystery" aria-hidden="true">?</span>
          </div>
          <template v-if="c.kind">
            <p class="hs-hero-name">
              <span class="hs-el" aria-hidden="true">{{ HEROES[c.kind].icon }}</span>
              <RubyText :text="{ k: heroTitleKey(c.kind) }" />
            </p>
            <p class="hs-ult">
              <span class="hs-ult-label"><RubyText :text="{ k: 'battle.duel.ult' }" /></span>
              <RubyText :text="{ k: ultKey(c.kind) }" />
            </p>
          </template>
        </div>
      </template>
    </div>

    <div v-for="p in pickers" :key="p.side" class="hs-picks" :class="p.team" role="radiogroup" :aria-label="`${p.tag} ${ui('battle.duel.pick')}`" :data-side="p.side">
      <span v-if="pickers.length > 1" class="hs-picks-tag">{{ p.tag }}</span>
      <button
        type="button"
        class="hs-pick dice"
        :class="{ on: store.prefs.avatars[p.side] === null }"
        role="radio"
        data-pick="random"
        :aria-checked="store.prefs.avatars[p.side] === null"
        :aria-label="ui('battle.duel.random')"
        @click="pick(p.side, null)"
      >
        <span aria-hidden="true">🎲</span>
      </button>
      <button
        v-for="a in AVATARS"
        :key="a.id"
        type="button"
        class="hs-pick"
        :class="{ on: store.prefs.avatars[p.side] === a.id }"
        role="radio"
        :data-pick="a.id"
        :aria-checked="store.prefs.avatars[p.side] === a.id"
        :aria-label="ui(heroTitleKey(a.id))"
        :style="{ '--el': HEROES[a.id].main }"
        @click="pick(p.side, a.id)"
      >
        <HeroPortrait class="hs-thumb" :kind="a.id" :team="p.team" :dir="p.team === 'red' ? 1 : -1" />
        <span class="hs-pick-el" aria-hidden="true">{{ HEROES[a.id].icon }}</span>
      </button>
    </div>
    <p class="hs-rule"><RubyText :text="{ k: 'battle.duel.tip' }" /></p>
  </section>
</template>

<style scoped>
/* 一块深色的「游戏里」的面板嵌在浅色的设置页里：夜空底、霓虹描边 */
.hero-select {
  /* 注音跟着所在那行字的颜色走（全站的 rt 是深色的） */
  --c-text: currentColor;
  --red: #ff5a3c;
  --red-2: #ffb347;
  --blue: #3d8bff;
  --blue-2: #7fe0ff;
  margin-top: 14px;
  padding: 12px 14px 14px;
  border: 2px solid #8f7bff;
  border-radius: 22px;
  background:
    radial-gradient(1px 1px at 12% 18%, #fff, transparent),
    radial-gradient(1px 1px at 28% 62%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 46% 12%, #fff, transparent),
    radial-gradient(1px 1px at 63% 48%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 81% 22%, #fff, transparent),
    radial-gradient(1px 1px at 92% 70%, #fff, transparent),
    radial-gradient(90% 70% at 50% 0%, #33288e 0%, rgba(51, 40, 142, 0) 70%),
    linear-gradient(180deg, #14113f, #0a0926);
  box-shadow:
    0 10px 30px rgba(20, 14, 80, 0.45),
    inset 0 0 40px rgba(130, 110, 255, 0.22);
  color: #f1eeff;
}
.hs-title {
  margin: 0 0 8px;
  font-size: var(--fs-md);
  font-weight: 900;
  font-style: italic;
  letter-spacing: 1px;
  color: #ffe27a;
  text-align: center;
  text-shadow: 0 0 12px rgba(255, 190, 60, 0.7);
}
.hs-stage {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 10px;
}
.hs-vs {
  display: grid;
  place-items: center;
  width: 62px;
  height: 56px;
  background: linear-gradient(180deg, #ffe27a, #ff9a3c 60%, #ff5a3c);
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
  font-size: 24px;
  font-weight: 900;
  font-style: italic;
  letter-spacing: -1px;
  color: #2a1146;
  filter: drop-shadow(0 0 10px rgba(255, 170, 60, 0.9));
}
.hs-card {
  --t: var(--red);
  --t2: var(--red-2);
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 0;
  padding: 8px 10px 10px;
  border: 2px solid var(--t);
  border-radius: 16px;
  background:
    radial-gradient(80% 60% at 50% 58%, color-mix(in srgb, var(--el, var(--t)) 38%, transparent), transparent 75%),
    linear-gradient(180deg, rgba(34, 29, 102, 0.9), rgba(14, 12, 46, 0.9));
  box-shadow:
    0 0 18px color-mix(in srgb, var(--t) 60%, transparent),
    inset 0 0 22px color-mix(in srgb, var(--t) 18%, transparent);
}
.hs-card.blue {
  --t: var(--blue);
  --t2: var(--blue-2);
}
.hs-who {
  display: flex;
  align-items: center;
  gap: 6px;
  align-self: stretch;
  min-width: 0;
  font-weight: 900;
}
.hs-card.blue .hs-who {
  flex-direction: row-reverse;
}
.hs-tag {
  flex: none;
  padding: 1px 10px;
  background: linear-gradient(180deg, var(--t2), var(--t));
  font-size: 14px;
  font-style: italic;
  transform: skewX(-14deg);
  box-shadow: 0 0 8px var(--t);
}
.hs-name {
  min-width: 0;
  overflow: hidden;
  font-size: var(--fs-md);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.hs-dice {
  flex: none;
  font-size: 15px;
}
.hs-figure {
  display: grid;
  place-items: center;
  width: 100%;
  height: clamp(116px, 27vw, 220px);
}
.hs-hero {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.5));
}
.hs-mystery {
  display: grid;
  place-items: center;
  width: 84px;
  height: 84px;
  border: 3px dashed rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  font-size: 48px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.7);
  animation: hs-float 1.6s ease-in-out infinite alternate;
}
.hs-hero-name {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  margin: 0;
  font-size: var(--fs-md);
  font-weight: 900;
  line-height: 1.2;
  white-space: nowrap;
  text-shadow: 0 0 10px var(--el, transparent);
}
.hs-el {
  font-size: 1.05em;
  line-height: 1.3;
}
.hs-ult {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  margin: 0;
  font-size: var(--fs-sm);
  font-weight: 800;
  line-height: 1.2;
  white-space: nowrap;
  color: var(--el-glow, #fff);
}
.hs-ult-label {
  padding: 1px 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.14);
  font-size: 12px;
  color: #ffe27a;
}
.hs-ult-label :deep(rt) {
  display: none;
}
/* 一排英雄头像：🎲 + 6 个；窄屏排成四个一行 */
.hs-picks {
  --t: var(--red);
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 8px;
  margin-top: 12px;
}
.hs-picks.blue {
  --t: var(--blue);
}
.hs-picks-tag {
  grid-column: 1 / -1;
  justify-self: start;
  padding: 0 10px;
  background: var(--t);
  font-size: 13px;
  font-weight: 900;
  font-style: italic;
  transform: skewX(-14deg);
}
.hs-picks.blue .hs-picks-tag {
  justify-self: end;
}
.hs-pick {
  position: relative;
  aspect-ratio: 1;
  min-height: 44px;
  padding: 0;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, 0.28);
  border-radius: 14px;
  background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--el, #8f7bff) 42%, #1a1650), #0e0c2e 85%);
  color: #fff;
  transition: transform 0.08s ease;
}
.hs-pick:active {
  transform: scale(0.94);
}
.hs-pick.on {
  border-color: #ffe27a;
  box-shadow:
    0 0 0 2px var(--t),
    0 0 16px #ffc93c;
}
.hs-pick.dice {
  font-size: clamp(22px, 5vw, 36px);
}
.hs-thumb {
  width: 100%;
  height: 100%;
}
.hs-pick-el {
  position: absolute;
  right: 3px;
  bottom: 2px;
  font-size: clamp(11px, 2.4vw, 16px);
  line-height: 1;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.7));
}
.hs-rule {
  margin: 12px 0 0;
  padding-top: 8px;
  border-top: 1px solid rgba(160, 145, 255, 0.35);
  font-size: var(--fs-sm);
  font-weight: 700;
  line-height: 1.7;
  text-align: center;
  color: #b9b2ee;
}
@keyframes hs-float {
  from {
    transform: translateY(-3px);
  }
  to {
    transform: translateY(3px);
  }
}
@media (max-width: 520px) {
  .hero-select {
    padding: 10px 10px 12px;
  }
  .hs-vs {
    width: 44px;
    height: 40px;
    font-size: 17px;
  }
  .hs-stage {
    gap: 6px;
  }
  .hs-card {
    padding: 6px 6px 8px;
  }
  .hs-hero-name,
  .hs-name {
    font-size: var(--fs-sm);
  }
  .hs-ult {
    font-size: 13px;
  }
  .hs-ult-label {
    display: none;
  }
  .hs-picks {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@media (prefers-reduced-motion: reduce) {
  .hs-mystery {
    animation: none;
  }
}
</style>
