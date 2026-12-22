(() => {
  const m = [
      [
        "春水人家",
        "春风梳细柳，[双燕]剪晴空。桥下[轻舟]过，摇开一片红。",
        ["白云", "桃花", "远山", "流水"],
        ["谁的尾巴像一把小剪刀？画上有两只。", "谁穿过桥洞，摇动了水上的桃花倒影？"],
        "一个“梳”字让柳条变成发丝，一个“剪”字让燕尾变成剪刀。最后一句里，你觉得那片红是花瓣，还是倒影？",
        "390ee56cfa2d",
        ["春风", "嫩柳", "双燕", "轻舟", "石桥", "桃花"],
      ],
      [
        "小荷塘",
        "[荷叶]撑青伞，鱼儿伞下游。蜻蜓飞倦了，停在[小荷]头。",
        ["晚霞", "白帆", "水鸟", "青山"],
        ["看看池塘里的大圆叶，谁能给小鱼撑伞？", "蜻蜓脚下是个还没打开的粉色花苞。"],
        "荷叶是伞，小荷是停机坪。顺着小鱼和蜻蜓的眼睛去看，池塘里就有了一个小世界。",
        "e9c3faa7d5c0",
        ["池塘", "荷叶", "蜻蜓", "小鱼", "露珠", "池水"],
      ],
      [
        "秋天的字",
        "[枫叶]红如火，秋江落日圆。[雁群]排个字，写在白云边。",
        ["柳条", "春雨", "小船", "雪花"],
        ["画面左上角，哪种叶子一到秋天就变红？", "哪一群候鸟能在空中排成“人”字？"],
        "把天空想成一张纸，雁群就是会移动的字。抬头看一看，今天的天空写了些什么？",
        "62d53bc2822d",
        ["枫叶", "秋江", "落日", "雁阵", "白帆", "晚霞"],
      ],
      [
        "雪里香",
        "[白雪]铺庭院，[红梅]探过墙。风儿才一碰，抖落满身香。",
        ["炊烟", "明月", "荷花", "柳絮"],
        ["什么从冬日的天空落下，把院子铺白了？", "墙头伸出哪种红色的花，风一吹就送来香味？"],
        "“探”像有人伸头张望，“碰”又像小伙伴在打招呼。两个动作连起来，花香也活泼起来了。",
        "99ed25e52f3e",
        ["窗灯", "红梅", "白雪", "远山", "寒风", "小院"],
      ],
      [
        "捞月亮",
        "石桥[弯]似月，月影[落]船边。小桨轻轻[划]，星光洒满船。",
        ["跑", "叫", "闻"],
        [
          "桥拱是什么形状？它像一弯新月。",
          "月亮的倒影仿佛从天上掉到了船旁。",
          "小桨在水里向后拨，船便前进了。",
        ],
        "先看桥的形状，再看水里的月光。小桨一动，整片倒映的夜空就碎成了亮点。",
        "05b39ab900b7",
        ["明月", "纸灯", "倒影", "船桨", "星光", "春夜"],
      ],
      [
        "池上音乐会",
        "细雨[敲]荷叶，青蛙[唱]小调。水珠排着队，挨个往下[跳]。",
        ["抱", "读", "缝"],
        [
          "雨点把荷叶当成了小鼓，像鼓手一样做什么？",
          "青蛙开了口，能把小调怎么样？",
          "水珠离开叶子，像小朋友从台阶上跃下来。",
        ],
        "雨点是鼓手，青蛙是歌手，小水珠还会跳舞。试着把这三种声音和动作连起来读。",
        "692ff8b5662f",
        ["细雨", "荷塘", "青蛙", "歌声", "水珠", "绿伞"],
      ],
      [
        "松鼠的粮仓",
        "秋风[摇]小树，金扇[落]纷纷。松鼠[藏]松果，偷偷数几轮。",
        ["尝", "吹", "读"],
        [
          "风吹得树枝来回摆动，像有人用手晃它。",
          "银杏叶像小金扇，从枝头往下飘。",
          "松鼠要把食物收在树洞里，留到冬天再吃。",
        ],
        "不直接说银杏叶，叫它“小金扇”，颜色和形状就都有了。猜猜松鼠反复数松果时在想什么。",
        "346e07d5497d",
        ["银杏", "松果", "松鼠", "金扇", "秋风", "树洞"],
      ],
      [
        "雪地小画家",
        "夜里雪花[飘]，晨光[照]树梢。谁来[画]梅朵？原是小花猫。",
        ["钓", "藏", "听"],
        [
          "雪花随着风在空中轻轻飞舞。",
          "清早的阳光落在树梢，用哪个字写光线？",
          "雪地是纸，小猫的脚掌是笔。它要用笔做什么？",
        ],
        "先让读者看到一朵朵小梅花，再揭晓脚印的主人。把答案藏到末句，读者就愿意跟着你猜。",
        "7ef997fad6b2",
        ["小猫", "雪地", "梅花", "清晨", "脚印", "阳光"],
      ],
      [
        "放纸鸢",
        "纸鸢乘风过花田，一根细线牵[蓝天]。我在田头轻抖线，白云也到我[身边]。",
        ["山谷", "屋顶", "河畔", "门口"],
        [
          "风筝往高处飞，到了哪里？找和“田”读起来相应的词。",
          "我一拉线，白云仿佛挨着我了。和“天”同韵的词是哪一个？",
        ],
        "田、天、边，收尾时听起来很亲近。一根细线连着手和天空，把“白云也被牵来”的想象带进了诗里。",
        "d5a34aa2c493",
        ["纸鸢", "细线", "花田", "春风", "白云", "远山"],
      ],
      [
        "萤火读书",
        "一弯新月挂竹尖，小小书生坐[窗前]。流萤也爱听故事，一盏微灯落[书边]。",
        ["门外", "山顶", "竹叶", "池里"],
        [
          "孩子坐在哪里读书？那里能看到窗外的竹林，收尾和“尖”相近。",
          "小小的灯停在书本旁，找出与“前”相应的词。",
        ],
        "不说萤火虫发亮，说它带来“一盏微灯”。试着轻声读“前”和“边”，听听两句的尾音。",
        "b27a92fb16c1",
        ["竹林", "萤火", "窗前", "新月", "书声", "夜色"],
      ],
      [
        "稻香",
        "稻穗弯弯闪金[光]，田间小路送清[香]。水牛驮着斜阳走，一缕炊烟指故乡。",
        ["玉", "波", "风", "凉"],
        ["秋日的稻田闪着什么？轻声读“乡”，找一找尾音。", "走在稻田里，鼻子能闻到什么？它和“乡”读音一样。"],
        "光、香、乡，三个收尾的字互相呼应。先看到金黄，再闻到稻香，最后从远处的炊烟里认出自己的家。",
        "3bf89beae4cb",
        ["稻田", "金浪", "小路", "水牛", "斜阳", "炊烟"],
      ],
      [
        "独钓",
        "漫天飞雪静无声，山影随波淡又[轻]。老叟垂丝江面上，钓来一片好心[情]。",
        ["凉", "远", "暖", "重"],
        [
          "水中的山影淡淡的，像没有重量。找一个韵母是 ing 的字。",
          "钓鱼人心里很开心，填一个和上个空押韵的字。",
        ],
        "轻、情，都以 ing 收尾。写钓鱼却不写鱼，偏说钓起了好心情。你还想从水里钓起什么？",
        "f99b5dbdf3f9",
        ["雪花", "小船", "寒江", "山影", "老翁", "垂钓"],
      ],
      [
        "梨花与蝶",
        "满树梨花白似霜，[一只黄蝶过矮墙]。我追蝴蝶花间去，[衣袖沾来一缕香]。",
        ["一排大雁向南飞", "满船载着月光归"],
        ["第三句要追蝴蝶，先写它怎样到来。", "刚穿过花丛，衣服上会留下什么？找与“墙”同韵的诗句。"],
        "跟着蝴蝶，目光从树上移到墙头，最后落在自己的衣袖上。结尾换成嗅觉，花就离我们更近了。",
        "a4e83123df4b",
        ["梨花", "黄蝶", "花香", "衣袖", "矮墙", "春光"],
      ],
      [
        "山间彩虹",
        "千尺飞泉落碧潭，[水雾轻轻抱住松]。太阳借我七支笔，[半空画出一弯虹]。",
        ["小船摇进芦花里", "月照梨花满院香"],
        ["瀑布撞到岩石上，溅起了什么？", "用太阳借给我的七支彩笔，能画出什么？"],
        "从高高的山峰看到细小的水雾，再仰头看彩虹。试试用手指在画面里划出这条视线。",
        "d9741c0f1a46",
        ["飞瀑", "水雾", "青松", "彩虹", "碧潭", "山顶"],
      ],
      [
        "月饼",
        "一轮明月上东墙，[院里团圆饼正香]。我分一块留给月，[怕它天高夜又长]。",
        ["柳下蜻蜓点水忙", "两只黄鹂飞过江"],
        ["题目里的食物登场了。它在院子里散发着什么？", "我为什么要给月亮留一块月饼？找一句写心事的诗。"],
        "给月亮留一块月饼，是把它当作了家人。写下一个小小的动作，就能让人感受到你的心意。",
        "93c0b1da4651",
        ["明月", "月饼", "桂花", "庭院", "团圆", "茶香"],
      ],
      [
        "雪人",
        "雪后庭前笑语多，[雪人围巾红似火]。麻雀不知他怕痒，[跳上头顶唱支歌]。",
        ["荷塘深处听蛙声", "桃花流水送行舟"],
        ["谁在雪地里戴着围巾？找写雪人模样的那一句。", "谁跳到雪人头上去了？找一句写小鸟动作的诗。"],
        "明明是不会动的雪人，偏说他“怕痒”。如果雪人真的打了个喷嚏，麻雀会怎么样呢？",
        "3dd54e19635c",
        ["雪人", "麻雀", "围巾", "红灯", "松树", "笑声"],
      ],
    ],
    getById = (e) => document.getElementById(e),
    V = getById("main"),
    d = getById("modal"),
    v = getById("voice"),
    W = getById("fx"),
    we = {
      sound: "M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3.1 3.1 0 1 1 5 2.4q-2 1-2 2.6M12 17h.05",
      play: "M4 5h16M4 5v14h16V5M6 3H3a1 1 0 0 0 0 4h1M18 3h3a1 1 0 0 1 0 4h-1M7 10h10M7 14h6M4 19H3a1 1 0 0 0 0 3h3M20 19h1a1 1 0 0 1 0 3h-3",
      pen: "M6 15C6 6 14 1 22 2c0 8-5 16-14 16M2 22 16 8M10 14h6M7 17l1-6",
      book: "M12 6Q8 3 2 4v15q5-1 10 2 5-3 10-2V4q-6-1-10 2v15",
      back: "M15 5l-7 7 7 7",
      go: "M9 5l7 7-7 7",
      next: "M3 12h17m-7-7 7 7-7 7",
      down: "M5 9l7 7 7-7",
      expand: "M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",
      restart: "M3 4v6h6M3 10a9 9 0 1 1 2 9",
      tip: "M9 17q0-2-2-3a7 7 0 1 1 10 0q-2 1-2 3ZM10 21h4",
      yes: "M3 13l6 6L21 5",
      close: "M5 5l14 14M19 5L5 19",
      grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      save: "M5 3h14v18l-7-5-7 5z",
      pic: "M3 4h18v16H3z M3 17l6-6 5 5 3-3 4 4M16 8h.1",
      download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
      pause: "M8 5v14M16 5v14",
      trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7",
      flag: "M5 22V4Q9 1 14 4Q17 6 21 3v11Q18 16 14 14Q9 11 5 15",
    },
    o = (e, t = 20, i = false) =>
      `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="${i ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${e === "pause" ? 3 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${we[e]}"/></svg>`,
    s = (e, t, i = "", l = "", r = "") =>
      `<button type="button" data-a="${e}" data-v="${l}" class="${i}" ${r}>${t}</button>`,
    w = (e) =>
      String(e ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;"),
    ee = (e) => String(e).padStart(2, "0"),
    L = (e) => m[e][0],
    Z = (e, t = false) => "./assets/" + (t ? "t" : "p") + ee(e) + ".webp",
    te = ["看图填词", "炼字传神", "寻找韵脚", "巧接诗句"],
    ye = ["春", "夏", "秋", "冬"],
    Me = "一二三四",
    ie = (e) => Math.floor(e / 4),
    I = () => ({
      id: "",
      scene: a,
      title: "",
      author: "",
      kind: a < 8 ? 5 : 7,
      lines: ["", "", "", ""],
    }),
    ne = "tbl-poet-v1",
    n = {
      sound: true,
      stage: 0,
      finished: [],
      likes: [],
      works: [],
      draft: null,
    };
  let J = null,
    j = true,
    X;
  try {
    Object.assign(n, JSON.parse(localStorage.getItem(ne) || "{}"));
  } catch {
    j = false;
  }
  function S() {
    try {
      localStorage.setItem(ne, JSON.stringify(n));
      j = true;
    } catch {
      j = false;
    }
    return j;
  }
  function M(e) {
    clearTimeout(X);
    getById("toast").textContent = e;
    getById("toast").className = "on";
    X = setTimeout(() => (getById("toast").className = ""), 2300);
  }
  function se(e, t) {
    e.src = t;
    e.volume = e === W ? 0.38 : 1;
    e.play().catch((i) => {
      i.name !== "AbortError" && e === v && M("音频未能播放，请再试一次");
    });
  }
  function K(e) {
    n.sound && se(W, "./audio/fx/" + e + ".mp3");
  }
  let z = -1;
  function ae() {
    document.querySelectorAll("[data-a=listen]").forEach((e) => {
      let t = +e.dataset.v === z && !v.paused;
      e.innerHTML = o(t ? "pause" : "sound", 18) + (t ? "暂停朗读" : "听范诗");
      e.setAttribute("aria-pressed", String(t));
    });
  }
  function ke(e) {
    if (z === e && !v.ended && !v.error) {
      v.paused ? v.play().catch(() => M("请再试一次")) : v.pause();
      return;
    }
    z = e;
    se(v, "./audio/" + m[e][5] + ".mp3");
  }
  v.onplay = v.onpause = v.onended = ae;
  function le() {
    v.pause();
    z = -1;
  }
  function T() {
    d.open && (d.close ? d.close() : d.removeAttribute("open"));
    d.innerHTML = "";
    d.className = "";
    le();
  }
  function q(e, t, i = "") {
    d.innerHTML = `<div class="bar"><h2 id="heading">${w(e)}</h2>${s("close", o("close"), "round", "", 'aria-label="关闭"')}</div>${t}`;
    d.className = i;
    d.open || (d.showModal ? d.showModal() : d.setAttribute("open", ""));
    d.scrollTop = 0;
  }
  d.addEventListener("cancel", (e) => {
    e.preventDefault();
    T();
  });
  d.addEventListener("click", (e) => {
    if (e.target === d) {
      let t = d.getBoundingClientRect();
      (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && T();
    }
  });
  let E = "play",
    a = n.stage,
    u = 0,
    p = [],
    N = [],
    F = "playing",
    f = [],
    h = -1,
    y = null,
    O = 0,
    b = 0;
  function oe() {
    document.querySelector("nav").innerHTML = [
      ["play", "闯关作诗"],
      ["pen", "自由作诗"],
      ["book", "我的诗集"],
    ]
      .map(([e, t]) => s(e, o(e, 19) + t, e === E ? "active" : "", "", E === e ? 'aria-current="page"' : ""))
      .join("");
    getById("volume").innerHTML = o(n.sound ? "sound" : "mute", 20);
    getById("volume").setAttribute("aria-pressed", String(n.sound));
    getById("help").innerHTML = o("help", 20);
  }
  function x(e) {
    T();
    E = e;
    oe();
    e === "play" && Ue();
    e === "pen" && fe();
    e === "book" && Y();
    window.scrollTo(0, 0);
  }
  const Se = (e) => {
      e = e.slice();
      for (let t = e.length - 1; t > 0; t--) {
        let i = Math.floor(Math.random() * (t + 1));
        [e[i], e[t]] = [e[t], e[i]];
      }
      return e;
    },
    R = () => [...m[a][1].matchAll(/\[([^\]]+)\]/g)].map((e) => e[1]),
    re = (e) => m[e][1].replace(/[\[\]]/g, "").match(/[^，。？！]+[，。？！]/g);
  function P(e) {
    a = e;
    n.stage = e;
    S();
    p = R().map(() => "");
    N = Se([...R(), ...m[a][2]]);
    u = 0;
    F = "playing";
    f = [];
    h = -1;
    x("play");
  }
  function ce(e) {
    return `<div class="imagebox"><img src="${Z(e)}" fetchpriority="high" width="760" height="504" alt="${L(e)}，${ye[e % 4]}日诗境图">${s("zoom", o("expand", 17), "zoom", e, 'aria-label="放大看图"')}</div>`;
  }
  function de(e) {
    return `<h1><i></i>${w(e)}<i></i></h1>`;
  }
  function Ue() {
    V.innerHTML = `<div class="above"><div class="left">${s("select", o("grid", 17) + "第 " + ee(a + 1) + " 关" + o("down", 15), "chooser")}<strong>${te[ie(a)]}</strong><span class="label">${a < 8 ? "五言" : "七言"}</span></div>${s("select", `<span>已通关 <b>${n.finished.length}</b> / 16</span><progress max="16" value="${n.finished.length}"></progress>`, "progress")}</div>
 <section class="sheet"><div class="spread">${ce(a)}<div class="poem">${de(L(a))}<div id="verse" class="verse"></div></div></div><div class="bottom" id="bottom"></div></section>
 <div class="below">${s("prev", o("back", 16) + "上一关", "", a - 1, a === 0 ? "disabled" : "")}${s("select", "关卡目录", "")}${s("skip", a === 15 ? "第一关" + o("go", 16) : "下一关" + o("go", 16))}</div>`;
    C();
  }
  const xe = [
    "看图选词，补全小诗",
    "选三个动词，让画面动起来",
    "读一读，找出合适的韵脚",
    "联系上下句，选出两句诗",
  ];
  function C() {
    let e = -1;
    const t = F === "done",
      i = m[a][1].replace(
        /\[([^\]]+)\]/g,
        (r, g) => (
          e++,
          t
            ? `<em>${g}</em>`
            : s(
                "selectSlot",
                p[e] || `<small>${e + 1}</small>`,
                "slot " + (u === e ? "focus " : "") + (f.includes(e) ? "bad " : "") + (p[e] ? "written" : ""),
                e,
                `style="--letters:${g.length}" aria-label="第${e + 1}空 ${p[e] || "待填"}"`,
              )
        ),
      );
    if (
      ((getById("verse").className = "verse " + (a < 8 ? "five" : "seven")),
      (getById("verse").innerHTML = i
        .replace(/([，。？！])/g, "$1|")
        .split("|")
        .filter(Boolean)
        .map((r) => "<div>" + r + "</div>")
        .join("")),
      t)
    ) {
      const r = n.likes.includes(a);
      getById("bottom").innerHTML =
        `<div class="donehead"><b>${o("yes")}闯关成功</b><div>${s("listen", "", "soft", a)}${s("like", o("save", 17, r) + (r ? "已收藏" : "收藏"), "soft", a)}</div></div>
 <p class="comment">${m[a][4]}</p><div class="actions">${s("redo", "再试一次", "text")}${s("rewrite", o("pen", 17) + "我来改写", "outline")}${s(a === 15 ? "select" : "skip", a === 15 ? "关卡目录" : "下一关 " + o("next", 18), "primary")}</div>`;
      ae();
      return;
    }
    let l =
      h >= 0
        ? `<b>第${h + 1}空</b>　${m[a][3][h]}`
        : f.length
          ? "还有 " + f.length + " 处与范诗不同。点红框换词，或保留自己的写法。"
          : xe[ie(a)];
    getById("bottom").innerHTML =
      `<div class="instructions"><div class="status" role="status">${l}</div><div class="tools">${s("hint", o("tip", 18) + (h >= 0 ? "收起" : "提示"), "text")}${s("reset", o("restart", 16) + "重填", "text")}</div></div>
 <div class="answerbar"><div class="choices ${a >= 12 ? "long" : ""}">${N.map((r, g) => s("choose", r, p.includes(r) ? "used" : "", g, p.includes(r) ? 'aria-label="' + r + '，已用，点此移动"' : "")).join("")}</div>
 <div class="check">${s("check", "落笔成诗 " + o("next", 18), "primary")}</div></div>
 ${p.every(Boolean) ? `<div class="variant">${s("rewrite", o("pen", 16) + "把我的版本带去创作", "text")}</div>` : ""}`;
  }
  function pe(e) {
    F !== "done" && ((u = e), h >= 0 && (h = e), C());
  }
  function Le(e) {
    if (!N[e] || F === "done") return;
    const t = p.indexOf(N[e]);
    t >= 0 && (p[t] = p[u]);
    p[u] = t === u ? "" : N[e];
    K("tap");
    f = f.filter((i) => i !== u && i !== t);
    h = -1;
    f.length ? (u = f[0]) : p.includes("") && (u = p.indexOf(""));
    C();
  }
  function Ce() {
    if (F !== "done") {
      if (p.includes("")) {
        pe(p.indexOf(""));
        M("还有空没填，试试下面的选项");
        return;
      }
      if (
        ((f = R()
          .map((e, t) => (e !== p[t] ? t : -1))
          .filter((e) => e >= 0)),
        (h = -1),
        f.length)
      ) {
        u = f[0];
        K("retry");
        C();
        return;
      }
      F = "done";
      K("star");
      n.finished.includes(a) || n.finished.push(a);
      S();
      C();
      getById("bottom").scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    }
  }
  function He(e) {
    n.likes.includes(e) ? (n.likes = n.likes.filter((i) => i !== e)) : n.likes.unshift(e);
    const t = n.likes.includes(e);
    S() ? M(t ? "已收入我的诗集" : "已取消收藏") : M("当前浏览器只能临时保存");
    E === "play" ? C() : (Y(), t || T());
  }
  function $(e = false) {
    const t = te
      .map(
        (i, l) =>
          `<h3>${e ? ["江南四景", "小小发现", "乡间诗意", "童心与想象"][l] : ["一", "二", "三", "四"][l] + " · " + i}</h3><div class="levels">${m
            .slice(l * 4, l * 4 + 4)
            .map((r, g) => {
              let k = l * 4 + g,
                H = k === (e ? n.draft.scene : a);
              return s(
                e ? "scene" : "level",
                `<img src="${Z(k, true)}" alt="" loading="lazy"><span>${L(k)}</span>${!e && n.finished.includes(k) ? "<i>" + o("yes", 15) + "</i>" : ""}`,
                H ? "current" : "",
                k,
              );
            })
            .join("")}</div>`,
      )
      .join("");
    q(e ? "选择诗境" : "关卡目录", t, "directory");
  }
  function B(e) {
    if (
      n.draft &&
      (n.draft.lines.join("") || n.draft.title || n.draft.author) &&
      JSON.stringify(e) !== JSON.stringify(n.draft)
    ) {
      J = e;
      q(
        "保留当前草稿吗？",
        '<p>已有一份草稿。选“回到草稿”可先保存，选“换成新稿”会替换当前草稿，诗集里的作品不受影响。</p><div class="actions">' +
          s("pen", "回到草稿", "outline") +
          s("replace", "换成新稿", "primary") +
          "</div>",
      );
      return;
    }
    n.draft = e;
    S();
    x("pen");
  }
  function Ve() {
    let e = 0;
    const t = m[a][1].replace(/\[([^\]]+)\]/g, (i, l) => p[e++] || l);
    B({
      ...I(),
      title: L(a),
      lines: t.split(/[，。？！]/).filter(Boolean),
    });
  }
  const ve = (e) => [...e.replace(/[，。！？、,.!?\s“”‘’：；…—]/g, "")].length,
    Ke = (e) =>
      e.lines.map((t, i) => t.trim() + (/[，。！？,.!?]$/.test(t.trim()) ? "" : i % 2 === 0 ? "，" : "。")),
    ue = (e) => m[e][6];
  function fe() {
    const e = n.draft || (n.draft = I());
    O = 0;
    V.innerHTML = `<div class="above"><div class="left"><strong>自由作诗</strong><span class="label">四句小诗</span></div>${s("blank", o("pen", 17) + "新建一首", "text")}</div>
 <div class="sheet writing"><div class="spread"><div class="inspire">${ce(e.scene)}
 <div class="idea"><div>${s("gallery", o("pic", 17) + "换幅画", "soft")}<span>点词语，放入当前诗句</span></div>
 <div class="chips">${ue(e.scene)
   .map((t, i) => s("insert", t, "", i))
   .join("")}</div></div></div>
 <div class="paper">
 <div class="seg">${[5, 7, 0].map((t, i) => s("kind", ["五言", "七言", "自由句"][i], e.kind === t ? "on" : "", t)).join("")}</div>
 <input id="worktitle" aria-label="诗题" placeholder="给小诗起个名字" value="${w(e.title)}" maxlength="14">
 <div class="lines">${e.lines.map((t, i) => `<label><span>${Me[i]}</span><input class="write" id="sentence${i}" data-line="${i}" value="${w(t)}" placeholder="${["你看到了什么", "它在做什么", "再想象一下", "写下你的感受"][i]}" maxlength="20" autocomplete="off" aria-label="第${i + 1}句"><small id="count${i}"></small></label>`).join("")}</div>
 <input id="author" placeholder="署名（可不填）" value="${w(e.author)}" maxlength="10" aria-label="作者署名">
 </div></div>
 <div class="bottom savebar"><span id="draftStatus"></span><div class="actions">${s("preview", "预览诗笺", "outline")}${s("publish", o("book", 18) + (e.id ? "保存修改" : "收入诗集"), "primary")}</div></div></div>`;
    A();
  }
  function A() {
    const e = n.draft;
    e.title = getById("worktitle").value;
    e.author = getById("author").value;
    e.lines = e.lines.map((t, i) => {
      const l = getById("sentence" + i).value,
        r = ve(l),
        g = getById("count" + i);
      g.textContent = r + " / " + (e.kind || 14);
      g.className = r && (e.kind ? r === e.kind : r <= 14) ? "right" : "";
      return l;
    });
    getById("draftStatus").textContent = S() ? "草稿已保存在此设备" : "草稿暂存本页，请导出诗笺";
  }
  function Te(e) {
    const t = n.draft;
    t.kind = e;
    V.querySelectorAll("[data-a=kind]").forEach((i) => i.classList.toggle("on", +i.dataset.v === e));
    A();
  }
  function qe(e) {
    const t = getById("sentence" + O),
      i = ue(n.draft.scene)[e];
    if (t.value.length - (t.selectionEnd - t.selectionStart) + i.length > 20) {
      M("这一句太长了，试试换一句");
      return;
    }
    t.setRangeText(i, t.selectionStart, t.selectionEnd, "end");
    A();
    K("tap");
  }
  function Ee(e) {
    for (let t = 0; t < 4; t++) {
      let i = ve(e.lines[t]);
      if (i === 0 || (e.kind && i !== e.kind) || (!e.kind && i > 14))
        return (
          M("第" + (t + 1) + "句" + (e.kind ? "需要 " + e.kind + " 个字，标点不计" : "请写 1～14 个字")),
          getById("sentence" + t).focus(),
          false
        );
    }
    return true;
  }
  function _(e) {
    A();
    const t = n.draft;
    if (!Ee(t)) return;
    const i = {
      ...t,
      title: t.title.trim() || "无题",
      author: t.author.trim() || "小诗人",
      lines: Ke(t),
    };
    if (e) {
      Q(i, "draft");
      return;
    }
    i.id = t.id || String(Date.now());
    n.works = [i, ...n.works.filter((r) => r.id !== i.id)];
    n.draft = null;
    const l = S();
    K("crown");
    b = 0;
    x("book");
    M(l ? "小诗已收入我的诗集" : "仅本次可见，请导出诗笺");
  }
  function Y() {
    const e = b
      ? n.likes.map((t) => ({
          title: L(t),
          scene: t,
          lines: re(t),
          author: "示例诗",
        }))
      : n.works;
    V.innerHTML = `<div class="above"><div class="seg">${s("tab", "我的作品 " + n.works.length, b ? "" : "on", 0)}${s("tab", "范诗收藏 " + n.likes.length, b ? "on" : "", 1)}</div>${s("pen", o("pen", 16) + "写诗", "text")}</div>
 ${e.length ? `<section class="collection">${e.map((t, i) => s("view", `<img src="${Z(t.scene, true)}" alt="" loading="lazy"><span><b>${w(t.title)}</b><small>${w(t.lines[0])}${w(t.lines[1])}</small></span>${o("go", 16)}`, "item", i)).join("")}</section>` : `<div class="sheet empty">${o(b ? "save" : "book", 46)}<h2>${b ? "还没有收藏的范诗" : "写下你的第一首诗"}</h2><p>${b ? "闯关成功后点“收藏”，就能在这里重读和听诗。" : "选一幅喜欢的画，把看到的景色写成四句小诗。"}</p>${s(b ? "play" : "pen", b ? "去闯关" : "开始作诗", "primary")}</div>`}
 <p class="notice">诗集保存在当前浏览器。换设备或清理数据前，记得把作品保存为图片。</p>`;
  }
  function Q(e, t) {
    y = {
      d: e,
      from: t,
    };
    q(
      t === "sample" ? "范诗欣赏" : "我的诗笺",
      `<div class="cardpreview"><img id="illustration" width="760" height="504" src="${Z(e.scene)}" alt=""><section>${de(e.title)}<small>${w(e.author)}</small><div>${e.lines.map((i) => "<p>" + w(i) + "</p>").join("")}</div></section></div>
 ${t === "sample" ? '<p class="comment">' + m[e.scene][4] + "</p>" : ""}
 <div class="actions">${t === "sample" ? s("listen", "", "outline", e.scene) + s("like", "取消收藏", "text", e.scene) : t === "work" ? s("delete", o("trash", 18), "text", "", 'aria-label="删除作品"') + s("edit", "编辑", "outline") : s("close", "继续写", "outline")}
 ${s("export", o("download", 18) + "保存图片", "primary")}</div>`,
      "viewer",
    );
  }
  function Fe(e) {
    if (b) {
      const t = n.likes[e];
      Q(
        {
          scene: t,
          title: L(t),
          author: "示例诗",
          lines: re(t),
        },
        "sample",
      );
    } else Q(n.works[e], "work");
  }
  function Pe() {
    var e;
    !y ||
      y.from !== "work" ||
      ((n.works = n.works.filter((t) => t.id !== y.d.id)),
      ((e = n.draft) == null ? undefined : e.id) === y.d.id && (n.draft.id = ""),
      S(),
      x("book"),
      M("已从诗集删除"));
  }
  async function Ne() {
    const { d: e } = y,
      t = getById("illustration");
    if (t)
      try {
        await t.decode();
        let i = document.createElement("canvas");
        i.width = 1080;
        i.height = 1570;
        const l = i.getContext("2d");
        l.fillStyle = "#fffbef";
        l.fillRect(0, 0, 1080, 1570);
        l.drawImage(t, 43, 43, 994, 660);
        l.strokeStyle = "#bca276";
        l.lineWidth = 2;
        l.strokeRect(24, 24, 1032, 1522);
        l.textAlign = "center";
        l.textBaseline = "middle";
        const r = (U, he, me, ge, be = false) => {
          l.font = (be ? "bold " : "") + me + 'px KaiTi,STKaiti,"Songti SC","Noto Serif SC",serif';
          l.fillStyle = ge;
          l.fillText(U, 540, he, 944);
        };
        r(e.title, 834, 78, "#183e39", true);
        r(e.author, 937, 40, "#945243");
        for (let U = 0; U < 4; U++) r(e.lines[U], 1082 + 110 * U, 64, "#233e37");
        const g = await new Promise((U) => i.toBlob(U, "image/jpeg", 0.89)),
          k = URL.createObjectURL(g),
          H = document.createElement("a");
        H.href = k;
        H.download = e.title.replace(/[\\/:*?"<>|]/g, "") + ".jpg";
        document.body.append(H);
        H.click();
        H.remove();
        const G = d.querySelector(".downloadView");
        G && G.remove();
        const D = document.createElement("div");
        D.className = "downloadView";
        D.innerHTML = '<p>如未自动下载，可长按下图保存。</p><img alt="导出的诗笺" src="' + k + '">';
        d.append(D);
        D.scrollIntoView({
          block: "nearest",
        });
        setTimeout(() => URL.revokeObjectURL(k), 18e4);
      } catch {
        d.insertAdjacentHTML(
          "beforeend",
          "<p>这个浏览器不能直接存图，可以截图保存诗笺。</p>",
        );
      }
  }
  function Ze() {
    q(
      "怎么玩",
      `<h3>闯关作诗</h3><p>先点带编号的空，再选下方的词。要换词，点回填好的位置即可。点已用的选项可交换两处的内容。“提示”会给当前空一条线索。</p><p>“落笔成诗”按本关范诗核对。不同的写法也可能很精彩，填完整后可带去自由创作。过关后可以听范诗、看赏析或收藏。</p><h3>自由作诗</h3><p>选一幅画，写四句。五言每句五个字，七言每句七个字。自由句每句最多十四个字。标点不计入字数，保存时会补上句尾标点。</p><p>这里练习观察、想象和用词，按字数检查，不评判平仄和诗意。韵脚练习采用普通话读音。</p><h3>关于作品</h3><p>16 首范诗均为本页原创练习，朗读为预先生成的语音。音效开关不影响手动听诗。个人诗作仅留在本机。保存诗笺可以得到一张带署名的图片。</p>${s("close", "知道了", "primary")}`,
    );
  }
  const Ae = {
    play: () => x("play"),
    pen: () => x("pen"),
    book: () => x("book"),
    close: T,
    help: Ze,
    sound: () => {
      n.sound = !n.sound;
      S();
      W.pause();
      oe();
      K("tap");
      M(n.sound ? "已开启音效" : "已关闭音效，可手动听范诗");
    },
    select: () => $(),
    level: P,
    prev: (e) => P(e),
    skip: () => P((a + 1) % 16),
    redo: () => P(a),
    hint: () => {
      h = h >= 0 ? -1 : u;
      C();
    },
    reset: () => {
      p = p.map(() => "");
      u = 0;
      h = -1;
      f = [];
      C();
    },
    choose: Le,
    selectSlot: pe,
    check: Ce,
    like: He,
    listen: ke,
    rewrite: Ve,
    zoom: (e) => q(L(e), `<img class="big" src="${Z(e)}" alt="${L(e)}">`, "zoomed"),
    scene: (e) => {
      n.draft.scene = e;
      T();
      fe();
    },
    gallery: () => $(true),
    blank: () => B(I()),
    replace: () => {
      n.draft = J;
      J = null;
      S();
      x("pen");
    },
    kind: Te,
    insert: qe,
    publish: () => _(false),
    preview: () => _(true),
    tab: (e) => {
      b = e;
      Y();
    },
    view: Fe,
    edit: () => {
      const e = y.d;
      B({
        ...e,
        lines: e.lines.map((t) => t.replace(/[，。]$/, "")),
      });
    },
    export: Ne,
    delete: () =>
      q(
        "删除这首诗？",
        "<p>《" +
          w(y.d.title) +
          '》删除后无法恢复。</p><div class="actions">' +
          s("cancelDelete", "保留", "outline") +
          s("erase", "删除", "primary") +
          "</div>",
      ),
    erase: Pe,
    cancelDelete: () => Q(y.d, y.from),
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-a]");
    !t || t.disabled || (d.open && !d.contains(t)) || Ae[t.dataset.a](Number(t.dataset.v));
  });
  V.oninput = () => {
    E === "pen" && A();
  };
  V.addEventListener("focusin", (e) => {
    e.target.classList.contains("write") && (O = Number(e.target.dataset.line));
  });
  V.addEventListener("keydown", (e) => {
    var t;
    if (e.key === "Enter" && E === "pen" && !e.isComposing) {
      const i = e.target.dataset.line,
        l = i != null ? (+i == 3 ? "author" : "sentence" + (+i + 1)) : "sentence0";
      (t = getById(l)) == null || t.focus();
    }
  });
  window.addEventListener("pagehide", () => {
    le();
    W.pause();
  });
  P(a);
})();
