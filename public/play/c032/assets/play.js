"use strict";

(() => {
  const [v, ue, he] = [
      [
        [
          "氵",
          "三点水",
          "三点水常和水有关，前两笔是点，最后一笔是提。",
          [
            ["河", "hé", "江河", "c2b5f06ee04a"],
            ["湖", "hú", "湖水", "bc6d876393ce"],
            ["池", "chí", "水池", "15cd3e02f56e"],
            ["波", "bō", "波浪", "e004685c3fdc"],
            ["洋", "yáng", "海洋", "2c6e53f0b286"],
          ],
        ],
        [
          "木",
          "木字旁",
          "树木的名字里常见木字旁。木在左边，最后一捺变成点。",
          [
            ["树", "shù", "树叶", "a7bb2150ca09"],
            ["桃", "táo", "桃花", "b84b8bca88a5"],
            ["松", "sōng", "松鼠", "18eaca4d3c16"],
            ["杨", "yáng", "白杨", "62652cf71cef"],
            ["柳", "liǔ", "柳树", "67842bf34bc1"],
          ],
        ],
        [
          "艹",
          "草字头",
          "草字头在字的上面，常和植物有关。",
          [
            ["花", "huā", "鲜花", "d91bea041de9"],
            ["苗", "miáo", "禾苗", "0258a8017d7d"],
            ["芽", "yá", "发芽", "85057251b29f"],
            ["荷", "hé", "荷花", "9a8dcd44b9b8"],
            ["菊", "jú", "菊花", "831b3af9a553"],
          ],
        ],
        [
          "扌",
          "提手旁",
          "提手旁常表示用手做的动作。想想招手、摇手和挥手。",
          [
            ["招", "zhāo", "招手", "1d512a5fc1ac"],
            ["摇", "yáo", "摇头", "f5ace6e49a4f"],
            ["投", "tóu", "投球", "c23ecb862691"],
            ["护", "hù", "保护", "7b62962728bf"],
            ["挥", "huī", "指挥", "7bdb0b21f257"],
          ],
        ],
        [
          "口",
          "口字旁",
          "看左边的小方口。很多口字旁的字和嘴或发声有关。",
          [
            ["吹", "chuī", "吹风", "156ef0a2f1cd"],
            ["呼", "hū", "呼吸", "b5686eb7cefd"],
            ["鸣", "míng", "鸣叫", "4021063b9d01"],
            ["嘴", "zuǐ", "嘴巴", "71639499a1e2"],
            ["吟", "yín", "吟唱", "b5fe1b4ead7c"],
          ],
        ],
        [
          "亻",
          "单人旁",
          "一撇一竖就是单人旁，常和人或人的活动有关。",
          [
            ["伴", "bàn", "伙伴", "4a9388de6f4a"],
            ["优", "yōu", "优秀", "a48e918e4c54"],
            ["伟", "wěi", "伟大", "43b1124ead9f"],
            ["停", "tíng", "停车", "5689500011f1"],
            ["健", "jiàn", "健康", "2909834670e5"],
          ],
        ],
        [
          "讠",
          "言字旁",
          "言字旁常和说话、文字有关。注意第二笔是横折提。",
          [
            ["诗", "shī", "古诗", "61971992034d"],
            ["读", "dú", "读书", "c8c0f28f8efa"],
            ["谈", "tán", "交谈", "c4b4dfb338b8"],
            ["评", "píng", "评价", "b0f7b650f312"],
            ["议", "yì", "商议", "af745e646201"],
          ],
        ],
        [
          "日",
          "日字旁",
          "日字旁常和阳光、时间有关。看清里面有一横。",
          [
            ["晴", "qíng", "晴天", "5ad5d85664b8"],
            ["晒", "shài", "晒干", "6fc2eeea1081"],
            ["暖", "nuǎn", "温暖", "6f19c9be25c3"],
            ["晓", "xiǎo", "拂晓", "32c855564cbd"],
            ["旷", "kuàng", "旷野", "573807fdb9f5"],
          ],
        ],
        [
          "宀",
          "宝盖头",
          "宝盖头就像屋顶。先写一点，再写点和横钩。",
          [
            ["字", "zì", "汉字", "e5c5c7341a7c"],
            ["室", "shì", "教室", "d1b89acef118"],
            ["宅", "zhái", "住宅", "d74735d11c5b"],
            ["守", "shǒu", "守护", "f4ed796e300c"],
            ["寒", "hán", "寒冷", "c1c6c8589fbe"],
          ],
        ],
        [
          "月",
          "月字旁",
          "这里的月字旁在左边。肚子、手腕和腮帮子都和身体有关。",
          [
            ["肚", "dù", "肚皮", "b8bc7ac43e2c"],
            ["胆", "dǎn", "胆子", "e072a5bca0ca"],
            ["腕", "wàn", "手腕", "4a4412883585"],
            ["腮", "sāi", "腮红", "98a5ab6a78f2"],
            ["腊", "là", "腊月", "996974f49445"],
          ],
        ],
        [
          "忄",
          "竖心旁",
          "竖心旁常和心情、想法有关。写完两点，最后写竖。",
          [
            ["惊", "jīng", "惊喜", "e18c102b5d8c"],
            ["忧", "yōu", "忧愁", "365f32617059"],
            ["悦", "yuè", "喜悦", "503c9b6023e0"],
            ["怀", "huái", "怀抱", "4453065fd48d"],
            ["惯", "guàn", "习惯", "23a2e1e4299d"],
          ],
        ],
        [
          "⻊",
          "足字旁",
          "足字旁常和脚、走路有关。看清左边上面的小口和下面的竖、提。",
          [
            ["跑", "pǎo", "跑步", "c592c569bb83"],
            ["跳", "tiào", "跳绳", "40bb10a046b9"],
            ["路", "lù", "道路", "106e181e7127"],
            ["距", "jù", "距离", "215bf5795aa4"],
            ["踪", "zōng", "跟踪", "eba3f42c1186"],
          ],
        ],
        [
          "雨",
          "雨字头",
          "雨字头常出现在描写天气和自然现象的字里。",
          [
            ["雪", "xuě", "雪花", "bae88bfcc8bc"],
            ["雷", "léi", "雷雨", "97e0c10d1e27"],
            ["霜", "shuāng", "秋霜", "c8e0012a7ab6"],
            ["震", "zhèn", "地震", "be94fb6f3fd0"],
            ["霞", "xiá", "晚霞", "bc46451f01a1"],
          ],
        ],
        [
          "火",
          "火字旁",
          "火字旁常和火、热、光有关。火在左边时，最后一捺变成点。",
          [
            ["灯", "dēng", "灯光", "176d24797360"],
            ["烁", "shuò", "闪烁", "e5b05a11bafe"],
            ["燃", "rán", "燃烧", "b49280aec026"],
            ["煤", "méi", "煤炭", "52ab162a43c6"],
            ["熄", "xī", "熄灭", "f24ee4bd5a6e"],
          ],
        ],
        [
          "虫",
          "虫字旁",
          "虫字旁常出现在小动物的名字里。彩虹的虹也有虫字旁。",
          [
            ["蛙", "wā", "青蛙", "0dd04de9233c"],
            ["蚊", "wén", "蚊子", "af9562bd4628"],
            ["蝶", "dié", "蝴蝶", "6b13399052df"],
            ["虹", "hóng", "彩虹", "e1eb7a41def8"],
            ["蚁", "yǐ", "蚂蚁", "4ca1a928a323"],
          ],
        ],
        [
          "土",
          "提土旁",
          "提土旁常和土地、建筑有关，第三笔是向右上方的提。",
          [
            ["城", "chéng", "城市", "9d4ba6e74114"],
            ["坡", "pō", "山坡", "b6b7ad398e07"],
            ["墙", "qiáng", "围墙", "749eb7e1233e"],
            ["堤", "dī", "河堤", "1fc82b67d2a0"],
            ["址", "zhǐ", "地址", "c069b7993397"],
          ],
        ],
        [
          "纟",
          "绞丝旁",
          "绞丝旁像弯曲的丝线，常和丝线或织物有关。",
          [
            ["红", "hóng", "红旗", "fdccf74abdad"],
            ["细", "xì", "细雨", "913299662e78"],
            ["绳", "shéng", "绳子", "de047ce2e271"],
            ["纹", "wén", "波纹", "25d401d56c6d"],
            ["绘", "huì", "绘画", "58121c0253e2"],
          ],
        ],
        [
          "钅",
          "金字旁",
          "金字旁常和金属、金属做的工具有关，最后一笔是竖提。",
          [
            ["针", "zhēn", "针线", "1c59ed0b03f7"],
            ["钢", "gāng", "钢铁", "db5fcaae6f7c"],
            ["铜", "tóng", "铜铃", "4463c1c25ce7"],
            ["镜", "jìng", "镜子", "d2de6ac0ceb9"],
            ["锄", "chú", "锄头", "9f8555f0b737"],
          ],
        ],
        [
          "心",
          "心字底",
          "心字底在下面，常和感受、想法有关。找找卧钩和三个点。",
          [
            ["忘", "wàng", "忘记", "03a47ed892e6"],
            ["愿", "yuàn", "愿望", "700a0b109ab2"],
            ["感", "gǎn", "感动", "745bcd28cc41"],
            ["忠", "zhōng", "忠心", "2b907bf858ae"],
            ["态", "tài", "形态", "6989f9054f26"],
          ],
        ],
        [
          "⺮",
          "竹字头",
          "竹字头左右两部分很像，每部分都是撇、横、点。",
          [
            ["笛", "dí", "笛子", "6eebfa6e9845"],
            ["箱", "xiāng", "箱子", "03131b04e168"],
            ["筷", "kuài", "筷子", "6767cf82a05e"],
            ["笋", "sǔn", "竹笋", "0bf01907156a"],
            ["签", "qiān", "签字", "d117de57f322"],
          ],
        ],
        [
          "广",
          "广字头",
          "广字头从上面和左边包住里面的部分，先写点，再写横和撇。",
          [
            ["床", "chuáng", "木床", "675d16e7cf54"],
            ["店", "diàn", "商店", "822841494cab"],
            ["庭", "tíng", "家庭", "8956d380e3ff"],
            ["序", "xù", "顺序", "95bfd017342a"],
            ["庆", "qìng", "庆祝", "0f09af68ed2d"],
          ],
        ],
        [
          "鸟",
          "鸟字旁",
          "这一组的鸟字旁都在右边。读一读，它们都是鸟的名字。",
          [
            ["鸭", "yā", "烤鸭", "0beaa6c2ed5e"],
            ["鸽", "gē", "鸽子", "0d408872d01a"],
            ["鹃", "juān", "杜鹃", "3ab2a07fe62b"],
            ["鸥", "ōu", "海鸥", "b5622b03e089"],
            ["鹊", "què", "喜鹊", "ba02ddbc020f"],
          ],
        ],
        [
          "彳",
          "双人旁",
          "双人旁有两撇一竖，比单人旁多一撇。",
          [
            ["径", "jìng", "小径", "078b0c3092bb"],
            ["待", "dài", "等待", "6d85bfb3a456"],
            ["徐", "xú", "徐缓", "cd5ee6d587cc"],
            ["德", "dé", "品德", "58c05eb31322"],
            ["律", "lǜ", "纪律", "0256b1e16e38"],
          ],
        ],
        [
          "辶",
          "走之",
          "走之常和行走、移动有关。这些字先写里面，最后写走之。",
          [
            ["连", "lián", "连忙", "07141efe2547"],
            ["达", "dá", "到达", "6137d8afcfc6"],
            ["选", "xuǎn", "选择", "00da949352c3"],
            ["适", "shì", "合适", "91f2a214b97c"],
            ["途", "tú", "旅途", "0f456164a58d"],
          ],
        ],
      ],
      ["6e5d29377fc5", "5daa757a685f", "ed36befef8b9", "6791584c73a3", "4d0be2972866", "bb9d9e82bfec"],
      [
        "98 69 282 787",
        "22 59 402 874",
        "123 22 762 374",
        "38 36 423 905",
        "66 279 370 425",
        "26 88 390 816",
        "16 59 429 771",
        "72 153 312 637",
        "125 22 786 438",
        "37 122 410 780",
        "40 61 374 881",
        "37 145 433 693",
        "101 81 826 539",
        "75 71 450 781",
        "41 86 444 713",
        "34 142 356 658",
        "88 81 415 810",
        "43 30 509 854",
        "105 529 884 414",
        "122 39 791 393",
        "13 9 802 936",
        "318 29 642 934",
        "8 65 411 895",
        "56 98 901 875",
      ],
    ],
    z = (e) => "./" + e,
    select = (e) => document.querySelector(e),
    E = (e) => Array.from(document.querySelectorAll(e)),
    ee = new Map();
  v.forEach(([e, t, n, s], r) =>
    s.forEach(([m, c, l, b]) =>
      ee.set(m, {
        i: r,
        ch: m,
        py: c,
        word: l,
        file: b,
      }),
    ),
  );
  const h = (e) => ee.get(e),
    p = (e) => v[e][1],
    w = (e) => v[e][3].map((t) => t[0]),
    me = {
      grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      down: "M5 9l7 7 7-7",
      left: "M15 5l-7 7 7 7",
      right: "M9 5l7 7-7 7",
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      hint: "M9 21h6m-6-4c0-4-4-4-4-9A7 7 0 0 1 19 8c0 5-4 5-4 9zM12 17v-6M10 9l2 2 2-2",
      book: "M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1Zm10 1v15",
      mist: "M6 3h13a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM2 8h4m-4 8h4m4-7 6 6m0-6-6 6",
      reset: "M4 4v6h6M4 10a8.1 8.1 0 1 1 1 7",
      close: "M6 6l12 12M18 6 6 18",
      check: "M4 12l5 5L20 6",
      arrow: "M4 12h16m-6-6 6 6-6 6",
    },
    d = (e, t = 22) =>
      `<svg width="${t}" height="${t}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="${me[e]}"/></svg>`,
    te = (e = true) => `<svg class="star ${e ? "" : "off"}" aria-hidden="true"><use href="#star"/></svg>`,
    G = (e) => `<div class="marks" aria-label="${e}颗星">${[1, 2, 3].map((t) => te(t <= e)).join("")}</div>`,
    o = (e, t, n = "", s = "", r = "") =>
      `<button data-a="${e}" data-v="${s}" class="${n}" ${r}>${t}</button>`,
    A = {},
    Z = {};
  window.loongShape = (e) => Object.assign(A, e);
  function ne(e, t) {
    if (!A[e]) return t ? v[h(e).i][0] : e;
    const [n, s] = A[e];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${t ? he[h(e).i] : "0 0 1024 1024"}" aria-hidden="true"><g fill="currentColor" transform="translate(0 900) scale(1 -1)"><path class="root" d="${n}"/>${t ? "" : '<path d="' + s + '"/>'}</g></svg>`;
  }
  function fe(e) {
    const t = Math.floor(e / 4);
    if (A[w(e)[0]] || Z[t]) return;
    const n = document.createElement("script");
    Z[t] = 1;
    n.src = z("glyphs/" + ue[t] + ".js");
    n.onload = () => {
      E("[data-g]").forEach((s) => {
        A[s.dataset.g] && (s.innerHTML = ne(s.dataset.g, s.classList.contains("rad")));
      });
      n.remove();
    };
    n.onerror = () => {
      Z[t] = 0;
      n.remove();
      N("字形未载入，暂用系统字体");
    };
    document.head.appendChild(n);
  }
  function B(e, t = false, n = false) {
    A[e] || fe(h(e).i);
    return `<span class="${n ? "rad" : "han"}${t ? " hi" : ""}" data-g="${e}" aria-label="${n ? p(h(e).i) : e}">${ne(e, n)}</span>`;
  }
  const k = (e) => B(w(e)[0], false, true),
    se = "tbl.loong.24.v1",
    i = {
      i: 0,
      sound: true,
      stars: {},
      miss: {},
      saved: {},
      pinyin: true,
    };
  let Q = true;
  try {
    const e = JSON.parse(localStorage.getItem(se));
    e && v[e.i] && Object.assign(i, e);
  } catch {
    Q = false;
  }
  function T() {
    try {
      localStorage.setItem(se, JSON.stringify(i));
    } catch {
      Q = false;
    }
  }
  let q;
  function N(e, t = 2e3) {
    clearTimeout(q);
    select("#toast").classList.add("show");
    select("#toast").textContent = e;
    q = setTimeout(() => select("#toast").classList.remove("show"), t);
  }
  const F = select("#speech"),
    L = select("#fx");
  let C = "",
    U,
    ie;
  function f() {
    F.pause();
    C = "";
    E(".playing").forEach((e) => e.classList.remove("playing"));
  }
  F.onended = f;
  function pe(e) {
    if (C === e) {
      f();
      return;
    }
    f();
    L.pause();
    const t = h(e);
    C = e;
    E("[data-a=say]")
      .filter((n) => n.dataset.v === e)
      .forEach((n) => n.classList.add("playing"));
    select("#layer").hidden && N(e + "　" + t.py + "　" + t.word);
    F.src = z("audio/" + t.file + ".mp3");
    F.play().catch((n) => {
      n.name !== "AbortError" && C === e && (f(), N("请再点一次播放"));
    });
  }
  function S(e) {
    i.sound && ((L.src = z("audio/" + e + ".mp3")), (L.volume = 0.44), L.play().catch(() => {}));
  }
  const M = (e) => {
    let t = e.slice();
    for (let n = t.length - 1; n > 0; n--) {
      let s = Math.floor(Math.random() * (n + 1));
      [t[n], t[s]] = [t[s], t[n]];
    }
    return t;
  };
  function ae(e, t = false) {
    const n = w(e),
      s = t ? M(n) : n,
      r = Array.from(
        {
          length: 4,
        },
        (c, l) => e - (e % 4) + l,
      )
        .filter((c) => c !== e)
        .map((c) => M(w(c))),
      m = s.slice(1).map((c, l) => M([c, ...r.map((b) => b[l])]));
    !e && !t && (m[0] = ["松", "湖", "花", "招"]);
    return {
      chain: s,
      rows: m,
      n: 0,
      score: 0,
      bad: [],
      help: false,
    };
  }
  const u = () => (i.saved[i.i] ??= ae(i.i)),
    ye = () => u().chain[u().n + 1],
    K = (e) => (e.score === 40 ? 3 : e.score >= 30 ? 2 : 1);
  let g = false,
    R = null,
    I = null;
  function H() {
    select("#picker").innerHTML = d("grid", 22) + "第 " + (i.i + 1) + " 关" + d("down", 16);
    const e = select("#audioButton");
    e.innerHTML = d(i.sound ? "sound" : "mute", 24);
    e.title = i.sound ? "关闭游戏音效" : "打开游戏音效";
    e.setAttribute("aria-label", e.title);
    e.setAttribute("aria-pressed", i.sound);
    const t = Object.keys(i.miss).length;
    select("#nav").innerHTML =
      o("study", d("book") + "偏旁图鉴", "jade", i.i) +
      o("mist", d("mist") + "错字本" + (t ? ' <span class="badge">' + t + "</span>" : ""), "jade") +
      o("restart", d("reset") + "重新接龙", "jade");
  }
  function P() {
    const e = u();
    if ((clearTimeout(U), e.n === 4)) return O("接龙成功！得了 " + e.score + " 分", "win");
    if (e.help) return O(v[i.i][2], "hint");
    O("找出带有<strong>" + k(i.i) + p(i.i) + "</strong>的字");
  }
  function O(e, t = "", n = 0) {
    clearTimeout(U);
    const s = select("#talk");
    s.className = t;
    s.innerHTML = t === "hint" || t === "warn" ? '<span class="comment">' + e + "</span>" : e;
    n && (U = setTimeout(P, n));
  }
  function W() {
    let e = u();
    select("#score").textContent = e.score;
    select("#count").innerHTML =
      `<span>已接 ${e.n} / 4</span><span class="progress">${[1, 2, 3, 4].map((t) => '<i class="' + (t <= e.n ? "on" : "") + '"></i>').join("")}</span>`;
    select("#hint").innerHTML = e.n === 4 ? "看成绩" : d("hint", 20) + "提示";
    select("#hint").disabled = g;
  }
  function oe(e = false) {
    let t = u();
    select("#chain").innerHTML = t.chain
      .map((n, s) =>
        s <= t.n
          ? o(
              "say",
              B(n, true) + '<span class="sound">' + d("sound", 18) + "</span>",
              "pearl filled" + (e && s === t.n ? " new" : ""),
              n,
              'aria-label="点读' + n + "，" + h(n).word + '"',
            )
          : `<div class="pearl ${s === t.n + 1 ? "current" : "empty"}" aria-label="待接第${s}个字">${s === t.n + 1 ? "?" : ""}</div>`,
      )
      .join("");
  }
  function re(e, t = false, n = false, s = "pick") {
    return o(
      s,
      (i.pinyin ? '<span class="pinyin">' + h(e).py + "</span>" : "") +
        B(e, n || t) +
        (t ? "<s>" + d("close", 18) + "</s>" : ""),
      "tile" + (t ? " bad" : ""),
      e,
      'aria-label="' + e + '" ' + (t ? "disabled" : ""),
    );
  }
  function J() {
    const e = u();
    select("#tiles").className = e.n === 4 ? "cleared" : "";
    select("#tiles").innerHTML =
      e.n === 4
        ? `<div class="complete">${G(K(e))}<h3>${p(i.i)}接龙成功！</h3>${o("next", (i.i === 23 ? "闯关总览" : "下一关") + d("arrow", 18), "gold")}</div>`
        : e.rows[e.n].map((t) => re(t, e.bad.includes(t), e.help)).join("");
  }
  function ce() {
    H();
    W();
    oe();
    P();
    J();
    T();
  }
  function D(e, t = false) {
    Y();
    f();
    clearTimeout(ie);
    g = false;
    i.i = e;
    t && (i.saved[e] = ae(e, true));
    ce();
    window.scrollTo(0, 0);
  }
  function j(e, t = false) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let { left: n, top: s, width: r, height: m } = e.getBoundingClientRect();
    for (let c = 0; c < (t ? 30 : 11); c++) {
      const l = document.createElement("i"),
        b = c * 2.4,
        X = (t ? 195 : 90) * (0.55 + Math.random());
      l.className = "burst";
      l.style.cssText = `left:${n + r / 2}px;top:${s + m / 2}px;--x:${Math.cos(b) * X}px;--y:${Math.sin(b) * X - 48}px;--c:${["#ffb321", "#26c392", "#fb7750", "#fff476"][c % 4]};`;
      document.body.appendChild(l);
      setTimeout(() => l.remove(), 1e3);
    }
  }
  function ve(e, t) {
    const n = u(),
      s = ye();
    if (g || !s || n.bad.includes(e) || !n.rows[n.n].includes(e)) return;
    if ((f(), e !== s)) {
      n.bad.push(e);
      i.miss[s] = e;
      T();
      H();
      t.classList.add("bad");
      t.disabled = true;
      t.querySelector(".han").classList.add("hi");
      t.insertAdjacentHTML("beforeend", "<s>" + d("close", 19) + "</s>");
      O("“<b>" + e + "</b>”是" + p(h(e).i) + "，再找找" + p(i.i) + "。", "warn", 3e3);
      S("retry");
      return;
    }
    g = true;
    const r = !n.help && n.bad.length === 0,
      m = r ? 10 : 5;
    r && delete i.miss[e];
    n.score += m;
    n.n++;
    n.help = false;
    n.bad = [];
    const c = n.n === 4;
    c && (i.stars[i.i] = Math.max(i.stars[i.i] || 0, K(n)));
    T();
    H();
    W();
    oe(true);
    E("#tiles button").forEach((b) => (b.disabled = true));
    t.classList.add("good");
    t.querySelector(".han").classList.add("hi");
    t.insertAdjacentHTML("beforeend", "<s>" + d("check", 20) + "</s>");
    const l = select(".buddy");
    l.classList.remove("happy");
    l.offsetWidth;
    l.classList.add("happy");
    O("接对啦！<strong>" + h(e).word + "</strong> +" + m, "win");
    j(select(".new"));
    S(c ? "crown" : "star");
    ie = setTimeout(
      () => {
        g = false;
        J();
        W();
        P();
        c && select("#layer").hidden && V(true);
      },
      c ? 980 : 780,
    );
  }
  function be() {
    if (g) return;
    const e = u();
    if (e.n === 4) {
      V();
      return;
    }
    if (e.help) {
      de(i.i);
      return;
    }
    e.help = true;
    T();
    P();
    J();
    S("tap");
  }
  function y(e, t, n = "") {
    const s = select("#modal");
    select("#layer").hidden && (R = document.activeElement);
    f();
    select("#layer").hidden = false;
    document.body.classList.add("lock");
    s.innerHTML =
      `<div class="heading"><h2 id="label">${e}</h2>${o("close", d("close", 23), "close", "", 'aria-label="关闭"')}</div>` +
      t;
    s.className = n;
    s.scrollTop = 0;
    select("#modal .close").focus({
      preventScroll: true,
    });
  }
  function Y() {
    select("#layer").hidden ||
      (f(),
      document.body.classList.remove("lock"),
      (select("#layer").hidden = true),
      (select("#modal").innerHTML = ""),
      R != null &&
        R.isConnected &&
        R.focus({
          preventScroll: true,
        }));
  }
  function $() {
    y(
      "怎么玩",
      `<p><b>1. 看偏旁</b>　从龙身上的第一个字开始，看看橙色的是哪部分。</p>
 <p><b>2. 选字接龙</b>　在四张卡中选一个带有指定偏旁的字，接满四个字就过关。点龙身上的字能听到组词。</p>
 <p><b>3. 收集星星</b>　一次答对得 10 分。用过提示或答错后再接对，得 5 分。满分 40 分得三星，30 分以上得两星，其他得一星。</p>
 <p><b>4. 错字重练</b>　没找到的字会记入错字本。独立答对就能移出。关卡进度只保存在本机浏览器。</p>
 <p class="muted">右上角喇叭控制游戏音效，手动点读始终可用。</p>
 <div class="actions">${o("pin", i.pinyin ? "隐藏拼音" : "显示拼音", "cream")}${o("close", "知道了", "jade")}</div><div class="copyright">${o("license", "字形授权说明", "link")}</div>`,
    );
  }
  function _() {
    const e = Object.keys(i.stars).length,
      t = Object.values(i.stars).reduce((n, s) => n + s, 0);
    y(
      "选择关卡",
      `<p class="note">${e === 24 ? "全部通关！" : "已通过 " + e + " / 24 关"}　共获得 ${t} / 72 颗星</p>
 <div class="map">${v.map((n, s) => o("level", "<small>第 " + (s + 1) + " 关</small><div>" + k(s) + n[1] + "</div>" + G(i.stars[s] || 0), "level" + (i.i === s ? " on" : ""), s)).join("")}</div>`,
      "wide",
    );
  }
  function ge() {
    if ((!u().n && !u().bad.length && !u().help) || u().n === 4) {
      D(i.i, true);
      return;
    }
    y(
      "重新接龙？",
      `<p>本关会重新排字并从 0 分开始。已获得的星星和错字本都会保留。</p><div class="actions">${o("close", "继续玩", "cream")}${o("again", "重新开始", "jade")}</div>`,
    );
  }
  function x(e) {
    const t = h(e);
    return o(
      "say",
      '<span class="pinyin">' + t.py + "</span>" + B(e, true) + "<span>" + t.word + "</span>",
      "thumb",
      e,
      'aria-label="听组词，' + t.word + "的" + e + '"',
    );
  }
  function de(e) {
    y(
      "偏旁图鉴　" + (e + 1) + " / 24",
      `<div class="guide">${k(e)}<b>${p(e)}</b>${o("level", "去接龙", "jade", e)}</div>
 <p class="muted">${v[e][2]}</p><div class="study">${w(e).map(x).join("")}</div>
 <p class="note">${d("sound", 18)} 点一下字卡，听一听它的读音和组词。</p>
 <div class="actions">${o("study", d("left", 16) + "上一个", "cream", (e + 23) % 24)}${o("study", "下一个" + d("right", 16), "jade", (e + 1) % 24)}</div>`,
    );
  }
  function V(e = false) {
    const t = u();
    y(
      "第 " + (i.i + 1) + " 关 · " + p(i.i),
      `<div class="result">${G(K(t))}<h3>${t.score === 40 ? "太棒了，全部一次接对！" : "接龙成功！"}</h3><p>本关得分 <strong>${t.score}</strong> / 40</p></div>
 <div class="study">${t.chain.map(x).join("")}</div><div class="tip">${k(i.i)}<span>${v[i.i][2]}</span></div>
 <p class="muted">点字卡可以听组词。${Object.keys(i.miss).length ? "错字本里还有 " + Object.keys(i.miss).length + " 个字可以重练。" : ""}</p>
 <div class="actions">${o("again", d("reset", 17) + "再玩一次", "cream")}${o("next", (i.i === 23 ? "闯关总览" : "下一关") + d("arrow", 18), "gold")}</div>`,
    );
    e && j(select(".result .marks"), true);
  }
  function le() {
    const e = Object.entries(i.miss).reverse();
    if (!e.length) {
      y(
        "错字本",
        `<div class="empty">${te()}<h3>错字本是空的</h3><p>游戏中没接对的字会记在这里。独立答对后，它就会从错字本里移出。</p>${o("close", "继续接龙", "jade")}</div>`,
      );
      return;
    }
    y(
      "错字本 · " + e.length + " 字",
      `<p class="muted">左边是要找的字，右边是上次选的字。点字卡听组词。</p>${o("review", "开始重练" + d("arrow", 17), "jade", e[0][0])}${e.map(([t, n]) => `<div class="pair">${x(t)}<span>和</span>${x(n)}${o("review", "重练", "", t)}</div>`).join("")}`,
    );
  }
  function Ee(e) {
    if (!i.miss[e]) {
      le();
      return;
    }
    const t = h(e).i;
    I = {
      goal: e,
      bad: [],
      done: false,
    };
    const n = M([
      e,
      ...[1, 2, 3].map((s) => {
        const r = t - (t % 4) + ((t + s) % 4);
        return h(i.miss[e]).i === r ? i.miss[e] : M(w(r))[0];
      }),
    ]);
    y(
      "错字重练",
      `<div class="tip">${k(t)}<b>找出带有“${p(t)}”的字</b></div>
 <div class="practice">${n.map((s) => re(s, false, false, "try")).join("")}</div>
 <p class="note" id="feedback">一次选对就能移出错字本。</p>
 <div class="actions" id="retryActions">${o("mist", "返回错字本", "cream")}</div>`,
    );
  }
  function Te(e, t) {
    if (I.done) return;
    const n = I.goal;
    t.disabled = true;
    t.querySelector(".han").classList.add("hi");
    const s = select("#feedback");
    if (e !== n) {
      I.bad.push(e);
      t.classList.add("bad");
      s.className = "note error";
      s.textContent = "“" + e + "”是" + p(h(e).i) + "，再找一找。";
      S("retry");
      return;
    }
    I.done = true;
    t.classList.add("good");
    S("star");
    j(t);
    E(".practice button").forEach((c) => (c.disabled = true));
    const r = !I.bad.length;
    r && (delete i.miss[e], T(), H());
    const m = Object.keys(i.miss);
    s.className = "note";
    s.textContent =
      "接对了！" + h(e).word + "的" + e + "。" + (r ? "已移出错字本。" : "再独立答对一次就能移出。");
    select("#retryActions").innerHTML =
      o("say", d("sound", 19) + "听组词", "cream", e) +
      (m.length
        ? o("review", r ? "下一个" : "再练一次", "jade", r ? m[0] : n)
        : o("close", "继续接龙", "jade")) +
      o("mist", "返回错字本", "link");
  }
  document.addEventListener("click", (e) => {
    if (e.target === select("#layer")) return Y();
    const t = e.target.closest("[data-a]");
    if (!t || t.disabled) return;
    const { a: n, v: s } = t.dataset;
    if (!(g && !["audio", "say", "help", "close", "license", "pin"].includes(n)))
      switch (n) {
        case "say":
          pe(s);
          break;
        case "audio":
          i.sound = !i.sound;
          T();
          H();
          L.pause();
          S("tap");
          N(i.sound ? "已开启游戏音效" : "已关闭游戏音效，仍可点读");
          break;
        case "pick":
          ve(s, t);
          break;
        case "close":
          Y();
          break;
        case "help":
          $();
          break;
        case "map":
          _();
          break;
        case "level":
          D(+s);
          u().n === 4 && V();
          break;
        case "study":
          de(+s);
          break;
        case "hint":
          be();
          break;
        case "pin":
          i.pinyin = !i.pinyin;
          T();
          J();
          $();
          break;
        case "license":
          y(
            "字形授权说明",
            '<p>字形来自 Hanzi Writer Data / Make Me a Hanzi。© 1999 Arphic Technology Co., Ltd. 依 ARPHIC PUBLIC LICENSE 提供，按偏旁拆分笔画并压缩路径。</p><p>字形可按许可条件再分发，不提供担保。</p><details><summary>查看完整字形许可</summary><pre id="license"></pre></details><div class="actions">' +
              o("help", "返回", "jade") +
              "</div>",
          );
          Ie();
          break;
        case "restart":
          ge();
          break;
        case "again":
          D(i.i, true);
          break;
        case "next":
          i.i === 23 ? _() : D(i.i + 1, !!i.stars[i.i + 1]);
          break;
        case "mist":
          le();
          break;
        case "review":
          Ee(s);
          break;
        case "try":
          Te(s, t);
          break;
      }
  });
  document.addEventListener("keydown", (e) => {
    var t;
    if (select("#layer").hidden) {
      !g && /^[1-4]$/.test(e.key) && !e.repeat && ((t = E("#tiles .tile")[+e.key - 1]) == null || t.click());
      return;
    }
    if (e.key === "Escape") {
      Y();
      return;
    }
    if (e.key === "Tab") {
      const n = E("#modal :is(button:enabled,summary,a)"),
        s = n[0],
        r = n[n.length - 1];
      e.shiftKey && document.activeElement === s && (r.focus(), e.preventDefault());
      !e.shiftKey && document.activeElement === r && (s.focus(), e.preventDefault());
    }
  });
  window.addEventListener("pagehide", () => {
    f();
    L.pause();
  });
  ce();
  Q || N("此浏览器无法长期保存进度。");
  function Ie() {
    select("#license").textContent = `ARPHIC PUBLIC LICENSE

Copyright (C) 1999 Arphic Technology Co., Ltd.
11Fl. No.168, Yung Chi Rd., Taipei, 110 Taiwan
All rights reserved except as specified below.

Everyone is permitted to copy and distribute verbatim copies of this license document, but changing it is forbidden.

Preamble

   The licenses for most software are designed to take away your freedom to share and change it. By contrast, the ARPHIC PUBLIC LICENSE specifically permits and encourages you to use this software, provided that you give the recipients all the rights that we gave you and make sure they can get the modifications of this software.

Legal Terms

0. Definitions:
   Throughout this License, "Font" means the TrueType fonts "AR PL Mingti2L Big5", "AR PL KaitiM Big5" (BIG-5 character set) and "AR PL SungtiL GB", "AR PL KaitiM GB" (GB character set) which are originally distributed by Arphic, and the derivatives of those fonts created through any modification including modifying glyph, reordering glyph, converting format, changing font name, or adding/deleting some characters in/from glyph table.

   "PL" means "Public License".

   "Copyright Holder" means whoever is named in the copyright or copyrights for the Font.

   "You" means the licensee, or person copying, redistributing or modifying the Font.

   "Freely Available" means that you have the freedom to copy or modify the Font as well as redistribute copies of the Font under the same conditions you received, not price. If you wish, you can charge for this service.

1. Copying & Distribution
   You may copy and distribute verbatim copies of this Font in any medium, without restriction, provided that you retain this license file (ARPHICPL.TXT) unaltered in all copies.

2. Modification
   You may otherwise modify your copy of this Font in any way, including modifying glyph, reordering glyph, converting format, changing font name, or adding/deleting some characters in/from glyph table, and copy and distribute such modifications under the terms of Section 1 above, provided that the following conditions are met:

   a) You must insert a prominent notice in each modified file stating how and when you changed that file.

   b) You must make such modifications Freely Available as a whole to all third parties under the terms of this License, such as by offering access to copy the modifications from a designated place, or distributing the modifications on a medium customarily used for software interchange.

   c) If the modified fonts normally reads commands interactively when run, you must cause it, when started running for such interactive use in the most ordinary way, to print or display an announcement including an appropriate copyright notice and a notice that there is no warranty (or else, saying that you provide a warranty) and that users may redistribute the Font under these conditions, and telling the user how to view a copy of this License.

   These requirements apply to the modified work as a whole. If identifiable sections of that work are not derived from the Font, and can be reasonably considered independent and separate works in themselves, then this License and its terms, do not apply to those sections when you distribute them as separate works. Therefore, mere aggregation of another work not based on the Font with the Font on a volume of a storage or distribution medium does not bring the other work under the scope of this License.

3. Condition Subsequent
   You may not copy, modify, sublicense, or distribute the Font except as expressly provided under this License. Any attempt otherwise to copy, modify, sublicense or distribute the Font will automatically retroactively void your rights under this License. However, parties who have received copies or rights from you under this License will keep their licenses valid so long as such parties remain in full compliance.

4. Acceptance
   You are not required to accept this License, since you have not signed it. However, nothing else grants you permission to copy, modify, sublicense or distribute the Font. These actions are prohibited by law if you do not accept this License. Therefore, by copying, modifying, sublicensing or distributing the Font, you indicate your acceptance of this License and all its terms and conditions.

5. Automatic Receipt
   Each time you redistribute the Font, the recipient automatically receives a license from the original licensor to copy, distribute or modify the Font subject to these terms and conditions. You may not impose any further restrictions on the recipients' exercise of the rights granted herein. You are not responsible for enforcing compliance by third parties to this License. 

6. Contradiction
   If, as a consequence of a court judgment or allegation of patent infringement or for any other reason (not limited to patent issues), conditions are imposed on you (whether by court order, agreement or otherwise) that contradict the conditions of this License, they do not excuse you from the conditions of this License. If you cannot distribute so as to satisfy simultaneously your obligations under this License and any other pertinent obligations, then as a consequence you may not distribute the Font at all. For example, if a patent license would not permit royalty-free redistribution of the Font by all those who receive copies directly or indirectly through you, then the only way you could satisfy both it and this License would be to refrain entirely from distribution of the Font.

   If any portion of this section is held invalid or unenforceable under any particular circumstance, the balance of the section is intended to apply and the section as a whole is intended to apply in other circumstances. 

7. NO WARRANTY
   BECAUSE THE FONT IS LICENSED FREE OF CHARGE, THERE IS NO WARRANTY FOR THE FONT, TO THE EXTENT PERMITTED BY APPLICABLE LAW. EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT HOLDERS OR OTHER PARTIES PROVIDE THE FONT "AS IS" WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE. THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE FONT IS WITH YOU. SHOULD THE FONT PROVE DEFECTIVE, YOU ASSUME THE COST OF ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

8. DAMAGES WAIVER
   UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING, IN NO EVENT WILL ANY COPYRIGHTT HOLDERS, OR OTHER PARTIES WHO MAY COPY, MODIFY OR REDISTRIBUTE THE FONT AS PERMITTED ABOVE, BE LIABLE TO YOU FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL, INCIDENTAL, SPECIAL OR EXEMPLARY DAMAGES ARISING OUT OF THE USE OR INABILITY TO USE THE FONT (INCLUDING BUT NOT LIMITED TO PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA OR PROFITS; OR BUSINESS INTERRUPTION), EVEN IF SUCH HOLDERS OR OTHER PARTIES HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.`;
  }
})();
