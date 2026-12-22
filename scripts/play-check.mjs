// 学习活动的真浏览器核对（需求 §13，npm run play:check）：先 npm run dev（或 BASE_URL 指到别的地址）。
//   默认        每个活动从站内的活动页打开一遍：有没有取不到的文件、脚本报错、切不到年级；
//   -- --grades 有年级开关的活动六个年级（上下册交替）都打开一遍，看切年级的步骤走没走完；
//   -- <id…>    只查这几个；加 --shots <目录> 顺便截图，--size 390x844 换屏幕大小（顺便查横向有没有撑出去）。
import { mkdirSync } from 'node:fs'
import { ACTIVITIES } from '../src/content/play/activities.ts'
import { launchChrome, sleep, waitForServer } from './lib/headless.mjs'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:5173'
const args = process.argv.slice(2)
const shotsAt = args.indexOf('--shots')
const shots = shotsAt >= 0 ? args[shotsAt + 1] : ''
const grades = args.includes('--grades')
const sizeAt = args.indexOf('--size')
const [W, H] = (sizeAt >= 0 ? args[sizeAt + 1] : '1024x768').split('x').map(Number)
const only = args.filter((a) => /^[mc]\d{3}$/.test(a))
if (shots) mkdirSync(shots, { recursive: true })

// 每个活动挑一个会带着打开的地方：挂着的知识点 / 单元所在的册 / 课程
const from = (x, g = 0) => {
  const at = [...x.for, ...x.see]
  if (g) return `?course=${/^c/.test(at[0]) ? 'chinese' : 'math'}-g${g}&sem=${2 - (g % 2)}`
  const kp = at.find((s) => /^\w+-\d\d-/.test(s))
  if (kp) return `?kp=${kp}`
  const vol = at.find((s) => /^[a-z]+-g\d(\/\d)?$/.test(s))
  return vol ? `?course=${vol.split('/')[0]}&sem=${vol.split('/')[1] ?? 1}` : ''
}
let jobs = ACTIVITIES.filter((x) => !only.length || only.includes(x.id)).map((x) => ({ x, name: x.id, path: `/play/${x.id}${from(x)}` }))
if (grades) {
  const { LAUNCHABLE } = await import('../src/content/play/launch.ts')
  jobs = jobs.filter(({ x }) => LAUNCHABLE.includes(x.id) && !['c051', 'c084'].includes(x.id)).flatMap(({ x }) => [1, 2, 3, 4, 5, 6].map((g) => ({ x, name: `${x.id}-g${g}`, path: `/play/${x.id}${from(x, g)}` })))
}

await waitForServer(BASE)
const PROBE = `(() => {
  const root = document.querySelector('.play'), f = root?.querySelector('iframe'), w = f?.contentWindow
  if (!w || !w.document?.body) return null
  const files = w.performance.getEntriesByType('resource').filter((e) => e.responseStatus >= 400).map((e) => e.name.replace(/^.*\\/play\\//, ''))
  return { launched: root.dataset.launched, covered: !!root.querySelector('.cover'), files, errors: w.__errors ?? [], broken: [...w.document.images].filter((i) => i.complete && !i.naturalWidth && !/^data:,?$/.test(i.getAttribute('src') ?? 'data:')).map((i) => i.getAttribute('src')).slice(0, 3), wide: w.document.documentElement.scrollWidth - w.innerWidth, text: w.document.body.innerText.length }
})()`
let next = 0
const bad = []
const t0 = Date.now()
await Promise.all(
  Array.from({ length: 10 }, async (_, k) => {
    const b = await launchChrome({ width: W, height: H, port: 9500 + k })
    try {
      await b.send('Page.addScriptToEvaluateOnNewDocument', {
        source: `window.__errors = []; addEventListener('error', (e) => e.message && window.__errors.push(e.message)); addEventListener('unhandledrejection', (e) => window.__errors.push('promise: ' + (e.reason?.message ?? e.reason)));`,
      })
      await b.device(W, H, 1, W < 900)
      while (next < jobs.length) {
        const { name, path } = jobs[next++]
        await b.navigate('about:blank', 20)
        await b.navigate(`${BASE}/#${path}`, 500)
        let r = null
        for (let i = 0; i < 30; i++) {
          r = await b.ev(PROBE)
          if (r && !r.covered && r.launched) break
          await sleep(250)
        }
        await sleep(500)
        r = await b.ev(PROBE)
        const why = !r ? ['没打开'] : [...r.files.map((f) => `取不到 ${f}`), ...r.errors.map((e) => `报错 ${e}`), ...r.broken.map((s) => `图没出来 ${s}`), ...(r.launched !== 'ok' && r.launched !== 'none' ? [`切年级停在第 ${r.launched} 步`] : []), ...(r.text < 5 ? ['页面是空的'] : []), ...(r.wide > 2 ? [`横向撑出去 ${r.wide}px`] : [])]
        if (why.length) bad.push(`${name}  ${[...new Set(why)].join('；')}`)
        if (shots) await b.capture(`${shots}/${name}.png`)
      }
    } finally {
      await b.close()
    }
  }),
)
bad.sort().forEach((s) => console.log('✗ ' + s))
console.log(`${jobs.length} 次打开，${bad.length} 处不对，用时 ${Math.round((Date.now() - t0) / 1000)} 秒`)
process.exit(bad.length ? 1 : 0)
