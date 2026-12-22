(() => {
  const getById = (e) => document.getElementById(e),
    selectAll = (e) => document.querySelectorAll(e),
    f = [
      [
        "四面八方",
        [0, 2],
        "sì miàn bā fāng",
        "指各个方向或各个地方。",
        "迎春花展吸引了来自四面八方的游客。",
        [
          ["7−3", 4, ""],
          ["5+3", 8, ""],
        ],
      ],
      [
        "七上八下",
        [0, 2],
        "qī shàng bā xià",
        "形容心里不安定，十分紧张。",
        "等老师公布比赛结果时，我心里七上八下的。",
        [
          ["4+3", 7, ""],
          ["10−2", 8, ""],
        ],
      ],
      [
        "一心一意",
        [0, 2],
        "yī xīn yī yì",
        "专心做一件事，不分心。",
        "妹妹一心一意地拼着手里的小木船。",
        [
          ["6−5", 1, ""],
          ["9−8", 1, ""],
        ],
      ],
      [
        "三心二意",
        [0, 2],
        "sān xīn èr yì",
        "做事不专心，一会儿想这个，一会儿想那个。",
        "小猫钓鱼时三心二意，结果一条鱼也没钓到。",
        [
          ["9−6", 3, ""],
          ["7−5", 2, ""],
        ],
      ],
      [
        "五颜六色",
        [0, 2],
        "wǔ yán liù sè",
        "形容颜色很多，非常好看。",
        "风一吹，五颜六色的风筝飞上了蓝天。",
        [
          ["2+3", 5, ""],
          ["1+5", 6, ""],
        ],
      ],
      [
        "九牛一毛",
        [0, 2],
        "jiǔ niú yī máo",
        "比喻在很大的数量中，微不足道的一小部分。",
        "我读过的书和图书馆的藏书相比，只是九牛一毛。",
        [
          ["12−3", 9, ""],
          ["11−10", 1, ""],
        ],
      ],
      [
        "十全十美",
        [0, 2],
        "shí quán shí měi",
        "各方面都很好，没有缺点。",
        "第一幅画不必十全十美，肯动笔就是好的开始。",
        [
          ["6+4", 10, ""],
          ["18−8", 10, ""],
        ],
      ],
      [
        "三言两语",
        [0, 2],
        "sān yán liǎng yǔ",
        "很少的几句话。",
        "姐姐用三言两语就把游戏规则讲清楚了。",
        [
          ["12−9", 3, ""],
          ["13−11", 2, ""],
        ],
      ],
      [
        "七嘴八舌",
        [0, 2],
        "qī zuǐ bā shé",
        "形容许多人一起说话，意见纷纷。",
        "大家七嘴八舌地讨论着春游去哪儿。",
        [
          ["15−8", 7, ""],
          ["16−8", 8, ""],
        ],
      ],
      [
        "一五一十",
        [1, 3],
        "yī wǔ yī shí",
        "从头到尾讲得很清楚，一点也不遗漏。",
        "我把事情的经过一五一十地告诉了爸爸。",
        [
          ["14−9", 5, ""],
          ["17−7", 10, ""],
        ],
      ],
      [
        "五湖四海",
        [0, 2],
        "wǔ hú sì hǎi",
        "泛指各个地方。",
        "来自五湖四海的小朋友在夏令营里成了好朋友。",
        [
          ["35÷7", 5, ""],
          ["2×2", 4, ""],
        ],
      ],
      [
        "九死一生",
        [0, 2],
        "jiǔ sǐ yī shēng",
        "形容经历极大的危险后，幸运地活了下来。",
        "故事里的小海龟穿过重重险境，真是九死一生。",
        [
          ["3×3", 9, ""],
          ["8÷8", 1, ""],
        ],
      ],
      [
        "四通八达",
        [0, 2],
        "sì tōng bā dá",
        "许多条道路通向各处，交通非常方便。",
        "四通八达的地铁把城市的各个角落连在了一起。",
        [
          ["24÷6", 4, ""],
          ["2×4", 8, ""],
        ],
      ],
      [
        "三头六臂",
        [0, 2],
        "sān tóu liù bì",
        "比喻一个人本领大、能力强。",
        "魔术师一人变出这么多花样，简直像有三头六臂。",
        [
          ["21÷7", 3, ""],
          ["3×2", 6, ""],
        ],
      ],
      [
        "一举两得",
        [0, 2],
        "yī jǔ liǎng dé",
        "做一件事，同时得到两方面的好处。",
        "步行上学既能锻炼身体，又能减少污染，真是一举两得。",
        [
          ["9÷9", 1, ""],
          ["16÷8", 2, ""],
        ],
      ],
      [
        "不三不四",
        [1, 3],
        "bù sān bù sì",
        "形容不正派或不像样子。",
        "他把几套不同风格的衣服搭在一起，显得不三不四。",
        [
          ["27÷9", 3, ""],
          ["32÷8", 4, ""],
        ],
      ],
      [
        "七零八落",
        [0, 2],
        "qī líng bā luò",
        "形容零散杂乱，不整齐。",
        "一阵风吹过，桌上的纸片散得七零八落。",
        [
          ["42÷6", 7, ""],
          ["56÷7", 8, ""],
        ],
      ],
      [
        "一清二楚",
        [0, 2],
        "yī qīng èr chǔ",
        "非常清楚、明白。",
        "站在桥上，河底的小石子看得一清二楚。",
        [
          ["7÷7", 1, ""],
          ["18÷9", 2, ""],
        ],
      ],
      [
        "三番五次",
        [0, 2],
        "sān fān wǔ cì",
        "一再地，反复多次。",
        "经过三番五次的尝试，纸飞机终于飞过了操场。",
        [
          ["18÷6", 3, ""],
          ["45÷9", 5, ""],
        ],
      ],
      [
        "五光十色",
        [0, 2],
        "wǔ guāng shí sè",
        "形容色彩鲜艳，花样繁多。",
        "夜幕降临，五光十色的花灯把河岸照亮了。",
        [
          ["40÷8", 5, ""],
          ["2×5", 10, ""],
        ],
      ],
      [
        "一波三折",
        [0, 2],
        "yī bō sān zhé",
        "比喻事情进行得不顺利，遇到许多变化。",
        "这次郊游一波三折，改了两次日期才成行。",
        [
          ["13−3×4", 1, "13−12"],
          ["18÷3−3", 3, "6−3"],
        ],
      ],
      [
        "七手八脚",
        [0, 2],
        "qī shǒu bā jiǎo",
        "形容许多人一起动手，忙乱地做事。",
        "雨点落下来，大家七手八脚地把椅子搬进教室。",
        [
          ["3×4−5", 7, "12−5"],
          ["2+2×3", 8, "2+6"],
        ],
      ],
      [
        "四分五裂",
        [0, 2],
        "sì fēn wǔ liè",
        "形容原来完整的东西分裂开来，不再是一个整体。",
        "西瓜从高处掉下来，摔得四分五裂。",
        [
          ["16÷2−4", 4, "8−4"],
          ["21−4×4", 5, "21−16"],
        ],
      ],
      [
        "说一不二",
        [1, 3],
        "shuō yī bù èr",
        "说了就照着做，绝不随意改变。",
        "爷爷说一不二，说好每天晨跑，就一天也没落下。",
        [
          ["7−12÷2", 1, "7−6"],
          ["3×5−13", 2, "15−13"],
        ],
      ],
      [
        "一朝一夕",
        [0, 2],
        "yī zhāo yī xī",
        "指很短的时间。",
        "写好毛笔字可不是一朝一夕的事。",
        [
          ["8÷4−1", 1, "2−1"],
          ["6×3−17", 1, "18−17"],
        ],
      ],
      [
        "横七竖八",
        [1, 3],
        "héng qī shù bā",
        "形容东西摆放得很乱。",
        "大风过后，小路上横七竖八地躺着几根树枝。",
        [
          ["（9+5）÷2", 7, "14÷2"],
          ["（12−8）×2", 8, "4×2"],
        ],
      ],
      [
        "朝三暮四",
        [1, 3],
        "zhāo sān mù sì",
        "常用来形容主意变来变去。",
        "选好社团就要认真参加，别总是朝三暮四。",
        [
          ["（15−6）÷3", 3, "9÷3"],
          ["24÷（2+4）", 4, "24÷6"],
        ],
      ],
      [
        "十拿九稳",
        [0, 2],
        "shí ná jiǔ wěn",
        "比喻很有把握。",
        "我们练了整整一个月，这次接力赛夺冠几乎十拿九稳。",
        [
          ["（8−3）×2", 10, "5×2"],
          ["36÷（7−3）", 9, "36÷4"],
        ],
      ],
      [
        "一日三秋",
        [0, 2],
        "yī rì sān qiū",
        "一天不见就像过了三个秋天，形容思念得很深。",
        "和好朋友分别才一天，我就懂得了什么叫一日三秋。",
        [
          ["（14−6）÷8", 1, "8÷8"],
          ["（5+7）÷4", 3, "12÷4"],
        ],
      ],
      [
        "三三两两",
        [1, 3],
        "sān sān liǎng liǎng",
        "两个三个地聚在一起，形容人很零散。",
        "放学后，同学们三三两两地走出了校门。",
        [
          ["27÷（6+3）", 3, "27÷9"],
          ["（4+8）÷6", 2, "12÷6"],
        ],
      ],
      [
        "千山万水",
        [0, 2],
        "qiān shān wàn shuǐ",
        "形容山水很多，路途遥远。",
        "候鸟飞过千山万水，终于回到了北方的家。",
        [
          ["500+500", 1000, ""],
          ["2000×5", 10000, ""],
        ],
      ],
      [
        "百发百中",
        [0, 2],
        "bǎi fā bǎi zhòng",
        "每次都能命中目标，形容非常准确。",
        "小宇投篮时手感特别好，几乎百发百中。",
        [
          ["600÷6", 100, ""],
          ["25×4", 100, ""],
        ],
      ],
      [
        "千方百计",
        [0, 2],
        "qiān fāng bǎi jì",
        "想尽或用尽各种办法。",
        "大家千方百计地为走失的小狗寻找主人。",
        [
          ["125×8", 1000, ""],
          ["900÷9", 100, ""],
        ],
      ],
      [
        "百里挑一",
        [0, 3],
        "bǎi lǐ tiāo yī",
        "形容十分出色，很难找到。",
        "这匹小马跑得又快又稳，真是百里挑一。",
        [
          ["250−150", 100, ""],
          ["100÷100", 1, ""],
        ],
      ],
      [
        "一日千里",
        [0, 2],
        "yī rì qiān lǐ",
        "原指一天能走很远，后来也形容进步特别快。",
        "在老师的指导下，他的棋艺一日千里。",
        [
          ["360÷360", 1, ""],
          ["250×4", 1000, ""],
        ],
      ],
      [
        "千言万语",
        [0, 2],
        "qiān yán wàn yǔ",
        "形容有很多话想说。",
        "临别时，我把千言万语都写进了一张小卡片。",
        [
          ["5000÷5", 1000, ""],
          ["2500×4", 10000, ""],
        ],
      ],
      [
        "万众一心",
        [0, 2],
        "wàn zhòng yī xīn",
        "千千万万的人团结在一起，心往一处想。",
        "村民们万众一心，很快修好了被大雨冲坏的路。",
        [
          ["100×100", 10000, ""],
          ["800÷800", 1, ""],
        ],
      ],
      [
        "千变万化",
        [0, 2],
        "qiān biàn wàn huà",
        "形容变化非常多。",
        "天上的云千变万化，一会儿像小兔，一会儿像帆船。",
        [
          ["200×5", 1000, ""],
          ["4000+6000", 10000, ""],
        ],
      ],
      [
        "千钧一发",
        [0, 2],
        "qiān jūn yī fà",
        "极重的东西悬在一根头发上，比喻情况非常危急。",
        "在千钧一发之际，守门员扑出了飞向球门的球。",
        [
          ["10000÷10", 1000, ""],
          ["（8−4）÷4", 1, "4÷4"],
        ],
      ],
      [
        "万无一失",
        [0, 2],
        "wàn wú yī shī",
        "非常有把握，绝不会出差错。",
        "为了确保演出万无一失，大家又排练了一遍。",
        [
          ["1250×8", 10000, ""],
          ["1000÷1000", 1, ""],
        ],
      ],
    ],
    Te = "〇一二三四五六七八九十",
    ue = ["加减密码", "乘除密码", "混合运算", "大数挑战"],
    de = [
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      [1, 2, 3, 4, 5, 6, 10, 100, 1e3, 1e4],
    ],
    p = (e) => '<svg aria-hidden="true"><use href="#' + e + '"/></svg>',
    y = (e, t, a = "", n = "") => '<button data-a="' + e + '" class="' + a + '" ' + n + ">" + t + "</button>",
    S = (e) => 'data-i="' + e + '"',
    Y = (e) => String(e + 1).padStart(2, "0"),
    fe = (e) =>
      Te[e] ||
      {
        100: "百",
        1e3: "千",
        1e4: "万",
      }[e],
    pe = (e, t, a) => (a === 2 && e[0][e[1][t]] === "两" ? "两" : fe(a)),
    w = (e) => e.replace(/[+−×÷]/g, (t) => " " + (t === "+" ? "＋" : t) + " "),
    X = (e) => f[e][0],
    R = new Audio(),
    B = new Audio(),
    _ = matchMedia("(prefers-reduced-motion: reduce)");
  let k = false,
    E = 0,
    l = 0,
    r = [],
    b = [null, null],
    v = [false, false],
    u = 0,
    D = false,
    M = "",
    I,
    J = false,
    V = 0,
    g = "",
    ee,
    me;
  const he = "idiom-vault.2026.v1";
  try {
    const e = JSON.parse(localStorage.getItem(he) || "{}");
    Array.isArray(e.solved) && (r = [...new Set(e.solved.filter((t) => Number.isInteger(t) && f[t]))]);
    Number.isInteger(e.level) && f[e.level] && (l = e.level);
    k = e.muted === true;
  } catch {}
  function O() {
    try {
      localStorage.setItem(
        he,
        JSON.stringify({
          level: l,
          solved: r,
          muted: k,
        }),
      );
    } catch {}
  }
  function ge(e) {
    var t;
    return ((t = getById("snd-" + e)) == null ? undefined : t.textContent) || "./audio/" + e + ".mp3";
  }
  function d(e) {
    k || (R.pause(), (R.src = ge(e)), (R.volume = 0.52), R.play().catch(() => {}));
  }
  function se(e, t, a = "sheetBtn") {
    return y("speak", p("sound") + t, a, 'data-n="' + e + '" data-label="' + t + '"');
  }
  function ye() {
    getById("audioToggle").innerHTML = p(k ? "mute" : "sound");
    getById("audioToggle").setAttribute("aria-label", k ? "打开声音" : "关闭声音");
    getById("audioToggle").title = k ? "打开声音" : "关闭声音";
    const e = E === l + 1;
    getById("hear").innerHTML = p(e ? "stop" : "sound") + (e ? "停止" : "听算式");
    getById("hear").setAttribute("aria-pressed", e);
    for (const t of selectAll('[data-a="speak"]')) {
      const a = +t.dataset.n === E;
      t.innerHTML = a ? p("stop") + "停止" : p("sound") + t.dataset.label;
      t.setAttribute("aria-pressed", a);
    }
  }
  function C() {
    B.pause();
    E = 0;
    ye();
  }
  function ce(e) {
    if (E === e) {
      C();
      return;
    }
    R.pause();
    B.pause();
    k = false;
    O();
    E = e;
    ye();
    B.src = ge("q" + e);
    B.play().catch((t) => {
      if (t.name !== "AbortError" && E === e)
        if ((C(), M)) {
          const a = getById("paper").querySelector("[data-a=speak]");
          a && (a.innerText = "再试一次");
        } else L("请再点一次播放", "error");
    });
  }
  B.onended = C;
  function Ce() {
    k = !k;
    R.pause();
    C();
    O();
    k || d("key");
  }
  function L(e = "", t = "") {
    const a = getById("info");
    a.className = t;
    a.textContent =
      e ||
      (b.every((n) => n !== null)
        ? "密码已填好，点击破译"
        : l >= 30
          ? "算出大数，选对应的数字键"
          : "算出数字，补全成语");
  }
  function A() {
    const [e, t, , , , a] = f[l];
    let n = "",
      o = "";
    const i = b.every((c) => c !== null);
    for (let c = 0; c < 4; c++) {
      const h = t.indexOf(c);
      if (h < 0) {
        n += '<span class="tile fixed">' + e[c] + "</span>";
        continue;
      }
      const m = b[h],
        z = m === null ? "?" : pe(f[l], h, m),
        x = u === h;
      let q = (m !== null ? " typed" : "") + (v[h] ? " bad" : "") + (x ? " chosen" : "");
      const U = "<small>" + (h + 1) + "</small>";
      n += y(
        "focus",
        U + "<strong>" + z + "</strong>",
        "tile hollow" + q,
        S(h) +
          ' aria-pressed="' +
          x +
          '" aria-label="第' +
          (h + 1) +
          "个空，" +
          (m === null ? "未填" : z) +
          '"',
      );
    }
    a.forEach(([c, h], m) => {
      const z = u === m,
        x = b[m];
      let q = (x !== null ? " typed" : "") + (v[m] ? " bad" : "") + (z ? " chosen" : "");
      const U = l >= 20 && c.length + String(x ?? "?").length > 10,
        K = l >= 20 ? c.replace("+", "＋") : w(c);
      U && (q += " condensed");
      o += y(
        "focus",
        "<small>" +
          (m + 1) +
          '</small><span class="expr">' +
          K +
          " = <b>" +
          (x === null ? "?" : x) +
          "</b></span>",
        "eq" + q,
        S(m) + ' aria-pressed="' + z + '"',
      );
    });
    getById("tiles").innerHTML = n;
    getById("equations").innerHTML = o;
    getById("unlock").classList.toggle("ready", i);
    getById("score").textContent = r.length;
    getById("album").setAttribute("aria-label", "成语册，已收集" + r.length + "个成语");
    getById("machine").classList.toggle("long", l >= 20);
  }
  function le() {
    b = [null, null];
    v = [false, false];
    u = 0;
    g = "";
    clearTimeout(ee);
    A();
    L();
  }
  function G(e) {
    f[e] &&
      (clearTimeout(me),
      F(),
      C(),
      (l = e),
      (D = false),
      getById("machine").classList.remove("opening", "shake"),
      (getById("caseNo").textContent = "第 " + Y(l) + " 关"),
      (getById("chapter").textContent = ue[Math.floor(e / 10)]),
      (getById("keys").innerHTML = de[+(e >= 30)]
        .map((t) =>
          y(
            "put",
            "<strong>" +
              t +
              "</strong><span>" +
              (t === 2 && f[e][0].includes("两") ? "两" : fe(t)) +
              "</span>",
            "digit " + (t >= 1e3 ? "big" : ""),
            S(t),
          ),
        )
        .join("")),
      le(),
      O());
  }
  function Ne(e) {
    u = e;
    g = "";
    A();
    L("请填写第 " + (e + 1) + " 个空");
    d("key");
  }
  function te(e) {
    var a;
    const t = u;
    if (
      de[+(l >= 30)].includes(e) &&
      ((b[t] = e),
      (v[t] = false),
      (g = ""),
      (b[1 - t] === null || v[1 - t]) && (u = 1 - t),
      A(),
      L(),
      d("key"),
      !_.matches)
    ) {
      const n = getById("tiles").querySelector('[data-i="' + t + '"] strong');
      (a = n.animate) == null ||
        a.call(
          n,
          [
            {
              transform: "translateY(-15%) scale(.85)",
              opacity: 0.1,
            },
            {
              transform: "translateY(4%) scale(1.07)",
            },
            {
              transform: "none",
            },
          ],
          {
            duration: 170,
          },
        );
    }
  }
  function be() {
    g = "";
    b[u] === null && b[1 - u] !== null && (u = 1 - u);
    b[u] = null;
    v[u] = false;
    A();
    L();
    d("erase");
  }
  function ve() {
    var a, n;
    C();
    g = "";
    const e = b.indexOf(null);
    if (e >= 0) {
      u = e;
      A();
      L("第 " + (e + 1) + " 个空还没填哦", "error");
      d("retry");
      return;
    }
    const t = f[l];
    if (((v = b.map((o, i) => o !== t[5][i][1])), v.some(Boolean))) {
      u = v.indexOf(true);
      A();
      L(v.every(Boolean) ? "两道算式都要再想一想" : "第 " + (u + 1) + " 道算式再算一次", "error");
      d("retry");
      _.matches ||
        (n = (a = getById("tiles")).animate) == null ||
        n.call(
          a,
          [
            {
              transform: "translateX(-4px)",
            },
            {
              transform: "translateX(5px)",
            },
            {
              transform: "translateX(-4px)",
            },
            {
              transform: "translateX(0)",
            },
          ],
          {
            duration: 220,
          },
        );
      return;
    }
    J = !r.includes(l);
    J && r.push(l);
    O();
    A();
    D = true;
    getById("machine").classList.add("opening");
    L("密码正确！", "ok");
    d(J && r.length === f.length ? "star" : "open");
    me = setTimeout(
      () => {
        D = false;
        getById("machine").classList.remove("opening");
        ke(l, "win");
      },
      _.matches ? 70 : 530,
    );
  }
  function Ze() {
    for (let e = 1; e <= f.length; e++) {
      const t = (e + l) % f.length;
      if (!r.includes(t)) {
        G(t);
        d("flip");
        return;
      }
    }
    G((l + 1) % f.length);
    d("flip");
  }
  const N = (...e) => '<div class="acts">' + e.join("") + "</div>",
    T = (e, t, a = "") => y(e, t + (a ? p(a) : ""), "confirm");
  let Z = [],
    j = 0,
    ie = 0,
    ae = false,
    Q = false,
    re = [];
  function H(e, t, a, n = "") {
    M || (I = document.activeElement);
    C();
    g = "";
    M = e;
    getById("paper").className = n;
    getById("paper").innerHTML =
      y("close", p("close"), "x", 'aria-label="关闭"') + '<h2 id="title">' + t + "</h2>" + a;
    getById("mask").hidden = false;
    getById("game").inert = true;
    getById("paper").scrollTop = 0;
    getById("paper").focus({
      preventScroll: true,
    });
  }
  function F() {
    M &&
      (C(),
      (M = ""),
      (getById("mask").hidden = true),
      (getById("game").inert = false),
      I != null &&
        I.isConnected &&
        I.focus({
          preventScroll: true,
        }));
  }
  function ze() {
    H(
      "help",
      "小侦探手册",
      '<ol class="guide"><li><b>算一算</b>　两个问号分别对应第 1、2 道算式。点“听算式”可以听题。</li><li><b>填一填</b>　点数字键，答案会变成汉字。想改哪个空，就先点那个字格或算式。</li><li><b>开锁</b>　点“破译密码”。答对后会获得一把钥匙，还能听释义和例句。</li><li><b>复习</b>　打开“成语册”重读已收集的成语。集齐三个就能玩“看意思猜成语”。</li></ol><p class="note">左上角的成语册会保存你的收集进度。点关卡编号可以随时换题。</p>' +
        N(se(81, "听玩法"), T("close", "开始破译")),
    );
  }
  function we() {
    const [e, t, , a, , n] = f[l],
      o = n[u],
      i = o[2]
        ? o[0].includes("（")
          ? "先算括号里的数，再算括号外面的。"
          : "先算乘除，再算加减。"
        : l < 10
          ? "从第一个数开始，加几就往上数几次，减几就往下数几次。"
          : l < 20
            ? "想一想乘法口诀，除法可以用乘法来检查。"
            : "注意每个数末尾有几个零。",
      c = o[2] ? w(o[0]) + " = " + w(o[2]) : w(o[0]) + " = " + o[1] + "，填“" + pe(f[l], u, o[1]) + "”";
    H(
      "hint",
      p("hint") + " 破译线索",
      '<div class="detect"><h3>这个成语的意思</h3><p>' +
        a +
        '</p></div><div class="detect"><h3>第 ' +
        (u + 1) +
        ' 道算式</h3><p class="hintMath">' +
        w(o[0]) +
        " = ?</p><p>" +
        i +
        "</p></div><details><summary>" +
        (o[2] ? "看运算第一步" : "看这一空的答案") +
        "</summary><strong>" +
        c +
        "</strong></details>" +
        N(T("close", "继续破译", "next")),
    );
    d("hint");
  }
  function $(e) {
    const t = e === "album";
    let a = "",
      n = "";
    for (let i = 0; i < 4; i++) {
      const c = r.filter((h) => Math.floor(h / 10) === i).length;
      a += y(
        "tab",
        ue[i] + "<small>" + c + " / 10</small>",
        i === V ? "tab selected" : "tab",
        S(i) + ' aria-pressed="' + (i === V) + '"',
      );
    }
    for (let i = V * 10; i < V * 10 + 10; i++) {
      const c = r.includes(i);
      t
        ? (n += y(
            c ? "word" : "level",
            "<small>" + Y(i) + "</small>" + (c ? X(i) : p("lock") + "去破译"),
            "entry" + (c ? " have" : ""),
            S(i),
          ))
        : (n += y(
            "level",
            "<span>" + Y(i) + "</span>" + (c ? p("key") : "<i></i>"),
            "level" + (c ? " have" : "") + (i === l ? " here" : ""),
            S(i) + ' aria-label="第' + (i + 1) + "关" + (c ? "，已破译" : "") + '"',
          ));
    }
    let o;
    t
      ? (o =
          r.length < 3
            ? '<p class="note">再破译 ' +
              (3 - r.length) +
              " 个成语，就能玩“看意思猜成语”。</p>" +
              N(T("next", "去破译", "next"))
            : N(T("quiz", "看意思猜成语", "next")))
      : (o =
          '<p class="note">点编号进入任意关卡。' +
          p("key") +
          " 表示已经破译。</p>" +
          N(
            y("album", p("book") + "成语册", "sheetBtn"),
            T("next", r.length === 40 ? "再玩一关" : "下一道未解题"),
          ));
    H(
      e,
      (t ? "成语册" : "选择关卡") + '<span class="count">' + p("key") + r.length + "/40</span>",
      '<div class="tabs">' + a + '</div><div class="' + (t ? "catalog" : "levels") + '">' + n + "</div>" + o,
      "indexPage",
    );
  }
  function ke(e, t) {
    const [a, n, o, i, c, h] = f[e],
      m = t === "win",
      z = m
        ? J
          ? r.length === 40
            ? "全部破译成功！"
            : "破译成功！"
          : "再次破译成功！"
        : "成语档案 " + Y(e),
      x =
        '<div class="word">' +
        [...a]
          .map(
            (W, P) =>
              '<ruby class="' +
              (n.includes(P) ? "found" : "") +
              '">' +
              W +
              "<rt>" +
              o.split(" ")[P] +
              "</rt></ruby>",
          )
          .join("") +
        "</div>",
      q = a.includes("两") ? '<p class="contrast">这里的 2 读作“两”，要写成“' + a + "”。</p>" : "",
      U =
        '<div class="sums">' +
        h
          .map(
            ([W, P, oe]) => "<span>" + w(W) + " = " + (oe ? w(oe) + " = " : "") + "<b>" + P + "</b></span>",
          )
          .join("") +
        "</div>",
      K = m
        ? r.length === 40
          ? T("album", "成语册", "book")
          : T("next", "下一关", "next")
        : y("back", p("prev") + "返回成语册", "confirm");
    H(
      t,
      z,
      x +
        U +
        '<div class="learn"><p><b>释义</b>' +
        i +
        "</p><p><b>例句</b>" +
        c.replace(a, "<em>" + a + "</em>") +
        "</p>" +
        q +
        "</div>" +
        (m
          ? '<div class="collected">' + p("key") + (J ? "新收录" : "已收录") + "　" + r.length + " / 40</div>"
          : "") +
        N(se(41 + e, "听讲解"), K),
      "solution",
    );
  }
  function ne(e) {
    const t = e.slice();
    for (let a = t.length - 1; a; a--) {
      const n = Math.floor(Math.random() * (a + 1));
      [t[a], t[n]] = [t[n], t[a]];
    }
    return t;
  }
  function Re() {
    r.length < 3 || ((Z = ne(r).slice(0, 5)), (j = ie = 0), xe());
  }
  function xe() {
    const e = Z[j];
    re = ne([e, ...ne(r.filter((t) => t !== e)).slice(0, 2)]);
    ae = Q = false;
    H(
      "quiz",
      "看意思猜成语",
      '<p class="quizNo">第 ' +
        (j + 1) +
        " / " +
        Z.length +
        ' 题</p><p class="meaning">' +
        f[e][3] +
        '</p><div class="choices">' +
        re.map((t) => y("pick", X(t), "pick", S(t))).join("") +
        '</div><p id="verdict" role="status"></p><div id="advance"></div>',
    );
  }
  function Se(e, t) {
    if (!Q) {
      if (e !== Z[j]) {
        t.classList.add("no");
        ae = true;
        d("retry");
        getById("verdict").textContent = "“" + X(e) + "”的意思是" + f[e][3] + " 再试试看。";
        return;
      }
      t.classList.add("yes");
      Q = true;
      ae || ie++;
      d("open");
      getById("verdict").textContent = "答对了！" + f[e][4];
      getById("advance").innerHTML = N(
        se(41 + e, "听讲解"),
        T("advance", j < Z.length - 1 ? "下一题" : "看成绩", "next"),
      );
      getById("paper").scrollTop = getById("paper").scrollHeight;
    }
  }
  function Ae() {
    if (Q) {
      if (++j < Z.length) {
        xe();
        return;
      }
      d("star");
      H(
        "report",
        "复习完成！",
        '<p class="report">一次答对 <b>' +
          ie +
          "</b> / " +
          Z.length +
          ' 题</p><div class="recalled">' +
          Z.map((e) => "<span>" + X(e) + "</span>").join("") +
          "</div>" +
          N(y("album", "回成语册", "sheetBtn"), T("quiz", "再来一组", "redo")),
      );
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-a]");
    if (D) return;
    if (!t) {
      e.target === getById("mask") && F();
      return;
    }
    const a = t.dataset.a,
      n = +t.dataset.i;
    switch (a) {
      case "focus":
        Ne(n);
        break;
      case "put":
        te(n);
        break;
      case "erase":
        be();
        break;
      case "clear":
        le();
        d("erase");
        break;
      case "check":
        ve();
        break;
      case "sound":
        Ce();
        break;
      case "read":
        ce(1 + l);
        break;
      case "speak":
        ce(+t.dataset.n);
        break;
      case "help":
        ze();
        break;
      case "hint":
        we();
        break;
      case "close":
        F();
        break;
      case "map":
      case "album":
        V = Math.floor(l / 10);
        $(a);
        d("flip");
        break;
      case "tab":
        V = n;
        $(M);
        d("key");
        break;
      case "level":
        G(n);
        d("flip");
        break;
      case "word":
        ke(n, "word");
        d("flip");
        break;
      case "back":
        $("album");
        d("flip");
        break;
      case "next":
        Ze();
        break;
      case "quiz":
        Re();
        break;
      case "pick":
        Se(n, t);
        break;
      case "advance":
        Ae();
        break;
    }
  });
  document.addEventListener("keydown", (e) => {
    var t;
    if (!(e.altKey || e.ctrlKey || e.metaKey || D)) {
      if (M) {
        if (e.key === "Escape") {
          F();
          e.preventDefault();
          return;
        }
        if (e.key === "Tab") {
          const a = getById("paper").querySelectorAll("button,summary"),
            n = a[0],
            o = a[a.length - 1];
          e.shiftKey && [n, getById("paper")].includes(document.activeElement)
            ? (o.focus(), e.preventDefault())
            : !e.shiftKey && document.activeElement === o && (n.focus(), e.preventDefault());
        }
        return;
      }
      if (/^[0-9]$/.test(e.key) && !e.repeat) {
        if ((e.preventDefault(), e.key === "0" && g && g.value < (l >= 30 ? 1e4 : 10))) {
          const a = g.value * 10,
            n = g.slot;
          u = n;
          te(a);
          g = {
            value: a,
            slot: n,
          };
        } else {
          const a = Number(e.key) || 10,
            n = u;
          if (l >= 30 && a > 6 && a < 10) {
            L("请使用本关的数字键", "error");
            return;
          }
          te(a);
          g =
            a === 1 || a === 10
              ? {
                  value: a,
                  slot: n,
                }
              : "";
        }
        clearTimeout(ee);
        ee = setTimeout(() => (g = ""), 1650);
      } else
        e.key === "Backspace"
          ? (e.preventDefault(), be())
          : e.key === "Escape"
            ? le()
            : e.key === "Enter" &&
              (document.activeElement === document.body ||
                ((t = document.activeElement) != null && t.classList.contains("digit"))) &&
              (e.preventDefault(), ve());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (C(), R.pause());
  });
  G(l);
})();
