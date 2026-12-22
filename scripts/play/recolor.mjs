// 学习活动里的阅读页、练习页、工具页（需求 P6）：原来各有各的主色（绿、蓝、紫），导入时整套换到学科色——
// 深浅不变，只转色相，所以按钮、页签、浅底、描边一起变，不会剩下绿底红字。插画、游戏画面、写在脚本里的颜色不动。
// 三种例外：判对 / 完成的样式保持原来的绿；答案选项的选中态用蓝（语文的学科色是红，选中了像答错）；接近黑的字换成本站的墨蓝。

/** 活动 → 它原来主色的色相（度） */
export const ACCENT_HUES = {
  c002: 160, c009: 171, c012: 175, c014: 162, c017: 168, c022: 163, c027: 217, c044: 162, c051: 166, c054: 163, c057: 164, c058: 164, c067: 164,
  c069: 162, c074: 178, c075: 165, c076: 220, c079: 174, c084: 165, c085: 222, c086: 220, c093: 155,
  m024: 217, m025: 249, m029: 156, m033: 169, m036: 221, m038: 250, m043: 221, m049: 169, m062: 168, m076: 177, m078: 171, m085: 160, m086: 219,
  m102: 214, m116: 226, m124: 253, m135: 173, m136: 225, m137: 222,
}
const TARGET = { math: 26, chinese: 2, english: 211, morality: 155 }
const INK = 213
const PICKED = 211
const NEAR = 24
const RIGHT = /correct|right|good|\bok\b|\bwon\b|\bwin\b|pass|\byes\b|done|success|solved|finish/i
const CHOICE = /choice|option|answer|\bopts?\b/i

const rgbToHsl = (r, g, b) => {
  ;[r, g, b] = [r / 255, g / 255, b / 255]
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const d = max - min
  if (!d) return [0, 0, l]
  const s = d / (1 - Math.abs(2 * l - 1))
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, s, l]
}
const hslToRgb = (h, s, l) => {
  const f = (n) => {
    const k = (n + h / 30) % 12
    return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))))
  }
  return [f(0), f(8), f(4)]
}
/** 同样的亮度下暖色看着更暗：深色提到学科色的深档（themes.css 的 --c-primary-dark 上下），语文的红收一点饱和度 */
const tone = (to, s, l) => {
  if (to === TARGET.chinese) return [Math.min(s * 0.8, l < 0.7 ? 0.64 : 1), l < 0.45 ? 0.38 + l * 0.18 : l]
  if (to === TARGET.math) return [s, l < 0.4 ? 0.28 + l * 0.22 : l]
  return [s, l]
}
const COLOR = /#[0-9a-fA-F]{3,8}\b|rgba?\(\s*\d+[\s,]+\d+[\s,]+\d+(?=[\s,/)])/g

const hexHsl = (hex) => {
  let h = hex.slice(1)
  if (h.length < 5) h = [...h].map((c) => c + c).join('')
  return rgbToHsl(...[0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)))
}
const isAccentText = (hex, from) => {
  const [h, s, l] = hexHsl(hex)
  return s > 0.4 && l > 0.2 && l < 0.62 && Math.abs(((h - from + 540) % 360) - 180) <= NEAR
}

function shift(color, from, to) {
  let rgb
  let tail = ''
  if (color[0] === '#') {
    let h = color.slice(1)
    if (![3, 4, 6, 8].includes(h.length)) return color
    if (h.length < 5) h = [...h].map((c) => c + c).join('')
    rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
    tail = h.slice(6)
  } else rgb = color.match(/\d+/g).slice(0, 3).map(Number)
  const [h, s, l] = rgbToHsl(...rgb)
  const off = Math.abs(((h - from + 540) % 360) - 180)
  if (s < 0.08 || off > NEAR) return color
  const out = l < 0.24 && s < 0.5 ? hslToRgb(INK, 0.38, l) : hslToRgb(to, ...tone(to, s, l))
  return color[0] === '#' ? '#' + out.map((v) => v.toString(16).padStart(2, '0')).join('') + tail : color.replace(/\d+[\s,]+\d+[\s,]+\d+/, out.join(', '))
}

/** 按最外层的逗号拆选择器（:is() 里的不拆） */
const topLevel = (sel) => {
  const out = ['']
  let depth = 0
  for (const c of sel) {
    if (c === '(') depth++
    if (c === ')') depth--
    if (c === ',' && !depth) out.push('')
    else out[out.length - 1] += c
  }
  return out
}

export function recolor(css, id, subject) {
  const from = ACCENT_HUES[id]
  if (from === undefined) return css
  const vars = new Map([...css.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\s*(?=[;}])/g)].map((m) => [m[1], m[2]]))
  return css.replace(/([^{}]*)\{([^{}]*)\}/g, (_, selector, body) => {
    const sel = selector.replace(/\/\*[\s\S]*?\*\//g, '')
    // 「选中」和「答对」写在同一条规则里的拆成两条，各走各的颜色
    const parts = topLevel(sel)
    const right = parts.filter((s) => RIGHT.test(s))
    if (right.length && right.length < parts.length) return rule(right.join(','), body) + rule(parts.filter((s) => !right.includes(s)).join(','), body)
    return rule(selector, body)
  })
  function rule(selector, body) {
    const sel = selector.replace(/\/\*[\s\S]*?\*\//g, '')
    const keep = RIGHT.test(sel)
    const to = CHOICE.test(sel) ? PICKED : TARGET[subject]
    // 例外的规则里引用了会被换掉的变量：换成写死的颜色
    if (keep || to === PICKED) body = body.replace(/var\((--[\w-]+)\)/g, (v, name) => (vars.has(name) && shift(vars.get(name), from, to) !== vars.get(name) ? vars.get(name) : v))
    // 主色写的小字用深一档的学科色，不然橙字在白底上看不清
    else body = body.replace(/((?:^|[;\s])color\s*:\s*)(#[0-9a-fA-F]{3,8}\b|var\((--[\w-]+)\))/g, (all, head, value, name) => {
      const hex = name ? vars.get(name) : value
      return hex && isAccentText(hex, from) ? `${head}var(--tbl-base)` : all
    })
    return `${selector}{${keep ? body : body.replace(COLOR, (c) => shift(c, from, to))}}`
  }
}
