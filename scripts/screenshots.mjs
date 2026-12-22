/**
 * README 用的预览图：用无头 Chrome（CDP）截到 screenshots/——iPhone 竖屏（390×844 @2x，触屏）：首页、地图、练习 × 2、「怎么练」、帮助页、
 * 学习活动 × 3（地图里的配套活动、一个活动、活动乐园）；
 * 手机横屏（852×393 @3x）：打机器人的竞技场；iPad 横屏（1024×768 @2x）：开局规则句、两人一台的竞技场。
 * 用法：npm run dev 后执行 `npm run screenshots`（环境变量 BASE_URL、CHROME 可改）。
 * 安装提示条不进预览图：预先把静默期写成永久；对战的小动物预先定死（没选的每次打开随机，截出来会不一样）。
 * 练习页的题是随机的：带 kp + seed 的截图预先把这一轮的 seed 写进本地存储，进页面就是那道代表题（每次截出来一样）。
 * 安装对话框（PWA 清单的 screenshots）用的是其中两张：截到了就同时复制一份到 public/screenshots/（尺寸写在 vite.config.ts 里，别改大小）。
 */

import { spawn } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CH = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = (process.env.BASE_URL || "http://localhost:5173").replace(/\/+$/, "");
const [W, H, SCALE] = [390, 844, 2];
const outDir = new URL("../screenshots", import.meta.url).pathname;
mkdirSync(outDir, { recursive: true });
/** 安装对话框用的截图（vite.config.ts 的 manifest.screenshots）：与 README 同一张，复制过去免得两边不一样 */
const installDir = new URL("../public/screenshots", import.meta.url).pathname;
const INSTALL_SHOTS = ["home", "battle-ipad"];
const profile = mkdtempSync(join(tmpdir(), "screenshots-"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 名字不填（= 小动物的名字）、小动物定死：没自定义的名字与小动物每次打开随机（B17），截图要一样
const BATTLE_PREFS = JSON.stringify({ v: 2, names: { me: "", left: "", right: "" }, avatars: { me: "rabbit", right: "cat" }, aiLevel: "mid" });
// 竞技场的题也是随机的：开打后把每个选手的 seed / index 换成固定的（题目流第 0 题），再摆一个中局比分——每次截出来一样
// 每个新文档都跑：只压掉安装提示条；对战偏好在每张截图导航前写（写在这里会把练习页那一轮的覆盖冲掉）
const INIT = `try{localStorage.setItem('tongbulian:install','{"until":9007199254740991}')}catch(e){}`;
const SHOTS = [
  {
    "name": "home",
    "path": "#/"
  },
  {
    "name": "map",
    "path": "#/s/math/g/g1"
  },
  {
    "name": "practice",
    "path": "#/s/math/g/g1/practice/s1-05-carry-add",
    "kp": "s1-05-carry-add",
    "seed": 2
  },
  {
    "name": "clock",
    "path": "#/s/math/g/g2/practice/m2s2-01-clock-hour",
    "kp": "m2s2-01-clock-hour",
    "seed": 1
  },
  {
    "name": "battle",
    "path": "#/battle/local/s1-05-carry-add?mode=ai&skin=race",
    "w": 852,
    "h": 393,
    "scale": 3,
    "load": 1500,
    "steps": [
      { "eval": "window.__battle.beginPlay()", "after": 400 },
      { "eval": "window.__battle.state = { ...window.__battle.state, players: window.__battle.state.players.map((p) => ({ ...p, seed: p.team === 'red' ? 8 : 15, index: 0 })), score: { red: 5, blue: 3 }, lastPoint: 'red', leading: 'red' }", "after": 1200 }
    ]
  },
  {
    "name": "battle-setup",
    "path": "#/battle/new/s1-05-carry-add"
  },
  {
    "name": "battle-rule",
    "path": "#/battle/local/s1-05-carry-add?mode=ai&skin=rocket",
    "w": 1024,
    "h": 768,
    "scale": 2,
    "load": 1300
  },
  {
    "name": "battle-ipad",
    "path": "#/battle/local/s1-05-carry-add?mode=duo&skin=tower",
    "w": 1024,
    "h": 768,
    "scale": 2,
    "load": 1500,
    "steps": [
      { "eval": "window.__battle.beginPlay()", "after": 400 },
      { "eval": "window.__battle.state = { ...window.__battle.state, players: window.__battle.state.players.map((p) => ({ ...p, seed: p.team === 'red' ? 2 : 21, index: 0 })), score: { red: 5, blue: 3 }, lastPoint: 'red', leading: 'red' }", "after": 1400 }
    ]
  },
  {
    "name": "help",
    "path": "#/help"
  },
  {
    "name": "play-map",
    "path": "#/s/math/g/g1?sem=2",
    "played": ["m058"],
    "steps": [{ "eval": "document.querySelector('[data-play=\"m058\"]').closest('.unit').scrollIntoView()", "after": 1500 }]
  },
  {
    "name": "play-money",
    "path": "#/play/m058?kp=s2-07-money",
    "load": 5000
  },
  {
    "name": "play-park",
    "path": "#/play",
    "played": ["m108", "m063"]
  }
];

const port = 9700 + Math.floor(Math.random() * 200);
const chrome = spawn(CH, [`--remote-debugging-port=${port}`, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required", `--window-size=${W},${H}`, "--no-first-run", `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
async function json(u) { for (let i = 0; i < 40; i++) { try { return await (await fetch(u)).json(); } catch { await sleep(250); } } throw new Error("chrome not ready"); }
const targets = await json(`http://127.0.0.1:${port}/json`);
const page = targets.find((t) => t.type === "page") ?? targets[0];
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); setTimeout(() => { if (pending.has(i)) { pending.delete(i); console.log("TIMEOUT " + method); r({ result: {} }); } }, 20000); });
const ev = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;
async function tap(sel) {
  const c = await ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;const b=e.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]})()`);
  if (!c) throw new Error("找不到 " + sel);
  await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: c[0], y: c[1] }] });
  await sleep(60);
  await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}
await send("Page.enable"); await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: SCALE, mobile: true });
await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
await send("Page.addScriptToEvaluateOnNewDocument", { source: INIT });
// 只截几张：npm run screenshots -- map battle-setup（不带参数就全截）
const only = process.argv.slice(2);
const wanted = only.length ? SHOTS.filter((s) => only.includes(s.name)) : SHOTS;
if (only.length && wanted.length !== only.length) throw new Error("没有这张截图：" + only.filter((n) => !SHOTS.some((s) => s.name === n)).join(" "));
try {
  // 先开一次站点：本地存储只能在同源页面上写，about:blank 上写不进去（只截一张时第一张也要有偏好）
  await send("Page.navigate", { url: BASE + "/" });
  await sleep(1000);
  for (const s of wanted) {
    // 每张可以指定自己的尺寸（对战竞技场要横屏）
    const [w, h, scale] = [s.w ?? W, s.h ?? H, s.scale ?? SCALE];
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: scale, mobile: true, screenOrientation: { type: w > h ? "landscapePrimary" : "portraitPrimary", angle: w > h ? 90 : 0 } });
    // 练习页：这一轮的 seed 预先写进本地存储，进页面就是那道代表题（题目流第 0 题 = 练习页同 seed 的第 1 题）
    // played：先打开过的学习活动，卡片上有小勾
    const saved = { version: 3, progress: { completed: {}, rounds: s.kp ? { [s.kp]: { seed: s.seed, results: [] } } : {}, played: Object.fromEntries((s.played ?? []).map((id) => [id, true])) }, settings: { soundEnabled: true, lang: "zh" } };
    const round = s.kp || s.played ? JSON.stringify(saved) : null;
    const wrote = await ev(`try{localStorage.setItem('tongbulian:battle', ${JSON.stringify(BATTLE_PREFS)});${round ? `localStorage.setItem('tongbulian:v1', ${JSON.stringify(round)});` : ""}'ok'}catch(e){'blank'}`);
    if (wrote !== "ok") throw new Error("写不进本地存储：" + s.name);
    // 先去 about:blank 再进目标页：hash 路由只换 # 不会重新加载，上一张的比赛状态会留在内存里（撞过：截出来还是上一局）
    await send("Page.navigate", { url: "about:blank" });
    await sleep(200);
    await send("Page.navigate", { url: BASE + "/" + s.path });
    await sleep(s.load ?? 2500);
    for (const st of s.steps ?? []) {
      if (st.wait) { await sleep(st.wait); continue; }
      if (st.eval) await ev(st.eval);
      else if (st.tap) await tap(st.tap);
      await sleep(st.after ?? 900);
    }
    const shot = await send("Page.captureScreenshot", { format: "png" });
    if (!shot.result?.data) throw new Error("截图失败：" + s.name);
    writeFileSync(`${outDir}/${s.name}.png`, Buffer.from(shot.result.data, "base64"));
    if (INSTALL_SHOTS.includes(s.name)) copyFileSync(`${outDir}/${s.name}.png`, `${installDir}/${s.name}.png`);
    console.log("✓", s.name);
  }
} finally {
  ws.close();
  await new Promise((r) => { chrome.once("exit", r); chrome.kill(); });
  rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
}
