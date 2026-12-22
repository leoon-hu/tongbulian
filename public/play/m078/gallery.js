(() => {
  const bt = {
      museum: "m2 8 10-5 10 5v2H2z M5 12v6m4.7-6v6m4.6-6v6m4.7-6v6M2 21h20",
      compass: "M12 5V2M10 7 3 21m11-14 7 14M3 13q9 7 18 0M14.4 6a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0Z",
      quiz: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2m0-2h8v5H8zM8.5 14l2.5 2.5L16 11",
      stamp:
        "M5 21h14M3 18v-2a4 4 0 0 1 4-4h2a5 5 0 0 0-.5-3.9A4 4 0 1 1 15.5 8a5 5 0 0 0-.5 4h2a4 4 0 0 1 4 4v2Z",
      audio: "M3 15V9h4l5-4v14l-5-4ZM16 8q4 4 0 8m3-11q7 7 0 14",
      mute: "M3 15V9h4l5-4v14l-5-4ZM16 9l6 6m0-6-6 6",
      close: "m5 5 14 14M19 5 5 19",
      next: "m9 5 7 7-7 7",
      prev: "m15 5-7 7 7 7",
      arrow: "M3 12h18m-7-7 7 7-7 7",
      book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
      head: "M3 15v-3a9 9 0 1 1 18 0v3M7 13H4a1 1 0 0 0-1 1v4a2 2 0 0 0 2 2h2zm10 0h3a1 1 0 0 1 1 1v4a2 2 0 0 1-2 2h-2z",
      pause: "M8 5v14m8-14v14",
      play: "M7 4v16l13-8Z",
      redo: "M4 4v6h6m-6 0a8.5 8.5 0 1 1-.1 4",
      grid: "M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7Z",
      history: "M3 6v5h5m-5 0a9 9 0 1 1 2 7M12 7v5l4 2",
      pin: "M12 22C10 19 4 15 4 9a8 8 0 1 1 16 0c0 6-6 10-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
      check: "M4 12l5 5L20 6",
      trophy: "M7 4h10v6a5 5 0 0 1-10 0zm0 2H2q0 6 5 6m10-6h5q0 6-5 6m-5 3v5m-4 1h8",
      sun: "M12 2v3m0 14v3m-10-10h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
    },
    w = (e) =>
      `<svg class="ic ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${bt[e]}"/></svg>`,
    ht = `<svg viewBox="0 0 64 62" fill="none" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
<g stroke="#15594e" stroke-width="2.3"><path d="M9 30q7-4 21 2 13-6 22-2v22q-11-3-22 2-11-5-21-2Z" fill="#fbf4de"/>
<path d="M30 32v22M5 33v23q13-2 25 2 12-4 26-2V33M13 35q6-2 13 2m-13 4q7-1 13 2m-13 3q7-1 13 2m8-11q8-4 14-2m-14 8q8-3 14-2m-14 7q8-3 14-2"/>
<path d="M13 28a17 17 0 1 1 34 0" fill="#ffecb4" stroke="#b27a2d"/><path d="M15 21h30M30 7q-9 8-7 21m7-21q9 8 7 21M16 15q14 5 28 0" stroke="#b27a2d" stroke-width="1.7"/>
<path d="M30 32Q2 31 3 24q0-4 10-7m34 0q13 3 9 7-4 6-26 8Z" stroke-width="2.5"/><path d="M51 2l1.8 5.3L58 9l-5.2 1.7L51 16l-2-5.3L44 9l5-1.7Z" fill="#ce8a28" stroke="none"/></g></svg>`,
    pt = `<svg viewBox="0 0 300 300" fill="none" stroke="currentColor" aria-hidden="true">
<circle cx="150" cy="150" r="109"/><circle cx="150" cy="150" r="118"/><circle cx="150" cy="150" r="81"/>
<circle cx="150" cy="150" r="98" stroke-dasharray="1 4" stroke-width="6"/>
${Array.from(
  {
    length: 8,
  },
  (e, t) =>
    `<g transform="rotate(${45 * t} 150 150)"><path d="M139 130 150 ${t % 2 ? 37 : 4}V150Z" fill="currentColor"/><path d="M161 130 150 ${t % 2 ? 37 : 4}V150Z"/></g>`,
).join("")}<circle cx="150" cy="150" r="16"/></svg>`;
  function T(e, t, a = "0 0 320 196") {
    return `<svg viewBox="${a}" role="img" aria-label="${t}" class="diagram" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`;
  }
  const G = (e, t) =>
    Array.from(
      {
        length: e,
      },
      (a, o) => t(o),
    ).join("");
  function p(e, t, a = false) {
    return `<button type="button" data-do="${e}" ${a ? "disabled" : ""}>${t}</button>`;
  }
  function z(e, t, a) {
    const o = () => {
      let [n, r, s, l, d] = t();
      e.innerHTML = `<div class="hands"><p>${n}</p><div class="visual">${r}</div><div class="value" aria-live="polite">${s}</div><div class="options">${l}</div><p class="aside">${d}</p></div>`;
    };
    e.onclick = (n) => {
      const r = n.target.closest("[data-do]");
      if (!r || r.disabled) return;
      const s = r.dataset.do;
      M(a(s) || "tap");
      o();
      const l = e.querySelector('[data-do="' + s + '"]');
      !n.detail &&
        l &&
        l.focus({
          preventScroll: true,
        });
    };
    o();
  }
  function mt(e) {
    let t = 179;
    const a = (o) => String(o).padStart(2, "0");
    z(
      e,
      () => {
        const o = Math.floor(t / 60) % 24,
          n = t % 60;
        return [
          "给时钟加 1 分钟，观察分针和时针。",
          T(
            `<g transform="translate(160 98)"><circle r="92" fill="#efd8ad" stroke="#b08338" stroke-width="2"/><circle r="86" fill="#fffdfa" stroke="#d6b077"/>
  ${G(60, (s) => `<path transform="rotate(${6 * s})" d="M0 -81V-${s % 5 ? 78 : 73}" stroke="${s % 5 ? "#c8b797" : "#2f6357"}" stroke-width="${s % 5 ? 1.4 : 2.6}"/>`)}
  ${G(12, (s) => `<text x="${63 * Math.sin((s * Math.PI) / 6)}" y="${5 - 63 * Math.cos((s * Math.PI) / 6)}" font-size="15">${s || 12}</text>`)}
  <path d="M0 9V-44" stroke="#13594f" stroke-width="7" transform="rotate(${30 * o + n * 0.5})"/>
  <path d="M0 10V-67" stroke="#c46a2b" stroke-width="4" transform="rotate(${n * 6})"/><circle r="5" fill="#f0c278" stroke="#955c22"/></g>`,
            "时钟",
          ),
          `${a(o)} : ${a(n)}　<small>${o} 时 ${n} 分</small>`,
          p("one", "＋1 分钟") + p("ten", "＋10 分钟") + p("reset", "重来"),
          n === 0
            ? "分针走了一整圈。60 分钟换成 1 小时。"
            : "长的是分针，短的是时针。每走过 60 小格，时针就前进一大格。",
        ];
      },
      (o) => {
        if (((t = o === "reset" ? 179 : (t + (o === "ten" ? 10 : 1)) % 1440), t % 60 === 0)) return "star";
      },
    );
  }
  function gt(e) {
    let t = false,
      a = false;
    z(
      e,
      () => {
        const o = Number(t) * 3 + Number(a) * 2;
        return [
          "把圆饼分成 6 等份，点下面的按钮给饼块涂色。",
          T(
            `<circle cx="160" cy="98" r="91" fill="#d9a958"/><g transform="translate(160 98)">${G(6, (r) => `<path transform="rotate(${r * 60})" d="M0 0V-87A87 87 0 0 1 75.344 -43.5Z" stroke="#fff9eb" stroke-width="2.5" fill="${t && r < 3 ? "#349782" : a && r >= 3 && r < 5 ? "#e5a045" : "#ffefc8"}"/>`)}
  ${G(6, (r) => `<text x="${58 * Math.sin(((r + 0.5) * Math.PI) / 3)}" y="${5 - 58 * Math.cos(((r + 0.5) * Math.PI) / 3)}" style="fill:${t && r < 3 ? "white" : "#694416"}">1/6</text>`)}</g>`,
            "分为六等份的圆饼",
          ),
          t && a ? "1/2 + 1/3 = 5/6" : o ? `${t ? "1/2" : "1/3"} = ${o}/6` : "已选 0 份，共 6 份",
          p("a", (t ? "去掉" : "加上") + " 1/2") + p("b", (a ? "去掉" : "加上") + " 1/3") + p("c", "清空"),
          t && a
            ? "绿色 3 份和金色 2 份合起来，还差 1 份就满一张。"
            : "半张是 3 份，三分之一张是 2 份。两种颜色不会重叠。",
        ];
      },
      (o) => {
        if ((o === "a" ? (t = !t) : o === "b" ? (a = !a) : (t = a = false), t && a)) return "star";
      },
    );
  }
  function vt(e) {
    let t = 0;
    z(
      e,
      () => [
        "圆规张开到线段 AB 的长度，保持这个开口。",
        T(
          `${t > 0 ? '<circle cx="114" cy="103" r="92" fill="#31897414" stroke="#167562" stroke-width="2.4"/>' : ""}${t > 1 ? '<circle cx="206" cy="103" r="92" fill="#d5943019" stroke="#bc7d25" stroke-width="2.4"/>' : ""}
  ${t > 2 ? '<path d="M114 103 160 23.326 206 103Z" stroke-width="3" stroke="#14574b" fill="#90dbc7"/>' : ""}
  <path d="M114 103H206" stroke="#214840" stroke-width="3"/>
  <circle cx="114" cy="103" r="4" fill="#214840"/><circle cx="206" cy="103" r="4" fill="#214840"/>
  <text x="109" y="126">A</text><text x="211" y="126">B</text>${t > 1 ? '<circle cx="160" cy="23.326" r="4" fill="#be5e22"/><text x="160" y="16">C</text>' : ""}`,
          "以线段两端为圆心画圆，取上方交点构造等边三角形",
          "0 -3 320 207",
        ),
        ["先看线段 AB", "以 A 为圆心", "两圆相交，取上面的点 C", "AB = AC = BC"][t],
        p("back", "后退", t === 0) + p("next", ["画第一个圆", "画第二个圆", "连出三角形", "再画一次"][t]),
        [
          "第一步，圆规的针尖放在 A 点。",
          "第二步，针尖移到 B 点，再画一个同样大的圆。",
          "把 C 和两个端点分别连起来，会出现什么图形？",
          "AC 和 BC 各是一个圆的半径，它们都等于 AB。",
        ][t],
      ],
      (a) => {
        if (((t = a === "back" ? t - 1 : (t + 1) % 4), t === 3)) return "star";
      },
    );
  }
  function kt(e) {
    let t = 14,
      a = 12;
    z(
      e,
      () => {
        let o = Math.min(263 / t, 163 / a),
          n = 160 - (t * o) / 2,
          r = 109 - (a * o) / 2;
        return [
          "每小格是 1 平方步。调整长和宽，看看面积。",
          T(
            `<text x="160" y="${r - 9}">长 ${t} 步</text><g transform="translate(${n} ${r})">
  ${G(t * a, (l) => `<rect x="${(l % t) * o}" y="${Math.floor(l / t) * o}" width="${o}" height="${o}" stroke="#fffbed" stroke-width="1.2" fill="${Math.floor(l / t) % 2 ? "#95bc6b" : "#65a87b"}"/>`)}
  <text x="-15" y="${(a * o) / 2 + 5}">${a}</text></g>`,
            "按行排列的田地方格",
          ),
          `${t} × ${a} = ${t * a} 平方步`,
          p("a", "长 −", t <= 2) +
            p("b", "长 ＋", t >= 14) +
            p("c", "宽 −", a <= 2) +
            p("d", "宽 ＋", a >= 12) +
            p("r", "原题"),
          `每行 ${t} 格，共 ${a} 行。宽增加 1 步，就会增加 ${t} 个小方格。`,
        ];
      },
      (o) => {
        o === "r" ? ((t = 14), (a = 12)) : o === "a" ? t-- : o === "b" ? t++ : o === "c" ? a-- : a++;
      },
    );
  }
  function Mt(e) {
    let t = 6;
    z(
      e,
      () => {
        const a = Array.from(
            {
              length: t,
            },
            (r, s) => [160 + 88 * Math.cos((2 * s * Math.PI) / t), 98 + 88 * Math.sin((2 * s * Math.PI) / t)],
          ),
          o = (100 * t * Math.sin((2 * Math.PI) / t)) / (2 * Math.PI);
        return [
          "每次把边数加倍，观察金色空隙的变化。",
          T(
            `<circle cx="160" cy="98" r="88" fill="#f3cf7a" stroke="#b77c26" stroke-width="2"/>
  <polygon points="${a.map((r) => r.join(",")).join(" ")}" fill="#90d4bd" stroke="#0e6451" stroke-width="2"/>
  ${t < 50 ? a.map(([r, s]) => `<path d="M160 98L${r} ${s}" stroke="#277961" opacity=".38"/><circle cx="${r}" cy="${s}" r="2.5" fill="#0b574d"/>`).join("") : ""}
  <circle cx="160" cy="98" r="3" fill="#0b574d"/>`,
            "圆内接正" + t + "边形",
          ),
          `正 ${t} 边形　<small>占圆面积约 ${o.toFixed(2)}%</small>`,
          p("less", "边数减半", t === 6) + p("more", "边数加倍", t >= 96) + p("reset", "重来"),
          t > 24
            ? "即使肉眼看不见，直边和弧之间仍然留有小空隙。"
            : "绿色是多边形。边数越多，多边形的面积越接近圆的面积。",
        ];
      },
      (a) => {
        t = a === "reset" ? 6 : a === "more" ? t * 2 : t / 2;
      },
    );
  }
  function xt(e) {
    let t = 6;
    z(
      e,
      () => {
        const a = Math.PI * t,
          o = 7.3 * t;
        return [
          "换一个大小不同的圆，比较周长和直径。",
          T(
            `<circle cx="160" cy="96" r="${o}" fill="#c4ebdc" stroke="#16715d" stroke-width="4"/><path d="M${160 - o} 96h${o * 2}" stroke="#bb6c1e" stroke-width="3"/>
  <text x="160" y="${84 - o}">周长约 ${a.toFixed(2)} 厘米</text><text x="160" y="${119 + o}">直径 ${t} 厘米</text>`,
            "标示直径和周长的圆",
          ),
          "<small>周长 ÷ 直径 = π ≈ 3.14159265</small>",
          p("minus", "缩小", t <= 2) + p("plus", "放大", t >= 10) + p("redo", "重来"),
          "祖冲之给出的范围是 3.1415926 < π < 3.1415927。显示的周长已四舍五入。",
        ];
      },
      (a) => {
        t = a === "redo" ? 6 : t + (a === "plus" ? 2 : -2);
      },
    );
  }
  function yt(e) {
    const t = [
      [3, 2],
      [2, 3],
      [4, 1],
      [1, 4],
      [5, 3],
    ];
    let a = 0,
      o = 0,
      n = 0;
    z(
      e,
      () => {
        const [r, s] = t[n],
          l = r === a && s === o;
        return [
          `找到宝藏 (${r}, ${s})，先看横向，再看纵向。`,
          T(
            `${G(6, (d) => `<path d="M${75 + 34 * d} 13V183M75 ${183 - d * 34}H245" stroke="#9fbcae" stroke-width="1.2"/><text x="${75 + 34 * d}" y="202">${d}</text><text x="57" y="${188 - d * 34}">${d}</text>`)}
  <path d="M75 12V183H250" stroke="#245c51" stroke-width="2.5"/>
  <path d="M75 183h${34 * a}v-${34 * o}" stroke="#c57d31" stroke-width="3.5" stroke-dasharray="4 4" fill="none"/>
  <circle cx="${75 + a * 34}" cy="${183 - o * 34}" r="10" fill="${l ? "#ee9e22" : "#087165"}" stroke="white" stroke-width="3"/>`,
            "坐标网格",
            "0 0 320 210",
          ),
          l ? "找到宝藏啦！" : `现在的位置　(${a}, ${o})`,
          p("l", "←", !a) +
            p("r", "→", a === 5) +
            p("u", "↑", o === 5) +
            p("d", "↓", !o) +
            p("next", l ? "下一张" : "换一张"),
          "左下角是原点。向右一步，第一个数加 1。向上一步，第二个数加 1。",
        ];
      },
      (r) => {
        if (
          (r === "next"
            ? ((n = (n + 1) % t.length), (a = o = 0))
            : ((a += r === "l" ? -1 : r === "r" ? 1 : 0), (o += r === "d" ? -1 : r === "u" ? 1 : 0)),
          a === t[n][0] && o === t[n][1])
        )
          return "star";
      },
    );
  }
  const wt = [mt, gt, vt, kt, Mt, xt, Lt, qt, Ht, yt, Et, Qt];
  function Lt(e) {
    let t = [true, true, true, true, true],
      a = "5 − 0 = 5";
    const o = `<svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="26" r="20" fill="#b9772a" stroke="#87501d" stroke-width="2"/>
    <circle cx="24" cy="22" r="20" fill="#f7be55" stroke="#925420" stroke-width="2"/>
    <circle cx="24" cy="22" r="16.5" fill="#ffdb7e" stroke="#b57527" stroke-width="1.5"/>
    <circle cx="24" cy="22" r="14" fill="none" stroke="#ad7133" stroke-width="1.5" stroke-dasharray="1.5 3.39"/>
    <path d="M24 11l3.1 7.9L35 22l-7.9 3.1L24 33l-3.1-7.9L13 22l7.9-3.1Z" fill="#d59132" stroke="#a76828" stroke-width="1.4"/>
    <circle cx="24" cy="22" r="3.3" fill="#fff3b4"/>
    <path d="M10 13q4-7 12-7" stroke="#fff8be" fill="none" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
      n = (s) =>
        t
          .map((l, d) =>
            l === s
              ? `<button type="button" class="alg-coin" data-alg-coin="${d}" aria-label="${s ? "拿走" : "放回"}第${d + 1}枚钱币">${o}</button>`
              : '<i class="alg-empty" aria-hidden="true"></i>',
          )
          .join("");
    function r() {
      const s = t.filter(Boolean).length;
      e.innerHTML = `<section class="alg-lab alg-zero">
      <p class="alg-text">点钱币，把盘里的 5 枚钱币一枚枚拿走，再试着放回。</p>
      <div class="alg-tray">
        <div class="alg-side"><b>盘里</b><strong>${s} 枚</strong></div>
        <div class="alg-row">${n(true)}</div>
        <div class="alg-side"><b>已拿走</b><strong>${5 - s} 枚</strong></div>
        <div class="alg-row">${n(false)}</div>
      </div>
      <div class="alg-formula" role="status">${a}</div>
      <div class="alg-actions">
        <button type="button" class="alg-primary" data-alg-tool="take" ${s ? "" : "disabled"}>拿走一枚</button>
        <button type="button" data-alg-tool="put" ${s === 5 ? "disabled" : ""}>放回一枚</button>
        <button type="button" data-alg-tool="reset">重来</button>
      </div>
      <p class="alg-note">${s === 0 ? "全拿走了！5 − 5 = 0，盘里一枚也没有。" : "加上或减去 0，数量都不会改变。"}<span class="alg-pair"><b>${s} + 0 = ${s}</b><b>${s} − 0 = ${s}</b></span></p>
    </section>`;
    }
    e.onclick = (s) => {
      const l = s.target.closest("button");
      if (!l || l.disabled || !e.contains(l)) return;
      const { algTool: d, algCoin: f } = l.dataset;
      if (d === "reset") (t.fill(true), (a = "5 − 0 = 5"));
      else {
        const i = f !== undefined ? Number(f) : t.indexOf(d === "take");
        if (i < 0 || i > 4 || (!d && f === undefined)) return;
        const c = t.filter(Boolean).length;
        t[i] = !t[i];
        a = t[i] ? c + " + 1 = " + (c + 1) : "5 − " + (6 - c) + " = " + (c - 1);
      }
      r();
      typeof M == "function" && M(t.some(Boolean) ? "tap" : "star");
    };
    r();
  }
  function qt(e) {
    let t = 0;
    function a(s, l) {
      return `<g class="alg-bead" transform="translate(${s} ${l})">
      <circle r="9" fill="#167568" stroke="#113e38" stroke-width="1.8"/>
      <circle r="6.8" cx="-1" cy="-1" fill="#41a792"/>
      <ellipse rx="2.8" ry="1.9" cx="-2.5" cy="-4" fill="#b5e5cb"/>
    </g>`;
    }
    function o(s, l) {
      const d = (f, i) =>
        Array.from(
          {
            length: f,
          },
          (c, u) => a(l + (u - (f - 1) / 2) * 20, i),
        ).join("");
      return d(Math.min(s, 4), 128) + d(Math.max(0, s - 4), 108);
    }
    function n(s) {
      return `<g transform="translate(${s} 0)" stroke="#825020" stroke-width="2" stroke-linejoin="round">
      <path d="M-60 139L0 34L60 139" fill="none" stroke="#977134"/>
      <circle cy="34" r="4.5" fill="#eabe68"/>
      <path d="M-64 139Q-51 160 0 160T64 139Z" fill="#c28a40"/>
      <path d="M-58 141Q-41 154 0 154T58 141Z" fill="#edc477" stroke="none"/>
      <rect x="-66" y="137" width="132" height="6" rx="3" fill="#ffda8c"/>
    </g>`;
    }
    function r() {
      const s = 3 - t,
        l = 8 - t,
        d = s ? 54 : 80;
      e.innerHTML = `<section class="alg-lab alg-balance">
      <p class="alg-text">珠子都一样重，忽略空袋的重量。两边各取走一颗，天平还会平衡吗？</p>
      <svg class="alg-scale" viewBox="0 0 360 202" role="img" aria-label="天平平衡，左盘有一袋和 ${s} 颗珠子，右盘有 ${l} 颗">
        <ellipse cx="180" cy="178" rx="44" ry="5" fill="#ac7e3b" opacity=".19"/>
        <g stroke="#74532f" stroke-width="2.4" stroke-linejoin="round">
          <path d="M169 157L176 33H184L191 157Z" fill="#c69550"/>
          <path d="M180 43V154" stroke="#f7d78f" stroke-width="4"/>
          <path d="M156 170Q160 154 171 151H189Q200 154 204 170Z" fill="#d7a75f"/>
          <rect x="147" y="168" width="66" height="10" rx="4" fill="#b8803d"/>
          <path d="M180 40L174 19L180 8L186 19Z" fill="#ebcb78"/>
          <rect x="74" y="29" width="212" height="10" rx="5" fill="#cf9950"/>
          <path d="M82 32H278" stroke="#ffe4a0"/>
          <circle cx="180" cy="34" r="10.4" fill="#ffe1a2"/>
          <circle cx="180" cy="34" r="4" fill="#185d53"/>
        </g>
        ${n(80)}${n(280)}
        <g transform="translate(${d} 0)" stroke="#874d23" stroke-width="2.2" stroke-linejoin="round">
          <path fill="#db9953" d="M-7 92L-13 79L-2 82L6 78L13 81L7 92Z"/>
          <path fill="#efb970" d="M-8 93Q-23 108-22 126Q-21 137-12 137H13Q24 137 22 123Q21 106 8 93Z"/>
          <path fill="none" stroke="#fff0b7" stroke-width="3" stroke-linecap="round" d="M-15 119q0-8 7-16"/>
          <path stroke="#975621" stroke-width="4.6" stroke-linecap="round" d="M-10 92H10"/>
          <text x="0" y="128" text-anchor="middle" stroke="none" fill="#613a20" font-size="26" font-weight="800">${s ? "?" : "5"}</text>
        </g>
        ${o(s, 106)}${o(l, 280)}
        <g font-size="15.5" font-weight="700" fill="#13594f" text-anchor="middle">
          <text x="80" y="184">${s ? "一袋和 " + s + " 颗" : "一袋"}</text>
          <text x="280" y="184">${l} 颗</text>
        </g>
      </svg>
      <div class="alg-formula" role="status">${s ? "一袋 + " + s + " 颗 = " + l + " 颗" : "一袋 = 5 颗"}</div>
      <div class="alg-actions">
        <button type="button" class="alg-primary" data-alg-tool="subtract" ${s ? "" : "disabled"}>${s ? "两边各取一颗" : "两边各取走了 3 颗"}</button>
        <button type="button" data-alg-tool="reset">重来</button>
      </div>
      <p class="alg-note">${s ? "两边已经各取走 " + t + " 颗。两边减少相同的重量，天平仍然平衡。" : "左边只剩一袋，右边剩 8 − 3 = 5 颗。天平平衡，所以袋里有 5 颗珠子。"}</p>
    </section>`;
    }
    e.onclick = (s) => {
      const l = s.target.closest("[data-alg-tool]");
      !l ||
        l.disabled ||
        !e.contains(l) ||
        ((t = l.dataset.algTool === "reset" ? 0 : Math.min(3, t + 1)),
        r(),
        typeof M == "function" && M(t === 3 ? "star" : "tap"));
    };
    r();
  }
  function Ht(e) {
    const t = [[1]];
    for (let o = 1; o < 7; o++) {
      const n = t[o - 1];
      t.push(
        Array.from(
          {
            length: o + 1,
          },
          (r, s) => (n[s - 1] || 0) + (n[s] || 0),
        ),
      );
    }
    e.innerHTML = `<section class="alg-lab alg-triangle">
    <p class="alg-text">点一个数，看看它怎样得到。每一行的两端都是 1。</p>
    <div class="alg-matrix">
      ${t.map((o, n) => `<div class="alg-level">${o.map((r, s) => `<button type="button" data-alg-cell="${n},${s}" aria-label="第${n + 1}行第${s + 1}个数，${r}">${r}</button>`).join("")}</div>`).join("")}
    </div>
    <div class="alg-formula" role="status"></div>
    <div class="alg-note" aria-live="polite"></div>
  </section>`;
    function a(o, n) {
      const r = t[o],
        s = n === 0 || n === o;
      e.querySelectorAll(".alg-level").forEach((d, f) => {
        d.classList.toggle("alg-current", f === o);
        d.querySelectorAll("button").forEach((i, c) => {
          i.setAttribute("aria-pressed", String(f === o && c === n));
          i.classList.toggle("alg-parent", !s && f === o - 1 && (c === n - 1 || c === n));
        });
      });
      e.querySelector(".alg-formula").textContent = s
        ? o === 0
          ? "顶端从 1 开始"
          : "两端的数始终是 1"
        : "左上 " + t[o - 1][n - 1] + " + 右上 " + t[o - 1][n] + " = " + r[n];
      const l = r.reduce((d, f) => d + f, 0);
      e.querySelector(".alg-note").innerHTML =
        `<b>第 ${o + 1} 行的和是 ${l}</b>${o ? "，是上一行的 2 倍。" : "。"}<span class="alg-row-sum">${o ? r.join(" + ") + " = " + l : "再选下一行，看看总和怎样变化。"}</span>`;
    }
    e.onclick = (o) => {
      const n = o.target.closest("[data-alg-cell]");
      !n ||
        !e.contains(n) ||
        (a(...n.dataset.algCell.split(",").map(Number)), typeof M == "function" && M("tap"));
    };
    a(4, 2);
  }
  function Et(e) {
    const t = [
        ["北岸", 193, 17],
        ["西岛", 110, 100],
        ["东岛", 280, 100],
        ["南岸", 193, 183],
      ],
      a = [
        [0, 1, 74, 55],
        [0, 1, 147, 55],
        [0, 2, 280, 55],
        [1, 2, 207, 100],
        [1, 3, 74, 145],
        [1, 3, 147, 145],
        [2, 3, 280, 145],
      ],
      o = [];
    let n = -1,
      r = -1,
      s = false;
    const l = (i, c) => `left:${(i / 360) * 100}%;top:${c / 2}%`,
      d = `<svg viewBox="0 0 360 200" aria-hidden="true" class="br-water">
    <rect width="360" height="200" fill="#aedbd8"/>
    <g fill="none" stroke="#e7f9ef" stroke-width="2.2" stroke-linecap="round">
      <path d="M10 61q6 4 12 0t12 0M17 68h8M28 140h10M9 146q6 4 12 0t12 0M204 59q7 4 14 0t14 0M192 138q6 4 12 0t12 0M211 145h7M322 55h10M335 145h13M8 103h17M333 96h13"/>
    </g>
    <g fill="#ffedc1" stroke="#6a9f83" stroke-width="2.8">
      <path d="M-4-4H364V35Q328 47 290 37Q258 30 218 36T131 35Q109 30 77 36T-4 34Z"/>
      <path d="M-4 204H364V167Q328 156 294 163Q264 169 214 164T130 166Q106 170 82 163T-4 167Z"/>
      <path d="M44 103Q42 74 86 75L137 74Q174 77 174 100Q174 128 136 125L86 126Q44 126 44 103Z"/>
      <path d="M239 100Q238 76 270 74Q312 71 319 93Q325 118 293 125Q240 133 239 100Z"/>
    </g>
    <g fill="#7dac76" stroke="#47785c" stroke-width="1.8" stroke-linecap="round">
      <path d="M28 16v12m17-7v9m276-14v12M24 184v10m17-15v14m273-9v9m16-10v10"/>
      <circle cx="28" cy="14" r="8"/><circle cx="44" cy="18" r="6"/><circle cx="321" cy="13" r="8"/>
      <circle cx="25" cy="181" r="6"/><circle cx="41" cy="177" r="8"/><circle cx="314" cy="181" r="7"/><circle cx="330" cy="180" r="8"/>
    </g>
    <g stroke="#966b44" stroke-width="1.7" fill="#fff9df">
      <path d="M102 27V14h16v13Zm144 164v-14h16v14Z"/>
      <path fill="#cf7048" d="m98 15 12-10 12 10Zm144 163 12-10 12 10Z"/>
      <path d="M110 27v-6m144 170v-6"/>
    </g>
    ${a
      .map(
        (
          [i, c, u, g],
          m,
        ) => `<g transform="translate(${u} ${g}) rotate(${m === 3 ? 90 : 0})" stroke="#946136" stroke-width="2" stroke-linecap="round">
      <rect x="-11" y="-24" width="22" height="48" rx="2" fill="#edc07e"/>
      <path d="M-10-17h20m-20 34h20M-9-24v48M9-24v48" fill="none"/>
    </g>`,
      )
      .join("")}
  </svg>`;
    function f() {
      const i = a.map(([m, v], Q) => !o.includes(Q) && (m === r || v === r)),
        c = r !== -1 && !i.some(Boolean),
        u = r < 0 ? "请选择起点" : c ? t[r][0] + "无路可走" : "当前在" + t[r][0],
        g = s
          ? "西岛连 5 座桥，其余各连 3 座。进出要成对，只有起点和终点可能是奇数。这里四处都是奇数，无法不重复地走遍七桥。"
          : c
            ? "这里没有可走的桥了。撤销一步换条路，或点重来换个起点。"
            : r < 0
              ? "选北岸、南岸或一座岛作为起点。每座桥只走一次，能走遍所有桥吗？"
              : "点亮起的桥过河。走过的桥会变灰，可以试试换一条路线。";
      e.innerHTML = `<section class="br-lab">
      <div class="br-meter"><strong>${u}</strong><span>已过桥 ${o.length} / 7</span></div>
      <div class="br-map">${d}
        ${t.map(([m, v, Q], V) => `<button type="button" class="br-land${V === r ? " br-here" : ""}" data-br-land="${V}" style="${l(v, Q)}" ${r >= 0 ? "disabled" : ""}>${m}</button>`).join("")}
        ${a
          .map(([m, v, Q, V], I) => {
            const Y = o.includes(I);
            return `<button type="button" class="br-road${Y ? " br-past" : ""}" style="${l(Q, V)}" data-br-edge="${I}" aria-label="${I + 1}号桥，连接${t[m][0]}和${t[v][0]}${Y ? "，已走过" : ""}" ${i[I] ? "" : "disabled"}><b>${Y ? "✓" : I + 1}</b></button>`;
          })
          .join("")}
      </div>
      <div class="br-tools">
        <button type="button" data-br-tool="back" ${n < 0 ? "disabled" : ""}>撤销</button>
        <button type="button" data-br-tool="clear">重来</button>
        <button type="button" class="br-key" data-br-tool="why">${s ? "收起原理" : "看原理"}</button>
      </div>
      <p class="br-msg" role="status">${g}</p>
    </section>`;
    }
    e.onclick = (i) => {
      const c = i.target.closest("button");
      if (!c || c.disabled || !e.contains(c)) return;
      const u = c.dataset;
      if (u.brLand !== undefined && r < 0) r = n = Number(u.brLand);
      else if (u.brEdge !== undefined) {
        const g = Number(u.brEdge),
          [m, v] = a[g];
        if (o.includes(g) || (r !== m && r !== v)) return;
        o.push(g);
        r = r === m ? v : m;
      } else if (u.brTool === "back") {
        if (o.length) {
          const [g, m] = a[o.pop()];
          r = r === g ? m : g;
        } else r = n = -1;
      } else if (u.brTool === "clear") ((o.length = 0), (r = n = -1));
      else if (u.brTool === "why") {
        s = !s;
        f();
        return;
      } else return;
      s = r >= 0 && a.every(([g, m], v) => o.includes(v) || (r !== g && r !== m));
      f();
      typeof M == "function" && M("tap");
    };
    f();
  }
  function Qt(e) {
    const t = [
        ["杏橙", "#f2a06e"],
        ["金黄", "#f2d565"],
        ["湖绿", "#78c9ad"],
        ["天蓝", "#8cbfee"],
      ],
      a = ["松林", "花田", "牧场", "小镇"],
      o = [
        [
          "M177 51L177 13Q151 4 126 15Q101 9 86 28Q67 22 58 42Q23 44 30 67Q5 84 24 104Q11 137 60 153L111 127Z",
          80,
          93,
        ],
        [
          "M177 51L177 13Q202 7 225 18Q257 4 277 36Q310 33 309 55Q344 61 330 85Q357 115 316 130Q319 148 291 153L245 127Z",
          270,
          93,
        ],
        [
          "M111 127L60 153Q76 171 103 166Q128 190 157 176Q177 192 202 177Q223 189 245 171Q274 175 291 153L245 127Z",
          177,
          156,
        ],
        ["M177 51L245 127H111Z", 177, 107],
      ],
      n = [-1, -1, -1, -1];
    let r = 0,
      s = [],
      l = "";
    e.innerHTML = `<section class="co-lab">
    <p class="co-dir">选颜色，再点区域。共边要异色，只在角上碰到可以同色。</p>
    <div class="co-map">
      <svg viewBox="0 0 360 190" aria-label="四个区域的岛屿地图" role="group">
        <path d="M4 45q6 4 12 0t12 0m-22 7h9m320 0h12m-34 108q7 5 14 0t14 0M25 158h12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
        ${o.map(([i, c, u], g) => `<g role="button" data-co-region="${g}" tabindex="0"><path class="co-shape" d="${i}"/><text x="${c}" y="${u}" text-anchor="middle" dy="5">${a[g]}</text></g>`).join("")}
        <g class="co-detail" stroke="#395c4d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="#fffff4">
          <path d="M88 71V61m14 11V62M80 65l8-16 8 16Zm14 0 8-13 8 13Z"/>
          <path d="M247 70V59m18 11V55M240 63l7 5m11-6 7 5m7-6-7 6"/>
          <circle cx="247" cy="56" r="4"/><circle cx="265" cy="51" r="4"/>
          <path d="M168 85V73h17v12Zm-5-11 14-11 14 11Zm14 11v-6M119 157v-14m13 14v-14m-18 5h23m-23 5h23m86 4v-14m13 14v-14m-18 5h23m-23 5h23"/>
        </g>
      </svg>
    </div>
    <div class="co-paints">${t.map(([i, c], u) => `<button type="button" data-co-paint="${u}"><i style="background:${c}"></i>${i}</button>`).join("")}</div>
    <div class="br-tools"><button type="button" data-co-tool="clear">重来</button><button type="button" data-co-tool="check" class="br-key">检查配色</button></div>
    <p class="br-msg" role="status"></p>
  </section>`;
    function d() {
      e.querySelectorAll("[data-co-paint]").forEach((i, c) =>
        i.setAttribute("aria-pressed", String(c === r)),
      );
      e.querySelectorAll("[data-co-region]").forEach((i, c) => {
        const u = t[n[c]];
        i.querySelector(".co-shape").setAttribute("fill", u ? u[1] : "#fff5d9");
        i.setAttribute("aria-label", a[c] + "，" + (u ? u[0] : "未着色"));
        i.classList.toggle("co-wrong", s.includes(c));
      });
      e.querySelector(".br-msg").textContent = l || "找一找，哪些区域相邻？试试只用三种颜色够不够。";
    }
    function f(i) {
      n[i] = r;
      s = [];
      l = "";
      d();
      typeof M == "function" && M("tap");
    }
    e.querySelectorAll("[data-co-region]").forEach((i, c) => {
      i.onkeydown = (u) => {
        (u.key === "Enter" || u.key === " ") && (u.preventDefault(), f(c));
      };
    });
    e.onclick = (i) => {
      const c = i.target.closest("[data-co-paint],[data-co-region],[data-co-tool]");
      if (!c || !e.contains(c)) return;
      const u = c.dataset;
      if (u.coRegion !== undefined) return f(Number(u.coRegion));
      let g = false;
      if (
        (u.coPaint !== undefined && (r = Number(u.coPaint)),
        u.coTool === "clear" && ((r = 0), n.fill(-1), (l = ""), (s = [])),
        u.coTool === "check")
      ) {
        s = [];
        const m = n.findIndex((v, Q) => v !== -1 && n.indexOf(v) < Q);
        if (m !== -1) {
          const v = n.indexOf(n[m]);
          s = [m, v];
          l = a[v] + "和" + a[m] + "共用一条边，请把其中一块换成别的颜色。";
        } else
          n.includes(-1)
            ? (l = "还有 " + n.filter((v) => v < 0).length + " 块区域没涂色，继续吧！")
            : ((g = true),
              (l =
                "成功！四块地两两共边，至少要用四种颜色。涂好这一张图，还不能证明所有平面地图用四种颜色就够了。"));
      }
      d();
      typeof M == "function" && M(g ? "star" : "tap");
    };
    d();
  }
  const select = (e) => document.querySelector(e),
    S = (e) => Array.from(document.querySelectorAll(e)),
    st = null,
    _ = (e) => (st ? st[e] : e),
    q = [
      {
        date: "约公元前1800年",
        region: "古巴比伦",
        title: "泥板上的六十进制",
        short: "六十进制",
        hook: "一小时有60分钟。几千年前，人们也喜欢用60来计数，这是为什么？",
        paras: [
          "在两河流域，书吏把削好的芦苇笔按进湿泥板，留下一个个楔形印记。古巴比伦人用不同的印记表示一和十，还让数字所处的位置表示不同的大小。",
          "想象你有六十颗麦粒。分成两份、三份、四份、五份或六份，都能正好分完。在六十进制里，满六十就向前进一位。今天的钟表上也能看到这种进位方式。",
        ],
        lab: "让时钟进一位",
        question: "现在是2时59分，再过1分钟是几点？",
        options: ["2时60分", "3时整", "3时1分"],
        correct: 1,
        why: "59 分再加 1 分正好满 60 分，换成 1 小时。",
        refs: ["圣安德鲁斯大学 · 巴比伦数字", "圣安德鲁斯大学 · 巴比伦数学"],
      },
      {
        date: "约公元前1550年",
        region: "古埃及",
        title: "纸草书里的分数",
        short: "埃及分数",
        hook: "把一张圆饼分给两个人，再分给三个人。每一份有多大？",
        paras: [
          "古埃及的莱因德数学纸草书里，红色的字引出问题，黑色的字写下计算步骤。书里有乘法、除法，还有许多和分数有关的题目。",
          "古埃及人常用分子是一的分数。比如，把一张饼平均分成六份，拿走其中五份。你也可以拿半张饼，再拿三分之一张。两次拿的一样多！",
        ],
        lab: "拼出六分之五",
        question: "半张饼加上三分之一张饼，一共是多少？",
        options: ["六分之一张", "三分之二张", "六分之五张"],
        correct: 2,
        why: "半张是六分之三，三分之一张是六分之二，加起来就是六分之五张。",
        refs: ["大英博物馆 · 莱因德数学纸草书（展览手册，第73页）", "圣安德鲁斯大学 · 阿默斯与纸草书"],
      },
      {
        date: "约公元前300年",
        region: "亚历山大城",
        title: "两个圆画出等边三角形",
        short: "几何原本",
        hook: "只画两个同样大的圆，怎样找到等边三角形的第三个顶点？",
        paras: [
          "在亚历山大城，欧几里得把许多几何知识整理进《几何原本》。第一卷开头就有一道作图题。给你一条线段，怎样用它作出一个等边三角形？",
          "把圆规张开到线段的长度。以线段的两个端点为圆心，各画一个圆。取两圆的一个交点，连接它和两个端点。三条边都和圆规张开的长度相等。",
        ],
        lab: "圆规作图三步走",
        question: "为什么画出的三角形三条边一样长？",
        options: ["三边都等于画圆的半径", "因为圆心都在纸上", "因为画了两个圆"],
        correct: 0,
        why: "两条新边分别是两个圆的半径，画圆时半径又等于原来的线段长。",
        refs: ["圣安德鲁斯大学 · 欧几里得", "克拉克大学 · 《几何原本》卷一命题一"],
      },
      {
        date: "汉代",
        region: "中国",
        title: "《九章算术》里的田地",
        short: "方田术",
        hook: "一块长14步、宽12步的长方形田地，有多少平方步？",
        paras: [
          "在中国，古人要量田地、分粮食、修水渠。许多解决实际问题的方法，经过长期积累和整理，汇成了《九章算术》。第一章叫《方田》。",
          "书里有块长十四步、宽十二步的长方形田。想象把它分成边长一步的小方格。每行十四格，一共有十二行。用乘法一算，就知道面积是一百六十八平方步。",
        ],
        lab: "丈量一块方田",
        question: "田地长8步、宽5步，面积是多少平方步？",
        options: ["13 平方步", "26 平方步", "40 平方步"],
        correct: 2,
        why: "每行 8 格，共 5 行，所以 8 × 5 = 40 平方步。",
        refs: ["圣安德鲁斯大学 · 《九章算术》", "识典古籍 · 《九章算术》卷一《方田》"],
      },
      {
        date: "公元263年",
        region: "中国 · 曹魏",
        title: "刘徽的割圆术",
        short: "刘徽割圆术",
        hook: "直直的线段，也能帮我们算出圆的面积吗？",
        paras: [
          "公元二六三年，刘徽给《九章算术》作注。他在圆里面画了一个正六边形，让六个顶点都落在圆周上。六边形和圆之间还留着六块弯弯的空隙。",
          "把每段圆弧平分，连起新旧顶点，六条边就变成了十二条。再变成二十四条、四十八条。边数不断加倍，空隙越来越小，多边形的面积也越来越接近圆的面积。",
        ],
        lab: "让多边形接近圆",
        question: "内接正多边形的边数加倍，空隙的总面积会怎样？",
        options: ["越来越大", "越来越小", "一直不变"],
        correct: 1,
        why: "增加的新三角形填进了原来的空隙。有限条直边和圆弧之间仍会留下小空隙。",
        refs: ["圣安德鲁斯大学 · 刘徽", "中南民族大学 · 中国古代的极限思想"],
      },
      {
        date: "公元5世纪",
        region: "中国 · 南朝",
        title: "祖冲之与圆周率",
        short: "祖冲之与π",
        hook: "大车轮和小铜钱，周长除以直径，结果有什么共同点？",
        paras: [
          "用一根细线绕圆一圈，再把线拉直。用这段长度除以圆的直径，你总会得到一个比三大一点的数。这个不随圆的大小改变的比值，叫圆周率。",
          "祖冲之把圆周率的范围缩小到三点一四一五九二六和三点一四一五九二七之间。他还给出了一个很接近圆周率的分数，叫作密率，也就是一百一十三分之三百五十五。",
        ],
        lab: "量一量圆周率",
        question: "把一个圆的直径变为原来的两倍，圆周率会怎样？",
        options: ["保持不变", "变成两倍", "减小一半"],
        correct: 0,
        why: "周长也会变为原来的两倍。周长与直径的比值始终是 π。",
        refs: ["圣安德鲁斯大学 · 祖冲之"],
      },
      {
        date: "公元628年",
        region: "印度",
        title: "零也能参加运算",
        short: "零的运算",
        hook: "五枚钱币全部花掉，剩下的“没有”也能是一个数吗？",
        paras: [
          "在印度，数学家和天文学家婆罗摩笈多在公元六二八年写成的一部书里，讨论了零。他用一个数减去它自己，来说明零是怎样得到的。",
          "试着把五枚钱币一枚一枚拿走。最后一枚也拿走时，就剩零枚。他还写下有关零的运算规则。一个数加上零，大小不变。一个数乘以零，结果就是零。",
        ],
        lab: "把钱币拿到零",
        question: "七枚钱币全部拿走，再放回三枚，还有几枚？",
        options: ["0 枚", "7 枚", "3 枚"],
        correct: 2,
        why: "先用 7 − 7 得到 0，再算 0 + 3 = 3。",
        refs: ["圣安德鲁斯大学 · 婆罗摩笈多"],
      },
      {
        date: "公元9世纪",
        region: "巴格达",
        title: "藏在等式里的未知数",
        short: "代数的故事",
        hook: "一只袋子和3颗珠子，跟8颗珠子一样重。袋子里有几颗？",
        paras: [
          "九世纪的巴格达，数学家花拉子米在一本书里系统地讲解了怎样解方程。他用文字描述解题的步骤，书名里有个词，后来变成了英语里表示代数的单词。",
          "今天我们可以用天平来理解等式。假设空袋子的重量忽略不计，每颗珠子一样重。左边一袋加三颗，右边八颗。两边同时取走三颗，就能看出一袋有五颗。",
        ],
        lab: "让天平保持平衡",
        question: "天平左边取走两颗珠子，右边怎样做才能保持平衡？",
        options: ["再加两颗", "也取走两颗", "保持不动"],
        correct: 1,
        why: "原来两边一样重。两边同时取走相同的重量，天平仍然平衡。",
        refs: ["圣安德鲁斯大学 · 花拉子米"],
      },
      {
        date: "公元1261年",
        region: "中国 · 南宋",
        title: "会生长的杨辉三角",
        short: "杨辉三角",
        hook: "只会做加法，能不能让数字一行一行地长出来？",
        paras: [
          "南宋数学家杨辉在《详解九章算法》中记录了一个有趣的数字三角形。他还说明，自己从更早的数学家贾宪的著作里学到了这种方法。",
          "最顶上放一个一。以后每行的两端都是一，中间的数等于它左上方和右上方两个数的和。每一行都能帮你写出下一行。试着算一算，每行的数字加起来有什么规律？",
        ],
        lab: "点亮数字三角形",
        question: "一个位置的左上方是3，右上方是3，这里应该填几？",
        options: ["6", "9", "3"],
        correct: 0,
        why: "把上面相邻的两个数相加，3 + 3 = 6。",
        refs: ["圣安德鲁斯大学 · 杨辉", "圣安德鲁斯大学 · 贾宪"],
      },
      {
        date: "公元1637年",
        region: "欧洲",
        title: "给图形一个数字地址",
        short: "坐标与图形",
        hook: "在一张方格地图上，怎样用两个数说清藏宝点在哪里？",
        paras: [
          "一六三七年，法国数学家笛卡尔发表了《几何学》。他用代数方法研究几何问题，把数和图形联系起来。今天我们熟悉的直角坐标系，就和这些思想有关。",
          "在方格纸上，从原点向右走三格，再向上走两格。把先后走的格数按顺序写下来，就是这个点的坐标。如果把两个数交换，宝藏还会在原来的位置吗？",
        ],
        lab: "坐标寻宝",
        question: "从原点向右走4格，再向上走1格，坐标怎么写？",
        options: ["（1，4）", "（4，4）", "（4，1）"],
        correct: 2,
        why: "约定第一个数表示横向的位置，第二个数表示纵向的位置。",
        refs: ["圣安德鲁斯大学 · 笛卡尔"],
      },
      {
        date: "公元1736年",
        region: "柯尼斯堡",
        title: "七座桥能走完吗？",
        short: "七桥问题",
        hook: "散步时走遍七座桥，每座桥只走一次，能做到吗？",
        paras: [
          "柯尼斯堡有两座岛和两岸，七座桥把这四块陆地连在一起。有人想走遍七座桥，每座只走一次。欧拉把注意力放在了每块陆地连接着几座桥上。",
          "中途到达一块陆地，就得再离开，进出要配成一对。只有起点和终点可以例外。可这里四块陆地连接的桥数都是奇数，所以无论从哪里出发，都无法按要求走完。",
        ],
        lab: "挑战七桥路线",
        question: "为什么七桥不能每座只走一次就全部走完？",
        options: ["桥太长", "四块陆地连接的桥数都是奇数", "必须从岛上出发"],
        correct: 1,
        why: "最多只有起点和终点能有单独的一次进出。这里却有四块陆地需要这样的例外。",
        refs: ["圣安德鲁斯大学 · 七桥问题与拓扑学"],
      },
      {
        date: "公元1976年",
        region: "美国",
        title: "四色就够了吗？",
        short: "四色定理",
        hook: "相邻的地区要涂不同颜色，画一张地图最多需要几种颜色？",
        paras: [
          "给一张平面地图涂色，共用一段边界的两个地区必须用不同颜色。只在一个点碰到的地区，可以涂成同一种颜色。无论地图有多复杂，四种颜色真的够用吗？",
          "一九七六年，阿佩尔和哈肯借助计算机，证明了四种颜色就够了。有些地图用更少的颜色也能涂好。涂好一张地图很有趣，要证明所有地图都可以，就难得多了。",
        ],
        lab: "给地图涂色",
        question: "两个地区只在一个角上碰到，可以同色吗？",
        options: ["可以", "不可以", "只能都涂红色"],
        correct: 0,
        why: "四色定理中的相邻指共用一段边界，只共用一个点可以同色。",
        refs: ["伊利诺伊大学数学系 · 四色定理", "伊利诺伊大学 · 四色定理展览"],
      },
    ],
    ct = "history-halls-v1",
    y = q.length,
    U = (e) => String(e + 1).padStart(2, "0"),
    tt = matchMedia("(prefers-reduced-motion: reduce)"),
    K = (e, t = false) => _("art/" + (t ? "thumb" : "plate") + e + ".webp"),
    x = (e, t, a = "", o = "") => `<button data-act="${e}" class="${o}">${a ? w(a) : ""}${t}</button>`,
    O = (e, t, a) => `<button aria-label="${t}" title="${t}" class="circle" data-act="${e}">${w(a)}</button>`;
  let k = {
    here: 0,
    wins: {},
    fx: true,
  };
  try {
    const e = JSON.parse(localStorage.getItem(ct));
    e && q[e.here] && e.wins && (k = e);
  } catch {}
  let h = k.here,
    Z = "",
    X = null,
    rt,
    L = null,
    H = false,
    F = -1,
    J;
  const et = () => {
      k.here = h;
      try {
        localStorage.setItem(ct, JSON.stringify(k));
      } catch {}
    },
    D = () => q.filter((e, t) => k.wins[t]).length,
    E = new Audio(),
    C = new Audio();
  function dt(e) {
    const t = select("#toast");
    t.textContent = e;
    t.hidden = false;
    clearTimeout(rt);
    rt = setTimeout(() => (t.hidden = true), 2200);
  }
  function M(e = "tap") {
    !k.fx || (L && !H) || ((C.src = _("audio/" + e + ".mp3")), (C.volume = 0.38), C.play().catch(() => {}));
  }
  function W() {
    S("[data-act=listen], [data-act=ask]").forEach((e) => {
      const t = e.dataset.act === "listen",
        a = L === (t ? "s" : "q") + h;
      e.classList.toggle("playing", a && !H);
      e.innerHTML = a
        ? w(H ? "play" : "pause") + (H ? "继续" : "暂停")
        : w(t ? "head" : "audio") + (t ? "听讲解" : "听题");
      e.setAttribute("aria-label", e.textContent);
    });
  }
  function A() {
    L = null;
    H = false;
    E.pause();
    E.onended = E.onerror = null;
    W();
  }
  function nt(e) {
    if (L === e && !H) {
      H = true;
      E.pause();
      W();
      return;
    }
    L !== e && (A(), (L = e), (E.src = _("audio/" + e + ".mp3")));
    H = false;
    W();
    C.pause();
    function t() {
      L === e && (A(), dt("播放失败，请检查音频文件"));
    }
    E.onended = A;
    E.onerror = t;
    E.play().catch((a) => {
      a.name !== "AbortError" && t();
    });
  }
  function at() {
    select("#stamps b").textContent = D() + "/" + y;
    const e = select("#sound");
    e.innerHTML = w(k.fx ? "audio" : "mute");
    e.title = k.fx ? "关闭音效" : "开启音效";
    e.setAttribute("aria-label", e.title);
    S("#track [data-place]").forEach((t, a) => {
      t.classList.toggle("collected", !!k.wins[a]);
      t.setAttribute("aria-pressed", a === h);
    });
  }
  function At() {
    select("#track").innerHTML = q
      .map(
        (t, a) => `<button data-place="${a}" title="${t.region} · ${t.title}">
  <span class="date">${t.date}</span><span class="connector"><i></i></span>
  <span class="postcard"><span class="crop"><img alt="" data-thumb="${a}" draggable="false"><i>${w("check")}</i></span>
  <b>${t.short}</b><small>${t.region}</small></span></button>`,
      )
      .join("");
    function e(t) {
      t.hasAttribute("src") || (t.src = K(+t.dataset.thumb, true));
    }
    "IntersectionObserver" in window
      ? ((J = new IntersectionObserver(
          (t) =>
            t.forEach((a) => {
              a.isIntersecting && (e(a.target), J.unobserve(a.target));
            }),
          {
            root: select("#track"),
            rootMargin: "0px 45px",
          },
        )),
        S("[data-thumb]").forEach((t) => J.observe(t)))
      : S("[data-thumb]").forEach(e);
  }
  function ot(e = false) {
    const t = select("#track"),
      a = t.querySelector('[data-place="' + h + '"]'),
      o = a.offsetLeft - (t.clientWidth - a.offsetWidth) / 2;
    t.scrollTo({
      left: Math.max(0, o),
      behavior: e && !tt.matches ? "smooth" : "instant",
    });
  }
  function ft(e = false) {
    var n, r;
    const t = q[h],
      a = select("#hero"),
      o = `<span class="where">${w("pin")}${t.region}</span>`;
    a.innerHTML = `<div class="panorama"><img fetchpriority="high" draggable="false" alt="${t.region}情境插画" src="${K(h)}"></div>
 <div class="heroText">
 <div class="eyebrow"><span class="period">${t.date}</span>${o}</div>
 <h1 class="${t.title.length > 8 ? "tight" : ""}">${t.title}</h1>
 <p>${t.hook}</p>
 <div class="ctas">${x("listen", "听讲解", "head", "solid")}${x("story", "阅读故事" + w("arrow"), "", "read")}</div>
 </div>
 <div class="pager">${O("prev", "上一站", "prev")}<span>${U(h)} <i>/</i> ${y}</span>${O("next", "下一站", "next")}</div>`;
    e &&
      !tt.matches &&
      ((r = (n = a.querySelector(".heroText")).animate) == null ||
        r.call(
          n,
          [
            {
              opacity: 0.45,
              transform: "translateY(4px)",
            },
            {
              opacity: 1,
              transform: "none",
            },
          ],
          {
            duration: 220,
            easing: "ease-out",
          },
        ));
    at();
    ot(e);
    et();
    select("#live").textContent = "第 " + (h + 1) + " 站，" + t.title;
  }
  function $(e, t = true) {
    A();
    h = (e + y) % y;
    ft(t);
    t && M("sail");
  }
  function P() {
    Z &&
      (L != null && L.startsWith("q") && A(),
      (Z = ""),
      (select("#scrim").hidden = true),
      select("#modal").replaceChildren(),
      select("main").removeAttribute("inert"),
      document.body.classList.remove("lock"),
      X != null &&
        X.isConnected &&
        X.focus({
          preventScroll: true,
        }));
  }
  function B(e) {
    if (e === "gallery") {
      P();
      ot(true);
      zt();
      return;
    }
    const t = q[h],
      a = select("#modal");
    Z || (X = document.activeElement);
    (e !== "story" || L !== "s" + h) && A();
    Z = e;
    const o = {
        story: ["book", "阅读故事"],
        lab: ["compass", "动手实验"],
        quiz: ["quiz", "知识挑战"],
        book: ["stamp", "我的集章册"],
        catalog: ["grid", "全部站点"],
      }[e],
      n = e === "book" || e === "catalog",
      r = `<div class="mhead"><span>${w(o[0])}${o[1]}</span>${n ? "" : `<div class="steps">${O("pstep", "上一站", "prev")}<b>${U(h)} / ${y}</b>${O("nstep", "下一站", "next")}</div>`}${O("close", "关闭", "close")}</div>`;
    let s = "",
      l = e;
    const d = `<div class="tag">${t.date}　·　${t.region}</div>`;
    if (e === "story")
      s = `<div class="scene"><img src="${K(h)}" alt="${t.region}情境插画"></div><div class="storyName"><div>${d}<h2 id="dialogTitle">${t.title}</h2></div>${x("listen", "听讲解", "head", "soft")}</div>
  <article>${t.paras.map((f) => "<p>" + f + "</p>").join("")}</article>
  <details><summary>史料与说明</summary>
  <p>插画用于还原故事情境，人物形象与器物细节为艺术想象。实验使用现代图示。${St(h)}</p>
  <ul>${t.refs.map((title) => `<li>${title}</li>`).join("")}</ul></details>
  <div class="buttons">${x("lab", "动手实验", "compass", "solid") + x("quiz", "知识挑战", "quiz", "soft")}</div>`;
    else if (e === "lab")
      s = `${d}<h2 id="dialogTitle">${t.lab}</h2><div id="lab"></div><div class="buttons">${x("story", "读故事", "book", "soft") + x("quiz", "去挑战", "quiz", "solid")}</div>`;
    else if (e === "quiz")
      ((F = -1),
        (s = `<div class="quiztop"><div>${d}<div class="subject">${t.short}</div></div>${x("ask", "听题", "audio", "soft")}</div><h2 id="dialogTitle">${t.question}</h2>
  <div class="answers">${t.options.map((f, i) => `<button data-answer="${i}"><b>${"ABC"[i]}</b><span>${f}</span></button>`).join("")}</div>
  <div id="quizmsg" role="status" hidden></div>
  <div class="buttons">${x("story", "读故事", "book", "soft")}${x("lab", "动手实验", "compass", "soft")}</div>`));
    else if (e === "book") {
      const f = D();
      s = `<div class="bookhead">${w(f === y ? "trophy" : "stamp")}<div><h2 id="dialogTitle">已收集 ${f} / ${y} 枚印章</h2><p>${f === y ? "恭喜你走完十二站，成为数学史小讲解员！" : "每站答对一道题，就能盖章。点击印章去答题。"}</p></div></div>
  <div class="stamplist">${q.map((i, c) => `<button data-badge="${c}" class="${k.wins[c] ? "earned" : ""}" aria-label="${i.short}，${k.wins[c] ? "已获得" : "待挑战"}"><span><i>${["60", "½", "△", "田", "◯", "π", "0", "𝑥", "∑", "(x,y)", "7", "4"][c]}</i></span><b>${i.short}</b></button>`).join("")}</div>
  <div class="buttons">${x(f === y ? "close" : "pending", f === y ? "回到长廊" : "继续集章", "arrow", "solid")}</div>`;
    } else
      s = `<h2 id="dialogTitle">十二站数学史</h2><div class="catalog">${q.map((f, i) => `<button data-entry="${i}" aria-pressed="${i === h}"><img loading="lazy" src="${K(i, true)}" alt=""><span><small>${U(i)}　${f.date}</small><b>${f.title}</b></span>${w(k.wins[i] ? "check" : "next")}</button>`).join("")}</div>`;
    a.className = l;
    a.innerHTML = r + '<div class="base">' + s + "</div>";
    document.body.classList.add("lock");
    select("main").setAttribute("inert", "");
    select("#scrim").hidden = false;
    a.scrollTop = 0;
    e === "lab" && wt[h](select("#lab"));
    a.focus({
      preventScroll: true,
    });
    W();
  }
  function St(e) {
    return [
      "约公元前1800年指古巴比伦时期，并非六十进制的发明年份。",
      "抄本年代按大英博物馆展览手册标注。分饼是帮助理解的例子。",
      "参见《几何原本》卷一命题一。",
      "《九章算术》并非一时一人之作。题中的“平方步”为现代说法。",
      "263 年为刘徽给《九章算术》作注的年代。",
      "3.1415926 < π < 3.1415927。密率 355/113 约为 3.14159292，略大于该区间的上界。两者是不同的成果。",
      "这里讲的是零的运算规则，零的使用有更长的历史。",
      "英文 algebra 源于阿拉伯语 al-jabr。天平是现代教学模型。",
      "杨辉在书中注明了贾宪的贡献。",
      "本展用现代直角坐标网格演示数和形的联系。",
      "桥的位置关系请看动手实验中的示意地图。",
      "涂色实验是特例，不能代替一般性的数学证明。",
    ][e];
  }
  function Zt(e) {
    if (F === q[h].correct) return;
    A();
    F = e;
    const t = q[h],
      a = e === t.correct,
      o = select("#quizmsg");
    S("[data-answer]").forEach((s, l) => {
      s.className = l === e ? (a ? "pass" : "miss") : "";
      s.setAttribute("aria-pressed", e === l);
      s.disabled = a;
    });
    const n = !k.wins[h];
    a && ((k.wins[h] = true), at(), et());
    o.hidden = false;
    o.className = a ? "good" : "bad";
    o.innerHTML = a
      ? `<strong>${w("stamp")}${n ? "答对了，获得一枚印章！" : "答对了！"}</strong>${t.why}`
      : "再想一想，可以重新选择，也可以先读故事。";
    a &&
      (select("#modal .buttons").innerHTML =
        D() === y
          ? x("story", "再读故事", "book", "soft") + x("book", "查看成就", "trophy", "solid")
          : x("book", "集章册", "stamp", "soft") + x("pending", "下一题", "arrow", "solid"));
    M(a ? (D() === y ? "crown" : "star") : "retry");
    const r = select("#modal .buttons");
    r.getBoundingClientRect().bottom > select("#modal").getBoundingClientRect().bottom &&
      r.scrollIntoView({
        block: "end",
      });
  }
  function Tt() {
    for (let e = 1; e <= y; e++) {
      let t = (h + e) % y;
      if (!k.wins[t]) {
        $(t, false);
        B("quiz");
        return;
      }
    }
    B("book");
  }
  function N(e) {
    const t = Z;
    $(h + e, !t);
    t && B(t);
  }
  function zt() {
    var e, t;
    tt.matches ||
      (t = (e = select("#hero")).animate) == null ||
      t.call(
        e,
        [
          {
            opacity: 0.78,
          },
          {
            opacity: 1,
          },
        ],
        {
          duration: 270,
        },
      );
  }
  const lt = {
    next: () => N(1),
    prev: () => N(-1),
    nstep: () => N(1),
    pstep: () => N(-1),
    close: P,
    listen: () => nt("s" + h),
    ask: () => nt("q" + h),
    pending: Tt,
    sound: () => {
      k.fx = !k.fx;
      C.pause();
      at();
      et();
      M();
      dt(k.fx ? "音效已开启" : "已关音效，仍可手动听讲解");
    },
  };
  document.addEventListener("click", (e) => {
    if (e.target === select("#scrim")) return P();
    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    const a = t.dataset;
    a.nav
      ? B(a.nav)
      : a.act
        ? lt[a.act]
          ? lt[a.act]()
          : B(a.act)
        : a.place != null
          ? ($(+a.place),
            select("#hero").getBoundingClientRect().top < 0 &&
              select("#hero").scrollIntoView({
                block: "start",
              }))
          : a.entry != null
            ? (P(), $(+a.entry), window.scrollTo(0, 0))
            : a.answer != null
              ? Zt(+a.answer)
              : a.badge != null && ($(+a.badge, false), B("quiz"));
  });
  document.addEventListener("keydown", (e) => {
    if (!Z) {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      (e.key === "ArrowRight" || e.key === "ArrowLeft") &&
        (e.preventDefault(), N(e.key === "ArrowRight" ? 1 : -1));
      return;
    }
    if ((e.key === "Escape" && P(), e.key === "Tab")) {
      let t = S("#modal button:not(:disabled),#modal input,#modal summary,#modal a[href]").filter(
          (n) => n.getClientRects().length,
        ),
        a = t[0],
        o = t[t.length - 1];
      e.shiftKey && [a, select("#modal")].includes(document.activeElement)
        ? (e.preventDefault(), o.focus())
        : !e.shiftKey && document.activeElement === o && (e.preventDefault(), a.focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (C.pause(), L && !H && ((H = true), E.pause(), W()));
  });
  let R = null;
  const ut = select("#hero");
  ut.addEventListener(
    "touchstart",
    (e) => {
      R = e.target.closest("button") || e.touches.length !== 1 ? null : e.touches[0];
    },
    {
      passive: true,
    },
  );
  ut.addEventListener(
    "touchend",
    (e) => {
      if (!R || Z) return;
      const t = e.changedTouches[0].clientX - R.clientX,
        a = e.changedTouches[0].clientY - R.clientY;
      Math.abs(t) > 45 && Math.abs(t) > Math.abs(a) * 1.5 && N(t < 0 ? 1 : -1);
      R = null;
    },
    {
      passive: true,
    },
  );
  window.addEventListener("resize", ot);
  select("#mark").innerHTML = ht;
  select("#paper").innerHTML = pt;
  S("[data-icon]").forEach((e) => e.insertAdjacentHTML("afterbegin", w(e.dataset.icon)));
  At();
  ft();
})();
