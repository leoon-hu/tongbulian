<script setup lang="ts">
// 英雄对决舞台上的那一层（需求 B77）：两边各一块「头像 + 名字 + 体力条 + 能量格 + 连击」，中间 VS 与用时；
// 招式打到身上时飘伤害数字、头像一震；放大招时横过一条写着大招名字的光带；最后一下之后砸下「K.O.」。
// 体力 = (目标分 − 对方的分) × 100，只是比分的另一种画法；血条等招式飞到了才掉（和游戏里同一个节奏，battle/duel.ts）。
// 不接点按（整层 pointer-events: none），点舞台还是逗英雄（B59）。
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { ui } from '@/engine/i18n'
import { TEAMS, otherTeam, type MatchState, type SeqEvent, type Team } from '@/battle/protocol'
import { teamAvatars } from '@/battle/avatars'
import { HEROES, HP_PER_HIT, ULT_EVERY, heroOf, hitDelayMs, hpLeft, isUlt, maxHp, teamCombo, teamEnergy, ultKey, type HeroKind } from '@/battle/duel'
import RubyText from '@/components/ui/RubyText.vue'
import HeroPortrait from './HeroPortrait.vue'

const props = defineProps<{
  state: MatchState
  events: readonly SeqEvent[]
  elapsed: string
  compact?: boolean
  /** 结果页出来了：K.O. 收起 */
  quiet?: boolean
}>()

/** 伤害数字飘多久、大招的光带留多久、头像震多久（毫秒） */
const DMG_MS = 900
const ULT_MS = 1300
const HIT_MS = 380

const full = computed(() => maxHp(props.state.target))
const realHp = (team: Team): number => hpLeft(props.state.target, props.state.score[otherTeam(team)])
/** 画出来的体力：招式到了才掉 */
const shown = reactive<Record<Team, number>>({ red: realHp('red'), blue: realHp('blue') })
const hitting = reactive<Record<Team, boolean>>({ red: false, blue: false })
/** 大招刚放出去：三格能量一起亮一下 */
const burst = reactive<Record<Team, boolean>>({ red: false, blue: false })
const dmgs = ref<{ id: number; team: Team; amount: number; ult: boolean }[]>([])
const ult = ref<{ id: number; team: Team; kind: HeroKind } | null>(null)
const ko = ref(false)
let nextId = 1
let seenSeq = props.events.at(-1)?.seq ?? 0
const timers = new Set<ReturnType<typeof setTimeout>>()

function later(ms: number, fn: () => void): void {
  const t = setTimeout(() => {
    timers.delete(t)
    fn()
  }, ms)
  timers.add(t)
}
function clearTimers(): void {
  timers.forEach(clearTimeout)
  timers.clear()
}

const avatars = computed(() => teamAvatars(props.state.players))
const heroes = computed<Record<Team, HeroKind>>(() => ({ red: heroOf(avatars.value, 'red'), blue: heroOf(avatars.value, 'blue') }))
/** 每队各一个人就写 P1 / P2，几个人一队写队名 */
const solo = computed(() => TEAMS.every((t) => props.state.players.filter((p) => p.team === t).length === 1))
function nameOf(team: Team): string {
  const list = props.state.players.filter((p) => p.team === team)
  const first = list.find((p) => p.kind === 'human') ?? list[0]
  if (!first) return ''
  // 机器人没有名字（队区里也是写「机器人」）
  const name = first.kind === 'ai' ? ui('battle.robot') : first.name
  return list.length > 1 ? `${name} +${list.length - 1}` : name
}
function tagOf(team: Team): string {
  return solo.value ? (team === 'red' ? 'P1' : 'P2') : ui(`battle.team.${team}`)
}
function moodOf(team: Team): 'idle' | 'hurt' | 'happy' | 'dizzy' {
  if (props.state.phase === 'ended' && props.state.winner && shown[otherTeam(props.state.winner)] <= 0) return props.state.winner === team ? 'happy' : 'dizzy'
  return hitting[team] ? 'hurt' : 'idle'
}
const sprint = computed(() => props.state.phase === 'playing' && TEAMS.some((t) => shown[t] <= HP_PER_HIT * 2))

/** 这一队最新的一次得分是不是大招（看事件里的连对数；事件比快照先到或同时到） */
function takeUlt(team: Team): boolean {
  let found = false
  for (const { seq, e } of props.events) {
    if (seq <= seenSeq) continue
    if (e.type === 'point' && e.team === team) found = isUlt(e.streak)
  }
  return found
}

