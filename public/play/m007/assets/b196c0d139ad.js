(() => {
  const r = (t, e = document) => e.querySelector(t),
    I = (t, e = document) => [...e.querySelectorAll(t)],
    x = [
      {
        s: "小鹿",
        l: "小猴",
        u: "个",
        m: 3,
        d: 8,
        a: 0,
        b: 0,
        q: "小猴摘的桃子是小鹿的3倍，小猴比小鹿多摘了8个桃子。它们各摘了多少个桃子？",
        h: "",
        r: "",
        w: "",
      },
      {
        s: "妹妹",
        l: "哥哥",
        u: "张",
        m: 2,
        d: 9,
        a: 0,
        b: 0,
        q: "哥哥的贴纸是妹妹的2倍，哥哥比妹妹多9张。他们各有多少张贴纸？",
        h: "",
        r: "",
        w: "",
      },
      {
        s: "白兔",
        l: "灰兔",
        u: "根",
        m: 4,
        d: 15,
        a: 0,
        b: 0,
        q: "灰兔收的胡萝卜是白兔的4倍，灰兔比白兔多收了15根。它们各收了多少根？",
        h: "",
        r: "",
        w: "",
      },
      {
        s: "小雨",
        l: "小林",
        u: "本",
        m: 3,
        d: 14,
        a: 0,
        b: 0,
        q: "小雨的故事书比小林少14本，小林的故事书是小雨的3倍。两人各有多少本故事书？",
        h: "",
        r: "",
        w: "",
      },
      {
        s: "红花",
        l: "黄花",
        u: "朵",
        m: 5,
        d: 24,
        a: 0,
        b: 0,
        q: "花坛里黄花的朵数是红花的5倍，黄花比红花多24朵。红花和黄花各有多少朵？",
        h: "",
        r: "",
        w: "",
      },
      {
        s: "乙队",
        l: "甲队",
        u: "棵",
        m: 4,
        d: 27,
        a: 0,
        b: 0,
        q: "甲队和乙队植树，甲队植树的棵数是乙队的4倍。乙队比甲队少种27棵，两队各种了多少棵？",
        h: "",
        r: "",
        w: "",
      },
      {
        s: "蓝球",
        l: "红球",
        u: "个",
        m: 6,
        d: 35,
        a: 0,
        b: 0,
        q: "盒子里有红球和蓝球，蓝球比红球少35个，红球的个数是蓝球的6倍。两种球各有多少个？",
        h: "",
        r: "",
        w: "",
      },
      {
        s: "小船",
        l: "大船",
        u: "人",
        m: 5,
        d: 48,
        a: 0,
        b: 0,
        q: "大船上的人数是小船的5倍，两条船上的人数相差48人。大船和小船上各有多少人？",
        h: "",
        r: "",
        w: "",
      },
      {
        s: "短绳",
        l: "长绳",
        u: "厘米",
        m: 4,
        d: 120,
        a: 0,
        b: 0,
        q: "长绳比短绳长1米20厘米，长绳的长度是短绳的4倍。两根绳子各长多少厘米？",
        h: "先统一单位。1米20厘米＝120厘米。",
        r: "",
        w: "",
      },
      {
        s: "弟弟",
        l: "姐姐",
        u: "角",
        m: 3,
        d: 26,
        a: 0,
        b: 0,
        q: "姐姐的零花钱比弟弟多2元6角，是弟弟的3倍。两人各有多少角零花钱？",
        h: "1元＝10角，所以2元6角＝26角。",
        r: "",
        w: "",
      },
      {
        s: "三班",
        l: "四班",
        u: "本",
        m: 3,
        d: 24,
        a: 0,
        b: 0,
        q: "四班捐的书是三班的3倍。三班再捐24本就和四班一样多。两个班原来各捐了多少本？",
        h: "只有三班增加24本就一样多，所以原来相差24本。",
        r: "原来",
        w: "原来",
      },
      {
        s: "小南",
        l: "小北",
        u: "米",
        m: 5,
        d: 60,
        a: 0,
        b: 0,
        q: "小北跑的路程是小南的5倍。如果小北少跑60米，两人跑的路程就相等。两人实际各跑了多少米？",
        h: "只有小北减少60米就一样长，所以实际相差60米。",
        r: "",
        w: "",
      },
      {
        s: "小红",
        l: "小青",
        u: "颗",
        m: 4,
        d: 18,
        a: 0,
        b: 0,
        q: "小青的珠子是小红的4倍。如果小青送给小红9颗，两人的珠子就一样多。两人原来各有多少颗？",
        h: "一人少9颗，另一人多9颗，原来相差9×2＝18颗。",
        r: "原来",
        w: "原来",
      },
      {
        s: "乙筐",
        l: "甲筐",
        u: "个",
        m: 3,
        d: 32,
        a: 0,
        b: 0,
        q: "甲筐的苹果是乙筐的3倍。从甲筐拿16个放入乙筐，两筐就一样多。两筐原来各有多少个苹果？",
        h: "甲筐少16个，乙筐多16个，原来相差16×2＝32个。",
        r: "原来",
        w: "原来",
      },
      {
        s: "小兔",
        l: "小熊",
        u: "块",
        m: 6,
        d: 40,
        a: 0,
        b: 0,
        q: "小熊的饼干是小兔的6倍。小熊吃掉15块后，还比小兔多25块。它们原来各有多少块饼干？",
        h: "小熊吃掉15块，差就少了15块。原来相差25＋15＝40块。",
        r: "原来",
        w: "原来",
      },
      {
        s: "小鱼",
        l: "小鸟",
        u: "张",
        m: 4,
        d: 42,
        a: 0,
        b: 0,
        q: "小鸟的画片是小鱼的4倍。小鱼又得到8张后，还是比小鸟少34张。它们原来各有多少张？",
        h: "小鱼多了8张，两者的差少了8张。原来相差34＋8＝42张。",
        r: "原来",
        w: "原来",
      },
      {
        s: "儿子",
        l: "妈妈",
        u: "岁",
        m: 3,
        d: 26,
        a: -3,
        b: -3,
        q: "妈妈比儿子大26岁。3年后，妈妈的年龄正好是儿子的3倍。两人今年各多少岁？",
        h: "两人都长大3岁，年龄差仍是26岁。先算3年后的年龄。",
        r: "3年后",
        w: "今年",
      },
      {
        s: "小玉",
        l: "爸爸",
        u: "岁",
        m: 5,
        d: 28,
        a: 4,
        b: 4,
        q: "爸爸比小玉大28岁。4年前，爸爸的年龄是小玉的5倍。他们今年各多少岁？",
        h: "年龄差不会变。先用28岁和5倍求4年前的年龄。",
        r: "4年前",
        w: "今年",
      },
      {
        s: "弟弟",
        l: "哥哥",
        u: "岁",
        m: 2,
        d: 6,
        a: -2,
        b: -2,
        q: "哥哥比弟弟大6岁。2年后，哥哥的年龄是弟弟的2倍。兄弟俩今年各多少岁？",
        h: "2年后，两人仍相差6岁。倍数说的是2年后的年龄。",
        r: "2年后",
        w: "今年",
      },
      {
        s: "小冬",
        l: "奶奶",
        u: "岁",
        m: 6,
        d: 55,
        a: 2,
        b: 2,
        q: "奶奶比小冬大55岁。2年前，奶奶的年龄是小冬的6倍。两人今年各多少岁？",
        h: "2年前也相差55岁。先算那时的年龄。",
        r: "2年前",
        w: "今年",
      },
      {
        s: "乙盒",
        l: "甲盒",
        u: "支",
        m: 3,
        d: 20,
        a: -5,
        b: 5,
        q: "甲盒比乙盒多30支笔。从甲盒拿5支放进乙盒后，甲盒的笔是乙盒的3倍。原来两盒各有多少支笔？",
        h: "甲盒少5支，乙盒多5支。移动后相差30－5×2＝20支。",
        r: "移动后",
        w: "原来",
      },
      {
        s: "小月",
        l: "小星",
        u: "枚",
        m: 4,
        d: 24,
        a: 4,
        b: -4,
        q: "小星比小月多16枚邮票。小月送给小星4枚后，小星的邮票是小月的4倍。两人原来各有多少枚？",
        h: "小月少4枚，小星多4枚。赠送后相差16＋4×2＝24枚。",
        r: "赠送后",
        w: "原来",
      },
      {
        s: "乙组",
        l: "甲组",
        u: "朵",
        m: 5,
        d: 36,
        a: -6,
        b: 0,
        q: "甲组比乙组多做了42朵纸花。乙组又做了6朵后，甲组的纸花是乙组的5倍。两组原来各做了多少朵？",
        h: "只有乙组增加6朵，现在相差42－6＝36朵。",
        r: "现在",
        w: "原来",
      },
      {
        s: "小松",
        l: "小竹",
        u: "颗",
        m: 5,
        d: 32,
        a: -6,
        b: 6,
        q: "小竹比小松多44颗棋子。小竹送给小松6颗后，小竹的棋子是小松的5倍。两人原来各有多少颗棋子？",
        h: "小竹少6颗，小松多6颗。赠送后相差44－6×2＝32颗。",
        r: "赠送后",
        w: "原来",
      },
    ],
    lt = {
      help: '<circle cx="12" cy="12" r="9.4"/><path d="M9 9a3.1 3.1 0 1 1 4.7 2.6c-1.6.9-1.7 1.5-1.7 2.1m0 3.2h.01"/>',
      fx: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M15.8 8.6a5 5 0 0 1 0 6.8M19 5a10 10 0 0 1 0 14"/>',
      mute: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
      book: '<path d="M12 6C8 3.8 5 3.8 2 4.5v14q5-1.3 10 1.3 5-2.6 10-1.3v-14Q17 3 12 6v13.8M5.5 9l3 .4M15.5 9.4l3-.4"/>',
      flag: '<path d="M5 21V4q3-2 8 0t7 0v10q-3 2-7 0t-8 0M5 3v1"/>',
      note: '<path d="M16 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6M2 8h4m-4 5h4m-4 4h4M11 11l8-8 2.6 2.6-8 8-3.6.9Z"/>',
      close: '<path d="M6 6l12 12M6 18 18 6"/>',
      arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
      back: '<path d="m13 6-6 6 6 6M7 12h14"/>',
      shuffle:
        '<path d="M21 8h-6m6 0V2M3 16h6m-6 0v6m18-14a9.4 9.4 0 0 0-17.2 1M3 16a9.4 9.4 0 0 0 17.2-1"/>',
      play: '<path d="M6 4.6q0-2 2-1l12 7.4q1.6 1 0 2L8 20.4q-2 1-2-1Z" fill="currentColor" />',
      plus: '<path d="M5 12h14M12 5v14"/>',
      minus: '<path d="M5 12h14"/>',
      drag: '<path d="M2 12h20m-5-5 5 5-5 5M7 7l-5 5 5 5"/>',
      finger:
        '<path d="M10 13V5.5a2 2 0 0 1 4 0v5l5 1q2 .4 2 2.5l-1 5q0 2-2.2 2h-6q-1.4 0-2.7-1.5L4 13q-1.4-2.5 2-3l4 3M3 5l3 1m11-3-1 3"/>',
      bulb: '<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4M9 8q0-2 2-2.5"/>',
      check: '<path d="M4 12.5 9.5 18 20 6"/>',
      star: '<path fill="currentColor" d="m12 2 3 6.6 7.3.8-5.5 4.9 1.5 7.1-6.3-3.7-6.3 3.7 1.5-7.1-5.5-4.9L9 8.6Z"/>',
      grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    },
    o = (t) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lt[t]}</svg>`;
  I("[data-icon]").forEach((t) => (t.innerHTML = o(t.dataset.icon)));
  const w = r("#stage"),
    P = r(".veil"),
    Z = r(".notice");
  let O;
  function E(t) {
    Z.textContent = t;
    Z.hidden = false;
    clearTimeout(O);
    O = setTimeout(() => (Z.hidden = true), 2500);
  }
  const X = "garden.diff.1";
  let i = {
    done: [],
    wrong: [],
    sound: true,
    group: 0,
  };
  try {
    const t = JSON.parse(localStorage.getItem(X));
    t &&
      [t.done, t.wrong].every((e) => Array.isArray(e) && e.every((n) => x[n])) &&
      ((i.done = [...new Set(t.done)]),
      (i.wrong = [...new Set(t.wrong)]),
      (i.sound = t.sound !== false),
      [0, 1, 2].includes(t.group) && (i.group = t.group));
  } catch {}
  function q() {
    try {
      localStorage.setItem(X, JSON.stringify(i));
    } catch {
      E("浏览器未能保存，进度只在本页保留");
    }
  }
  function B() {
    const t = r("#fx");
    t.innerHTML = o(i.sound ? "fx" : "mute");
    t.title = i.sound ? "关闭游戏音效" : "打开游戏音效";
    t.setAttribute("aria-label", t.title);
  }
  const J = (t) => {
      var e;
      return (
        ((e = document.getElementById("snd-" + t)) == null ? undefined : e.textContent) ||
        "./audio/" + t + ".mp3"
      );
    },
    C = new Audio(),
    M = new Audio();
  let v = null;
  function g(t) {
    !i.sound || !C.paused || ((M.src = J(t)), (M.volume = 0.52), M.play().catch(() => {}));
  }
  function b() {
    C.pause();
    v &&
      ((v.innerHTML = o("fx")),
      v.setAttribute("aria-label", v.title),
      v.classList.remove("playing"),
      (v = null));
  }
  C.onended = b;
  function ct(t) {
    let e = t === v;
    b();
    M.pause();
    !e &&
      ((v = t),
      t.classList.add("playing"),
      (t.innerHTML = o("stop")),
      t.setAttribute("aria-label", "停止朗读"),
      (C.src = J("q" + t.dataset.track)),
      C.play().catch((n) => {
        n.name !== "AbortError" && v === t && (b(), E("请检查音频文件后重试"));
      }));
  }
  const K = (t, e = "朗读题目") =>
      `<button type="button" class="read" title="${e}" aria-label="${e}" data-track="${t}" data-c="speak">${o("fx")}</button>`,
    u = (t, e, n = "primary", s = "") =>
      `<button type="button" class="${n}" data-c="${t}" ${s ? 'aria-label="' + s + '"' : ""}>${e}</button>`,
    Q = ["看懂差和倍", "找出隐藏的差", "变化前与变化后"];
  let $ = "learn",
    a = 3,
    d = 6,
    m = 0,
    h = null,
    c = null;
  function Y() {
    const t = $ === "quiz" ? (c.review ? "review" : "map") : $;
    I("nav button").forEach((e) => {
      t === e.dataset.c ? e.setAttribute("aria-current", "page") : e.removeAttribute("aria-current");
    });
    r("#count").textContent = i.wrong.length || "";
  }
  function R(t) {
    b();
    h = null;
    $ = t;
    Y();
    Z.hidden = true;
    t === "learn" ? ((m = 0), et()) : t === "map" ? st() : t === "review" ? ft() : mt();
    window.scrollTo(0, 0);
  }
  function T(t) {
    const e = t.m - 1,
      n = t.d / e,
      s = n * t.m;
    return {
      n: e,
      one: n,
      total: s,
      s: n + t.a,
      l: s + t.b,
    };
  }
  const F = () => ({
      s: "小兔",
      l: "小熊",
      u: "根",
      m: a,
      d: (a - 1) * d,
      a: 0,
      b: 0,
      r: "",
      w: "",
      h: "",
    }),
    j = (t, e = "") => `<b class="${e}">${t}</b>`;
  function D() {
    return `<div class="question">${K(25 + (a - 2) * 10 + d - 1)}小熊收的胡萝卜是小兔的${j(a + " 倍", "blue")}，<i class="break"></i>比小兔多${j((a - 1) * d + " 根", "red")}。<span>小兔和小熊各收了多少根胡萝卜？</span></div>`;
  }
  function dt() {
    return '<svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M.5 0V2 Q.5 6 3 6H46Q50 6 50 13 Q50 6 54 6H97Q99.5 6 99.5 2V0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  }
  function _(t, e) {
    const n = T(t),
      s = $ === "learn",
      l = s && !e,
      f = e >= 2 ? n.one : "1份";
    let k = "";
    for (let y = 0; y < t.m; y++) k += `<span class="${e === 1 && !y ? "pale" : ""}">${f}</span>`;
    return `<div class="first"><span>${f}</span></div>
 <div class="tip">${l ? o("finger") + "拖动圆钮，改变倍数" : e >= 2 ? `1 份＝${n.one} ${t.u}` : `${t.s}的数量是 1 份`}</div>
 <div class="divider"></div>
 <div class="lower">${k}</div>
 <div class="delta">${dt()}<b>${e === 1 ? `多 ${n.n} 份` : `多 ${t.d} ${t.u}`}</b></div>`;
  }
  function tt(t, e) {
    const n = $ === "learn" && !e,
      s = $ === "learn";
    return `<div class="plot ${n ? "free" : ""} ${s ? "portraits" : ""}" style="--den:${n ? 5 : t.m};--mult:${t.m}">
 <div class="rowlabel small">${s ? '<span class="face bun"></span>' : ""}${t.s}</div>
 <div class="rowlabel big">${s ? '<span class="face cub"></span>' : ""}${t.l}</div>
 <div class="ruler" aria-label="${t.s}1份，${t.l}${t.m}份，相差${t.d}${t.u}" role="img"><div class="marks">${_(t, e)}</div></div>
 ${n ? `<div class="touch"><button class="knob" role="slider" aria-label="小熊收的数量是小兔的几倍" aria-valuemin="2" aria-valuemax="5" aria-valuenow="${a}" aria-valuetext="${a}倍">${o("drag")}</button></div>` : ""}</div>`;
  }
  function z(t, e, n, s) {
    return `<div class="dial ${t}"><span>${e}</span>${u(t + "-", o("minus"), "adjust", "减少" + e)}<strong>${n}<small>${s}</small></strong>${u(t + "+", o("plus"), "adjust", "增加" + e)}</div>`;
  }
  function et() {
    const t = F();
    w.innerHTML = `<section class="lesson ${m ? "solving" : ""}"><div id="story">${D()}</div>
 ${tt(t, m)}
 ${
   m
     ? ut(t)
     : `<div class="controlbar">${z("times", "倍数", a, "倍")}${z("gap", "相差", t.d, "根")}</div>
 <div class="actions">${u("change", o("shuffle") + "换一题", "secondary")}${u("forward", o("play") + "分步解题")}</div>`
 }
 </section>`;
    m || nt();
  }
  function nt() {
    for (const [t, e, n, s] of [
      ["times", a, 2, 5],
      ["gap", d, 1, 10],
    ])
      ((r('[data-c="' + t + '-"]').disabled = e === n), (r('[data-c="' + t + '+"]').disabled = e === s));
  }
  function L(t, e) {
    if (((t = Math.max(2, Math.min(5, t))), (e = Math.max(1, Math.min(10, e))), t === a && e === d)) return;
    const n = t < a || e < d;
    b();
    a = t;
    d = e;
    const s = F();
    r("#story").innerHTML = D();
    r(".plot").style.setProperty("--mult", a);
    r(".marks").innerHTML = _(s, 0);
    r(".ruler").setAttribute("aria-label", `小兔1份，小熊${a}份，相差${s.d}根`);
    r(".knob").setAttribute("aria-valuenow", a);
    r(".knob").setAttribute("aria-valuetext", a + "倍");
    r(".times strong").innerHTML = a + "<small>倍</small>";
    r(".gap strong").innerHTML = s.d + "<small>根</small>";
    nt();
    g(n ? "erase" : "key");
  }
  function ut(t) {
    const e = T(t),
      [n, s, l] = [
        [
          "相差几份？",
          `${a}－1＝${e.n}（份）`,
          `小熊有 ${a} 份，减去和小兔一样的 1 份，多出的 ${e.n} 份就是 ${t.d} 根。`,
        ],
        ["小兔收了多少根？", `${t.d}÷${e.n}＝${d}（根）`, `把 ${t.d} 根平均分成 ${e.n} 份，每份有 ${d} 根。`],
        [
          "小熊收了多少根？",
          `${d}×${a}＝${a * d}（根）`,
          `每份有 ${d} 根，小熊占 ${a} 份，一共收了 ${a * d} 根。`,
        ],
        [
          "验算一下",
          `${a * d}－${d}＝${t.d}，${a * d}÷${d}＝${a}`,
          `差和倍数都对了！小兔收了 ${d} 根，小熊收了 ${a * d} 根。`,
        ],
      ][m - 1];
    return `<div class="walk" aria-live="polite"><div class="stephead"><em>${m} / 4</em>${n}${K(64 + m, "朗读讲解")}${u("reset", "返回调节", "textbtn")}</div><strong>${s}</strong><p>${l}</p></div>
 <div class="actions">${u("prev", o("back") + (m === 1 ? "调一调" : "上一步"), "secondary")}${m === 4 ? u("map", o("flag") + "去闯关") : u("forward", "下一步" + o("arrow"))}</div>`;
  }
  w.addEventListener("pointerdown", (t) => {
    if (!t.target.closest(".knob") || t.button !== 0 || h) return;
    const e = r(".touch").getBoundingClientRect();
    h = {
      id: t.pointerId,
      start: t.clientX,
      v: a,
      unit: e.width / 5,
    };
    r(".knob").setPointerCapture(t.pointerId);
  });
  w.addEventListener("pointermove", (t) => {
    (h == null ? undefined : h.id) === t.pointerId && L(h.v + Math.round((t.clientX - h.start) / h.unit), d);
  });
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"])
    w.addEventListener(t, (e) => {
      (h == null ? undefined : h.id) === e.pointerId && (h = null);
    });
  document.addEventListener("keydown", (t) => {
    if (!P.hidden) {
      t.key === "Escape" && A();
      t.key === "Tab" &&
        (t.preventDefault(),
        (document.activeElement === r(".close") ? r(".popup .primary") : r(".close")).focus());
      return;
    }
    if (t.target.closest(".knob")) {
      const e = {
        ArrowLeft: a - 1,
        ArrowDown: a - 1,
        ArrowUp: a + 1,
        ArrowRight: a + 1,
        Home: 2,
        End: 5,
      }[t.key];
      e && (t.preventDefault(), L(e, d));
    }
  });
  const W = (t) =>
    Array.from(
      {
        length: 8,
      },
      (e, n) => t * 8 + n,
    );
  function U(t) {
    return W(t).filter((e) => i.done.includes(e)).length;
  }
  function N(t) {
    return W(t).find((e) => !i.done.includes(e)) ?? t * 8;
  }
  function st() {
    const t = i.group,
      e = W(t)
        .map((n) => {
          const s = i.done.includes(n),
            l = i.wrong.includes(n),
            f = l ? "待复习" : s ? "已通过" : "第 " + (n + 1) + " 题";
          return u(
            "q" + n,
            `<b>${n + 1}</b><span>${o(l ? "note" : s ? "star" : "play")}${f}</span>`,
            "tile " + (l ? "marked" : s ? "passed" : n === N(t) ? "current" : ""),
            "第" + (n + 1) + "题 " + (l || s ? f : "开始"),
          );
        })
        .join("");
    w.innerHTML = `<section class="maps"><div class="headrow"><h2>闯关练习</h2><span class="reward">${o("star")} ${i.done.length} / 24</span></div>
 <div class="groups">${["基础", "进阶", "挑战"].map((n, s) => u("g" + s, n + `<small>${U(s)}/8</small>`, "group " + (t === s ? "selected" : ""))).join("")}</div>
 <h3>${Q[t]}</h3><div class="tiles">${e}</div>
 ${u("q" + N(t), (U(t) === 8 ? "再练一次" : U(t) ? "继续闯关" : "开始闯关") + o("arrow"))}</section>`;
  }
  function ft() {
    w.innerHTML = `<section class="maps"><div class="headrow"><h2>错题本</h2><span>待复习 ${i.wrong.length} 题</span></div>
 ${
   i.wrong.length
     ? `<p>重新做一遍，不用提示就答对的题会自动移出。</p><div class="wronglist">
 ${i.wrong.map((t) => u("w" + t, `<span>第 ${t + 1} 题</span><p>${x[t].q}</p>${o("arrow")}`, "reviewitem")).join("")}</div>`
     : `<div class="empty"><div class="sticker"></div><h3>${i.done.length ? "没有待复习的题啦！" : "错题本还是空的"}</h3><p>闯关时答错的题会收在这里，方便再练一次。</p></div>${u("map", o("flag") + "去闯关")}`
 }</section>`;
  }
  function ht(t, e) {
    e || ((i.group = Math.floor(t / 8)), q());
    c = {
      i: t,
      review: e,
      missed: false,
      solved: false,
      hints: 0,
      offset: Math.max(0, i.wrong.indexOf(t)),
    };
    R("quiz");
  }
  function mt() {
    const { i: t, review: e } = c,
      n = x[t],
      s = (l) =>
        `<label class="entry ${l}"><span>${n[l]}</span><input id="${l}" type="text" inputmode="numeric" maxlength="5" pattern="[0-9]*" enterkeyhint="${l === "s" ? "next" : "done"}" autocomplete="off" aria-label="${n[l]}${n.w}的数量（${n.u}）" placeholder="？"><span>${n.u}</span></label>`;
    w.innerHTML = `<section class="task">
 <div class="headrow">${u(e ? "review" : "map", o("grid") + (e ? "错题本" : "选关"), "textbtn")}<span class="lessonname">${Q[Math.floor(t / 8)]}</span><b>第 ${t + 1} 题</b></div>
 <div class="meter"><div style="width:${((t % 8) + 1) * 12.5}%"></div></div>
 <div class="challenge">${K(t + 1)}${n.q.replace(/\d+/g, (l) => j(l, "blue"))}</div>
 <div class="answers"><h3>${n.w ? "填写" + n.w + "的数量" : "填一填"}</h3><div class="fields">${s("s")}${s("l")}</div></div>
 <p id="feedback" role="status"></p>
 <div class="actions" id="checks">${u("hint", o("bulb") + "看提示", "secondary")}${u("check", "提交答案" + o("check"))}</div>
 <div id="analysis"></div></section>`;
  }
  function rt(t) {
    const e = T(t),
      n = [
        [t.l + "比" + t.s + "多几份？", `${t.m}－1＝${e.n}（份）`],
        [t.s + "占 1 份", `${t.d}÷${e.n}＝${e.one}（${t.u}）`],
        [t.l + "占 " + t.m + " 份", `${e.one}×${t.m}＝${e.total}（${t.u}）`],
      ];
    if (t.a || t.b) {
      const s = (l, f) =>
        f ? `${l}${f > 0 ? "＋" : "－"}${Math.abs(f)}＝${l + f}（${t.u}）` : `${l} ${t.u}（不变）`;
      n.push([`再算${t.w}的数量`, `${t.s}　${s(e.one, t.a)}<br>${t.l}　${s(e.total, t.b)}`]);
    }
    return n;
  }
  function pt() {
    const t = x[c.i],
      e = rt(t),
      n = c.hints,
      s = n > e.length;
    r("#analysis").innerHTML = `<div class="details">
 <h3>${c.solved ? "解题过程" : "分步提示"}${t.r ? " · 先看" + t.r : ""}</h3>
 <p>${t.h || `把${t.s}的数量看作 1 份，${t.l}的数量就是 ${t.m} 份。`}</p>
 ${tt(t, Math.min(n - 1, 3))}
 ${e
   .slice(0, n - 1)
   .map((f, k) => `<div class="line"><em>${k + 1}</em><div>${f[0]}<strong>${f[1]}</strong></div></div>`)
   .join("")}
 ${s ? u("up", c.solved ? "返回答题区" : "回去填答案", "secondary") : u("hint", "再看一步" + o("arrow"), "secondary")}</div>`;
    r("#checks button").textContent = "收起讲解";
    const l = r("#analysis");
    l.getBoundingClientRect().bottom > innerHeight - 16 &&
      (n === 1 || c.solved
        ? l.scrollIntoView({
            block: "start",
          })
        : r(".details button").scrollIntoView({
            block: "end",
          }));
  }
  function vt(t) {
    if (c.hints && !t) {
      c.hints = 0;
      r("#analysis").innerHTML = "";
      r("#checks button").innerHTML = o("bulb") + (c.solved ? "看讲解" : "看提示");
      return;
    }
    c.solved || (c.assisted = true);
    c.hints = c.solved ? 1 + rt(x[c.i]).length : c.hints + 1;
    g("hint");
    pt();
  }
  function at() {
    const { i: t, review: e } = c,
      n = x[t],
      s = T(n),
      l = r("#feedback");
    if (c.solved) return;
    const f = ["s", "l"].find((p) => !r("#" + p).value.length);
    if (f) {
      l.textContent = "先填好两个答案，再提交吧。";
      r("#" + f).focus();
      return;
    }
    document.activeElement.blur();
    const k = ["s", "l"].filter((p) => {
      const H = r("#" + p),
        V = Number(H.value) !== s[p];
      H.parentElement.classList.toggle("no", V);
      H.parentElement.classList.toggle("yes", !V);
      H.setAttribute("aria-invalid", String(V));
      return V;
    });
    if (k.length) {
      c.missed = true;
      i.wrong.includes(t) || i.wrong.push(t);
      q();
      Y();
      g("retry");
      l.textContent =
        k.length === 1
          ? `再算算${n[k[0]]}${n.w}的数量，另一个答对了！`
          : n.a || n.b
            ? `要填的是${n.w}的数量，看看提示再试试。`
            : "再想一想，相差的份数是倍数减去 1。";
      return;
    }
    c.solved = true;
    b();
    const y = i.wrong.includes(t),
      G = y && !c.missed && !c.assisted;
    G && (i.wrong = i.wrong.filter((p) => p !== t));
    i.done.includes(t) || i.done.push(t);
    q();
    Y();
    I(".entry input").forEach((p) => (p.readOnly = true));
    l.className = "success";
    l.innerHTML =
      o("star") +
      (G
        ? "答对啦，已从错题本移出！"
        : y
          ? "答对啦！下次独立答对就能移出错题本。"
          : i.done.length === 24
            ? "全对！24 道题都通过了！"
            : "答对啦！" + n.s + s.s + n.u + "，" + n.l + s.l + n.u + "。");
    const S = e ? i.wrong.filter((p) => p !== t) : [],
      it = e
        ? S.length
          ? "下一道错题"
          : "回错题本"
        : t === 23
          ? "查看进度"
          : t % 8 === 7
            ? "下一组"
            : "下一题",
      ot = e ? (S.length ? "w" + S[c.offset % S.length] : "review") : t === 23 ? "map" : "q" + (t + 1);
    r("#checks").innerHTML = u("hint", o("bulb") + "看讲解", "secondary") + u(ot, it + o("arrow"));
    g(t % 8 === 7 ? "star" : "open");
    c.hints && ((c.hints = 0), (r("#analysis").innerHTML = ""));
    gt();
  }
  function gt() {
    const t = document.createElement("div");
    t.className = "sprinkles";
    for (let e = 0; e < 26; e++) {
      const n = document.createElement("i");
      n.style.cssText = `--x:${Math.random() * 100}%;--t:${(0.6 + Math.random() * 0.7).toFixed(2)}s;--angle:${e * 23}deg`;
      t.append(n);
    }
    document.body.append(t);
    setTimeout(() => t.remove(), 1550);
  }
  w.addEventListener("input", (t) => {
    const e = t.target;
    e.matches(".entry input") &&
      ((e.value = e.value
        .replace(/[０-９]/g, (n) => String.fromCharCode(n.charCodeAt(0) - 65248))
        .replace(/\D/g, "")),
      e.parentElement.classList.remove("no", "yes"),
      e.removeAttribute("aria-invalid"),
      (r("#feedback").textContent = ""));
  });
  w.addEventListener("keydown", (t) => {
    !t.target.matches(".entry input") ||
      t.key !== "Enter" ||
      c.solved ||
      (t.preventDefault(), t.target.id === "s" ? r("#l").focus() : at());
  });
  function A() {
    P.hidden = true;
    r('[data-c="help"]').focus({
      preventScroll: true,
    });
  }
  document.addEventListener("click", (t) => {
    if (t.target === P) {
      A();
      return;
    }
    const e = t.target.closest("[data-c]");
    if (!e || e.disabled) return;
    const n = e.dataset.c;
    if (n === "speak") return ct(e);
    if (n === "help") {
      b();
      P.hidden = false;
      r(".close").focus();
      return;
    }
    if (n === "close") return A();
    if (n === "fx") {
      i.sound = !i.sound;
      M.pause();
      B();
      q();
      g("key");
      E(i.sound ? "游戏音效已开启" : "游戏音效已关闭，仍可点按读题");
      return;
    }
    if (n === "learn" || n === "map" || n === "review") {
      R(n);
      g("flip");
      return;
    }
    if (n === "times-" || n === "times+") return L(a + (n.endsWith("+") ? 1 : -1), d);
    if (n === "gap-" || n === "gap+") return L(a, d + (n.endsWith("+") ? 1 : -1));
    if (n === "change") {
      L(2 + ((a - 1 + Math.floor(Math.random() * 3)) % 4), 1 + ((d + Math.floor(Math.random() * 9)) % 10));
      return;
    }
    if (n === "forward" || n === "prev" || n === "reset") {
      b();
      m = n === "reset" ? 0 : Math.min(4, m + (n === "forward" ? 1 : -1));
      et();
      g(m === 4 ? "open" : "flip");
      innerHeight > 500 &&
        r(".actions").getBoundingClientRect().bottom > innerHeight - 10 &&
        r(".actions").scrollIntoView({
          block: "end",
        });
      return;
    }
    if (/^g\d$/.test(n)) {
      i.group = +n.slice(1);
      q();
      st();
      g("key");
      return;
    }
    if (/^[wq]\d+$/.test(n)) {
      ht(+n.slice(1), n[0] === "w");
      g("flip");
      return;
    }
    if (n === "check") return at();
    if (n === "hint") return vt(!!e.closest("#analysis"));
    n === "up" &&
      r(".challenge").scrollIntoView({
        block: "start",
      });
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (b(), M.pause());
  });
  B();
  R("learn");
})();
