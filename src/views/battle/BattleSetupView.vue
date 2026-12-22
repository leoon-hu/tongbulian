<script setup lang="ts">
// 知识点的设置页（B26 / B27）：地图上点知识点直接到这里。怎么练（自己练 / 打机器人 / 两人一台 / 各用各的）→ 开始，自己练就进练习页；
// 默认选着上次开始时选的那张卡（偏好 mode）。机器人快慢、选游戏、名字与小动物都在页头「⚙️ 配置」的面板里，页面默认不展示；
// 点「开始」直接开始、不问名字（B17：没自定义的用随机点选的，两边不一样）。「各用各的」（B19 / B20）：建房间 → 二维码页，别人扫码进来（输口令进房的「🔑 加入对战」在全局顶栏，不在这里）。
// 选中哪张「怎么练」的卡，卡下面出一行对应的说明（B27）；页面打开读「怎么练？」+ 当前那张卡的说明，换卡读那张的说明，建房出错读错误提示（B39a）
// 页面顶上三个玩法页签（M5 / B75）：⚔️ 对战（上面这四张卡）/ ⚡ 英雄对决（打机器人 / 两人一台 / 各用各的 + 选英雄面板，规则同对战、画面是英雄对招）/
// 🥊 打怪兽（一个人打 / 和机器人 / 两人一台 / 各用各的 + 「一起打 / 各打各的」开关）；
// 页签、卡、开关都记进偏好，下次进来默认选着；打怪兽点「开始」进 /boss/local/<kpId>（一个人打不锁横屏）
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { createRng, hasGenerator } from '@/engine'
import { courseOfKp, mapPathOf, practicePathOf } from '@/engine/catalog'
import { kpTitleKey, lang, ui } from '@/engine/i18n'
import { hush, sayKeys } from '@/engine/voice'
import { enterArenaFullscreen } from '@/battle/fullscreen'
import { AUTOCREATE_KEY, remember, takeIntent } from '@/engine/update'
import { DUEL_SKIN, chapterSkin, resolveSkin } from '@/battle/skins'
import { DUEL_MODES, PLAY_FORMATS, SETUP_MODES, useBattleStore, type DuelMode, type LocalMode, type PlayFormat, type SetupMode } from '@/stores/battle'
import { useBossStore } from '@/stores/boss'
import { BOSS_MODES, bestKey, resolveBoss, type BossMode, type LocalBossMode } from '@/battle/boss'
import type { TimedVariant } from '@/battle/timed'
import { FATAL_ERRORS, useRoomStore } from '@/stores/room'
import PageHeader from '@/components/ui/PageHeader.vue'
import KpActivities from '@/components/play/KpActivities.vue'
import RubyText from '@/components/ui/RubyText.vue'
import BigButton from '@/components/ui/BigButton.vue'
import ConfigSheet from '@/components/battle/ConfigSheet.vue'
import NameSheet from '@/components/battle/NameSheet.vue'
import ModeIcon from '@/components/battle/ModeIcon.vue'
import HeroSelect from '@/components/battle/duel/HeroSelect.vue'

const route = useRoute()
const router = useRouter()
const store = useBattleStore()
const room = useRoomStore()
const bossStore = useBossStore()

const kpId = String(route.params.kpId)
const info = courseOfKp(kpId)
const ready = info !== undefined && hasGenerator(kpId)
if (!ready) router.replace('/')
const mapPath = mapPathOf(kpId)