watch(
  [() => props.state.score.red, () => props.state.score.blue, () => props.state.phase, () => props.state.target],
  () => {
    const phase = props.state.phase
    const fresh = phase === 'lobby' || phase === 'countdown'
    for (const team of TEAMS) {
      const victim = otherTeam(team)
      const to = realHp(victim)
      if (fresh || to > shown[victim]) {
        // 新一局（或体力变多了）：直接摆好
        if (fresh) {
          clearTimers()
          dmgs.value = []
          ult.value = null
          ko.value = false
          hitting.red = hitting.blue = false
          burst.red = burst.blue = false
        }
        shown[victim] = to
        continue
      }
      if (to >= shown[victim]) continue
      const big = takeUlt(team)
      if (big) {
        const id = nextId++
        ult.value = { id, team, kind: heroes.value[team] }
        burst[team] = true
        later(ULT_MS, () => {
          if (ult.value?.id === id) ult.value = null
          burst[team] = false
        })
      }
      later(hitDelayMs(big), () => {
        const now = realHp(victim)
        const amount = shown[victim] - Math.max(to, now)
        if (amount <= 0) return
        shown[victim] -= amount
        const id = nextId++
        dmgs.value = [...dmgs.value.slice(-3), { id, team: victim, amount, ult: big }]
        later(DMG_MS, () => (dmgs.value = dmgs.value.filter((d) => d.id !== id)))
        hitting[victim] = true
        later(HIT_MS, () => (hitting[victim] = false))
        if (shown[victim] <= 0 && props.state.phase === 'ended') ko.value = true
      })
    }
    seenSeq = Math.max(seenSeq, props.events.at(-1)?.seq ?? 0)
  },
)

onBeforeUnmount(clearTimers)
</script>

<template>
  <div class="duel-hud" :class="{ compact, sprint }">
    <div
      v-for="team in TEAMS"
      :key="team"
      class="plate"
      :class="[team, { hit: hitting[team], low: shown[team] <= HP_PER_HIT * 2 && shown[team] > 0, out: shown[team] <= 0 }]"
      :data-team="team"
      :data-hp="shown[team]"
    >
      <span class="frame">
        <HeroPortrait class="face" :kind="heroes[team]" :team="team" :dir="team === 'red' ? 1 : -1" :mood="moodOf(team)" />
        <span class="el" aria-hidden="true">{{ HEROES[heroes[team]].icon }}</span>
      </span>
      <div class="info">
        <div class="who">
          <span class="tag">{{ tagOf(team) }}</span>
          <span class="name">{{ nameOf(team) }}</span>
        </div>
        <div class="hp" role="img" :aria-label="`${ui('battle.duel.hp')} ${shown[team]} / ${full}`">
          <i class="hp-ghost" :style="{ width: `${(shown[team] / full) * 100}%` }" />
          <i class="hp-fill" :style="{ width: `${(shown[team] / full) * 100}%` }" />
          <i class="hp-ticks" :style="{ '--n': state.target }" />
          <b class="hp-num"
            >{{ shown[team] }}<small> / {{ full }}</small></b
          >
        </div>
        <div class="sub">
          <span class="energy" :class="{ burst: burst[team] }" :aria-label="ui('battle.duel.energy')">
            <i v-for="n in ULT_EVERY" :key="n" :class="{ on: burst[team] || n <= teamEnergy(state.players, team) }" />
          </span>
          <span v-if="teamCombo(state.players, team) >= 2" :key="teamCombo(state.players, team)" class="combo">
            <RubyText :text="{ k: 'battle.duel.combo' }" /><b>×{{ teamCombo(state.players, team) }}</b>
          </span>
        </div>
      </div>
    </div>

    <div class="mid">
      <span class="vs">VS</span>
      <span class="clock" aria-live="off">{{ elapsed }}</span>
    </div>

    <span v-for="d in dmgs" :key="d.id" class="dmg" :class="[d.team, { big: d.ult }]">−{{ d.amount }}</span>

    <div v-if="ult" :key="ult.id" class="ult" :class="ult.team" :style="{ '--el': HEROES[ult.kind].main, '--el-glow': HEROES[ult.kind].glow, '--el-dark': HEROES[ult.kind].dark }">
      <span class="ult-label"><RubyText :text="{ k: 'battle.duel.ult' }" /></span>
      <span class="ult-name"><RubyText :text="{ k: ultKey(ult.kind) }" /></span>
    </div>

    <div v-if="ko && !quiet" class="ko" aria-hidden="true"><span>K</span><i>.</i><span>O</span><i>.</i></div>
  </div>
</template>

