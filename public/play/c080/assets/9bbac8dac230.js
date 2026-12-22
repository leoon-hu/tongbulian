(() => {
  const [p, H, z] = [
      [
        ["a", "白马", "bái mǎ", 1, 0, "张大嘴巴，舌头放低，声音自然出来。", "p00", "w00"],
        ["o", "菠萝", "bō luó", 0, 0, "嘴唇拢圆，保持口形，把声音拉长。", "p01", "w01"],
        ["e", "白鹅", "bái é", 1, 0, "嘴角轻轻向两边拉，舌头往后缩一点。", "p02", "w02"],
        ["i", "米饭", "mǐ fàn", 0, 0, "牙齿靠近，嘴角向两边拉，像在微笑。", "p03", "w03"],
        ["u", "木屋", "mù wū", 0, 0, "嘴唇向前拢成小圆孔，舌头往后抬。", "p04", "w04"],
        ["ü", "绿叶", "lǜ yè", 0, 0, "先发 i，舌头不动，再把嘴唇拢圆。", "p05", "w05"],
        ["b", "白兔", "bái tù", 0, 1, "双唇闭紧再轻轻打开，吹出的气很少。", "p06", "w06"],
        ["p", "苹果", "píng guǒ", 0, 1, "双唇闭紧再打开，送出一股明显的气。", "p07", "w07"],
        ["m", "小猫", "xiǎo māo", 1, 1, "闭紧双唇，让声音从鼻子里出来。", "p08", "w08"],
        ["f", "风筝", "fēng zheng", 0, 1, "上牙轻碰下唇，让气从缝里挤出去。", "p09", "w09"],
        ["d", "大象", "dà xiàng", 0, 1, "舌尖抵住上牙床，轻轻弹开，送气少。", "p10", "w10"],
        ["t", "桃子", "táo zi", 0, 1, "舌尖抵住上牙床再放开，送气要明显。", "p11", "w11"],
        ["n", "牛奶", "niú nǎi", 0, 1, "舌尖抵住上牙床，声音从鼻子里出来。", "p12", "w12"],
        ["l", "梨子", "lí zi", 0, 1, "舌尖抵住上牙床，让气从舌头两边出来。", "p13", "w13"],
        ["g", "小狗", "xiǎo gǒu", 1, 1, "抬起舌根，轻轻放开，送气少。", "p14", "w14"],
        ["k", "孔雀", "kǒng què", 0, 1, "舌根抬起再放开，送出一股明显的气。", "p15", "w15"],
        ["h", "蝴蝶", "hú dié", 0, 1, "舌根靠近软腭，轻轻呼出一股气。", "p16", "w16"],
        ["j", "小鸡", "xiǎo jī", 1, 1, "舌尖靠近下牙，抬起舌面前部，轻轻发音。", "p17", "w17"],
        ["q", "气球", "qì qiú", 0, 1, "口形像发 j，放开舌面时多送一点气。", "p18", "w18"],
        ["x", "西瓜", "xī guā", 0, 1, "舌尖靠近下牙，气流从舌面上方的窄缝出来。", "p19", "w19"],
        ["zh", "竹子", "zhú zi", 0, 1, "舌尖翘起，碰到上牙床后面再轻轻放开。", "p20", "w20"],
        ["ch", "小车", "xiǎo chē", 1, 1, "舌尖翘起，像发 zh 一样，多送一股气。", "p21", "w21"],
        ["sh", "大树", "dà shù", 1, 1, "舌尖翘起，留一道小缝，把气送出来。", "p22", "w22"],
        ["r", "日出", "rì chū", 0, 1, "舌尖翘起，像发 sh 一样，嗓子要振动。", "p23", "w23"],
        ["z", "粽子", "zòng zi", 0, 1, "舌尖平伸，顶住上门牙背面再轻轻放开。", "p24", "w24"],
        ["c", "草莓", "cǎo méi", 0, 1, "舌尖平伸，像发 z 一样，多送一股气。", "p25", "w25"],
        ["s", "雨伞", "yǔ sǎn", 1, 1, "舌尖平伸，靠近上门牙背面，让气从缝里出来。", "p26", "w26"],
        ["y", "鸭子", "yā zi", 0, 1, "像 i 的声音，读得轻短一些。叫它大 y。", "p03", "w27"],
        ["w", "青蛙", "qīng wā", 1, 1, "像 u 的声音，读得轻短一些。叫它大 w。", "p04", "w28"],
        ["ai", "奶牛", "nǎi niú", 0, 2, "先张口发 a，再慢慢滑向 i，声音不断。", "p29", "w29"],
        ["ei", "杯子", "bēi zi", 0, 2, "先发 e，再滑向 i，嘴角慢慢向两边拉。", "p30", "w30"],
        ["ui", "水壶", "shuǐ hú", 0, 2, "嘴唇从圆到扁。ui 是 uei 的简写，声调标在 i 上。", "p31", "w31"],
        ["ao", "书包", "shū bāo", 1, 2, "先张口发 a，再把嘴唇慢慢收圆。", "p32", "w32"],
        ["ou", "猴子", "hóu zi", 0, 2, "先把嘴唇稍稍拢圆，再向 u 滑动。", "p33", "w33"],
        ["iu", "皮球", "pí qiú", 1, 2, "嘴唇从扁到圆。iu 是 iou 的简写，声调标在 u 上。", "p34", "w34"],
        ["ie", "茄子", "qié zi", 0, 2, "从 i 滑向像“诶”开头的音，嘴巴慢慢张开。", "p35", "w35"],
        ["üe", "雪人", "xuě rén", 0, 2, "从 ü 开始，嘴唇由圆变扁。和 x 相拼时 ü 省去两点。", "p36", "w36"],
        ["er", "耳朵", "ěr duo", 0, 2, "读 e 的同时舌尖向上卷，合成一个音。它是特殊韵母。", "p37", "w37"],
        ["an", "帆船", "fān chuán", 0, 3, "从 a 开始，最后舌尖抵住上牙床，发出鼻音。", "p38", "w38"],
        ["en", "大门", "dà mén", 1, 3, "从 e 开始，收尾时舌尖抵住上牙床。", "p39", "w39"],
        ["in", "金鱼", "jīn yú", 0, 3, "从 i 开始，舌尖向上，抵住上牙床收尾。", "p40", "w40"],
        [
          "un",
          "车轮",
          "chē lún",
          1,
          3,
          "先拢圆嘴唇，最后舌尖抵住上牙床。这里的 un 是 uen 的简写。",
          "p41",
          "w41",
        ],
        ["ün", "裙子", "qún zi", 0, 3, "从 ü 开始，用舌尖收尾。跟 q 相拼时，ü 要省去两点。", "p42", "w42"],
        ["ang", "糖果", "táng guǒ", 0, 4, "张大口发 a，舌根向上抬，气流从鼻子出来。", "p43", "w43"],
        ["eng", "蜜蜂", "mì fēng", 1, 4, "从 e 开始，舌根抬起收尾，舌尖不碰上牙床。", "p44", "w44"],
        ["ing", "星星", "xīng xing", 0, 4, "发 i 后抬起舌根。跟 in 比一比，收尾的位置不同。", "p45", "w45"],
        ["ong", "红灯笼", "hóng dēng long", 0, 4, "嘴唇拢圆，舌根向上抬，用后鼻音收尾。", "p46", "w46"],
        ["zhi", "蜘蛛", "zhī zhū", 0, 5, "和声母 zh 比，读得长而响。整个音节直接读。", "p20", "w47"],
        ["chi", "翅膀", "chì bǎng", 0, 5, "舌尖翘起，送气明显。chi 要整个读。", "p21", "w48"],
        ["shi", "狮子", "shī zi", 0, 5, "舌尖翘起来，读得比声母 sh 长而响。", "p22", "w49"],
        ["ri", "日出", "rì chū", 0, 5, "舌尖翘起，嗓子振动。这个音节要整体读。", "p23", "w23"],
        ["zi", "字典", "zì diǎn", 0, 5, "舌尖不翘，读得比声母 z 长而响。", "p24", "w51"],
        ["ci", "刺猬", "cì wei", 0, 5, "舌尖平伸，送气比 zi 明显。整个音节直接读。", "p25", "w52"],
        ["si", "丝瓜", "sī guā", 0, 5, "平舌音。听听它和翘舌的 shi 有什么不同。", "p26", "w53"],
        ["yi", "衣服", "yī fu", 0, 5, "读音和 i 一样，独立成音节时写成 yi。", "p03", "w54"],
        ["wu", "乌龟", "wū guī", 0, 5, "读音和 u 一样，独立成音节时写成 wu。", "p04", "w55"],
        ["yu", "雨伞", "yǔ sǎn", 0, 5, "读音和 ü 一样。ü 跟大 y 在一起时省去两点。", "p05", "w26"],
        ["ye", "叶子", "yè zi", 0, 5, "读音和 ie 一样，独立成音节时写成 ye。", "p35", "w57"],
        ["yue", "月亮", "yuè liang", 0, 5, "读音和 üe 一样。写成 yue 后，别忘了从圆唇开始读。", "p36", "w58"],
        ["yuan", "圆球", "yuán qiú", 0, 5, "开头的嘴唇要圆，最后舌尖抵住上牙床。", "p59", "w59"],
        ["yin", "音符", "yīn fú", 0, 5, "读音和 in 一样。舌尖抵住上牙床收尾。", "p40", "w60"],
        ["yun", "白云", "bái yún", 1, 5, "读音和 ün 一样。先拢圆嘴唇，舌尖收尾。", "p42", "w61"],
        ["ying", "老鹰", "lǎo yīng", 1, 5, "读音和 ing 一样，收尾时抬起舌根。", "p45", "w62"],
      ],
      [
        [
          ["妈", "mā", "t00"],
          ["麻", "má", "t01"],
          ["马", "mǎ", "t02"],
          ["骂", "mà", "t03"],
        ],
        [
          ["坡", "pō", "p07"],
          ["婆", "pó", "t11"],
          ["笸", "pǒ", "t12"],
          ["破", "pò", "t13"],
        ],
        [
          ["遮", "zhē", "t20"],
          ["折", "zhé", "t21"],
          ["者", "zhě", "t22"],
          ["这", "zhè", "t23"],
        ],
        [
          ["衣", "yī", "p03"],
          ["姨", "yí", "t31"],
          ["椅", "yǐ", "t32"],
          ["意", "yì", "t33"],
        ],
        [
          ["乌", "wū", "p04"],
          ["无", "wú", "t41"],
          ["五", "wǔ", "t42"],
          ["物", "wù", "t43"],
        ],
        [
          ["迂", "yū", "p05"],
          ["鱼", "yú", "t51"],
          ["雨", "yǔ", "t52"],
          ["玉", "yù", "t53"],
        ],
      ],
      ["单韵母", "声母", "复韵母与特殊韵母", "前鼻韵母", "后鼻韵母", "整体认读音节"],
    ],
    ut = {},
    ht = {
      speak: '<path fill="currentColor" d="M4 9h3l5-4v14l-5-4H4z"/><path d="M16 9q2.8 3 0 6m3-9q5 6 0 12"/>',
      book: '<path d="M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14M5.5 9l3 .4m7 0 3-.4"/>',
      list: '<path d="M8 6h12M8 12h12M8 18h12M3.5 6h.2m-.2 6h.2m-.2 6h.2"/>',
      game: '<path d="M7 5h10q4 0 5 11c.5 5-3 5-6.3-.5H8.3C5 21 1.5 21 2 16Q3 5 7 5ZM8 8.5v4m-2-2h4m5 1 .1-.1m2.2-2 .1-.1"/>',
      music:
        '<path d="M9 17V6l12-3v11M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3" ry="2.6" fill="currentColor"/><ellipse cx="18" cy="14.5" rx="3" ry="2.6" fill="currentColor"/>',
      play: '<path d="M6 4.5v15q0 1.8 1.9.7l12-7.2q1.6-1 0-2l-12-7.2Q6 2.7 6 4.5" fill="currentColor"/>',
      stop: '<path d="M6 6h12v12H6z" fill="currentColor"/>',
      right: '<path d="m9 5 7 7-7 7"/>',
      left: '<path d="m15 5-7 7 7 7"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      up: '<path d="m5 15 7-7 7 7"/>',
      clear: '<path d="M4 10a8.5 8.5 0 1 1 .6 6M4 4V10h6"/>',
      check: '<path d="m4 12 5 5L20 6"/>',
      mute: '<path d="M4 9h3l5-4v14l-5-4H4zM16 10l5 5m-5 0 5-5"/>',
      pen: '<path d="M4 15 16 3a1.5 1.5 0 0 1 2 0l3 3a1.5 1.5 0 0 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
      star: '<path d="m12 2 3.3 6.8 7.3 1-5.3 5.1 1.3 7.1-6.6-3.5L5.4 22l1.3-7.1-5.3-5.1 7.3-1z" fill="currentColor"/>',
    };
  function o(t) {
    return `<svg aria-hidden="true" class="ico ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ht[t]}</svg>`;
  }
  const U = "M38 50C38 37 32 30 21 30C10 30 4 38 4 50S10 70 21 70C32 70 38 63 38 50",
    _ = "M5 50C5 37 11 30 22 30C33 30 39 38 39 50S33 70 22 70C11 70 5 63 5 50",
    tt = "M4 30V56Q4 70 18 70Q37 70 37 49M37 30V70",
    pt = {
      a: [42, U + "M38 30V61Q38 70 43 70"],
      b: [43, "M5 3V70" + _],
      c: [38, "M35 36C23 23 4 31 4 50S24 77 36 63"],
      d: [42, U + "M38 3V70"],
      e: [42, "M5 48H38C38 24 4 23 4 50C4 70 23 76 37 64"],
      f: [29, "M26 5Q10 -1 10 17V70M0 31H24"],
      g: [42, U + "M38 30V80C38 101 18 103 8 94"],
      h: [42, "M5 3V70M5 49C5 25 37 23 37 44V70"],
      i: [12, "M6 30V70M6 12v.7"],
      j: [18, "M13 30V83Q13 99 -1 97M13 12v.7"],
      k: [39, "M5 3V70M36 30L6 55M19 45L38 70"],
      l: [12, "M6 3V70"],
      m: [66, "M4 30V70M4 48C4 26 33 23 33 44V70M33 48C33 26 62 23 62 44V70"],
      n: [42, "M5 30V70M5 49C5 25 37 23 37 44V70"],
      o: [42, U + "Z"],
      p: [43, "M5 30V97" + _],
      q: [42, U + "M38 30V97"],
      r: [30, "M5 30V70M5 51Q6 30 27 30"],
      s: [38, "M33 35C22 25 5 31 5 40C5 54 34 46 34 60C34 71 14 74 4 64"],
      t: [28, "M11 6V60Q11 74 25 69M1 31H24"],
      u: [42, tt],
      ü: [42, tt + "M10 12v.5M31 12v.5"],
      v: [41, "M3 30 20.5 70 38 30"],
      w: [64, "M2 30 17 70 32 30 47 70 62 30"],
      x: [40, "M4 30 36 70M36 30 4 70"],
      y: [41, "M3 30 21 70M38 30 11 97"],
      z: [39, "M4 30H35L4 70H35"],
    };
  function x(t, e = false) {
    let n = 0,
      s = "";
    for (const h of t) {
      const [v, w] = pt[h];
      s += `<path d="${w}" transform="translate(${n} 0)"/>`;
      n += v + 12;
    }
    const i = n - 12,
      l = /[gpqyj]/.test(t),
      r = /[bdfhijkltü]/.test(t);
    return `<svg class="glyph" viewBox="${e ? i / 2 - 155 + " -8 310 116" : `-8 ${l && !r ? 0 : r && !l ? -15 : -10} ${i + 16} 120`}" preserveAspectRatio="xMidYMid meet" aria-label="${t}" role="img" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${e ? 9 : 10.4}">${e ? '<path stroke="#90c3d5" stroke-width="1.3" d="M-200 0H500M-200 100H500"/><path stroke="#e79787" stroke-width="1.2" stroke-dasharray="4 4" d="M-200 30H500M-200 70H500"/>' : ""}${s}</svg>`;
  }
  const select = (t) => document.querySelector(t),
    L = (t) => Array.from(document.querySelectorAll(t)),
    J = (t) => ut[t] || "./" + t,
    ft = (t) => J("images/" + t + ".webp"),
    d = z.map((t, e) => p.map((n, s) => s).filter((n) => p[n][4] === e)),
    nt = [45, 7, 16, 33, 44, 0];
  let u = {
    seen: [],
    best: 0,
    fx: true,
  };
  try {
    Object.assign(u, JSON.parse(localStorage.getItem("tbl.pinyin.2") || "{}"));
  } catch {}
  function K() {
    try {
      localStorage.setItem("tbl.pinyin.2", JSON.stringify(u));
    } catch {}
  }
  let et;
  function st(t) {
    clearTimeout(et);
    select("#notice").textContent = t;
    et = setTimeout(() => (select("#notice").textContent = ""), 2500);
  }
  function at(t) {
    const [e, , n, s] = t;
    return n
      .split(" ")
      .map((i, l) => {
        if (l !== s) return i;
        if (t[4] === 1) return "<b>" + i.slice(0, e.length) + "</b>" + i.slice(e.length);
        const r = t[4] === 5 ? 0 : i.length - e.length;
        return i.slice(0, r) + "<b>" + i.slice(r) + "</b>";
      })
      .join(" ");
  }
  const y = (t, e = "", n = false) =>
    `<img class="${e}" width="160" height="160" ${n ? "data-src" : "src"}="${ft(t)}" alt="" draggable="false" decoding="async">`;
  function mt(t) {
    const e = p[t],
      [n, s, i] = e;
    return `<div class="card${u.seen.includes(t) ? " seen" : ""}" id="item${t}"><button class="face" data-action="study" data-i="${t}" aria-label="${n}，${s}，看图跟读和描写">${x(n)}${y(t, "toy", t >= 6)}<span class="spell">${at(e)}</span><span class="word">${s}</span></button><button data-action="quick" data-i="${t}" class="sound" aria-label="点读 ${n}，${s}">${o("speak")}</button><span class="tick" aria-hidden="true">${o("check")}</span></div>`;
  }
  L("[data-icon]").forEach((t) => (t.outerHTML = o(t.dataset.icon)));
  select("#sections").innerHTML = d
    .map(
      (t, e) =>
        `<section class="g${e}" id="part${e}"><div class="bar"><h2>${y(nt[e], "badge", e > 0)}${z[e]}<small>${t.length}个</small></h2><button class="series" data-action="series" data-i="${e}">${o("play")}本组连读</button></div><div class="deck">${t.map(mt).join("")}</div></section>`,
    )
    .join("");
  select("#pairs").innerHTML = Array.from(
    "abcdefghijklmnopqrstuvwxyz",
    (t) => `<span>${t.toUpperCase()} ${x(t)}</span>`,
  ).join("");
  if ("IntersectionObserver" in window) {
    const t = new IntersectionObserver(
      (e) =>
        e.forEach((n) => {
          n.isIntersecting && ((n.target.src = n.target.dataset.src), t.unobserve(n.target));
        }),
      {
        rootMargin: "230px 0px",
      },
    );
    L("img[data-src]").forEach((e) => t.observe(e));
  } else L("img[data-src]").forEach((t) => (t.src = t.dataset.src));
  const M = select("#voice"),
    I = select("#fx"),
    m = select("article"),
    C = select("#shade"),
    ot = select("main");
  let q = 0,
    P,
    O = -1,
    c = null,
    F;
  const it = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function Q(t) {
    u.fx && (I.pause(), (I.src = J("audio/" + t + ".mp3")), (I.volume = 0.45), I.play().catch(() => {}));
  }
  function f() {
    if ((q++, clearTimeout(P), (M.onended = M.onerror = null), M.pause(), O >= 0)) {
      const t = select("#part" + O + " .series");
      t.classList.remove("on");
      t.innerHTML = o("play") + "本组连读";
      O = -1;
      select("#part" + t.dataset.i).classList.remove("reading");
    }
    c == null || c.classList.remove("playing");
    c = null;
    L(".onair").forEach((t) => t.classList.remove("onair"));
  }
  function k(t, e, n, s = false) {
    s || f();
    let i = q;
    c == null || c.classList.remove("playing");
    c = e;
    c == null || c.classList.add("playing");
    const l = () => {
      i === q && (f(), st("暂时无法播放，请再点一次试试"));
    };
    function r() {
      if (i === q) {
        if (!t.length) {
          c == null || c.classList.remove("playing");
          c = null;
          n == null || n();
          return;
        }
        M.onended = null;
        M.onerror = null;
        M.src = J("audio/" + t.shift() + ".mp3");
        M.onended = () => {
          i === q && (P = setTimeout(r, t.length ? 140 : 60));
        };
        M.onerror = l;
        M.play().catch(l);
      }
    }
    r();
  }
  function vt(t) {
    u.seen.includes(t) || (u.seen.push(t), K(), select("#item" + t).classList.add("seen"));
  }
  function V(t, e, n, s = false) {
    k(
      ["c" + t, p[t][7]],
      e,
      () => {
        vt(t);
        n == null || n();
      },
      s,
    );
  }
  function Mt(t) {
    const e = O;
    if ((f(), e === t)) return;
    O = t;
    let n = 0;
    select("#part" + t).classList.add("reading");
    const s = select("#part" + t + " .series");
    s.innerHTML = o("stop") + "停止连读";
    s.classList.add("on");
    function i() {
      if (n >= d[t].length) {
        f();
        Q("win");
        st(z[t] + "读完啦！");
        return;
      }
      const l = d[t][n++],
        r = select("#item" + l),
        D = r.getBoundingClientRect();
      (D.top < 83 || D.bottom > innerHeight - 70) &&
        r.scrollIntoView({
          block: "center",
          behavior: it ? "instant" : "smooth",
        });
      V(
        l,
        r,
        () => {
          P = setTimeout(i, 590);
        },
        true,
      );
    }
    i();
  }
  function S(t, e, n = 0) {
    f();
    C.hidden &&
      ((F = document.activeElement),
      (C.hidden = false),
      document.body.classList.add("locked"),
      (ot.inert = true),
      (select("aside").inert = true));
    m.className = "g" + n;
    m.innerHTML = `<div class="dialogBar"><h2 id="dialogTitle">${t}</h2><button data-action="close" class="closeBtn" aria-label="关闭">${o("close")}</button></div>${e}`;
    m.scrollTop = 0;
    m.focus({
      preventScroll: true,
    });
  }
  function G() {
    f();
    C.hidden = true;
    ot.inert = false;
    select("aside").inert = false;
    document.body.classList.remove("locked");
    m.innerHTML = "";
    F == null ||
      F.focus({
        preventScroll: true,
      });
  }
  function bt() {
    const t = u.seen.length;
    S(
      o("book") + "拼音目录",
      `<div class="progress"><strong>已点读 ${t} / 63</strong><div><b style="width:${(100 * t) / 63}%"></b></div></div><div class="directory">${z.map((e, n) => `<button class="g${n}" data-action="jump" data-i="${n}">${y(nt[n])}${e}<small>${d[n].filter((s) => u.seen.includes(s)).length} / ${d[n].length}</small>${o("right")}</button>`).join("")}<button data-action="jump" data-i="6"><b>Aa</b>字母大小写对照表${o("right")}</button></div><div class="settings"><button class="soft" data-action="sfx">${lt()}</button><button class="soft" data-action="tone">四声练习</button><button class="hot" data-action="quiz">听音挑战</button></div>`,
    );
  }
  function lt() {
    return o(u.fx ? "speak" : "mute") + "音效" + (u.fx ? "开" : "关");
  }
  let T = 0;
  function R(t) {
    T = t;
    const e = p[t],
      [n, s, i, l, r, D] = e;
    S(
      z[r] + `<small>${d[r].indexOf(t) + 1} / ${d[r].length}</small>`,
      `
 <div class="inspect">
 <button class="pron" data-action="phoneme" aria-label="听 ${n} 的发音">${x(n)}<span>${o("speak")}听发音</span></button>
 <button class="visual" data-action="word" aria-label="听例词 ${s}">${y(t)}<span class="spell">${at(e)}</span><strong>${s}</strong>${o("speak")}</button>
 </div>
 <div class="hint">${D}</div>
 <div class="penBar"><strong>${o("pen")}用手指描一描</strong><button data-action="erase">${o("clear")}重写</button></div>
 <div class="trace">${x(n, true)}<canvas width="930" height="348" aria-label="沿浅色拼音描写"></canvas></div>
 <div class="step"><button class="soft" data-action="prev">${o("left")}上一张</button><button class="hot" data-action="again">${o("speak")}跟读</button><button class="soft" data-action="next">下一张${o("right")}</button></div>`,
      r,
    );
    const h = select("canvas"),
      v = h.getContext("2d");
    let w;
    function X(g, dt) {
      const W = h.getBoundingClientRect(),
        $ = ((g.clientX - W.left) * h.width) / W.width,
        Z = ((g.clientY - W.top) * h.height) / W.height;
      dt &&
        ((w = g.pointerId),
        h.setPointerCapture(w),
        (v.lineWidth = 19),
        (v.lineCap = v.lineJoin = "round"),
        (v.strokeStyle = getComputedStyle(m).getPropertyValue("--ink")),
        v.beginPath(),
        v.moveTo($ - 0.2, Z));
      w === g.pointerId && (v.lineTo($, Z), v.stroke());
    }
    h.onpointerdown = (g) => X(g, true);
    h.onpointermove = (g) => X(g, false);
    h.onlostpointercapture = h.onpointerup = h.onpointercancel = () => (w = undefined);
    V(t, select(".inspect"));
  }
  const gt = [
    ["第一声", "高高平平", "M5 12H75"],
    ["第二声", "从低到高", "M5 32L75 5"],
    ["第三声", "先降再升", "M5 15L32 34L75 4"],
    ["第四声", "从高到低", "M5 4L75 34"],
  ];
  let A = 0;
  function kt(t) {
    A = t;
    S(
      o("music") + "四声练习",
      `<div class="chooseTone">${H.map((e, n) => `<button class="${t === n ? "hot" : "soft"}" data-action="tone" data-i="${n}">${x(p[n][0])}</button>`).join("")}</div>
 <div class="tones">${gt.map(([e, n, s], i) => `<button data-action="oneTone" data-i="${i}" class="g${[0, 3, 2, 1][i]}"><span>${e}</span><svg class="pitch" viewBox="0 0 80 38"><path d="${s}" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/></svg><b>${H[t][i][1]}</b><strong>${H[t][i][0]}</strong><small>${n}</small>${o("speak")}</button>`).join("")}</div>
 <button class="hot wide" data-action="four">${o("play")}四声连读</button>`,
      3,
    );
  }
  function xt() {
    const t = select("[data-action=four]"),
      e = t.classList.contains("onair");
    f();
    function n() {
      t.classList.remove("onair");
      t.innerHTML = o("play") + "四声连读";
    }
    if (e) {
      n();
      return;
    }
    t.classList.add("onair");
    t.innerHTML = o("stop") + "停止连读";
    let s = 0;
    function i() {
      const l = s++;
      k(
        [H[A][l][2]],
        L(".tones button")[l],
        () => {
          s === 4 ? n() : (P = setTimeout(i, 290));
        },
        true,
      );
    }
    i();
  }
  function j(t) {
    const e = t.slice();
    for (let n = e.length - 1; n > 0; n--) {
      let s = Math.floor(Math.random() * (n + 1));
      [e[n], e[s]] = [e[s], e[n]];
    }
    return e;
  }
  let b = null,
    E = -1;
  const B = [
    ["综合挑战", d.flat()],
    ["单韵母", d[0]],
    ["声母", d[1]],
    ["复韵母和 er", d[2]],
    ["鼻韵母", d[3].concat(d[4])],
    ["整体认读音节", d[5]],
  ];
  function Lt() {
    S(
      o("game") + "听音挑战",
      `<div class="welcome">${y(45)}<strong>听发音，找拼音！</strong><span>每轮 6 题 · 最好成绩 ${u.best} / 6</span></div><div class="levels">${B.map(([t], e) => `<button class="g${[1, 0, 1, 2, 3, 5][e]}" data-action="start" data-i="${e}">${t}${o("right")}</button>`).join("")}</div>`,
      1,
    );
  }
  function N(t, e) {
    E = t;
    b = {
      targets: e ? j(b.misses) : t === 0 ? j(d.map((s) => j(s)[0])) : j(B[t][1]).slice(0, 6),
      index: 0,
      misses: [],
      resolved: false,
    };
    rt();
  }
  function rt() {
    const t = b,
      e = t.targets[t.index],
      n = p[e][4];
    t.resolved = false;
    const s = [3, 4].includes(n) ? B[4][1] : d[n],
      i = j([e, ...j(s.filter((l) => l !== e)).slice(0, 3)]);
    S(
      o("game") + B[E][0] + `<small>第 ${t.index + 1} / ${t.targets.length} 题</small>`,
      `
 <div class="track">${t.targets.map((l, r) => `<b class="${r < t.index ? (t.misses.includes(l) ? "wrong" : "right") : r === t.index ? "now" : ""}"></b>`).join("")}</div>
 <div class="question">听一听，选出听到的${[3, 4].includes(n) ? "鼻韵母" : n === 2 ? "韵母" : z[n]}</div>
 <button data-action="replay" class="replay">${o("speak")}再听一次</button>
 <div class="answers">${i.map((l) => `<button data-action="answer" aria-label="${p[l][0]}" data-i="${l}">${x(p[l][0])}</button>`).join("")}</div>
 <div id="feedback" aria-live="polite"></div>`,
      n,
    );
    k(["c" + e], select(".replay"));
  }
  function yt(t) {
    const e = b;
    if (e.resolved) return;
    e.resolved = true;
    const n = e.targets[e.index],
      s = t === n,
      i = p[n];
    s || e.misses.push(n);
    f();
    Q(s ? "win" : "retry");
    L(".answers button").forEach((l) => {
      let r = +l.dataset.i;
      l.disabled = true;
      (r === n || r === t) &&
        (l.classList.add(r === n ? "right" : "wrong"), (l.innerHTML += o(r === n ? "check" : "close")));
    });
    select("#feedback").innerHTML =
      `<div class="response">${y(n)}<div><b>${s ? "答对啦！" : "听听正确读音"}</b><p>${i[0]} · ${i[1]} <span>${i[2]}</span></p></div></div><button class="hot wide" data-action="continue">${e.index === e.targets.length - 1 ? "看看成绩" : "下一题"}${o("right")}</button>`;
    select("[data-action=continue]").focus({
      preventScroll: true,
    });
    P = setTimeout(() => V(n, select(".replay")), 450);
    m.scrollHeight > m.clientHeight && (m.scrollTop = m.scrollHeight);
  }
  function wt() {
    const { targets: t, misses: e } = b,
      n = t.length - e.length;
    t.length === 6 && ((u.best = Math.max(n, u.best)), K());
    S(
      o("game") + "挑战成绩",
      `<div class="welcome">${y(e.length ? 33 : 45)}<strong>${e.length ? "再练一练就更棒了！" : "全都答对啦！"}</strong><span>答对 ${n} / ${t.length} 题</span></div>
 ${e.length ? `<p class="question">点一点，再听一遍</p><div class="misses">${e.map((s) => `<button class="soft" data-action="review" data-i="${s}">${x(p[s][0])}${o("speak")}</button>`).join("")}</div>` : ""}
 <div class="step"><button class="soft" data-action="quiz">换一组</button><button class="hot" data-action="${e.length ? "redo" : "restart"}">${e.length ? "重练错题" : "再来一局"}</button></div>`,
      1,
    );
    Q("finish");
  }
  const Y = {
    close: G,
    catalog: bt,
    study: R,
    series: Mt,
    quiz: Lt,
    start: (t) => N(t, false),
    answer: yt,
    four: xt,
    quick(t) {
      let e = select("#item" + t);
      c === e ? f() : V(t, e);
    },
    jump(t) {
      G();
      let e = select(t === 6 ? "details" : "#part" + t);
      t === 6 && (e.open = true);
      e.scrollIntoView({
        block: "start",
      });
    },
    top() {
      f();
      scrollTo({
        top: 0,
        behavior: it ? "instant" : "smooth",
      });
    },
    sfx(t, e) {
      u.fx = !u.fx;
      K();
      e.innerHTML = lt();
      u.fx ? Q("tap") : I.pause();
    },
    phoneme() {
      k(["c" + T], select(".pron"));
    },
    word() {
      k([p[T][7]], select(".visual"));
    },
    prev() {
      R((T + 62) % 63);
    },
    next() {
      R((T + 1) % 63);
    },
    again() {
      V(T, select(".inspect"));
    },
    erase() {
      let t = select("canvas");
      t.getContext("2d").clearRect(0, 0, t.width, t.height);
    },
    tone(t) {
      kt(t ?? A);
    },
    oneTone(t, e) {
      let n = select("[data-action=four]");
      n.innerHTML = o("play") + "四声连读";
      k([H[A][t][2]], e);
    },
    replay() {
      k(["c" + b.targets[b.index]], select(".replay"));
    },
    continue() {
      ++b.index === b.targets.length ? wt() : rt();
    },
    restart() {
      N(E);
    },
    redo() {
      N(E, true);
    },
    review(t, e) {
      V(t, e);
    },
  };
  document.addEventListener("click", (t) => {
    if (t.target === C) {
      G();
      return;
    }
    const e = t.target.closest("button[data-action]");
    if (!e || e.disabled) return;
    const n = e.dataset.action;
    ["catalog", "quiz", "tone", "erase"].includes(n) && Q("tap");
    Y[n](e.dataset.i == null ? undefined : +e.dataset.i, e);
  });
  document.addEventListener("keydown", (t) => {
    if (t.key === "Escape") {
      C.hidden ? f() : G();
      return;
    }
    if (!C.hidden) {
      if (t.key === "Tab") {
        const e = L("article button:not(:disabled)"),
          n = e[0],
          s = e[e.length - 1];
        t.shiftKey &&
          (document.activeElement === n || document.activeElement === m) &&
          (s.focus(), t.preventDefault());
        !t.shiftKey && document.activeElement === s && (n.focus(), t.preventDefault());
      }
      select("canvas") && t.key === "ArrowLeft" && Y.prev();
      select("canvas") && t.key === "ArrowRight" && Y.next();
    }
  });
  const ct = () => {
    select("aside").hidden = scrollY < select("header").offsetHeight + 40;
  };
  addEventListener("scroll", ct, {
    passive: true,
  });
  ct();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      f();
      I.pause();
      let t = select("[data-action=four]");
      t && (t.innerHTML = o("play") + "四声连读");
    }
  });
})();
