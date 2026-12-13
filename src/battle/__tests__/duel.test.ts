import { describe, expect, it } from 'vitest'
import '@/content/math/grade1'
import { volumeKps } from '@/engine/catalog'
import { SHELL_EN, SHELL_PINYIN, SHELL_ZH } from '@/locales/shell'
import { AVATAR_IDS } from '../avatars'
import {
  CAST_WINDUP,
  DUEL_TEAM,
  HEROES,
  HERO_KINDS,
  HP_PER_HIT,
  SHOT_FLIGHT,
  ULT_CHARGE,
  energyOf,
  heroKinds,
  heroOf,
  heroTitleKey,
  hitDelayMs,
  hpLeft,
  isUlt,
  maxHp,
  teamCombo,
  teamEnergy,
  ultKey,
} from '../duel'
import { CHARACTERS } from '../lines'
import { TUNES, tuneOf } from '../music'
import { skinSfx } from '../sfx'
import { DUEL_SKIN, FEATURED_SKINS, SKINS, chapterSkin, finishKey, isDuel, nextSkin, ruleKey, skinById } from '../skins'

describe('英雄对决 · 换算（B77）', () => {
  it('体力 = (目标分 − 对方的分) × 100：8 题 800，对方每答对一题掉 100，掉完就是对方赢了，不会是负的', () => {
    expect(HP_PER_HIT).toBe(100)
    expect(maxHp(8)).toBe(800)
    for (let opp = 0; opp <= 8; opp++) expect(hpLeft(8, opp)).toBe((8 - opp) * 100)
    expect(hpLeft(8, 9)).toBe(0)
    expect(hpLeft(8, -1)).toBe(800)
    expect(maxHp(0)).toBe(100)
  })

  it('连对满 3、6、9 题的那一下是大招；能量三格按连对数每 3 题一轮；一队取队里最接近大招 / 连对最长的那个人', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7, 9].map(isUlt)).toEqual([false, false, false, true, false, false, true, false, true])
    expect([0, 1, 2, 3, 4, 5, 6].map(energyOf)).toEqual([0, 1, 2, 0, 1, 2, 0])
    const players = [
      { team: 'red' as const, streak: 1 },
      { team: 'red' as const, streak: 5 },
      { team: 'blue' as const, streak: 3 },
    ]
    expect(teamEnergy(players, 'red')).toBe(2)
    expect(teamEnergy(players, 'blue')).toBe(0)
    expect(teamCombo(players, 'red')).toBe(5)
    expect(teamCombo(players, 'blue')).toBe(3)
    expect(teamCombo([], 'red')).toBe(0)
  })

  it('招式打到的时刻：平常 = 抬手 + 飞，大招 = 蓄力 + 飞（血条与伤害数字等这一下）', () => {
    expect(hitDelayMs(false)).toBe(Math.round((CAST_WINDUP + SHOT_FLIGHT) * 1000))
    expect(hitDelayMs(true)).toBe(Math.round((ULT_CHARGE + SHOT_FLIGHT) * 1000))
    expect(hitDelayMs(true)).toBeGreaterThan(hitDelayMs(false))
  })
})

