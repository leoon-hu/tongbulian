(() => {
  function re(t, e, n = 1) {
    const s = t.length;
    if (!t.reduce((a, g) => a + g, 0)) return [];
    const u = s === 12,
      v = u ? "个月" : "个季节",
      y = Array.from(
        {
          length: s,
        },
        (a, g) => g,
      );
    let o = n >>> 0;
    function r(a) {
      o = (o + 2654435769) >>> 0;
      let g = Math.imul(o ^ (o >>> 16), 569420461);
      g = Math.imul(g ^ (g >>> 15), 1935289751);
      return Math.floor((((g ^ (g >>> 15)) >>> 0) * a) / 4294967296);
    }
    const c = (a) => a[r(a.length)],
      d = (a) => y.filter((g) => t[g] === a);
    function S(a) {
      for (let g = a.length - 1; g > 0; --g) {
        const nt = r(g + 1),
          z = a[nt];
        a[nt] = a[g];
        a[g] = z;
      }
      return a;
    }
    const $ = [];
    function f(a, g, nt, z, Lt) {
      const st = S([z, ...Lt.slice(0, 2)]);
      $.push({
        ask: a,
        options: st,
        correct: st.indexOf(z),
        explain: nt,
        focus: g,
      });
    }
    function p(a, g, nt, z, Lt = [], st = false) {
      const Rt = st ? v : "人",
        se = st ? 1 : 0,
        oe = st ? s : 999,
        ie = S(
          [...new Set([z - 1, z + 1, z - 2, z + 2, ...Lt])].filter((at) => at !== z && at >= se && at <= oe),
        );
      f(
        a,
        g,
        nt,
        z + Rt,
        ie.map((at) => at + Rt),
      );
    }
    const m = c(r(3) ? y.filter((a) => t[a] > 0) : y),
      M = t[m];
    p(
      "在" + e[m] + "过生日的同学有几人？",
      [m],
      "找到" + e[m] + "，对应的数字是 " + M + "，表示有 " + M + " 人过生日。",
      M,
      [t[(m + s - 1) % s], t[(m + 1) % s]],
    );
    const _ = !!r(2),
      q = _ ? "最多" : "最少",
      V = _ ? Math.max(...t) : Math.min(...t),
      j = d(V),
      it = (a) => a.map((g) => e[g]).join("、"),
      O = j.length === s ? (u ? "每个月" : "每个季节") : j.length > 3 ? j.length + " " + v : it(j);
    if (j.length === 1 && r(2))
      f(
        (u ? "哪个月" : "哪个季节") + "过生日的人" + q + "？",
        j,
        O + "有 " + V + " 人过生日，人数" + q + "。",
        O,
        S(y.filter((a) => a !== j[0]).map((a) => e[a])),
      );
    else {
      const a = O + (j.length > 1 ? "都" : "") + (V === 0 ? "没有同学过生日" : "有 " + V + " 人过生日");
      p(
        (u ? "各月" : "各季") + "过生日的人数中，" + q + "是几人？",
        j,
        a + (j.length === s ? "，人数一样多。" : "，" + q + "是 " + V + " 人。"),
        V,
        [...new Set(t)],
      );
    }
    const Z = [];
    for (let a = 0; a < s; a++) for (let g = a + 1; g < s; g++) t[a] + t[g] > 0 && Z.push([a, g]);
    const l = c(Z),
      [h, w] = l,
      x = t[h],
      B = t[w];
    p(
      e[h] + "和" + e[w] + "一共有几人过生日？",
      l,
      "把两组人数相加。" + x + " ＋ " + B + " ＝ " + (x + B) + "（人）。",
      x + B,
      [x, B, Math.abs(x - B)],
    );
    const tt = Z.filter((a) => a !== l && t[a[0]] !== t[a[1]]),
      U = c(tt.length ? tt : Z.filter((a) => a !== l)),
      [L, jt] = U,
      J = Math.max(t[L], t[jt]),
      et = Math.min(t[L], t[jt]);
    p(
      e[L] + "和" + e[jt] + "过生日的人数相差几人？",
      U,
      J === et
        ? "两组都是 " + J + " 人，一样多，相差 0 人。"
        : "用大数减小数。" + J + " − " + et + " ＝ " + (J - et) + "（人）。",
      J - et,
      [J, et, J + et],
    );
    const Nt = [...new Set(t)],
      It = Nt.filter((a) => d(a).length > 1),
      wt = c(It.length && r(4) ? It : Nt),
      rt = d(wt),
      ee = wt === 0 ? "没有同学过生日" : "恰好有 " + wt + " 人过生日",
      ne = rt.length <= 4 ? it(rt) + "符合条件" : "逐个数出符合条件的" + (u ? "月份" : "季节");
    p("有几" + v + ee + "？", rt, ne + "，共 " + rt.length + " " + v + "。", rt.length, [wt], true);
    return $;
  }
  const At = (() => {
    const t = (o) =>
        String(o).replace(
          /[&<>"']/g,
          (r) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[r],
        ),
      e = '"Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';
    function n(o, r) {
      if (!o) {
        K("图片生成失败，请再试一次。");
        return;
      }
      const c = document.createElement("a"),
        d = URL.createObjectURL(o);
      c.href = d;
      c.download = r;
      document.body.appendChild(c);
      c.click();
      c.remove();
      setTimeout(() => URL.revokeObjectURL(d), 6e4);
    }
    function s(o, r) {
      const c = [["统计方式", "分组", "人数（人）"]];
      for (const [$, f, p] of [
        ["按月", o.months, o.monthly],
        ["按季节", o.seasons, o.seasonal],
      ])
        (f.forEach((m, M) => c.push([$, m, p[M]])), c.push([$, "合计", r]));
      const d = ($) =>
          '"' +
          String($)
            .replace(/^[=+@-]/, (f) => "'" + f)
            .replace(/"/g, '""') +
          '"',
        S =
          c.map(($) => $.map(d).join(",")).join(`\r
`) +
          `\r
`;
      n(
        new Blob(["\uFEFF" + S], {
          type: "text/csv;charset=utf-8",
        }),
        o.title + "-生日统计表.csv",
      );
    }
    function i(o, r) {
      const c = o.bySeason ? o.seasonal : o.monthly,
        d = o.bySeason ? o.seasons : o.months,
        S = Math.max(...c),
        { step: $, maximum: f } = Gt(S),
        p = f / $;
      return {
        values: c,
        names: d,
        total: r,
        step: $,
        size: p,
        mode: o.bySeason ? "按季节" : "按月",
        title: o.bySeason ? "各季节过生日的人数" : "各月过生日的人数",
      };
    }
    function u(o, r) {
      const c = document.createElement("canvas");
      c.width = 1600;
      c.height = 1100;
      const d = c.getContext("2d"),
        S = "#473340",
        $ = "#ee5877";
      function f(l, h, w, x, B, tt, U = false) {
        const L = Math.min(w / 2, U ? x : x / 2, B);
        d.beginPath();
        d.moveTo(l, h + x - (U ? 0 : L));
        d.lineTo(l, h + L);
        d.quadraticCurveTo(l, h, l + L, h);
        d.lineTo(l + w - L, h);
        d.quadraticCurveTo(l + w, h, l + w, h + L);
        U
          ? d.lineTo(l + w, h + x)
          : (d.lineTo(l + w, h + x - L),
            d.quadraticCurveTo(l + w, h + x, l + w - L, h + x),
            d.lineTo(l + L, h + x),
            d.quadraticCurveTo(l, h + x, l, h + x - L));
        d.closePath();
        d.fillStyle = tt;
        d.fill();
      }
      function p(l, h, w, x, B = S, tt = "center", U = 700) {
        d.fillStyle = B;
        d.font = U + " " + x + "px " + e;
        d.textAlign = tt;
        d.textBaseline = "middle";
        d.fillText(String(l), h, w);
      }
      f(0, 0, 1600, 1100, 0, "#fff3d9");
      f(47, 45, 1506, 1015, 43, "#f6e2be");
      f(47, 37, 1506, 1015, 43, "#fffef8");
      for (let l = 0; l < 3; l++) {
        const h = 129 + l * 30,
          w = l === 1 ? 77 : 86;
        f(h - 5, w + 18, 10, 116 - w, 4, ["#f09525", $, "#3ba8a6"][l]);
        f(h - 6, w - 2, 12, 15, 7, "#ffb12f");
      }
      f(101, 124, 116, 57, 12, "#ffb646");
      f(101, 146, 116, 9, 0, "#fff3d9");
      f(96, 121, 126, 21, 11, $);
      f(93, 177, 132, 8, 4, S);
      p("生日统计", 258, 139, 66, S, "left", 800);
      p(r.title, 566, 145, 37, $, "left");
      f(1110, 94, 377, 88, 44, "#ffeadf");
      p(o.title + "  ·  " + r.total + " 人", 1298, 138, 33, S);
      f(105, 223, 1388, 3, 1, "#f2e6d6");
      p("人数（人）", 115, 276, 28, "#715560", "left");
      const m = 202,
        M = 340,
        _ = 1270,
        q = 492,
        V = _ / r.values.length,
        j = Math.min(V * 0.57, 141);
      for (let l = 0; l <= r.size; l++) {
        const h = M + q - (q * l) / r.size;
        f(m, h, _, 2, 0, "#e8e0d9");
        p(l * r.step, m - 24, h, 27, "#78616b", "right", 500);
      }
      r.values.forEach((l, h) => {
        const w = m + V * (h + 0.5),
          x = (q * l) / (r.size * r.step);
        l && f(w - j / 2, M + q - x, j, x, 16, o.colors[h] || $, true);
        p(l, w, M + q - x - 27, 32);
        p(r.names[h], w, M + q + 48, 30);
      });
      f(m - 2, M - 7, 3, q + 10, 0, S);
      f(m - 2, M + q, _ + 12, 3, 0, S);
      f(108, 937, 1380, 76, 22, "#fff3e4");
      const it = (l, h) => {
          const w = r.names.filter((x, B) => r.values[B] === l);
          return (
            h +
            "    " +
            (w.length <= 3 ? w.join("、") : w.length + (o.bySeason ? " 个季节" : " 个月") + "并列") +
            (w.length > 1 ? "   各 " : "   ") +
            l +
            " 人"
          );
        },
        O = Math.min(...r.values),
        Z = Math.max(...r.values);
      !r.total || Z === O
        ? p(
            r.total ? (o.bySeason ? "每个季节" : "每个月") + "都有 " + O + " 人过生日" : "还没有记录生日人数",
            800,
            975,
            31,
          )
        : (p(it(Z, "人数最多"), 457, 975, 30, "#b93754"),
          f(798, 957, 3, 36, 1, "#f2c8ab"),
          p(it(O, "人数最少"), 1139, 975, 30, "#286761"));
      c.toBlob((l) => n(l, o.title + "-生日统计-" + r.mode + ".png"), "image/png");
    }
    function v(o) {
      const $ = 1008 / o.names.length,
        f = Math.min($ * 0.56, 104);
      let p = '<text x="10" y="25" text-anchor="start">人数（人）</text>';
      for (let m = 0; m <= o.size; m++) {
        const M = 334 - (268 * m) / o.size;
        p += '<line x1="74" y1="' + M + '" x2="1082" y2="' + M + '" stroke="#bbb" stroke-dasharray="6 5"/>';
        (o.total || !m) &&
          (p += '<text x="56" y="' + (M + 7) + '" text-anchor="end">' + m * o.step + "</text>");
      }
      o.values.forEach((m, M) => {
        const _ = 74 + $ * (M + 0.5),
          q = (268 * m) / (o.size * o.step);
        m &&
          (p +=
            '<rect x="' +
            (_ - f / 2) +
            '" y="' +
            (334 - q) +
            '" width="' +
            f +
            '" height="' +
            q +
            '" stroke="#333" fill="#ccc"/>');
        o.total && (p += '<text x="' + _ + '" y="' + (334 - q - 11) + '">' + m + "</text>");
        p += '<text x="' + _ + '" y="367">' + t(o.names[M]) + "</text>";
      });
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 380" font-size="23" text-anchor="middle" fill="#111">' +
        p +
        '<path d="M74 46V334H1095" stroke="#111" stroke-width="2" fill="none"/></svg>'
      );
    }
    function y(o, r) {
      var f;
      const c = r.total > 0 && ((f = o.questions) == null ? undefined : f.length);
      function d(p, m, M, _) {
        return (
          "<table><thead><tr><th>" +
          p +
          "</th>" +
          m.map((q) => "<th>" + t(q) + "</th>").join("") +
          "<th>合计</th></tr></thead><tbody>" +
          (_
            ? '<tr class="tally"><th>记号</th>' + m.map(() => "<td></td>").join("") + "<td>／</td></tr>"
            : "") +
          "<tr><th>人数</th>" +
          [...M, r.total].map((q) => "<td>" + (c ? q : "") + "</td>").join("") +
          "</tr></tbody></table>"
        );
      }
      const S = {
          ...r,
          total: 0,
          values: r.values.map(() => 0),
          step: 1,
          size: 6,
        },
        $ = c
          ? "<h3>三、读图回答</h3>" +
            o.questions
              .map(
                (p, m) => '<div class="quizline"><span>' + (m + 1) + ". " + t(p.ask) + "</span><i></i></div>",
              )
              .join("")
          : '<h3>三、写下你从图中发现的两件事</h3><div class="quizline"></div><div class="quizline"></div>';
      document.getElementById("print").innerHTML =
        '<div class="printhead"><h2>生日统计' +
        (c ? "练习单" : "调查表") +
        "</h2><span>班级 __________　姓名 __________　日期 __________</span></div><h3>一、" +
        (c ? t(o.title) + "的生日统计表" : "调查同学的生日月份，用画“正”字的方法记录") +
        "</h3>" +
        d("月份", o.months, o.monthly, !c) +
        d("季节", o.seasons, o.seasonal, false) +
        "<h3>二、" +
        t(r.title) +
        (c ? "条形统计图" : "（先标出刻度，再画条形图）") +
        "</h3>" +
        v(c ? r : S) +
        $;
    }
    return function (r, c) {
      try {
        const d = c.monthly.reduce(($, f) => $ + f, 0);
        if (r === "csv") return s(c, d);
        const S = i(c, d);
        if (r === "png") return u(c, S);
        (r === "print" || r === "prepare") && (y(c, S), r === "print" && window.print());
      } catch {
        K("未能生成统计资料，请在浏览器中打开后重试。");
      }
    };
  })();
  window.birthdayReport = At;
  const k = {
      volume:
        '<svg class="ic volume" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h4l6-5v18l-6-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q6 7 0 14"/></svg>',
      mute: '<svg class="ic mute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h4l6-5v18l-6-5H2z" fill="currentColor"/><path d="M16 9l6 6m0-6-6 6"/></svg>',
      cake: '<svg class="ic cake" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="1.35" stroke="#a04d33"><path d="M11 5h2v6h-2z" fill="#6fe2cf"/><path d="M12 1c-3 3-1 4 0 4s3-1 0-4Z" stroke="#f18017" fill="#ffce40"/><rect x="3" y="10" width="18" height="11" rx="3" fill="#ffb774"/><path d="M3 16h18v2H3z" fill="#ffede2" stroke="none"/><path fill="#ff87a5" d="M3 11q0-3 3-3h12q3 0 3 3v3q-2 1-3-1l-1-1q-1 0-1 1v2c0 2-3 2-3 0v-2c0-1-2-1-3 0s-2 1-3 0-1-1-2 0-2 1-2 0z"/><path d="M2 21h20" stroke-width="2"/><path d="M6 9h2m9 0h1" stroke="#fff6c6"/></g></svg>',
      minus:
        '<svg class="ic minus" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2.7" d="M4 12h16"/></svg>',
      plus: '<svg class="ic plus" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2.7" d="M4 12h16M12 4v16"/></svg>',
      again:
        '<svg class="ic again" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10a8 8 0 1 0-1 6M20 4v6h-6"/></svg>',
      hand: '<svg class="ic hand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12V4a2 2 0 0 1 4 0v6a2 2 0 0 1 4 0v1a2 2 0 0 1 4 .5l1 4q0 6-5 6h-4q-3 0-5-3l-4-5c-1-2 1-4 3-2l2 2z"/></svg>',
      star: '<svg class="ic star" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 2.7q1.5-2.9 3 0L16 7.6l5.2.7q2.4.4.8 2.3l-4 4 .9 5.5q.3 2.5-1.8 1.5L12 19l-5.1 2.6q-2.1 1-1.8-1.5l.9-5.5-4-4q-1.6-1.9.8-2.3L8 7.6z" fill="#ffd03f" stroke="#f39824" stroke-width="1.5"/><path d="m5 10 4-.5 2-4" stroke="#fff5b7"/></svg>',
      idea: '<svg class="ic idea" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g stroke="#75408b" stroke-width="1.7"><path d="M9 16C9 13 5 14 5 8a7 7 0 0 1 14 0c0 6-4 5-4 8z" fill="#ffdc5a"/><path d="M12 16v-5L9.6 8m2.4 3 2.4-3M9 19h6m-4 3h2"/><path d="M2 5 1 4m21 1 1-1M2 11l-1 1m21-1 1 1"/></g></svg>',
      medal:
        '<svg class="ic medal" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g stroke="#e57727" stroke-width="1.5"><path d="M4 2h6l4 8-5 3z" fill="#7b6dec"/><path d="m20 2-6 11-5-3 5-8Z" fill="#a492ff"/><circle cx="12" cy="15" r="7" fill="#ffcd47"/><path d="m12 11 1 2.5 3 .5-2 1.5.5 3-2.5-1.6-2.5 1.6.5-3-2-1.5 3-.5Z" fill="#fff8bb" stroke="none"/></g></svg>',
      right:
        '<svg class="ic right" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7" stroke-width="2.5"/></svg>',
      ok: '<svg class="ic ok" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12 5 5L20 6" stroke-width="3"/></svg>',
      cross:
        '<svg class="ic cross" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
      pic: '<svg class="ic pic" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="18" rx="3"/><circle cx="8" cy="8" r="2"/><path d="m3 18 5-5 3 3 5-6 6 7"/></svg>',
      grid: '<svg class="ic grid" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 10h20M2 15h20M9 10v10M15 10v10"/></svg>',
      printer:
        '<svg class="ic printer" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8V3h12v5M6 18H2v-7q0-3 3-3h14q3 0 3 3v7h-4"/><path d="M6 14h12v7H6Zm12-3h.1"/></svg>',
    },
    ae = {
      guide: "./audio/4439b13821.mp3",
      add: "./audio/f6b9b82502.mp3",
      remove: "./audio/2d58e98761.mp3",
      flip: "./audio/9ead0550cb.mp3",
      correct: "./audio/2673007d60.mp3",
      retry: "./audio/b1a2248f11.mp3",
      finish: "./audio/ebe5f353f2.mp3",
    },
    getById = (t) => document.getElementById(t),
    gt = (t, e = document) => Array.from(e.querySelectorAll(t)),
    qt = Array.from(
      {
        length: 12,
      },
      (t, e) => e + 1 + "月",
    ),
    Ut = ["春季", "夏季", "秋季", "冬季"],
    kt = [
      [2, 3, 4],
      [5, 6, 7],
      [8, 9, 10],
      [11, 0, 1],
    ],
    Dt = [3, 5, 2, 4, 3, 6, 4, 2, 5, 3, 1, 2],
    Ft = () => Array(12).fill(0),
    $t = (t) => t.reduce((e, n) => e + n, 0),
    Ot = "birthday-counting.v1",
    pt = (t) =>
      Array.isArray(t) && t.length === 12 && t.every((e) => Number.isInteger(e) && e >= 0) && $t(t) <= 999,
    le = [
      "#ff8294",
      "#ffb744",
      "#69d1b4",
      "#72bafb",
      "#af95f5",
      "#ff8294",
      "#ffb744",
      "#69d1b4",
      "#72bafb",
      "#af95f5",
      "#ff8294",
      "#ffb744",
    ];
  let A = "sample",
    G = "bars",
    C = false,
    Q = 0,
    ht = {
      sample: Dt.slice(),
      mine: Ft(),
    },
    P = true,
    N,
    I,
    bt,
    X,
    _t,
    R,
    T,
    E,
    ot,
    St,
    Y,
    ce = 7,
    Vt,
    lt,
    xt = "",
    ct = null;
  try {
    const t = JSON.parse(localStorage.getItem(Ot) || "{}");
    for (let e in ht) pt(t[e]) && (ht[e] = t[e]);
    t.source === "mine" && (A = "mine");
    t.sound === false && (P = false);
  } catch {}
  function K(t) {
    const e = getById("notify");
    e.textContent = t;
    e.classList.add("visible");
    clearTimeout(Vt);
    Vt = setTimeout(() => e.classList.remove("visible"), 2450);
  }
  function Bt() {
    try {
      localStorage.setItem(
        Ot,
        JSON.stringify({
          ...ht,
          source: A,
          sound: P,
        }),
      );
    } catch {
      K("浏览器未能保存，请在关闭前导出数据。");
    }
  }
  const F = () => ht[A],
    zt = () => (A === "mine" ? "我的班级" : "示例班级"),
    W = getById("voice"),
    Ct = getById("fx");
  function Zt(t, e) {
    t.dataset.track !== e ? ((t.src = ae[e]), (t.dataset.track = e)) : (t.currentTime = 0);
    return t.play();
  }
  function D(t = "flip") {
    var e;
    P && W.paused && ((e = Zt(Ct, t)) == null || e.catch(() => {}));
  }
  function Jt() {
    const t = getById("sound");
    t.innerHTML = P ? k.volume : k.mute;
    t.setAttribute("aria-label", P ? "关闭音效" : "开启音效");
    t.title = t.getAttribute("aria-label");
  }
  const Pt = document.querySelector(".speak");
  function Et(t) {
    Pt.classList.toggle("reading", t);
    Pt.lastElementChild.textContent = t ? "停止" : "听讲解";
  }
  W.onpause = W.onended = () => Et(false);
  function de() {
    var t;
    if (!W.paused) {
      W.pause();
      return;
    }
    Ct.pause();
    Et(true);
    (t = Zt(W, "guide")) == null ||
      t.catch((e) => {
        Et(false);
        e.name !== "AbortError" && K("讲解未能播放，请重试。");
      });
  }
  function vt(t) {
    return document.querySelector('[data-action="' + t + '"]');
  }
  function Ht(t, e) {
    for (const n of t) vt(n).setAttribute("aria-pressed", String(n === e));
  }
  function ue() {
    _t = kt.map((t) => $t(t.map((e) => F()[e])));
    N = C ? _t : F();
    I = C ? Ut : qt;
    bt = C ? ["#69d1b4", "#ffb744", "#ff8294", "#72bafb"] : le;
    X = $t(N);
  }
  function Qt() {
    R = re(N, I, ce++);
    T = ot = 0;
    E = null;
    St = [];
    Y = false;
  }
  function yt() {
    ue();
    Qt();
    Ht(["sample", "mine"], A);
    Ht(["months", "seasons"], C ? "seasons" : "months");
    getById("total").innerHTML = `共 <b>${X}</b> 人`;
    getById("subtitle").textContent = C ? "哪个季节过生日的同学最多？" : "哪个月过生日的同学最多？";
    Yt();
    ut();
    me();
  }
  function Gt(t) {
    const e = [1, 2, 3, 4, 5, 8, 10, 15, 20, 25, 30, 40, 50, 75, 100, 125, 150, 200].find((s) => t <= 7 * s),
      n = Math.max(5, Math.ceil(t / e)) * e;
    return {
      step: e,
      maximum: n,
    };
  }
  function fe() {
    const { step: t, maximum: e } = Gt(Math.max(...N));
    let n = "";
    for (let i = 0; i <= e; i += t)
      n += `<div class="level" style="bottom:${(100 * i) / e}%"><span>${i}</span></div>`;
    const s = N.map((i, u) => {
      const v = (100 * i) / e;
      return `<button data-i="${u}" aria-label="${I[u]}，${i}人" style="--color:${bt[u]};--size:${v}%">
 <span class="bar${i ? "" : " zero"}"><b>${i}</b>${v >= 31 ? "<i><em></em></i>" : ""}</span><span class="label">${C ? I[u] : `${u + 1}<span>月</span>`}</span></button>`;
    }).join("");
    return `<div class="chart${e > 99 ? " wide" : ""}${C ? " seasons" : ""}">
 <div class="axis"><span>人数（人）</span><span>每格 ${t} 人</span></div>
 <div class="plot">${n}<div class="bars">${s}</div></div>
 ${X ? "" : '<button class="empty" data-action="edit">＋ 录入各月人数</button>'}</div>`;
  }
  const pe = ["M3 4H21", "M12 4V20", "M12 11H20", "M5 11V20", "M2 20H22"],
    Kt = (t) =>
      `<svg class="tally" viewBox="0 0 24 24" aria-hidden="true"><path d="${pe.slice(0, t).join("")}"/></svg>`;
  function he() {
    const t = G === "stickers",
      e = t ? k.cake + " 代表 1 人" : "画“正”字计数",
      n = `<div class="row legend"><span>${C ? "季节" : "月份"}</span><span>${e}</span><span>人数</span></div>`,
      s = N.map((v, y) => {
        const o = t
          ? '<svg class="ic cake" aria-hidden="true"><use href="#piece"/></svg>'.repeat(v)
          : Kt(5).repeat(Math.floor(v / 5)) + (v % 5 ? Kt(v % 5) : "");
        return `<button class="row" data-i="${y}" aria-label="${I[y]}，${v}人" style="--color:${bt[y]}">
 <span>${I[y]}</span><span class="marks">${o || "—"}</span><b>${v}</b></button>`;
      }),
      i = s.length / 2,
      u = (v, y) => `<div>${n}${s.slice(v, y).join("")}</div>`;
    return `<svg aria-hidden="true" width="0" height="0" style="position:absolute"><symbol id="piece" viewBox="0 0 24 24">${k.cake}</symbol></svg>
 <div class="scroller${t ? " cakes" : ""}${C ? " seasonrows" : ""}" tabindex="0">${C ? u(0, 4) : u(0, i) + u(i, 12)}</div>`;
  }
  function Yt() {
    var e;
    Ht(["bars", "stickers", "table"], G);
    const t = ((e = getById("display").querySelector(".scroller")) == null ? undefined : e.scrollTop) || 0;
    getById("display").classList.toggle("listed", G !== "bars");
    getById("display").innerHTML = G === "bars" ? fe() : he();
    t && (getById("display").querySelector(".scroller").scrollTop = t);
    Wt(Q);
    dt();
  }
  function Wt(t) {
    Q = t;
    gt("[data-i]", getById("display")).forEach((i) =>
      i.setAttribute("aria-pressed", String(+i.dataset.i === t)),
    );
    const e = N[t],
      n = `<strong class="which" style="--color:${bt[t]}">${I[t]}</strong>`,
      s = ct
        ? `<button aria-label="撤销上次修改" title="撤销上次修改" data-action="undo">${k.again}撤销</button>`
        : "";
    getById("detail").innerHTML = C
      ? `${n}<span class="breakdown">${kt[t].map((i) => qt[i] + " " + F()[i] + "人").join(" ＋ ")}</span><b>共 ${e} 人</b>`
      : `${n}<div class="stepper"><button data-action="less" aria-label="${I[t]}减少一人" ${e ? "" : "disabled"}>${k.minus}</button><b>${e} 人</b><button data-action="more" aria-label="${I[t]}增加一人" ${X >= 999 ? "disabled" : ""}>${k.plus}</button></div><span class="tip">${s || k.hand + "点月份调整人数"}</span>`;
  }
  function dt() {
    const t = E !== null && !Y ? R[T].focus : [];
    if (
      (gt("[data-i]", getById("display")).forEach((e) =>
        e.classList.toggle("focus", t.includes(+e.dataset.i)),
      ),
      getById("display").classList.toggle("focused", !!t.length),
      t.length && G !== "bars")
    ) {
      const e = getById("display").querySelector(".scroller"),
        n = e.querySelector(".focus"),
        s = n.getBoundingClientRect().top - e.getBoundingClientRect().top;
      (s < 33 || s + n.offsetHeight > e.clientHeight) && (e.scrollTop += s - 36);
    }
  }
  function me() {
    const t = (i) => {
        const u = I.filter((v, y) => N[y] === i);
        return (
          u.map((v) => '<span class="name">' + v + "</span>").join("、") +
          " · " +
          (u.length > 1 ? "各 " : "") +
          i +
          "人"
        );
      },
      e = Math.max(...N),
      n = Math.min(...N),
      s = (i, u) => `<div><span>${i}</span><strong>${u}</strong></div>`;
    getById("notes").innerHTML =
      `<h2>${k.star}统计发现</h2>` +
      (X
        ? e === n
          ? `<p>${C ? "每个季节" : "每个月"}都有 ${e} 人过生日，人数一样多！</p>`
          : s("人数最多", t(e)) + s("人数最少", t(n)) + s("最多和最少相差", e - n + "人")
        : "<p>录入人数后，这里会显示统计结果。</p>");
  }
  function ut() {
    const t = R[T],
      e = E === (t == null ? undefined : t.correct),
      n = E !== null,
      s = `<div class="qhead"><h2>${k.idea}读图挑战</h2>${t && !Y ? `<span class="count"><b>${T + 1}</b> / 5</span>` : ""}</div>`,
      i = `<div class="progress" aria-hidden="true">${R.map((v, y) => `<i class="${y < T || Y || (y === T && n) ? (St.includes(y) ? "red" : "green") : y === T ? "now" : ""}"></i>`).join("")}</div>`;
    let u = "";
    if (!t)
      u = `<div class="end">${k.cake}<h3>先来统计生日吧！</h3><p>填好每个月的人数，就能用自己班的数据答题啦。</p><button data-action="edit" class="primary">${k.plus}录入人数</button></div>`;
    else if (Y)
      u =
        i +
        `<div class="end">${k.medal}<h3>${ot === 5 ? "统计小达人！" : "完成挑战！"}</h3><p>5 道题里，你答对了 <b>${ot}</b> 道。</p>
 <button class="primary" data-action="again">${k.again}再挑战一次</button>${ot < 5 ? '<button class="review" data-action="review">看看错题</button>' : ""}</div>`;
    else {
      const v = t.options
        .map(
          (y, o) =>
            `<button data-ans="${o}" class="${n ? (o === t.correct ? "good" : E === o ? "bad" : "dim") : ""}" ${n ? "disabled" : ""}><span>${"ABC"[o]}</span>${y}${n ? (o === t.correct ? k.ok : E === o ? k.cross : "") : ""}</button>`,
        )
        .join("");
      u =
        i +
        `<div id="exercise" aria-live="polite"><h3>${t.ask}</h3>
 <div class="options">${v}</div>` +
        (n
          ? `<div class="reply ${e ? "yes" : "no"}" role="status"><b>${e ? "答对啦！" : "正确答案是 " + t.options[t.correct] + "。"}</b>${t.explain}</div><button class="primary next" data-action="next">${T === 4 ? "查看成绩" : "下一题"}${k.right}</button>`
          : `<div class="reward">${k.star}已答对 <b>${ot}</b> 题<button data-action="reroll" aria-label="换一组题">${k.again}换一组</button></div>`) +
        "</div>";
    }
    getById("quiz").innerHTML = s + u;
  }
  function Xt() {
    const t = getById("quiz").getBoundingClientRect();
    t.bottom > innerHeight - 8 &&
      t.top < innerHeight &&
      getById("quiz").scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
  }
  function ge(t) {
    E !== null ||
      Y ||
      !R.length ||
      ((E = t),
      t === R[T].correct ? (ot++, D("correct")) : (St.push(T), D("retry")),
      ut(),
      dt(),
      vt("next").focus({
        preventScroll: true,
      }),
      Xt());
  }
  function Tt(t, e = false) {
    if (!pt(t)) return;
    const n = T || E !== null;
    ct = e ? null : F().slice();
    ht[A] = t;
    yt();
    n && K("人数已更新，挑战已重新出题");
    Bt();
  }
  const H = getById("panel"),
    Mt = getById("overlay");
  function ft() {
    xt &&
      ((xt = ""),
      (Mt.hidden = true),
      document.body.classList.remove("popup"),
      getById("web").removeAttribute("inert"),
      lt != null &&
        lt.isConnected &&
        lt.focus({
          preventScroll: true,
        }),
      (H.innerHTML = ""));
  }
  function be(t) {
    xt = t;
    lt = document.activeElement;
    let e = "",
      n = "";
    t === "edit"
      ? ((e = "录入人数"),
        (n = `<div class="editor"><p><b>${zt()}</b> · 填入各月过生日的人数</p><div class="inputs">${qt
          .map(
            (s, i) => `<div><label for="m${i}">${s}</label><div class="stepper">
 <button data-step="-1" data-idx="${i}" aria-label="${s}减一">${k.minus}</button>
 <input type="text" inputmode="numeric" autocomplete="off" id="m${i}" value="${F()[i]}" aria-label="${s}人数">
 <button data-step="1" data-idx="${i}" aria-label="${s}加一">${k.plus}</button></div></div>`,
          )
          .join("")}</div>
 <div class="editbar"><strong id="subtotal" role="status"></strong>
 <button data-action="draftreset">${k.again}${A === "sample" ? "还原示例" : "全部清零"}</button></div>
 <small>只保存在本浏览器。修改人数后，读图挑战会重新出题。</small>
 <div class="foot"><button data-action="close">取消</button><button class="primary" data-action="commit">${k.ok}保存人数</button></div></div>`))
      : t === "help"
        ? ((e = "怎么玩？"),
          (n = `<ol class="helptext">
 <li><b>先统计</b><p>可以直接用示例班级练习。要调查自己的班级，先选“我的班级”，再点“录入人数”。每个人只计一次。</p></li>
 <li><b>再读图</b><p>横向找月份，纵向看人数。点选月份后，用 ＋ 和 − 调整人数。每个蛋糕代表 1 人，写完一个“正”字代表 5 人。</p></li>
 <li><b>按季节比一比</b><p>春季是 3、4、5 月，夏季是 6、7、8 月，秋季是 9、10、11 月，冬季是 12、1、2 月。</p></li>
 <li><b>试试读图挑战</b><p>每组 5 题，答题后会标出相关数据。切换班级、月份与季节或修改人数会开启新一组题。</p></li>
 </ol><p class="small">数据保存在本浏览器。清除网站数据前，请先导出备份。</p><button class="primary full" data-action="close">知道了</button>`))
        : t === "export"
          ? ((e = "导出与打印"),
            (n = `<p>${zt()} · 共 ${X} 人</p><div class="exports">${[
              ["png", "pic", "保存条形图", "按" + (C ? "季节" : "月份") + "统计的 PNG 图片"],
              ["csv", "grid", "下载统计表", "各月及四季人数 · CSV 文件"],
              ["print", "printer", "打印练习单", X ? "统计图、表格和 5 道读图题" : "空白生日调查表"],
            ]
              .map(
                ([s, i, u, v]) =>
                  `<button data-action="${s}">${k[i]}<span>${u}<small>${v}</small></span>${k.right}</button>`,
              )
              .join("")}</div>`))
          : t === "review" &&
            ((e = "错题回顾"),
            (n = `<ol class="helptext">${St.map((s) => `<li><b>${R[s].ask}</b><p>${R[s].explain}</p></li>`).join("")}</ol><button class="primary full" data-action="close">明白了</button>`));
    H.className = t;
    H.innerHTML = `<div class="pophead"><h2 id="popupTitle">${e}</h2><button class="circle" data-action="close" aria-label="关闭">${k.cross}</button></div>${n}`;
    document.body.classList.add("popup");
    getById("web").setAttribute("inert", "");
    Mt.hidden = false;
    H.scrollTop = 0;
    H.focus({
      preventScroll: true,
    });
    t === "edit" && mt();
  }
  function mt() {
    const t = gt("input", H).map((s) => {
        const i = s.value.trim(),
          u = /^\d{0,3}$/.test(i);
        s.setAttribute("aria-invalid", String(!u));
        s.previousElementSibling.disabled = !u || !Number(i);
        s.nextElementSibling.disabled = !u || Number(i) >= 999;
        return u ? Number(i) : NaN;
      }),
      e = $t(t),
      n = pt(t);
    getById("subtotal").textContent = n
      ? "合计 " + e + " 人"
      : Number.isNaN(e)
        ? "请填 0 至 999 的整数"
        : "合计不能超过 999 人";
    getById("subtotal").classList.toggle("invalid", !n);
    vt("commit").disabled = !n;
    return t;
  }
  H.addEventListener("input", (t) => {
    t.target.matches("input") && mt();
  });
  H.addEventListener("focusin", (t) => {
    t.target.matches("input") && t.target.select();
  });
  H.addEventListener("focusout", (t) => {
    t.target.matches("input") && !t.target.value.trim() && (t.target.value = "0");
  });
  Mt.addEventListener("click", (t) => {
    t.target === Mt && ft();
  });
  document.addEventListener("keydown", (t) => {
    if (xt) {
      if (t.key === "Escape") {
        ft();
        return;
      }
      if (t.key === "Enter" && t.target.matches("input")) {
        const e = t.target.id.slice(1) * 1 + 1;
        e < 12 ? getById("m" + e).focus() : vt("commit").focus();
      }
      if (t.key === "Tab") {
        const e = gt("input,button:enabled", H),
          n = e.indexOf(document.activeElement);
        (n < 0 || (!t.shiftKey && n === e.length - 1) || (t.shiftKey && n === 0)) &&
          (t.preventDefault(), e[t.shiftKey ? e.length - 1 : 0].focus());
      }
    }
  });
  const te = () => ({
    title: zt(),
    monthly: F().slice(),
    seasonal: _t,
    months: qt,
    seasons: Ut,
    bySeason: C,
    questions: R,
    colors: bt,
  });
  window.addEventListener("beforeprint", () => At("prepare", te()));
  function ve(t) {
    if (t === "speak") {
      de();
      return;
    }
    if (t === "sound") {
      P = !P;
      Jt();
      P ? D() : Ct.pause();
      Bt();
      K(P ? "已开启操作音效" : "已关闭操作音效");
      return;
    }
    if (t === "more" || t === "less") {
      const e = F().slice(),
        n = t === "more" ? 1 : -1;
      if (((e[Q] += n), !pt(e))) return;
      D(n > 0 ? "add" : "remove");
      Tt(e);
      const s = vt(t);
      s &&
        !s.disabled &&
        s.focus({
          preventScroll: true,
        });
      return;
    }
    if (["sample", "mine"].includes(t)) {
      if (A === t) return;
      A = t;
      ct = null;
      Q = 0;
      yt();
      Bt();
    } else if (["months", "seasons"].includes(t)) {
      if (C === (t === "seasons")) return;
      C = !C;
      Q = C ? kt.findIndex((e) => e.includes(Q)) : kt[Q][0];
      yt();
    } else if (["bars", "stickers", "table"].includes(t)) {
      if (G === t) return;
      G = t;
      Yt();
    } else if (t === "undo" && ct) (Tt(ct, true), K("已撤销上次修改"));
    else if (["edit", "help", "export", "review"].includes(t)) be(t);
    else if (t === "close") ft();
    else if (t === "draftreset") {
      const e = A === "sample" ? Dt : Ft();
      gt("input", H).forEach((n, s) => (n.value = e[s]));
      mt();
    } else if (t === "commit") {
      const e = mt();
      if (!pt(e)) return;
      ft();
      e.some((n, s) => n !== F()[s]) ? Tt(e) : K("人数没有变化");
    } else if (t === "again" || t === "reroll") (Qt(), ut(), dt(), t === "reroll" && K("已换一组新题"));
    else if (t === "next") {
      if (E === null) return;
      if (T === R.length - 1) {
        Y = true;
        ut();
        dt();
        D("finish");
        Xt();
        return;
      }
      T++;
      E = null;
      ut();
      dt();
      getById("quiz").querySelector("[data-ans]").focus({
        preventScroll: true,
      });
    } else if (["png", "csv", "print"].includes(t)) {
      ft();
      At(t, te());
      return;
    }
    D();
  }
  document.addEventListener("click", (t) => {
    const e = t.target.closest("button");
    if (!e || e.disabled) return;
    const n = e.dataset;
    if (n.action) ve(n.action);
    else if (n.i != null) (Wt(+n.i), D());
    else if (n.ans != null) ge(+n.ans);
    else if (n.step) {
      const s = getById("m" + n.idx),
        i = Number(s.value) + Number(n.step);
      if (i < 0 || i > 999) return;
      s.value = i;
      mt();
      D(+n.step > 0 ? "add" : "remove");
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (W.pause(), Ct.pause());
  });
  function we() {
    const t = ["#ff92a5", "#82d8bf", "#ffbb46", "#b89aff", "#80c7ff"];
    document.querySelector(".confetti").innerHTML = [
      [0, 24, 15, 2, 1],
      [6, 68, 42, 4],
      [38, 26, 61, 0],
      [42, 66, 11, 3, 1],
      [49, 44, 35, 2, 1],
      [52, 73, -34, 1],
      [45, 13, -28, 1],
      [91, 16, 18, 0, 1],
      [97, 46, 44, 4],
      [95, 77, -36, 2],
      [88, 85, 20, 3, 1],
      [56, 20, -28, 3],
      [2, 89, 30, 0],
      [34, 48, -15, 2],
    ]
      .map(
        ([e, n, s, i, u]) =>
          `<i style="left:${e}%;top:${n}%;color:${t[i]};transform:rotate(${s}deg)">${u ? "✦" : ""}</i>`,
      )
      .join("");
  }
  we();
  Jt();
  yt();
})();