/** 多设备（B46）：这个地址有没有对战服务（file:// 打开就没有） */
const online = computed(() => room.available)
/** 选着哪张卡：上次开始时选的，从来没开始过是自己练（B27）；上次是各用各的而这里没有对战服务也回到自己练 */
const mode = ref<SetupMode>(store.prefs.mode === 'online' && !online.value ? 'practice' : store.prefs.mode)
/** 玩法页签（M5 / B75）：上次开始时选的，从来没开始过是对战 */
const FORMATS = PLAY_FORMATS
const FORMAT_ICONS: Record<PlayFormat, string> = { battle: '⚔️', duel: '⚡', boss: '🥊' }
const format = ref<PlayFormat>(store.prefs.format)
/** 英雄对决选着哪张卡（B75）：上次开始时选的；上次是各用各的而这里没有对战服务就回到打机器人 */
const duelMode = ref<DuelMode>(store.prefs.duelMode === 'online' && !online.value ? 'ai' : store.prefs.duelMode)
/** 打怪兽选着哪张卡：上次开始时选的；上次是各用各的而这里没有对战服务就回到一个人打 */
const bossMode = ref<BossMode>(store.prefs.boss.mode === 'online' && !online.value ? 'solo' : store.prefs.boss.mode)
const variant = ref<TimedVariant>(store.prefs.boss.variant)
/** 「一个人打」卡上写本机这个知识点、现在选的时长的最好得分（M5 / M7）；没打过不写 */
const soloBest = computed<number | null>(() => store.prefs.bossBest[bestKey(kpId, store.prefs.boss.durationS)] ?? null)
const VARIANTS: readonly TimedVariant[] = ['coop', 'versus']
/** 打怪兽的卡上写什么：和机器人 / 一个人打是这个玩法自己的说法，两人一台 / 各用各的同对战 */
function bossLabel(m: BossMode): string {
  return m === 'solo' || m === 'ai' ? `boss.mode.${m}` : `battle.mode.${m}`
}
/** 卡片下面那行说明（B27 / M5）：对战按卡；打怪兽的和机器人 / 两人一台 / 各用各的还分一起打、各打各的 */
const descKey = computed(() => {
  if (format.value === 'battle') return `battle.mode.${mode.value}.desc`
  if (format.value === 'duel') return `battle.duel.${duelMode.value}.desc`
  const m = bossMode.value
  return m === 'solo' ? 'boss.mode.solo.desc' : `boss.mode.${m}.${variant.value}.desc`
})
/** 选中的是这一排卡里的第几张、一共几张：说明框的尖角指着它 */
const picked = computed(() => {
  const [list, on]: [readonly string[], string] =
    format.value === 'battle' ? [SETUP_MODES, mode.value] : format.value === 'duel' ? [DUEL_MODES, duelMode.value] : [BOSS_MODES, bossMode.value]
  return { i: Math.max(0, list.indexOf(on)), n: list.length }
})
/** 页头键的词条是「⚙️ 配置」这样的「图标 文字」：拆开，手机上只留图标 */
function iconLabel(key: string): [string, string] {
  const s = ui(key)
  const at = s.indexOf(' ')
  return at < 0 ? ['', s] : [s.slice(0, at), s.slice(at + 1)]
}
/** 开始键要建房间（多设备）：对战、英雄对决或打怪兽的「各用各的」 */
const makingRoom = computed(() => (format.value === 'battle' ? mode.value : format.value === 'duel' ? duelMode.value : bossMode.value) === 'online')
/** 正在改谁的名字（「⚙️ 配置」里点了名字，NameSheet 打开时） */
const asking = ref<'me' | 'right' | null>(null)
const names = computed(() => store.prefs.names)
/** 现在用的名字（没自定义的是随机点选的）：改名字面板里「🎲 随机」时当提示、现成名字避开对方的 */
const ids = computed(() => store.identities())
/** 「⚙️ 配置」面板 */
const config = ref(false)
/** 这一次用的游戏：默认按章节排到的那个（B36），配置里换了只影响这一次 */
const skin = ref(chapterSkin(kpId))

function saveName(name: string): void {
  const which = asking.value
  if (!which) return
  store.setName(which, name)
  asking.value = null
}