describe('英雄对决 · 英雄（B76）', () => {
  it('六种小动物各是一个英雄，机器人是第七个；元素、颜色、图标各不相同；没有小动物的那一队是机器人', () => {
    expect([...HERO_KINDS].sort()).toEqual([...AVATAR_IDS, 'robot'].sort())
    expect(HERO_KINDS.at(-1)).toBe('robot')
    expect(new Set(HERO_KINDS.map((k) => HEROES[k].element)).size).toBe(7)
    expect(new Set(HERO_KINDS.map((k) => HEROES[k].icon)).size).toBe(7)
    for (const k of HERO_KINDS) {
      expect(HEROES[k].kind).toBe(k)
      for (const c of [HEROES[k].main, HEROES[k].dark, HEROES[k].glow]) expect(c, k).toMatch(/^#[0-9a-f]{6}$/i)
    }
    expect(heroKinds({ red: 'cat', blue: 'panda' })).toEqual(['cat', 'panda'])
    expect(heroKinds({ red: 'bear' })).toEqual(['bear', 'robot'])
    expect(heroKinds(undefined)).toEqual(['robot', 'robot'])
    expect(heroOf({ red: 'pig' }, 'red')).toBe('pig')
    expect(heroOf({ red: 'pig' }, 'blue')).toBe('robot')
    expect(DUEL_TEAM.red.main).not.toBe(DUEL_TEAM.blue.main)
  })

  it('每个英雄的称号、大招名中英文都有，中文的有逐字对齐的拼音；HUD 与选英雄的词条齐全', () => {
    const keys = [
      ...HERO_KINDS.flatMap((k) => [heroTitleKey(k), ultKey(k)]),
      ...['hp', 'energy', 'combo', 'ult', 'pick', 'random', 'rival', 'fight', 'tip', 'ai.desc', 'duo.desc', 'online.desc'].map((k) => `battle.duel.${k}`),
      'skin.duel',
      'boss.tab.duel',
      ruleKey(DUEL_SKIN),
      finishKey(DUEL_SKIN),
    ]
    for (const k of keys) {
      const zh = SHELL_ZH[k]
      expect(zh, k).toBeTruthy()
      expect(SHELL_EN[k], k).toBeTruthy()
      expect(SHELL_EN[k], k).not.toMatch(/[一-鿿]/)
      const hanzi = (String(zh).match(/[一-鿿]/g) ?? []).length
      expect((SHELL_PINYIN[k] ?? '').split(/\s+/).filter(Boolean), k).toHaveLength(hanzi)
    }
    expect(new Set(HERO_KINDS.map((k) => SHELL_ZH[heroTitleKey(k)])).size).toBe(7)
    expect(new Set(HERO_KINDS.map((k) => SHELL_ZH[ultKey(k)])).size).toBe(7)
  })
})

describe('英雄对决 · 登记（B74 / B81）', () => {
  it('皮肤 duel 找得到，但不在按章节轮换的那一排里：章节排不到它，游戏数不变', () => {
    expect(skinById(DUEL_SKIN)).toBe(FEATURED_SKINS[0])
    expect(skinById(DUEL_SKIN)).toMatchObject({ id: 'duel', slot: 'stage', kind: 'consume' })
    expect(SKINS.map((s) => s.id)).not.toContain(DUEL_SKIN)
    expect(SKINS).toHaveLength(21)
    expect(isDuel('duel')).toBe(true)
    expect(isDuel('race')).toBe(false)
    expect(isDuel(undefined)).toBe(false)
    // 一年级上、下册每个知识点排到的都不是它
    const kps = [...volumeKps('s1-04-simple-addsub'), ...volumeKps('s2-03-tens-addsub')]
    expect(kps.length).toBeGreaterThan(25)
    for (const kp of kps) expect(chapterSkin(kp.id)).not.toBe(DUEL_SKIN)
  })

  it('下一章：英雄对决接着是英雄对决，别的游戏照旧按章节排', () => {
    const kp = 's1-05-carry-add'
    expect(nextSkin(DUEL_SKIN, kp)).toBe(DUEL_SKIN)
    expect(nextSkin('race', kp)).toBe(chapterSkin(kp))
    expect(nextSkin(undefined, kp)).toBe(chapterSkin(kp))
  })

  it('加载器出游戏模块；声音一整套（出招、大招、答错、开打、按键、胜利）与自己的背景乐、角色台词', async () => {
    const factory = await skinById(DUEL_SKIN)!.game()
    expect(factory().meta.id).toBe(DUEL_SKIN)
    const sounds = skinSfx(DUEL_SKIN, 'consume')
    expect(sounds).toMatchObject({ score: ['zap'], ult: ['ultra'], wrong: ['pff'], go: ['gong'], key: ['charge'] })
    expect(sounds.win.length).toBeGreaterThan(0)
    expect(sounds.streak).toContain('sparkle')
    // 别的游戏没有大招的声音
    for (const s of SKINS) expect(skinSfx(s.id, s.kind).ult, s.id).toBeUndefined()
    expect(TUNES.duel).toBeDefined()
    expect(tuneOf(DUEL_SKIN)).toBe(TUNES.duel)
    expect(TUNES.duel!.scale).toBe('minor')
    const heads = new Set(Object.entries(TUNES).filter(([id]) => id !== 'duel').map(([, t]) => JSON.stringify([t.key, t.melody])))
    expect(heads.has(JSON.stringify([TUNES.duel!.key, TUNES.duel!.melody]))).toBe(false)
    expect(CHARACTERS.duel).toEqual({ red: 'hero', blue: 'hero' })
  })
})
