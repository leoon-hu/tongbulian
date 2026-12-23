// 学习活动（需求 §13）：把原始活动包整理成 public/play/（npm run play）。
//   public/play/<id>/            每个活动一个目录，原样的网页、脚本、图片、录音；
//   public/play/covers/<id>.webp 封面；public/play/activity.css、bridge.js 来自 scripts/play/。
// 做的事：只取 src/content/play/activities.ts 里列着的活动；把包里合并存放的重复素材还原到各活动自己的目录；
// 换上本站的公共样式、阅读和工具类页面的主色换成学科色（scripts/play/recolor.mjs）、换上声音桥接、名字和图标；
// 去掉活动里的锁关、改掉超出课本的题型（scripts/play/patches.mjs）；个别图换成自己画的（scripts/play/art/，见下面的 ART）。public/play/ 进仓库、不手改，改样式和内容都改 scripts/play/ 再跑一遍。
// 原始活动包不在仓库里（默认在 tbl/，或用 PLAY_SRC 指定）；只改了公共样式 / 桥接时没有它也行：--shell。
import { constants, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { basename, dirname, extname, join } from 'node:path'
import { ACTIVITIES } from '../src/content/play/activities.ts'
import { checkPatches, patch } from './play/patches.mjs'
import { ACCENT_HUES, recolor } from './play/recolor.mjs'

const SRC = process.env.PLAY_SRC || 'tbl'
const OUT = 'public/play'
const NAME = '同步练'
const shell = ['activity.css', 'bridge.js']
/** 换成自己画的图：活动 id → 原来的文件 → scripts/play/art/ 里的那张（c024.html 是画它们的网页） */
const ART = { c024: { 'assets/i-ddcc6689ca.webp': 'c024-landscape.webp', 'assets/i-8b0237a4a4.webp': 'c024-portrait.webp' } }
const hash = (file) => createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8)

const put = (from, to) => {
  mkdirSync(dirname(to), { recursive: true })
  copyFileSync(from, to, constants.COPYFILE_FICLONE)
}
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))

