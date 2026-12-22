(() => {
  const he = [
      {
        a: 11,
        b: 3,
        type: "share",
        text: "小兔把11颗草莓平均分给3只松鼠，每只最多分到几颗？还剩几颗？",
        qUnit: "颗",
        rUnit: "颗",
        reason: "每只分到3颗，共分出9颗。剩下2颗，不够再给每只分1颗。",
      },
      {
        a: 9,
        b: 2,
        type: "share",
        text: "把9朵小花插进2个花瓶，每瓶一样多。每瓶最多插几朵？还剩几朵？",
        qUnit: "朵",
        rUnit: "朵",
        reason: "每瓶插4朵，正好用去8朵。剩下1朵，不能让两瓶都多插1朵。",
      },
      {
        a: 23,
        b: 4,
        type: "share",
        text: "果园有23棵树苗，平均种在4行里。每行最多种几棵？还剩几棵？",
        qUnit: "棵",
        rUnit: "棵",
        reason: "每行种5棵，4行共种20棵。剩下3棵，再给每行种1棵还差1棵。",
      },
      {
        a: 32,
        b: 5,
        type: "share",
        text: "手工课上，32张彩纸平均分给5个小组。每组最多分几张？还剩几张？",
        qUnit: "张",
        rUnit: "张",
        reason: "每组分6张，5组用去30张。剩下2张，不够再分一轮。",
      },
      {
        a: 51,
        b: 7,
        type: "share",
        text: "把51本绘本放到7层书架上，每层一样多。每层最多放几本？还剩几本？",
        qUnit: "本",
        rUnit: "本",
        reason: "每层放7本，7层放了49本。还剩2本，不够每层再放1本。",
      },
      {
        a: 68,
        b: 8,
        type: "share",
        text: "野餐前，把68块饼干平均装进8个餐盒。每盒最多装几块？还剩几块？",
        qUnit: "块",
        rUnit: "块",
        reason: "每盒装8块，共装64块。剩下4块，比餐盒的个数少，不能再平均分一轮。",
      },
      {
        a: 8,
        b: 5,
        type: "pack",
        text: "小兔采了8个梨，每5个装满一袋。能装满几袋？还剩几个梨？",
        qUnit: "袋",
        rUnit: "个",
        reason: "装满1袋用去5个梨，剩下3个，不够再装满一袋。",
      },
      {
        a: 17,
        b: 4,
        type: "pack",
        text: "果摊有17个苹果，每4个装满一篮。能装满几篮？还剩几个苹果？",
        qUnit: "篮",
        rUnit: "个",
        reason: "4篮装了16个苹果，剩下1个。满篮的数量是商，剩下的苹果数是余数。",
      },
      {
        a: 22,
        b: 3,
        type: "pack",
        text: "小熊用22颗山楂做糖葫芦，每3颗穿一串。能穿几串？还剩几颗？",
        qUnit: "串",
        rUnit: "颗",
        reason: "穿好7串用去21颗，还剩1颗，不能再穿成一串。",
      },
      {
        a: 35,
        b: 6,
        type: "pack",
        text: "35名同学玩接力赛，每6人组成一队。能组成几队？还剩几人？",
        qUnit: "队",
        rUnit: "人",
        reason: "5队共有30人。剩下5人，还差1人才能再组成一队。",
      },
      {
        a: 47,
        b: 8,
        type: "pack",
        text: "小兔把47枚邮票贴进邮册，每页贴满8枚。能贴满几页？还剩几枚？",
        qUnit: "页",
        rUnit: "枚",
        reason: "贴满5页共用了40枚。剩下7枚，还不能贴满下一页。",
      },
      {
        a: 85,
        b: 9,
        type: "pack",
        text: "花店把85枝向日葵扎成花束，每9枝扎一束。能扎几束？还剩几枝？",
        qUnit: "束",
        rUnit: "枝",
        reason: "9束花用去81枝，剩下4枝，比一束需要的9枝少。",
      },
      {
        a: 13,
        b: 6,
        type: "ceil",
        text: "要把13个桃子全部装进盒子，每盒最多装6个。至少需要几个盒子？",
        qUnit: "个",
        rUnit: "个",
        reason: "装满2个盒子后还剩1个桃子。这个桃子也要装盒，所以至少要3个盒子。",
      },
      {
        a: 19,
        b: 4,
        type: "ceil",
        text: "19人到湖上划船，每条船最多坐4人。大家同时出发，至少要租几条船？",
        qUnit: "条",
        rUnit: "人",
        reason: "4条船坐满后还有3人没上船，要再租1条，至少要5条船。",
      },
      {
        a: 26,
        b: 5,
        type: "ceil",
        text: "小兔用推车运26筐橘子，每趟最多运5筐。全部运完至少要几趟？",
        qUnit: "趟",
        rUnit: "筐",
        reason: "运完5趟还剩1筐，要再跑1趟才能运完，所以至少要6趟。",
      },
      {
        a: 34,
        b: 8,
        type: "ceil",
        text: "34名同学一起看图书，每张桌子最多坐8人。至少需要几张桌子？",
        qUnit: "张",
        rUnit: "人",
        reason: "4张桌子坐满后还有2人没座位。他们也需要座位，所以至少要5张桌子。",
      },
      {
        a: 43,
        b: 7,
        type: "ceil",
        text: "小鹿要把43张照片全贴进相册，每页最多贴7张。至少要用几页？",
        qUnit: "页",
        rUnit: "张",
        reason: "贴满6页后还剩1张照片。这张照片得贴在新的一页，所以至少用7页。",
      },
      {
        a: 74,
        b: 9,
        type: "ceil",
        text: "果园有74棵葡萄苗，每排最多种9棵。要全部种下，至少要种几排？",
        qUnit: "排",
        rUnit: "棵",
        reason: "种满8排还剩2棵。要种下全部树苗，就得再种1排，至少要9排。",
      },
      {
        a: 10,
        b: 3,
        type: "floor",
        text: "小兔带了10元，每杯苹果汁3元。最多能买几杯？",
        qUnit: "杯",
        rUnit: "元",
        reason: "买3杯花了9元，剩下1元不够再买一杯，所以最多买3杯。",
      },
      {
        a: 16,
        b: 5,
        type: "floor",
        text: "用16颗彩珠做手链，每条手链需要5颗。最多能做几条手链？",
        qUnit: "条",
        rUnit: "颗",
        reason: "做好3条还剩1颗，少于一条需要的5颗，最多做3条。",
      },
      {
        a: 27,
        b: 4,
        type: "floor",
        text: "小刺猬有27个车轮，每辆玩具车要装4个车轮。最多能装好几辆车？",
        qUnit: "辆",
        rUnit: "个",
        reason: "装好6辆车后还剩3个车轮，凑不齐4个，所以最多装好6辆。",
      },
      {
        a: 38,
        b: 6,
        type: "floor",
        text: "小兔有38枚星星贴纸，每6枚能换一张书签。最多能换几张书签？",
        qUnit: "张",
        rUnit: "枚",
        reason: "换了6张后只剩2枚贴纸，不够再换一张，所以最多换6张。",
      },
      {
        a: 55,
        b: 7,
        type: "floor",
        text: "果园用55米彩带装饰花坛，每个花坛用7米。最多能装饰几个花坛？",
        qUnit: "个",
        rUnit: "米",
        reason: "装饰7个花坛后还剩6米，离7米还差1米，所以最多装饰7个。",
      },
      {
        a: 77,
        b: 8,
        type: "floor",
        text: "小猴有77块积木，每座小桥需要8块。最多能搭成几座小桥？",
        qUnit: "座",
        rUnit: "块",
        reason: "搭成9座后还剩5块积木，不够再搭一座完整的小桥，所以最多搭成9座。",
      },
    ],
    Ke = {},
    select = (e) => document.querySelector(e),
    B = (e) => Array.from(document.querySelectorAll(e)),
    w = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    V = (e) => Ke[e] || "./" + e,
    Oe = {
      apple:
        '<path stroke="#c43c2b" fill="#ff5637" d="M12 8C1 2 1 17 8 21q1 1 4 0c8 4 13-17 0-13Z"/><path stroke="#408938" fill="#9de641" d="M12 7q0-6 7-5-1 5-7 5"/><path stroke="#fff" d="M7 11q-1 1-1 3"/>',
      play: '<path d="M6 4v16l13-8z" fill="currentColor"/>',
      pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
      erase: '<path d="M2 12 8 5h13v14H8z"/><path d="m11 9 6 6m0-6-6 6"/>',
      loop: '<path d="M3 11a9 9 0 0 1 16-4l1 2M21 4v6h-6M21 13a9 9 0 0 1-16 4l-1-2M3 20v-6h6"/>',
      tower:
        '<path fill="#fa6954" d="M8.5 3h7v8h-7z"/><path fill="#ffcc3e" d="M4 12h7.5v8H4z"/><path fill="#46c0fa" d="M12.5 12H20v8h-7.5z"/>',
      cube: '<path fill="#5ad9ae" d="m12 2 9 5v10l-9 5-9-5V7z"/><path fill="#7bc9ff" d="m3 7 9 5v10l-9-5z"/><path fill="#fff396" d="m3 7 9 5 9-5-9-5z"/>',
      calc: '<rect x="3" y="2" width="18" height="20" rx="4" fill="#ffac4b"/><rect x="6" y="5" width="12" height="5" rx="2" fill="#fff"/><path stroke="#894122" d="M7 16h4m-2-2v4m5-2h3"/>',
      star: '<path stroke="#de8611" fill="#ffcd21" d="M12 2 15 8.1l6.9 1-5 4.9 1.2 7-6.1-3.3L5.8 21 7 14 2 9.1l6.9-1Z"/><path stroke="#fff8bb" d="m10 9 2-4"/>',
      sound: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9q2.6 3 0 6m3-9q5 6 0 12"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      hint: '<path d="M9 17c0-4-4-5-4-9a7 7 0 0 1 14 0c0 4-4 5-4 9Z" fill="#ffc925" stroke="#ce7d11"/><path d="M8 9q0-3 3-4" stroke="#fffad5"/><path d="M9.5 20h5M11 22h2" stroke="#735441"/>',
      redo: '<path d="M4 9a8.5 8.5 0 1 1 .6 7M4 4v6h6"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      go: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      ok: '<path d="m4 12 5 5L20 6"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      pin: '<path d="M5 22V4q4-3 7 0t8 0v10q-4 3-8 0t-7 0" fill="#fa6c55" stroke="#be4b37"/>',
      swap: '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
      bin: '<path d="M4 6h16M9 3h6M6 6l1 15h10l1-15M10 10v6m4-6v6"/>',
      edit: '<path d="M4 15 16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
      hand: '<path d="m9 13-3-2c-2-1-4 1-2 3l5 6c2 2 8 2 10-1 1-2 1-6 1-8L13 8V4a2 2 0 0 0-4 0z" fill="#fff"/><path d="M5 4H3M17 4h2"/>',
    },
    c = (e) =>
      `<svg class="ic ${e}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${Oe[e]}</svg>`;
  function u(e, t, s = "", a = "", i = "", d = "") {
    return `<button type="button" data-act="${e}" data-v="${a}" class="${s}" ${i ? 'aria-label="' + i + '"' : ""} ${d}>${t}</button>`;
  }
  const me = ["分一分", "竖式练习", "生活闯关"],
    ve = ["apple", "calc", "pin"],
    ge = "orchard.divide.v1",
    q = select("#voice"),
    N = select("#fx"),
    F = select("#veil"),
    Y = select("article"),
    Q = select("#stage"),
    ye = select("#desk");
  let l = {
    sound: true,
    stars: [0, 0, 0],
    passed: [],
    miss: [],
    story: 0,
  };
  var fe;
  try {
    const e = JSON.parse(localStorage.getItem(ge));
    ((fe = e == null ? undefined : e.stars) == null ? undefined : fe.length) === 3 &&
      Array.isArray(e.passed) &&
      Array.isArray(e.miss) &&
      (l = e);
  } catch {}
  let r = 0,
    n = null,
    L = "",
    J = null,
    H = 0,
    be = 0,
    ie = 0,
    m = 0,
    p = null;
  const R = () => l.stars.reduce((e, t) => e + t, 0);
  function Z() {
    try {
      localStorage.setItem(ge, JSON.stringify(l));
    } catch {}
  }
  function W(e) {
    clearTimeout(ie);
    select("output").textContent = e;
    ie = setTimeout(() => (select("output").textContent = ""), 1750);
  }
  function I(e) {
    l.sound && (N.pause(), (N.src = V("audio/" + e + ".mp3")), (N.volume = 0.49), N.play().catch(() => {}));
  }
  function k() {
    H++;
    clearTimeout(be);
    q.onended = q.onerror = null;
    q.pause();
    B(".speaking").forEach((e) => e.classList.remove("speaking"));
  }
  function U(e, t, s = false) {
    const a = t == null ? undefined : t.classList.contains("speaking");
    if ((k(), a || (!s && !l.sound))) return;
    const i = H,
      d = [].concat(e);
    t == null || t.classList.add("speaking");
    const f = () => {
      H === i && (k(), W("请再点一次喇叭"));
    };
    function g() {
      if (i !== H) return;
      if (!d.length) {
        k();
        return;
      }
      const h = d.shift();
      q.src = V("audio/" + (typeof h == "number" ? "n" + h : h) + ".mp3");
      q.onended = () => {
        i === H && (be = setTimeout(g, 60));
      };
      q.onerror = f;
      q.play().catch(f);
    }
    g();
  }
  const re = (e = "rule", t = "点读") => u("say", c("sound"), "listen", e, t);
  function $(e, t, s) {
    k();
    y();
    L = e;
    clearTimeout(ie);
    select("output").textContent = "";
    F.hidden &&
      ((J = document.activeElement),
      (select("main").inert = true),
      (F.hidden = false),
      document.body.classList.add("lock"));
    Y.innerHTML = u("exit", c("close"), "closeBtn", "", "关闭") + `<h2 id="title">${t}</h2>${s}`;
    Y.scrollTop = 0;
    Y.focus({
      preventScroll: true,
    });
  }
  function _() {
    k();
    L = "";
    F.hidden = true;
    select("main").inert = false;
    Y.innerHTML = "";
    document.body.classList.remove("lock");
    J == null ||
      J.focus({
        preventScroll: true,
      });
  }
  function ee() {
    select(".stars").innerHTML = c("star") + "<b>" + (R() > 99 ? "99+" : R()) + "</b>";
    select(".stars").setAttribute("aria-label", "我的星星，共 " + R() + " 颗");
    const e = select("[data-act=sound]");
    e.innerHTML = c(l.sound ? "sound" : "mute");
    e.setAttribute("aria-label", l.sound ? "关闭声音" : "打开声音");
  }
  function He() {
    document.body.dataset.mode = r;
    select("nav").innerHTML = me
      .map((e, t) => u("mode", c(ve[t]) + e, "tab", t, "", 'aria-pressed="' + (r === t) + '"'))
      .join("");
  }
  function Ye() {
    const e = document.createElement("div");
    e.className = "party";
    e.setAttribute("aria-hidden", "true");
    e.innerHTML = w(24)
      .map(
        (t) => `<i style="--d:${t * 15}deg;--len:${75 + Math.random() * 106}px;--t:${(t % 6) * 0.023}s"></i>`,
      )
      .join("");
    ye.append(e);
    setTimeout(() => e.remove(), 1110);
  }
  const Ue = ["苹果", "橘子", "梨", "草莓"],
    Fe = ["小兔", "小熊", "小猫", "熊猫", "小狐", "考拉"],
    le = (e, t = "", s = "") =>
      `<img src="${V("images/" + e + ".webp")}" alt="${s}" class="${t}" draggable="false">`,
    ke = {
      share: "平均分",
      pack: "按组分",
      ceil: "至少需要",
      floor: "最多可以",
    },
    Ge = (e, t, s) =>
      '<div class="switch">' +
      e.map((a, i) => u(t, a, "", i, a, 'aria-pressed="' + (i === s) + '"')).join("") +
      "</div>";
  function M(e, t, s = {}) {
    return {
      a: e,
      b: t,
      q: Math.floor(e / t),
      r: e % t,
      field: "q",
      vals: {
        q: "",
        r: "",
        p: "",
        z: "",
      },
      done: false,
      pack: 0,
      fruit: 0,
      order: [],
      hint: 0,
      wrong: "",
      ...s,
    };
  }
  function te(e) {
    const t = he[e];
    return M(t.a, t.b, {
      item: t,
      i: e,
    });
  }
  const Me = [M(14, 4), M(23, 5), te(l.story)],
    j = () => {
      var e;
      return ["floor", "ceil"].includes((e = n.item) == null ? undefined : e.type);
    },
    Le = () => (r === 1 ? ["q", "p", "r"] : j() ? ["q", "r", "z"] : ["q", "r"]),
    ne = {
      q: "商",
      p: "乘积",
      r: "余数",
      z: "答案",
    },
    Ae = (e) => {
      var t;
      return {
        q: n.q,
        r: n.r,
        p: n.q * n.b,
        z: n.q + +(((t = n.item) == null ? undefined : t.type) === "ceil"),
      }[e];
    },
    Se = () => n.a + " ÷ " + n.b,
    we = () => n.b + " × " + n.q + " + " + n.r + " = " + n.a;
  function T(e, t = "") {
    const s = ne[e] + (t ? "，" + t : "");
    return u(
      "focus",
      "<span>" + (n.vals[e] || "?") + "</span>" + (t ? "<small>" + t + "</small>" : ""),
      "slot " + e,
      e,
      s,
      `data-slot="${e}"`,
    );
  }
  function Ze() {
    const e =
        r === 2 ? "商（" + n.item.qUnit + "）" : r === 0 ? (n.pack ? "商 · 盒数" : "商 · 每人几个") : "商",
      t = r === 2 ? "余数（" + n.item.rUnit + "）" : "余数";
    return `<div class="eq"><b>${n.a}</b> ÷ <b>${n.b}</b> = ${T("q", e)}<span class="dots">······</span>${T("r", t)}</div>`;
  }
  function je() {
    const { a: e, b: t } = n;
    Q.innerHTML = `<div class="row"><h2>${c("calc")}列竖式</h2>${u("set", c("edit") + "自己出题", "light")}</div>
 <div class="paper"><div class="long">
 <em>商</em>${T("q")}<span class="divisor">${t}</span><b class="divide">${e}</b><em>被除数</em>
 <em>乘积</em>${T("p")}<i></i><em>余数</em>${T("r")}
 </div></div>
 <div id="steps"></div>`;
  }
  function Je() {
    if (r !== 1) return;
    const e = {
      q: "想一想，" + n.b + " 乘几最接近 " + n.a + "，又不超过它？",
      p: "乘一乘，除数 × 商，积写在被除数下方。",
      r: "减一减，被除数减去乘积，得到余数。",
    };
    select("#steps").innerHTML = n.done ? "验算通过，" + we() : e[n.field];
  }
  function qe() {
    const { i: e, item: t } = n;
    Q.innerHTML = `<div class="row"><h2>${c("pin")}第 ${e + 1} 关 <small>/ 24</small></h2>${u("levels", "选关 " + c("down"), "light")}</div>
 <div class="story"><div class="friend">${le("pet" + (e % 6))}<span>${ke[t.type]}</span></div>
 <p>${t.text.replace(/\d+/g, (s) => "<strong>" + s + "</strong>")}</p></div>
 <div class="insight">${n.done ? (t.type === "ceil" ? "要把剩下的也算上，答案是商加 1。" : t.type === "floor" ? "只能计算完整的份数，答案就是商。" : t.type === "pack" ? "商表示装满或分成的整份数。" : "商表示平均每份分到的数量。") : j() ? (t.type === "ceil" ? "想一想，剩下的也要安排吗？" : "想一想，剩下的够再凑一份吗？") : "先列除法算式，再说说商和余数各表示什么。"}</div>`;
  }
  function ce() {
    y();
    k();
    S();
    n = Me[r];
    He();
    ee();
    Q.className = ["orchard", "vertical", "life"][r];
    r === 0 && Ee();
    r === 1 && je();
    r === 2 && qe();
    Ie();
  }
  function Ie() {
    let e = r === 1 ? "算一算" : "填一填";
    const t = u("say", c("sound") + "听算式", "listen", "math", "听算式"),
      s = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "del"];
    ye.innerHTML = `<div class="row"><h2>${c("edit")}${e}</h2><div class="right">${t}${u("swap", c("loop") + (r === 2 ? "换一关" : "换一题"), "light")}</div></div>
 ${r === 1 ? '<div class="mathline">' + Se() + " = " + (n.done ? n.q + (n.r ? " …… " + n.r : "") : "？") + '</div><div class="short">' + ["q", "p", "r"].map((a) => T(a, ne[a])).join("") + "</div>" : Ze()}
 ${j() ? '<div class="last">' + ["至少需要", "至少要租", "至少要运", "至少需要", "至少要用", "至少要种", "最多能买", "最多能做", "最多能装好", "最多能换", "最多能装饰", "最多能搭成"][n.i - 12] + T("z") + n.item.qUnit + "</div>" : ""}
 <div id="feedback" role="status"></div>
 ${n.done ? Re() : '<div class="keys">' + s.map((a) => u("key", a === "clear" ? "清空" : a === "del" ? c("erase") : a, a === "clear" || a === "del" ? a : "", a, a === "del" ? "退格" : "")).join("") + "</div>"}
 <div class="actions">${n.done ? u("replay", c("redo") + "再练", "mild") + u("next", (r === 2 ? (n.i === 23 ? "看进度" : "下一关") : "下一题") + c("go"), "coral") : u("hint", c("hint") + "提示", "mild") + u("check", c("ok") + "检查答案", "coral")}</div>`;
    se();
    K();
  }
  function Re() {
    const { q: e, r: t, b: s, item: a } = n;
    let i =
      r === 2
        ? a.reason
        : r === 1
          ? "被除数 = 除数 × 商 + 余数"
          : (n.pack ? "装满了 " + e + " 盒" : "每人分到 " + e + " 个") +
            "，" +
            (t ? "还剩 " + t + " 个。" : "正好分完。");
    return `<div class="result"><strong>${c("star")} 答对啦！</strong><p>${i}</p><div>${we()}${re("verify", "听验算")}</div></div>`;
  }
  function se() {
    B("[data-slot]").forEach((e) => {
      const t = e.dataset.slot;
      e.querySelector("span").textContent = n.vals[t] || "?";
      e.setAttribute("aria-label", ne[t] + (n.vals[t] !== "" ? "，" + n.vals[t] : "，待填写"));
      e.classList.toggle("active", !n.done && n.field === t);
      e.classList.toggle("bad", n.wrong === t);
      e.disabled = n.done;
    });
    Je();
  }
  function K(e = "", t = "") {
    const s = select("#feedback");
    s.className = t;
    s.innerHTML =
      e ||
      (n.done
        ? "余数 " + n.r + " ＜ 除数 " + n.b
        : r === 1
          ? "按顺序填出商、乘积和余数"
          : r === 2
            ? "算一算，再回答问题"
            : "余数要比除数小哦！");
  }
  function Te(e) {
    n.done || ((n.field = e), (n.wrong = ""), (n.replace = true), se(), K());
  }
  function xe(e) {
    if (n.done) return;
    const t = n.field,
      s = n.vals,
      a = Le();
    if (e === "clear") (a.forEach((i) => (s[i] = "")), (n.field = "q"));
    else if (e === "del")
      (!s[t] && a.indexOf(t) > 0 && (n.field = a[a.indexOf(t) - 1]), (s[n.field] = s[n.field].slice(0, -1)));
    else {
      const i = t === "p" || t === "z" || (t === "q" && r === 0 && n.a >= 10 * n.b) ? 2 : 1;
      if (
        ((n.replace || s[t] === "0" || s[t].length >= i) && (s[t] = ""),
        (s[t] += e),
        s[t].length >= i ||
          s[t] === "0" ||
          (t === "p" && Number(s[t]) * 10 > n.a) ||
          (t === "q" && Number(s[t]) * 10 * n.b > n.a))
      ) {
        const d = a.slice(a.indexOf(t) + 1).find((f) => !s[f]);
        d && (n.field = d);
      }
    }
    n.replace = false;
    n.wrong = "";
    se();
    K();
  }
  function We() {
    if (n.done) return;
    const { a: e, b: t, q: s, r: a } = n,
      i = [
        r === 0
          ? n.pack
            ? "每装满一盒就记 1，数一数满盒。"
            : "每人都拿到 1 个，才算分完一轮。"
          : "先找最大的商，让 " + t + " × 商 不超过 " + e + "。",
        t + " × " + s + " = " + t * s + "，再多一份就超过 " + e + " 了。",
        e + " − " + s * t + " = " + a + "，余数是 " + a + "。",
      ];
    j() &&
      i.push(
        n.item.type === "ceil"
          ? "剩下的也要安排，要在商的基础上再加 1。"
          : "只算完整的份数，答案和商一样大。",
      );
    K(c("hint") + i[n.hint++ % i.length], "tip");
  }
  function O(e, t) {
    n.field = e;
    n.replace = true;
    n.wrong = e;
    se();
    K(t, "error");
    r === 2 && !l.miss.includes(n.i) && (l.miss.push(n.i), Z());
    I("no");
    U("try");
  }
  function De() {
    if (n.done) return;
    const { a: e, b: t, vals: s, q: a, r: i } = n;
    for (const f of Le())
      if (s[f] === "") {
        Te(f);
        K("先填好" + ne[f] + "，再检查吧。", "error");
        return;
      }
    if (+s.r >= t) return O("r", "余数必须小于 " + t + "，再检查一下商和余数。");
    if (+s.q !== a)
      return O(
        "q",
        +s.q > a ? "商偏大，" + t + " × " + s.q + " 超过了 " + e + "。" : "商偏小，还可以多分一份。",
      );
    if (r === 1 && +s.p !== a * t) return O("p", "再算算，" + t + " × " + a + " 是多少？");
    if (+s.r !== i) return O("r", "剩下多少？算算 " + e + " − " + a * t + "。");
    if (j() && +s.z !== Ae("z"))
      return O(
        "z",
        n.item.type === "ceil" ? "要全部安排好，剩下的也要算上。" : "只算完整的份数，不够一份的不能算。",
      );
    y();
    n.done = true;
    n.wrong = "";
    r === 0 && $e();
    r === 2
      ? (l.passed.includes(n.i) || (l.passed.push(n.i), l.stars[2]++),
        (l.miss = l.miss.filter((f) => f !== n.i)),
        (l.story = (n.i + 1) % 24),
        qe())
      : l.stars[r]++;
    Z();
    ee();
    Ie();
    Ye();
    const d = r === 2 && l.passed.length === 24;
    I(d ? "finish" : "bell");
    U(d ? "end" : "win");
  }
  const G = () => Ue[n.fruit],
    oe = (e = "") => le("fruit" + n.fruit, e),
    Ce = () => n.a - n.order.length,
    x = () => Ce() === n.r;
  function Ee() {
    const e = (s) => u("set", s + c("down"), "num", "", s + "，修改题目"),
      t = n.pack
        ? `有 ${e(n.a)} 个${G()}，每 ${e(n.b)} 个装一盒`
        : `把 ${e(n.a)} 个${G()}平均分给 ${e(n.b)} 个小伙伴`;
    Q.innerHTML = `<div class="row">${Ge(["平均分", "按组分"], "type", n.pack)}
 ${u("fruit", c("swap") + "换水果", "light")}</div>
 <div class="task">${t}</div>
 <div class="tray"><div class="count"></div><div class="pile"></div></div>
 <div id="cue" role="status"></div><div id="friends"></div>
 <div class="buttons">${u("reset", c("redo") + "重来", "mild")}${u("step", c("hand") + (n.pack ? "装一盒" : "分一轮"), "gold")}${u("auto", "", "green")}</div>`;
    ae();
  }
  function ue(e, t, s, a) {
    return `<span class="crate ${a}"><span class="lip"></span><b>${t ? oe("tiny") : ""}${t}${n.pack ? " / " + n.b : " 个"}</b></span>`;
  }
  function ae() {
    const { a: e, b: t, pack: s, order: a } = n,
      i = Ce(),
      d = x(),
      f = select(".count");
    f.classList.toggle("end", d);
    f.innerHTML = d ? (i ? "剩 " + i + " 个" : "正好分完") : "待分 " + i + " 个";
    const g = select(".pile"),
      h = i > 27 ? 4 : i > 16 ? 3 : i > 7 ? 2 : 1,
      D = Math.ceil(i / h);
    g.style.setProperty("--cols", Math.max(D, 1));
    g.style.setProperty("--rows", Math.min(h, 4));
    g.classList.toggle("end", d);
    g.innerHTML = i
      ? w(i)
          .map((v) => u("give", oe(), "produce", v, G() + "，点一下分出一个"))
          .join("")
      : '<div class="none">' + c("ok") + " 没有剩余，余数是 0</div>";
    const C = select("#friends"),
      E = Math.floor(a.length / t),
      Be = a.length % t;
    if (((C.className = s ? "boxes" : "pets"), s)) {
      const v = E + +!d;
      C.classList.toggle("many", v > 5);
      C.classList.toggle("small", v > 10);
      C.innerHTML =
        w(v)
          .map((b) => {
            const P = b === E ? Be : t;
            return u(
              "receive",
              `<span class="produceBox">${w(P)
                .map(() => oe())
                .join("")}</span>` + ue(b, P, P === t, "case"),
              "target" + (b === E ? " open" : ""),
              b,
              "第" + (b + 1) + "盒，已装" + P + "个",
            );
          })
          .join("") || "<strong>不够装满一盒，商是 0</strong>";
    } else
      (C.style.setProperty("--n", t),
        (C.innerHTML = w(t)
          .map((v) => {
            const b = a.filter((P) => P === v).length;
            return u(
              "receive",
              le("pet" + v, "pet") + ue(v, b, false, ""),
              "target" + (b === E && !d ? " open" : ""),
              v,
              Fe[v] + "已分到" + b + "个",
            );
          })
          .join("")));
    const de = select("#cue");
    de.className = d ? "final" : "";
    de.innerHTML = d
      ? (s ? "装满 " + E + " 盒" : "每人分到 " + E + " 个") +
        "，" +
        (i ? "还剩 " + i + " 个，" + (s ? "不够再装一盒" : "不够再分一轮") : "正好分完！")
      : m
        ? "正在" + (s ? "装盒" : "分水果") + "，还剩 " + i + " 个"
        : c("hand") + "拖动" + G() + "，或点" + (s ? "盒子装一装" : "小动物分一分");
    d && (clearInterval(m), (m = 0));
    Xe();
  }
  function Xe() {
    const e = select("[data-act=auto]");
    e &&
      ((e.innerHTML = m ? c("pause") + "暂停" : c("play") + (n.pack ? "自动装" : "自动分")),
      (e.disabled = select("[data-act=step]").disabled = x() || n.done),
      (select("[data-act=step]").disabled = !!m || x() || n.done));
  }
  function y() {
    m && (clearInterval(m), (m = 0), r === 0 && select("#cue") && ae());
  }
  function Pe() {
    const e = n.order.slice(n.order.length - (n.order.length % n.b));
    return n.pack ? Math.floor(n.order.length / n.b) : w(n.b).find((t) => !e.includes(t));
  }
  function Ve(e, t) {
    if (!e || !t || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const s = t.getBoundingClientRect(),
      a = document.createElement("img");
    a.src = V("images/fruit" + n.fruit + ".webp");
    a.className = "flying";
    a.style.cssText = `left:${e.left + e.width / 2 - 17}px;top:${e.top + e.height / 2 - 17}px`;
    document.body.append(a);
    const i = s.left + s.width / 2 - e.left - e.width / 2,
      d = s.bottom - 20 - e.top - e.height / 2;
    a.animate(
      [
        {
          transform: "scale(1)",
        },
        {
          transform: `translate(${i}px,${d}px) scale(.5)`,
        },
      ],
      {
        duration: 290,
        easing: "ease-in",
        fill: "forwards",
      },
    ).onfinish = () => a.remove();
  }
  function A(e = -1, t = false, s = null) {
    var g;
    if (n.done || x()) {
      W(n.r ? "只剩 " + n.r + " 个，不够" + (n.pack ? "再装一盒" : "每人再分 1 个") : "已经分完啦");
      return;
    }
    const a = B(".target.open");
    if (e !== -1 && !a.some((h) => +h.dataset.v === e)) {
      W(n.pack ? "这盒已经满了。" : "先给这一轮还没分到的小伙伴吧！");
      I("no");
      return;
    }
    const i = t ? n.b - (n.order.length % n.b) : 1,
      d = B(".produce").reverse(),
      f = [];
    for (let h = 0; h < i; h++) {
      const D = e !== -1 ? e : Pe();
      n.order.push(D);
      f.push([s || ((g = d[h]) == null ? undefined : g.getBoundingClientRect()), D]);
    }
    ae();
    I("drop");
    for (const [h, D] of f) Ve(h, B(".target")[D]);
  }
  function Qe() {
    if (m) {
      y();
      return;
    }
    x() || ((m = setInterval(() => A(), n.a > 20 ? 255 : 420)), A());
  }
  function $e() {
    for (y(); !x();) n.order.push(Pe());
    ae();
  }
  function S() {
    var e, t;
    p &&
      ((p.node.style.opacity = ""),
      (e = p.ghost) == null || e.remove(),
      (t = select(".over")) == null || t.classList.remove("over"),
      (p = null));
  }
  function ze(e) {
    var t;
    return (t = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : t.closest(".target");
  }
  let Ne = 0;
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".produce");
    !t ||
      L ||
      m ||
      n.done ||
      x() ||
      !e.isPrimary ||
      e.button !== 0 ||
      ((p = {
        x: e.clientX,
        y: e.clientY,
        node: t,
        id: e.pointerId,
      }),
      t.setPointerCapture(e.pointerId));
  });
  document.addEventListener("pointermove", (e) => {
    var a, i;
    if (!p || p.id !== e.pointerId) return;
    const { clientX: t, clientY: s } = e;
    if (!(!p.ghost && Math.hypot(t - p.x, s - p.y) < 6)) {
      if (!p.ghost) {
        const d = p.node.querySelector("img").cloneNode();
        d.className = "ghost";
        document.body.append(d);
        p.ghost = d;
        p.node.style.opacity = 0.22;
      }
      p.ghost.style.transform = `translate3d(${t - 23}px,${s - 28}px,0)`;
      (a = select(".over")) == null || a.classList.remove("over");
      (i = ze(e)) == null || i.classList.add("over");
    }
  });
  document.addEventListener("pointerup", (e) => {
    if (!p || p.id !== e.pointerId) return;
    if (!p.ghost) {
      S();
      return;
    }
    const t = ze(e),
      s = p.ghost.getBoundingClientRect();
    Ne = performance.now() + 330;
    S();
    t && A(+t.dataset.v, false, s);
  });
  document.addEventListener("pointercancel", S);
  function z(e, t = true) {
    L && _();
    Me[r] = e;
    r === 2 && ((l.story = e.i), Z());
    ce();
    t && window.scrollY > 30 && window.scrollTo(0, 0);
  }
  function _e() {
    if (r === 2) return te((n.i + 1) % he.length);
    const e = (a) => Math.floor(Math.random() * a);
    let t, s;
    do ((s = 2 + e(r ? 8 : 5)), (t = (1 + e(r ? 9 : Math.min(8, Math.floor(32 / s)))) * s + 1 + e(s - 1)));
    while ((t > 36 && !r) || (t === n.a && s === n.b));
    return M(t, s, {
      pack: n.pack,
      fruit: n.fruit,
    });
  }
  function et() {
    z(
      r === 2
        ? te(n.i)
        : M(n.a, n.b, {
            pack: n.pack,
            fruit: n.fruit,
          }),
    );
  }
  function tt() {
    $(
      "record",
      "我的星星",
      `<div class="bigstar">${c("star")} ${R()}</div>
 <div class="lines">${me.map((e, t) => "<div>" + c(ve[t]) + e + "<b>" + l.stars[t] + " 颗</b></div>").join("")}</div>
 <p>生活闯关已完成 ${l.passed.length} / 24 关，每关首次答对得一颗星。</p>
 ${u("levels", "去选关" + c("go"), "green")}`,
    );
  }
  function pe() {
    const e = (t) =>
      w(6)
        .map((s) => {
          const a = t * 6 + s;
          return u(
            "choose",
            a + 1,
            (l.miss.includes(a) ? "again" : l.passed.includes(a) ? "pass" : "") +
              (r === 2 && n.i === a ? " now" : ""),
            a,
            "第" + (a + 1) + "关",
          );
        })
        .join("");
    $(
      "levels",
      "生活闯关 · " + l.passed.length + "/24",
      `<p class="legend"><b>绿色已过关</b>　<span>橙色再练练</span></p>${Object.values(ke)
        .map((t, s) => "<h3>" + t + '</h3><div class="levels">' + e(s) + "</div>")
        .join(
          "",
        )}${l.miss.length ? u("choose", "再练错题（" + l.miss.length + "）", "gold", l.miss[0]) : ""}`,
    );
  }
  function nt() {
    const e = (t, s, a, i, d) =>
      `<div class="numberSet"><label for="${t}">${s}<small>${i} ~ ${d}</small></label>${u("less", "−", "", t, "减少" + s)}<input id="${t}" type="number" inputmode="numeric" step="1" min="${i}" max="${d}" value="${a}" required>${u("more", "+", "", t, "增加" + s)}</div>`;
    $(
      "set",
      "自己出题",
      e("a", r ? "被除数" : G() + "总数", n.a, 1, r ? 89 : 36) +
        e("b", r ? "除数" : n.pack ? "每盒个数" : "伙伴人数", n.b, 2, r ? 9 : 6) +
        '<p id="customNote"></p>' +
        u("confirm", "开始练习" + c("go"), "green"),
    );
    X();
  }
  function X() {
    const e = select("#a").valueAsNumber,
      t = select("#b").valueAsNumber;
    let s = "";
    !select("#a").checkValidity() || !select("#b").checkValidity()
      ? (s = "请填入范围内的整数。")
      : r === 1 && e >= 10 * t && (s = "练习一位数的商，请减小被除数或增大除数。");
    select("#customNote").textContent = s || e + " ÷ " + t + " = ？";
    select("[data-act=confirm]").disabled = !!s;
    return !s;
  }
  function st() {
    $(
      "help",
      "怎么玩",
      (r === 0
        ? "<p>点题目里的数字可以自己出题。点水果、点小动物或拖动水果，都能分。也可以点自动演示。</p>"
        : r === 1
          ? "<p>先在被除数的个位上方写商，再写除数与商的乘积。用被除数减去这个积，得到余数。</p>"
          : "<p>点「听算式」可以听对应的除法算式。先算出商和余数，再想一想，剩下的也需要安排吗？</p>") +
        `<div class="lessons"><h3>平均分 ${re("share", "听平均分口诀")}</h3>14 个苹果平均分给 4 人，每人 3 个，还剩 2 个。<h3>按组分 ${re("rule", "听装盒口诀")}</h3>14 个苹果每 4 个装一盒，装满 3 盒，还剩 2 个。</div>
 <p><b>余数一定比除数小。</b>刚好分完，余数填 0。验算时，用除数乘商再加余数，看是否等于被除数。</p>${u("exit", "知道啦", "green")}`,
    );
  }
  function at(e, t) {
    l.sound || ((l.sound = true), Z(), ee());
    U(
      t === "verify"
        ? [n.b, "multiply", n.q, "plus", n.r, "equal", n.a]
        : t !== "math"
          ? t
          : [n.a, "divide", n.b, ...(n.done ? ["equal", n.q, ...(n.r ? ["yu", n.r] : [])] : ["ask"])],
      e,
    );
  }
  function it(e) {
    const { act: t, v: s } = e.dataset,
      a = Number(s);
    if (t === "say") return at(e, s);
    if (t === "sound") {
      l.sound = !l.sound;
      k();
      N.pause();
      ee();
      Z();
      I("tap");
      W(l.sound ? "声音已打开" : "声音已关闭");
      return;
    }
    switch ((["check", "give", "receive", "step", "auto", "reset"].includes(t) || I("tap"), t)) {
      case "help":
        return st();
      case "record":
        return tt();
      case "exit":
        return _();
      case "mode":
        if (r === a) return;
        y();
        r = a;
        ce();
        window.scrollTo(0, 0);
        return;
      case "type":
        n.pack !== a &&
          z(
            M(n.a, n.b, {
              pack: a,
              fruit: n.fruit,
            }),
          );
        return;
      case "fruit":
        y();
        n.fruit = (n.fruit + 1) % 4;
        Ee();
        return;
      case "set":
        return nt();
      case "less":
      case "more": {
        const i = select("#" + s);
        t === "less" ? i.stepDown() : i.stepUp();
        X();
        return;
      }
      case "confirm":
        X() &&
          z(
            M(+select("#a").value, +select("#b").value, {
              pack: n.pack,
              fruit: n.fruit,
            }),
          );
        return;
      case "give":
      case "receive":
        if (performance.now() < Ne) return;
        if (m) {
          y();
          return;
        }
        return A(t === "give" ? -1 : a, false, t === "give" ? e.getBoundingClientRect() : null);
      case "step":
        return A(-1, true);
      case "auto":
        return Qe();
      case "reset":
        I("undo");
        return z(
          M(n.a, n.b, {
            pack: n.pack,
            fruit: n.fruit,
          }),
          false,
        );
      case "focus":
        return Te(s);
      case "key":
        return xe(s);
      case "hint":
        return We();
      case "check":
        return De();
      case "levels":
        return pe();
      case "choose":
        y();
        r = 2;
        return z(te(a));
      case "replay":
        return et();
      case "next":
        if (r === 2 && n.i === 23) return pe();
      case "swap":
        return z(_e());
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-act]");
    t && !t.disabled && (!L || F.contains(t)) ? it(t) : e.target === F && _();
  });
  document.addEventListener("input", () => {
    L === "set" && X();
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.altKey || e.metaKey || e.ctrlKey)) {
      if (L) {
        if (e.key === "Escape") _();
        else if (e.key === "Enter" && L === "set" && e.target.tagName === "INPUT")
          select("[data-act=confirm]").click();
        else if (e.key === "Tab") {
          const t = B("article button:not(:disabled),article input");
          e.shiftKey && (e.target === t[0] || e.target === Y)
            ? (e.preventDefault(), t[t.length - 1].focus())
            : !e.shiftKey && e.target === t[t.length - 1] && (e.preventDefault(), t[0].focus());
        }
        return;
      }
      /^[0-9]$/.test(e.key) || e.key === "Backspace" || e.key === "Delete"
        ? (e.preventDefault(),
          n.done || xe(e.key === "Backspace" ? "del" : e.key === "Delete" ? "clear" : e.key))
        : e.key === "Enter" &&
          e.target.tagName !== "BUTTON" &&
          (e.preventDefault(), n.done ? select("[data-act=next]").click() : De());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (k(), y(), S(), N.pause());
  });
  ce();
})();