<style scoped>
.duel-hud {
  /* 注音跟着所在那行字的颜色走（全站的 rt 是深色的） */
  --c-text: currentColor;
  position: absolute;
  inset: 0;
  z-index: 4;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: start;
  gap: 10px;
  padding: 8px 60px 0;
  pointer-events: none;
  font-family: var(--font-ui, inherit);
  color: #fff;
  --red-a: #ff3b3b;
  --red-b: #ff9a3c;
  --red-c: #ffd86b;
  --blue-a: #2f6bff;
  --blue-b: #38b6ff;
  --blue-c: #8ff3ff;
}
.plate {
  grid-row: 1;
  grid-column: 1;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  --t-a: var(--red-a);
  --t-b: var(--red-b);
  --t-c: var(--red-c);
}
.plate.blue {
  grid-column: 3;
  flex-direction: row-reverse;
  --t-a: var(--blue-a);
  --t-b: var(--blue-b);
  --t-c: var(--blue-c);
}
/* 头像框：切角的方框，队色描边，里面一片暗底 */
.frame {
  position: relative;
  flex: none;
  width: 60px;
  height: 60px;
  padding: 3px;
  background: linear-gradient(160deg, var(--t-c), var(--t-a));
  clip-path: polygon(22% 0, 100% 0, 100% 78%, 78% 100%, 0 100%, 0 22%);
  filter: drop-shadow(0 0 8px var(--t-a));
}
.plate.blue .frame {
  clip-path: polygon(0 0, 78% 0, 100% 22%, 100% 100%, 22% 100%, 0 78%);
}
.face {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 35%, #3a3390, #120f3a 75%);
  clip-path: polygon(22% 0, 100% 0, 100% 78%, 78% 100%, 0 100%, 0 22%);
}
.plate.blue .face {
  clip-path: polygon(0 0, 78% 0, 100% 22%, 100% 100%, 22% 100%, 0 78%);
}
.el {
  position: absolute;
  right: 1px;
  bottom: 0;
  font-size: 15px;
  line-height: 1;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6));
}
.plate.blue .el {
  right: auto;
  left: 1px;
}
.plate.hit .frame {
  animation: hud-hit 0.36s ease-out;
}
.info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.plate.blue .info {
  align-items: flex-end;
}
.who {
  display: flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  font-weight: 900;
  line-height: 1.1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.7);
}
.plate.blue .who {
  flex-direction: row-reverse;
}
.tag {
  flex: none;
  padding: 1px 8px;
  background: linear-gradient(180deg, var(--t-b), var(--t-a));
  font-size: 13px;
  font-style: italic;
  letter-spacing: 0.5px;
  transform: skewX(-14deg);
  box-shadow: 0 0 8px var(--t-a);
  text-shadow: none;
}
.name {
  min-width: 0;
  overflow: hidden;
  font-size: 17px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* 体力条：斜切的一条，里面按目标分分成几格；白色的那层晚一点才跟上（看得出这一下掉了多少） */
.hp {
  position: relative;
  width: 100%;
  max-width: 420px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.85);
  border-radius: 3px;
  background: rgba(10, 8, 36, 0.78);
  box-shadow:
    0 0 0 1px rgba(10, 8, 36, 0.9),
    0 0 12px color-mix(in srgb, var(--t-a) 70%, transparent);
  transform: skewX(-18deg);
  overflow: hidden;
}
.plate.blue .hp {
  transform: skewX(18deg);
}
.hp-ghost,
.hp-fill,
.hp-ticks {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
}
.plate.blue .hp-ghost,
.plate.blue .hp-fill {
  left: auto;
  right: 0;
}
.hp-ghost {
  background: #fff;
  opacity: 0.9;
  transition: width 0.55s ease-out 0.28s;
}
.hp-fill {
  background: linear-gradient(90deg, var(--t-a), var(--t-b) 55%, var(--t-c));
  box-shadow: inset 0 -6px 0 rgba(0, 0, 0, 0.16), inset 0 3px 0 rgba(255, 255, 255, 0.35);
  transition: width 0.16s ease-out;
}
.plate.blue .hp-fill {
  background: linear-gradient(270deg, var(--t-a), var(--t-b) 55%, var(--t-c));
}
.hp-ticks {
  right: 0;
  background: repeating-linear-gradient(90deg, transparent 0, transparent calc(100% / var(--n) - 2px), rgba(10, 8, 36, 0.55) calc(100% / var(--n) - 2px), rgba(10, 8, 36, 0.55) calc(100% / var(--n)));
  background-size: 100% 100%;
}
.hp-num {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: skewX(18deg);
  font-size: 13px;
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  text-shadow:
    0 1px 0 #0a0824,
    0 0 4px #0a0824;
}
.plate.blue .hp-num {
  transform: skewX(-18deg);
}
.hp-num small {
  font-size: 10px;
  font-weight: 700;
  opacity: 0.85;
}
.plate.low .hp-fill {
  animation: hud-low 0.5s ease-in-out infinite alternate;
}
.sub {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 16px;
}
.plate.blue .sub {
  flex-direction: row-reverse;
}
/* 能量格：三颗菱形，连对一题亮一格，第三格亮的那一下放大招 */
.energy {
  display: inline-flex;
  gap: 5px;
  padding-left: 4px;
}
.energy i {
  width: 11px;
  height: 11px;
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  background: rgba(10, 8, 36, 0.7);
  transform: rotate(45deg);
  transition:
    background 0.15s,
    box-shadow 0.15s;
}
.energy i.on {
  background: #ffe27a;
  box-shadow: 0 0 8px #ffc93c;
}
.energy.burst i {
  background: #fff;
  box-shadow: 0 0 12px #fff;
  animation: hud-burst 0.4s ease-out 2;
}
.combo {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  font-size: 12px;
  font-weight: 900;
  font-style: italic;
  color: #ffe27a;
  text-shadow:
    0 1px 0 #7a3b00,
    0 0 8px rgba(255, 150, 0, 0.8);
  animation: hud-combo 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.combo b {
  font-size: 18px;
}
.combo :deep(rt) {
  display: none;
}
/* 中间：VS 与用时 */
.mid {
  grid-row: 1;
  grid-column: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding-top: 2px;
}
.vs {
  display: grid;
  place-items: center;
  width: 50px;
  height: 44px;
  background: linear-gradient(180deg, #ffe27a, #ff9a3c 60%, #ff5a3c);
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
  font-size: 19px;
  font-weight: 900;
  font-style: italic;
  color: #2a1146;
  letter-spacing: -1px;
  filter: drop-shadow(0 0 8px rgba(255, 170, 60, 0.9));
}
.duel-hud.sprint .vs {
  animation: hud-vs 0.5s ease-in-out infinite alternate;
}
.clock {
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(10, 8, 36, 0.6);
  font-size: 13px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: #d9d2ff;
}
/* 伤害数字：从挨打的英雄头上往上飘 */
.dmg {
  position: absolute;
  top: 46%;
  left: 24%;
  transform: translate(-50%, 0);
  font-size: clamp(26px, 5cqh, 44px);
  font-weight: 900;
  font-style: italic;
  line-height: 1;
  color: #fff;
  -webkit-text-stroke: 1.5px #2a1146;
  paint-order: stroke fill;
  text-shadow:
    0 3px 0 #2a1146,
    0 0 14px rgba(255, 90, 60, 0.9);
  animation: hud-dmg 0.9s ease-out forwards;
}
.dmg.blue {
  left: 76%;
}
.dmg.big {
  color: #ffe27a;
  font-size: clamp(34px, 7cqh, 60px);
}
/* 大招：舞台正中横过一条元素色的光带，写着大招的名字（从出招的那一边滑进来，不挡英雄） */
.ult {
  position: absolute;
  top: 29%;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 40px;
  background: linear-gradient(90deg, transparent, var(--el-dark) 14%, var(--el) 50%, var(--el-dark) 86%, transparent);
  border-top: 2px solid var(--el-glow);
  border-bottom: 2px solid var(--el-glow);
  clip-path: polygon(18px 0, 100% 0, calc(100% - 18px) 100%, 0 100%);
  transform: translateX(-50%);
  font-weight: 900;
  font-style: italic;
  white-space: nowrap;
  text-shadow:
    0 2px 0 rgba(0, 0, 0, 0.55),
    0 0 12px var(--el-glow);
  animation: hud-ult 1.3s ease-out forwards;
}
.ult.blue {
  flex-direction: row-reverse;
  animation-name: hud-ult-r;
}
.ult-label {
  padding: 1px 8px;
  border-radius: 4px;
  background: rgba(10, 8, 36, 0.7);
  font-size: 13px;
  color: var(--el-glow);
  white-space: nowrap;
}
.ult-name {
  font-size: clamp(20px, 4.2cqh, 32px);
  line-height: 1.1;
}
.ult-name :deep(.annotated) {
  line-height: 1.75;
}
.ult :deep(rt) {
  font-style: normal;
  font-weight: 700;
  color: #fff;
}
.ult-label :deep(rt) {
  display: none;
}
/* K.O.：最后一下打中之后砸下来 */
.ko {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  align-items: baseline;
  transform: translate(-50%, -50%);
  font-size: clamp(64px, 20cqh, 150px);
  font-weight: 900;
  font-style: italic;
  line-height: 1;
  letter-spacing: -2px;
  color: #ffe27a;
  -webkit-text-stroke: 6px #5a1206;
  paint-order: stroke fill;
  text-shadow:
    0 7px 0 #5a1206,
    0 0 34px rgba(255, 130, 40, 0.95);
  animation: hud-ko 0.55s cubic-bezier(0.2, 1.5, 0.4, 1) both;
}
.ko i {
  font-style: normal;
  color: #ff9a3c;
}

/* 手机横屏紧凑版：头像 38、体力条 13，名字小一号 */
.duel-hud.compact {
  gap: 6px;
  padding: 4px 46px 0;
}
.compact .frame {
  width: 38px;
  height: 38px;
  padding: 2px;
}
.compact .el {
  font-size: 11px;
}
.compact .plate {
  gap: 5px;
}
.compact .info {
  gap: 2px;
}
.compact .tag {
  padding: 0 6px;
  font-size: 10px;
}
.compact .name {
  font-size: 12px;
}
.compact .hp {
  height: 13px;
  border-width: 1.5px;
}
.compact .hp-num {
  font-size: 10px;
}
.compact .hp-num small {
  font-size: 8px;
}
.compact .sub {
  min-height: 10px;
  gap: 6px;
}
.compact .energy i {
  width: 7px;
  height: 7px;
  border-width: 1px;
}
.compact .combo {
  font-size: 10px;
}
.compact .combo b {
  font-size: 13px;
}
.compact .vs {
  width: 36px;
  height: 32px;
  font-size: 14px;
}
.compact .clock {
  font-size: 10px;
}
.compact .ult {
  top: 42%;
  padding: 1px 26px;
}
.compact .ult-name {
  font-size: 17px;
}
.compact .ult-label {
  font-size: 10px;
}
.compact .ult-name :deep(rt) {
  display: none;
}

@keyframes hud-hit {
  0% {
    transform: translate(0, 0) scale(1);
    filter: brightness(2.2) drop-shadow(0 0 10px #fff);
  }
  25% {
    transform: translate(-5px, 2px) scale(0.94);
  }
  50% {
    transform: translate(4px, -2px) scale(1.03);
  }
  75% {
    transform: translate(-2px, 1px);
  }
  100% {
    transform: translate(0, 0) scale(1);
  }
}
@keyframes hud-low {
  from {
    filter: brightness(1);
  }
  to {
    filter: brightness(1.7) saturate(1.3);
  }
}
@keyframes hud-burst {
  from {
    transform: rotate(45deg) scale(1.7);
  }
  to {
    transform: rotate(45deg) scale(1);
  }
}
@keyframes hud-combo {
  from {
    transform: scale(1.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes hud-vs {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.14);
    filter: drop-shadow(0 0 14px rgba(255, 90, 60, 1));
  }
}
@keyframes hud-dmg {
  0% {
    transform: translate(-50%, 10px) scale(0.4);
    opacity: 0;
  }
  18% {
    transform: translate(-50%, -8px) scale(1.25);
    opacity: 1;
  }
  35% {
    transform: translate(-50%, -14px) scale(1);
  }
  100% {
    transform: translate(-50%, -52px) scale(0.9);
    opacity: 0;
  }
}
@keyframes hud-ult {
  0% {
    transform: translateX(-130%);
    opacity: 0;
  }
  14% {
    transform: translateX(-50%);
    opacity: 1;
  }
  78% {
    transform: translateX(-50%);
    opacity: 1;
  }
  100% {
    transform: translateX(-44%);
    opacity: 0;
  }
}
@keyframes hud-ult-r {
  0% {
    transform: translateX(30%);
    opacity: 0;
  }
  14% {
    transform: translateX(-50%);
    opacity: 1;
  }
  78% {
    transform: translateX(-50%);
    opacity: 1;
  }
  100% {
    transform: translateX(-56%);
    opacity: 0;
  }
}
@keyframes hud-ko {
  0% {
    transform: translate(-50%, -50%) scale(3.2) rotate(-8deg);
    opacity: 0;
  }
  60% {
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(1) rotate(-6deg);
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .plate.hit .frame,
  .plate.low .hp-fill,
  .duel-hud.sprint .vs,
  .energy.burst i {
    animation: none;
  }
  .ult,
  .ult.blue {
    animation: hud-fade 1.3s linear forwards;
  }
  .dmg {
    animation: hud-fade 0.9s linear forwards;
  }
  .ko {
    animation: none;
    transform: translate(-50%, -50%) rotate(-6deg);
  }
}
@keyframes hud-fade {
  0%,
  75% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}
</style>
