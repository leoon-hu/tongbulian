(() => {
  const k = [
      [
        "观察",
        "guān chá",
        "请仔细观察观察这只瓢虫。",
        "用放大镜看清小虫身上的斑点。",
        "一只手圈成放大镜，弯腰仔细看。",
        "画一片叶子，再画一个放大镜。",
      ],
      [
        "打扫",
        "dǎ sǎo",
        "我们一起打扫打扫教室吧！",
        "把地上的落叶扫到一起。",
        "双手握住想象中的扫把，左右扫动。",
        "地上有几片落叶，旁边有把扫帚。",
      ],
      [
        "锻炼",
        "duàn liàn",
        "每天都要锻炼锻炼身体。",
        "让身体变得更强壮。",
        "握起小拳头，像举哑铃一样慢慢抬起。",
        "画出弯曲的手臂和小哑铃。",
      ],
      [
        "品尝",
        "pǐn cháng",
        "快来品尝品尝甜甜的草莓！",
        "小口吃，细细体会味道。",
        "假装拿起草莓，咬一小口，细细地嚼。",
        "画一颗草莓和一张张开的嘴。",
      ],
      [
        "休息",
        "xiū xi",
        "走累了，坐下来休息休息吧。",
        "累了就停一停，恢复体力。",
        "双手合在脸旁，闭上眼睛打个盹。",
        "画个软枕头和一双闭上的眼睛。",
      ],
      [
        "打扮",
        "dǎ ban",
        "上台前，我要好好打扮打扮。",
        "对着镜子把自己变得更漂亮。",
        "一手举起小镜子，一手假装梳头。",
        "画一面镜子和一把小梳子。",
      ],
      [
        "研究",
        "yán jiū",
        "我们来研究研究这个问题。",
        "像小科学家一样，仔细探究原因。",
        "凑近想象中的显微镜，调一调，再记下来。",
        "画一台显微镜和一本记录本。",
      ],
      [
        "整理",
        "zhěng lǐ",
        "我来整理整理书架上的书。",
        "让乱糟糟的东西变整齐。",
        "假装把散乱的书一本本排好，再推齐。",
        "画几本散乱的书，再画一排整齐的书。",
      ],
      [
        "练习",
        "liàn xí",
        "我想再练习练习毛笔字。",
        "反复做一件事，让自己更熟练。",
        "拿起想象中的毛笔，认真写几遍。",
        "画一支毛笔，在纸上反复描同一笔。",
      ],
      [
        "商量",
        "shāng liang",
        "这件事，咱们再商量商量。",
        "和伙伴一起出主意。",
        "面向同伴，指着一个地方，比画几下再点头。",
        "画两个小伙伴，中间添两个空对话框。",
      ],
      [
        "检查",
        "jiǎn chá",
        "交卷前，记得检查检查。",
        "做完题，再找找有没有错。",
        "眼睛跟着手指逐行移动，发现错误就改一改。",
        "画一张试卷、一支笔和几个对勾。",
      ],
      [
        "思考",
        "sī kǎo",
        "先别说答案，让我思考思考。",
        "安静地动脑筋想办法。",
        "托着下巴想一想，再做出想到了的表情。",
        "画一张托腮的脸，头顶亮起一盏灯。",
      ],
      [
        "表演",
        "biǎo yǎn",
        "请你上台表演表演吧！",
        "在观众面前展示本领。",
        "假装举起话筒唱歌，结束后鞠个躬。",
        "画一个舞台、一束灯光和话筒。",
      ],
      [
        "欣赏",
        "xīn shǎng",
        "我们来欣赏欣赏这首曲子。",
        "静下心来，感受音乐的美。",
        "假装戴上耳机，微笑着跟随节拍拍手。",
        "画一副耳机和几个轻快的音符。",
      ],
      [
        "活动",
        "huó dòng",
        "坐久了，起来活动活动吧！",
        "舒展一下胳膊和腿脚。",
        "慢慢伸伸胳膊，再轻轻转转肩膀。",
        "画个伸展手臂的小人。",
      ],
      [
        "挑选",
        "tiāo xuǎn",
        "帮我挑选挑选新鲜的苹果。",
        "比一比，再选出最合适的。",
        "左右手各拿一个想象中的苹果，比一比再选一个。",
        "画两个不同的苹果，圈出其中一个。",
      ],
      [
        "比试",
        "bǐ shì",
        "咱们比试比试，看谁跑得快！",
        "两位小伙伴正要分出高下。",
        "原地摆臂假装赛跑，看看身边的对手。",
        "画两条跑道、两名选手和终点线。",
      ],
      [
        "参观",
        "cān guān",
        "周末，去博物馆参观参观吧。",
        "到一个地方看看展品，增长见识。",
        "假装在展馆里慢慢走，抬头看高大的展品。",
        "画一个展台、恐龙骨架和小观众。",
      ],
      [
        "修理",
        "xiū lǐ",
        "爸爸，帮我修理修理玩具车吧。",
        "把坏了的东西修好。",
        "假装拧一拧玩具车的轮子，推一推试试。",
        "画一辆掉了轮子的小车和一把扳手。",
      ],
      [
        "测量",
        "cè liáng",
        "我们来测量测量小苗有多高。",
        "用尺子找出物体的高度或长度。",
        "一手拉开想象中的卷尺，一手比出花的高度。",
        "在一株花旁边画一把带刻度的尺子。",
      ],
      [
        "清洗",
        "qīng xǐ",
        "饭后，我来清洗清洗碗筷。",
        "用水把脏东西洗干净。",
        "一手捧着想象中的碗，另一只手转圈擦洗。",
        "画一只碗、几滴水和一串泡泡。",
      ],
      [
        "布置",
        "bù zhì",
        "联欢会前，大家来布置布置教室。",
        "把教室装点得漂漂亮亮。",
        "假装拉开一串小彩旗，举起来挂好。",
        "画一串小彩旗，再添几个气球。",
      ],
      [
        "搅拌",
        "jiǎo bàn",
        "用勺子搅拌搅拌面糊。",
        "让碗里的材料均匀地混在一起。",
        "一手扶碗，另一只手假装拿着勺子转圈。",
        "画一把长勺，在碗里添一条旋转线。",
      ],
      [
        "敲打",
        "qiāo dǎ",
        "跟着节奏，敲打敲打小鼓。",
        "让小鼓发出咚咚的声音。",
        "双手握着想象中的鼓槌，交替敲鼓。",
        "画一面小鼓和两根鼓槌。",
      ],
    ],
    qe = [
      ["./img/5eb2276927.webp", "./img/89ab6af343.webp"],
      ["./img/6c04815160.webp", "./img/5c0fb9ac7c.webp"],
      ["./img/a7ce3bbd70.webp", "./img/5334bf39a9.webp"],
      ["./img/91717ff463.webp", "./img/7b63a038df.webp"],
      ["./img/d6d9d38266.webp", "./img/9066dbec25.webp"],
      ["./img/0c0ebd87e9.webp", "./img/b25e45e969.webp"],
      ["./img/b6e450038d.webp", "./img/7a9397f5f4.webp"],
      ["./img/c712b1cb20.webp", "./img/18cbff9b5e.webp"],
      ["./img/369baae8a0.webp", "./img/4078fbdbcf.webp"],
      ["./img/5bab735687.webp", "./img/cced28ada9.webp"],
      ["./img/1e883c0323.webp", "./img/9b15ee0379.webp"],
      ["./img/f0cfe3c4ce.webp", "./img/1f0edf875d.webp"],
      ["./img/0549f4b47e.webp", "./img/d56194218e.webp"],
      ["./img/5a7fc81647.webp", "./img/d594abcac3.webp"],
      ["./img/0ef78ee838.webp", "./img/94bd6a9e43.webp"],
      ["./img/22c4696fa1.webp", "./img/4ac34fad96.webp"],
      ["./img/7fff688e89.webp", "./img/74860c396c.webp"],
      ["./img/38e6333844.webp", "./img/818c0741c9.webp"],
      ["./img/2a4572e734.webp", "./img/1a9504530b.webp"],
      ["./img/3bb580bba5.webp", "./img/fa98980d86.webp"],
      ["./img/191d67381f.webp", "./img/3cdd0e5f2d.webp"],
      ["./img/b0ad498c0d.webp", "./img/3f4a365242.webp"],
      ["./img/1dfd645794.webp", "./img/256caf8db9.webp"],
      ["./img/807f0fa32a.webp", "./img/7349534723.webp"],
    ],
    Me = [
      "./audio/w01.mp3",
      "./audio/s01.mp3",
      "./audio/w02.mp3",
      "./audio/s02.mp3",
      "./audio/w03.mp3",
      "./audio/s03.mp3",
      "./audio/w04.mp3",
      "./audio/s04.mp3",
      "./audio/w05.mp3",
      "./audio/s05.mp3",
      "./audio/w06.mp3",
      "./audio/s06.mp3",
      "./audio/w07.mp3",
      "./audio/s07.mp3",
      "./audio/w08.mp3",
      "./audio/s08.mp3",
      "./audio/w09.mp3",
      "./audio/s09.mp3",
      "./audio/w10.mp3",
      "./audio/s10.mp3",
      "./audio/w11.mp3",
      "./audio/s11.mp3",
      "./audio/w12.mp3",
      "./audio/s12.mp3",
      "./audio/w13.mp3",
      "./audio/s13.mp3",
      "./audio/w14.mp3",
      "./audio/s14.mp3",
      "./audio/w15.mp3",
      "./audio/s15.mp3",
      "./audio/w16.mp3",
      "./audio/s16.mp3",
      "./audio/w17.mp3",
      "./audio/s17.mp3",
      "./audio/w18.mp3",
      "./audio/s18.mp3",
      "./audio/w19.mp3",
      "./audio/s19.mp3",
      "./audio/w20.mp3",
      "./audio/s20.mp3",
      "./audio/w21.mp3",
      "./audio/s21.mp3",
      "./audio/w22.mp3",
      "./audio/s22.mp3",
      "./audio/w23.mp3",
      "./audio/s23.mp3",
      "./audio/w24.mp3",
      "./audio/s24.mp3",
    ],
    Ae = {
      tap: "./audio/fx/tap.mp3",
      star: "./audio/fx/star.mp3",
      sail: "./audio/fx/sail.mp3",
      retry: "./audio/fx/retry.mp3",
      crown: "./audio/fx/crown.mp3",
      shore: "./audio/fx/shore.mp3",
    },
    select = (e) => document.querySelector(e),
    xe = (e) => Array.from(document.querySelectorAll(e)),
    _ = select("#game"),
    c = select("#dlg"),
    z = select("#voice"),
    ee = select("#sound"),
    He = {
      sound: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      full: '<path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/>',
      shrink: '<path d="M8 4v5H3m18 0h-5V4m0 16v-5h5M3 15h5v5"/>',
      settings:
        '<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
      help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3.1 3.1 0 1 1 4.8 2.6q-1.8 1-1.8 2.3M12 17h.01" stroke-width="2.5"/>',
      guess:
        '<rect x="2.5" y="3" width="19" height="18" rx="4"/><circle cx="8" cy="8.5" r="1.5"/><path d="M3 17l5-4 3 2 5-5 5 6"/>',
      act: '<circle cx="12" cy="5" r="2.7"/><path d="M3 7q9 7 18 0m-9 4v4l-6 7m6-7 6 7" stroke-width="2.6"/>',
      paint:
        '<path d="M13 12 21 4q1-1-1-2-1-.5-2.2.3L9 9q-1 2 1 4t3-1ZM8 13q-3 0-3 4 0 2-3 3 9 3 10-3 0-3-4-4z"/>',
      book: '<path d="M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14"/>',
      flag: '<path d="M5 21V4q4-2 8 0t7 0v10q-3 2-7 0t-8 0" fill="none"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      prev: '<path d="m15 5-7 7 7 7"/>',
      right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      yes: '<path d="m4 12 5 5L20 6" stroke-width="2.7"/>',
      again: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
      bulb: '<path d="M9 16c0-3-4-3-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8z" fill="#ffdf5b" stroke="#c27919" stroke-width="1.6"/><path d="M9.5 19h5M11 22h2" stroke="#a36020"/><path d="M8 8q0-3 3-4" stroke="#fff"/>',
      star: '<path d="M10.4 3q1.6-2.7 3.2 0l2.1 4.2 4.9.8q3.3.4 1.1 3l-3.6 3.6.7 4.7q.6 3.1-2.2 1.8L12 19l-4.7 2.1Q4.6 22.4 5 19.3l.7-4.7L2.3 11Q0 8.5 3.5 8l4.7-.8z" stroke="#dd8117" stroke-width="1.6" fill="#ffcc39"/><path d="M9.8 8.5 12 4.8" stroke="#fff7b2" stroke-width="1.9"/>',
      play: '<path d="M6 5q0-3 3-1l10 6q3 2 0 4l-10 6q-3 2-3-1z" fill="currentColor"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2.5" fill="currentColor"/>',
      eye: '<path d="M2 12Q12-4 22 12 12 28 2 12z"/><circle cx="12" cy="12" r="3"/>',
      undo: '<path d="M4 4v7h7M4 11l5-4c7-5 13 0 12 6 0 4-3 6-7 6H6"/>',
      redo: '<path d="M20 4v7h-7m7 0-5-4C8 2 2 7 3 13c0 4 3 6 7 6h8"/>',
      save: '<path d="M4 16v5h16v-5M12 3v13m-5-5 5 5 5-5"/>',
      pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
      time: '<circle cx="12" cy="13" r="8.5"/><path d="M10 2h4m-2 7v5l3 1m3-8 2-2"/>',
      erase: '<path d="M10 20h11M3 13l10-10 8 8-9 9H9l-6-6zm5-5 8 8"/>',
      trash: '<path d="M3 6h18M9 3h6M5 6l1 14h12l1-14M10 10v6m4-6v6"/>',
      pencil: '<path d="m4 15-1 6 6-1L21 8l-5-5zm9-9 5 5M4 15l5 5"/>',
      switch: '<path d="M3 8h17l-4-4m5 12H4l4 4"/>',
      trophy: '<path d="M6 3h12v5a6 7 0 1 1-12 0zM6 5H2q0 8 5 7m11-7h4q0 8-5 7M12 15v5m-5 1h10"/>',
    },
    l = (e, i = 20) =>
      `<svg width="${i}" height="${i}" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none">${He[e]}</svg>`,
    o = (e, i, a = "", n = "link", d = "") =>
      `<button data-act="${e}" class="${n}" ${d}>${a ? l(a) : ""}${i}</button>`,
    w = (e, i, a = e, n = "") =>
      `<button data-act="${e}" title="${i}" aria-label="${i}" class="mini ${n}">${l(a)}</button>`,
    Ye = ["看图猜词", "我演你猜", "你画我猜"],
    Ke = ["guess", "act", "paint"],
    H = k.map((e, i) => i),
    Ie = "tbl.mime24.v1";
  let s = {
      sound: true,
      rounds: 6,
      time: 60,
      duel: false,
      learned: [],
      missed: [],
      pinyin: false,
    },
    le = true;
  try {
    const e = JSON.parse(localStorage.getItem(Ie));
    e &&
      [6, 12, 24].includes(e.rounds) &&
      [0, 30, 60, 90].includes(e.time) &&
      ["learned", "missed"].every((i) => Array.isArray(e[i]) && e[i].every((a) => H.includes(a))) &&
      (s = {
        ...s,
        ...e,
      });
  } catch {
    le = false;
  }
  const ie = () => {
    try {
      localStorage.setItem(Ie, JSON.stringify(s));
    } catch {
      le = false;
    }
  };
  let p = 0,
    t,
    ge,
    E = 0,
    K = null,
    J = 0,
    re = null,
    X = "all",
    Y = -1,
    Je = [],
    j;
  const C = () => t.ids[t.idx],
    y = (e) => k[e][0].repeat(2),
    ue = (e, i = false, a = false) =>
      `<img draggable="false" decoding="async" alt="${a ? "小虎的动作" : y(e)}" src="${qe[e][+i]}" ${i ? 'loading="lazy"' : ""}>`,
    U = (e, i = false, a = false) =>
      `<button data-say="${2 * e + Number(i)}" class="say ${a ? "short" : ""}" aria-label="播放${i ? "例句" : y(e)}">${l("sound", 19)}${a ? "" : i ? "听例句" : "听词语"}</button>`,
    Z = (e) => {
      const i = [...e];
      for (let a = i.length - 1; a > 0; a--) {
        let n = Math.floor(Math.random() * (a + 1));
        [i[a], i[n]] = [i[n], i[a]];
      }
      return i;
    },
    I = (e) => {
      clearTimeout(ge);
      const i = c.open ? select("#insideToast") : select("#toast");
      i &&
        ((i.textContent = e),
        i.classList.add("active"),
        (ge = setTimeout(() => i.classList.remove("active"), 2e3)));
    };
  function v() {
    E++;
    z.pause();
    ee.pause();
    K && K.classList.remove("playing");
    K = null;
  }
  function Te(e) {
    var n;
    const i = K;
    if ((v(), e === i)) return;
    const a = E;
    K = e;
    e.classList.add("playing");
    z.src = Me[+e.dataset.say];
    z.onended = () => {
      a === E && v();
    };
    (n = z.play()) == null ||
      n.catch((d) => {
        a === E && d.name !== "AbortError" && (v(), I("音频没有播放，请再试一次"));
      });
  }
  function f(e) {
    var i;
    s.sound && ((ee.src = Ae[e]), (i = ee.play()) == null || i.catch(() => {}));
  }
  function Le() {
    select("nav").innerHTML = Ye.map(
      (i, a) => `<button data-mode="${a}" aria-pressed="${p === a}">${l(Ke[a], 21)}${i}</button>`,
    ).join("");
    const e = select("#volume");
    e.title = s.sound ? "关闭音效" : "开启音效";
    e.setAttribute("aria-label", e.title);
    e.innerHTML = l(s.sound ? "sound" : "mute");
    select("#bottom").innerHTML =
      `<button data-act="cards">${l("book")}词卡册 <b>${s.learned.length}/24</b></button><button data-act="review">${l("again")}再练一练${s.missed.length ? `<b>${s.missed.length}</b>` : ""}</button><button data-act="new">${l("switch")}换一组</button>`;
    select("#bottom").hidden =
      !!p && ["drawing", "guessing", "active", "ready", "cue", "show"].includes(t.state);
  }
  function de() {
    const e = !!document.fullscreenElement || document.body.classList.contains("wide"),
      i = select("#full");
    i.title = e ? "退出全屏" : "全屏上课";
    i.setAttribute("aria-label", i.title);
    i.innerHTML = l(e ? "shrink" : "full");
  }
  async function Ze() {
    try {
      document.fullscreenElement
        ? await document.exitFullscreen()
        : document.body.classList.contains("wide")
          ? document.body.classList.remove("wide")
          : await document.documentElement.requestFullscreen();
    } catch {
      document.body.classList.toggle("wide");
      I("已切换课堂视图");
    }
    de();
  }
  document.onfullscreenchange = de;
  function x(e, i, a = "") {
    v();
    $();
    c.className = a;
    c.innerHTML = `<section><div class="row"><h2 id="dlgTitle">${e}</h2>${w("cancel", "关闭", "close")}</div>${i}<div id="insideToast" role="status"></div></section>`;
    c.open || (c.showModal ? c.showModal() : c.setAttribute("open", ""));
    document.body.classList.add("lock");
    c.scrollTop = 0;
  }
  function M(e = true) {
    v();
    c.open && (c.close ? c.close() : c.removeAttribute("open"));
    c.replaceChildren();
    document.body.classList.remove("lock");
    re = null;
    Y = -1;
    e && F();
  }
  function be(e, i, a, n = "确定") {
    re = a;
    x(
      e,
      `<p class="confirm">${i}</p><div class="choices">${o("cancel", "取消", "", "light")}${o("confirm", n, "", "primary")}</div>`,
    );
  }
  function Pe() {
    j = {
      ...s,
    };
    x("游戏设置", `<div id="prefs"></div>${o("apply", "保存设置", "yes", "primary full")}`);
    we();
  }
  function we() {
    const e = (i, a, n) =>
      `<h3>${a}</h3><div class="toggle">${n.map(([d, b]) => `<button data-key="${i}" data-value="${d}" aria-pressed="${j[i] === d}">${b}</button>`).join("")}</div>`;
    select("#prefs").innerHTML =
      e("rounds", "每轮题数", [
        [6, "6 题"],
        [12, "12 题"],
        [24, "24 题"],
      ]) +
      e("pinyin", "看图猜词 · 选项拼音", [
        [false, "关闭"],
        [true, "显示"],
      ]) +
      e("duel", "表演和绘画 · 计分", [
        [false, "一起玩"],
        [true, "红蓝两队轮流"],
      ]) +
      '<p class="muted">题数和计分从新一轮生效。拼音标注双音节原词。</p>';
  }
  function De() {
    x(
      "怎么玩？",
      `<div class="instructions"><div class="formula"><b>观</b><b>察</b> + <b>观</b><b>察</b></div><p>把两个字的动词完整地说两遍，就像“观察观察”。这样说，常常有“试一试”或“做一会儿”的意思。</p>
 <h3>${l("guess")} 看图猜词</h3><p>看小虎的动作，点选叠词。第一次答对得 2 星，第二次答对得 1 星。点小喇叭听读音。</p>
 <h3>${l("act")} 我演你猜</h3><p>同学们先转身。演员看词，藏好词卡后用动作表演，不说出答案。大家猜完再揭晓。</p>
 <h3>${l("paint")} 你画我猜</h3><p>画手偷偷看词，用手指或鼠标画线索，不写答案。画好后出示画板给同学猜。</p>
 <p>表演和绘画由玩家判分，猜对得 1 星。可在设置里开启两队轮流作答。没有猜对的词会进入“再练一练”。</p></div>${o("cancel", "我知道了", "yes", "primary full")}`,
    );
  }
  const ze = [
    [0, 6, 10, 11, 17, 19],
    [1, 7, 20, 21],
    [2, 4, 14, 16],
    [8, 12, 13, 23],
    [3, 15],
    [15, 11],
    [5, 7, 21],
    [6, 9, 11],
    [18, 10],
    [14, 12],
    [22, 20],
  ];
  function Ee(e) {
    const i = H.filter((a) => a !== e && !ze.some((n) => n.includes(e) && n.includes(a)));
    return Z([e, ...Z(i).slice(0, 2)]);
  }
  function T(e, i = null, a = false) {
    M(false);
    $();
    Se();
    p = e;
    a = a && e === 0;
    select("#celebrate").replaceChildren();
    const n = Z(H).filter((b) => !a || b !== (e ? 6 : 0));
    let d = i ? Z(i) : [...(a ? [e ? 6 : 0] : []), ...n].slice(0, s.rounds);
    !a && !i && t && d[0] === t.ids[0] && d.push(d.shift());
    t = {
      ids: d,
      idx: 0,
      points: [0, 0],
      errors: [],
      wins: 0,
      duel: !!e && s.duel && !i,
      limit: 0,
      review: !!i,
    };
    Je = d.slice();
    Q();
  }
  function Q() {
    Se();
    $();
    v();
    t.state = p ? "ready" : "play";
    t.padHeight = 0;
    t.options = Ee(C());
    t.wrong = [];
    t.tip = false;
    t.won = 0;
    t.remaining = t.limit * 1e3;
    A();
    window.scrollTo(0, 0);
  }
  function N(e, i = null, a = false) {
    const n = () => {
      T(e, i, a);
      f("sail");
    };
    t.state !== "end" && (t.idx || t.wrong.length || !["ready", "play"].includes(t.state))
      ? be("结束当前这一轮？", "已经获得的词卡和待练词语会保留。本轮分数和画板会重置。", n, "开始新一轮")
      : n();
  }
  function ye() {
    if (t.idx >= t.ids.length - 1) return Ce();
    t.idx++;
    Q();
    f("tap");
  }
  function Oe(e) {
    const i = C();
    t.won = e;
    t.points[t.duel ? t.idx % 2 : 0] += e;
    e > 0 && (t.wins++, s.learned.includes(i) || s.learned.push(i));
    !e || t.wrong.length
      ? (t.errors.push(i), s.missed.includes(i) || s.missed.push(i))
      : (s.missed = s.missed.filter((a) => a !== i));
    ie();
  }
  function Be() {
    const e = t.ids.length,
      i = t.idx;
    return `<div class="meter"><div class="count">${l("flag", 19)}${t.review ? "复习" : "第"} <strong>${i + 1}</strong> / ${e} 题</div>
 <div class="track" aria-hidden="true">${t.ids.map((a, n) => `<i class="${n < i || (i === n && t.state === "answer") ? (t.errors.includes(a) ? "miss" : "got") : n === i ? "today" : ""}"></i>`).join("")}</div>
 ${t.duel ? `<div class="duel"><b class="red ${i % 2 === 0 ? "turn" : ""}">红队 ${t.points[0]}</b><b class="blue ${i % 2 ? "turn" : ""}">蓝队 ${t.points[1]}</b></div>` : `<div class="reward" aria-label="${t.points[0]} 颗星">${l("star", 24)}${t.points[0]}</div>`}</div>`;
  }
  function S(e = C(), i = false) {
    return `<div class="stage">${select("#decor").innerHTML}<div class="shadow"></div>${i ? '<div class="mystery"><div>?</div></div>' : ue(e, false, true)}</div>`;
  }
  function R(e) {
    const [i, a] = k[e],
      n = a.split(" ");
    return `<div class="han" aria-label="${y(e)}">${[...y(e)].map((d, b) => `<span><small>${n[b % 2]}</small>${d}</span>`).join("")}</div>`;
  }
  function ce(e) {
    return `<div class="readline">${R(e)}${U(e, false, true)}</div><div class="example"><div><b>例句</b>${U(e, true)}</div><p>${k[e][2].replace(y(e), "<em>" + y(e) + "</em>")}</p></div>`;
  }
  function Ge() {
    const e = C();
    return t.state === "answer"
      ? `<div class="playGrid">${S()}<div class="panel answerPanel"><div class="mark ${t.won ? "win" : "try"}">${t.won ? l("star", 24) + (t.won === 2 ? "一次猜对！ +2 星" : "猜对啦！ +1 星") : "记住这个动作，下次再试！"}</div>${ce(e)}
   ${o("next", t.idx === t.ids.length - 1 ? "查看成绩" : "下一题", "right", "primary full")}</div></div>`
      : `<div class="playGrid">${S()}<div class="panel">
 <div class="row quizHead"><h2>小虎在做什么？</h2>${o("hint", t.tip ? "收起" : "提示", "bulb", "hint")}</div>
 ${t.tip || t.wrong.length ? `<p class="clue" role="status">${t.wrong.length ? "再试一次。" : ""}${k[e][3]}</p>` : '<p class="prompt">选出和画面相符的 ABAB 式叠词</p>'}
 <div class="options">${t.options.map((i, a) => `<div class="option color${a} ${t.wrong.includes(i) ? "rejected" : ""}"><button class="pick" data-pick="${i}" ${t.wrong.includes(i) ? "disabled" : ""}><span class="abc">${t.wrong.includes(i) ? l("close", 20) : "ABC"[a]}</span>${s.pinyin ? R(i) : `<span class="hanzi">${y(i)}</span>`}</button>${U(i, false, true)}</div>`).join("")}</div>
 </div></div>`;
  }
  function ke(e) {
    if (p || t.state !== "play" || t.wrong.includes(e) || !t.options.includes(e)) return;
    v();
    const i = e === C();
    i || t.wrong.push(e);
    (i || t.wrong.length === 2) && (Oe(i ? 2 - t.wrong.length : 0), (t.state = "answer"), i && pe(18));
    A();
    f(i ? "star" : "retry");
  }
  function A() {
    if ((Le(), (_.className = ["guess", "act", "draw"][p] + " " + t.state), t.state === "end")) return Xe();
    _.innerHTML = Be() + (p ? Ne() : Ge());
    p === 2 && select("#pad") && Fe();
    ne();
  }
  function pe(e) {
    const i = select("#celebrate");
    if (((i.innerHTML = ""), !matchMedia("(prefers-reduced-motion:reduce)").matches))
      for (let a = 0; a < e; a++) {
        const n = document.createElement("i");
        n.style.cssText = `left:${Math.random() * 100}%;background:${["#ff6a88", "#ffb62d", "#5cccbf", "#8062ed", "#59aafa"][a % 5]};animation-duration:${0.85 + Math.random() * 0.75}s;animation-delay:${Math.random() * 0.22}s;`;
        i.append(n);
        n.addEventListener("animationend", () => n.remove());
      }
  }
  function Ce() {
    v();
    $();
    t.state = "end";
    A();
    window.scrollTo(0, 0);
    pe(45);
    f("crown");
  }
  function Xe() {
    const [e, i] = t.points,
      a = t.ids.length,
      n = t.duel
        ? e === i
          ? "红蓝两队打成平手！"
          : e > i
            ? "红队获胜！"
            : "蓝队获胜！"
        : t.wins === a
          ? "全部猜对啦！"
          : "本轮挑战完成！";
    _.innerHTML = `<div class="playGrid">${S(12)}<div class="panel final">
 <div class="winner">${l("trophy", 36)}<h2>${n}</h2></div>
 <p class="score">${t.duel ? `<b class="red">红队 ${e}</b>　<b class="blue">蓝队 ${i}</b>` : l("star", 28) + e + " 颗星"}</p>
 <p>共 ${a} 题，猜对了 ${t.wins} 题。${t.errors.length ? "还有 " + t.errors.length + " 个词可以再练。" : "试着用一个叠词说句话吧！"}</p>
 ${t.errors.length ? o("retry", "再练本轮错词", "again", "light full") : ""}
 ${o("again", "再玩一轮", "play", "primary full")}</div></div>`;
  }
  function B(e = "all") {
    X = e;
    Y = -1;
    const i = e === "all" ? H : e === "won" ? s.learned : s.missed;
    x(
      "动作词卡册",
      `<div class="toggle collectionTabs">${[
        ["all", "全部 24"],
        ["won", "已收集 " + s.learned.length],
        ["review", "待练 " + s.missed.length],
      ]
        .map(([a, n]) => `<button data-filter="${a}" aria-pressed="${e === a}">${n}</button>`)
        .join("")}</div>
 ${e === "review" && i.length ? o("reviewNow", "重练这 " + i.length + " 个词", "again", "primary full") : ""}
 ${i.length ? `<div class="collection">${i.map((a) => `<button data-card="${a}">${ue(a, true)}<b>${y(a)}</b>${s.learned.includes(a) ? l("star", 16) : ""}</button>`).join("")}</div>` : `<div class="empty">${l("star", 58)}<p>${e === "won" ? "猜对动作，就能收集对应的词卡。" : "没有待练词语，继续挑战吧！"}</p>${o("cancel", "回到游戏", "play", "primary")}</div>`}
 <p class="muted">${le ? "进度保存在当前浏览器中。" : "本次进度暂时无法保存。"}第二次才猜对的词，也会留在待练区。</p>`,
      "library",
    );
  }
  function $e(e) {
    Y = e;
    x(
      "读一读，演一演",
      `<div class="cardContent">${ue(e)}${ce(e)}<p class="callout">${l("act")}${k[e][4]}</p></div><div class="choices cardGo"><button class="light" data-one="1">${l("act")}演这个词</button><button class="light" data-one="2">${l("paint")}画这个词</button></div><div class="cardNav">${o("prevCard", "上一张", "prev")}${o("cardsBack", "词卡册", "book")}${o("nextCard", "下一张", "next")}</div>`,
    );
  }
  function te(e) {
    const i = X === "all" ? H : X === "won" ? s.learned : s.missed;
    $e(i[(i.indexOf(Y) + e + i.length) % i.length]);
  }
  let ae = 0;
  const me = () => p && ["active", "drawing", "guessing"].includes(t.state);
  function $() {
    J && ((t.remaining = Math.max(0, t.remaining - (performance.now() - ae))), clearInterval(J), (J = 0));
  }
  function F() {
    !t ||
      !me() ||
      J ||
      !t.limit ||
      document.hidden ||
      c.open ||
      ((ae = performance.now()),
      (J = setInterval(() => {
        const e = t.remaining - (performance.now() - ae);
        ne(e);
        e <= 0 && ($(), (t.state = "timeout"), v(), A(), f("shore"));
      }, 120)),
      ne());
  }
  function ne(e = t.remaining) {
    const i = select("#clock");
    i &&
      ((i.textContent = t.limit ? Math.ceil(Math.max(0, e) / 1e3) + " 秒" : "不限时"),
      i.parentElement.classList.toggle("urgent", !!t.limit && e <= 1e4));
  }
  function Ue() {
    const e = C();
    x(
      "请猜词的同学先转身",
      `<div class="peek">${R(e)}<p>${k[e][p === 1 ? 4 : 5]}</p></div>${o("cancel", "藏好词卡，继续", "play", "primary full")}`,
    );
  }
  const je = () =>
    `<div class="clockBox">${o("peek", "偷看词卡", "eye", "peekBtn")}</div>`;
  function Ne() {
    const e = C(),
      i = p === 2,
      a = t.state,
      n = i ? "画手" : "演员",
      d = t.duel ? (t.idx % 2 ? "蓝队" : "红队") : "";
    if (a === "ready")
      return `<div class="playGrid">${S(e, true)}<div class="panel setup">
 <span class="tag">${t.duel ? d + "出场" : "同学合作"}</span>
 <h2>请小${n}上场！</h2><p>猜词的同学先转身。小${n}记住词语，藏好词卡再让大家回头。</p>
 ${o("cue", "查看我的词卡", "eye", "primary full")}
 ${o("settings", "调整题数或分队", "settings", "link")}</div></div>`;
    if (a === "cue")
      return `<div class="playGrid">${S()}<div class="panel setup">
 <b class="tag">小${n}专属词卡</b><div class="readline">${R(e)}${U(e, false, true)}</div>
 <div class="callout">${l("bulb", 21)}${k[e][i ? 5 : 4]}</div>
 ${o("begin", "藏词，开始" + (i ? "画画" : "表演"), "play", "primary full")}
 ${o("skip", "换一个词", "switch")}</div></div>`;
    if (a === "drawing") return Re();
    if (a === "show")
      return `<div class="playGrid">${i ? ve() : S()}<div class="panel setup">
 <b class="tag">揭晓答案</b>${ce(e)}<b>${d || "同学们"}猜对了吗？</b>
 <div class="choices">${o("noScore", "没猜中", "again", "light")}${o("score", "猜对了", "yes", "primary")}</div></div></div>`;
    const b = a === "timeout";
    return `<div class="playGrid">${i ? ve() : S(e, true)}
 <div class="panel setup">
 ${b ? '<b class="tag">时间到</b>' : je()}
 <h2>${i ? "看画猜一猜！" : b ? "猜到是哪个词了吗？" : "请看我的动作！"}</h2>
 <p>${i ? "看看画里的线索" : d ? d + "同学请作答" : "看动作，不说出题目"}，用 ABAB 叠词说出答案。</p>
 ${o("reveal", "揭晓答案", "eye", "primary full")}
 ${b ? o("extend", "加时 30 秒", "time") : i ? o("edit", "继续画", "pencil") : ""}</div></div>`;
  }
  function W(e) {
    v();
    $();
    t.state = e;
    A();
    F();
    window.scrollTo(0, 0);
  }
  function Qe() {
    let e = H.filter((a) => !t.ids.includes(a));
    const i = t.idx;
    if (!e.length || t.review) {
      if (i === t.ids.length - 1) return I("已经是最后一张词卡了");
      const a = i + 1 + Math.floor(Math.random() * (t.ids.length - i - 1));
      [t.ids[i], t.ids[a]] = [t.ids[a], t.ids[i]];
    } else t.ids[i] = Z(e)[0];
    W("cue");
    f("tap");
  }
  function he(e) {
    if (t.state === "show") {
      if ((Oe(e ? 1 : 0), e && pe(18), t.idx === t.ids.length - 1)) return Ce();
      t.idx++;
      Q();
      f(e ? "star" : "retry");
    }
  }
  const D = ["#272447", "#e9475d", "#ff9d22", "#29a67a", "#307ff2", "#9355d9"];
  let m = [],
    q = [],
    g = null,
    V = D[0],
    L = 6,
    O = false,
    u = null,
    h = null;
  function Se() {
    m = [];
    q = [];
    g = null;
    O = false;
    V = D[0];
    L = 6;
    u = h = null;
  }
  function Re() {
    return `<div class="boardHead"><h2>画出这个动作</h2>${je()}</div>
 <div class="drawingBox"><canvas id="pad" width="1320" height="840" aria-label="手绘画板"></canvas><span class="water" aria-hidden="true">${l("pencil", 30)}用手指或鼠标画出线索</span></div>
 <div class="brushBar"><div class="swatches">${D.map((e, i) => `<button data-ink="${i}" aria-label="${["黑", "红", "橙", "绿", "蓝", "紫"][i]}色画笔" style="--ink:${e}"></button>`).join("")}</div>
 <div class="edits">${w("width", "切换粗细", "pencil") + w("eraser", "橡皮擦", "erase") + w("undo", "撤销") + w("redo", "重做") + w("clear", "清空画板", "trash") + w("saveArt", "保存画作", "save")}</div>
 ${o("done", "我画好了", "yes", "primary")}</div>`;
  }
  function ve() {
    return `<div class="finishedPad"><div class="drawingBox"><canvas id="pad" width="1320" height="840" aria-label="本题画作"></canvas></div>${o("saveArt", "保存画作", "save", "link")}</div>`;
  }
  function P() {
    select(".brushBar") &&
      (xe("[data-ink]").forEach((e) => e.setAttribute("aria-pressed", !O && D[+e.dataset.ink] === V)),
      select('[data-act="eraser"]').setAttribute("aria-pressed", O),
      (select('[data-act="width"]').innerHTML = `<i style="width:${L + 3}px;height:${L + 3}px"></i>`),
      (select('[data-act="undo"]').disabled = !m.length),
      (select('[data-act="redo"]').disabled = !q.length),
      (select(".water").hidden = !!(m.length && !m.at(-1).clear)));
  }
  function se(e, i, a) {
    h.globalCompositeOperation = e.erase ? "destination-out" : "source-over";
    h.strokeStyle = e.color;
    h.lineWidth = e.width;
    h.lineCap = "round";
    h.lineJoin = "round";
    h.beginPath();
    h.moveTo(...i);
    h.lineTo(a[0] + 0.01, a[1] + 0.01);
    h.stroke();
  }
  function G() {
    h.clearRect(0, 0, u.width, u.height);
    for (const e of m) {
      if (e.clear) {
        h.clearRect(0, 0, u.width, u.height);
        continue;
      }
      e.points.forEach((i, a) => se(e, e.points[a ? a - 1 : 0], i));
    }
    P();
  }
  function fe(e) {
    const i = u.getBoundingClientRect();
    return [((e.clientX - i.left) / i.width) * u.width, ((e.clientY - i.top) / i.height) * u.height];
  }
  function Fe() {
    u = select("#pad");
    t.padHeight ||
      (t.padHeight =
        innerWidth < 760 && innerHeight > innerWidth
          ? Math.min(
              1360,
              Math.max(
                840,
                Math.round(((innerHeight - 505) * 1320) / (Math.min(innerWidth * 0.94, 540) - 26)),
              ),
            )
          : 840);
    u.height = t.padHeight;
    u.style.aspectRatio = "1320 / " + t.padHeight;
    u.parentNode.style.setProperty("--ar", String(1320 / t.padHeight));
    h = u.getContext("2d");
    g = null;
    G();
    t.state === "drawing" &&
      ((u.onpointerdown = (e) => {
        if (g || e.button !== 0 || !e.isPrimary) return;
        e.preventDefault();
        u.setPointerCapture(e.pointerId);
        const i = fe(e);
        g = {
          points: [i],
          erase: O,
          color: V,
          width: ((O ? L * 2.7 : L) * 1320) / 570,
          pointer: e.pointerId,
        };
        m.push(g);
        q = [];
        se(g, i, i);
        P();
      }),
      (u.onpointermove = (e) => {
        var a;
        if (!g || e.pointerId !== g.pointer) return;
        const i = ((a = e.getCoalescedEvents) == null ? undefined : a.call(e)) || [];
        for (const n of i.length ? i : [e]) {
          const d = fe(n);
          se(g, g.points.at(-1), d);
          g.points.push(d);
        }
      }),
      (u.onpointerup =
        u.onpointercancel =
        u.onlostpointercapture =
          (e) => {
            (g == null ? undefined : g.pointer) === e.pointerId && (g = null);
          }));
  }
  function Ve() {
    if (!u || !m.length || m.at(-1).clear) return I("先画几笔再保存吧");
    const e = document.createElement("canvas");
    e.width = u.width;
    e.height = u.height;
    const i = e.getContext("2d");
    i.fillStyle = "#fff";
    i.fillRect(0, 0, e.width, e.height);
    i.drawImage(u, 0, 0);
    e.toBlob((a) => {
      if (!a) return I("保存失败，请重试");
      const n = document.createElement("a");
      n.href = URL.createObjectURL(a);
      n.download = "动作模仿秀-画作" + (t.idx + 1) + ".png";
      document.body.append(n);
      n.click();
      n.remove();
      setTimeout(() => URL.revokeObjectURL(n.href), 3e4);
    }, "image/png");
  }
  const oe = {
    help: De,
    settings: Pe,
    full: Ze,
    sound() {
      v();
      s.sound = !s.sound;
      ie();
      Le();
      f("tap");
      I(s.sound ? "音效已开启" : "音效已关闭，仍可点读");
    },
    cancel: () => M(),
    confirm() {
      const e = re;
      M(false);
      e == null || e();
    },
    apply() {
      const e = t.idx === 0 && ["play", "ready"].includes(t.state) && !t.wrong.length && !t.review,
        i = j.rounds !== s.rounds || j.duel !== s.duel || j.time !== s.time;
      if (
        ((s = {
          ...j,
        }),
        ie(),
        M(),
        e && i)
      ) {
        const a = C();
        T(p);
        t.ids = [a, ...t.ids.filter((n) => n !== a)].slice(0, s.rounds);
        Q();
      } else t.state === "play" && A();
      I(i && !e ? "计分和题数将在新一轮更新" : "设置已保存");
    },
    cards: () => B(),
    review: () => B("review"),
    cardsBack: () => B(X),
    prevCard: () => te(-1),
    nextCard: () => te(1),
    reviewNow: () => N(0, s.missed.slice()),
    hint() {
      t.tip = !t.tip;
      A();
      f("tap");
    },
    next: ye,
    new: () => N(p),
    again: () => T(p),
    retry: () => T(0, t.errors),
    cue: () => {
      W("cue");
      f("tap");
    },
    skip: Qe,
    begin() {
      W(p === 1 ? "active" : "drawing");
      f("sail");
    },
    peek: () => be("需要再看一次词卡？", "先请其他同学转身，避免提前看到答案。", Ue, "查看词卡"),
    reveal: () => W("show"),
    score: () => he(true),
    noScore: () => he(false),
    edit: () => W("drawing"),
    extend() {
      t.remaining = 3e4;
      W(p === 1 ? "active" : "drawing");
    },
    eraser() {
      O = !O;
      P();
    },
    width() {
      L = L === 6 ? 12 : L === 12 ? 3 : 6;
      P();
      I(L === 6 ? "中笔画" : L === 12 ? "粗笔画" : "细笔画");
    },
    undo() {
      m.length && (q.push(m.pop()), G());
    },
    redo() {
      q.length && (m.push(q.pop()), G());
    },
    clear() {
      m.length &&
        !m.at(-1).clear &&
        (m.push({
          clear: true,
        }),
        (q = []),
        G(),
        I("已清空，可点撤销恢复"));
    },
    done() {
      if (!m.length || m.at(-1).clear) return I("画几笔，给大家一点线索吧");
      W("guessing");
      f("tap");
    },
    saveArt: Ve,
  };
  document.addEventListener("click", (e) => {
    if (e.target === c) return M();
    const i = e.target.closest("button");
    if (!i || i.disabled) return;
    const a = i.dataset;
    if (a.mode != null) {
      p !== +a.mode && N(+a.mode, null, true);
      return;
    }
    if (a.say != null) return Te(i);
    if (a.act) return oe[a.act]();
    if (a.pick != null) return ke(+a.pick);
    if (a.filter) return B(a.filter);
    if (a.card != null) return $e(+a.card);
    if (a.one != null) return N(+a.one, [Y]);
    if (a.key) {
      j[a.key] = JSON.parse(a.value);
      we();
      return;
    }
    a.ink != null && ((O = false), (V = D[+a.ink]), P());
  });
  c.addEventListener("cancel", (e) => {
    e.preventDefault();
    M();
  });
  document.addEventListener("keydown", (e) => {
    if (!e.repeat) {
      if (c.open) {
        e.key === "Escape"
          ? (e.preventDefault(), M())
          : Y !== -1 && ["ArrowLeft", "ArrowRight"].includes(e.key) && te(e.key === "ArrowRight" ? 1 : -1);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && t.state === "drawing" && e.key.toLowerCase() === "z") {
        e.preventDefault();
        e.shiftKey ? oe.redo() : oe.undo();
        return;
      }
      e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        (t.state === "play" &&
          /^[123]$/.test(e.key) &&
          (e.preventDefault(), ke(t.options[Number(e.key) - 1])),
        t.state === "answer" &&
          [" ", "ArrowRight", "Enter"].includes(e.key) &&
          document.activeElement === document.body &&
          (e.preventDefault(), ye()));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden ? (v(), $()) : F();
  });
  window.addEventListener("pagehide", () => {
    v();
    $();
  });
  window.addEventListener("pageshow", () => F());
  for (const e of ["help", "settings"]) select('.tools [data-act="' + e + '"]').innerHTML = l(e, 21);
  de();
  T(0, null, true);
})();
