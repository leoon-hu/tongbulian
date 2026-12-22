(() => {
  const yA = {},
    select = (A) => document.querySelector(A),
    sA = (A) => Array.from(document.querySelectorAll(A)),
    UA = ["一周最高气温", "一周降水量", "一周天气记录", "一周高低气温", "天气占比"],
    U = Array.from("一二三四五六日", (A) => "周" + A),
    K = ["晴", "多云", "雨", "阴", "雷阵雨", "雪"],
    bA = ["#ffc64c", "#5bcdb1", "#569aff", "#aa90ed"],
    DA = (A) => A.reduce((e, t) => e + t, 0),
    zA = "#3184eb",
    PA = "#fc8c37",
    eA = (A) => (n.w[A] * 100) / DA(n.w),
    tA = (A) => '<img src="' + fA("w" + A) + '" alt="' + K[A] + '" draggable="false">',
    hA = (A) => String(A).replace("-", "−"),
    ZA = () => Math.round(select("#graph").getBoundingClientRect().width),
    FA = () => (g === 4 ? DA(n.w) + "天天气占比" : UA[g]);
  function rA() {
    const A = select("#graph");
    select("#place").innerHTML = c("pin") + n.place;
    select("#label").textContent = FA();
    const e = R;
    select("#format").innerHTML = e ? c(g === 4 ? "pie" : "line") + "看图" : c("table") + "看表";
    select("#format").setAttribute("aria-label", e ? "切换到图形" : "切换到表格");
    e ? (A.innerHTML = RA()) : g === 4 ? (A.innerHTML = XA()) : (A.innerHTML = VA());
    mA();
  }
  function z(A) {
    if (g === 4) return K[A] + "，占 " + eA(A) + "%，共 " + n.w[A] + " 天";
    const e = U[A] + "，" + K[n.w[A]] + "，";
    return g === 0
      ? e + "最高气温 " + n.hi[A] + "℃"
      : g === 1
        ? e + "降水量 " + n.r[A] + " 毫米"
        : e + "最高 " + n.hi[A] + "℃，最低 " + n.lo[A] + "℃" + (g === 2 ? "，降水 " + n.r[A] + " 毫米" : "");
  }
  function AA(A, e) {
    return '<td data-item="' + A + '">' + e + "</td>";
  }
  function RA() {
    let A = '<table class="data"><caption class="sr">' + n.place + FA() + "</caption>";
    if (g === 4) {
      A +=
        '<thead><tr><th scope="col">天气</th><th scope="col">所占百分比</th><th scope="col">天数</th></tr></thead><tbody>';
      for (let e = 0; e < 4; e++)
        A +=
          '<tr><th scope="row" data-item="' +
          e +
          '"><button class="picCell" data-item="' +
          e +
          '" aria-label="' +
          z(e) +
          '">' +
          tA(e) +
          K[e] +
          "</button></th>" +
          AA(e, eA(e) + "%") +
          AA(e, n.w[e] + " 天") +
          "</tr>";
      return A + "</tbody></table>";
    }
    A +=
      '<thead><tr><th scope="col">日期</th>' +
      U.map(
        (e, t) =>
          '<th scope="col" data-item="' +
          t +
          '"><button data-item="' +
          t +
          '" aria-label="' +
          z(t) +
          '">' +
          e +
          "</button></th>",
      ).join("") +
      "</tr></thead><tbody>";
    A +=
      '<tr><th scope="row">天气</th>' +
      n.w.map((e, t) => AA(t, tA(e) + '<span class="wName">' + K[e] + "</span>")).join("") +
      "</tr>";
    for (let [e, t, i] of [
      ["最高温", "hi", "℃"],
      ["最低温", "lo", "℃"],
      ["降水量", "r", "毫米"],
    ])
      (g === 0 && t !== "hi") ||
        (g === 1 && t !== "r") ||
        (g === 3 && t === "r") ||
        (A +=
          '<tr class="list-' +
          t +
          '"><th scope="row">' +
          e +
          "<small>（" +
          i +
          "）</small></th>" +
          n[t].map((a, C) => AA(C, "<b>" + hA(a) + "</b>")).join("") +
          "</tr>");
    return A + "</tbody></table>";
  }
  function XA() {
    let A = -Math.PI / 2,
      e = "";
    for (let t = 0; t < 4; t++) {
      const i = n.w[t] / DA(n.w),
        a = A + 2 * Math.PI * i,
        C = (A + a) / 2,
        s = (Y) => 150 + 141 * Math.cos(Y) + " " + (150 + 141 * Math.sin(Y));
      let m = bA[t],
        b = ["#704916", "#0b5352", "#fff", "#fff"][t];
      e +=
        '<g data-item="' +
        t +
        '" style="--seg:' +
        m +
        '"><path fill="' +
        m +
        '" stroke="white" stroke-width="4" stroke-linejoin="round" d="M150 150L' +
        s(A) +
        "A141 141 0 " +
        (i > 0.5 ? "1" : "0") +
        " 1 " +
        s(a) +
        'Z"/><text x="' +
        (150 + 91 * Math.cos(C)) +
        '" y="' +
        (150 + 91 * Math.sin(C) + 7) +
        '" text-anchor="middle" fill="' +
        b +
        '" font-size="21" font-weight="800">' +
        eA(t) +
        "%</text></g>";
      A = a;
    }
    return (
      '<div class="pieView"><svg viewBox="0 0 300 300" class="pieArt" role="img" aria-label="天气天数占比">' +
      e +
      '</svg><div class="pieList">' +
      n.w
        .map(
          (t, i) =>
            '<button data-item="' +
            i +
            '" aria-label="' +
            z(i) +
            '"><span style="background:' +
            bA[i] +
            '"></span>' +
            tA(i) +
            K[i] +
            "<b>" +
            eA(i) +
            "%</b></button>",
        )
        .join("") +
      "</div></div>"
    );
  }
  function VA() {
    const A = g === 1,
      e = g === 2 || g === 3,
      t = A ? n.r : n.hi,
      i = Math.min(...(e ? n.lo : t)),
      a = Math.max(...t),
      C = a <= 10 ? 2 : 5,
      s = A ? 0 : Math.floor(i / C) * C,
      m = Math.ceil(a / C) * C,
      b = document.body.classList.contains("wide"),
      Y = innerHeight <= 540 && innerWidth >= 700 && innerWidth <= 950,
      xA = innerWidth <= 900 && innerWidth > 660,
      N = ZA() || 610,
      u = N < 465 || Y,
      NA = N < 345,
      cA = b
        ? Math.min(410, Math.max(165, innerHeight * 0.45))
        : Y
          ? Math.max(126, Math.min(175, innerHeight - 252)) - (g === 2 ? 14 : 0)
          : u
            ? g === 2
              ? 144
              : 169
            : xA
              ? 228
              : 266,
      q = u ? 23 : 37,
      CA = u ? 3 : 8,
      pA = u ? 25 : 34,
      O = cA - (e ? (u ? 25 : 34) : 9),
      YA = (N - q - CA) / 7,
      W = (r) => q + YA * (r + 0.5),
      T = (r) => O - ((r - s) * (O - pA)) / (m - s),
      qA = (NA ? 12 : u ? 13 : 17) + (b ? 2 : 0),
      TA = u ? 4.5 : 6.8;
    let w =
      '<svg class="plotSvg" viewBox="0 0 ' +
      N +
      " " +
      cA +
      '" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffbe54" stop-opacity=".46"/><stop offset="1" stop-color="#ffdd8c" stop-opacity=".05"/></linearGradient><linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#54cdf5"/><stop offset="1" stop-color="#4886fa"/></linearGradient></defs>';
    for (let r = s; r <= m; r += C) {
      let I = T(r),
        f = r === 0;
      w +=
        '<text text-anchor="end" x="' +
        (q - 7) +
        '" y="' +
        (I + 4) +
        '" fill="#687f9f" font-size="' +
        (u ? 11 : 14) +
        '">' +
        hA(r) +
        "</text>";
      w +=
        '<path d="M' +
        q +
        " " +
        I +
        "H" +
        (N - CA) +
        '" stroke="' +
        (f ? "#91afce" : "#c8dbea") +
        '" stroke-width="' +
        (f ? 1.7 : 1.2) +
        '" ' +
        (r === s || f ? "" : 'stroke-dasharray="5 5"') +
        "/>";
    }
    for (let r = 0; r < 7; r++)
      w +=
        '<path d="M' +
        W(r) +
        " " +
        pA +
        " V" +
        O +
        '" stroke="#d7e8ef" stroke-dasharray="3 6" stroke-width="1"/>';
    const MA = (r, I, f, F) =>
      '<text text-anchor="middle" x="' +
      W(r) +
      '" y="' +
      (T(I) + F) +
      '" font-size="' +
      qA +
      '" fill="' +
      f +
      '" stroke="#fff" paint-order="stroke" stroke-width="' +
      (u ? 2.5 : 4) +
      '" stroke-linejoin="round" font-weight="800">' +
      hA(I) +
      (A ? "" : "°") +
      "</text>";
    if (A) {
      const r = Math.min(45, YA * 0.54);
      t.forEach((I, f) => {
        let F = O - T(I),
          Q = Math.min(8, F / 2, r / 3);
        I > 0 &&
          (w +=
            '<path d="M' +
            (W(f) - r / 2) +
            " " +
            O +
            "v-" +
            (F - Q) +
            "q0 -" +
            Q +
            " " +
            Q +
            " -" +
            Q +
            "h" +
            (r - 2 * Q) +
            "q" +
            Q +
            " 0 " +
            Q +
            " " +
            Q +
            "V" +
            O +
            'z" fill="url(#barFill)"/>');
        w += MA(f, I, "#2269ba", -8);
      });
    } else {
      const r = (I, f, F) => {
        const Q = "M" + I.map(($, _) => W(_) + " " + T($)).join("L");
        e || (w += '<path fill="url(#lineFill)" d="' + Q + "V" + O + "H" + W(0) + 'Z"/>');
        w +=
          '<path d="' +
          Q +
          '" fill="none" stroke="' +
          f +
          '" stroke-width="' +
          (u ? 3 : 4) +
          '" stroke-linejoin="round" stroke-linecap="round" ' +
          (F ? 'stroke-dasharray="7 5"' : "") +
          "/>";
        for (let [$, _] of I.entries())
          ((w +=
            '<circle cx="' +
            W($) +
            '" cy="' +
            T(_) +
            '" r="' +
            TA +
            '" fill="#fff" stroke="' +
            f +
            '" stroke-width="' +
            (u ? 2.7 : 3.6) +
            '"/>'),
            (w += MA($, _, F ? "#296ac3" : "#d8661a", F ? (u ? 19 : 26) : -(u ? 11 : 15))));
      };
      r(t, PA, false);
      e && r(n.lo, zA, true);
    }
    w += "</svg>";
    return (
      '<div class="axis"><span>' +
      (A ? "降水量（毫米）" : "气温（℃）") +
      '</span><div class="legend">' +
      (A ? '<b class="bars">降水量</b>' : "<b>最高气温</b>" + (e ? '<b class="blue">最低气温</b>' : "")) +
      "</div></div>" +
      '<div class="canvas" style="--ph:' +
      cA +
      "px;--left:" +
      q +
      "px;--right:" +
      CA +
      'px">' +
      w +
      '<div class="dates">' +
      U.map(
        (r, I) =>
          '<button data-item="' +
          I +
          '" aria-label="' +
          z(I) +
          '"><span>' +
          tA(n.w[I]) +
          "<b>" +
          r +
          "</b>" +
          (g === 2 ? "<small>" + n.r[I] + "mm</small>" : "") +
          "</span></button>",
      ).join("") +
      "</div></div>"
    );
  }
  function mA() {
    sA("#graph [data-item]").forEach((s) => {
      const m = d.includes(+s.dataset.item);
      s.classList.toggle("pinned", m);
      s.tagName === "BUTTON" && s.setAttribute("aria-pressed", String(m));
    });
    const A = select("#readout");
    if (
      (select("#compare").setAttribute("aria-pressed", String(L)),
      (select("#compare").innerHTML = c(L ? "close" : "compare") + (L ? "退出对比" : "比一比")),
      !d.length)
    ) {
      const s = L
        ? g === 4
          ? "选两种天气，比较天数"
          : "选两天，比较数据"
        : g === 4
          ? "点扇形或图例，查看天数"
          : R
            ? "点表格中的日期，查看记录"
            : "点图中任意一天，查看数据";
      A.innerHTML = c("hand") + "<span>" + s + "</span>";
      return;
    }
    if (d.length === 1) {
      let s = d[0];
      A.textContent = z(s) + (L ? "。再选一" + (g === 4 ? "种天气" : "天") : "");
      return;
    }
    const [e, t] = d,
      i = (s) => Math.abs(n[s][e] - n[s][t]);
    let a = g === 4 ? K[e] + "与" + K[t] : U[e] + "与" + U[t];
    const C =
      g === 4
        ? "相差 " + i("w") + " 天"
        : g === 1
          ? "降水量相差 " + i("r") + " 毫米"
          : g === 0
            ? "最高温相差 " + i("hi") + "℃"
            : "最高温相差 " + i("hi") + "℃，最低温相差 " + i("lo") + "℃";
    A.textContent = a + "，" + C;
  }
  function $A(A) {
    d.includes(A) ? (d = d.filter((e) => e !== A)) : L ? (d = [...d.slice(-1), A]) : (d = [A]);
    mA();
    y();
  }
  function wA() {
    const A = document.body.classList.toggle("wide");
    select("#shade").hidden = !A;
    select("#zoom").innerHTML = c(A ? "exit" : "zoom");
    select("#zoom").title = A ? "退出放大" : "放大图表";
    select("#zoom").setAttribute("aria-label", select("#zoom").title);
    for (let e of sA("header,.tabs,.quiz")) e.inert = A;
    rA();
    select("#zoom").focus({
      preventScroll: true,
    });
  }
  select("#shade").onclick = wA;
  let LA = null;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(LA);
    LA = requestAnimationFrame(rA);
  });
  const { sets: Ae, tasks: x } = {
      sets: [
        {
          g: 0,
          place: "晴空镇",
          w: [1, 0, 2, 1, 0, 1, 2],
          hi: [20, 24, 21, 26, 30, 27, 23],
          lo: [13, 15, 16, 16, 20, 19, 17],
          r: [0, 0, 6, 0, 0, 0, 8],
        },
        {
          g: 0,
          place: "风车湾",
          w: [2, 3, 0, 0, 1, 2, 1],
          hi: [16, 18, 23, 25, 22, 17, 19],
          lo: [11, 12, 13, 14, 15, 11, 9],
          r: [12, 0, 0, 0, 0, 9, 0],
        },
        {
          g: 0,
          place: "雪松村",
          w: [5, 3, 1, 0, 1, 5, 5],
          hi: [-3, -1, 2, 5, 1, -2, -4],
          lo: [-8, -7, -6, -3, -5, -8, -9],
          r: [2, 0, 0, 0, 0, 1, 3],
        },
        {
          g: 1,
          place: "雨滴港",
          w: [0, 2, 2, 3, 4, 2, 1],
          hi: [26, 23, 22, 24, 21, 20, 23],
          lo: [15, 17, 16, 18, 16, 15, 14],
          r: [0, 8, 14, 0, 20, 6, 0],
        },
        {
          g: 1,
          place: "青叶镇",
          w: [2, 2, 3, 2, 4, 2, 2],
          hi: [25, 24, 23, 24, 26, 24, 25],
          lo: [19, 18, 18, 19, 20, 20, 19],
          r: [4, 10, 0, 12, 18, 8, 4],
        },
        {
          g: 1,
          place: "海星岛",
          w: [2, 3, 4, 2, 2, 0, 4],
          hi: [26, 28, 25, 24, 25, 29, 27],
          lo: [20, 20, 21, 19, 20, 20, 21],
          r: [5, 0, 25, 10, 15, 0, 20],
        },
        {
          g: 2,
          place: "彩虹城",
          w: [0, 1, 2, 3, 1, 0, 0],
          hi: [26, 25, 21, 22, 24, 28, 27],
          lo: [16, 18, 17, 16, 15, 18, 17],
          r: [0, 0, 9, 0, 0, 0, 0],
        },
        {
          g: 2,
          place: "云朵镇",
          w: [1, 2, 3, 1, 2, 0, 0],
          hi: [19, 18, 17, 23, 20, 25, 24],
          lo: [11, 12, 12, 13, 14, 14, 15],
          r: [0, 6, 0, 0, 12, 0, 0],
        },
        {
          g: 2,
          place: "暖阳谷",
          w: [3, 0, 0, 1, 4, 2, 1],
          hi: [24, 28, 31, 29, 25, 23, 26],
          lo: [16, 17, 18, 20, 20, 19, 17],
          r: [0, 0, 0, 0, 18, 10, 0],
        },
        {
          g: 3,
          place: "松果镇",
          w: [0, 1, 2, 1, 0, 0, 3],
          hi: [24, 22, 20, 23, 27, 28, 25],
          lo: [14, 16, 15, 14, 15, 17, 18],
          r: [0, 0, 7, 0, 0, 0, 0],
        },
        {
          g: 3,
          place: "海螺湾",
          w: [1, 0, 3, 2, 1, 0, 0],
          hi: [21, 25, 22, 18, 24, 26, 28],
          lo: [12, 14, 15, 14, 14, 16, 15],
          r: [0, 0, 0, 11, 0, 0, 0],
        },
        {
          g: 3,
          place: "星光村",
          w: [0, 0, 1, 3, 1, 5, 1],
          hi: [6, 8, 5, 3, 4, 1, 5],
          lo: [-3, -2, 0, -1, -2, -5, -4],
          r: [0, 0, 0, 0, 0, 2, 0],
        },
        {
          g: 4,
          place: "小鹿岛",
          w: [10, 5, 3, 2],
        },
        {
          g: 4,
          place: "田野镇",
          w: [12, 9, 6, 3],
        },
        {
          g: 4,
          place: "花溪谷",
          w: [15, 4, 3, 3],
        },
      ],
      tasks: [
        {
          id: "q01",
          s: 0,
          t: "本周的最高气温出现在哪一天？",
          h: "先找橙色折线上位置最高的点，再往下看星期。",
          e: "最高点是 30℃，对应周五。",
          op: "maxhi",
          args: [],
          opts: ["周二", "周四", "周五", "周六"],
          ans: 2,
        },
        {
          id: "q02",
          s: 0,
          t: "周三的最高气温是多少？",
          h: "找到周三，再沿着这一列向上看折线上的点。",
          e: "周三对应的橙色圆点标着 21℃。",
          op: "hi",
          args: [2],
          opts: ["26℃", "20℃", "24℃", "21℃"],
          ans: 3,
        },
        {
          id: "q03",
          s: 0,
          t: "周五的最高气温比周一高几摄氏度？",
          h: "找到两天的最高气温，用较大的数减去较小的数。",
          e: "周五 30℃，周一 20℃。30 − 20 = 10，相差 10℃。",
          op: "gaphi",
          args: [4, 0],
          opts: ["11℃", "7℃", "9℃", "10℃"],
          ans: 3,
        },
        {
          id: "q04",
          s: 0,
          t: "最高气温达到或超过 25℃ 的有几天？",
          h: "等于 25℃ 的也要算进去。看哪些点在这条刻度线上或上方。",
          e: "周四 26℃、周五 30℃、周六 27℃，共 3 天。",
          op: "gehi",
          args: [25],
          opts: ["3天", "4天", "5天", "2天"],
          ans: 0,
        },
        {
          id: "q05",
          s: 1,
          t: "比较每天的最高气温，哪一天的数值最低？",
          h: "找折线上位置最低的点，再看它对应的日期。",
          e: "周一最高气温为 16℃，是 7 天中最低的。",
          op: "minhi",
          args: [],
          opts: ["周日", "周六", "周二", "周一"],
          ans: 3,
        },
        {
          id: "q06",
          s: 1,
          t: "从周二到周三，最高气温上升了多少？",
          h: "用周三的最高气温减去周二的。",
          e: "周三 23℃，周二 18℃。23 − 18 = 5，上升了 5℃。",
          op: "gaphi",
          args: [2, 1],
          opts: ["3℃", "5℃", "6℃", "4℃"],
          ans: 1,
        },
        {
          id: "q07",
          s: 1,
          t: "相邻两天中，哪两天之间的最高气温下降得最多？",
          h: "只看向下的线段，比较相邻两天相差的度数。",
          e: "周四到周五降了 3℃，周五到周六从 22℃ 降到 17℃，降了 5℃。",
          op: "maxdrop",
          args: [],
          opts: ["周五到周六", "周一到周二", "周六到周日", "周四到周五"],
          ans: 0,
        },
        {
          id: "q08",
          s: 1,
          t: "周五到周日，三天的最高气温平均是多少？（结果保留一位小数）",
          h: "把三天的最高气温相加，再除以 3。",
          e: "（22 + 17 + 19）÷ 3 = 58 ÷ 3 ≈ 19.3℃。",
          op: "avghi",
          args: [4, 5, 6],
          opts: ["19.3℃", "19℃", "18℃", "20℃"],
          ans: 0,
        },
        {
          id: "q09",
          s: 2,
          t: "周六的最高气温是多少？",
          h: "先找到 0℃ 线。线下的刻度表示零下。",
          e: "周六的点在零下 2℃，记作 −2℃。",
          op: "hi",
          args: [5],
          opts: ["2℃", "-4℃", "-2℃", "1℃"],
          ans: 2,
        },
        {
          id: "q10",
          s: 2,
          t: "最高气温低于 0℃ 的有几天？",
          h: "数一数落在 0℃ 水平线下方的点。",
          e: "周一、周二、周六、周日的最高气温都是负数，共 4 天。",
          op: "lthi",
          args: [0],
          opts: ["2天", "5天", "4天", "3天"],
          ans: 2,
        },
        {
          id: "q11",
          s: 2,
          t: "周四和周日的最高气温相差多少？",
          h: "可以先算降到 0℃ 要降几度，再算从 0℃ 降到周日的温度还要降几度。",
          e: "从 5℃ 到 0℃ 相差 5℃，从 0℃ 到 −4℃ 又差 4℃，合计 9℃。",
          op: "gaphi",
          args: [3, 6],
          opts: ["1℃", "4℃", "9℃", "8℃"],
          ans: 2,
        },
        {
          id: "q12",
          s: 2,
          t: "从周二到周日，最高气温比前一天高的有几天？",
          h: "从周二开始，数一数折线向右上方走了几次。",
          e: "周二、周三、周四分别比前一天高，其余三天都是下降，共 3 天。",
          op: "rises",
          args: [],
          opts: ["4天", "3天", "5天", "2天"],
          ans: 1,
        },
        {
          id: "q13",
          s: 3,
          t: "这周哪一天的降水量最多？",
          h: "柱子越高，降水量越多。找出最高的蓝色柱子。",
          e: "周五的柱子最高，降水量是 20 毫米。",
          op: "maxr",
          args: [],
          opts: ["周三", "周五", "周六", "周二"],
          ans: 1,
        },
        {
          id: "q14",
          s: 3,
          t: "周三的降水量是多少毫米？",
          h: "找到周三上方的柱子，看柱顶标注的数值。",
          e: "周三的柱顶标着 14，单位是毫米。",
          op: "rain",
          args: [2],
          opts: ["6毫米", "20毫米", "8毫米", "14毫米"],
          ans: 3,
        },
        {
          id: "q15",
          s: 3,
          t: "这一周有几天没有降水？",
          h: "找到标注为 0 的日期。",
          e: "周一、周四、周日的降水量都是 0 毫米，共 3 天。",
          op: "dry",
          args: [],
          opts: ["1天", "3天", "2天", "4天"],
          ans: 1,
        },
        {
          id: "q16",
          s: 3,
          t: "周二和周三的降水量合计是多少？",
          h: "找出两根柱子表示的数值，再相加。",
          e: "周二 8 毫米，周三 14 毫米，8 + 14 = 22 毫米。",
          op: "sumr",
          args: [1, 2],
          opts: ["18毫米", "22毫米", "24毫米", "6毫米"],
          ans: 1,
        },
        {
          id: "q17",
          s: 4,
          t: "周五比周二多降了多少毫米的雨？",
          h: "“多多少”要用减法，比较两天的柱高。",
          e: "18 − 10 = 8，周五比周二多 8 毫米。",
          op: "gapr",
          args: [4, 1],
          opts: ["6毫米", "8毫米", "28毫米", "4毫米"],
          ans: 1,
        },
        {
          id: "q18",
          s: 4,
          t: "降水量不少于 10 毫米的有几天？",
          h: "不少于表示大于或等于。",
          e: "周二、周四、周五的降水量分别是 10、12、18 毫米，共 3 天。",
          op: "ger",
          args: [10],
          opts: ["5天", "3天", "2天", "4天"],
          ans: 1,
        },
        {
          id: "q19",
          s: 4,
          t: "周末两天一共降水多少毫米？",
          h: "周末是周六和周日，把这两天的降水量相加。",
          e: "周六 8 毫米，周日 4 毫米，合计 12 毫米。",
          op: "sumr",
          args: [5, 6],
          opts: ["4毫米", "12毫米", "16毫米", "8毫米"],
          ans: 1,
        },
        {
          id: "q20",
          s: 4,
          t: "这周平均每天的降水量是多少？",
          h: "没有降水的日子也要算进去。把总降水量除以 7。",
          e: "七天合计 4 + 10 + 0 + 12 + 18 + 8 + 4 = 56 毫米。56 ÷ 7 = 8 毫米。",
          op: "avgr",
          args: [0, 1, 2, 3, 4, 5, 6],
          opts: ["7毫米", "9毫米", "6毫米", "8毫米"],
          ans: 3,
        },
        {
          id: "q21",
          s: 5,
          t: "周三的降水量是周一的几倍？",
          h: "求一个数是另一个数的几倍，用除法。",
          e: "周三 25 毫米，周一 5 毫米。25 ÷ 5 = 5，所以是 5 倍。",
          op: "ratioR",
          args: [2, 0],
          opts: ["3倍", "5倍", "4倍", "2倍"],
          ans: 1,
        },
        {
          id: "q22",
          s: 5,
          t: "从周一到周四，累计降水多少毫米？",
          h: "把前四天的柱子表示的数值相加。",
          e: "5 + 0 + 25 + 10 = 40 毫米。",
          op: "sumr",
          args: [0, 1, 2, 3],
          opts: ["30毫米", "45毫米", "35毫米", "40毫米"],
          ans: 3,
        },
        {
          id: "q23",
          s: 5,
          t: "哪一天的降水量正好是周日的一半？",
          h: "先把周日的降水量除以 2，再找相同高度的柱子。",
          e: "周日为 20 毫米，一半是 10 毫米，对应周四。",
          op: "halfR",
          args: [],
          opts: ["周六", "周四", "周五", "周一"],
          ans: 1,
        },
        {
          id: "q24",
          s: 5,
          t: "这一周的总降水量是多少？",
          h: "把 7 天的数据依次相加，可以先把凑成整十的数放在一起。",
          e: "5 + 0 + 25 + 10 + 15 + 0 + 20 = 75 毫米。",
          op: "sumr",
          args: [0, 1, 2, 3, 4, 5, 6],
          opts: ["75毫米", "65毫米", "85毫米", "55毫米"],
          ans: 0,
        },
        {
          id: "q25",
          s: 6,
          t: "周四记录的天气是什么？",
          h: "先找周四，再看与它对应的天气图标和文字。",
          e: "周四天气一项写着“阴”。",
          op: "weather",
          args: [3],
          opts: ["多云", "雨", "阴", "晴"],
          ans: 2,
        },
        {
          id: "q26",
          s: 6,
          t: "这一周记录了几个晴天？",
          h: "只数标着“晴”的日子，不要把多云算成晴天。",
          e: "周一、周六、周日为晴天，共 3 天。",
          op: "countw",
          args: [0],
          opts: ["3天", "2天", "4天", "5天"],
          ans: 0,
        },
        {
          id: "q27",
          s: 6,
          t: "周五的最低气温是多少？",
          h: "注意区分最高气温和最低气温。",
          e: "周五记录的最低气温为 15℃。",
          op: "lo",
          args: [4],
          opts: ["18℃", "15℃", "24℃", "16℃"],
          ans: 1,
        },
        {
          id: "q28",
          s: 6,
          t: "下雨那天的最高气温是多少？",
          h: "先找出天气为雨的那天，再读这天的最高气温。",
          e: "周三下雨，当天的最高气温是 21℃。",
          op: "hionw",
          args: [2],
          opts: ["21℃", "22℃", "25℃", "17℃"],
          ans: 0,
        },
        {
          id: "q29",
          s: 7,
          t: "周五记录的降水量是多少毫米？",
          h: "先找到周五的记录，再看降水量，注意单位。",
          e: "周五的降水量为 12 毫米。",
          op: "rain",
          args: [4],
          opts: ["12毫米", "6毫米", "20毫米", "14毫米"],
          ans: 0,
        },
        {
          id: "q30",
          s: 7,
          t: "全周最低的气温出现在哪一天？",
          h: "只比较最低气温这一项，找出最小的数。",
          e: "最低气温这一项中，最小的数是 11℃，对应周一。",
          op: "minlo",
          args: [],
          opts: ["周三", "周四", "周二", "周一"],
          ans: 3,
        },
        {
          id: "q31",
          s: 7,
          t: "两个雨天的降水量合计是多少？",
          h: "看降水量大于 0 的两天，把两个数相加。",
          e: "周二 6 毫米，周五 12 毫米，一共 18 毫米。",
          op: "sumr",
          args: [1, 4],
          opts: ["24毫米", "18毫米", "12毫米", "6毫米"],
          ans: 1,
        },
        {
          id: "q32",
          s: 7,
          t: "天气为晴且最高气温高于 23℃ 的有几天？",
          h: "先找出晴天，再筛选出最高气温超过 23℃ 的日子。",
          e: "周六晴、25℃，周日晴、24℃。满足两个条件的共 2 天。",
          op: "sunabove",
          args: [23],
          opts: ["4天", "3天", "1天", "2天"],
          ans: 3,
        },
        {
          id: "q33",
          s: 8,
          t: "最高气温达到全周最高值那天，天气怎样？",
          h: "先在最高气温中找最大值，再读对应天气。",
          e: "周三的 31℃ 是全周最高值，当天是晴天。",
          op: "weathermax",
          args: [],
          opts: ["雷阵雨", "多云", "晴", "阴"],
          ans: 2,
        },
        {
          id: "q34",
          s: 8,
          t: "有几天的天气是多云？",
          h: "找出每个标注“多云”的日期，逐一计数。",
          e: "周四和周日是多云，共 2 天。",
          op: "countw",
          args: [1],
          opts: ["4天", "1天", "3天", "2天"],
          ans: 3,
        },
        {
          id: "q35",
          s: 8,
          t: "没有降水且最高气温至少 26℃ 的有几天？",
          h: "0 毫米表示没有降水。“至少”包括等于。",
          e: "周二、周三、周四和周日都没有降水，最高气温也达到或超过 26℃，共 4 天。",
          op: "warmdry",
          args: [26],
          opts: ["5天", "4天", "3天", "2天"],
          ans: 1,
        },
        {
          id: "q36",
          s: 8,
          t: "周二到周四这三天的最高气温平均是多少？（结果保留一位小数）",
          h: "只取这三天的最高气温，求和再除以 3。",
          e: "（28 + 31 + 29）÷ 3 = 88 ÷ 3 ≈ 29.3℃。",
          op: "avghi",
          args: [1, 2, 3],
          opts: ["30℃", "29℃", "29.3℃", "28℃"],
          ans: 2,
        },
        {
          id: "q37",
          s: 9,
          t: "周二的最低气温是多少？",
          h: "蓝色折线表示最低气温，看周二对应的蓝色圆点。",
          e: "周二的蓝色点表示 16℃。",
          op: "lo",
          args: [1],
          opts: ["16℃", "15℃", "22℃", "14℃"],
          ans: 0,
        },
        {
          id: "q38",
          s: 9,
          t: "周三的最高气温和最低气温相差多少？",
          h: "同一天，最高气温减去最低气温就是当天的温差。",
          e: "周三最高 20℃、最低 15℃，温差为 20 − 15 = 5℃。",
          op: "gapday",
          args: [2],
          opts: ["7℃", "3℃", "5℃", "9℃"],
          ans: 2,
        },
        {
          id: "q39",
          s: 9,
          t: "哪一天的昼夜温差最大？",
          h: "找同一天里两条折线距离最大的地方，再用减法确认。",
          e: "周五温差为 27 − 15 = 12℃，其余各天都小于 12℃。",
          op: "maxgap",
          args: [],
          opts: ["周六", "周五", "周三", "周一"],
          ans: 1,
        },
        {
          id: "q40",
          s: 9,
          t: "周日的最低气温比周一高几摄氏度？",
          h: "沿着蓝色折线找两天的值，再做减法。",
          e: "周日 18℃，周一 14℃，18 − 14 = 4℃。",
          op: "gaplo",
          args: [6, 0],
          opts: ["4℃", "3℃", "5℃", "2℃"],
          ans: 0,
        },
        {
          id: "q41",
          s: 10,
          t: "比较每天的最低气温，哪一天的数值最高？",
          h: "只看蓝色折线，找蓝色点中的最高点。",
          e: "周六的最低气温为 16℃，是这一周最低气温中的最大值。",
          op: "maxlo",
          args: [],
          opts: ["周六", "周二", "周日", "周三"],
          ans: 0,
        },
        {
          id: "q42",
          s: 10,
          t: "哪一天的昼夜温差最小？",
          h: "看两条折线在同一天靠得最近的地方。",
          e: "周四最高 18℃、最低 14℃，温差为 4℃，是这周最小的温差。",
          op: "mingap",
          args: [],
          opts: ["周五", "周一", "周四", "周三"],
          ans: 2,
        },
        {
          id: "q43",
          s: 10,
          t: "昼夜温差达到或超过 10℃ 的有几天？",
          h: "逐天计算温差，等于 10℃ 的也要算。",
          e: "周二、周五、周六、周日的温差依次是 11℃、10℃、10℃、13℃，共 4 天。",
          op: "gegap",
          args: [10],
          opts: ["3天", "2天", "5天", "4天"],
          ans: 3,
        },
        {
          id: "q44",
          s: 10,
          t: "全周最高气温的最大值和最低气温的最小值相差多少？",
          h: "比较整周的极值，两个数不一定出现在同一天。",
          e: "最高点为周日 28℃，最低点为周一 12℃，28 − 12 = 16℃。",
          op: "gapboth",
          args: [6, 0],
          opts: ["12℃", "14℃", "16℃", "13℃"],
          ans: 2,
        },
        {
          id: "q45",
          s: 11,
          t: "周一的昼夜温差是多少？",
          h: "最低气温低于零度时，把零度两侧的距离相加。",
          e: "从 −3℃ 到 0℃ 有 3℃，再到 6℃ 有 6℃。温差是 9℃。",
          op: "gapday",
          args: [0],
          opts: ["3℃", "8℃", "9℃", "6℃"],
          ans: 2,
        },
        {
          id: "q46",
          s: 11,
          t: "最低气温低于 0℃ 的有几天？",
          h: "数蓝色折线上在 0℃ 下方的点，正好 0℃ 不计入。",
          e: "只有周三最低气温是 0℃，其余 6 天都低于 0℃。",
          op: "ltlo",
          args: [0],
          opts: ["6天", "4天", "7天", "5天"],
          ans: 0,
        },
        {
          id: "q47",
          s: 11,
          t: "周三到周六，最低气温一共下降了多少？",
          h: "比较周三和周六的蓝色数据，周六的数是负数。",
          e: "周三最低 0℃，周六最低 −5℃，一共下降了 5℃。",
          op: "gaplo",
          args: [2, 5],
          opts: ["6℃", "4℃", "5℃", "3℃"],
          ans: 2,
        },
        {
          id: "q48",
          s: 11,
          t: "这周哪天的昼夜温差最大？",
          h: "最高气温减去最低气温，逐天比较结果。",
          e: "周二从 −2℃ 到 8℃ 相差 10℃，其他各天都没有这么大。",
          op: "maxgap",
          args: [],
          opts: ["周六", "周日", "周二", "周一"],
          ans: 2,
        },
        {
          id: "q49",
          s: 12,
          t: "统计的这段时间里，哪种天气出现的天数最多？",
          h: "扇形越大，表示的天数越多。",
          e: "晴天占 50%，扇形最大，出现的天数最多。",
          op: "most",
          args: [],
          opts: ["阴", "晴", "雨", "多云"],
          ans: 1,
        },
        {
          id: "q50",
          s: 12,
          t: "多云天数占总天数的百分之几？",
          h: "按图例找出多云对应的颜色，读出百分数。",
          e: "多云对应的扇形占全圆的四分之一，即 25%。",
          op: "percent",
          args: [1],
          opts: ["10%", "15%", "50%", "25%"],
          ans: 3,
        },
        {
          id: "q51",
          s: 12,
          t: "这 20 天中，有多少个晴天？",
          h: "一半就是 50%，用总天数除以 2。",
          e: "20 × 50% = 10，晴天有 10 天。",
          op: "piedays",
          args: [0],
          opts: ["5天", "10天", "8天", "12天"],
          ans: 1,
        },
        {
          id: "q52",
          s: 12,
          t: "这 20 天中，有几天下雨？",
          h: "雨天占总天数的 15%，用总天数乘这个百分数。",
          e: "20 × 15% = 3，雨天有 3 天。",
          op: "piedays",
          args: [2],
          opts: ["3天", "15天", "5天", "2天"],
          ans: 0,
        },
        {
          id: "q53",
          s: 13,
          t: "这 30 天里，哪种天气出现的天数最少？",
          h: "看哪一块扇形最小。",
          e: "阴天只占 10%，是天数最少的天气。",
          op: "least",
          args: [],
          opts: ["阴", "多云", "雨", "晴"],
          ans: 0,
        },
        {
          id: "q54",
          s: 13,
          t: "晴天和多云天数合起来占百分之几？",
          h: "把这两种天气所占的百分数相加。",
          e: "晴天占 40%，多云占 30%，合计 70%。",
          op: "sumpercent",
          args: [0, 1],
          opts: ["60%", "30%", "70%", "50%"],
          ans: 2,
        },
        {
          id: "q55",
          s: 13,
          t: "这 30 天中，晴天比雨天多几天？",
          h: "先求晴天和雨天所占比例的差，再乘总天数。",
          e: "30 ×（40% − 20%）= 6，晴天比雨天多 6 天。",
          op: "gapdays",
          args: [0, 2],
          opts: ["12天", "3天", "9天", "6天"],
          ans: 3,
        },
        {
          id: "q56",
          s: 13,
          t: "这 30 天中，多云的日子有几天？",
          h: "用总天数乘多云所占的百分数。",
          e: "30 × 30% = 9，多云有 9 天。",
          op: "piedays",
          args: [1],
          opts: ["9天", "12天", "3天", "6天"],
          ans: 0,
        },
        {
          id: "q57",
          s: 14,
          t: "哪两种天气出现的天数相同？",
          h: "比较四个扇形的百分数。",
          e: "雨天和阴天都占 12%，各有 3 天。",
          op: "equalpie",
          args: [],
          opts: ["晴和雨", "雨和阴", "多云和阴", "晴和多云"],
          ans: 1,
        },
        {
          id: "q58",
          s: 14,
          t: "这 25 天中，有多少天是多云？",
          h: "多云占 16%，用 25 乘 16%。",
          e: "25 × 16% = 4，所以多云有 4 天。",
          op: "piedays",
          args: [1],
          opts: ["16天", "6天", "4天", "3天"],
          ans: 2,
        },
        {
          id: "q59",
          s: 14,
          t: "晴天的天数是雨天的几倍？",
          h: "总天数相同，可以直接比较两者所占的百分数。",
          e: "晴天占 60%，雨天占 12%，60% ÷ 12% = 5，所以是 5 倍。",
          op: "ratioPie",
          args: [0, 2],
          opts: ["6倍", "3倍", "5倍", "4倍"],
          ans: 2,
        },
        {
          id: "q60",
          s: 14,
          t: "这 25 天里，不是晴天的日子共有多少天？",
          h: "整个圆表示 100%，减去晴天的占比就是其余天气的占比。",
          e: "25 ×（100% − 60%）= 10，所以不是晴天的日子有 10 天。",
          op: "otherdays",
          args: [0],
          opts: ["6天", "9天", "15天", "10天"],
          ans: 3,
        },
      ],
    },
    c = (A) => '<svg aria-hidden="true" class="ic"><use href="#i-' + A + '"/></svg>',
    fA = (A) => yA[A] || "./assets/" + A + ".webp",
    SA = (A) => yA[A] || "./audio/" + A + ".mp3",
    iA = ["气温折线图", "降水柱状图", "天气记录表", "高低温对比", "天气扇形图"],
    ee = ["temp", "drop", "table", "double", "pie"],
    P = (A) =>
      Array.from(
        {
          length: A,
        },
        (e, t) => t,
      ),
    H = select("#modal"),
    GA = select("#content");
  let k = {};
  try {
    k = JSON.parse(localStorage.getItem("weather-reading-v1")) || {};
  } catch {}
  const HA = (A) => new Set(Array.isArray(A) ? A.filter((e) => Number.isInteger(e) && x[e]) : []),
    B = HA(k.done),
    D = HA(k.mistakes);
  let QA = Array.isArray(k.pointers) ? k.pointers : [0, 12, 24, 36, 48],
    l = Number.isInteger(k.idx) && x[k.idx] ? k.idx : 0,
    M = k.fx !== false,
    IA = true,
    h = [],
    Z = false,
    E,
    n,
    g,
    j = -1,
    G = false,
    J = false,
    d = [],
    L = false,
    R = false,
    kA,
    p = null;
  const oA = {};
  function gA() {
    try {
      localStorage.setItem(
        "weather-reading-v1",
        JSON.stringify({
          idx: l,
          pointers: QA,
          fx: M,
          done: [...B],
          mistakes: [...D],
        }),
      );
      IA = true;
    } catch {
      IA = false;
    }
  }
  function y(A = "tap") {
    if (!(!M || p))
      try {
        let e = oA[A] || (oA[A] = new Audio(SA(A)));
        e.currentTime = 0;
        e.volume = A === "tap" ? 0.4 : 0.72;
        e.play().catch(() => {});
      } catch {}
  }
  function KA() {
    const A = select("#sound");
    A.innerHTML = c(M ? "vol" : "mute");
    A.title = M ? "关闭音效" : "开启音效";
    A.setAttribute("aria-pressed", M);
    A.setAttribute("aria-label", A.title);
    M || Object.values(oA).forEach((e) => e.pause());
  }
  function S() {
    p && ((p.onended = p.onerror = null), p.pause(), (p = null));
    select("#listen").innerHTML = c("vol") + "听题";
    select("#listen").setAttribute("aria-pressed", "false");
    select("#listen").title = "听题";
  }
  function te() {
    if (p) {
      S();
      return;
    }
    Object.values(oA).forEach((t) => t.pause());
    const A = (p = new Audio(SA(E.id))),
      e = select("#listen");
    e.innerHTML = c("stop") + "停止";
    e.setAttribute("aria-pressed", "true");
    e.title = "停止朗读";
    A.onended = () => {
      p === A && S();
    };
    A.onerror = () => {
      p === A && (S(), aA("请检查题目音频文件"));
    };
    A.play().catch(() => {
      p === A && (S(), aA("请再次点听题"));
    });
  }
  function aA(A) {
    const e = select("#toast");
    clearTimeout(kA);
    e.hidden = false;
    e.textContent = A;
    kA = setTimeout(() => (e.hidden = true), 1850);
  }
  function lA(A, e) {
    S();
    select("#toast").hidden = true;
    select("#title").textContent = A;
    GA.innerHTML = e;
    H.open || H.showModal();
    GA.scrollTop = 0;
  }
  function EA() {
    H.open && H.close();
  }
  H.addEventListener("click", (A) => {
    if (A.target === H) {
      let e = H.getBoundingClientRect();
      (A.clientX < e.x || A.clientX > e.right || A.clientY < e.y || A.clientY > e.bottom) && EA();
    }
  });
  function BA() {
    select("#won").textContent = B.size;
    select("#errorDot").hidden = !D.size;
    select("#track").innerHTML = P(12)
      .map(
        (A) =>
          '<span class="' + (B.has(g * 12 + A) ? "won " : "") + (l % 12 === A ? "current" : "") + '"></span>',
      )
      .join("");
    select("#track").title = "本主题已答对 " + P(12).filter((A) => B.has(g * 12 + A)).length + " 题";
  }
  function OA(A, e = false) {
    if (!x[A]) return;
    EA();
    S();
    select("#toast").hidden = true;
    const t = E;
    l = A;
    E = x[A];
    n = Ae[E.s];
    g = n.g;
    QA[g] = l;
    j = -1;
    G = false;
    J = false;
    Z = false;
    (!t || t.s !== E.s || e) && (R = g === 2);
    L = false;
    d = [];
    document.body.dataset.group = g;
    sA(".tabs button").forEach((i) => i.setAttribute("aria-pressed", +i.dataset.topic === g));
    select("#qnum").innerHTML = c("flag") + "第 <b>" + ((l % 12) + 1) + "</b> / 12 题" + c("down");
    select("#question").textContent = E.t;
    select("#options").innerHTML = E.opts
      .map(
        (i, a) =>
          '<button data-answer="' +
          a +
          '" aria-pressed="false"><b>' +
          "ABCD"[a] +
          "</b><span>" +
          i.replace(/^-/, "−") +
          "</span></button>",
      )
      .join("");
    select("[data-do=prev]").disabled = l === 0 && !h.length;
    select("[data-do=next]").innerHTML = l === 59 && !h.length ? "看成绩" + c("star") : "下一题" + c("right");
    select("#notice").hidden = true;
    select("#notice").textContent = "";
    select("[data-do=hint]").disabled = false;
    BA();
    rA();
    V();
    gA();
  }
  function v(A, e = true) {
    e && (h = []);
    OA(A, true);
    window.scrollTo(0, 0);
  }
  function X(A, e) {
    const t = select("#notice");
    t.className = A;
    t.hidden = !e;
    t.textContent = e;
  }
  function V() {
    sA("#options button").forEach((e, t) => {
      e.disabled = G;
      e.setAttribute("aria-pressed", String(t === j));
      e.classList.toggle("correct", G && t === j);
      e.classList.toggle("bad", Z && t === j);
    });
    const A = select("#submit");
    A.innerHTML = G
      ? (h.length
          ? h.some((e) => D.has(e))
            ? "下一道错题"
            : "完成复习"
          : l === 59
            ? "查看成绩"
            : l % 12 === 11
              ? "下个主题"
              : "下一题") + c("right")
      : c("check") + "提交答案";
    A.classList.toggle("next", G);
  }
  function jA(A) {
    G || A < 0 || A >= 4 || ((j = A), (Z = false), (J = false), X("", ""), V(), y("choose"));
  }
  function ie() {
    G || ((J = !J), J ? (X("clue", E.h), y("hint")) : X("", ""));
  }
  function vA() {
    if (G) {
      uA();
      return;
    }
    if (j < 0) {
      aA("先选一个答案吧！");
      y();
      return;
    }
    if ((S(), (J = false), j !== E.ans)) {
      Z = true;
      D.add(l);
      gA();
      BA();
      V();
      y("wrong");
      X("error", "再试一次。" + E.h);
      return;
    }
    if (
      ((G = true),
      (Z = false),
      B.add(l),
      D.delete(l),
      gA(),
      BA(),
      V(),
      (select("[data-do=hint]").disabled = true),
      X("positive", "答对了！" + E.e),
      y(B.size === 60 || P(12).every((A) => B.has(g * 12 + A)) ? "finish" : "correct"),
      typeof document.body.animate == "function" && !matchMedia("(prefers-reduced-motion:reduce)").matches)
    ) {
      select("#score").animate(
        [
          {
            transform: "scale(1)",
          },
          {
            transform: "scale(1.2) rotate(-6deg)",
          },
          {
            transform: "scale(1)",
          },
        ],
        {
          duration: 480,
        },
      );
      const e = select("#options"),
        t = e.getBoundingClientRect();
      for (let i = 0; i < 14; i++) {
        const a = document.createElement("span");
        a.className = "burst";
        a.innerHTML = c("star");
        document.body.append(a);
        a.style.left = t.x + t.width / 2 + "px";
        a.style.top = t.y + t.height / 2 + "px";
        a.animate(
          [
            {
              transform: "scale(0)",
            },
            {
              transform:
                "translate(" +
                (Math.random() - 0.5) * t.width +
                "px," +
                (-60 - Math.random() * 160) +
                "px) rotate(58deg)",
              opacity: 0,
            },
          ],
          {
            duration: 710 + i * 25,
            easing: "ease-out",
          },
        ).onfinish = () => a.remove();
      }
    }
  }
  function uA(A = 1) {
    if (h.length) {
      const e = h.indexOf(l),
        t = h.filter((i) => D.has(i));
      if (!t.length) {
        h = [];
        select("[data-do=prev]").disabled = l === 0;
        select("[data-do=next]").innerHTML = l === 59 ? "看成绩" + c("star") : "下一题" + c("right");
        V();
        dA();
        return;
      }
      for (let i = 1; i <= h.length; i++) {
        const a = h[(e + i * A + h.length) % h.length];
        if (t.includes(a)) {
          if (a === l) {
            dA();
            return;
          }
          v(a, false);
          return;
        }
      }
    }
    if (l === 59 && A === 1) {
      JA();
      return;
    }
    l + A >= 0 && v(l + A);
  }
  function nA(A, e) {
    return '<button class="primary" data-do="' + A + '">' + e + c("right") + "</button>";
  }
  function WA() {
    let A = "";
    for (let e = 0; e < 5; e++) {
      const t = P(12).map((i) => i + 12 * e);
      A +=
        '<div class="group"><h3>' +
        c(ee[e]) +
        iA[e] +
        "<small>" +
        t.filter((i) => B.has(i)).length +
        ' / 12</small></h3><div class="picks">' +
        t
          .map(
            (i) =>
              '<button data-jump="' +
              i +
              '" class="' +
              (B.has(i) ? "passed " : "") +
              (D.has(i) ? "missed " : "") +
              (l === i ? "here" : "") +
              '" aria-label="' +
              iA[e] +
              "第 " +
              ((i % 12) + 1) +
              ' 题">' +
              ((i % 12) + 1) +
              "</button>",
          )
          .join("") +
        "</div></div>";
    }
    lA("选择题目", '<p class="legendText">绿色勾表示答对过，红点表示需要再练习。</p>' + A);
  }
  function dA() {
    const A = [...D];
    let e =
      '<div class="empty"><img src="' +
      fA("duck") +
      '" alt=""><h3>错题本是空的</h3><p>答错的题会存到这里，重新答对后自动移除。</p></div>' +
      nA("close", "继续练习");
    A.length &&
      (e =
        '<p class="legendText">还有 ' +
        A.length +
        " 题要练习，答对后自动移出错题本。</p>" +
        nA("retry", "按顺序再练一次") +
        '<div class="missList">' +
        A.map(
          (t) =>
            '<button data-review="' +
            t +
            '"><small>' +
            iA[Math.floor(t / 12)] +
            " · 第 " +
            ((t % 12) + 1) +
            " 题</small><span>" +
            x[t].t +
            "</span></button>",
        ).join("") +
        "</div>");
    lA("错题本", e);
  }
  function JA() {
    let A = '<div class="result">' + c("star") + "<h3>答对 " + B.size + " / 60 题</h3></div>";
    for (let e = 0; e < 5; e++) {
      const t = P(12).filter((i) => B.has(e * 12 + i)).length;
      A +=
        '<div class="summary"><b>' +
        iA[e] +
        '</b><div><span style="width:' +
        (t / 12) * 100 +
        '%"></span></div><small>' +
        t +
        " / 12</small></div>";
    }
    lA(
      "学习记录",
      A +
        '<p class="legendText">' +
        (IA ? "每道题只计一颗星，记录保存在当前浏览器。" : "当前浏览器限制存储，仅这次打开时可保留进度。") +
        "</p>" +
        nA(
          D.size ? "wrong" : B.size === 60 ? "list" : "first",
          D.size ? "去复习错题" : B.size === 60 ? "自由选题" : "继续未完成的题",
        ),
    );
  }
  function oe() {
    lA(
      "读图小课堂",
      '<div class="intro"><img src="' +
        fA("duck") +
        '" alt=""><p>先看标题和单位，再读数据。点图中的日期或扇形可以看详细记录。</p></div><article><h3>气温折线图</h3><p>横着找星期，竖着读气温。橙色实线是最高气温，蓝色虚线是最低气温。0℃ 以下的数表示零下气温。</p><h3>降水柱状图</h3><p>柱子越高，降水量越大。标着 0 表示没有降水，单位是毫米。</p><h3>记录表和高低温</h3><p>先找到日期，再看对应的天气、温度或降水量。用当天最高气温减去最低气温，就是当天的温差。</p><h3>天气扇形图</h3><p>整个圆代表 100%。想知道某种天气有几天，可以用总天数乘这种天气所占的百分数。</p><h3>动手试试</h3><p>点“比一比”后，选两天或两种天气就能比较。选好答案再提交，答错时可以看提示重试。顶部喇叭控制音效，“听题”单独播放普通话语音。</p><p>所有地点与数据都为数学练习编写。每道题只计一颗星，点星星可以查看学习记录。</p></article>' +
        nA("close", "开始练习"),
    );
  }
  const ge = {
    sound: () => {
      M = !M;
      KA();
      gA();
      M && y();
      aA(M ? "音效已开启" : "音效已关闭");
    },
    table: () => {
      R = !R;
      rA();
    },
    zoom: wA,
    compare: () => {
      L = !L;
      d = [];
      mA();
    },
    list: WA,
    wrong: dA,
    help: oe,
    record: JA,
    close: EA,
    hint: ie,
    listen: te,
    prev: () => uA(-1),
    next: () => uA(1),
    submit: vA,
    retry: () => {
      h = [...D];
      h.length && v(h[0], false);
    },
    first: () => {
      let A = x.findIndex((e, t) => !B.has(t));
      A >= 0 && v(A);
    },
  };
  document.addEventListener("click", (A) => {
    const e = A.target.closest("button,[data-item]");
    if (!e || e.disabled) return;
    const { item: t, topic: i, do: a, answer: C, jump: s, review: m } = e.dataset;
    if (t !== undefined) {
      $A(+t);
      return;
    }
    if (C !== undefined) {
      jA(+C);
      return;
    }
    if (a) {
      ["listen", "sound", "submit", "hint"].includes(a) || y();
      ge[a]();
      return;
    }
    if ((y(), i !== undefined)) {
      let b = +i,
        Y = QA[b];
      (!Number.isInteger(Y) || Math.floor(Y / 12) !== b) && (Y = b * 12);
      b === g && !h.length ? WA() : v(Y);
      return;
    }
    s !== undefined && v(+s);
    m !== undefined && ((h = [...D]), v(+m, false));
  });
  document.addEventListener("keydown", (A) => {
    if (!(H.open || A.altKey || A.ctrlKey || A.metaKey)) {
      if (document.body.classList.contains("wide")) {
        A.key === "Escape" && wA();
        return;
      }
      if (/^[1-4a-d]$/i.test(A.key)) {
        const e = "ABCD".indexOf(A.key.toUpperCase());
        jA(e >= 0 ? e : +A.key - 1);
      } else
        A.key === "Enter" &&
          (A.target === document.body || A.target.hasAttribute("data-answer")) &&
          (A.preventDefault(), vA());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && S();
  });
  KA();
  OA(l, true);
})();