/** 公共样式与桥接带内容哈希，改了之后老设备也会取新的 */
const linkShell = (html) =>
  html
    .replace(/(["'])\.\.\/activity\.css(?:\?v=\w+)?\1/, `$1../activity.css?v=${hash('scripts/play/activity.css')}$1`)
    .replace(/(["'])\.\.\/bridge\.js(?:\?v=\w+)?\1/, `$1../bridge.js?v=${hash('scripts/play/bridge.js')}$1`)

if (process.argv.includes('--shell')) {
  for (const f of shell) put(`scripts/play/${f}`, join(OUT, f))
  for (const f of walk(OUT)) if (f.endsWith('.html')) writeFileSync(f, linkShell(readFileSync(f, 'utf8')))
  console.log('学习活动：公共样式与桥接已更新')
  process.exit(0)
}
if (!existsSync(join(SRC, 'parkdata.js'))) throw new Error(`没有原始活动包 ${SRC}/（只更新公共样式用 npm run play -- --shell）`)

const window = {}
new Function('window', readFileSync(join(SRC, 'parkdata.js'), 'utf8'))(window)
const pageOf = new Map(window.parkData.idx.map(([id, , , url]) => [id, url]))

/** 原路径 → 合并存放的那份素材 */
const shared = new Map()
for (const [file, uses] of Object.entries(JSON.parse(readFileSync(join(SRC, 'shared/manifest.json'), 'utf8'))))
  for (const use of uses) shared.set(use, join(SRC, 'shared', file))

// 分级阅读的六个年级（c093–c098）是同一个目录里的 1.html … 6.html，合用一份代码：放在 c093/ 下
const READERS = /^c09[3-8]$/

const icon = readFileSync('public/favicon.svg', 'utf8').trim()
const iconBox = icon.match(/viewBox="[^"]+"/)[0]
const iconBody = icon.replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/\s*\n\s*/g, '')

/** 原来的牌子（名字与绿色字母图标）换成本站的 */
function rebrand(text) {
  return text
    .replace(/<svg\b((?:(?!<\/svg)[^>])*)>(?:(?!<\/svg)[\s\S])*?#1c8c74(?:(?!<\/svg)[\s\S])*?<\/svg/g, (_, attrs) => `<svg${attrs.replace(/viewBox="[^"]+"/, iconBox)}>${iconBody}</svg`)
    .replace(/(["'`])TongBuLian(?=[.:"'])(?=\1|[.:])/g, '$1play')
    .replace(/TongBuLian/g, NAME)
}

/** 配哪个学科的颜色：看它先挂在哪门课上（编号的 m / c 只是原来的分类，有几个对不上） */
const coverDir = (id) => (id.startsWith('m') ? 'math' : 'chinese')
function subjectOf(id) {
  const { for: at, see } = ACTIVITIES.find((x) => x.id === id)
  const [first = id] = [...at, ...see]
  return { c: 'chinese', e: 'english', d: 'morality' }[first.replace('morality', 'd')[0]] ?? 'math'
}

/** 有几个活动直接用别的活动目录里的图和录音（../14/art/…）：目录改了名，跟着改 */
function relink(text, id) {
  return text.replace(/\.\.\/(\d{1,3})\//g, (_, n) => {
    const target = id[0] + n.padStart(3, '0')
    if (!ACTIVITIES.some((x) => x.id === target)) throw new Error(`${id} 用到了没导入的 ${target}`)
    return `../${target}/`
  })
}

function convertPage(html, id) {
  const park = ACTIVITIES.find((x) => x.id === id)?.park
  return linkShell(
    rebrand(html)
      .replace(/<html ([^>]*?) data-palette="\w+"/, `<html $1${park ? '' : ` data-subject="${subjectOf(id)}"`}`)
      .replace('href="../../activity.css"', 'href="../activity.css"')
      .replace(/(<meta charset="utf-8"\s*\/?>)/i, '$1\n    <meta name="robots" content="noindex" />\n    <script src="../bridge.js"></script>'),
  )
}

rmSync(OUT, { recursive: true, force: true })
for (const f of shell) put(`scripts/play/${f}`, join(OUT, f))

let files = 0
let bytes = 0
const done = new Set()
for (const { id } of ACTIVITIES) {
  const page = pageOf.get(id)
  if (!page) throw new Error(`原始活动包里没有 ${id}`)
  put(join(SRC, coverDir(id), 'covers', `${id}.webp`), join(OUT, 'covers', `${id}.webp`))
  const from = dirname(page)
  if (done.has(from)) continue
  done.add(from)
  const to = join(OUT, READERS.test(id) ? 'c093' : id)
  const own = new Map(walk(join(SRC, from)).map((f) => [f.slice(join(SRC, from).length + 1), f]))
  for (const [use, file] of shared) if (use.startsWith(from + '/')) own.set(use.slice(from.length + 1), file)
  // 换图：文件名带新内容的哈希，老设备不会接着用缓存里的旧图
  const swaps = Object.entries(ART[id] ?? {}).map(([rel, art]) => {
    if (!own.delete(rel)) throw new Error(`${id} 里没有要换掉的 ${rel}`)
    const name = `i-${hash(`scripts/play/art/${art}`)}${extname(art)}`
    own.set(join(dirname(rel), name), `scripts/play/art/${art}`)
    return [basename(rel), name]
  })
  const swap = (text) => swaps.reduce((t, [a, b]) => t.replaceAll(a, b), text)
  for (const [rel, file] of own) {
    if (rel.endsWith('.DS_Store')) continue
    const dest = join(to, rel)
    if (rel.endsWith('.html') && !rel.includes('/')) {
      mkdirSync(dirname(dest), { recursive: true })
      writeFileSync(dest, convertPage(swap(patch(readFileSync(file, 'utf8'), id)), READERS.test(id) ? `c09${2 + Number(rel[0])}` : id))
    } else if (['.js', '.css'].includes(extname(rel))) {
      const text = readFileSync(file, 'utf8')
      const fixed = rel.endsWith('.js') ? patch(text, id) : id in ACCENT_HUES ? recolor(text, id, subjectOf(id)) : text
      const next = relink(rebrand(swap(fixed)), id)
      if (next === text) put(file, dest)
      else {
        mkdirSync(dirname(dest), { recursive: true })
        writeFileSync(dest, next)
      }
    } else if (/(mark|logo)\.svg$/.test(rel) && readFileSync(file, 'utf8').includes('#1c8c74')) put('public/favicon.svg', dest)
    else put(file, dest)
    files++
    bytes += statSync(dest).size
  }
}
checkPatches()
console.log(`学习活动：${ACTIVITIES.length} 个、${files} 个文件、${Math.round(bytes / 1048576)} MB → ${OUT}/`)
