// 学习活动里不计时（需求 P10）：限时玩法、用时、最快都去掉了，介绍里也不再提；新加的活动带了限时会在这里报出来
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
// @ts-expect-error 导入脚本是没有类型的 .mjs
import { TIME_PATCHES } from '../../../../scripts/play/patches-time.mjs'

const ROOT = join(__dirname, '../../../../public/play')
const TIMED = /限时(?:赛|挑战|冲刺|出警|练习|实战)|\d+ ?秒(?:挑战|赛|限时)|本关用时|最快纪录/

describe('学习活动不计时（P10）', () => {
  it('活动的脚本和网页里有限时字样的，都在改过的清单里（入口已经去掉，剩下的是走不到的旧代码）', () => {
    const hit = readdirSync(ROOT, { withFileTypes: true })
      .filter((d) => d.isDirectory() && /^[cm]\d{3}$/.test(d.name))
      .filter((d) =>
        readdirSync(join(ROOT, d.name), { recursive: true, encoding: 'utf8' })
          .filter((f) => /\.(?:js|html)$/.test(f))
          .some((f) => TIMED.test(readFileSync(join(ROOT, d.name, f), 'utf8'))),
      )
      .map((d) => d.name)
    expect(hit.filter((id) => !(id in TIME_PATCHES))).toEqual([])
  })

  it('网页的标题、描述和活动介绍里都不写限时', () => {
    for (const id of Object.keys(TIME_PATCHES)) {
      const head = readFileSync(join(ROOT, id, 'index.html'), 'utf8').split('</head>')[0]!
      expect(head, id).not.toMatch(/限时|计时|用时|\d+ ?秒/)
    }
    const intro = readFileSync(join(__dirname, '../../../seo/play.ts'), 'utf8')
    expect(intro.match(TIMED)).toBeNull()
  })
})