// ── 多设备（B19）：建房间 → 拿到快照就进大厅；连不上服务 CREATE_TIMEOUT_MS 后提示并放开按钮 ──
const CREATE_TIMEOUT_MS = 8000
const creating = ref(false)
/** 建房失败的原因：服务器给的错误，或 'connect'（连不上） */
const roomError = ref<string | null>(null)
let createTimer: ReturnType<typeof setTimeout> | null = null
function stopCreating(): void {
  creating.value = false
  if (createTimer) clearTimeout(createTimer)
  createTimer = null
}
watch(
  () => room.code,
  (c) => {
    if (creating.value && c && room.snapshot) {
      stopCreating()
      router.push(`/battle/${c}`)
    }
  },
)
watch(
  () => room.error,
  (e) => {
    if (creating.value && e && FATAL_ERRORS.includes(e)) {
      if (e === 'version' && room.updating) {
        // 本页版本旧了：页面正在自己更新重载（B43），重载后接着建房；按钮先写「正在更新…」
        remember(AUTOCREATE_KEY, kpId)
        if (createTimer) clearTimeout(createTimer)
        createTimer = null
        return
      }
      stopCreating()
      room.leave()
      roomError.value = e
    }
  },
)
// 自动更新没成功（同版本已重载过）：按平常的错误处理
watch(
  () => room.updating,
  (u) => {
    if (!u && creating.value && room.error === 'version') {
      stopCreating()
      room.leave()
      roomError.value = 'version'
    }
  },
)
onMounted(() => {
  // 上一次点「建房间」时页面更新重载了：接着建（B43），马上就走、不读提示
  if (takeIntent(AUTOCREATE_KEY) === kpId && online.value) {
    // 建的是哪种房间：开始前已经记进了偏好（玩法页签、打怪兽的卡）
    if (format.value === 'boss' && bossMode.value === 'online') createRoom(true)
    else if (format.value === 'duel' && duelMode.value === 'online') createRoom()
    else {
      format.value = 'battle'
      mode.value = 'online'
      createRoom()
    }
    return
  }
  // 切页动画后再开口（与练习页读题一样）
  sayKeys(['battle.how', descKey.value], lang.value, 350)
})
// 换页签 / 换卡 / 换一起打还是各打各的：读新的那行说明
watch(descKey, (k) => {
  if (!creating.value) sayKeys([k], lang.value)
})
watch(roomError, (e) => {
  if (e) sayKeys([e === 'connect' ? 'room.connect.slow' : `room.error.${e}`], lang.value)
})
/** 建房间；boss：建打怪兽的房间（M5 / M13），带上一起打还是各打各的、时长 */
function createRoom(boss = false): void {
  if (creating.value) return
  roomError.value = null
  creating.value = true
  const bossOpts = boss ? { variant: variant.value, durationS: store.prefs.boss.durationS, boss: resolveBoss(undefined) } : undefined
  // 英雄对决的房间（B75）：皮肤就是它，不按章节、不随机
  room.create(kpId, format.value === 'duel' ? DUEL_SKIN : resolveSkin(skin.value, createRng()), bossOpts)
  createTimer = setTimeout(() => {
    if (!creating.value) return
    stopCreating()
    room.leave()
    roomError.value = 'connect'
  }, CREATE_TIMEOUT_MS)
}
onBeforeUnmount(() => {
  // 建房还没回来就离开了：断掉，别留一个没人的房间
  if (creating.value) room.leave()
  if (createTimer) clearTimeout(createTimer)
  // 离开页面停声（提示语别跟到下一页；竞技场的倒数在这之后才开口）
  hush()
})

function start(): void {
  store.prefs.format = format.value
  if (format.value === 'boss') {
    startBoss()
    return
  }
  if (format.value === 'duel') {
    startDuel()
    return
  }
  store.prefs.mode = mode.value
  // 自己练（B26）：进这个知识点的练习页，不试全屏
  if (mode.value === 'practice') {
    router.push(practicePathOf(kpId))
    return
  }
  if (mode.value === 'online') {
    createRoom()
    return
  }
  store.startLocal({ kpId, mode: mode.value as LocalMode, skin: skin.value })
  // 在这个手势里试着全屏 + 横屏锁（B30）：只有触屏设备，电脑不自动全屏
  enterArenaFullscreen()
  router.push({ path: `/battle/local/${kpId}`, query: { mode: mode.value } })
}

