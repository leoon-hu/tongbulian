/**
 * 英雄对决（需求 B74–B81）的纯数据：7 个英雄（6 只小动物 + 机器人）各自的元素与配色，以及「先答对 8 题」怎么换算成体力、能量、大招。
 * 规则不变（battle/match.ts 一点不改）：体力、能量、大招都是从比分与连对数算出来的画面说法。
 * 页面（血条、选英雄）与游戏（games/duel）都用这一份；不碰 DOM、不碰 canvas。
 */
import type { AvatarId, TeamAvatars } from './avatars'
import type { Player, Team } from './protocol'

/** 英雄 = 玩家的小动物（B66）；没有小动物的一方（机器人那一队）是机器人 */
export type HeroKind = AvatarId | 'robot'

export type HeroElement = 'fire' | 'ice' | 'thunder' | 'wind' | 'leaf' | 'water' | 'light'

export interface HeroMeta {
  kind: HeroKind
  element: HeroElement
  /** 元素的三种颜色：亮（光晕、高光）、主色、深色 */
  glow: string
  main: string
  dark: string
  /** 页面上元素小徽章用的 emoji（游戏里是画出来的） */
  icon: string
}

export const HEROES: Record<HeroKind, HeroMeta> = {
  bear: { kind: 'bear', element: 'fire', glow: '#ffe08a', main: '#ff7a2f', dark: '#b8320f', icon: '🔥' },
  rabbit: { kind: 'rabbit', element: 'ice', glow: '#e3faff', main: '#63c8ff', dark: '#1f6fb8', icon: '❄️' },
  cat: { kind: 'cat', element: 'thunder', glow: '#fff8b0', main: '#ffd21f', dark: '#b07a00', icon: '⚡' },
  monkey: { kind: 'monkey', element: 'wind', glow: '#dcffee', main: '#52e0a4', dark: '#12805a', icon: '🌪️' },
  panda: { kind: 'panda', element: 'leaf', glow: '#eaffb8', main: '#8fdc3a', dark: '#3d7d12', icon: '🍃' },
  pig: { kind: 'pig', element: 'water', glow: '#d4e8ff', main: '#4d8dff', dark: '#1b3fae', icon: '💧' },
  robot: { kind: 'robot', element: 'light', glow: '#efe4ff', main: '#b28cff', dark: '#5b2fc4', icon: '✨' },
}

export const HERO_KINDS: readonly HeroKind[] = ['bear', 'rabbit', 'cat', 'monkey', 'panda', 'pig', 'robot']

/** 队色（B77）：红队是暖的橙红、蓝队是冷的电光蓝——披风、脚下的光圈、血条、队区描边都用它 */
export const DUEL_TEAM: Record<Team, { main: string; dark: string; light: string }> = {
  red: { main: '#ff5a3c', dark: '#b3261a', light: '#ffb347' },
  blue: { main: '#3d8bff', dark: '#1b3fae', light: '#7fe0ff' },
}

/** 一下打掉多少体力（只是显示的数：满体力 = 目标分 × 100） */
export const HP_PER_HIT = 100
/** 连对几题放一次大招（第 3、6、9…题那一下） */
export const ULT_EVERY = 3

/**
 * 出招的节奏（秒）：抬手蓄力 → 招式飞过去；大招先升空蓄力。游戏按它演，页面的血条也按它晚一点再掉（招式到了才掉）
 */
export const CAST_WINDUP = 0.14
export const SHOT_FLIGHT = 0.3
export const ULT_CHARGE = 0.5

/** 得分之后过多久招式打到对方身上（毫秒）：血条、伤害数字、挨打的声音都等这一下 */
export function hitDelayMs(ult: boolean): number {
  return Math.round(((ult ? ULT_CHARGE : CAST_WINDUP) + SHOT_FLIGHT) * 1000)
}

export function maxHp(target: number): number {
  return Math.max(1, target) * HP_PER_HIT
}

/** 这一队还剩多少体力 = (目标分 − 对方的分) × 100，不会小于 0 */
export function hpLeft(target: number, opponentScore: number): number {
  return Math.max(0, Math.max(1, target) - Math.max(0, opponentScore)) * HP_PER_HIT
}

/** 这一下是不是大招：连对到 3 的倍数 */
export function isUlt(streak: number): boolean {
  return streak > 0 && streak % ULT_EVERY === 0
}

/** 能量格亮了几格（0…2；到 3 那一下放大招、回到 0） */
export function energyOf(streak: number): number {
  return Math.max(0, streak) % ULT_EVERY
}

/** 一队的能量：队里最接近大招的那个人的（1 v 1 就是他自己的） */
export function teamEnergy(players: readonly Pick<Player, 'team' | 'streak'>[], team: Team): number {
  let best = 0
  for (const p of players) if (p.team === team) best = Math.max(best, energyOf(p.streak))
  return best
}

/** 一队现在连对几题（队里最长的）：≥ 2 时血条下面写「连击 ×n」 */
export function teamCombo(players: readonly Pick<Player, 'team' | 'streak'>[], team: Team): number {
  let best = 0
  for (const p of players) if (p.team === team) best = Math.max(best, p.streak)
  return best
}

/** 两队各是哪个英雄：有小动物的用它，没有的（机器人那一队）是机器人 */
export function heroKinds(avatars: TeamAvatars | undefined): [HeroKind, HeroKind] {
  return [avatars?.red ?? 'robot', avatars?.blue ?? 'robot']
}

export function heroOf(avatars: TeamAvatars | undefined, team: Team): HeroKind {
  return avatars?.[team] ?? 'robot'
}

/** 英雄的称号 / 大招名的词条键（中英 + 拼音在 locales/shell.ts） */
export function heroTitleKey(kind: HeroKind): string {
  return `battle.duel.hero.${kind}`
}
export function ultKey(kind: HeroKind): string {
  return `battle.duel.ult.${kind}`
}
