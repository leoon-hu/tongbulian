"use strict";

(() => {
  const getById = (e) => document.getElementById(e),
    We = (e) => Array.from(document.querySelectorAll(e)),
    W = (e) => '<svg class="icon" aria-hidden="true"><use href="#' + e + '"/></svg>',
    G = [
      [
        "X-6 号星球",
        100,
        50,
        20,
        [
          [
            "+",
            [3, 25],
            [0, 50],
            "皮皮在[03时25分]开始上飞碟驾驶课，这节课持续[50分钟]。|下课时，星球时钟显示几时几分？",
          ],
          [
            "+",
            [7, 38],
            [0, 19],
            "小宇在[07时38分]发射了探测器，飞行[19分钟]后抵达月谷。|探测器抵达时是几时几分？",
          ],
          [
            "+",
            [4, 17, 65],
            [0, 0, 48],
            "观测站在[04时17分65秒]收到第一幅星云照片。|再过[48秒]收到第二幅，那时是几时几分几秒？",
          ],
          ["-", [9, 15], [0, 28], "星际运动会在[09时15分]开幕。小星提前[28分钟]到场。|小星是几时几分到的？"],
          [
            "=",
            [6, 37],
            [1, 22],
            "采样车在[06时37分]出发，当天[08时09分]回到基地。|采样车一共工作了几小时几分钟？",
          ],
          [
            "+",
            [11, 49, 72],
            [0, 0, 63],
            "星际快递在[11时49分72秒]进入传送门，穿越需要[63秒]。|快递出来时是几时几分几秒？",
          ],
          [
            "+",
            [19, 42],
            [0, 26],
            "飞船在[19时42分]启动，经过[26分钟]飞到太空港。|到港时，第二天的时钟显示几时几分？",
          ],
          [
            "-",
            [1, 5, 12],
            [1, 9, 35],
            "补给舱在[01时05分12秒]降落，整个航程用了[1小时9分钟35秒]。|前一天，它是几时几分几秒起飞的？",
          ],
        ],
      ],
      [
        "泡泡星",
        30,
        40,
        12,
        [
          ["+", [2, 13], [0, 22], "朵朵在[02时13分]开始吹彩虹泡泡，玩了[22分钟]。|结束时是几时几分？"],
          ["+", [5, 32], [0, 23], "泡泡巴士在[05时32分]开出，行驶[23分钟]到达海底站。|到站时是几时几分？"],
          [
            "+",
            [1, 8, 24],
            [0, 0, 16],
            "发光水母在[01时08分24秒]闪了一下，[16秒]后又闪了一下。|第二次发光是几时几分几秒？",
          ],
          ["-", [8, 4], [0, 16], "泡泡展览在[08时04分]结束，展览持续了[16分钟]。|它是几时几分开始的？"],
          [
            "=",
            [3, 29],
            [2, 19],
            "小鱼在[03时29分]游进迷宫，当天[06时08分]游出来。|小鱼在迷宫里游了几小时几分钟？",
          ],
          [
            "+",
            [6, 38, 27],
            [0, 1, 12],
            "机器人在[06时38分27秒]开始充气，[1分钟12秒]后气球装满。|装满时是几时几分几秒？",
          ],
          [
            "+",
            [11, 26],
            [1, 27],
            "海星号在[11时26分]启航，航行[1小时27分钟]后到达珍珠岛。|第二天到达时是几时几分？",
          ],
          [
            "=",
            [11, 35, 21],
            [0, 7, 15],
            "小贝在[11时35分21秒]潜入海里，第二天[00时03分06秒]浮出水面。|小贝潜水了几分钟几秒？",
          ],
        ],
      ],
      [
        "极光星",
        80,
        25,
        16,
        [
          ["+", [5, 8], [0, 25], "阿蓝在[05时08分]开始画极光，画了[25分钟]。|画完时是几时几分？"],
          ["+", [8, 18], [0, 43], "极光列车在[08时18分]进山，过了[43分钟]才出山。|出山时是几时几分？"],
          [
            "+",
            [2, 12, 55],
            [0, 0, 67],
            "第一颗流星在[02时12分55秒]划过，第二颗晚了[67秒]。|第二颗划过时是几时几分几秒？",
          ],
          [
            "-",
            [10, 2],
            [1, 15],
            "雪橇队在[10时02分]到达冰湖，途中用了[1小时15分钟]。|队伍是几时几分出发的？",
          ],
          [
            "=",
            [1, 21],
            [3, 7],
            "摄影师在[01时21分]架好相机，当天[05时03分]拍到极光。|摄影师等了几小时几分钟？",
          ],
          [
            "-",
            [7, 0, 14],
            [0, 0, 42],
            "星光塔在[07时00分14秒]亮起，提前[42秒]就响起了音乐。|音乐是几时几分几秒响起的？",
          ],
          [
            "+",
            [15, 17, 60],
            [0, 9, 55],
            "冰晶在[15时17分60秒]开始发亮，持续[9分钟55秒]后熄灭。|第二天熄灭时是几时几分几秒？",
          ],
          [
            "=",
            [14, 20],
            [2, 13],
            "阿蓝在[14时20分]开始值班，第二天[01时08分]交班。|他一共值班几小时几分钟？",
          ],
        ],
      ],
      [
        "熔岩星",
        40,
        75,
        30,
        [
          ["+", [6, 34], [0, 75], "熔岩车在[06时34分]出发，经过[75分钟]到达红岩洞。|到洞口时是几时几分？"],
          [
            "+",
            [12, 62],
            [1, 48],
            "能量炉在[12时62分]开始加热，[1小时48分钟]后加热完成。|完成时是几时几分？",
          ],
          [
            "+",
            [9, 33, 32],
            [0, 0, 56],
            "小焰在[09时33分32秒]开始收集火花，收集了[56秒]。|结束时是几时几分几秒？",
          ],
          ["-", [18, 12], [0, 65], "飞行队在[18时12分]抵达终点，比赛用时[65分钟]。|比赛是几时几分开始的？"],
          [
            "=",
            [16, 58],
            [1, 39],
            "岩浆从[16时58分]开始变暗，当天[18时22分]完全冷却。|从变暗到冷却用了几小时几分钟？",
          ],
          [
            "-",
            [24, 1, 6],
            [0, 3, 18],
            "火山站在[24时01分06秒]发出信号，提前[3分钟18秒]开始准备。|准备工作是几时几分几秒开始的？",
          ],
          [
            "+",
            [29, 68, 35],
            [0, 6, 16],
            "探险队在[29时68分35秒]进入隧道，[6分钟16秒]后走出隧道。|第二天出来时是几时几分几秒？",
          ],
          [
            "=",
            [29, 52],
            [1, 30],
            "运矿船在[29时52分]离开码头，第二天[01时07分]靠岸。|这趟航行花了几小时几分钟？",
          ],
        ],
      ],
      [
        "水晶星",
        90,
        45,
        18,
        [
          ["+", [3, 41], [0, 17], "水晶灯在[03时41分]亮起，[17分钟]后熄灭。|熄灭时是几时几分？"],
          ["-", [8, 20], [0, 68], "星球音乐会在[08时20分]结束，全程[68分钟]。|音乐会是几时几分开始的？"],
          [
            "+",
            [5, 12, 79],
            [0, 0, 83],
            "晶石在[05时12分79秒]发出蓝光，[83秒]后变成紫光。|变成紫光时是几时几分几秒？",
          ],
          [
            "-",
            [10, 0, 20],
            [0, 0, 72],
            "能量球在[10时00分20秒]充满电，充电用了[72秒]。|它是几时几分几秒开始充电的？",
          ],
          [
            "=",
            [7, 38, 73],
            [0, 14, 35],
            "小晶在[07时38分73秒]进入矿洞，当天[08时08分18秒]走出矿洞。|这次探险一共用了几分钟几秒？",
          ],
          [
            "+",
            [11, 34, 82],
            [2, 15, 44],
            "光帆船在[11时34分82秒]展开帆，[2小时15分钟44秒]后收起。|收帆时是几时几分几秒？",
          ],
          [
            "-",
            [0, 8, 12],
            [1, 19, 53],
            "水晶城在[00时08分12秒]收到贺卡，传送用了[1小时19分钟53秒]。|前一天，贺卡是几时几分几秒发出的？",
          ],
          [
            "=",
            [16, 41, 66],
            [2, 21, 51],
            "星际巡游在[16时41分66秒]开始，第二天[01时18分27秒]结束。|巡游共持续几小时几分钟几秒？",
          ],
        ],
      ],
    ],
    be = null,
    he = "orbitwatch-game-v1",
    f = ["时", "分", "秒"],
    w = ["小时", "分钟", "秒"],
    le = [0, 283, 145, 321, 107],
    D = (e) => String(e).padStart(2, "0"),
    $ = (e, t) => ((e % t) + t) % t;
  let i = {
      at: 0,
      done: [],
      missed: [],
      quiet: false,
    },
    oe = true;
  try {
    let e = JSON.parse(localStorage.getItem(he));
    e &&
      Number.isInteger(e.at) &&
      e.at >= 0 &&
      e.at < 40 &&
      ["done", "missed"].every(
        (t) => Array.isArray(e[t]) && e[t].every((s) => Number.isInteger(s) && s >= 0 && s < 40),
      ) &&
      Object.assign(i, e);
  } catch {
    oe = false;
  }
  function we() {
    try {
      localStorage.setItem(he, JSON.stringify(i));
    } catch {
      oe = false;
    }
  }
  let o,
    x = "",
    H,
    me,
    J,
    U,
    ve,
    ie = false,
    k = false,
    ee = false,
    B = false,
    R,
    F = false;
  const j = new Audio();
  j.preload = "none";
  function N() {
    j.pause();
    j.onended = null;
    getById("speak").classList.remove("reading");
    getById("speak").querySelector("span").textContent = "读题";
  }
  function I(e) {
    if ((N(), i.quiet)) return;
    const t = "audio/" + e + ".mp3";
    j.src = be ? be[t] : t;
    e[0] === "q" &&
      (getById("speak").classList.add("reading"),
      (getById("speak").querySelector("span").textContent = "暂停"),
      (j.onended = N));
    j.play().catch((s) => {
      s.name !== "AbortError" && (N(), te("未能播放，请检查浏览器声音设置"));
    });
  }
  function ke() {
    if (getById("speak").classList.contains("reading")) {
      j.paused
        ? (j.play().catch(N), (getById("speak").querySelector("span").textContent = "暂停"))
        : (j.pause(), (getById("speak").querySelector("span").textContent = "继续"));
      return;
    }
    i.quiet && ((i.quiet = false), P(), te("已开启声音"));
    I("q" + o.id);
  }
  function te(e) {
    clearTimeout(me);
    getById("message").textContent = e;
    getById("message").hidden = false;
    me = setTimeout(() => (getById("message").hidden = true), 2250);
  }
  function re(e) {
    const t = Math.floor(e / 8),
      s = e % 8,
      [l, a, r, b, h] = G[t],
      [c, u, m, p] = h[s],
      g = [b, r, a],
      L = [a * r, a, 1],
      Q = b * r * a,
      q = (y) => y.reduce((E, ae, Se) => E + ae * L[Se], 0),
      X = q(u),
      Y = q(m),
      z = X + (c === "-" ? -Y : Y),
      S = (y) => L.map((E, ae) => $(Math.floor(y / E), g[ae])),
      C = S(z).slice(0, u.length),
      A = c === "=" ? m : C,
      pe = u.map((y, E) => E).filter((y) => !(c === "=" && y === 0 && m[0] === 0)),
      Ye = pe.map((y) => (c === "=" ? A[y] : D(A[y])) + (c === "=" ? w : f)[y]).join("");
    return {
      id: e,
      w: t,
      j: s,
      name: l,
      s: a,
      m: r,
      h: b,
      op: c,
      a: u,
      d: m,
      question: p,
      caps: g,
      scales: L,
      day: Q,
      start: X,
      delta: Y,
      finish: z,
      clock: S,
      end: C,
      answer: A,
      indices: pe,
      result: Ye,
    };
  }
  function se(e) {
    return ["1 分钟", "1 小时", "1 天"]
      .map(
        (t, s) => "<span>" + t + " = <b>" + [e.s, e.m, e.h][s] + "</b> " + ["秒", "分", "时"][s] + "</span>",
      )
      .join("");
  }
  const xe = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"],
    De = [
      "M4 2 L7 0H43L46 2L39 9H11Z",
      "M47 3L50 6V40L46 44L41 39V10Z",
      "M46 46L50 50V84L47 87L41 80V51Z",
      "M4 88L11 81H39L46 88L43 90H7Z",
      "M0 50L4 46L9 51V80L3 87L0 84Z",
      "M0 6L3 3L9 10V39L4 44L0 40Z",
      "M5 45L10 40.5H40L45 45L40 49.5H10Z",
    ],
    fe = (e) =>
      "<g>" +
      De.map(
        (t, s) =>
          '<path fill="' + (xe[e].includes("abcdefg"[s]) ? "#68ffec" : "#163854") + '" d="' + t + '"/>',
      ).join("") +
      "</g>",
    Xe = (e) =>
      '<svg viewBox="0 0 114 90" aria-hidden="true">' +
      fe(Math.floor(e / 10)) +
      '<g transform="translate(64 0)">' +
      fe(e % 10) +
      "</g></svg>";
  function T(e, t) {
    const s = t.map(D).join(":");
    e.dataset.value !== s &&
      ((e.dataset.value = s),
      e.setAttribute("aria-label", s),
      e.setAttribute("role", "img"),
      (e.innerHTML = t
        .map((l, a) => '<div class="digits">' + Xe(l) + "<span>" + f[a] + "</span></div>")
        .join("<i></i>")));
  }
  function P() {
    getById("total").textContent = i.done.length;
    getById("score").setAttribute("aria-label", "我的星星，已获得 " + i.done.length + " 颗");
    getById("badge").hidden = !i.missed.length;
    getById("badge").textContent = i.missed.length;
    getById("sound").innerHTML = W(i.quiet ? "silent" : "speaker");
    getById("sound").setAttribute("aria-label", i.quiet ? "开启声音" : "关闭声音");
    getById("trail").innerHTML = Array.from(
      {
        length: 8,
      },
      (e, t) => '<i class="' + (t === o.j ? "here" : i.done.includes(o.w * 8 + t) ? "done" : "") + '"></i>',
    ).join("");
    we();
  }
  function ze(e, t) {
    const s = (e.op === "=" ? w : f)[t],
      l = e.caps[t];
    return (
      '<div class="entry"><div class="group"><button type="button" data-step="-1" data-for="' +
      t +
      '" aria-label="减少一' +
      w[t] +
      '">' +
      W("minus") +
      '</button><input type="text" id="n' +
      t +
      '" data-n="' +
      t +
      '" inputmode="numeric" enterkeyhint="' +
      (t === e.indices[e.indices.length - 1] ? "done" : "next") +
      '" maxlength="2" autocomplete="off" placeholder="--" aria-label="' +
      s +
      "，0 到 " +
      (l - 1) +
      '"><button type="button" data-step="1" data-for="' +
      t +
      '" aria-label="增加一' +
      w[t] +
      '">' +
      W("plus") +
      '</button></div><label for="n' +
      t +
      '">' +
      s +
      "</label></div>"
    );
  }
  function M(e, t = false) {
    ye();
    N();
    clearTimeout(ve);
    getById("stars").replaceChildren();
    getById("message").hidden = true;
    k = t;
    B = ie = ee = false;
    o = re(e);
    k || (i.at = e);
    const s = o;
    getById("scene").style.setProperty("--hue", le[s.w] + "deg");
    getById("name").textContent = s.name;
    getById("number").innerHTML = (k ? "重练 " : "任务 ") + D(s.j + 1) + " <small>/ 08</small>";
    getById("mission").setAttribute("aria-label", "第 " + (s.j + 1) + " 关，选择任务");
    getById("question").innerHTML = s.question
      .split("|")
      .map((l) => "<p>" + l.replace(/\[(.+?)\]/g, "<b>$1</b>") + "</p>")
      .join("");
    getById("rules").innerHTML = se(s);
    T(getById("face"), s.clock(s.start));
    getById("clock").setAttribute(
      "aria-label",
      "星球时钟 " + getById("face").dataset.value + "，打开拨钟实验室",
    );
    getById("fields").classList.toggle("triple", s.indices.length === 3);
    getById("fields").innerHTML = s.indices.map((l) => ze(s, l)).join("<i>:</i>");
    getById("send").disabled = false;
    getById("send").querySelector("span").textContent = "提交答案";
    P();
  }
  function _(e) {
    const t = +e.dataset.for,
      s = getById("n" + t),
      l = +e.dataset.step;
    s.value = D($((+s.value || 0) + l, o.caps[t]));
    s.parentNode.classList.remove("bad");
    F || I("tick");
  }
  function V() {
    clearTimeout(R);
    clearInterval(R);
  }
  getById("fields").addEventListener("pointerdown", (e) => {
    const t = e.target.closest("[data-step]");
    t &&
      (V(),
      (F = false),
      t.setPointerCapture(e.pointerId),
      (R = setTimeout(() => {
        F = true;
        _(t);
        R = setInterval(() => _(t), 120);
      }, 400)));
  });
  for (const e of ["pointerup", "pointercancel", "lostpointercapture"])
    getById("fields").addEventListener(e, V);
  getById("fields").addEventListener("focusin", (e) => {
    e.target.matches("input") && e.target.select();
  });
  getById("fields").addEventListener("focusout", (e) => {
    e.target.matches("input") && e.target.value && (e.target.value = D(+e.target.value));
  });
  function Le(e) {
    const t = We("#fields input")[o.indices.indexOf(+e.dataset.n) + 1];
    if (t) return (t.focus(), t.select(), true);
  }
  getById("fields").addEventListener("input", (e) => {
    let t = e.target;
    t.value = t.value
      .replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 65248))
      .replace(/[^0-9]/g, "")
      .slice(0, 2);
    t.parentNode.classList.remove("bad");
    t.value.length === 2 && +t.value < o.caps[+t.dataset.n] && Le(t);
  });
  getById("fields").addEventListener("keydown", (e) => {
    e.key === "Enter" && Le(e.target) && e.preventDefault();
    ["ArrowUp", "ArrowDown"].includes(e.key) &&
      e.target.matches("input") &&
      (e.preventDefault(),
      (F = false),
      _(e.target.parentNode.querySelector('[data-step="' + (e.key === "ArrowUp" ? 1 : -1) + '"]')));
  });
  function Ce(e) {
    var l;
    if ((e.preventDefault(), B || x)) return;
    const t = o;
    let s = [];
    for (let a of t.indices) {
      const r = getById("n" + a);
      if (r.value === "" || +r.value >= t.caps[a]) {
        r.focus();
        r.select();
        r.parentNode.classList.add("bad");
        te(
          r.value === ""
            ? "请填写" + w[a] + "数"
            : f[a] + "这一格只能填 0～" + (t.caps[a] - 1) + "，满 " + t.caps[a] + " 要进位",
        );
        I("retry");
        return;
      }
      +r.value !== t.answer[a] && s.push(a);
    }
    if (
      ((l = document.activeElement) != null && l.matches("input") && document.activeElement.blur(), s.length)
    ) {
      ie = true;
      i.missed.includes(t.id) || i.missed.unshift(t.id);
      s.forEach((a) => getById("n" + a).parentNode.classList.add("bad"));
      P();
      Fe(s);
      I("retry");
      return;
    }
    B = true;
    i.done.includes(t.id) || i.done.push(t.id);
    k && !ie && !ee && (i.missed = i.missed.filter((a) => a !== t.id));
    P();
    I(t.j === 7 && !k ? "land" : "correct");
    He();
    getById("send").disabled = true;
    getById("send").querySelector("span").textContent = "回答正确！";
    Ke();
  }
  getById("quiz").addEventListener("submit", Ce);
  function He() {
    getById("stars").innerHTML = Array.from(
      {
        length: 18,
      },
      (e, t) =>
        '<i style="--x:' +
        Math.cos(t * 2.4) * (22 + Math.random() * 32) +
        "vw;--y:" +
        Math.sin(t * 2.4) * (42 + Math.random() * 18) +
        "vh;--a:" +
        Math.random() * 330 +
        "deg;--delay:" +
        Math.random() * 0.17 +
        's">' +
        W("star") +
        "</i>",
    ).join("");
    ve = setTimeout(() => getById("stars").replaceChildren(), 1300);
  }
  function d(e, t, s = false) {
    return '<button class="btn ' + (s ? "primary" : "") + '" data-act="' + t + '">' + e + "</button>";
  }
  const v = (...e) => '<div class="actions">' + e.join("") + "</div>";
  function O(e, t, s, l) {
    x || (H = document.activeElement);
    V();
    clearInterval(J);
    clearInterval(U);
    getById("message").hidden = true;
    x = e;
    getById("overlay").hidden = false;
    getById("box").dataset.type = e;
    getById("title").innerHTML = W(t) + s;
    getById("content").innerHTML = l;
    getById("box").focus({
      preventScroll: true,
    });
    getById("box").scrollTop = 0;
    getById("scene").setAttribute("inert", "");
    getById("scene").setAttribute("aria-hidden", "true");
  }
  function ye() {
    clearInterval(J);
    clearInterval(U);
    V();
    getById("overlay").hidden = true;
    x = "";
    getById("scene").removeAttribute("inert");
    getById("scene").removeAttribute("aria-hidden");
    H != null &&
      H.isConnected &&
      H.tagName === "BUTTON" &&
      H.focus({
        preventScroll: true,
      });
    H = null;
  }
  function ue() {
    if (x === "choose") {
      Oe();
      return;
    }
    if (B) {
      M(k ? i.at : o.id);
      return;
    }
    ye();
  }
  const K = (e) => i.done.filter((t) => Math.floor(t / 8) === e).length;
  function Oe() {
    O(
      "map",
      "planet",
      "星球地图",
      '<p class="tip">选一颗星球，试试它的计时法。</p><div class="worlds">' +
        G.map(
          ([e, t, s, l], a) =>
            '<button data-world="' +
            a +
            '" class="' +
            (a === o.w ? "current" : "") +
            '"><i style="filter:hue-rotate(' +
            le[a] +
            'deg)">' +
            W("planet") +
            "</i><span>" +
            e +
            "<small>每分 " +
            t +
            " 秒 · 每时 " +
            s +
            " 分 · 每天 " +
            l +
            " 时</small></span><b>" +
            W("star") +
            K(a) +
            "/8</b></button>",
        ).join("") +
        "</div>",
    );
  }
  const Ne = ["初次着陆", "进位飞行", "秒针接力", "倒推时刻", "计算时长", "连续换算", "跨天飞行", "星球终站"];
  function ge(e, t) {
    O(
      t ? "choose" : "levels",
      "flag",
      G[e][0],
      '<div class="brief">' +
        se(re(e * 8)) +
        '</div><div class="levels">' +
        G[e][4]
          .map((s, l) => {
            const a = e * 8 + l;
            return (
              '<button class="' +
              (a === o.id ? "current" : "") +
              '" data-id="' +
              a +
              '"><span>' +
              D(l + 1) +
              "</span>" +
              Ne[l] +
              (i.done.includes(a) ? W("star") : "") +
              "</button>"
            );
          })
          .join("") +
        "</div>" +
        v(d("星球地图", "map"), d(K(e) < 8 ? "继续探索" : "重新挑战", "world-" + e, true)),
    );
  }
  function Ze() {
    O(
      "stats",
      "star",
      "我的星际成就",
      '<div class="reward">' +
        W("star") +
        " " +
        i.done.length +
        ' / 40</div><p>每完成一道新任务，可收集一颗星。</p><div class="stamps">' +
        G.map(
          ([e], t) =>
            '<button data-world="' +
            t +
            '" class="' +
            (K(t) === 8 ? "lit" : "") +
            '"><i style="filter:hue-rotate(' +
            le[t] +
            'deg)">' +
            W("planet") +
            "</i>" +
            e +
            "<small>" +
            K(t) +
            " / 8</small></button>",
        ).join("") +
        '</div><p class="tip">' +
        (oe ? "进度保存在当前设备的浏览器中。" : "浏览器未允许保存，关闭页面后进度可能丢失。") +
        "</p>" +
        v(d("继续游戏", "close", true)),
    );
  }
  function qe() {
    const e = i.missed.length
      ? '<p class="tip">重练时不看提示，一次答对就能移出错题本。</p><div class="mistakes">' +
        i.missed
          .map((t) => {
            const s = re(t);
            return (
              '<button data-replay="' +
              t +
              '"><b>' +
              s.name +
              " · 任务 " +
              D(s.j + 1) +
              "</b><span>重练  ›</span><small>" +
              s.question.split("|")[0].replace(/[\[\]]/g, "") +
              "</small></button>"
            );
          })
          .join("") +
        "</div>"
      : '<p class="reward">' +
        W("star") +
        "</p><p>还没有错题，继续探索吧！</p>" +
        v(d("返回游戏", "close", true));
    O("book", "notebook", "错题本", e);
  }
  function Ae() {
    const e = (t, s) => '<div class="line">' + W(t) + "<p>" + s + "</p></div>";
    O(
      "help",
      "rocket",
      "星际飞行指南",
      e(
        "planet",
        "每颗星球的计时规则都不同。先读时钟下方的换算，再看题目。时钟从零时开始，每天结束时归零。",
      ) +
        e("flag", "点击数字框输入答案，也能点按或长按加减键。每一格分别调整，满了要自己向左进位。") +
        e("lab", "点时钟进入拨钟实验室。可以试着加减时间，看看时、分、秒怎样变化。") +
        e("star", "通过 40 个任务收集 40 颗星。点任务编号可选关，点星球名称可换星球。") +
        e("notebook", "答错后可以重试。打开错题本，自己独立答对一次，就能移出那道题。") +
        v(d("明白了", "close", true)),
    );
  }
  function Me(e) {
    const t = ["1 天有 " + e.h + " 小时", "1 小时有 " + e.m + " 分钟", "1 分钟有 " + e.s + " 秒"],
      s = e.a.length - 1;
    let l =
      e.op === "+"
        ? "用开始时刻加上经过的时间。"
        : e.op === "-"
          ? "用结束时刻减去经过的时间。"
          : "用结束时刻减去开始时刻。";
    e.op === "=" && e.finish >= e.day && (l += "第二天的小时数先加 " + e.h + "，再相减。");
    let a =
      e.op === "+"
        ? "满 " + e.caps[s] + " 就往左进 1。"
        : "不够减时，向左边借 1，换成 " + e.caps[s] + " 再减。";
    return '<div class="hintline">' + l + "从" + f[s] + "这一格开始算。<br>" + t[s] + "，" + a + "</div>";
  }
  function Je() {
    ee = true;
    O(
      "hint",
      "bulb",
      "飞行提示",
      '<p class="tip">' +
        o.name +
        ' 的计时法</p><div class="brief">' +
        se(o) +
        "</div>" +
        Me(o) +
        v(d("拨钟试试", "lab"), d("我来算", "close", true)),
    );
  }
  function Fe(e) {
    const t = e[e.length - 1],
      s = o;
    O(
      "retry",
      "bulb",
      "再试一次",
      '<p>先检查一下 <b class="purple">' +
        f[t] +
        "数</b>，其他填对的数字会保留。</p>" +
        Me(s) +
        "<small>本题已记录在错题本中。</small>" +
        v(d("看解题步骤", "solution"), d("重新计算", "close", true)),
    );
  }
  function je(e) {
    const { op: t, a: s, d: l, end: a, h: r, finish: b, day: h, caps: c } = e,
      u = [];
    let m = 0;
    t === "=" &&
      b >= h &&
      u.push("跨了一天，结束时的小时数按 " + a[0] + " + " + r + " = " + (r + a[0]) + " 计算。");
    for (let p = s.length - 1; p >= 0; p--) {
      const g = f[p],
        L = c[p],
        Q = t === "+";
      let q = t === "=" ? a[p] + (p === 0 && b >= h ? r : 0) : s[p],
        X = t === "=" ? s[p] : l[p],
        Y = q + m + (Q ? X : -X),
        z = $(Y, L);
      const S = m;
      m = Math.floor(Y / L);
      let C = "";
      if (Y < 0) {
        const A = -m * L;
        C =
          (p === 0
            ? "退回前一天，加 " + L + " 小时。"
            : "向" + f[p - 1] + "位借 " + -m + "，换成 " + A + " " + g + "。") +
          "<br>" +
          q +
          (S ? " − " + -S : "") +
          " + " +
          A +
          " − " +
          X +
          " = " +
          z +
          " " +
          g;
      } else
        ((C =
          q +
          (Q ? " + " : " − ") +
          X +
          (S ? (S > 0 ? " + " : " − ") + Math.abs(S) : "") +
          " = " +
          Y +
          " " +
          g),
          m > 0 &&
            (C +=
              p === 0
                ? "，满 " + L + " 小时进入第二天，时钟显示 " + D(z) + " 时。"
                : "，满 " + L + " 进 1，换成 " + m + " " + f[p - 1] + " " + z + " " + g + "。"));
      (p === 0 && t === "=" && z === 0 && e.indices[0] !== 0) || u.push(C);
    }
    return (
      '<div class="calc">' +
      u.map((p, g) => "<div><b>" + (g + 1) + "</b><span>" + p + "</span></div>").join("") +
      "</div>"
    );
  }
  function Te() {
    ee = true;
    O(
      "solution",
      "bulb",
      "一步步计算",
      je(o) + '<p class="result">' + o.result + "</p>" + v(d("回去再算", "close", true)),
    );
  }
  function Ke() {
    const e = o,
      t = e.j === 7,
      s = K(e.w) === 8,
      l = i.done.length === 40;
    let a = "回答正确！",
      r = e.name + "　" + K(e.w) + " / 8 颗星";
    t && s && (a = "星球探索完成！");
    l && (a = "集齐 40 颗星！");
    k &&
      ((a = "重练答对啦！"),
      (r = i.missed.includes(e.id) ? "下次独立答对，就能移出错题本。" : "这道题已移出错题本。"));
    let b;
    k
      ? (b = v(d("返回闯关", "home", !i.missed.length), i.missed.length ? d("继续重练", "more", true) : ""))
      : e.id === 39
        ? (b = v(d("星球地图", "map"), d(l ? "查看成就" : "继续探索", l ? "stats" : "remaining", true)))
        : (b = v(d("星球地图", "map"), d(t ? "下一颗星球" : "下一关", "next", true)));
    O(
      "passed",
      "star",
      a,
      '<div class="finalTime"><div class="face" id="answerClock"></div></div><p class="result">' +
        (e.op === "=" ? "经过 " : "") +
        e.result +
        "</p>" +
        je(e) +
        "<small>" +
        r +
        "</small>" +
        b,
    );
    const h = e.op === "=" ? e.delta : e.finish,
      c = e.op === "=" ? 0 : e.start,
      u = getById("answerClock");
    if ((T(u, e.clock(h)), !matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      let m = 0;
      U = setInterval(() => {
        m++;
        T(u, e.clock(Math.round(c + ((h - c) * m) / 12)));
        m >= 12 && clearInterval(U);
      }, 48);
    }
  }
  let Z = 0,
    de = false;
  function Ie() {
    const e = o;
    Z = e.start;
    de = false;
    O(
      "lab",
      "lab",
      "拨钟实验室",
      '<p class="tip">' +
        e.name +
        ' · 点加减号，观察时钟的变化</p><div class="brief">' +
        se(e) +
        '</div><div class="labClock"><div class="face" id="live"></div></div><div class="controls">' +
        f
          .map(
            (t, s) =>
              '<div><button data-delta="-' +
              e.scales[s] +
              '" aria-label="减少一' +
              w[s] +
              '">' +
              W("minus") +
              '</button><button data-delta="' +
              e.scales[s] +
              '" aria-label="增加一' +
              w[s] +
              '">' +
              W("plus") +
              "</button></div>",
          )
          .join("") +
        '</div><div id="observe" aria-live="polite">试试让时钟走过下面三个时刻。</div><div class="demos"><button data-demo="0">秒进分</button><button data-demo="1">分进时</button><button data-demo="2">跨一天</button></div>' +
        v(d("重置", "reset"), d("自动走时", "auto"), d("回到题目", "close", true)),
    );
    T(getById("live"), e.clock(Z));
  }
  function ne(e) {
    clearInterval(J);
    de = e;
    getById("content").querySelector('[data-act="auto"]').textContent = e ? "暂停" : "自动走时";
    e && (J = setInterval(() => ce(1, true), 1e3));
  }
  function ce(e, t = false) {
    t || ne(false);
    const s = o,
      l = s.clock(Z),
      a = Z + e,
      r = s.clock(a);
    let b = "";
    const h = e > 0,
      c = s.scales.indexOf(Math.abs(e));
    for (let u = c; u > 0 && l[u - 1] !== r[u - 1]; u--)
      b += h
        ? s.caps[u] + " " + f[u] + " 进为 1 " + f[u - 1] + "。"
        : "向" + f[u - 1] + "位借 1，换成 " + s.caps[u] + " " + f[u] + "。";
    (a >= s.day || a < 0) && (b += h ? "进入第二天！" : "回到前一天。");
    Z = $(a, s.day);
    T(getById("live"), r);
    getById("observe").textContent =
      b ||
      (h ? "往后走 1 " : "往前拨 1 ") + w[c] + "，" + l[c] + " " + f[c] + " 变成 " + r[c] + " " + f[c] + "。";
    (!t || b) && I(b ? "carry" : "tick");
  }
  function Ee(e) {
    ne(false);
    const t = o;
    Z = [t.s - 1, t.m * t.s - 1, t.day - 1][e] - 2;
    T(getById("live"), t.clock(Z));
    getById("observe").textContent = "盯住时钟，接下来走 3 秒。";
    let s = 0;
    J = setInterval(() => {
      ce(1, true);
      ++s === 3 && clearInterval(J);
    }, 750);
  }
  function Ge(e) {
    switch ((e !== "read" && N(), e)) {
      case "sound":
        i.quiet = !i.quiet;
        P();
        i.quiet || I("tap");
        te(i.quiet ? "声音已关闭" : "声音已开启");
        break;
      case "read":
        ke();
        break;
      case "map":
        Oe();
        break;
      case "levels":
        ge(o.w, false);
        break;
      case "lab":
        Ie();
        break;
      case "auto":
        ne(!de);
        break;
      case "reset":
        Ie();
        break;
      case "help":
        Ae();
        break;
      case "hint":
        Je();
        break;
      case "solution":
        Te();
        break;
      case "stats":
        Ze();
        break;
      case "book":
        qe();
        break;
      case "close":
        ue();
        break;
      case "next":
        M(o.id + 1);
        I("jump");
        break;
      case "remaining":
        M(
          Array.from(
            {
              length: 40,
            },
            (t, s) => s,
          ).find((t) => !i.done.includes(t)) ?? 0,
        );
        I("jump");
        break;
      case "home":
        M(i.at);
        break;
      case "more":
        M(i.missed.find((t) => t !== o.id) ?? o.id, true);
        break;
      default:
        if (e.startsWith("world-")) {
          const t = +e.slice(6),
            s = Array.from(
              {
                length: 8,
              },
              (l, a) => t * 8 + a,
            ).find((l) => !i.done.includes(l));
          M(s ?? t * 8);
          I("jump");
        }
    }
    ["map", "levels", "lab", "hint", "stats", "help", "book", "solution"].includes(e) && I("tap");
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (e.target === getById("overlay")) {
      ue();
      return;
    }
    if (!t || t.disabled || (x && !getById("box").contains(t))) return;
    const s = t.dataset;
    if (s.step !== undefined) {
      (!F || e.detail === 0) && _(t);
      F = false;
      return;
    }
    s.act && Ge(s.act);
    s.world !== undefined && (ge(+s.world, true), I("tap"));
    s.id !== undefined && (M(+s.id), I("jump"));
    s.replay !== undefined && (M(+s.replay, true), I("jump"));
    s.delta !== undefined && ce(+s.delta);
    s.demo !== undefined && Ee(+s.demo);
  });
  document.addEventListener("keydown", (e) => {
    if (x) {
      if (e.key === "Escape") {
        ue();
        return;
      }
      if (e.key === "Tab") {
        const t = We("#box button:not(:disabled)"),
          s = t.indexOf(document.activeElement);
        (s < 0 || (e.shiftKey && s === 0) || (!e.shiftKey && s === t.length - 1)) &&
          (e.preventDefault(), t[e.shiftKey ? t.length - 1 : 0].focus());
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (N(), V(), x === "lab" && ne(false));
  });
  getById("scene").querySelector(".glints").innerHTML = Array.from(
    {
      length: 42,
    },
    (e, t) =>
      '<i style="left:' +
      ((t * 37 + 12) % 101) +
      "%;top:" +
      ((t * t * 43 + 11) % 79) +
      "%;--w:" +
      ((t % 3) + 1) +
      "px;--delay:-" +
      (t % 15) * 0.32 +
      's"></i>',
  ).join("");
  M(i.at);
})();