/** 英雄对决（B75）：记住卡，开一局同样规则的对战，画面是英雄对决；地址带上 skin，刷新也还是它 */
function startDuel(): void {
  store.prefs.duelMode = duelMode.value
  if (duelMode.value === 'online') {
    createRoom()
    return
  }
  const m = duelMode.value as LocalMode
  store.startLocal({ kpId, mode: m, skin: DUEL_SKIN })
  enterArenaFullscreen()
  router.push({ path: `/battle/local/${kpId}`, query: { mode: m, skin: DUEL_SKIN } })
}

/** 打怪兽（M5 / M6）：记住卡与开关，开一局，进竞技场；一个人打不锁横屏（手机竖着也能玩） */
function startBoss(): void {
  store.prefs.boss = { ...store.prefs.boss, mode: bossMode.value, variant: variant.value }
  if (bossMode.value === 'online') {
    createRoom(true)
    return
  }
  const m = bossMode.value as LocalBossMode
  const v: TimedVariant = m === 'solo' ? 'coop' : variant.value
  const t = store.prefs.boss.durationS
  bossStore.startLocal({ kpId, mode: m, variant: v, durationS: t })
  enterArenaFullscreen({ landscape: m !== 'solo' })
  router.push({ path: `/boss/local/${kpId}`, query: { mode: m, v, t: String(t) } })
}
</script>

