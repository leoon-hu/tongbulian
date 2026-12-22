"use strict";

(() => {
  const u = [
      ["zhi", "zhī", "蜘蛛", "zhī zhū", 0, "75c6eabac3", "b6b40764f3"],
      ["chi", "chì", "翅膀", "chì bǎng", 0, "8fb850d36d", "da2b90afa5"],
      ["shi", "shī", "狮子", "shī zi", 0, "ce03fd0b8a", "77a7096e82"],
      ["ri", "rì", "日出", "rì chū", 0, "4560e58125", "5b4e5ab3ef"],
      ["zi", "zì", "字典", "zì diǎn", 0, "09cd89acdc", "0585fb0ea7"],
      ["ci", "cì", "刺猬", "cì wei", 0, "f915ba9bc1", "77577f9a7f"],
      ["si", "sī", "丝瓜", "sī guā", 0, "303a44b2ae", "25e6174ece"],
      ["yi", "yī", "衣服", "yī fu", 0, "e43b7cbe2c", "e7fcb6edca"],
      ["wu", "wū", "乌龟", "wū guī", 0, "411f90cd5a", "1094ca8e09"],
      ["yu", "yǔ", "雨伞", "yǔ sǎn", 0, "ee31305eee", "85dfec373b"],
      ["ye", "yè", "叶子", "yè zi", 0, "bf98db9656", "8421046f12"],
      ["yue", "yuè", "月亮", "yuè liang", 0, "b2cd90eb8c", "b69a93670d"],
      ["yuan", "yuán", "圆球", "yuán qiú", 0, "608b67f1d5", "5658d70e95"],
      ["yin", "yīn", "音符", "yīn fú", 0, "4161d2fcba", "97e59f301f"],
      ["yun", "yún", "白云", "bái yún", 1, "49f0ddbb4d", "6e6ed05f81"],
      ["ying", "yīng", "老鹰", "lǎo yīng", 1, "3f34a12bc6", "e4a375487a"],
      ["zhi", "zhǐ", "纸船", "zhǐ chuán", 0, "ac4664d153", "8568b2cf93"],
      ["chi", "chǐ", "尺子", "chǐ zi", 0, "490660a26c", "0b1ff815c9"],
      ["shi", "shí", "石头", "shí tou", 0, "155cc3918c", "97a029bd98"],
      ["ri", "rì", "日历", "rì lì", 0, "38f5663327", "5b4e5ab3ef"],
      ["zi", "zǐ", "紫花", "zǐ huā", 0, "60da24aaba", "8c3404a5ba"],
      ["ci", "cí", "瓷瓶", "cí píng", 0, "8a2b21fb0a", "aed4c0f785"],
      ["si", "sì", "四叶草", "sì yè cǎo", 0, "ddb48f3d9a", "9cb9a36a09"],
      ["yi", "yǐ", "椅子", "yǐ zi", 0, "3429a63894", "21fab02bb2"],
      ["wu", "wǔ", "舞蹈", "wǔ dǎo", 0, "b90c1cc2ab", "110a73ea10"],
      ["yu", "yǔ", "羽毛", "yǔ máo", 0, "aa044fcf4d", "85dfec373b"],
      ["ye", "yē", "椰子", "yē zi", 0, "ccb014213e", "8ca3c7547f"],
      ["yue", "yuè", "乐器", "yuè qì", 0, "40138843b8", "b69a93670d"],
      ["yuan", "yuǎn", "远山", "yuǎn shān", 0, "e4cca55dbb", "880b59bf13"],
      ["yin", "yín", "银币", "yín bì", 0, "944e0d917b", "4b56dea641"],
      ["yun", "yùn", "运动", "yùn dòng", 0, "c1f012206e", "68bcd102b1"],
      ["ying", "yīng", "樱桃", "yīng táo", 0, "12af081569", "e4a375487a"],
    ],
    be = {
      c0: "img/c0.webp?v=7c97c2ba76",
      c1: "img/c1.webp?v=f70ea7be58",
      c10: "img/c10.webp?v=1f0ca106c7",
      c11: "img/c11.webp?v=587bdcc676",
      c12: "img/c12.webp?v=9a79163889",
      c13: "img/c13.webp?v=4fcd0bd027",
      c14: "img/c14.webp?v=e90cf843c5",
      c15: "img/c15.webp?v=8a0db63695",
      c16: "img/c16.webp?v=3cf4270f10",
      c17: "img/c17.webp?v=c6f22dc14d",
      c18: "img/c18.webp?v=d8cc469de9",
      c19: "img/c19.webp?v=a2a7dad469",
      c2: "img/c2.webp?v=f3c2563ede",
      c20: "img/c20.webp?v=fb2b4cc02a",
      c21: "img/c21.webp?v=32267698e9",
      c22: "img/c22.webp?v=d925f74c39",
      c23: "img/c23.webp?v=d578012f84",
      c24: "img/c24.webp?v=fadf2ac53b",
      c25: "img/c25.webp?v=9ddf951f30",
      c26: "img/c26.webp?v=5c4678441b",
      c27: "img/c27.webp?v=6d6e6d2b8a",
      c28: "img/c28.webp?v=ff3a3e492b",
      c29: "img/c29.webp?v=39d81e10b6",
      c3: "img/c3.webp?v=d3f330bc38",
      c30: "img/c30.webp?v=87609eed9b",
      c31: "img/c31.webp?v=8965dfc126",
      c4: "img/c4.webp?v=784d64b30e",
      c5: "img/c5.webp?v=eb5a2d01f9",
      c6: "img/c6.webp?v=d84212e074",
      c7: "img/c7.webp?v=fca98121de",
      c8: "img/c8.webp?v=db66fe7290",
      c9: "img/c9.webp?v=af189f30cf",
    },
    K = {
      "0585fb0ea7": "audio/0585fb0ea7.mp3?v=0585fb0ea7",
      "09cd89acdc": "audio/09cd89acdc.mp3?v=09cd89acdc",
      "0b1ff815c9": "audio/0b1ff815c9.mp3?v=0b1ff815c9",
      "1094ca8e09": "audio/1094ca8e09.mp3?v=1094ca8e09",
      "110a73ea10": "audio/110a73ea10.mp3?v=110a73ea10",
      "12af081569": "audio/12af081569.mp3?v=12af081569",
      "155cc3918c": "audio/155cc3918c.mp3?v=155cc3918c",
      "21fab02bb2": "audio/21fab02bb2.mp3?v=21fab02bb2",
      "25e6174ece": "audio/25e6174ece.mp3?v=25e6174ece",
      "303a44b2ae": "audio/303a44b2ae.mp3?v=303a44b2ae",
      "3429a63894": "audio/3429a63894.mp3?v=3429a63894",
      "38f5663327": "audio/38f5663327.mp3?v=38f5663327",
      "3f34a12bc6": "audio/3f34a12bc6.mp3?v=3f34a12bc6",
      "40138843b8": "audio/40138843b8.mp3?v=40138843b8",
      "411f90cd5a": "audio/411f90cd5a.mp3?v=411f90cd5a",
      "4161d2fcba": "audio/4161d2fcba.mp3?v=4161d2fcba",
      "4560e58125": "audio/4560e58125.mp3?v=4560e58125",
      "490660a26c": "audio/490660a26c.mp3?v=490660a26c",
      "49f0ddbb4d": "audio/49f0ddbb4d.mp3?v=49f0ddbb4d",
      "4b56dea641": "audio/4b56dea641.mp3?v=4b56dea641",
      "5658d70e95": "audio/5658d70e95.mp3?v=5658d70e95",
      "5b4e5ab3ef": "audio/5b4e5ab3ef.mp3?v=5b4e5ab3ef",
      "608b67f1d5": "audio/608b67f1d5.mp3?v=608b67f1d5",
      "60da24aaba": "audio/60da24aaba.mp3?v=60da24aaba",
      "68bcd102b1": "audio/68bcd102b1.mp3?v=68bcd102b1",
      "6e6ed05f81": "audio/6e6ed05f81.mp3?v=6e6ed05f81",
      "75c6eabac3": "audio/75c6eabac3.mp3?v=75c6eabac3",
      "77577f9a7f": "audio/77577f9a7f.mp3?v=77577f9a7f",
      "77a7096e82": "audio/77a7096e82.mp3?v=77a7096e82",
      "8421046f12": "audio/8421046f12.mp3?v=8421046f12",
      "8568b2cf93": "audio/8568b2cf93.mp3?v=8568b2cf93",
      "85dfec373b": "audio/85dfec373b.mp3?v=85dfec373b",
      "880b59bf13": "audio/880b59bf13.mp3?v=880b59bf13",
      "8a2b21fb0a": "audio/8a2b21fb0a.mp3?v=8a2b21fb0a",
      "8c3404a5ba": "audio/8c3404a5ba.mp3?v=8c3404a5ba",
      "8ca3c7547f": "audio/8ca3c7547f.mp3?v=8ca3c7547f",
      "8fb850d36d": "audio/8fb850d36d.mp3?v=8fb850d36d",
      "944e0d917b": "audio/944e0d917b.mp3?v=944e0d917b",
      "97a029bd98": "audio/97a029bd98.mp3?v=97a029bd98",
      "97e59f301f": "audio/97e59f301f.mp3?v=97e59f301f",
      "9cb9a36a09": "audio/9cb9a36a09.mp3?v=9cb9a36a09",
      aa044fcf4d: "audio/aa044fcf4d.mp3?v=aa044fcf4d",
      ac4664d153: "audio/ac4664d153.mp3?v=ac4664d153",
      aed4c0f785: "audio/aed4c0f785.mp3?v=aed4c0f785",
      b2cd90eb8c: "audio/b2cd90eb8c.mp3?v=b2cd90eb8c",
      b69a93670d: "audio/b69a93670d.mp3?v=b69a93670d",
      b6b40764f3: "audio/b6b40764f3.mp3?v=b6b40764f3",
      b90c1cc2ab: "audio/b90c1cc2ab.mp3?v=b90c1cc2ab",
      bf98db9656: "audio/bf98db9656.mp3?v=bf98db9656",
      c1f012206e: "audio/c1f012206e.mp3?v=c1f012206e",
      ccb014213e: "audio/ccb014213e.mp3?v=ccb014213e",
      ce03fd0b8a: "audio/ce03fd0b8a.mp3?v=ce03fd0b8a",
      crown: "audio/crown.mp3?v=d3e21e3c2a",
      da2b90afa5: "audio/da2b90afa5.mp3?v=da2b90afa5",
      ddb48f3d9a: "audio/ddb48f3d9a.mp3?v=ddb48f3d9a",
      e43b7cbe2c: "audio/e43b7cbe2c.mp3?v=e43b7cbe2c",
      e4a375487a: "audio/e4a375487a.mp3?v=e4a375487a",
      e4cca55dbb: "audio/e4cca55dbb.mp3?v=e4cca55dbb",
      e7fcb6edca: "audio/e7fcb6edca.mp3?v=e7fcb6edca",
      ee31305eee: "audio/ee31305eee.mp3?v=ee31305eee",
      f915ba9bc1: "audio/f915ba9bc1.mp3?v=f915ba9bc1",
      retry: "audio/retry.mp3?v=497d731c86",
      spin: "audio/spin.mp3?v=3116e3d012",
      star: "audio/star.mp3?v=80d27afd0a",
      tap: "audio/tap.mp3?v=39b47d0d69",
    },
    getById = (e) => document.getElementById(e),
    ee = "tbl-" + document.title + "-2",
    E = matchMedia("(prefers-reduced-motion:reduce)"),
    ue = {
      sound: '<path d="M11 3 5 8H2v8h3l6 5z" fill="currentColor"/><path d="M15 8q3 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M11 3 5 8H2v8h3l6 5z" fill="currentColor"/><path d="m15 9 6 6m0-6-6 6"/>',
      help: '<path d="M7 7a5 5 0 1 1 7.2 4.2c-1.6.7-2.2 1.5-2.2 3.1" stroke-width="3.2"/><circle cx="12" cy="19.6" r="1.9" fill="currentColor" stroke="none"/>',
      album:
        '<path d="M4 3h15q2 0 2 2v14H6a2 2 0 1 0 0 4h15M4 4v17" transform="translate(0 -1)"/><path d="m9 9 2.4-.4L13 6l1.3 2.5L17 9l-2 2 .4 2.7L13 12.4l-2.5 1.3L11 11Z" fill="currentColor" stroke-width="1.3"/>',
      book: '<path d="M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14"/><path d="M6 9h2m8 0h2m-12 4h2m8 0h2"/>',
      trophy: '<path d="M6 3h12v6q0 6-6 6T6 9zM6 5H2q0 7 4 7m12-7h4q0 7-4 7m-6 4v4m-5 1h10"/>',
      switch: '<path d="M20 9A8 8 0 0 0 5 8m15-4v5h-5M4 15a8 8 0 0 0 15 1M4 20v-5h5"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      check: '<path d="m4 12 5 5L20 6"/>',
      star: '<path fill="#ffcc28" stroke="#f18e09" stroke-linejoin="round" stroke-width="1.5" d="m12 1.5 3.3 6.6 7.2 1.2-5.2 5.1 1.2 7.3-6.5-3.5-6.5 3.5 1.2-7.3-5.2-5.1 7.2-1.2Z"/>',
      list: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
      pen: '<path d="m15 5 4 4m-16 12 1-5L17 3q1.5-1.5 3.5.5T21 7L8 20z"/>',
      heart: '<path d="M12 21Q2 14 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8Q22 14 12 21Z"/>',
      cross: '<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z" fill="currentColor"/>',
    },
    p = (e) =>
      `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke-width="2.1" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ue[e]}</svg>`,
    j = (e) => {
      let t = e.slice();
      for (let a = t.length - 1; a > 0; a--) {
        let c = Math.floor(Math.random() * (a + 1));
        [t[a], t[c]] = [t[c], t[a]];
      }
      return t;
    };
  let h = true,
    d,
    R,
    Z,
    _ = true;
  try {
    d = JSON.parse(localStorage.getItem(ee));
    h = (d == null ? undefined : d.sound) !== false;
  } catch {}
  function pe(e) {
    try {
      localStorage.setItem(
        ee,
        JSON.stringify({
          ...e,
          sound: h,
        }),
      );
    } catch {
      _ && ((_ = false), x("当前浏览器无法保存进度"));
    }
  }
  const z = new Audio(),
    B = new Audio();
  z.preload = B.preload = "none";
  function x(e) {
    clearTimeout(R);
    getById("notice").textContent = e;
    getById("notice").style.opacity = 1;
    R = setTimeout(() => (getById("notice").style.opacity = 0), 1800);
  }
  function y() {
    z.pause();
    B.pause();
    document.querySelectorAll(".listening").forEach((e) => e.classList.remove("listening"));
  }
  function te(e, t, a) {
    var c;
    if (K[t]) {
      e.pause();
      e.src = K[t];
      e.volume = a;
      try {
        (c = e.play()) == null ||
          c.catch((w) => {
            w.name !== "AbortError" && e === z && (x("请再点一次发音按钮"), y());
          });
      } catch {
        x("音频暂时无法播放");
      }
    }
  }
  function k(e) {
    h && te(B, e, 0.56);
  }
  function F(e, t) {
    y();
    t && t.classList.add("listening");
    te(z, e, 1);
  }
  function ae() {
    const e = getById("sound");
    e.innerHTML = p(h ? "sound" : "mute");
    e.setAttribute("aria-pressed", h);
    e.setAttribute("aria-label", h ? "关闭游戏音效" : "开启游戏音效");
  }
  function me() {
    h = !h;
    y();
    ae();
    V();
    k("tap");
    x(h ? "已开启游戏音效" : "已关闭音效，仍可手动点读");
  }
  z.onended = () => document.querySelectorAll(".listening").forEach((e) => e.classList.remove("listening"));
  const J = getById("dialog"),
    M = getById("veil");
  function U(e, t) {
    M.hidden && (Z = document.activeElement);
    M.hidden = false;
    document.body.style.overflow = "hidden";
    document.querySelector(".wrap").setAttribute("inert", "");
    J.innerHTML = `<div class="bar"><h2 id="dlgtitle">${e}</h2><button class="close" data-a="close" aria-label="关闭">${p("close")}</button></div><div class="body">${t}</div>`;
    J.focus({
      preventScroll: true,
    });
  }
  function $() {
    M.hidden ||
      (document.querySelector(".wrap").removeAttribute("inert"),
      (document.body.style.overflow = ""),
      (J.innerHTML = ""),
      (M.hidden = true),
      Z != null &&
        Z.isConnected &&
        Z.focus({
          preventScroll: true,
        }));
  }
  function ie() {
    if (E.matches) return;
    const e = ["#ffbf12", "#ed6efd", "#13f6dd", "#ff6559", "#f7f9ff"];
    for (let t = 0; t < 32; t++) {
      const a = document.createElement("i");
      a.className = "paper";
      a.style.cssText = `--l:${2 + Math.random() * 94}%;--col:${e[t % 5]};animation-delay:${Math.random() * 0.25}s;`;
      document.body.append(a);
      setTimeout(() => a.remove(), 2e3);
    }
  }
  function Ie() {
    ae();
    getById("help").innerHTML = p("help");
    document.addEventListener("click", (e) => {
      if (e.target === M) {
        $();
        return;
      }
      const t = e.target.closest("[data-a]");
      !t ||
        t.disabled ||
        (!M.hidden && !M.contains(t)) ||
        (t.dataset.a === "close"
          ? $()
          : t.dataset.a === "sound"
            ? me()
            : fe(t.dataset.a, Number(t.dataset.n), t));
    });
    document.addEventListener("keydown", (e) => {
      if (!M.hidden && (e.key === "Escape" && $(), e.key === "Tab")) {
        let t = J.querySelectorAll("button:not(:disabled),select,input"),
          a = t[t.length - 1];
        e.shiftKey &&
          [t[0], J].includes(document.activeElement) &&
          (e.preventDefault(), a == null || a.focus());
        !e.shiftKey && document.activeElement === a && (e.preventDefault(), t[0].focus());
      }
    });
    document.addEventListener("visibilitychange", () => {
      document.hidden && y();
    });
  }
  const I = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, a) => a,
      ),
    q = (e) => Number.isInteger(e) && e >= 0 && e < 32;
  let l = q(d == null ? undefined : d.current) ? d.current : 15;
  const b = new Set([l, ...(Array.isArray(d == null ? undefined : d.seen) ? d.seen.filter(q) : [])]);
  let v = Array.isArray(d == null ? undefined : d.deck) && d.deck.every(q) ? d.deck : [],
    s = null,
    r = false,
    W = false,
    se = 0,
    L = new Set(Array.isArray(d == null ? undefined : d.wrong) ? d.wrong.filter(q) : []);
  const ce = getById("wheel"),
    G = getById("dial"),
    N = getById("panel"),
    ne = getById("spin"),
    T = () => (r ? s.items[s.step] : l),
    g = (e) => u[e][0],
    H = (e) => be["c" + e],
    de = () => {
      const e = getById("album");
      e.innerHTML = p("album") + `<span>图鉴</span><b>${b.size}/32</b>`;
      e.setAttribute("aria-label", "音节图鉴，已看 " + b.size + " 张");
    };
  function V() {
    pe({
      seen: [...b],
      wrong: [...L],
      deck: v,
      current: l,
    });
  }
  const A = (e, t) =>
      [300 + Math.sin((e * Math.PI) / 180) * t, 300 - Math.cos((e * Math.PI) / 180) * t].map(
        (a) => +a.toFixed(2),
      ),
    C = (e) => ((e + 1) % 16) * 22.5,
    X = (e, t = 259) => `M300 300 L${A(C(e) - 11.25, t)} A${t} ${t} 0 0 1 ${A(C(e) + 11.25, t)} Z`;
  function he() {
    const e = [
        ["#fff8ad", "#ffda5b"],
        ["#ffd1ca", "#ff8c92"],
        ["#ccf4ff", "#75cfff"],
        ["#befde0", "#5ee2be"],
        ["#fff4bb", "#ffcf5d"],
        ["#e3daff", "#b59aff"],
        ["#ffdae6", "#ff9ac7"],
        ["#bffdf7", "#64e6ed"],
      ],
      t = (i, f) =>
        `<linearGradient id="${i}" x1="0" x2=".15" y1="0" y2="1">${f.map((o, m) => `<stop offset="${m / (f.length - 1)}" stop-color="${o}"/>`).join("")}</linearGradient>`,
      a = (i, f, o = "") => `<circle cx="300" cy="300" r="${i}" fill="${f}" ${o}/>`;
    G.innerHTML = `<defs>
 ${t("gold", ["#fffdd4", "#ffdf5e", "#ffad13", "#ffdb43", "#ff9213"])}
 ${t("frame", ["#ffe98b", "#ffaf1d", "#ed7613", "#ffb31d"])}
 ${t("bezel", ["#fffdeb", "#fff69a", "#ffa115", "#ffe679"])}
 ${e.map(([i, f], o) => `<radialGradient id="g${o}" cx="300" cy="300" r="260" gradientUnits="userSpaceOnUse"><stop stop-color="${i}"/><stop offset=".49" stop-color="${i}"/><stop offset=".99" stop-color="${f}"/></radialGradient>`).join("")}
 <radialGradient id="shade"><stop offset=".88" stop-color="#542387" stop-opacity="0"/><stop offset="1" stop-color="#772760" stop-opacity=".18"/></radialGradient>
 <radialGradient id="bulb"><stop offset=".55" stop-color="#fff"/><stop offset=".7" stop-color="#ffffb4"/><stop offset="1" stop-color="#ffce34" stop-opacity="0"/></radialGradient>
 </defs>
 ${a(298, "url(#gold)", 'stroke="#fff8c3" stroke-width="3"')}
 ${a(291, "url(#frame)", 'stroke="#ee8e18" stroke-width="2"')}
 ${a(266, "#fc8b19", 'stroke="#ffea83" stroke-width="3"')}
 ${a(263, "#7f3c67")}
 ${I(40)
   .map((i) => {
     const [f, o] = A(i * 9, 279);
     return `<g transform="translate(${f} ${o})"><circle r="8.7" fill="#e77916"/><circle r="7.5" fill="#ffec84"/><circle class="lamp ${i % 2 ? "alt" : ""}" r="12.5" fill="url(#bulb)"/></g>`;
   })
   .join("")}
 <g id="sectors">
 ${I(16)
   .map(
     (i) =>
       `<path d="${X(i)}" fill="url(#g${(i + 1) % 8})" stroke="#fffff7" stroke-width="2.25" stroke-linejoin="round"/>`,
   )
   .join("")}
 <path id="chosen" fill="#fff8bf" fill-opacity=".54" stroke="#ff993d" stroke-width="4"/>
 ${a(259, "url(#shade)")}
 ${I(16)
   .map((i) => {
     const [f, o] = A(C(i), 136);
     return `<circle cx="${f}" cy="${o}" r="4.5" fill="#fff" opacity=".75"/>`;
   })
   .join("")}
 ${I(16)
   .map(
     (i) =>
       `<path d="${X(i)}" class="hit" data-a="choose" data-n="${i}" role="button" aria-label="认读 ${g(i)}" tabindex="0" fill="transparent"/>`,
   )
   .join("")}
 </g>
 <g pointer-events="none">${I(16)
   .map(
     (i) =>
       `<text class="pinyin" text-anchor="middle" font-size="${g(i).length === 4 ? 33 : 38}">${g(i)}</text>`,
   )
   .join("")}</g>
 ${a(108, "#76323647", 'transform="translate(0 6)"')}
 ${a(106, "url(#bezel)", 'stroke="#fff9b6" stroke-width="3"')}
 ${a(95, "#db6326", 'stroke="#ffaf13" stroke-width="3"')}`;
    const c = G.querySelectorAll("text"),
      w = getById("sectors");
    G.addEventListener("keydown", (i) => {
      i.target.classList.contains("hit") &&
        (i.key === "Enter" || i.key === " ") &&
        (i.preventDefault(), fe("choose", Number(i.target.dataset.n), i.target));
    });
    return (i) => {
      se = i;
      w.setAttribute("transform", "rotate(" + i + " 300 300)");
      c.forEach((f, o) => {
        const [m, O] = A(C(o) + i, 197),
          Y = Math.abs(Math.sin(((C(o) + i) * Math.PI) / 180));
        f.setAttribute("font-size", g(o).length === 4 ? 30 + Y * 2 : g(o).length === 3 ? 34 + Y * 2 : 38);
        f.setAttribute("x", m);
        f.setAttribute("y", O + 11);
      });
    };
  }
  const oe = he();
  function we() {
    const e = T() % 16;
    oe(-C(e));
    getById("chosen").setAttribute("d", X(e, 258));
    getById("chosen").style.visibility = "visible";
  }
  function P() {
    getById("learn").setAttribute("aria-pressed", !r);
    getById("quiz").setAttribute("aria-pressed", r);
    getById("ticket").classList.toggle("testing", r);
    for (const e of G.querySelectorAll(".hit"))
      (e.setAttribute("tabindex", r ? "-1" : "0"),
        e.setAttribute("aria-disabled", r),
        (e.style.cursor = r ? "default" : "pointer"));
  }
  function S() {
    if (
      (de(),
      V(),
      we(),
      P(),
      ce.classList.remove("turning"),
      (N.className = "drawn"),
      (ne.disabled = false),
      (getById("spinText").textContent = "转一转"),
      r)
    ) {
      re();
      return;
    }
    const [e, t, a, c, w, i] = u[l];
    getById("label").textContent = "整体认读音节";
    const f = Array.from(a)
      .map((o, m) => (w === m ? "<em>" + o + "</em>" : o))
      .join("");
    N.innerHTML = `<div class="info">
 <button class="ill" data-a="voice" aria-label="听读${a}"><i>✦</i><i>✦</i><i>✦</i><img alt="${a}" width="272" height="272" src="${H(l)}"></button>
 <div class="details"><div class="big">${t}</div><div class="hanzi">${f}</div><div class="tone">${c}</div></div>
 <button class="swap" aria-label="换一个例词" title="换一个例词" data-a="swap">${p("switch")}</button>
 </div>
 <button data-a="voice" class="cta" id="listen">${p("sound")}点击发音</button>`;
  }
  function ve() {
    const e = l % 16;
    let t = j(I(16));
    t[0] === e && t.push(t.shift());
    return t.map((c) =>
      b.has(c) && !b.has(c + 16) ? c + 16 : b.has(c) ? (Math.random() < 0.5 ? c : c + 16) : c,
    );
  }
  function D(e, t = false) {
    if (W) return;
    W = true;
    y();
    const a = se,
      w = ((((-C(e % 16) - a) % 360) + 360) % 360) + (t ? 0 : 1080);
    let i = E.matches ? 100 : t ? Math.min(840, 290 + w * 1.44) : 2580;
    const f = performance.now();
    if (
      (t || E.matches ? k("tap") : k("spin"),
      ce.classList.add("turning"),
      (getById("spinText").textContent = "转动中"),
      (getById("chosen").style.visibility = "hidden"),
      (ne.disabled = true),
      (N.className = "busy"),
      N.querySelectorAll("button").forEach((m) => (m.disabled = true)),
      !r)
    ) {
      let m = new Image();
      m.src = H(e);
    }
    r &&
      ((getById("label").textContent = "看图挑战"),
      (N.innerHTML = '<div class="score">✦</div><p class="question">正在抽取音节…</p>'));
    const o = (m) => {
      const O = Math.max(0, Math.min(1, (m - f) / i));
      if ((oe(a + w * (1 - Math.pow(1 - O, 3.2))), O < 1)) {
        requestAnimationFrame(o);
        return;
      }
      W = false;
      r
        ? ((s.answered = false),
          (s.tried = false),
          (s.failed = []),
          (s.choices = j([
            e,
            ...j(
              I(32).filter(
                (Y) =>
                  Y % 16 !== e % 16 &&
                  !u[Y][3]
                    .split(" ")
                    .some((le) => le.normalize("NFD").replace(/[\u0300-\u036f]/g, "") === g(e)),
              ),
            ).slice(0, 2),
          ])))
        : ((l = e), b.add(e));
      S();
      !t && !E.matches && ie();
    };
    requestAnimationFrame(o);
  }
  function ge() {
    if (r) {
      if (!s.answered) {
        x("先选一张图卡吧");
        return;
      }
      if (s.step === s.items.length - 1) {
        Ce();
        return;
      }
      s.step++;
      D(T());
      return;
    }
    v.length || (v = ve());
    v.length > 1 && v[0] % 16 === l % 16 && v.push(v.shift());
    D(v.shift());
  }
  function Me(e) {
    if (r) {
      x("挑战时请在图卡里选择答案");
      return;
    }
    if (l % 16 === e) {
      F(u[l][5], getById("listen"));
      return;
    }
    D(e + (b.has(e) && !b.has(e + 16) ? 16 : 0), true);
  }
  function ye() {
    U(
      "音节图鉴",
      `<p class="center">已看 <strong>${b.size} / 32</strong> 张 · 每个音节有两张词卡<br>选一张卡片，回到转盘认读。</p><div class="library">${I(
        16,
      )
        .flatMap((e) => [e, e + 16])
        .map(
          (e) =>
            `<button data-a="show" data-n="${e}" class="${b.has(e) ? "seen" : ""}"><img loading="lazy" width="64" height="64" src="${H(e)}" alt=""><b>${u[e][1]}</b><small>${u[e][2]}</small></button>`,
        )
        .join(
          "",
        )}</div>${L.size ? `<button data-a="review" class="review">复习易错词 · ${L.size} 张</button>` : ""}`,
    );
  }
  function Le() {
    U(
      "玩法说明",
      '<p><strong>转盘认读</strong><br>点中间的“转一转”，红色指针停下后看图读词。每轮按随机顺序抽出 16 个整体认读音节。也可以直接点想学的音节。</p><p>点右上角的换词按钮，看看同一音节的另一个例词。点图片或“点击发音”，先听带调音节，再听完整词语。图鉴里的星星代表看过的卡片。</p><p><strong>看图挑战</strong><br>找出包含目标音节的词语。每轮 16 题，第一次就答对得一颗星。答错后可再试，易错词能在结算页或图鉴中复习。</p><p>音量按钮只管游戏音效。看过的卡片和易错词会保存在本机浏览器中。</p><button class="cta" data-a="close">开始玩吧</button>',
    );
  }
  function Q(e) {
    e.length &&
      ($(),
      (r = true),
      (s = {
        items: e,
        score: 0,
        step: 0,
        bad: [],
        answered: false,
      }),
      P(),
      D(e[0]));
  }
  function re() {
    const e = T(),
      t = s,
      a = t.answered;
    getById("label").textContent = `第 ${t.step + 1} / ${t.items.length} 题　★ ${t.score}`;
    N.innerHTML = `<div class="big">${g(e)}</div><p class="question">哪个词含有音节 <b>${g(e)}</b>？</p>
 <div class="options">${t.choices.map((c) => `<button class="opt ${a && e === c ? "ok" : t.failed.includes(c) ? "bad" : ""}" data-a="answer" data-n="${c}" ${a || t.failed.includes(c) ? "disabled" : ""}><img src="${H(c)}" width="80" height="80" alt="">${u[c][2]}</button>`).join("")}</div>
 <div class="reply">${a ? `<button data-a="voice" aria-label="听读${u[e][2]}">${p("sound")} <b>${u[e][3]}</b> · ${u[e][2]} ${p("check")}</button>` : t.tried ? '<span class="warn">再读一读，换个词试试。</span>' : ""}</div>
 <button data-a="${a ? "spin" : "hint"}" class="cta">${a ? (t.step === t.items.length - 1 ? "查看成绩" : "下一题") + p("arrow") : p("sound") + "听音提示"}</button>`;
  }
  function $e(e) {
    if (s.answered || s.failed.includes(e)) return;
    let t = T();
    e !== t
      ? (s.tried || (s.bad.push(t), L.add(t)), s.failed.push(e), (s.tried = true), k("retry"))
      : ((s.answered = true), b.add(t), s.tried || (s.score++, L.delete(t)), k("star"), de());
    V();
    re();
  }
  function Ce() {
    const e = s.items.length;
    U(
      "挑战完成",
      `<div class="center"><div class="score">★ ${s.score} / ${e}</div><p>${s.bad.length ? "有 " + s.bad.length + " 张图卡需要再练一练。" : "全部一次答对，太棒了！"}</p></div>
 ${L.size ? `<button class="review" data-a="review">复习易错词 · ${L.size} 张</button>` : ""}<button class="cta" data-a="new">再来一轮</button><button data-a="learn" class="review">回到转盘认读</button>`,
    );
    ie();
    k("crown");
  }
  function fe(e, t, a) {
    if (!W)
      switch (e) {
        case "spin":
          ge();
          break;
        case "learn":
          $();
          y();
          r = false;
          S();
          break;
        case "show":
          $();
          r = false;
          P();
          D(t, true);
          break;
        case "choose":
          Me(t);
          break;
        case "swap":
          l = (l + 16) % 32;
          b.add(l);
          y();
          k("tap");
          S();
          break;
        case "voice":
          F(u[T()][5], r ? a : getById("listen"));
          break;
        case "quiz":
          !r && s
            ? (y(), (r = true), S())
            : (!r || (s != null && s.answered && s.step === s.items.length - 1)) &&
              Q(j(I(16)).map((c) => c + (Math.random() < 0.5 ? 0 : 16)));
          break;
        case "new":
          $();
          Q(j(I(16)).map((c) => c + (Math.random() < 0.5 ? 0 : 16)));
          break;
        case "answer":
          $e(t);
          break;
        case "hint":
          F(u[T()][6], a);
          break;
        case "review":
          Q(j([...L]));
          break;
        case "album":
          ye();
          break;
        case "help":
          Le();
          break;
      }
  }
  getById("learn").insertAdjacentHTML("afterbegin", p("book"));
  getById("quiz").insertAdjacentHTML("afterbegin", p("trophy"));
  for (let e = 0; e < 31; e++) {
    const t = document.createElement("i");
    t.textContent = "✦";
    t.style.cssText = `--s:${8 + ((e * 7) % 15)}px;left:${(29 * e + 3) % 100}%;top:${(17 * e + 4) % 92}%;animation-delay:-${e * 0.37}s`;
    getById("sparkles").append(t);
  }
  Ie();
  S();
})();
