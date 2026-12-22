// 活动里的限时玩法（需求 P10「不计时」），接在 patches-math.mjs 的后面打：限时挑战、限时赛整个去掉（连同入口、说明、纪录、奖章），几秒一题的设置去掉，
// 不显示用时和最快。模拟考试的 c065、c086 只把默认改成不限时；m141 专注倒计时本身就是工具，不动。写法同 patches.mjs。
export const TIME_PATCHES = {
  // 成语小剧场
  // c005 成语小剧场：表演不计时——去掉「每题表演时间」设置、倒计时和暂停
  c005: [
    // 设置里去掉「每题表演时间」一栏，下面的说明跟着改
    [
      `        "<h3>每题表演时间</h3>" +
        e(
          "limit",
          [
            [30, "30 秒"],
            [60, "60 秒"],
            [90, "90 秒"],
            [0, "不限时"],
          ],
          v.limit,
        ) +
        '<p class="note">适用于合作挑战和分组比赛。看图猜每局 6 题，不限时。</p>' +`,
      `        '<p class="note">适用于合作挑战和分组比赛。看图猜每局 6 题。</p>' +`,
    ],
    // 一局固定为不限时（以前存下的秒数不再用）
    ["limit: n.limit,\n      deck:", "limit: 0,\n      deck:"],
    // 帮助：不提计时、超时和限时
    ["点“藏好题卡”开始计时。", "点“藏好题卡，开始表演”。"],
    ["跳过或超时不加分", "跳过不加分"],
    ["两队题数和限时相同，最后", "两队题数相同，最后"],
    // 看题卡前的小字只写题库
    [
      ` +
          "　·　" +
          (t.limit ? "每题 " + t.limit + " 秒" : "不限时") +
          "</small>")`,
      ` +
          "</small>")`,
    ],
    // 表演时原来放钟的地方换成题卡背面，去掉「暂停」
    [
      `              '<div class="clock' +
              (t.limit ? "" : " free") +
              '"><b id="time">' +
              (t.limit ? Math.ceil(t.left / 1e3) : "不限时") +
              "</b>" +
              (t.limit ? "<span>秒</span>" : "") +
              '</div><h2>看动作，猜成语！</h2><div class="minis">' +
              r("pause", d("pause") + "暂停", "link") +`,
      `              '<div class="secret" aria-hidden="true"><i>?</i></div><h2>看动作，猜成语！</h2><div class="minis">' +`,
    ],
    // 暂停面板去掉：切到后台不再弹出，按 Esc 改成问要不要回大厅
    [
      `  function G() {
    m("暂停一下", "<p>计时已暂停，题卡仍然保密。</p>" + r("dismiss", d("play") + "继续表演", "primary wide"));
  }
`,
      "",
    ],
    [`      case "pause":\n        G();\n        break;\n`, ""],
    [` && f("ready"),\n      t.phase === "act" && !o.open && G());`, ` && f("ready"));`],
    [`t.phase === "act" ? G() : me();`, "me();"],
    [
      `(e.preventDefault(), q(e.key === "ArrowRight")),
          e.key === " " && t.phase === "act" && (e.preventDefault(), G()))`,
      `(e.preventDefault(), q(e.key === "ArrowRight")))`,
    ],
  ],
  // 看图猜词动作模仿秀
  // c013 看图猜词动作模仿秀：表演和绘画不计时——去掉「每题时间」设置、倒计时和暂停
  c013: [
    // 设置里去掉「每题时间」一栏，下面的说明跟着改
    [
      `      e("time", "表演和绘画 · 每题时间", [
        [30, "30 秒"],
        [60, "60 秒"],
        [90, "90 秒"],
        [0, "不限时"],
      ]) +
      '<p class="muted">题数、计分和限时从新一轮生效。`,
      `      '<p class="muted">题数和计分从新一轮生效。`,
    ],
    [`"计分、限时和题数将在新一轮更新"`, `"计分和题数将在新一轮更新"`],
    // 帮助：去掉「取消限时」
    ["可在设置里开启两队轮流作答，或取消限时。", "可在设置里开启两队轮流作答。"],
    // 一轮固定为不限时（以前存下的秒数不再用）
    ["limit: s.time,", "limit: 0,"],
    // 上场前的小标签不写秒数，按钮不提时间
    ["　·　${t.limit ? t.limit + \" 秒\" : \"不限时\"}</span>", "</span>"],
    ["调整时间或分队", "调整题数或分队"],
    // 原来放钟和暂停键的地方只留「偷看词卡」，空格键也不再暂停
    [
      "<b>${l(\"time\", 21)}<span id=\"clock\"></span></b>${w(\"pause\", \"暂停游戏\") + o(\"peek\", \"偷看词卡\", \"eye\", \"peekBtn\")}",
      "${o(\"peek\", \"偷看词卡\", \"eye\", \"peekBtn\")}",
    ],
    [
      `  function We() {
    me() &&
      x(
        "暂停一下",
        \`<p class="confirm">已暂停本题，准备好就继续吧。</p>\${o("cancel", "继续游戏", "play", "primary full")}\`,
      );
  }
`,
      "",
    ],
    ["    pause: We,\n", ""],
    [
      `(e.preventDefault(), ye()),
        me() && e.key === " " && document.activeElement === document.body && (e.preventDefault(), We()));`,
      `(e.preventDefault(), ye()));`,
    ],
  ],
  // 古诗大乱斗
  // c016 古诗大乱斗：对战不限时——双方都答完才揭晓，中间的钟换成「揭晓」按钮，快慢不算分
  c016: [
    // 设置里去掉「每题时间」
    [
      `        '</div><h3>每题时间</h3><div class="filters time">' +
        e(
          [
            [25, "25 秒"],
            [15, "15 秒"],
            [10, "10 秒"],
          ],
          "time",
          G,
        ) +
`,
      "",
    ],
    // 帮助：不提每题时间、时间到、超时和抢先加分，说明「揭晓」怎么用
    ["可以选年级和每题时间。", "可以选年级。"],
    ["双方都答完或时间到后揭晓答案。", "双方都答完就揭晓答案。"],
    [
      "<h3>怎样得分</h3><p>答对得 100 分。比对手更早答对，加 20 分。连续",
      "<h3>想不出来</h3><p>慢慢想，不着急。实在想不出，就点中间的“揭晓”看答案。</p><h3>怎样得分</h3><p>答对得 100 分，先答后答一样多。连续",
    ],
    ["答错或超时得 0 分", "答错或没作答得 0 分"],
    ["收录玩家答错或超时的题。不限时重练答对后移出。", "收录玩家答错或没作答的题，重练答对后移出。"],
    // 双人开战前的说明：不再抢先
    ["两人各选一次，先答对有额外奖励！", "两人各选一次，都选好就揭晓答案。想不出来，可以点中间的“揭晓”。"],
    // 记分牌中间的钟换成「揭晓」按钮
    [
      `'<div class="timepiece" id="clock">' +
        a.duration +
        "</div>" +`,
      `'<button class="timepiece" id="clock" data-act="reveal" aria-label="揭晓答案" style="font:900 clamp(16px,2.2vmin + 8px,24px) var(--kai)">揭晓</button>' +`,
    ],
    [`(e.study ? "不限时" : e.dual`, `(e.study ? "单人练习" : e.dual`],
    // 出题时不再设时限，小诗仙的思考快慢照旧
    [
      `    e.last = a.duration;
    e.limit = a.duration * 1e3;
`,
      "",
    ],
    ["Math.min(11e3, e.limit) * ", "11e3 * "],
    // 走着的只剩小诗仙的「已作答」，没有倒数、没有时间到
    [
      `    let s = Math.max(0, Math.ceil((e.limit - t) / 1e3));
    s !== e.last &&
      ((e.last = s),
      (r("#clock").textContent = s),
      s <= 3 && s && (w("clock"), r("#clock").classList.add("urgent")));
    r("#clock").style.setProperty("--p", Math.max(0, 1 - t / e.limit) * 360 + "deg");
    t >= e.limit && pe();
`,
      "",
    ],
    [
      `    if (!t.study && o >= t.limit) {
      q();
      return;
    }
`,
      "",
    ],
    // 点「揭晓」：没选的算没作答，直接看答案；揭晓后中间显示 VS
    [
      `      case "pause":\n        z();`,
      `      case "reveal":
        i && i.phase === "play" && (i.dual || (i.responses[1] = i.bot), pe());
        break;
      case "pause":\n        z();`,
    ],
    [
      `    e.phase = "result";\n`,
      `    e.phase = "result";
    e.study || ((r("#clock").disabled = true), (r("#clock").textContent = "VS"));
`,
    ],
    // 得分只看对错和连击，不比谁快
    ["100 + (!t[1 - n] || N.ms < e.responses[1 - n].ms ? 20 : 0) + Math.min", "100 + Math.min"],
    [`: "超时"),`, `: "未作答"),`],
    [`              : "时间到！") +`, `              : "看看原诗吧") +`],
  ],
  // 汉字拼音消消乐
  // c024 汉字拼音消消乐：去掉 60 秒挑战；闯关和复习不计时，不显示用时
  c024: [
    // 页面介绍不提限时挑战
    ["支持生字朗读、错字复习和限时挑战。", "支持生字朗读和错字复习。"],
    // 顶栏去掉「挑战」，进度条右边去掉时钟
    [
      `<i data-icon="down"></i></button
          ><button id="race" class="pill gold"><i data-icon="cup"></i>挑战</button>`,
      `<i data-icon="down"></i></button>`,
    ],
    [`            <div id="time"><i data-icon="clock"></i><span>00:00</span></div>\n`, ""],
    [`    getById("race").setAttribute("aria-label", s.mode === "race" ? "退出挑战" : "60 秒挑战");\n`, ""],
    [
      `    getById("race").lastChild.textContent = s.mode === "race" ? "退出" : "挑战";
    getById("time").classList.toggle("racing", s.mode === "race");
    re();
`,
      "",
    ],
    // 走表的函数和定时器去掉
    [
      `  function re() {
    const e = N(),
      t = s.mode === "race",
      n = 60 - Math.floor(e / 1e3);
    getById("time").querySelector("span").textContent = te(t ? Math.max(0, n) : Math.floor(e / 1e3));
    getById("time").classList.toggle("urgent", t && n <= 10);
  }
`,
      "",
    ],
    [
      `  setInterval(() => {
    k && !j() && re();
  }, 140);
`,
      "",
    ],
    [`g("限时 60 秒，看看你能消除多少对！")`, "g()"],
    // 过关不记最快
    [
      `,
      (i = !a.bests[n] || a.bests[n] > s.elapsed),
      i && (a.bests[n] = Math.ceil(s.elapsed)));`,
      ");",
    ],
    // 结算第三格由用时换成配错次数，下面一行就不再重复
    [`: e ? "60 秒挑战" : "错字复习"}`, `: "错字复习"}`],
    [
      "<b>${e ? (a.fast[a.book] || 0) + \" 对\" : te(s.elapsed / 1e3)}</b>${e ? \"本册最佳\" : \"本关用时\"}",
      "<b>${s.errors} 次</b>配错",
    ],
    [`\n  \${e ? (i ? '<p class="center highlight">刷新了本册的挑战记录！</p>' : "") : J}`, "\n  ${J}"],
    [
      "${e ? \"配错 \" + s.errors + \" 次\" : t ? \"配错 \" + s.errors + \" 次，提示 \" + s.help + \" 次\" : ",
      "${t ? \"提示 \" + s.help + \" 次\" : ",
    ],
    // 选关面板与帮助不提计时、挑战和纪录
    ["当前这局将重新计时。", "当前这局会从头再来。"],
    [
      ` <p><b>想挑战吗？</b> 点奖杯参加本册 60 秒挑战，消完一组自动补牌。普通闯关从第一次选牌开始计时，没有时间限制。</p>\n`,
      "",
    ],
    ["星星、错字与纪录保存在", "星星和错字保存在"],
    // 挑战的说明面板和它的开始键去掉
    [
      `  function ze() {
    const e = s.mode === "race";
    M(
      "race",
      e ? "退出挑战？" : "60 秒挑战",
      \`<div class="awards">\${c("cup")}</div><h3>\${B(a.book)} · 最佳 \${a.fast[a.book] || 0} 对</h3>
 <p class="center">\${e ? "退出后本次成绩不记入纪录。" : "从本册抽取生字，每消完 6 对自动补牌。挑战中不能使用提示，看看你能消除多少对！"}</p>
 <div class="pair"><button class="plain" data-act="close">\${e ? "继续挑战" : "暂不参加"}</button><button class="primary" data-act="race">\${e ? "退出挑战" : "开始挑战"}</button></div>\`,
    );
  }
`,
      "",
    ],
    [`    sound: Fe,\n    race: ze,\n`, `    sound: Fe,\n`],
    [
      `        case "race":
          m(s.mode === "race" ? "game" : "race");
          u("sail");
          break;
`,
      "",
    ],
  ],
  // 拼音消消乐·分课练
  // c025 拼音消消乐·分课练：不计时，不显示用时
  c025: [
    // 进度条右边去掉时钟，进度条靠右放
    [
      `<div id="progress" aria-label="配对进度"></div>
            <div class="time"><span id="watch"></span><span id="time">00:00</span></div>`,
      `<div id="progress" aria-label="配对进度" style="justify-content:flex-end"></div>`,
    ],
    [`      b("#watch", i("clock", 22)),\n      ne(),\n`, ""],
    // 走表的函数和定时器去掉
    [
      `  function ne() {
    s && (select("#time").textContent = we(s.ms + (M ? Date.now() - M : 0)));
  }
`,
      "",
    ],
    [`(M = 0), L());\n    ne();`, `(M = 0), L());`],
    [`  setInterval(ne, 500);\n`, ""],
    // 过关面板去掉用时
    [
      `</div><p class="stats">用时 ' +
        we(s.ms) +
        "　配错 " +`,
      `</div><p class="stats">配错 ' +`,
    ],
    // 玩法不提计时
    ["更多得一星。首次点牌开始计时，没有时间限制。", "更多得一星。"],
  ],
  // 量词购物袋
  // c029 量词购物袋：去掉 90 秒的「限时赛」，留下轻松练和标准场
  c029: [
    // 选玩法只剩两档
    [`["轻松练", "标准场", "限时赛"]`, `["轻松练", "标准场"]`],
    [`"每次有 12 张量词卡，挑出最合适的一张。", "90 秒买齐 12 件商品。结算和朗读时暂停计时。"]`, `"每次有 12 张量词卡，挑出最合适的一张。"]`],
    // 以前存下的限时单子按标准场接着买
    [
      `  let $ = false;
  try {
    Object.assign(o, JSON.parse(localStorage.getItem(de) || "{}"));
`,
      `  let $ = false;
  try {
    Object.assign(o, JSON.parse(localStorage.getItem(de) || "{}"));
    [o.round, o.parked].forEach((e) => {
      e && e.mode === 2 && (e.mode = 1);
      e && e.oldmode === 2 && (e.oldmode = 1);
    });
`,
    ],
    // 进度条右边的倒数和它的暂停面板去掉
    [`        <button id="clock" data-act="pause" hidden></button>\n`, ""],
    [`    r("#clock").hidden = n.mode !== 2;\n`, ""],
    [`    Xe();\n  }\n  const Qe`, `  }\n  const Qe`],
    [`\n    n.mode === 2 && n.left <= 0 && O();`, ""],
    [
      `  function Xe() {
    if (n.mode === 2) {
      const e = Math.max(0, Math.ceil(n.left / 1e3));
      r("#clock").innerHTML = d("time", 16) + e + "秒";
      r("#clock").classList.toggle("hot", e <= 10);
    }
  }
  setInterval(() => {
    const e = performance.now(),
      t = e - (F || e);
    if (((F = e), n.mode !== 2 || p !== "ask" || u.open || document.hidden || !v.paused)) return;
    const s = Math.ceil(n.left / 1e3);
    n.left = Math.max(0, n.left - t);
    s !== Math.ceil(n.left / 1e3) && (Xe(), g());
    n.left <= 0 && (N(), O());
  }, 140);
  function We() {
    if (p === "over") return G();
    V(
      "已暂停",
      \`<p>还剩 \${Math.ceil(n.left / 1e3)} 秒，已经装好 \${n.done.length} 件商品。</p><div class="pair">\${c("close", "继续购物", "primary")}</div>\`,
    );
  }
`,
      "",
    ],
    [`    pause: We,\n`, ""],
    // 结算不再有「时间到」
    [`<strong>\${e === t ? "购物清单完成！" : "本轮时间到！"}</strong>`, `<strong>购物清单完成！</strong>`],
    [`\${s ? (i === t ? "全部一次答对！" : "购物清单完成！") : "时间到，休息一下"}`, `\${i === t ? "全部一次答对！" : "购物清单完成！"}`],
    // 自动换题只看设置里的开关
    [`const Me = () => o.auto || n.mode === 2;`, `const Me = () => o.auto;`],
    [`"限时赛会自动换题"`, `"装好后自动换到下一件"`],
    // 帮助去掉限时赛
    [
      `<h3>限时赛和进度</h3><p>限时赛共 90 秒，只计算选量词的时间。打开弹窗或切到后台会暂停。进度与错题保存在当前浏览器。</p>`,
      `<h3>进度和错题</h3><p>慢慢选，不着急。进度与错题保存在当前浏览器。</p>`,
    ],
  ],
  // 绕口令擂台
  // c035 绕口令擂台：读完再评，不计时、不比快；星星按读对的句数给，双人赛句数相同算平局
  c035: [
    // 页面介绍
    ["听示范、练发音、计时闯关，", "听示范、练发音、上台闯关，"],
    // 开始键上下的小字：不写目标秒数和最快纪录
    [`\${n("timer", 17)}\${s ? "同题轮流读" : "目标 " + O() + " 秒"} </span>`, `\${n("cup", 17)}\${s ? "同题轮流读" : "读准最重要"} </span>`],
    [
      `s ? "每人一次，先比读准句数，再比用时" : t ? oe(t.stars) + (t.fast ? " 全对最快 " + S(t.fast) : " 再试一次，争取全对") : "点句子听单句，读准 4 句再拼速度"`,
      `s ? "每人一次，读准的句数多就赢" : t ? oe(t.stars) + (t.stars > 2 ? " 四句都读准了" : " 再试一次，争取全对") : "点句子听单句，练熟了再上台"`,
    ],
    // 帮助
    ["倒计时结束后开读，读完立刻点「读完了」。自己或同伴核对读对的句数。系统只计时，不自动判断发音。", "数完 3、2、1 就开始读，读完点「读完了」。自己或同伴核对读对的句数，系统不会自动判断发音。"],
    [
      "读对 1～3 句得 1 星，读对 4 句得 2 星，全对且在目标时间内读完得 3 星。每关保留最高星数与全对最快纪录。",
      "读对 1～2 句得 1 星，读对 3 句得 2 星，4 句全对得 3 星。每关保留最高星数。不用读得快，读准最重要。",
    ],
    ["读对句数多的赢。句数相同时，用时短的赢。", "读对句数多的赢，句数相同算平局。"],
    ["无法录音时可以照常计时。", "无法录音时可以照常练习。"],
    // 没有麦克风时的提示
    ["未能使用麦克风，本局只计时", "未能使用麦克风，本局不录音"],
    ["当前设备录音不可用，继续计时", "当前设备录音不可用，本局不录音"],
    ["只计时，直接开始", "不录音，直接开始"],
    // 朗读时不走表，也不会到 90 秒自动结束
    [
      `    ce = performance.now();
    I = setInterval(() => {
      if (((M = Math.floor((performance.now() - ce) / 100)), M >= Me * 10)) return qe(true);
      select("#clock").textContent = S(M);
      M > O() * 10 && select("#clock").classList.add("past");
    }, 50);
  }
  function qe(e = false) {
    d === "reading" &&
      ((M = Math.min(Me * 10, Math.max(1, Math.round((performance.now() - ce) / 100)))),
      clearInterval(I),
      (y[x] = {
        t: M,
      }),
`,
      `  }
  function qe() {
    d === "reading" &&
      ((y[x] = {}),
`,
    ],
    [`      b(true),\n      e && V("已计时 90 秒，请核对读完的句子"));`, `      b(true));`],
    [
      `<div class="timebox"><strong id="clock">\${S(M)}</strong><span>\${m ? "● 录音中" : "计时中"} · \${f ? "读准优先" : "目标 " + O() + " 秒"}</span></div>`,
      `<div class="timebox"><strong style="font-size:22px;color:#007969">开始读吧！</strong><span>\${m ? "● 录音中 · " : ""}不着急，读准最重要</span></div>`,
    ],
    [`用时 <b>\${S(M)}</b><span id="take">`, `<b>读完啦！</b><span id="take">`],
    // 星星按读对的句数给，不记最快
    [`z === 4 ? (e.t <= O() * 10 ? 3 : 2) : z ? 1 : 0`, `z > 1 ? z - 1 : z`],
    [`        stars: 0,\n        fast: 0,\n`, `        stars: 0,\n`],
    [`      z === 4 && (!t.fast || e.t < t.fast) && (t.fast = e.t);\n`, ""],
    [`f || e.stars >= 2 ?`, `f || e.stars > 2 ?`],
    [`"继续加油！", "四句全对！", "三星小擂主！"`, `"继续加油！", "就差一句啦！", "三星小擂主！"`],
    // 双人赛：交接和结算只说句数，句数相同是平局
    ["句，用时 ${S(y[0].t)}</p>", "句</p>"],
    ["o.right - E.right || E.t - o.t;", "o.right - E.right;"],
    ["句</strong>${S(pe.t)}${P(ue)}", "句</strong>${P(ue)}"],
    [
      `ie === 0 ? "句数和用时都一样，再来一局吧！" : o.right === E.right ? "读对句数相同，用时短的队伍获胜。" : "读对句数多的队伍获胜。"`,
      `ie === 0 ? "读对的句数一样多，再来一局吧！" : "读对句数多的队伍获胜。"`,
    ],
    // 单人结算
    ["句 · ${S(o.t)}</p>", "句</p>"],
    [
      `o.right === 4 ? (o.stars === 3 ? "全对最快纪录 " + S(c.best[g].fast) : "下次争取在 " + O() + " 秒内读完。") : e.tip`,
      `o.right === 4 ? "四句都读准了，真棒！" : e.tip`,
    ],
    // 用不到的秒数写法、目标秒数和时长
    [`    S = (e) => (e / 10).toFixed(1) + " 秒",\n    O = () => Math.ceil(L().lines.reduce((e, t) => e + t[1].length, 0) / 2.8) + 3,\n`, ""],
    [`((z = 0), (M = 0), !T`, `((z = 0), !T`],
    [`    z = 0,\n    M = 0,\n    w =`, `    z = 0,\n    w =`],
    [`    ce = 0,\n    D = 3,\n    ve = 0,\n    Me = 90;`, `    D = 3,\n    ve = 0;`],
  ],
  // 诗词飞花令
  // c038 诗词飞花令：双人对诗去掉每回合 30 秒的倒数，想好了再接，想不出点「让题」
  c038: [
    // 帮助
    [
      "两人共用一台设备，每回合 30 秒。答对得 1 分，超时或让题由对方得 1 分。每回合轮换，先到 3 分获胜。",
      "两人共用一台设备，轮流接诗，想好了再答。答对得 1 分，想不出就点“让题”，对方得 1 分。先到 3 分获胜。",
    ],
    // 开局前的小字与换人提示不提秒数
    ["共用一台设备，每回合 30 秒，青竹先答", "共用一台设备，想好了再接，青竹先答"],
    [`(I ? "答对了" : i === "time" ? "时间到" : "本回合让题")`, `(I ? "答对了" : "本回合让题")`],
    ["当前对局的比分会清空。计时中的回合不会暂停。", "当前对局的比分会清空。"],
    // 上方的倒数换成第几回合
    [
      `'<div id="timer">' + W("time") + '<strong id="left">30</strong> 秒</div>'`,
      `"<b>第 " + (i.round + 1) + " 回合</b>"`,
    ],
    // 不再有到点就判对方得分
    [
      `    if (m === 2 && (!t.active || Date.now() >= t.deadline)) {
      t.active && G("time");
      return;
    }
`,
      `    if (m === 2 && !t.active) return;
`,
    ],
    [`((t.deadline = Date.now() + 3e4), (t.active = true), ai()`, `((t.active = true), ai()`],
    [
      `  function Yi() {
    if (m !== 2 || !t.active) return;
    const i = Math.ceil((t.deadline - Date.now()) / 1e3);
    if (i <= 0) {
      G("time");
      return;
    }
    select("#left").textContent = i;
    select("#timer").classList.toggle("urgent", i <= 6);
  }
`,
      "",
    ],
    [
      `  setInterval(Yi, 210);
  document.addEventListener("visibilitychange", () => (document.hidden ? Z.pause() : Yi()));
`,
      `  document.addEventListener("visibilitychange", () => document.hidden && Z.pause());
`,
    ],
  ],
  // 错别字警局
  // c050 错别字警局：60 秒的「限时出警」改成不计时的「词语安检」（每次 10 个词，判断有没有错字）
  c050: [
    // 大厅按钮
    [`<button id="fast"><span data-art="clock"></span>限时出警</button`, `<button id="fast"><span data-art="shield"></span>词语安检</button`],
    // 帮助与错题档案里的说法
    [
      "<b>限时出警</b><br>在 60 秒内判断本年级词语的写法，答对越多越好。每题都会显示正确写法",
      "<b>词语安检</b><br>每次查 10 个词，看看里面有没有错字，慢慢看，不着急。每题都会显示正确写法",
    ],
    ["闯关或限时出警时答错的题", "闯关或词语安检时答错的题"],
    // 勋章「闪电警官」换成「安检专家」，还是 6 枚
    [`["闪电警官", "限时答对 10 题", s >= 10]`, `["安检专家", "安检 10 题全对", s >= 10]`],
    [`" 题　限时最高 " +`, `" 题　安检最多答对 " +`],
    [`"book", "clock", "medal"][q]`, `"book", "shield", "medal"][q]`],
    // 切到后台不用再暂停
    [
      `    document.addEventListener("visibilitychange", () => {
      document.hidden && w && !w.paused && ui();
    });
`,
      "",
    ],
    // 开始面板
    [
      `      "限时出警",
      '<div class="center"><div class="big">' +
        h("clock") +`,
      `      "词语安检",
      '<div class="center"><div class="big">' +
        h("shield") +`,
    ],
    ["' · 60 秒快查</h2>", "' · 每次查 10 个词</h2>"],
    [`"开始出警</button>"`, `"开始安检</button>"`],
    // 每次从本年级 30 个词里抽 10 个，一半写对、一半有错
    [
      `    const e = j(p(30, i * 30)),
      a = j(p(30).map((s) => s % 2 === 0));`,
      `    const e = j(p(30, i * 30)).slice(0, 10),
      a = j(p(10).map((s) => s % 2 === 0));`,
    ],
    [
      `      remain: 6e4,
      paused: false,
      deadline: performance.now() + 6e4,
      delay: 0,
`,
      `      paused: false,
`,
    ],
    // 答题面板：左上角是第几题，横条是进度；答错后点「下一题」再走，看清正确写法
    [
      `    if (i.n >= i.deck.length || i.remain <= 0) return Y();
    b(
      "限时出警 · " + X[i.g],
      '<div class="speedTop"><b id="time"></b><span id="score"></span><button id="pause" aria-label="暂停">' +
        r("pause") +
        '</button></div>`,
      `    if (i.n >= i.deck.length) return Y();
    b(
      "词语安检 · " + X[i.g],
      '<div class="speedTop"><b id="nth"></b><span id="score"></span></div>`,
    ],
    [
      `        "全对</button></div>",
    );
    select("#pause").onclick = ui;
`,
      `        '全对</button><button class="btn blue" id="more">下一题' +
        r("arrow") +
        "</button></div>",
    );
    select("#more").onclick = bi;
`,
    ],
    [
      `    bi();
    ri();
    clearInterval(P);
    P = setInterval(ri, 80);
`,
      `    bi();
`,
    ],
    [
      `    select("#feedbackFast").textContent = "第 " + (i.n + 1) + " / 30 题";
    select("#feedbackFast").className = "";
    select("#no").disabled = select("#yes").disabled = false;
  }
  function ri() {
    let i = w;
    if (!i || i.paused) return;
    const e = performance.now();
    if (((i.remain = Math.max(0, i.deadline - e)), i.remain <= 0)) return Y();
    select("#time").textContent = Math.ceil(i.remain / 1e3) + " 秒";
    select(".timeBar div").style.width = i.remain / 600 + "%";
    i.delay && e >= i.delay && ((i.delay = 0), bi());
  }
`,
      `    select("#nth").textContent = "第 " + (i.n + 1) + " / 10 题";
    select(".timeBar div").style.width = i.n * 10 + "%";
    select("#feedbackFast").textContent = "";
    select("#feedbackFast").className = "";
    select("#no").disabled = select("#yes").disabled = false;
    select("#no").hidden = select("#yes").hidden = false;
    select("#more").hidden = true;
  }
`,
    ],
    [
      `    if (!e || e.paused || e.delay) return;
    if (performance.now() >= e.deadline) return Y();
`,
      `    if (!e || e.paused) return;
`,
    ],
    [
      `    e.delay = performance.now() + (s ? 610 : 1350);
`,
      `    select(".timeBar div").style.width = e.n * 10 + "%";
    s
      ? (P = setTimeout(bi, 1100))
      : ((select("#no").hidden = select("#yes").hidden = true), (select("#more").hidden = false), select("#more").focus());
`,
    ],
    // 中途点关闭：问要不要结束，不提剩余时间；一题没答就直接关
    [
      `  function ui(i = false) {
    const e = w;
    e &&
      (e.paused || (e.remain = Math.max(0, e.deadline - performance.now())),
      (e.paused = true),
      (e.delay = 0),
      clearInterval(P),
      b(
        i === true ? "要结束出警吗？" : "出警已暂停",
        '<div class="center"><h2>剩余 ' +
          Math.ceil(e.remain / 1e3) +
          " 秒</h2><p>已答 " +`,
      `  function ui() {
    const e = w;
    e &&
      ((e.paused = true),
      clearInterval(P),
      b(
        "要结束安检吗？",
        '<div class="center"><p>已答 ' +`,
    ],
    [`"继续挑战</button></div>"`, `"继续安检</button></div>"`],
    [
      `        e.paused = false;
        e.deadline = performance.now() + e.remain;
`,
      `        e.paused = false;
`,
    ],
    ["w.paused ? Y() : ui(true);", "w.paused ? Y() : w.n ? ui() : B();"],
    ["限时出警小结", "词语安检小结"],
  ],
  // 语文知识智力快车
  c062: [
    // 设置里不再有「自由练习 / 限时 30 秒」：只有自由练习一种，右上角的按钮改成「怎么玩」
    [
      `aria-label="设置和玩法">
              <svg viewBox="0 0 24 24"><use href="#gear" /></svg>`,
      `aria-label="怎么玩">
              <b style="font: 900 1.5em/1 Arial">?</b>`,
    ],
    ['"设置和玩法",', '"怎么玩",'],
    [
      `\`<div class="row">\${["自由练习", "限时 30 秒"].map((t, e) => o("mode-" + e, t, "tab " + (e === l.mode ? "selected" : ""))).join("")}</div>
 <div class="box"><p>选出`,
      '`<div class="box"><p>选出',
    ],
    ['答错、跳过、超时或用了提示的题', '答错、跳过或用了提示的题'],
    ['点题目旁的小喇叭听题。听题和打开菜单时计时暂停。右上角', '点题目旁的小喇叭听题。右上角'],
    ['"两种模式的进度分别保存在本机浏览器。"', '"进度保存在本机浏览器。"'],
    [
      `      case "mode":
        if (l.mode === r) return S();
        l.mode !== r &&
          ((l.mode = r), (c = null), S(), A(), w(r ? "限时挑战 · 每题 30 秒" : "自由练习 · 不限时"));
        return;
`,
      '',
    ],
    // 选站面板的提示不再写是哪种玩法
    ['${l.mode ? "限时挑战" : "自由练习"} · 点站名上车', '点站名上车'],
    // 题目上方没有倒数，也没有时间到自动判错
    ['${lt() ? `<span class="clock" id="clock">${Math.ceil(s.left / 1e3)} 秒</span>` : ""}', ''],
    ['(e.pick === -2 ? "时间到" : e.pick === -1 ?', '(e.pick === -1 ?'],
    ['lt = () => l.mode && !c,', 'lt = () => false,'],
  ],
  // 必背诗词在线考试
  c065: [
    // 考试时长默认不限时，「不限时」排在最前；自己选了时长才计时
    ['n: 10,\n      time: 10,', 'n: 10,\n      time: 0,'],
    ['[5, 10, 20, 30, 0].map((n) => U("time"', '[0, 5, 10, 20, 30].map((n) => U("time"'],
    // 没选时长的卷子：考试页面不显示时钟
    [
      '<div id="clock">${p("time", 19)}<span></span></div>',
      '${i.c.time ? `<div id="clock">${p("time", 19)}<span></span></div>` : `<div style="margin-left: auto"></div>`}',
    ],
    ['if (le !== "test") return;', 'if (le !== "test" || !i.c.time) return;'],
    // 成绩单、考试记录、复制的成绩：选了时长的才写用时
    ['${d} 题　·　用时 ${re(e.time)}</div>', '${d} 题${n.time ? "　·　用时 " + re(e.time) : ""}</div>'],
    ['${De(e.end)}　用时 ${re(e.time)}</small>', '${De(e.end)}${e.c.time ? "　用时 " + re(e.time) : ""}</small>'],
    ['/${a.q.length} 题　用时 ${re(a.time)}', '/${a.q.length} 题${a.c.time ? "　用时 " + re(a.time) : ""}'],
    // 考试说明
    ['限时卷到时自动交卷，暂离也会继续计时。', '不限时的卷子，做完检查好再交。选了时长的卷子，到时间会自动交卷，暂离也会继续计时。'],
    ['大家的题目与选项顺序一致，各自开始计时。', '大家的题目与选项顺序一致，各做各的。'],
  ],
  // 古诗词趣味螺丝钉
  c078: [
    // 去掉 60 秒限时赛：顶上只留「选关」
    ['u("levels", d("list") + "选关", "cream") + u("race", d("trophy", 20) + "限时赛", "cream rush"),', 'u("levels", d("list") + "选关", "cream"),'],
    ['    race: Be,\n    startRace: Ge,\n', ''],
  ],
  // 小学考试作文实战
  c086: [
    // 「限时实战」改叫「作文实战」：练习时间默认不限时，想限时自己选
    ['列提纲、限时写作和交卷自查', '列提纲、写正文和交卷自查'],
    ['data-icon="timer">限时实战</button', 'data-icon="pen">作文实战</button'],
    ['t("timer") +\n      "限时实战</h1>"', 't("pen") +\n      "作文实战</h1>"'],
    ['mi = 30,', 'mi = 0,'],
    ['[15, 20, 30, 40, 45, 60, 0]', '[0, 15, 20, 30, 40, 45, 60]'],
    [
      '可按老师的要求调整。开始后计时，提纲和正文都能随时保存。',
      '可按老师的要求调整，不限时就慢慢写。提纲和正文都能随时保存。',
    ],
    // 没选限时：写作页面不显示时钟和暂停
    [
      `'</h2><div class="timer" role="timer">' +
        t("timer") +
        '<span id="clock"></span></div>' +
        o("pause", t("pause") + "暂停", "light") +`,
      `"</h2>" +
        (e.duration
          ? '<div class="timer" role="timer">' +
            t("timer") +
            '<span id="clock"></span></div>' +
            o("pause", t("pause") + "暂停", "light")
          : "") +`,
    ],
    // 没选限时：交卷页、导出的文字、打印稿不写用时
    [
      `"</small><small>用时 " +
        si(i) +
        "</small><small>自查 " +`,
      `(i.duration ? "</small><small>用时 " + si(i) : "") +
        "</small><small>自查 " +`,
    ],
    ['" 字　用时 " + si(i) + "　自查 "', '" 字" + (i.duration ? "　用时 " + si(i) : "") + "　自查 "'],
    [
      `" 字　　已用时 " +
        si(e) +
        "</p></section>"`,
      `" 字" +
        (e.duration ? "　　已用时 " + si(e) : "") +
        "</p></section>"`,
    ],
  ],
  // 语文消消乐
  c090: [
    // 棋盘上方不显示走着的时钟，暂停键留着（歇一会儿、重新开始）
    [
      `'</span></div><div><span class="timer">' +
      L("clock") +
      '<b id="clock">00:00</b></span>' +`,
      "'</span></div><div>' +",
    ],
    [
      `    s.timer = setInterval(() => {
      s === f && s.phase === "play" && (d("#clock").textContent = Q(s.acc + performance.now() - s.start));
    }, 160);
`,
      '',
    ],
    ['    d("#clock").textContent = Q(i.used);\n', ''],
    ['"计时已暂停"', '"歇一歇，准备好了再继续。"'],
    // 不记最快用时，只记星星
    ['[Math.max(a, o[0]), o[1] ? Math.min(i.used, o[1]) : i.used]', '[Math.max(a, o[0])]'],
    ['(r[1] ? "最快 " + Q(r[1]) : e.length + " 对卡片")', 'e.length +\n                " 对卡片"'],
    // 结算页不写用时
    ['" · " +\n          Q(i.used) +\n          (i.vs', '(i.vs'],
  ],
  // 古诗词抽背
  c091: [
    // 去掉单首计时，固定不限时
    ['(t ? t + " 秒 / 首" : "不限时") + (s ?', '(s ?'],
    ['e + " 首一轮　·　" + (s ?', 'e + " 首一轮" + (s ?'],
    [
      `        e(
          "limit",
          "单首计时",
          [0, 30, 60, 90, 120, 180, 300].map((t) => [t, t ? t + " 秒" : "不限时"]),
          a.limit,
        ) +
`,
      '',
    ],
    ['a.limit = +l("#limit").value;', 'a.limit = 0;'],
    ['        limit: a.limit,\n', '        limit: 0,\n'],
    ['全班轮过一遍再重复。计时结束会提醒，可以继续背诵。', '全班轮过一遍再重复。'],
    ['首页下方的设置可改题量、计时和课堂点名。', '首页下方的设置可以改每轮题量，也可以打开课堂点名。'],
  ],
  // 乘法机器人
  m012: [
    // 去掉 60 秒限时挑战：顶上只留闯关模式、专项练习
    ['包含乘法闯关、专项练习、限时挑战和错题重练。', '包含乘法闯关、专项练习和错题重练。'],
    [
      `</svg>专项练习</button
          ><button data-mode="rush" aria-pressed="false">
            <svg class="icon" aria-hidden="true"><use href="#bolt" /></svg>限时挑战
          </button>`,
      '</svg>专项练习</button>',
    ],
    // 挑战时才出现的「暂停挑战 / 退出挑战」一排
    [
      `          <div id="race" hidden>
            <button data-op="pause">
              <svg class="icon" aria-hidden="true"><use href="#pause" /></svg>暂停挑战</button
            ><button data-op="leave">
              <svg class="icon" aria-hidden="true"><use href="#flag" /></svg>退出挑战
            </button>
          </div>
`,
      '',
    ],
    ['    getById("race").hidden = c !== "rush";\n', ''],
    // 成绩和玩法说明
    ['" / 9 关　·　限时最高 " + o.high + " 题")', '" / 9 关")'],
    [
      `          ["bolt", "限时挑战", "60 秒内尽量多答对。答错自动进入下一题，离开页面会暂停。"],
`,
      '',
    ],
  ],
  // 抽24点
  m015: [
    // 去掉限时挑战：只剩自由练习一种，顶上的玩法切换条整条不要（难度、自选牌在牌桌上方）
    ['还能自选牌或参加限时挑战。', '还能自己选四张牌来算。'],
    ['<nav id="modes" aria-label="游戏模式"></nav>', '<div style="height: 2rem"></div>'],
    [
      `(nt(),
      (p("#modes").innerHTML =
        u("practice", l("cards", 21) + "自由练习", a ? "" : "active", "", "", 'aria-pressed="' + !a + '"') +
        u("race", l("clock", 21) + "限时挑战", a ? "active" : "", "", "", 'aria-pressed="' + !!a + '"')),
      a)`,
      '(nt(), a)',
    ],
    // 玩法说明
    [
      '<h3>自由练习和限时挑战</h3><p>自由练习里可以看提示、选难度或输入自己的牌。挑战时没有提示，算对后自动抽牌，跳过不计分。比赛结束后能看跳过的牌和解法。</p>',
      '<h3>换难度和自选牌</h3><p>牌桌左上角可以选难度，点“自选牌”能输入自己的牌。没有思路就点“提示”，想换一组就点“抽新牌”。</p>',
    ],
    ['Esc 暂停或关闭。', 'Esc 关闭窗口。'],
    // 成绩里没有限时挑战那张表
    [
      '<h3>限时挑战最高答对题数</h3><table><thead><tr><th>时长</th><th>简单</th><th>进阶</th><th>高手</th></tr></thead><tbody>${e}</tbody></table>\n',
      '\n',
    ],
  ],
  // 分数记忆翻牌
  m023: [
    // 牌桌上方不显示用时
    ['<span class="time">${u("clock")}<span id="timer">${S(e.ms)}</span></span>', ''],
    // 最佳纪录按星星、步数比，不比用时
    [
      `(e.moves < t.moves || (e.moves === t.moves && e.ms < t.ms)))) &&
      ((m.records[e.level] = {
        stars: i,
        moves: e.moves,
        ms: e.ms,`,
      `e.moves < t.moves)) &&
      ((m.records[e.level] = {
        stars: i,
        moves: e.moves,`,
    ],
    ['记忆闯关的最佳记录按星星、步数、用时依次比较。', '记忆闯关的最佳记录先比星星，星星一样再比步数。'],
    ['t.moves + " 步　" + S(t.ms)', 't.moves + " 步"'],
    // 结算页、暂停面板不写用时
    ['<div><b>${S(e.ms)}</b>用时</div>', ''],
    ['　·　用时 ${S(e.ms)}</p>', '</p>'],
    ['星星、最佳步数和用时会被清空', '星星和最佳步数会被清空'],
  ],
  // 负数大作战
  m026: [
    // 页面介绍：去掉「挑战 60 秒」
    ['闯八关、挑战60秒，练习正负数', '闯八关，练习正负数'],
    // 顶上的玩法切换只剩「冰原闯关」一项，整条收起来（选关在关卡名那里）
    ['<nav id="modes" aria-label="玩法"></nav>', '<nav id="modes" style="display: none"></nav>'],
    ['["冰原闯关", "60 秒挑战"]', '[]'],
    // 手机上标题栏原来是两行（第二行放切换），收成一行
    [
      '\n  </head>',
      '\n    <style>\n      @media (max-width: 534px), (max-width: 680px) and (min-height: 540px) {\n        :root {\n          --height: 57px;\n        }\n      }\n    </style>\n  </head>',
    ],
    // 帮助：去掉「60 秒挑战」一节
    ['\n <h3>60 秒挑战</h3><p>随机出题，确认后自动进入下一题。答对越多越好。点暂停或切到后台可以休息。</p>', ''],
  ],
  // 九九乘法口诀表
  m038: [
    // 趣味闯关：去掉「60 秒挑战」，小游戏只留「星星配对」（占满右边一栏）
    [
      `小游戏</h2><button id="quick" class="bonus fast">' +
        c("time") +
        "<span>60 秒挑战<small>最高答对 " +
        r.best +
        " 题</small></span>" +
        c("right") +
        '</button><button id="pairs"`,
      `小游戏</h2><button id="pairs" style="grid-area: 2 / 1 / -1 / -1"`,
    ],
  ],
  // 口算闯关
  m041: [
    // 页面介绍：去掉「60 秒限时赛」
    ['错题重练、60 秒限时赛。', '错题重练。'],
    // 左上角去掉「限时赛」按钮，只留「关卡」
    ['n("map", f("map") + "关卡", "nav") + n("race", f("bolt", 22) + "限时赛", "nav")', 'n("map", f("map") + "关卡", "nav")'],
    // 玩法说明：去掉限时赛一节和后面顺带提到的一句
    ['\n <h3>${f("bolt")} 限时赛</h3><p>选一个分区，在 60 秒内尽量多答题。这里没有提示，答错后自动换题。限时赛单独计分。</p>', ''],
    ['限时赛和重练中途退出会结束本轮。', '错题重练中途退出，这一轮就结束了。'],
  ],
  // 口算打地鼠
  m042: [
    // 页面介绍：去掉「限时挑战」
    ['支持加减法、表内乘除、限时挑战和错题重练。', '支持加减法、表内乘除和错题重练。'],
    // 底部中间的按钮：平时不显示，错题重练时用它回到「轻松练习」
    [
      '<button class="orange" data-a="race">\n          <img src="./images/timer.webp" alt="" /><span>限时挑战</span>',
      '<button class="orange" data-a="race" hidden>\n          <img src="./images/star.webp" alt="" /><span>轻松练习</span>',
    ],
    ['(select("[data-a=race] span").textContent = t.mode === "plain" ? "限时挑战" : "轻松练习")', '(select("[data-a=race]").hidden = t.mode === "plain")'],
    // 玩法说明：去掉限时挑战一段
    ['\n <p><strong>限时挑战</strong>　地鼠会换洞。答错会显示正确答案并换题。时间到，看看你能得几分！</p>', ''],
    // 结算：去掉「限时挑战」按钮
    ['l(e || t.mode === "again" ? "practice" : "race", e || t.mode === "again" ? "轻松练习" : "限时挑战", "pale")', '(t.mode === "again" ? l("practice", "轻松练习", "pale") : "")'],
    // 存档里没玩完的限时局不再接着玩
    ['o.round && p[o.round.id]', 'o.round && o.round.mode !== "speed" && p[o.round.id]'],
  ],
  // 口算挑战
  m043: [
    // 页面介绍：去掉「限时冲刺」
    ['小学生口算挑战，限时冲刺、定量练习、语音听题与错题重练。', '小学生口算挑战，自己选题型和题数，支持语音听题与错题重练。'],
    // 只留定量练习：默认就是它，旧存档里选过限时的也换成它，设置里不再有「限时挑战 / 定量练习」切换
    ['G = {\n      mode: 0,', 'G = {\n      mode: 1,'],
    ['e.wrong && e.best && (a = e);', 'e.wrong && e.best && ((a = e), (a.config.mode = 1));'],
    ['E(e, "mode", [o("timer", 19) + "限时挑战", o("target", 19) + "定量练习"], "modes") +\n      ', ''],
    // 答题时不显示「已用时间」，进度条只按答了几题走
    ['<div class="stat time">${o("timer", 23)}<span>${e}</span><b id="clock"></b></div>\n ', ''],
    [
      `const e = C() ? q() * 1e3 : 0,
      t = e ? e - s.elapsed : s.elapsed,
      n = F(t, !!e);
    n !== z &&
      ((l("#clock").textContent = n),
      (z = n),
      l("#clock").parentElement.classList.toggle("urgent", !!e && t <= 5e3));
    l(".progress i").style.transform = "scaleX(" + (e ? Math.max(0, t / e) : s.answers.length / q()) + ")";`,
      `l(".progress i").style.transform = "scaleX(" + s.answers.length / q() + ")";`,
    ],
    // 个人最佳只看答对几题，不比快慢，也不写用时
    ['(!r || t.hit > r.hit || (t.hit === r.hit && t.elapsed < r.elapsed))', '(!r || t.hit > r.hit)'],
    [
      '(e.mode ? "用时 " + F(t.elapsed, false) : "每分钟答对 " + Math.round((60 * t.hit) / I(e)) + " 题")',
      '(t.hit >= I(e) ? "全部答对，真棒！" : "一组 " + I(e) + " 题，争取全对！")',
    ],
    // 结算和挑战记录里去掉用时
    [' · 用时 ${F(e.elapsed, false)}</p></div>', '</p></div>'],
    ['${r} · ${e.complete ? "用时 " + F(e.elapsed, false) : "提前结束"}', '${r}${e.complete ? "" : " · 提前结束"}'],
  ],
  // 快速口算
  m044: [
    // 只留「做满几题」：名字从「20 题竞速」改成「20 题一轮」；旧存档里选的限时档不再认
    ['(t > 0 ? t + " 题竞速" :', '(t > 0 ? t + " 题一轮" :'],
    ['[10, 20, 30, -30, -60, -120].includes(t.mode)', '[10, 20, 30].includes(t.mode)'],
    // 不显示走着的时钟
    ['\n                <div id="time"></div>', ''],
    [
      `
    const e = s ? Math.ceil((s - t) / 1e3) : Math.floor(t / 1e3);
    R !== e &&
      ((R = e),
      g("#time", d("time", 22) + "<b>" + pt(e) + "</b>"),
      l("#time").classList.toggle("urgent", !!s && e <= 10));`,
      '',
    ],
    ['(a.started ? (a.mode < 0 ? "每答 10 题跑一圈" : "输入答案，按确认提交") : "输入第一个数字开始计时")', '"输入答案，按确认提交"'],
    // 个人最佳只比答对的题数，不比快慢
    ['(!c || e > c.c || (e === c.c && (i > c.accuracy || (i === c.accuracy && t < c.ms))))', '(!c || e > c.c)'],
    // 换一轮、暂停的话里不提计时
    ['换一轮会结束本轮计时，成绩不计入记录，错题仍会保留。', '换一轮的话，这一轮的成绩不计入记录，错题仍会保留。'],
    ['题<br>计时已暂停，可以放心休息。', '题<br>放心休息，回来接着做。'],
    // 选题数的面板：去掉「限时挑战」一栏
    ['"选择挑战模式"', '"一轮做几题？"'],
    [
      `"<h3>" +
        d("flag") +
        '定量竞速</h3><p>做完指定题数，看看自己用了多久。</p><div class="grades">' +`,
      `'<p>做完这一轮，小赛车就冲过终点。</p><div class="grades">' +`,
    ],
    [
      `"</div><h3>" +
        d("time") +
        '限时挑战</h3><p>争取在倒计时结束前答对更多题。</p><div class="grades">' +
        [30, 60, 120].map((t) => n("choice", t + " 秒", o.mode === -t ? "selected" : "", -t)).join("") +
        "</div>",`,
      '"</div>",',
    ],
    // 玩法说明
    ['选好年级和模式，', '选好年级和题数，'],
    [
      '首次输入或跳过开始计时。定量竞速做完一组就冲线，限时挑战每 10 题一圈。暂停或打开菜单会停止计时。',
      '每答一题，小赛车就往前开一段，做完一轮冲过终点。不用赶，慢慢算。想歇一会儿就点暂停，回来接着做。',
    ],
    // 我的成绩：去掉用时和「题/分」
    ['" 题 · 正确率 " + t.accuracy + "% · " + (t.ms / 1e3).toFixed(1) + " 秒"', '" 题 · 正确率 " + t.accuracy + "%"'],
    [
      `It(e.date) +
                    "　" +
                    e.speed +
                    " 题/分</small>`,
      `It(e.date) +
                    "</small>`,
    ],
    // 结算：大字从「每分钟答对题数」换成答对题数，四个小格是正确率、答错、跳过、连对
    ['["答对题数", e.c + "/" + e.n],\n        ', ''],
    ['["正确率", e.accuracy + "%"],', '["正确率", e.accuracy + "%"],\n        ["答错", i.filter((c) => c[1]).length],\n        ["跳过", i.filter((c) => !c[1]).length],'],
    [',\n        ["用时（秒）", (e.ms / 1e3).toFixed(1)],', ','],
    [
      `e.speed +
      ' <small>题 / 分</small></b><p>每分钟答对题数</p>`,
      `e.c +
      ' <small>/ ' +
      e.n +
      ' 题</small></b><p>答对的题数</p>`,
    ],
  ],
  // 趣味口算
  m056: [
    // 左上角去掉「60秒赛」按钮，只留选年级
    ['c("down", 15), "pill") +\n            r("race", c("time", 22) + "60秒赛", "pill goldBtn")', 'c("down", 15), "pill")'],
    // 错题本、玩法说明里去掉限时赛的话
    ['答错、用过提示或在比赛中跳过的题会收进这里。', '答错或用过提示的题会收进这里。'],
    ['每关 10 题，普通闯关不限时。', '每关 10 题。'],
    ['答错、用过提示或限时赛跳过的题会收进错题本', '答错或用过提示的题会收进错题本'],
    ['练习进度、星星和限时赛纪录保存在当前浏览器中。', '练习进度和星星保存在当前浏览器中。'],
  ],
  // 数独乐园
  m065: [
    // 棋盘右上角：走着的时钟换成「休息」按钮（还是打开「休息一下」面板，里面能重玩这一关）
    [
      'aria-label="暂停计时" id="watch">\n              <svg class="ic" aria-hidden="true"><use href="#i-clock" /></svg><time id="timer">00:00</time\n              >',
      'aria-label="休息一下" id="watch">\n              <span id="timer">休息</span>',
    ],
    ['\n    let A = aA(Math.floor(X() / 1e3));\n    i("#timer").textContent !== A && (i("#timer").textContent = A);', ''],
    ['  setInterval(YA, 500);\n', ''],
    // 休息面板和过关面板：去掉用时、最佳用时，留提示次数，加上这一关通关几次
    ['<span>用时<b>\' +\n      aA(Math.floor(X() / 1e3)) +\n      "</b></span><span>提示<b>"', '<span>提示<b>\''],
    ['次</b></span><span>最佳用时<b>" +\n      (N[M] ? aA(N[M].best) : "暂无") +\n      "</b>', '次</b></span><span>这关通过<b>" +\n      (N[M] ? N[M].count : 0) +\n      " 次</b>'],
    ['将清除本关的填写、笔记和计时。已获得的星星与最佳用时会保留。', '将清除本关的填写和笔记。已获得的星星会保留。'],
    // 玩法说明
    ['<h3>暂停、选关与重玩</h3><p>点计时器可以暂停或重新开始。', '<h3>休息、选关与重玩</h3><p>点棋盘右上角的“休息”，可以歇一会儿，也可以重玩这一关。'],
  ],
  // 数学对战
  m070: [
    // 赛制去掉「60 秒赛」，只留先得几分；旧存档里选过它的改成先得 5 分
    ['"先得 10 分", "60 秒赛"]', '"先得 10 分"]'],
    [
      '\n      Object.assign(k, e);\n  } catch {}',
      '\n      ([e.prefs, ...e.logs.map((t) => t.p)].forEach((t) => t.win > 2 && (t.win = 1)), Object.assign(k, e));\n  } catch {}',
    ],
    ['(e.win === 3 ? "累计答题 60 秒，比分高的获胜。" : "先到目标分就获胜，最多比 30 题。")', '"先到目标分就获胜，最多比 30 题。"'],
    // 玩法说明
    [
      '每题最多 15 秒，抢分赛最多 30 题，限时赛计时 60 秒。成绩相同算平局。',
      '先得到约定的分数就获胜，最多比 30 题，分数相同算平局。题目慢慢想，都不会就点“揭晓答案”。',
    ],
    // 对战画面：去掉每题 15 秒的倒数和进度条；原来放时钟的地方换成「揭晓答案」，没人答、有人不会答时用它往下走
    [`"></div><div class="lineTime"><i></i></div></section>'`, `"></div></section>'`],
    [
      `<div class="time">' +
      L("clock") +
      '<b id="time"></b></div><span>'`,
      `<button id="reveal" class="round" style="padding: 0 16px" disabled>揭晓答案</button><span>'`,
    ],
    ['m("#pause", X);', 'm("#pause", X);\n    m("#reveal", () => He());'],
    ['\n    w("#time", e.limit ? "15" : "60");', ''],
    [
      `const e = u,
      t = Math.ceil((e.limit ? e.left : e.total) / 1e3);
    t !== e.prevSec &&
      ((e.prevSec = t),
      w("#time", t),
      r(".time").classList.toggle("hurry", t < 4),
      t > 0 && t < 4 && b("tick"));
    v(".lineTime i").forEach((s) => {
      s.style.transform = "scaleX(" + Math.max(e.left / 15e3, 0) + ")";
    });`,
      'const e = u;',
    ],
    ['e.phase = "play";\n    e.left = 15e3;', 'e.phase = "play";\n    r("#reveal").disabled = false;'],
    ['e.phase = "feedback";', 'e.phase = "feedback";\n    r("#reveal").disabled = true;'],
    // 时间不再用完：有人答对、两人都答过，或者点了「揭晓答案」才揭晓
    ['const a = Math.min(s, t.left, t.limit ? 1 / 0 : t.total);', 'const a = s;'],
    ['\n      (t.left -= a),\n      t.limit || (t.total -= a),', ''],
    ['(t.left <= 0 || (!t.limit && t.total <= 0) || (t.grace !== null && t.elapsed >= t.grace))', '(t.grace !== null && t.elapsed >= t.grace)'],
    ['              ? "时间到"\n', '              ? "看看答案吧"\n'],
    ['s[0] ? "你更快！" : "时间到"', 's[0] ? "你更快！" : "还没想好"'],
    // 结果页去掉「答对用时」
    ['"</span><span>答对用时 " +\n          n.avg +\n          "</span></div>"', '"</span></div>"'],
    ['正确率按已作答的题计算，用时为答对题的平均值。', '正确率按已作答的题计算。'],
    // 解析里的「再练一次」：平时也不限时了，不用再说「这次不限时」
    ['选出正确答案，这次不限时。', '选出正确答案，慢慢想。'],
  ],
  // 数学方块大作战
  m071: [
    // 一打开就是「手动落块」：答对以后方块等着，摆好了点速降才落下，不催（「自动下落」留在设置里，要的人自己开）
    [`m.session || $e(1, false)`, `m.session || $e(1, true)`],
    // 玩法说明跟着改：默认不会自己往下掉
    [
      `选出正确答案，方块才会下落。答错可看提示重试，思考不限时。`,
      `选出正确答案，方块就能动了。答错可以看提示再试，慢慢想。`,
    ],
    [`左右拖动，轻点旋转，下划速降。`, `左右拖动，轻点旋转，摆好了往下划就落下去。`],
  ],
  // 数学飞车赛
  m072: [
    // 「单人计时」改成「单人练习」：不倒数，跑完选定的圈数（一圈答对 10 题）就到终点
    ['<button data-m="2"><i data-svg="clock"></i>单人计时</button>', '<button data-m="2"><i data-svg="flag"></i>单人练习</button>'],
    ['secs: 60,', 'laps: 1,'],
    ['"单人计时"],', '"单人练习"],'],
    ['e ? p("clock") : "VS"', 'e ? p("flag") : "VS"'],
    ['e ? p("clock") + "计时时长" : p("flag") + "获胜目标"', 'p("flag") + (e ? "练习目标" : "获胜目标")'],
    ['(e ? [30, 60, 90] : [3, 5, 8, 10])', '(e ? [1, 2, 3] : [3, 5, 8, 10])'],
    ['(e ? t + " 秒" : "先得 " + t + " 分")', '(e ? "跑完 " + t + " 圈" : "先得 " + t + " 分")'],
    ['e ? c.secs : c.points', 'e ? c.laps : c.points'],
    ['c.m === 2 ? "secs" : "points"', 'c.m === 2 ? "laps" : "points"'],
    [
      'p("clock") +\n        "单人计时</h3><p>每答对一题得 1 分，每 10 分跑完一圈。在倒计时结束前多答几题吧！</p><h3>"',
      'p("flag") +\n        "单人练习</h3><p>一个人慢慢开。每答对一题前进一格，答对 10 题跑完一圈，跑完选好的圈数就到终点。</p><h3>"',
    ],
    // 开跑以后：顶上写目标圈数，去掉倒数；答对的题数够了就结束
    ['        duration: c.secs * 1e3,\n', ''],
    ['p("clock") + \'<b id="time">\' + c.secs + " 秒</b>"', 'p("flag") + "跑完 " + c.laps + " 圈"'],
    ['    (a = select("#time")) == null || a.classList.remove("urgent");\n', ''],
    ['    var a;\n    cancelAnimationFrame(H);', '    cancelAnimationFrame(H);'],
    ['      e.end = e.now + e.duration;\n', ''],
    [
      `        if (t.m === 2) {
          const n = Math.max(0, Math.ceil((t.end - t.now) / 1e3));
          if (
            (n !== t.sec &&
              ((t.sec = n),
              (select("#time").textContent = n + " 秒"),
              n === 5 && (k("hurry"), select("#time").classList.add("urgent"))),
            n === 0)
          ) {
            $(t);
            return;
          }
        }
`,
      '',
    ],
    [
      `    if (e.m === 2 && performance.now() - e.last + e.now >= e.end) {
      $(e);
      return;
    }
`,
      '',
    ],
    ['e.m < 2 && e.points[t] >= e.goal && (e.win = t);', 'e.m < 3 && e.points[t] >= (e.m === 2 ? c.laps * 10 : e.goal) && (e.win = t);'],
    // 结算与战绩：不写秒数，也不比「多少秒答对几题」的最佳
    ['"挑战完成！",', '"到终点啦！",'],
    ['    let f = false;\n', ''],
    [
      `      const S = c.games.filter((o) => o.label === y && o.m === 2 && o.seconds === c.secs);
      e.m === 2 && e.points[0] > 0 && S.length && e.points[0] > Math.max(...S.map((o) => o.a)) && (f = true);
`,
      '',
    ],
    ['        seconds: c.secs,\n', ''],
    ['(f ? "刷新近期最佳！　" : "") + c.secs + " 秒 · 跑完 "', '"一共跑完 "'],
    ['l.seconds + " 秒"', '"跑完 " + Math.floor(l.a / 10) + " 圈"'],
    ['(l.m === 2 ? " 分" : " : " + l.b)', '(l.m === 2 ? " 题" : " : " + l.b)'],
  ],
  // 数学消消乐
  m083: [
    // 去掉「限时挑战」（60 秒）：页签、入口和玩法说明；闯关和自由练习不变
    [
      `自由练习</button
          ><button data-cmd="speed" data-tab="speed">
            <svg
              class="ic clock"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M10 2h4m-2 0v3m6 2 2-2" />
              <circle cx="12" cy="13" r="8.5" fill="#dbfffd" />
              <path d="M12 8v5l3 2" stroke="#ff714c" stroke-width="2.5" />
            </svg>
            限时挑战
          </button>`,
      `自由练习
          </button>`,
    ],
    ['    speed: () => ee(true),\n', ''],
    ['已收集的星星和最高纪录都会保留。', '已收集的星星都会保留。'],
    [
      '<h3>三种玩法</h3><p>点击关卡名称可以选关。自由练习可指定目标数。限时挑战玩 60 秒，可以暂停，不能用提示。切换玩法会结束本轮限时挑战。</p>',
      '<h3>两种玩法</h3><p>点击关卡名称可以选关。自由练习可以自己定目标数和棋盘大小。换玩法时，这一盘会留着，下次接着玩。</p>',
    ],
  ],
  // 数学找不同
  m089: [
    // 不计时：去掉右上角的时钟和暂停键（暂停只为停表，进度本来就一直存着）
    [
      `<div id="progress"></div>
          <button data-act="pause" type="button" aria-label="暂停游戏"></button>`,
      `<div id="progress"></div>`,
    ],
    [
      `(t) => v(30).filter((e) => b(t, e)).length,
    it = (t) =>
      [Math.floor(t / 6e4), Math.floor(t / 1e3) % 60].map((e) => String(e).padStart(2, "0")).join(":"),
    $ = () => s.spent + (s.start == null ? 0 : performance.now() - s.start);
  function lt() {
    const t = select("#timer");
    if (t) {
      const e = it($());
      t.textContent !== e && (t.textContent = e);
    }
  }
  function Z() {
    !s || s.start == null || ((s.spent = $()), (s.start = null), lt());
  }
  function ct() {
    !s || s.done || s.start != null || document.hidden || S || ((s.start = performance.now()), lt());
  }
  setInterval(lt, 250);
`,
      `(t) => v(30).filter((e) => b(t, e)).length;
`,
    ],
    ['      spent: 0,\n      start: null,\n', ''],
    ['    Z();\n    x();\n    clearTimeout(et);', '    x();\n    clearTimeout(et);'],
    ['S && (B(), Z());', 'S && B();'],
    ['    Mt();\n    ct();\n', '    Mt();\n'],
    ['    x();\n    Z();\n    S = t;', '    x();\n    S = t;'],
    ['    S = "";\n    ct();\n', '    S = "";\n'],
    ['document.hidden ? (x(), Z(), D.pause()) : ct();', 'document.hidden && (x(), D.pause());'],
    [
      `    const n = select("[data-act=pause]");
    n.innerHTML = p("clock") + '<time id="timer">' + it($()) + "</time>" + p(s.done ? "ok" : "pause");
    n.setAttribute("aria-label", s.done ? "本关成绩" : "暂停游戏");
`,
      '',
    ],
    // 过关只记「过了」，不记用了多久
    ['    s.done = true;\n    Z();\n', '    s.done = true;\n'],
    ['!s.mistake && !s.helped,\n      e = u.won[s.id];\n    (!e || s.spent < e) && (u.won[s.id] = Math.max(1, Math.round(s.spent)));', '!s.mistake && !s.helped;\n    u.won[s.id] = 1;'],
    // 暂停面板、Esc 键和帮助里的话
    [
      `  function jt() {
    if (s.done) {
      bt();
      return;
    }
    G(
      "pause",
      "休息一下",
      \`<div class="bigClock">\${p("clock")} \${it($())}</div><p class="center">\${K[a]} · 第 \${s.n + 1} 关</p>\${g("exit", p("play") + "继续游戏", "primary")}\`,
    );
  }
`,
      '',
    ],
    ['      case "pause":\n        return jt();\n', ''],
    ['      if (t.key === "Escape") {\n        jt();\n        return;\n      }\n', ''],
    ['点左上角的关卡号选难度。点时钟能暂停，计时没有上限。点星星查看进度和错题。', '点左上角的关卡号选难度，点星星查看进度和错题。不计时，慢慢看。'],
  ],
  // 乘法小火车
  m117: [
    // 去掉「限时挑战」（60 秒）：页签、纪录里的「限时最佳」、帮助里的那一条；键盘选答案的话并进第一条
    [
      `看图乘法</button
          ><button data-mode="rush" aria-pressed="false">
            <svg class="icon" aria-hidden="true"><use href="#clock" /></svg>限时挑战
          </button>`,
      `看图乘法
          </button>`,
    ],
    ['<div class="record"><span>已到站', '<div class="record" style="grid-template-columns:1fr 1fr"><span>已到站'],
    [' / 10</b></span><span>限时最佳<b>" +\n        r.record +\n        " 题</b></span></div>', ' / 10</b></span></div>'],
    ['选择算式中问号代表的数。每关 10 题，', '选择算式中问号代表的数，也能用键盘数字 1 到 4 按顺序选。每关 10 题，'],
    [' +\n        e("clock", "限时 60 秒，每题答一次。可以暂停，也能用键盘数字 1 到 4 按顺序选答案。")', ''],
  ],
  // 数字接龙
  m119: [
    // 去掉「60 秒限时赛」：首页按钮、选关面板、第 36 关过关后的按钮
    [' + l("race", d("trophy") + "限时赛", "cream honey");', ';'],
    ['l("race", d("trophy", 19) + "限时赛", "action amber"),', 'l("close", "继续接龙", "action green"),'],
    ['l(t === 35 ? "race" : "next", t === 35 ? "限时赛" : "下一关" + d("arrow", 18), "action green"),', '(t === 35 ? "" : l("next", "下一关" + d("arrow", 18), "action green")),'],
    ['    race: ee,\n    begin: ie,\n', ''],
  ],
  // 小学数学工具箱
  m120: [
    // 口算闯关、找规律：去掉「每题限时」，都不限时
    ['"加减乘除，限时练习"', '"加减乘除，题量自选"'],
    ['          l("每题限时", ["不限时", "10 秒", "20 秒", "30 秒"], "limit") +\n', ''],
    ['      limit: 0,\n', ''],
    ['          e.limit * 10,\n', '          0,\n'],
  ],
  // 星际数独
  m125: [
    // 不计时：去掉时钟和暂停键（进度本来就随时存着，关掉再来接着填）
    [
      `
          <div class="timer">
            <svg class="i"><use href="#watch" /></svg><time id="time">00:00</time
            ><button data-do="pause" aria-label="暂停游戏">
              <svg class="i"><use href="#pause" /></svg>
            </button>
          </div>`,
      '',
    ],
    ['<button id="difficulty" ', '<button id="difficulty" style="margin-left:auto" '],
    ['      elapsed: 0,\n', ''],
    ['    j = null,\n', ''],
    [
      `  const z = (t) => String(t).padStart(2, "0");
  function Z(t) {
    let s = Math.floor(t / 1e3),
      e = Math.floor(s / 3600);
    return (e ? z(e) + ":" : "") + z(Math.floor(s / 60) % 60) + ":" + z(s % 60);
  }
  function B() {
    if (j !== null) {
      const s = performance.now();
      n.elapsed += s - j;
      j = s;
    }
    const t = Z(n.elapsed);
    d("#time").textContent !== t && (d("#time").textContent = t);
    d(".timer").classList.toggle("hours", n.elapsed >= 36e5);
  }
  function C() {
    n && (B(), (j = null), k());
  }
  function x() {
    !W && !document.hidden && n.started && !n.done && j === null && (j = performance.now());
  }
  function ct() {
    n.started = true;
    x();
  }
`,
      `  function C() {
    n && k();
  }
  function ct() {
    n.started = true;
  }
`,
    ],
    ['    it();\n    B();\n    H();\n    k();\n    x();\n', '    it();\n    H();\n    k();\n'],
    ['      H();\n      B();\n      k();\n', '      H();\n      k();\n'],
    ['        }),\n      x());', '        }));'],
    ['  window.addEventListener("pageshow", x);\n', ''],
    ['document.hidden ? (C(), P == null || P.pause()) : x();', 'document.hidden && (C(), P == null || P.pause());'],
    ['  setInterval(() => {\n    j !== null && B();\n  }, 300);\n  setInterval(() => {\n    j !== null && k();\n  }, 6e3);\n', ''],
    ['E("note").disabled = E("hint").disabled = E("pause").disabled = n.done;', 'E("note").disabled = E("hint").disabled = n.done;'],
    [
      `  function kt() {
    n.done ||
      N(
        "pause",
        "休息一下",
        \`<div class="rest">\${$()}<h3>\${Z(n.elapsed)}</h3><p>棋盘已隐藏，计时已暂停</p><button class="primary" data-do="close">\${w("play")}继续游戏</button></div>\`,
      );
  }
`,
      '',
    ],
    ['      case "pause":\n        kt();\n        break;\n', ''],
    // 结算不写用时；战绩表改成每种棋盘、难度完成了几次
    ['        fast: null,\n', ''],
    ['    let a = !n.helped.length && (s.fast === null || n.elapsed < s.fast);\n    a && (s.fast = n.elapsed);\n', ''],
    ['${a ? " · 无提示新纪录" : ""}', ''],
    ['<span>用时<b>${Z(n.elapsed)}</b></span>', ''],
    ['<caption>无提示最快用时</caption>', '<caption>每种棋盘完成了几次</caption>'],
    ['undefined : u.fast;', 'undefined : u.wins;'],
    ['(o == null ? "—" : Z(o))', '(o ? o + " 次" : "—")'],
    // 说明里的话
    ['第一次操作后开始计时，切换棋盘和难度会保存进度。', '不计时，慢慢想。切换棋盘和难度会保存进度。'],
    ['当前填写和笔记将清空，计时重新开始。', '当前填写和笔记会清空，从头再填一遍。'],
  ],
  // 运算顺序迷宫
  m133: [
    // 去掉「60 秒限时赛」：首页按钮、36 关全过以后的按钮
    [' + r("race", c("trophy", 21) + "限时赛", "cream yellow")', ''],
    ['(u == null ? r("race", "限时赛", "pill jade") : r("go",', '(u == null ? "" : r("go",'],
    ['    race: rt,\n    begin: ct,\n', ''],
  ],
}