<template>
  <div v-if="info" class="setup">
    <PageHeader :back="mapPath">
      <template #title>
        <span class="kp-icon">⚔️</span>
        <RubyText class="title-word" :text="{ k: 'battle.setupTitle' }" />
        <span class="kp-name">{{ info.kp.icon }} <RubyText :text="{ k: kpTitleKey(info.kp) }" /></span>
      </template>
      <template #actions>
        <button type="button" class="config-btn" :aria-label="ui('battle.config')" @click="config = true">
          <span class="act-icon" aria-hidden="true">{{ iconLabel('battle.config')[0] }}</span>
          <span class="act-text">{{ iconLabel('battle.config')[1] }}</span>
        </button>
        <RouterLink class="howto" to="/help#rules" :aria-label="ui('help.howto')">
          <span class="act-icon" aria-hidden="true">{{ iconLabel('help.howto')[0] }}</span>
          <span class="act-text">{{ iconLabel('help.howto')[1] }}</span>
        </RouterLink>
      </template>
    </PageHeader>

    <section class="block">
      <h2 class="label"><RubyText :text="{ k: 'battle.how' }" /></h2>
      <div class="formats" role="tablist">
        <button
          v-for="f in FORMATS"
          :key="f"
          type="button"
          role="tab"
          class="format"
          :class="{ on: format === f }"
          :data-format="f"
          :aria-selected="format === f"
          @click="format = f"
        >
          <span class="format-icon" aria-hidden="true">{{ FORMAT_ICONS[f] }}</span>
          <RubyText :text="{ k: `boss.tab.${f}` }" />
        </button>
      </div>
      <div v-if="format === 'battle'" class="modes">
        <button
          v-for="m in SETUP_MODES"
          :key="m"
          type="button"
          class="mode"
          :class="{ on: mode === m, soon: m === 'online' && !online }"
          :data-mode="m"
          :disabled="m === 'online' && !online"
          @click="mode = m"
        >
          <ModeIcon :mode="m" />
          <RubyText :text="{ k: `battle.mode.${m}` }" />
          <small v-if="m === 'online' && !online">{{ ui('room.unavailable') }}</small>
        </button>
      </div>
      <div v-else-if="format === 'duel'" class="modes duel-modes">
        <button
          v-for="m in DUEL_MODES"
          :key="m"
          type="button"
          class="mode"
          :class="{ on: duelMode === m, soon: m === 'online' && !online }"
          :data-duel-mode="m"
          :disabled="m === 'online' && !online"
          @click="duelMode = m"
        >
          <ModeIcon :mode="m" />
          <RubyText :text="{ k: `battle.mode.${m}` }" />
          <small v-if="m === 'online' && !online">{{ ui('room.unavailable') }}</small>
        </button>
      </div>
      <div v-else class="modes boss-modes">
        <button
          v-for="m in BOSS_MODES"
          :key="m"
          type="button"
          class="mode"
          :class="{ on: bossMode === m, soon: m === 'online' && !online }"
          :data-boss-mode="m"
          :disabled="m === 'online' && !online"
          @click="bossMode = m"
        >
          <ModeIcon :mode="m" boss />
          <RubyText :text="{ k: bossLabel(m) }" />
          <small v-if="m === 'online' && !online">{{ ui('room.unavailable') }}</small>
          <small v-else-if="m === 'solo' && soloBest !== null" class="best">🏅 {{ ui('boss.best', { n: soloBest }) }}</small>
        </button>
      </div>
      <!-- 选中那张卡的详情：打怪兽的「一起打 / 各打各的」开关 + 一行说明，尖角指着选中的卡（卡排成一排时） -->
      <div class="detail" :class="{ grid4: picked.n === 4 }" :style="{ '--i': picked.i, '--n': picked.n }">
        <div v-if="format === 'boss' && bossMode !== 'solo'" class="variants" role="radiogroup">
          <button
            v-for="v in VARIANTS"
            :key="v"
            type="button"
            role="radio"
            class="variant"
            :class="{ on: variant === v }"
            :data-variant="v"
            :aria-checked="variant === v"
            @click="variant = v"
          >
            <span aria-hidden="true">{{ v === 'coop' ? '🤝' : '🥊' }}</span> <RubyText :text="{ k: `boss.variant.${v}` }" />
          </button>
        </div>
        <p class="mode-desc" :key="descKey"><RubyText :text="{ k: descKey }" /></p>
      </div>
      <HeroSelect v-if="format === 'duel'" :mode="duelMode" />
    </section>

    <div class="start">
      <BigButton color="green" class="start-btn" :class="{ duel: format === 'duel' }" :disabled="creating" @click="start">
        <span v-if="format === 'duel' && !makingRoom" class="start-icon" aria-hidden="true">⚔️</span>
        <RubyText
          :text="{ k: makingRoom ? (creating ? (room.updating ? 'room.updating' : 'room.connecting') : 'room.create') : format === 'duel' ? 'battle.duel.fight' : 'battle.start' }"
        />
      </BigButton>
      <p v-if="roomError" class="room-error" role="alert">
        <RubyText :text="{ k: roomError === 'connect' ? 'room.connect.slow' : `room.error.${roomError}` }" />
      </p>
    </div>

    <!-- 这个知识点的学习活动（P3）：在「开始」下面，不挡它 -->
    <KpActivities :kp-id="kpId" />

    <ConfigSheet v-if="config" v-model:skin="skin" :format="format" @close="config = false" @rename="(w) => (asking = w)" />
    <NameSheet
      v-if="asking"
      :initial="asking === 'right' ? names.right : names.me"
      :current="asking === 'right' ? ids.right.name : ids.me.name"
      :taken="asking === 'right' ? [ids.me.name] : [ids.right.name]"
      @save="saveName"
      @close="asking = null"
    />
  </div>
</template>

<style scoped>
/* 排版（B27）：「怎么练？」→ 玩法页签（一条凹槽里三段，选中的那段实心）→ 卡（选中的描边 + 角上打勾）
   → 说明框（尖角指着选中的卡）→「开始」。页签 / 开关是实心选中，卡是描边选中，两层选择一眼分得开 */
