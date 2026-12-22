(() => {
  const K = {},
    R = (t) => t;
  const [it, b] = [
      ["动物", "水果", "家人", "自然", "学习", "生活"],
      [
        ["猫", "māo", "小猫追着毛线球跑。", "f830ae0f1f"],
        ["狗", "gǒu", "小狗摇着尾巴。", "25fabb3b06"],
        ["鸟", "niǎo", "小鸟在树上唱歌。", "1ca72666a0"],
        ["鱼", "yú", "小鱼吐泡泡。", "3f9185b52f"],
        ["兔", "tù", "小兔有一对长耳朵。", "1be4f60592"],
        ["马", "mǎ", "小马跑得快。", "f6ffc4d890"],
        ["羊", "yáng", "小羊爱吃青草。", "3ed41184ef"],
        ["牛", "niú", "奶牛身上有花斑。", "60f5cdd2b8"],
        ["鸡", "jī", "小鸡叽叽叫。", "57aa5eb71b"],
        ["猪", "zhū", "小猪的鼻子圆圆的。", "ee7bb0e3e9"],
        ["象", "xiàng", "大象用鼻子喷水。", "dda08a660a"],
        ["虎", "hǔ", "老虎身上有条纹。", "674a8f5f17"],
        ["苹果", "píng guǒ", "苹果又红又甜。", "fea441d9d7"],
        ["梨", "lí", "梨子脆脆的。", "0026a6961e"],
        ["桃", "táo", "桃子穿着粉外衣。", "d8c4c56eb0"],
        ["葡萄", "pú tao", "一串葡萄紫莹莹。", "fd2393abf6"],
        ["香蕉", "xiāng jiāo", "香蕉弯弯像月牙。", "7b1f738e8a"],
        ["西瓜", "xī guā", "西瓜里面红红的。", "d4493bfa11"],
        ["草莓", "cǎo méi", "草莓戴着绿帽子。", "820f8e4d21"],
        ["橙子", "chéng zi", "橙子可以榨汁。", "ada48916b3"],
        ["樱桃", "yīng táo", "樱桃像红宝石。", "350517ade9"],
        ["菠萝", "bō luó", "菠萝头上长绿叶。", "4c8f918bfe"],
        ["柠檬", "níng méng", "柠檬酸酸的。", "c383e7adb8"],
        ["芒果", "máng guǒ", "芒果又香又甜。", "fb97e7cb0b"],
        ["爸爸", "bà ba", "爸爸陪我放风筝。", "cf6b21df59"],
        ["妈妈", "mā ma", "妈妈和我搭积木。", "66d24800ca"],
        ["哥哥", "gē ge", "哥哥在踢球。", "4a789ed2e2"],
        ["姐姐", "jiě jie", "姐姐教我画画。", "078b40e8bf"],
        ["弟弟", "dì di", "弟弟会拍球了。", "f72e2ac753"],
        ["妹妹", "mèi mei", "妹妹在吹泡泡。", "2e3916ac6f"],
        ["爷爷", "yé ye", "爷爷给花浇水。", "0c7eece350"],
        ["奶奶", "nǎi nai", "奶奶教我包饺子。", "126b820bf1"],
        ["外公", "wài gōng", "妈妈的爸爸是外公。", "2b112e4515"],
        ["外婆", "wài pó", "妈妈的妈妈是外婆。", "401cc4e438"],
        ["宝宝", "bǎo bao", "宝宝拍着小手笑。", "4ffc919001"],
        ["家", "jiā", "我爱我的家。", "ac173b2c9f"],
        ["日", "rì", "红日从东方升起。", "209204618a"],
        ["月", "yuè", "月亮弯弯像小船。", "eb3e273fb5"],
        ["星", "xīng", "星星眨眼睛。", "126c99ba49"],
        ["云", "yún", "白云像棉花。", "ed8324802b"],
        ["雨", "yǔ", "小雨滴答滴答。", "eb10c0dda9"],
        ["雪", "xuě", "雪花飘下来。", "813a6cb657"],
        ["山", "shān", "远处有座高山。", "5b0c608868"],
        ["水", "shuǐ", "小鱼在水里游。", "922f9cffc6"],
        ["火", "huǒ", "火苗在跳舞。", "901326afd2"],
        ["树", "shù", "树上长满了绿叶。", "3b3677499c"],
        ["花", "huā", "一朵小花开了。", "e97ce6cd61"],
        ["草", "cǎo", "小草从土里探出头。", "f866c5c32c"],
        ["书", "shū", "书里有好多故事。", "50fe4147f4"],
        ["笔", "bǐ", "我用铅笔写字。", "64e42453ce"],
        ["书包", "shū bāo", "书包里有文具盒。", "33c3552749"],
        ["尺", "chǐ", "尺子帮我画直线。", "6bb9a5ecf3"],
        ["纸", "zhǐ", "白纸折成小船。", "1ae69f733c"],
        ["橡皮", "xiàng pí", "橡皮擦去铅笔印。", "66f4de10fd"],
        ["灯", "dēng", "台灯照亮了书本。", "4f028c1af5"],
        ["桌", "zhuō", "课桌摆得整整齐齐。", "27241307fe"],
        ["椅", "yǐ", "请把椅子放好。", "9b677f8b1b"],
        ["毛笔", "máo bǐ", "爷爷用毛笔写春联。", "895e31e6b1"],
        ["画", "huà", "我来画一道彩虹。", "5907eddfd5"],
        ["球", "qiú", "篮球跳得高。", "17e3054acf"],
        ["门", "mén", "推开门就是花园。", "ff07b44662"],
        ["床", "chuáng", "小熊躺在床上。", "60e23a75f4"],
        ["杯", "bēi", "杯子里装着水。", "afa527399e"],
        ["钟", "zhōng", "闹钟叫我起床。", "4a9c59042e"],
        ["伞", "sǎn", "雨伞像朵花。", "fa67869588"],
        ["衣", "yī", "我会自己穿衣服。", "d221eba5a0"],
        ["裤", "kù", "裤子有两个口袋。", "26ad3eb12a"],
        ["帽", "mào", "帽子戴在头上。", "390bf6405c"],
        ["鞋", "xié", "我会系鞋带了。", "3bf3e4e1cd"],
        ["车", "chē", "汽车在路上跑。", "daa49c0bd7"],
        ["船", "chuán", "小船扬起了帆。", "e42ed6f17a"],
        ["飞机", "fēi jī", "飞机穿过白云。", "2b0024f2f6"],
      ],
    ],
    Tt = ["动物朋友", "水果派对", "我的家人", "奇妙自然", "学习时光", "快乐生活"],
    Ot = ["paw", "apple", "house", "leaf", "book", "car"],
    select = (t) => document.querySelector(t),
    j = (t) => Array.from(document.querySelectorAll(t));
  function u(t, n = "") {
    return `<svg class="ico ${n}" aria-hidden="true"><use href="#${t}"/></svg>`;
  }
  const I =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (t) => {
            for (const n of t) {
              if (!n.isIntersecting) continue;
              const e = n.target;
              e.src = R("art/" + e.dataset.art + ".webp");
              I.unobserve(e);
            }
          },
          {
            rootMargin: "72px 0px",
          },
        )
      : null;
  function C(t, n = false) {
    return (
      "<img " +
      (n && I ? 'data-art="' + t + '"' : 'src="' + R("art/" + t + ".webp") + '"') +
      ' alt="" width="292" height="292" draggable="false">'
    );
  }
  const st = (t) =>
      Array.from(
        {
          length: 12,
        },
        (n, e) => t * 12 + e,
      ),
    ot = b.map((t, n) => n),
    vt = "tbl-park-72-01",
    St = {
      tab: 0,
      py: true,
      liked: [],
      seen: [],
      missed: [],
      best: {},
      fx: true,
    };
  let i = St;
  try {
    let t = JSON.parse(localStorage.getItem(vt));
    Array.isArray(t == null ? undefined : t.seen) && t != null && t.best && (i = t);
  } catch {}
  let w = false,
    f = [],
    B = null,
    h = null,
    M = false,
    tt = -1,
    yt,
    wt,
    bt,
    U = null,
    O = "",
    mt = false;
  function V(t) {
    const n = select("#toast");
    n.textContent = t;
    n.classList.add("show");
    clearTimeout(bt);
    bt = setTimeout(() => n.classList.remove("show"), 1850);
  }
  function S() {
    try {
      localStorage.setItem(vt, JSON.stringify(i));
    } catch {
      mt || ((mt = true), V("本次进度只保留到页面关闭"));
    }
  }
  function k(t) {
    i.fx && (h == null || h.pause(), (h = new Audio(R("audio/" + t + ".mp3"))), h.play().catch(() => {}));
  }
  function rt() {
    B && (B.pause(), (B = null));
    clearTimeout(yt);
    clearTimeout(wt);
    j(".playing").forEach((t) => t.classList.remove("playing"));
    select("#audioBar").hidden = true;
  }
  function m() {
    M = false;
    rt();
    Q();
  }
  function lt(t, n, e = () => {}) {
    rt();
    h == null || h.pause();
    const a = new Audio(R("audio/" + b[t][3] + ".mp3"));
    B = a;
    n == null || n.classList.add("playing");
    a.onended = () => {
      B === a && ((B = null), n == null || n.classList.remove("playing"), e());
    };
    a.play().catch(() => {
      B === a && (m(), V("请再点一次朗读，或检查音频文件"));
    });
  }
  function kt(t) {
    let [n, , e] = b[t];
    return e.replace(n, `<b>${n}</b>`);
  }
  function Q() {
    let t = select("[data-action=auto]");
    t.innerHTML = u(M ? "stop" : "play") + (M ? "停止" : "连读");
    t.setAttribute("aria-pressed", M);
    t.disabled = !f.length;
  }
  function N(t) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !t) return;
    const n = t.getBoundingClientRect();
    for (let e = 0; e < 9; e++) {
      const a = document.createElement("i"),
        l = e * 2.4,
        o = 28 + Math.random() * 56;
      a.className = "spark";
      a.style.left = n.x + n.width / 2 + "px";
      a.style.top = n.y + n.height / 2 + "px";
      a.style.setProperty("--x", Math.sin(l) * o + "px");
      a.style.setProperty("--y", Math.cos(l) * o - 20 + "px");
      a.style.color = ["#ffbc17", "#2cc9a0", "#f7679e", "#5199ff"][e % 4];
      a.innerHTML = u("star");
      document.body.appendChild(a);
      setTimeout(() => a.remove(), 830);
    }
  }
  function Mt() {
    j("[data-tab]").forEach((n, e) =>
      n.classList.toggle(
        "complete",
        st(e).every((a) => i.seen.includes(a)),
      ),
    );
    const t = f.filter((n) => i.seen.includes(n)).length;
    select("#count").innerHTML = `<span title="已听读 ${t} 张">${t} / ${f.length}</span>`;
    select("#count").setAttribute("aria-label", `已听读 ${t} 张，共 ${f.length} 张`);
  }
  function ct(t) {
    let n = select('[data-id="' + t + '"]');
    if (!n) return m();
    if (((tt = f.indexOf(t)), M)) {
      let e = n.getBoundingClientRect();
      (e.top < 0 || e.bottom > innerHeight - 115) &&
        n.scrollIntoView({
          block: "center",
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
    }
    lt(t, n, () => {
      i.seen.includes(t) ||
        (i.seen.push(t),
        n.classList.add("heard"),
        S(),
        Mt(),
        N(n.querySelector(".art")),
        !w && f.every((e) => i.seen.includes(e)) && V("集齐 12 张卡，赢得主题星星！"));
      M && tt < f.length - 1
        ? (yt = setTimeout(() => ct(f[tt + 1]), 580))
        : (M && ((M = false), Q(), k("shore")),
          (wt = setTimeout(() => (select("#audioBar").hidden = true), 1250)));
    });
    select("#audioBar").innerHTML =
      C(t) +
      `<div><strong>${b[t][0]}${i.py ? " · " + b[t][1] : ""}</strong><p>${kt(t)}</p></div><button class="round" data-action="stop" aria-label="停止播放">${u("x")}</button>`;
    select("#audioBar").hidden = false;
  }
  function Z() {
    I == null || I.disconnect();
    f = w ? [...i.liked].reverse() : st(i.tab);
    select("#topics").innerHTML = it
      .map((t, n) => `<button data-tab="${n}" aria-pressed="${!w && n === i.tab}">${u(Ot[n])}${t}</button>`)
      .join("");
    select("#name").textContent = w ? "我的收藏" : Tt[i.tab];
    select(".controls [data-action=faves]").setAttribute("aria-pressed", w);
    select(".controls [data-action=pinyin]").setAttribute("aria-pressed", i.py);
    select("#cards").classList.toggle("no-py", !i.py);
    Q();
    Mt();
    select("#cards").innerHTML = f.length
      ? f
          .map((t, n) => {
            const [e, a] = b[t];
            return `<article class="card shade${n % 6} ${i.seen.includes(t) ? "heard" : ""}" data-id="${t}">
   <span class="done" aria-label="听过了">${u("check")}</span>
   <button class="like" aria-label="收藏${e}" aria-pressed="${i.liked.includes(t)}" data-like="${t}">${u("heart")}</button>
   <button class="face" data-read="${t}" aria-label="听读${e}"><span class="art">${C(t, n >= 4)}</span><span class="pin" lang="zh-Latn">${a}</span><strong>${e}</strong></button>
   <div class="options"><button class="hear" data-read="${t}">${u("sound")}听读</button><button class="write" data-write="${t}">${u("pen")}描红</button></div>
  </article>`;
          })
          .join("")
      : `<div class="empty">${u("heart")}<h3>还没有收藏的卡片</h3><p>点卡片右上角的爱心，就能把它放进来。</p><button class="mainbtn" data-action="faves">去选卡片</button></div>`;
    j("img[data-art]").forEach((t) => (I == null ? undefined : I.observe(t)));
    select("#up").hidden = f.length < 5;
  }
  function Ct(t, n) {
    const e = i.liked.includes(t);
    e ? (i.liked = i.liked.filter((a) => a !== t)) : i.liked.push(t);
    w ? (m(), Z()) : n.setAttribute("aria-pressed", !e);
    S();
    B || k("tap");
    V(e ? "已取消收藏" : "已加入收藏");
  }
  function J(t, n, e) {
    m();
    $t();
    O || (U = document.activeElement);
    O = e;
    select("#app").setAttribute("inert", "");
    document.body.classList.add("fixed");
    select("#shade").hidden = false;
    select("#modal").className = e;
    select("#dialogname").textContent = t;
    select("#body").innerHTML = n;
    select("#body").scrollTop = 0;
    select("[data-action=menu]").hidden = e !== "play" && e !== "end";
    select("[data-action=close]").focus({
      preventScroll: true,
    });
  }
  function ut() {
    O &&
      (m(),
      $t(),
      (O = ""),
      (select("#shade").hidden = true),
      select("#app").removeAttribute("inert"),
      document.body.classList.remove("fixed"),
      (select("#body").innerHTML = ""),
      U == null ||
        U.focus({
          preventScroll: true,
        }));
  }
  let dt = 0,
    Xt = 0,
    P = null,
    H = null,
    X = null,
    c = null,
    x = [],
    y = null,
    q = 0,
    z = 0,
    L = false,
    ft = 0;
  const F = {};
  window.parkStrokes = (t, n) => {
    K[t] = n;
  };
  function Kt(t) {
    return K[t]
      ? Promise.resolve(K[t])
      : (F[t] ||
          (F[t] = new Promise((n, e) => {
            const a = document.createElement("script");
            a.src = "strokes/" + t + ".js";
            a.onload = () => {
              a.remove();
              K[t] ? n(K[t]) : e();
            };
            a.onerror = () => {
              a.remove();
              delete F[t];
              e();
            };
            document.head.appendChild(a);
          })),
        F[t]);
  }
  function $t() {
    z++;
    clearTimeout(ft);
    cancelAnimationFrame(q);
    y = null;
    H = null;
    L = false;
  }
  function nt(t, n = 0) {
    dt = t;
    Xt = n;
    let [e, a] = b[t],
      l = f.indexOf(t);
    J(
      "跟着写一写",
      `<div class="intro"><button class="voice" data-play="${t}" aria-label="朗读图卡">${C(t)}${u("sound")}</button><div><div class="chars">${Array.from(
        e,
      )
        .map(
          (r, g) =>
            `<button data-unit="${g}" aria-pressed="${g === n}"><small>${a.split(" ")[g]}</small>${r}</button>`,
        )
        .join("")}</div><p>${kt(t)}</p></div></div>
 <div class="status" id="inkHint">准备田字格…</div>
 <div id="paper"><canvas width="768" height="768" aria-label="在这里描写${e[n]}"></canvas></div>
 <div class="inkTools"><button class="hear" data-action="demo">${u("play")}看笔顺</button><button data-action="undo">${u("undo")}撤销</button><button data-action="erase">${u("reset")}重写</button></div>
 <div class="pages"><button data-action="prev">${u("prev")}上一张</button><span>${l + 1} / ${f.length}</span><button data-action="next">下一张${u("next")}</button></div>`,
      "writing",
    );
    X = select("canvas");
    c = X.getContext("2d");
    x = [];
    P = e[n];
    const o = z;
    Kt(Math.floor(t / 12))
      .then((r) => {
        o === z && ((H = r[P]), $(), xt());
      })
      .catch(() => {
        o === z && ((select("#inkHint").textContent = "笔顺暂未加载，可照着上方汉字练写"), $());
      });
    X.onpointerdown = (r) => {
      r.button !== 0 ||
        y !== null ||
        x.length >= 90 ||
        (r.preventDefault(),
        L && (G(), (x = [])),
        (y = r.pointerId),
        X.setPointerCapture(y),
        x.push([]),
        W(r),
        $());
    };
    X.onpointermove = (r) => {
      var g;
      if (r.pointerId === y) {
        for (const p of ((g = r.getCoalescedEvents) == null ? undefined : g.call(r)) || []) W(p);
        W(r);
        $();
      }
    };
    X.onpointerup = (r) => {
      y === r.pointerId && (W(r), (y = null), $());
    };
    X.onlostpointercapture = X.onpointercancel = (r) => {
      y === r.pointerId && (y = null);
    };
  }
  function W(t) {
    let n = X.getBoundingClientRect(),
      e = ((t.clientX - n.left) * 768) / n.width,
      a = ((t.clientY - n.top) * 768) / n.height;
    const l = x[x.length - 1],
      o = l[l.length - 1];
    (!o || Math.hypot(e - o[0], a - o[1]) > 1) && l.push([e, a]);
  }
  function xt() {
    H && (select("#inkHint").textContent = `“${P}”共 ${H[0].length} 画 · 用手指沿浅色字描一描`);
  }
  function $(t = -1, n = 0) {
    if (
      (c.clearRect(0, 0, 768, 768),
      H &&
        (c.save(),
        c.translate(38.4, 643.2),
        c.scale(0.675, -0.675),
        H[0].forEach((e, a) => {
          const l = new Path2D(e);
          if (((c.fillStyle = a < t ? "#244e83" : "#ffd6d4"), c.fill(l), a === t)) {
            let o = H[1][a],
              r = [0];
            for (let p = 1; p < o.length; p++)
              r.push(r[p - 1] + Math.hypot(o[p][0] - o[p - 1][0], o[p][1] - o[p - 1][1]));
            const g = n * r[r.length - 1];
            c.save();
            c.clip(l);
            c.lineWidth = 148;
            c.strokeStyle = "#198be8";
            c.lineCap = "round";
            c.lineJoin = "round";
            c.beginPath();
            c.moveTo(...o[0]);
            for (let p = 1; p < o.length; p++) {
              let Y = o[p - 1],
                ht = o[p],
                _ = Math.min(1, (g - r[p - 1]) / (r[p] - r[p - 1] || 1));
              if ((c.lineTo(Y[0] + (ht[0] - Y[0]) * _, Y[1] + (ht[1] - Y[1]) * _), _ < 1)) break;
            }
            c.stroke();
            c.restore();
          }
        }),
        c.restore()),
      !L)
    ) {
      c.strokeStyle = c.fillStyle = "#2365bd";
      c.lineWidth = 20;
      c.lineCap = "round";
      c.lineJoin = "round";
      for (const e of x) {
        const [a, l] = e[0];
        if ((c.beginPath(), e.length === 1)) {
          c.arc(a, l, 10, 0, Math.PI * 2);
          c.fill();
          continue;
        }
        c.moveTo(a, l);
        for (let o = 1; o < e.length; o++) c.lineTo(...e[o]);
        c.stroke();
      }
    }
  }
  function G() {
    clearTimeout(ft);
    cancelAnimationFrame(q);
    L = false;
    xt();
    select("[data-action=demo]").innerHTML = u("play") + "看笔顺";
    $();
  }
  function Et() {
    if (!H) return V("笔顺尚未加载");
    if (L) return G();
    L = true;
    y = null;
    let t = performance.now(),
      n = H[0].length;
    select("[data-action=demo]").innerHTML = u("stop") + "停一下";
    function e(a) {
      const l = (a - t) / 690,
        o = Math.max(0, Math.floor(l));
      if (o >= n) {
        $(n);
        ft = setTimeout(() => {
          L && O === "writing" && G();
        }, 750);
        return;
      }
      select("#inkHint").textContent = `“${P}” · 第 ${o + 1} 画 / 共 ${n} 画`;
      $(o, Math.max(0, Math.min(1, (l - o) * 1.25)));
      q = requestAnimationFrame(e);
    }
    q = requestAnimationFrame(e);
  }
  const D = ["看图选字", "听音找字", "图字配对"];
  function A(t) {
    let n = t.slice();
    for (let e = n.length - 1; e > 0; e--) {
      let a = Math.floor(Math.random() * (e + 1));
      [n[a], n[e]] = [n[e], n[a]];
    }
    return n;
  }
  let v = 0,
    d = null,
    T = false;
  function Ht() {
    return v === 2 ? i.missed.slice() : v === 1 ? ot : f;
  }
  function Vt() {
    return [w ? "我的收藏" : it[i.tab], "全部主题", "错题"][v];
  }
  function E() {
    ((v === 2 && !i.missed.length) || (v === 0 && !f.length)) && (v = 1);
    let t = Ht();
    J(
      "趣味闯关",
      `<div class="range">${[w ? "收藏" : it[i.tab], "全部", "错题 " + i.missed.length].map((n, e) => `<button data-range="${e}" aria-pressed="${e === v}" ${(e === 2 && !i.missed.length) || (e === 0 && !f.length) ? "disabled" : ""}>${n}</button>`).join("")}</div>
 <div class="games">${D.map((n, e) => `<button data-game="${e}">${C([0, 2, 12][e])}<div><strong>${n}</strong><p>${["看一看，哪个字和图片相配？", "听读音，找出正确的字词。", "点一张图，再点对应的字。"][e]}</p></div>${u("next")}</button>`).join("")}</div>
 ${t.length < 4 ? '<p class="extra">图字配对会补充其他卡片，凑齐四对。</p>' : ""}
 <div class="scorebar"><div>${u("star")}已过关 ${i.best.wins || 0} 次</div><button data-action="effects">${u(i.fx ? "sound" : "mute")}音效${i.fx ? "开" : "关"}</button></div>`,
      "menu",
    );
  }
  function It(t, n) {
    return t === n
      ? false
      : ![
          [26, 28],
          [27, 29],
          [30, 32],
          [31, 33],
          [49, 57],
          [43, 40],
        ].some((e) => e.includes(t) && e.includes(n));
  }
  function Bt(t) {
    const n = Ht();
    if (!n.length) return E();
    let e = A(n).slice(0, 6);
    if (t === 2) {
      e = [];
      for (let a of A(n).concat(A(ot))) if ((e.every((l) => It(a, l)) && e.push(a), e.length === 4)) break;
    }
    d = {
      k: t,
      order: e,
      pos: 0,
      lost: [],
      hit: [],
      one: null,
      source: n.slice(),
      title: Vt(),
    };
    t === 2 ? Ft() : Lt();
  }
  function at(t, n) {
    n
      ? (d.lost.includes(t) || (i.missed = i.missed.filter((e) => e !== t)),
        d.hit.includes(t) || d.hit.push(t))
      : (i.missed.includes(t) || i.missed.push(t), d.lost.includes(t) || d.lost.push(t));
    S();
  }
  function pt() {
    return `<div class="roundInfo"><span>${d.title}</span><div>${d.order.map((t) => `<i class="${d.hit.includes(t) ? "pass" : ""}"></i>`).join("")}</div><b>${d.hit.length} / ${d.order.length}</b></div>`;
  }
  function At() {
    let t = select(".roundInfo");
    t && (t.outerHTML = pt());
  }
  function Jt(t) {
    return (
      {
        26: "家里比我大的男孩是谁？",
        27: "家里比我大的女孩是谁？",
        28: "家里比我小的男孩是谁？",
        29: "家里比我小的女孩是谁？",
        30: "爸爸的爸爸，我叫他什么？",
        31: "爸爸的妈妈，我叫她什么？",
        32: "妈妈的爸爸，我叫他什么？",
        33: "妈妈的妈妈，我叫她什么？",
      }[t] || "看一看，图上画的是什么？"
    );
  }
  function Lt() {
    const t = d,
      n = t.order[t.pos],
      e = [n],
      a = st(Math.floor(n / 12));
    for (let l of A(t.source).concat(A(a), A(ot)))
      if ((e.every((o) => It(o, l)) && e.push(l), e.length === 3)) break;
    T = false;
    J(
      D[t.k],
      pt() +
        `<div class="quiz"><h3>${t.k ? "听一听，选出你听到的字词" : Jt(n)}</h3>
 ${t.k ? `<button data-play="${n}" class="speaker">${u("sound")}再听一次</button>` : `<div class="prompt">${C(n)}</div>`}
 <div class="answers">${A(e)
   .map((l) => `<button data-answer="${l}">${b[l][0]}</button>`)
   .join("")}</div>
 <div id="feedback" aria-live="polite"></div></div>`,
      "play",
    );
    t.k && lt(n, select(".speaker"));
  }
  function Yt(t, n) {
    if (T) return;
    const e = d.order[d.pos],
      a = e === t;
    if ((rt(), at(e, a), n.classList.add(a ? "correct" : "incorrect"), (n.disabled = true), !a)) {
      k("retry");
      select("#feedback").innerHTML = "<p>再试一次，你一定可以！</p>";
      return;
    }
    N(n);
    T = true;
    At();
    k("star");
    select("#feedback").innerHTML =
      `<div class="yes">${u("check")}答对啦！<button data-play="${e}">${u("sound")}${b[e][0]} · ${b[e][1]}</button></div><button class="mainbtn" data-action="advance">${d.pos === d.order.length - 1 ? "看成绩" : "下一题"}${u("next")}</button>`;
  }
  function Ft() {
    T = false;
    const t = d;
    J(
      D[2],
      pt() +
        `<div class="quiz pairs"><h3>点一张图片，再找出它的名字</h3>
 <div class="pairGrid">${[0, 1]
   .map((n) =>
     A(t.order)
       .map(
         (e) =>
           `<button data-pair="${e}" data-kind="${n}" aria-label="${n ? b[e][0] : b[e][0] + "的图片"}">${n ? b[e][0] : C(e)}</button>`,
       )
       .join(""),
   )
   .join("")}</div>
 <div id="feedback" aria-live="polite"></div></div>`,
      "play",
    );
  }
  function Wt(t, n, e) {
    if (T) return;
    const a = select("#feedback"),
      l = d,
      o = l.one;
    if (!o || o.k === n) {
      o && o.b.classList.remove("active");
      e.classList.add("active");
      l.one = {
        i: t,
        k: n,
        b: e,
      };
      k("tap");
      a.textContent = n ? "再点对应的图片" : "再点对应的字词";
      return;
    }
    if (((l.one = null), o.b.classList.remove("active"), o.i === t)) {
      for (const r of [o.b, e]) (r.classList.add("correct"), (r.disabled = true));
      at(t, true);
      At();
      k("star");
      N(e);
      a.innerHTML = `<div class="yes">${u("check")}配对成功！<button data-play="${t}">${u("sound")}${b[t][0]} · ${b[t][1]}</button></div>`;
      l.hit.length === 4 && (a.innerHTML += '<button class="mainbtn" data-action="finish">看成绩</button>');
    } else {
      let r = n ? o.i : t;
      at(r, false);
      k("retry");
      T = true;
      for (const g of [o.b, e]) g.classList.add("incorrect");
      a.innerHTML = "<p>这一对不匹配，再试试看。</p>";
      setTimeout(() => {
        if (l === d) {
          for (const g of [o.b, e]) g.classList.remove("incorrect");
          T = false;
        }
      }, 460);
    }
  }
  function gt() {
    const t = d,
      n = t.order.length,
      e = n - t.lost.length;
    i.best.wins = (i.best.wins || 0) + 1;
    S();
    J(
      "闯关成功",
      `<div class="result">${C(e === n ? 38 : 4)}<h3>${e === n ? "全对啦，真棒！" : "坚持到底，做得好！"}</h3><p>${D[t.k]} · 一次答对 ${e} / ${n}</p>
 ${t.lost.length ? `<p>再记一记</p><div class="retryList">${t.lost.map((a) => `<button data-play="${a}">${u("sound")}${b[a][0]}</button>`).join("")}</div>` : ""}
 <div class="finishButtons"><button data-action="menu">换个游戏</button><button class="mainbtn" data-action="again">${t.lost.length ? "重练错题" : "再来一次"}</button></div></div>`,
      "end",
    );
    k(e === n ? "crown" : "shore");
    N(select(".result img"));
  }
  function Ut(t) {
    switch (t) {
      case "up":
        return window.scrollTo(0, 0);
      case "stop":
        return m();
      case "pinyin":
        i.py = !i.py;
        S();
        select(".controls [data-action=pinyin]").setAttribute("aria-pressed", i.py);
        select("#cards").classList.toggle("no-py", !i.py);
        return;
      case "faves":
        m();
        w = !w;
        Z();
        return;
      case "auto":
        if (M) return m();
        M = true;
        Q();
        ct(f[0]);
        return;
      case "close":
        return ut();
      case "prev":
      case "next":
        return nt(f[(f.indexOf(dt) + (t === "next" ? 1 : -1) + f.length) % f.length]);
      case "demo":
        return Et();
      case "undo":
      case "erase":
        L && G();
        y = null;
        t === "undo" ? x.pop() : (x = []);
        $();
        return;
      case "games":
        v = f.length ? 0 : 1;
        k("sail");
        return E();
      case "menu":
        return E();
      case "effects":
        i.fx = !i.fx;
        h == null || h.pause();
        S();
        E();
        k("tap");
        return;
      case "advance":
        return ++d.pos === d.order.length ? gt() : Lt();
      case "finish":
        return gt();
      case "again":
        d.lost.some((n) => i.missed.includes(n)) ? (v = 2) : v === 2 && !i.missed.length && (v = 1);
        return Bt(d.k);
    }
  }
  document.addEventListener("click", (t) => {
    if (t.target === select("#shade")) return ut();
    const n = t.target.closest("button");
    if (!n || n.disabled) return;
    let e = n.dataset;
    if (e.action) return Ut(e.action);
    if (e.tab != null) {
      m();
      i.tab = +e.tab;
      w = false;
      S();
      k("tap");
      Z();
      return;
    }
    if (e.like != null) return Ct(+e.like, n);
    if (e.read != null) {
      m();
      ct(+e.read);
      return;
    }
    if (e.play != null) return lt(+e.play, n);
    if (e.write != null) return nt(+e.write);
    if (e.unit != null && +e.unit !== Xt) return nt(dt, +e.unit);
    if (e.range != null) return ((v = +e.range), E());
    if (e.game != null) return Bt(+e.game);
    if (e.answer != null) return Yt(+e.answer, n);
    if (e.pair != null) return Wt(+e.pair, +e.kind, n);
  });
  document.addEventListener("keydown", (t) => {
    if (t.key === "Escape") {
      O ? ut() : m();
      return;
    }
    if (!O || t.key !== "Tab") return;
    let n = j("#modal button").filter((e) => !e.disabled && e.getClientRects().length);
    document.activeElement === n[t.shiftKey ? 0 : n.length - 1] &&
      (t.preventDefault(), n[t.shiftKey ? n.length - 1 : 0].focus());
  });
  window.addEventListener("pagehide", () => {
    m();
    h == null || h.pause();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (m(), h == null || h.pause());
  });
  Z();
})();
