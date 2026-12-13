import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('../theme.css', import.meta.url), 'utf8')

describe('英雄对决：深色主题样式（B79）', () => {
  it('每条规则都以 .arena.theme-duel 开头——这是全局样式，不能漏到别的游戏的竞技场上', () => {
    const plain = css.replace(/\/\*[\s\S]*?\*\//g, '')
    // 去掉 @keyframes 整块（里面的 from / to / 百分比不是选择器）
    const flat = plain.replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '')
    const selectors = [...flat.matchAll(/([^{}]+)\{/g)].map((m) => m[1]!.trim()).filter((s) => s && !s.startsWith('@'))
    expect(selectors.length).toBeGreaterThan(40)
    for (const group of selectors) for (const sel of group.split(',')) expect(sel.trim(), sel).toMatch(/^\.arena\.theme-duel/)
  })

  it('题干仍是一张浅色的卡、深色底上的注音跟着字的颜色走；舞台的高度是一个变量，紧凑版另给', () => {
    expect(css).toMatch(/--duel-stage-h:/)
    expect(css).toMatch(/\.arena\.theme-duel\.compact \{[^}]*--duel-stage-h:/)
    expect(css).toMatch(/--c-text: currentColor/)
    expect(css).toMatch(/\.arena\.theme-duel \.row \.q\b/)
  })
})