.setup {
  max-width: 840px;
  margin: 0 auto;
  /* 选中态的浅底、页签凹槽：按学科主色调出来；不认 color-mix 的老 Safari 用下面 @supports 外的值 */
  --pick-soft: #fff3e6;
  --track: rgba(61, 44, 30, 0.06);
  --track-shade: rgba(61, 44, 30, 0.08);
  /* 开始键底下那条深色的边、投影：跟着 --c-green 调深 */
  --start-edge: #25a56c;
  --start-glow: rgba(37, 165, 108, 0.28);
}
@supports (color: color-mix(in srgb, red 10%, white)) {
  .setup {
    --pick-soft: color-mix(in srgb, var(--c-primary) 9%, #fff);
    --track: color-mix(in srgb, var(--c-primary) 11%, var(--c-bg));
    --track-shade: color-mix(in srgb, var(--c-text) 9%, transparent);
    --start-edge: color-mix(in srgb, var(--c-green) 72%, #000);
    --start-glow: color-mix(in srgb, var(--c-green) 30%, transparent);
  }
}

/* ── 页头 ── */
.kp-icon {
  flex: none;
}
/* 标题「练习」两个字不许被挤成竖排（手机上知识点名长时，flex 按最小内容宽度把它压成一字一行） */
.title-word {
  flex: none;
  white-space: nowrap;
}
.kp-name {
  min-width: 0;
  font-size: var(--fs-md);
  font-weight: 700;
  color: var(--c-text-light);
  margin-left: 6px;
}
.setup :deep(.page-header .actions) {
  display: flex;
  gap: 8px;
}
.howto,
.config-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 48px;
  min-height: 48px;
  padding: 0 16px;
  border-radius: 999px;
  background: var(--c-card);
  box-shadow: var(--shadow-card);
  color: var(--c-text);
  font-weight: 700;
  font-size: var(--fs-sm);
  text-decoration: none;
  white-space: nowrap;
}
.act-icon {
  font-size: 1.15em;
}

/* ── 怎么练？ + 玩法页签 ── */
.block {
  --gap: 12px;
  padding: 4px 16px 0;
}
.label {
  margin: 0 4px 10px;
  font-size: var(--fs-md);
  font-weight: 900;
  color: var(--c-primary-dark);
}
.formats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 5px;
  margin-bottom: 16px;
  border-radius: 999px;
  background: var(--track);
  box-shadow: inset 0 2px 3px var(--track-shade);
}
.format {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: var(--tap-min);
  padding: 6px 12px;
  border-radius: 999px;
  background: transparent;
  font-size: var(--fs-md);
  font-weight: 900;
  color: var(--c-text);
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    transform 0.08s ease;
}
.format:active {
  transform: scale(0.97);
}
@media (hover: hover) {
  .format:not(.on):hover {
    background: rgba(255, 255, 255, 0.6);
  }
}
/* 选中的页签实心主色、字和注音都白（注音的颜色走 --c-text） */
.format.on {
  background: var(--c-primary);
  color: #fff;
  --c-text: currentColor;
  box-shadow: 0 3px 0 var(--c-primary-dark);
}
/* 英雄对决选中时就是它下面那块面板的深蓝 + 金字 */
.format[data-format='duel'].on {
  background: linear-gradient(180deg, #3b2f92, #221966);
  color: #ffe27a;
  box-shadow:
    0 3px 0 #120d3d,
    0 0 14px rgba(120, 90, 255, 0.35);
}
.format-icon {
  font-size: 1.3em;
}

/* ── 怎么练的卡 ── */
.modes {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--gap);
}
/* 英雄对决的三张卡（没有「自己练」）排成三列 */
.modes.duel-modes {
  grid-template-columns: repeat(3, 1fr);
}
.mode {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-height: var(--tap-min);
  padding: 16px 8px 12px;
  border-radius: var(--radius-lg);
  background: var(--c-card);
  box-shadow: var(--shadow-card);
  border: 3px solid transparent;
  font-size: var(--fs-md);
  font-weight: 800;
  color: var(--c-text);
  transition:
    transform 0.08s ease,
    border-color 0.15s ease,
    background-color 0.15s ease;
}
.mode:not(:disabled):active {
  transform: scale(0.96);
}
.mode.on {
  border-color: var(--c-primary);
  background: var(--pick-soft);
}
/* 选中的卡角上贴个勾（不只靠颜色分辨）：贴在卡外角，不压示意图 */
.mode.on::after {
  content: '✓';
  position: absolute;
  top: -9px;
  right: -9px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 3px solid var(--c-bg);
  background: var(--c-primary);
  color: #fff;
  font-size: 17px;
  font-weight: 900;
  line-height: 1;
}
.mode.soon {
  opacity: 0.55;
  cursor: not-allowed;
  border: 2px dashed var(--c-locked);
  box-shadow: none;
  background: var(--c-bg);
}
.mode.soon small {
  font-size: var(--fs-sm);
  font-weight: 400;
  color: var(--c-text-light);
}
/* 一个人打的最好成绩（M5） */
.mode small.best {
  font-size: var(--fs-sm);
  font-weight: 800;
  color: #9a6400;
}
/* 卡的示意图（ModeIcon）：卡越宽图越大，最大 132px */
.mode :deep(.mode-pic) {
  margin-bottom: 2px;
}

/* ── 选中那张卡的说明框（B27 / M5）：尖角对准选中卡的中线（卡排成一排时）；打怪兽的开关也在框里 ── */
.detail {
  position: relative;
  margin-top: 14px;
  padding: 10px 18px 12px;
  border-radius: var(--radius-md);
  background: var(--c-card);
  border: 2px solid var(--c-primary);
  box-shadow: var(--shadow-card);
}
/* 第 i 张（共 n 张、间距 --gap）卡的中线：(i + ½) / n 个宽度，再按间距修正；尖角是转了 45° 的小方块，盖住框的上边线 */
.detail::before {
  content: '';
  position: absolute;
  top: -10px;
  left: calc((var(--i) + 0.5) / var(--n) * 100% + var(--gap) * (2 * var(--i) - var(--n) + 1) / (2 * var(--n)) - 9px);
  width: 16px;
  height: 16px;
  background: var(--c-card);
  border-top: 2px solid var(--c-primary);
  border-left: 2px solid var(--c-primary);
  border-top-left-radius: 4px;
  transform: rotate(45deg);
  transition: left 0.2s ease;
}
.mode-desc {
  font-size: var(--fs-md);
  font-weight: 700;
  color: var(--c-text);
  animation: fade-in 0.25s ease-out;
}
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
}
/* 打怪兽的「一起打 / 各打各的」开关（M4 / M5）：和玩法页签一样，实心的是选中的 */
.variants {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 2px 0 6px;
}
.variant {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 52px;
  padding: 4px 18px;
  border-radius: 999px;
  background: var(--track);
  font-weight: 800;
  color: var(--c-text);
  transition: transform 0.08s ease;
}
.variant:active {
  transform: scale(0.96);
}
.variant.on {
  background: var(--c-primary);
  color: #fff;
  --c-text: currentColor;
  box-shadow: 0 3px 0 var(--c-primary-dark);
}

/* ── 开始：贴着屏幕底边（整页一屏放得下时就在原位，放不下时浮在底上，不用划到底找） ── */
.start {
  position: sticky;
  bottom: 0;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 18px 16px calc(16px + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(180deg, transparent, var(--c-bg) 30%);
}
/* 大绿键，底下一条深色的边像能按下去；注音和字一样白 */
.start-btn {
  min-width: 260px;
  min-height: 88px;
  padding: 14px 48px 8px;
  border-radius: 999px;
  font-size: var(--fs-xl);
  font-weight: 900;
  --c-text: currentColor;
  box-shadow:
    0 6px 0 var(--start-edge),
    0 10px 20px var(--start-glow);
}
.start-btn:not(:disabled):active {
  transform: translateY(4px);
  box-shadow:
    0 2px 0 var(--start-edge),
    0 4px 8px var(--start-glow);
}
.start-btn:disabled {
  box-shadow: 0 6px 0 #b9ae9f;
}
/* 英雄对决的「开战」：金色的大键 */
.start-btn.duel {
  border: 2px solid #fff3c4;
  background: linear-gradient(180deg, #ffe27a, #ffb22e 55%, #ff8a1f);
  box-shadow:
    0 6px 0 #b85a00,
    0 0 22px rgba(255, 180, 50, 0.75);
  color: #4a2400;
  font-style: italic;
  letter-spacing: 2px;
}
.start-btn.duel:not(:disabled):active {
  box-shadow:
    0 2px 0 #b85a00,
    0 0 14px rgba(255, 180, 50, 0.75);
}
.start-icon {
  margin-right: 6px;
  font-style: normal;
}
.room-error {
  flex-basis: 100%;
  margin: 8px 0 0;
  text-align: center;
  color: var(--c-primary-dark);
  font-weight: 700;
}

/* 手机横着拿（矮，全局顶栏和页头就占了一半）：「怎么练？」只读不显示，页签、卡、开始键都收矮，浮在底上的开始键少挡卡 */
@media (max-height: 520px) and (min-width: 641px) {
  .label {
    display: none;
  }
  .formats {
    margin-bottom: 12px;
  }
  .format {
    min-height: 52px;
    padding: 2px 12px;
  }
  .mode {
    gap: 2px;
    padding: 8px 8px 6px;
  }
  .mode :deep(.mode-pic) {
    max-width: 72px;
  }
  .detail {
    margin-top: 12px;
    padding: 6px 16px 8px;
  }
  .start {
    padding: 8px 16px calc(8px + env(safe-area-inset-bottom, 0px));
  }
  .start-btn {
    min-height: 64px;
    padding: 8px 40px 4px;
    font-size: var(--fs-lg);
  }
}

/* 手机竖着拿：页头两个键只留图标、和标题在一行；页签图标在字上面；四张卡两排各两张（一排四张每张不到 90px，示意图和注音都挤）。
   要写在上面那些规则后面，同样的选择器后写的才盖得住 */
@media (max-width: 640px) {
  .howto,
  .config-btn {
    width: 48px;
    padding: 0;
    font-size: 22px;
  }
  .act-text {
    display: none;
  }
  /* 知识点名放不下就换到「练习」下面一行（和右边两个图标键并排时只剩一半宽，长的名字会被挤成一列三四个字） */
  .setup :deep(.page-header .title) {
    flex-wrap: wrap;
    row-gap: 0;
  }
  .block {
    --gap: 10px;
  }
  .label {
    margin-bottom: 6px;
  }
  .formats {
    gap: 3px;
    padding: 4px;
    margin-bottom: 12px;
    border-radius: 22px;
  }
  .format {
    flex-direction: column;
    gap: 0;
    padding: 4px;
    border-radius: 18px;
    font-size: var(--fs-sm);
  }
  .modes {
    grid-template-columns: repeat(2, 1fr);
  }
  .mode {
    gap: 2px;
    padding: 12px 6px 8px;
  }
  .mode :deep(.mode-pic) {
    max-width: 88px;
  }
  .mode.on::after {
    top: -7px;
    right: -7px;
    width: 26px;
    height: 26px;
    font-size: 14px;
  }
  /* 两排各两张：尖角对不准，不画 */
  .detail.grid4::before {
    display: none;
  }
  .detail {
    margin-top: 12px;
    padding: 8px 14px 10px;
  }
  .start {
    padding-top: 14px;
  }
  .start-btn {
    width: 100%;
    max-width: 360px;
    min-height: 80px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mode-desc {
    animation: none;
  }
  .detail::before {
    transition: none;
  }
}
</style>
