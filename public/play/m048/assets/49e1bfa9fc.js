(() => {
  const Me = {},
    Ee = {},
    le = ["茶叶", "丝绸", "珍珠"],
    Ne = ["篮", "匹", "颗"],
    Ie = ["tea", "silk", "pearl"],
    H = [
      ["桃花渡", "青叶妖"],
      ["竹溪桥", "碧波妖"],
      ["灵木镇", "古树王"],
      ["云帆港", "刺球妖"],
      ["珊瑚湾", "海雾妖"],
      ["潮音岛", "沧海龙王"],
      ["落霞谷", "火团妖"],
      ["流沙集", "赤藤妖"],
      ["赤焰关", "烈焰牛王"],
      ["踏雪村", "小雪怪"],
      ["寒冰湖", "冰刺妖"],
      ["凌霜峰", "霜牙豹王"],
      ["星灯渡", "紫翼妖"],
      ["浮云台", "夜焰妖"],
      ["玄月城", "玄月魔龙"],
    ],
    Oe = ["m1", "m2", "k1", "m2", "m5", "k2", "m3", "m1", "k3", "m4", "m2", "k4", "m5", "m3", "k5"],
    xe = [
      "青叶妖让开了小路，第一批茶叶可以过桥了。",
      "溪水恢复了清澈，竹桥尽头就是灵木镇。",
      "古树王收回了藤墙。带上山里的好货，出海去！",
      "商船扬帆，海面上跳起了一群银色的小鱼。",
      "浓雾散去，潮音岛的灯塔亮起来了。",
      "龙王平息了风浪。卸下货物，商队就要穿越沙漠了。",
      "火星化作了晚霞，驼铃声从远处传来。",
      "赤藤缩回地下，集市又热闹起来了。",
      "牛王移开巨石。关外寒风凛冽，快备好行囊！",
      "小雪怪扫清了积雪，还送来一杯热茶。",
      "冰面上出现了一条通往雪峰的路。",
      "豹王认出了你的金算盘，打开了通往云端的大门。",
      "星灯一盏盏亮起，照亮了脚下的石阶。",
      "最后一团妖火熄灭了。玄月城就在前方！",
      "魔龙化成一缕青烟。五地商路重开，街上又响起了叫卖声。",
    ],
    z = [
      [6, 15, 20],
      [10, 12, 24],
      [9, 17, 19],
      [14, 13, 16],
      [11, 18, 12],
      [15, 14, 18],
      [10, 20, 24],
      [16, 15, 21],
      [12, 22, 25],
      [17, 26, 20],
      [13, 21, 28],
      [19, 25, 23],
      [15, 29, 30],
      [22, 24, 34],
      [26, 30, 40],
    ],
    ee = ["1–2 年级", "3–4 年级", "5–6 年级"],
    k = (e, a) => e + Math.floor(Math.random() * (a - e + 1)),
    Ke = (e) => e[k(0, e.length - 1)],
    te = (e) =>
      Array.from(
        {
          length: e,
        },
        (a, s) => s,
      );
  function ae(e) {
    e = e.slice();
    for (let a = e.length - 1; a > 0; a--) {
      let s = k(0, a);
      [e[a], e[s]] = [e[s], e[a]];
    }
    return e;
  }
  const F = (e) => Math.round(e * 100) / 100;
  function re(e, a, s, t, n, c = false, r = "") {
    s = F(s);
    const d = [s],
      l = s % 1 !== 0 ? 0.1 : s >= 150 ? 10 : 1;
    for (const f of ae([-1, 1, -2, 2, 3, -3, 4, 5, -5, 10, -10])) {
      const h = F(s + f * l);
      if ((h >= 0 && (!r || r !== "%" || h <= 100) && !d.includes(h) && d.push(h), d.length === 4)) break;
    }
    return {
      label: e,
      text: a,
      answer: s,
      hint: t,
      proof: n,
      word: c,
      unit: r,
      opts: ae(d),
    };
  }
  function Pe(e, a, s) {
    let t = k(3, 9),
      n = k(2, 8),
      c = k(2, 6),
      r = k(12, 38),
      d = k(11, 29);
    const l = (m, w, L, T, D = w + " = " + F(L)) => re(m, w + " = ?", L, T, D),
      f = (m, w, L, T, D, K = "") => re(m, w, L, T, D, true, K);
    if (e === 0) {
      let m = s ? r : t,
        w = s ? d : n;
      switch (a) {
        case 0:
          return l(
            "加法",
            m + " + " + w,
            m + w,
            m + w <= 10
              ? "从较大的数起，往后接着数。"
              : s
                ? "相同数位对齐，从个位加起。"
                : "先凑成十，再加上剩下的数。",
          );
        case 1:
          return l("减法", m + w + " − " + w, m, "想一想，几加上减数等于被减数？");
        case 2:
          return f(
            "填空",
            m + " + □ = " + (m + w),
            w,
            "用和减去已经知道的数。",
            m + w + " − " + m + " = " + w,
          );
        case 3:
          return l("连加", t + " + " + n + " + " + c, t + n + c, "可以先把任意两个数加起来。");
        case 4:
          return f(
            "找规律",
            t + "，" + (t + c) + "，" + (t + 2 * c) + "，？",
            t + 3 * c,
            "看看后一个数比前一个数多几。",
            "每次加 " + c + "，下一项是 " + (t + 3 * c) + "。",
          );
        case 5:
          return f(
            "数位",
            "一个数的十位是 " + t + "，个位是 " + n + "。这个数是多少？",
            t * 10 + n,
            "十位上的数表示有几个十。",
            t + " 个十和 " + n + " 个一组成 " + (10 * t + n) + "。",
          );
        case 6:
          return l("加减混合", t + n + " − " + t + " + " + c, n + c, "从左到右依次计算。");
        case 7:
          return f(
            "比多少",
            "第一艘船装了 " + (m + w) + " 箱货，第二艘比它少 " + w + " 箱。第二艘装了几箱？",
            m,
            "比第一艘少，用减法。",
            m + w + " − " + w + " = " + m,
            "箱",
          );
        case 8:
          return l("连减", t + n + c + " − " + t + " − " + n, c, "从左到右减两次。");
        case 9:
          return f(
            "比大小",
            r + " 和 " + (r + n) + " 相差多少？",
            n,
            "用大数减去小数。",
            r + n + " − " + r + " = " + n,
          );
        case 10:
          return f(
            "换零钱",
            t + " 元可以换多少张 1 角的纸币？",
            t * 10,
            "1 元等于 10 角。",
            t + " 元 = " + t * 10 + " 角。",
            "张",
          );
        default:
          return l("整十数", t * 10 + " − " + n, t * 10 - n, "先从一个十里减去这个数。");
      }
    }
    if (e === 1)
      switch (a) {
        case 0:
          return l("乘法", t + " × " + n, t * n, "想一想相应的乘法口诀。");
        case 1:
          return l(
            "除法",
            t * n + " ÷ " + t,
            n,
            "把除法变成乘法来想。",
            t + " × " + n + " = " + t * n + "，商是 " + n + "。",
          );
        case 2:
          return l(
            "混合运算",
            r + " + " + n + " × " + c,
            r + n * c,
            "先乘后加。",
            r + " + " + n * c + " = " + (r + n * c),
          );
        case 3:
          return l("三位数加法", r * 10 + " + " + d, r * 10 + d, "对齐数位，满十进一。");
        case 4:
          return f(
            "求余数",
            r * t + 1 + (n % (t - 1)) + " 除以 " + t + "，余数是几？",
            1 + (n % (t - 1)),
            "想一想，除数乘几最接近被除数，又不比它大。",
            r * t + 1 + (n % (t - 1)) + " = " + r + " × " + t + " + " + (1 + (n % (t - 1))),
          );
        case 5:
          return l("两位数乘法", r + " × " + n, r * n, "把两位数拆成整十数和个位数，再分别乘。");
        case 6:
          return f(
            "周长",
            "长方形长 " + r + " 米，宽 " + n + " 米，周长是多少米？",
            (r + n) * 2,
            "两条长和两条宽都要算。",
            "（" + r + " + " + n + "）× 2 = " + 2 * (r + n) + "（米）",
            "米",
          );
        case 7:
          return f(
            "面积",
            "长方形长 " + r + " 米，宽 " + n + " 米，面积有多少平方米？",
            r * n,
            "面积等于长乘宽。",
            r + " × " + n + " = " + r * n + "（平方米）",
          );
        case 8:
          return f(
            "时间换算",
            c + " 小时 " + r + " 分钟合多少分钟？",
            60 * c + r,
            "1 小时有 60 分钟。",
            c + " × 60 + " + r + " = " + (60 * c + r) + "（分钟）",
          );
        case 9:
          return l(
            "括号运算",
            "(" + r + " − " + t + ") × " + c,
            (r - t) * c,
            "先算括号里的减法。",
            r - t + " × " + c + " = " + (r - t) * c,
          );
        case 10:
          return l("三位数减法", r * 10 + " − " + d, r * 10 - d, "对齐数位，不够减时向前一位借一。");
        default:
          return f(
            "找规律",
            c + "，" + 2 * c + "，" + 4 * c + "，" + 8 * c + "，？",
            16 * c,
            "看看后一个数是前一个数的几倍。",
            "每次乘 2，所以下一项是 " + 16 * c + "。",
          );
      }
    let h = Ke([10, 20, 30, 40, 60, 80]),
      v = k(3, 8);
    switch (a) {
      case 0:
        return l("小数乘法", r / 10 + " × " + n, (r * n) / 10, "先按整数相乘，再确定小数点的位置。");
      case 1:
        return f(
          "求未知数",
          t + "x + " + n + " = " + (r * t + n) + "，x 是多少？",
          r,
          "等式两边先减去 " + n + "，再除以 " + t + "。",
          "x = " + r * t + " ÷ " + t + " = " + r,
        );
      case 2:
        return l(
          "百分数",
          r * 10 + " × " + h + "%",
          (r * h) / 10,
          "把百分数化成小数。",
          r * 10 + " × " + h / 100 + " = " + F((r * h) / 10),
        );
      case 3:
        return f(
          "分数",
          r * v + " 的 " + (v - 1) + "/" + v + " 是多少？",
          r * (v - 1),
          "先求一份，再乘分子。",
          r * v + " ÷ " + v + " × " + (v - 1) + " = " + r * (v - 1),
        );
      case 4:
        return f(
          "三角形面积",
          "三角形底 " + r + " 米，高 " + t + " 米，面积是多少平方米？",
          (r * t) / 2,
          "底乘高后，还要除以 2。",
          r + " × " + t + " ÷ 2 = " + (r * t) / 2,
        );
      case 5:
        return f(
          "比和比例",
          t + " ∶ " + n + " = " + t * c + " ∶ □。方框里填几？",
          n * c,
          "比的前后项同时乘相同的数，比值不变。",
          t * c + " ÷ " + t + " = " + c + "，" + n + " × " + c + " = " + n * c,
        );
      case 6:
        return l(
          "小数除法",
          (r * v) / 10 + " ÷ " + v / 10,
          r,
          "把被除数和除数同时乘 10。",
          r * v + " ÷ " + v + " = " + r,
        );
      case 7:
        return f(
          "体积",
          "长方体箱子长 " + t + "、宽 " + n + "、高 " + c + " 分米，体积有多少立方分米？",
          t * n * c,
          "长、宽、高相乘。",
          t + " × " + n + " × " + c + " = " + t * n * c,
        );
      case 8:
        return f(
          "平均数",
          "求 " + (r - n) + "、" + r + "、" + (r + n) + " 的平均数。",
          r,
          "把三个数相加，再除以 3。",
          r * 3 + " ÷ 3 = " + r,
        );
      case 9:
        return f(
          "圆的周长",
          "车轮直径 " + t + " 分米，圆周率取 3.14，周长是多少分米？",
          3.14 * t,
          "圆周率乘直径。",
          "3.14 × " + t + " = " + F(t * 3.14) + "（分米）",
        );
      case 10:
        return f(
          "百分率",
          "抽查 50 颗珍珠，其中 " + (r + 10) + " 颗合格。合格率是多少？",
          2 * (r + 10),
          "合格数除以总数，再化为百分数。",
          r + 10 + " ÷ 50 × 100% = " + 2 * (r + 10) + "%",
          "%",
        );
      default:
        return l(
          "简便运算",
          r + " × 99 + " + r,
          r * 100,
          "把最后一个数看成它乘 1，再合并。",
          r + " × (99 + 1) = " + r * 100,
        );
    }
  }
  function Ze(e, a) {
    const s = k(3, 9),
      t = k(2, 6),
      n = k(2, 5),
      c = k(11, 26),
      r = k(0, 2),
      d = Ne[r],
      l = le[r],
      f = d + l,
      h = (v, m, w, L, T = "") => re("商队账本", v, m, w, L, true, T);
    if (!e)
      switch (a % 5) {
        case 0:
          return h(
            "原有 " + s + " " + f + "，又买了 " + t + " " + f + "。现在共有多少" + d + "？",
            s + t,
            "前后两批合在一起。",
            s + " + " + t + " = " + (s + t),
            d,
          );
        case 1:
          return h(
            "一袋干粮 " + s + " 文，付了 20 文，找回几文？",
            20 - s,
            "付的钱减去价格。",
            "20 − " + s + " = " + (20 - s),
            "文",
          );
        case 2:
          return h(
            "一批货物赚了 " + (s + t) + " 文，扣除 " + t + " 文运费后还赚几文？",
            s,
            "把运费从赚到的钱里减去。",
            s + t + " − " + t + " = " + s,
            "文",
          );
        case 3:
          return h(
            "第一辆车装了 " + s + " 箱货，第二辆比它多 " + t + " 箱。第二辆装了几箱？",
            s + t,
            "比第一辆多，用加法。",
            s + " + " + t + " = " + (s + t),
            "箱",
          );
        case 4:
          return h(
            "车上有 " + (s + t + n) + " 箱货，先送出 " + s + " 箱，又送出 " + t + " 箱。还剩几箱？",
            n,
            "从总数连续减去两次送出的数量。",
            s + t + n + " − " + s + " − " + t + " = " + n,
            "箱",
          );
      }
    if (e === 1)
      switch (a % 5) {
        case 0:
          return h(
            "每" + f + "进价 " + c + " 文，卖价 " + (c + n) + " 文。卖出 " + t + " " + d + "，共赚几文？",
            t * n,
            "先算每" + d + "赚多少，再乘数量。",
            "（" + (c + n) + " − " + c + "）× " + t + " = " + t * n,
            "文",
          );
        case 1:
          return h(
            "把 " + s * t + " 箱货平均装上 " + t + " 辆车，每辆装几箱？",
            s,
            "总箱数平均分给每辆车。",
            s * t + " ÷ " + t + " = " + s,
            "箱",
          );
        case 2:
          return h(
            "每箱运费 " + s + " 文，运 " + t + " 箱，另付过桥费 " + n + " 文。总共几文？",
            s * t + n,
            "先算全部运费，再加过桥费。",
            s + " × " + t + " + " + n + " = " + (s * t + n),
            "文",
          );
        case 3:
          return h(
            "每" + f + "卖 " + s + " 文，买 " + t + " " + d + "，付了 100 文。应找回几文？",
            100 - s * t,
            "从付的钱里减去总价。",
            "100 − " + s + " × " + t + " = " + (100 - s * t),
            "文",
          );
        case 4:
          return h(
            "商队每小时走 " + s + " 千米，走了 " + t + " 小时，还差 " + n + " 千米到城门。全程几千米？",
            s * t + n,
            "把已经走的路和剩下的路相加。",
            s + " × " + t + " + " + n + " = " + (s * t + n),
          );
      }
    switch (a % 5) {
      case 0:
        return h(
          "货物标价 " + c * 10 + " 文，打八折出售。实际卖几文？",
          c * 8,
          "八折是原价的 80%。",
          c * 10 + " × 80% = " + c * 8,
          "文",
        );
      case 1:
        return h(
          "一批货物成本 " + c * 10 + " 文，按成本加价 20% 卖出。售价几文？",
          c * 12,
          "成本加上成本的 20%。",
          c * 10 + " × 1.2 = " + c * 12,
          "文",
        );
      case 2:
        return h(
          "运送 " + t + " 箱货，每箱重 " + (s + 0.5) + " 千克。每千克运费 2 文，共几文？",
          (2 * s + 1) * t,
          "先乘箱数求总质量，再乘每千克运费。",
          s + 0.5 + " × " + t + " × 2 = " + (2 * s + 1) * t,
          "文",
        );
      case 3:
        return h(
          "茶叶与丝绸的箱数比是 3∶2，共 " + s * 5 + " 箱。茶叶有几箱？",
          s * 3,
          "共 5 份，茶叶占 3 份。",
          s * 5 + " ÷ 5 × 3 = " + s * 3,
          "箱",
        );
      case 4:
        return h(
          "送完全部货物的四分之三后，还剩 " + t + " 箱。原来有几箱？",
          t * 4,
          "剩下的正好是全部的四分之一。",
          t + " × 4 = " + t * 4,
          "箱",
        );
    }
  }
  function ze(e, a) {
    const s = a % 3,
      t = Math.floor(a / 3),
      n = [(a + 2 * t) % 12, (a + 2 * t + 1) % 12, (a + 2 * t + 4) % 12, (a + 2 * t + 6) % 12].slice(
        0,
        s + 2,
      );
    a === 0 && (n[0] = 0);
    return [...n.map((c) => Pe(e, c, t)), Ze(e, a)];
  }
  const u = (e) => document.querySelector(e),
    R = (e) => Array.from(document.querySelectorAll(e)),
    Qe = {
      help: '<circle cx="12" cy="12" r="9.6"/><path d="M9 9a3.1 3.1 0 1 1 5 2.6q-2 1.3-2 2.6M12 17v.2"/>',
      audio: '<path d="M2 9h4l6-5v16l-6-5H2Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
      off: '<path d="M2 9h4l6-5v16l-6-5H2Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      heart:
        '<path d="M12 21C10 19 2 14 2 8a5.6 5.6 0 0 1 10-3 5.6 5.6 0 0 1 10 3c0 6-8 11-10 13z" fill="currentColor" stroke-width="1.3"/><path stroke="white" d="M5.4 8q0-2 2-2"/>',
      fire: '<path d="M4 14c0-4 2-5 3-8q2 1 2 4c3-2 4-5 3-9 6 3 8 8 8 13a8 8 0 1 1-16 0Z" fill="currentColor" stroke-width="1.5"/><path d="M8 17q0-2 5-6c-1 4 3 4 3 6a4 4 0 0 1-8 0" fill="#fffa99" stroke="none"/>',
      star: '<path d="M12 1Q13 10 23 12Q13 13 12 23Q10 13 1 12Q10 10 12 1Z" stroke-width="1.3"/><path d="M18 2v5m-2.5-2.5h5"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      left: '<path d="m15 5-7 7 7 7"/>',
      go: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      check: '<path d="M4 12l5 5L20 6" stroke-width="3"/>',
      bulb: '<path d="M9 17c0-3-4-3.5-4-8a7 7 0 1 1 14 0c0 4.5-4 5-4 8ZM10 21h4"/><path d="m10 9 2 3 2-3m-2 3v4" stroke="#a46825" fill="none"/>',
      win: '<path d="m12 1 3.2 6.7 7.4 1.2-5.3 5.2 1.2 7.4-6.5-3.4-6.5 3.4 1.2-7.4-5.3-5.2 7.4-1.2Z" fill="currentColor" stroke-width="1"/>',
      lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    },
    x = (e) =>
      '<svg class="icon ' +
      e +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      Qe[e] +
      "</svg>",
    de = (e) => Me[e] || "./assets/" + e + ".webp",
    M = (e) => '<img src="' + de(e) + '" draggable="false" alt="">',
    y = (e, a, s = "gold") => '<button class="' + s + '" id="' + e + '">' + a + "</button>",
    ue = (e) =>
      '<span class="stars" aria-label="' +
      e +
      '颗星">' +
      te(3)
        .map((a) => '<i class="' + (a < e ? "bright" : "") + '">' + x("win") + "</i>")
        .join("") +
      "</span>",
    p = (e, a) => {
      const s = u(e);
      s && (s.onclick = a);
    },
    I = (e, a) => R(e).forEach((s) => (s.onclick = () => a(s)));
  function j(e, a) {
    u(e).textContent = a;
  }
  const Le = "jadeRoadSchool04",
    g = {
      l: 1,
      sound: true,
      profiles: [],
    },
    Te = {};
  let i,
    o,
    J = false,
    X,
    N,
    ve,
    we = true;
  try {
    const e = JSON.parse(localStorage.getItem(Le));
    e && ee[e.l] && Array.isArray(e.profiles) && Object.assign(g, e);
  } catch {}
  function C(e, a = 1900) {
    clearTimeout(ve);
    j("#toast", e);
    u("#toast").classList.toggle("up", !!e);
    e && (ve = setTimeout(() => u("#toast").classList.remove("up"), a));
  }
  function O() {
    try {
      localStorage.setItem(Le, JSON.stringify(g));
    } catch {
      we && C("此浏览器仅能临时保留进度");
      we = false;
    }
  }
  function q(e) {
    if (!g.sound) return;
    const a = (Te[e] ??= new Audio(Ee[e] || "./audio/" + e + ".mp3"));
    a.volume = 0.55;
    a.currentTime = 0;
    a.play().catch(() => {});
  }
  function ke() {
    u("#sound").innerHTML = x(g.sound ? "audio" : "off");
    u("#sound").setAttribute("aria-pressed", g.sound);
    u("#sound").title = g.sound ? "关闭音效" : "打开音效";
  }
  function he(e) {
    return {
      n: e,
      deck: ze(g.l, e),
      i: 0,
      miss: [],
      hints: [],
      err: 0,
      combo: 0,
      clear: 0,
      reward: 0,
      rest: false,
    };
  }
  function De() {
    return {
      coin: 36,
      hp: 5,
      pots: 2,
      cargo: [[], [], []],
      profit: 0,
      trades: 0,
      marks: [],
      wrong: [],
      run: he(0),
      practice: null,
    };
  }
  function Ge() {
    i = g.profiles[g.l] ??= De();
    o = i.practice || i.run;
  }
  const fe = () => Math.floor(o.n / 3),
    pe = () => i.cargo.reduce((e, a) => e + a.length, 0),
    je = () => i.marks.reduce((e, a) => e + a, 0),
    P = () => (i.practice ? i.practice.hp : i.hp);
  function me(e) {
    i.practice ? (i.practice.hp = e) : (i.hp = e);
  }
  function S(e, a, s = null, t = "") {
    const n = u("#veil");
    n.hidden && (X = document.activeElement);
    C("");
    N = s;
    u("#back").hidden = !s;
    u("#window").className = "paper " + t;
    j("#subject", e);
    u("#content").innerHTML = a;
    n.hidden = false;
    document.body.classList.add("opened");
    u("#content").scrollTop = 0;
    u("#exit").focus({
      preventScroll: true,
    });
  }
  function B() {
    u("#veil").hidden = true;
    document.body.classList.remove("opened");
    u("#content").innerHTML = "";
    N = null;
    C("");
    X != null &&
      X.isConnected &&
      X.focus({
        preventScroll: true,
      });
  }
  function U() {
    const e = P(),
      a = o.deck.length - o.i;
    j("#hearts", e + " / 5");
    j("#hits", a + " / " + o.deck.length);
    u("#green").style.width = e * 20 + "%";
    u("#red").style.width = (a * 100) / o.deck.length + "%";
    j("#money", i.coin);
    j("#stock", "× " + (i.practice ? i.practice.pots : i.pots));
    u("#badge").hidden = !i.wrong.length;
    j("#badge", i.wrong.length);
  }
  function We() {
    const e = fe(),
      a = u("#land");
    a.dataset.zone != e &&
      ((a.dataset.zone = e),
      (a.innerHTML =
        (!e && !Me.bg0 ? '<source media="(max-width:760px)" srcset="./assets/trail.webp">' : "") +
        '<img alt="" fetchpriority="high" src="' +
        de("bg" + e) +
        '">'),
      (u(".fall").innerHTML = te(10)
        .map(
          (t) =>
            '<i class="' +
            (e || t % 3 === 0 ? "mote" : "") +
            '" style="left:' +
            ((t * 41) % 98) +
            "%;animation-delay:-" +
            t * 1.79 +
            "s;animation-duration:" +
            (6 + (t % 4) * 1.54) +
            's"></i>',
        )
        .join("")));
    const s = u("#beast");
    s.dataset.n != o.n && ((s.dataset.n = o.n), (s.innerHTML = M(Oe[o.n])));
    s.className = "unit " + ["", "elite", "king"][o.n % 3] + (o.clear ? " gone" : "");
    j("#boss", H[o.n][1]);
    j("#place", (i.practice ? "试炼 " : "第 " + (o.n + 1) + " 关 · ") + H[o.n][0]);
    u("#grade").innerHTML = ee[g.l] + x("down");
  }
  function He(e, a, s = []) {
    let t = e.word
      ? '<div class="words">' + e.text + "</div>"
      : '<div class="math ' +
        (e.text.length > 12 ? "wide" : "") +
        '">' +
        e.text.replace("?", "<b>?</b>") +
        "</div>";
    return (
      '<div class="task"><p>' +
      a +
      "</p>" +
      t +
      '</div><div class="choices">' +
      e.opts
        .map(
          (n, c) =>
            '<button data-value="' +
            n +
            '" class="' +
            ((n + e.unit).length >= 5 ? "long " : "") +
            (s.includes(n) ? 'miss" disabled' : '"') +
            "><i>" +
            (s.includes(n) ? x("close") : "ABCD"[c]) +
            "</i>" +
            n +
            e.unit +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function Z() {
    Ge();
    We();
    U();
    O();
    const e = o.deck[o.i];
    if (((u("#actions").hidden = !!o.clear || o.rest), o.clear || o.rest)) {
      j("#title", o.clear ? "降妖成功" : "歇一歇");
      u("#challenge").innerHTML =
        '<div class="result">' +
        M(o.clear ? "shop" : "heal") +
        "<h3>" +
        (o.clear ? ue(o.clear) : "体力用完了") +
        "</h3><p>" +
        (o.clear ? xe[o.n] : "在驿站休息一下，继续答这道题。") +
        "</p>" +
        y("recap", o.clear ? "查看战果" + x("go") : "免费休息") +
        "</div>";
      p("#recap", o.clear ? Q : ge);
      return;
    }
    j("#title", e.label === "商队账本" ? "商队账本" : "降妖挑战");
    u("#challenge").innerHTML = He(
      e,
      "第 " +
        (o.i + 1) +
        " / " +
        o.deck.length +
        " 题　·　" +
        (e.label === "商队账本" ? "答对即可通关" : e.label + "破阵"),
      o.miss,
    );
    I("#challenge [data-value]", Fe);
  }
  function Xe() {
    R("[data-src]").forEach((e) => (e.src = de(e.dataset.src)));
    R("[data-i]").forEach((e) => (e.outerHTML = x(e.dataset.i)));
    p("#back", () => (N == null ? undefined : N()));
    p("#exit", B);
    p("#veil", (e) => {
      e.target === u("#veil") && B();
    });
    p("#sound", () => {
      g.sound = !g.sound;
      g.sound || Object.values(Te).forEach((e) => e.pause());
      ke();
      q("tap");
      O();
      C(g.sound ? "音效已开启" : "音效已关闭");
    });
    for (const [e, a] of Object.entries({
      guide: Ue,
      grade: qe,
      map: oe,
      stage: oe,
      pack: ie,
      purse: ie,
      shop: V,
      book: _,
      tip: Re,
      recover: Je,
    }))
      p("#" + e, () => {
        J || (q("tap"), a());
      });
    ke();
    Z();
    o.rest ? ge() : o.clear && Q();
  }
  document.addEventListener("keydown", (e) => {
    var t;
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || J) return;
    const a = !u("#veil").hidden;
    if (a && e.key === "Escape") {
      N ? N() : B();
      return;
    }
    if (a && e.key === "Tab") {
      const n = R("#window button:not(:disabled):not([hidden])").filter((r) => r.offsetWidth);
      if (!n.length) return;
      let c = n.indexOf(document.activeElement);
      (c === -1 || (!c && e.shiftKey) || (c === n.length - 1 && !e.shiftKey)) &&
        (e.preventDefault(), n[e.shiftKey ? n.length - 1 : 0].focus());
    }
    let s = "abcd".indexOf(e.key.toLowerCase());
    s === -1 && (s = "1234".indexOf(e.key));
    s >= 0 && ((t = R((a ? "#window" : "#challenge") + " [data-value]")[s]) == null || t.click());
  });
  const ce = () => window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  function ye(e, a) {
    var T;
    const s = u("#fx"),
      t = s.getContext("2d"),
      n = (s.width = s.clientWidth * 2),
      c = (s.height = s.clientHeight * 2),
      r = n * (e ? 0.33 : 0.68),
      d = n * (e ? 0.765 : 0.235),
      l = c * 0.558,
      f = performance.now(),
      h = e ? "#28ffd9" : "#ff644c",
      v = u(e ? "#beast" : "#hero");
    if (!ce()) {
      let K = function (G, A, b, E) {
          t.fillStyle = E;
          t.beginPath();
          t.arc(G, A, Math.max(0.2, b), 0, Math.PI * 2);
          t.fill();
        },
        se = function (G) {
          const A = (G - f) / 920;
          if ((t.clearRect(0, 0, n, c), !(A > 1))) {
            if (((t.shadowBlur = n * 0.024), (t.shadowColor = h), A < 0.47))
              for (let b = 13; b >= 0; b--) {
                let E = (A - b * 0.009) / 0.37;
                if (E < 0 || E > 1) continue;
                const Y = r + (d - r) * E,
                  W = l - 0.14 * c * 4 * E * (1 - E);
                K(Y, W, n * 0.0025 * (14 - b), h);
                K(Y, W, n * 0.00155 * (14 - b), "#fffdc5");
              }
            if (A >= 0.37) {
              let b = (A - 0.37) / 0.63;
              t.globalAlpha = 1 - b * b;
              for (const [E, Y, W] of D) {
                let be = 1 - (1 - b) ** 3;
                K(
                  d + E * be,
                  l + Y * be + c * 0.115 * b * b,
                  W * (n / 330) * (1 - b * 0.68),
                  W % 2 ? h : "#fff18c",
                );
              }
              t.lineWidth = n * 0.009 * (1 - b);
              t.strokeStyle = "#fffac7";
              t.beginPath();
              t.arc(d, l, n * 0.18 * Math.sqrt(b), 0, Math.PI * 2);
              t.stroke();
              t.globalAlpha = 1;
            }
            requestAnimationFrame(se);
          }
        };
      var w = K,
        L = se;
      const D = te(30).map((G) => {
        let A = (G * Math.PI * 2) / 30,
          b = (n * k(6, 19)) / 100;
        return [Math.cos(A) * b, Math.sin(A) * b, k(1, 4)];
      });
      requestAnimationFrame(se);
      (T = v.animate) == null ||
        T.call(
          v,
          [
            {
              transform: "translateX(0)",
            },
            {
              transform: "translateX(" + (e ? 7 : -7) + "%)",
            },
            {
              transform: "translateX(0)",
            },
          ],
          {
            delay: 320,
            duration: 220,
          },
        );
    }
    const m = document.createElement("strong");
    m.className = "impact " + (e ? "hit" : "ouch");
    m.innerText = a;
    u(".world").appendChild(m);
    setTimeout(() => m.remove(), ce() ? 450 : 960);
  }
  function Fe(e) {
    if (J || e.disabled || o.clear || o.rest) return;
    const a = o.deck[o.i],
      s = Number(e.dataset.value),
      t = s === a.answer;
    J = true;
    C("");
    t
      ? (o.i++,
        o.combo++,
        (o.miss = []),
        e.classList.add("right"),
        (e.querySelector("i").innerHTML = x("check")),
        o.i === o.deck.length &&
          ((o.clear = 1 + +!o.err + +!o.hints.length),
          (i.marks[o.n] = Math.max(i.marks[o.n] || 0, o.clear)),
          i.practice ||
            ((o.reward = 12 + fe() * 3 + 6 * (o.n % 3) + o.clear * 2),
            (i.coin += o.reward),
            o.n % 3 === 2 && i.pots++,
            o.n === 14 &&
              ((o.sold = 0),
              i.cargo.forEach((n, c) => {
                for (; n.length;) {
                  const r = z[14][c];
                  i.profit += r - n.shift();
                  i.coin += r;
                  o.sold += r;
                  i.trades++;
                }
              })))),
        q("spell"),
        ye(true, o.combo > 1 ? o.combo + " 连击！" : "答对了！"))
      : (o.miss.push(s),
        o.err++,
        (o.combo = 0),
        me(P() - 1),
        (o.rest = P() === 0),
        (e.disabled = true),
        e.classList.add("miss"),
        (e.querySelector("i").innerHTML = x("close")),
        i.wrong.some((n) => n.q.text === a.text) ||
          i.wrong.unshift({
            q: a,
            n: o.n,
          }),
        q("miss"),
        ye(false, "体力 −1"),
        C("再算一算，或点「看提示」", 1500));
    U();
    O();
    setTimeout(
      () => {
        J = false;
        o.clear ? (Z(), q("won"), Q()) : o.rest ? (Z(), ge()) : t && Z();
      },
      ce() ? 460 : t ? 960 : 720,
    );
  }
  function Je() {
    const e = i.practice || i;
    if (o.clear || o.rest) return;
    if (P() === 5) {
      C("体力已满，先留着灵药吧");
      return;
    }
    if (!e.pots) {
      i.practice ? C("试炼灵药已用完，体力耗尽可免费休息") : V();
      return;
    }
    let a = Math.min(5 - P(), 2);
    e.pots--;
    me(P() + a);
    U();
    O();
    q("heal");
    C("使用灵药，体力 +" + a);
  }
  function Re() {
    o.hints.includes(o.i) || o.hints.push(o.i);
    O();
    const e = o.deck[o.i];
    S(
      "算盘锦囊",
      '<div class="result">' +
        M("logo") +
        "<h3>" +
        e.text +
        "</h3><p>" +
        e.hint +
        "</p>" +
        y("ok", "我来试试", "jade") +
        "</div>",
    );
    p("#ok", B);
  }
  function ge() {
    S(
      "商队驿站",
      '<div class="result">' +
        M("heal") +
        "<h3>坐下来，喝口茶吧！</h3><p>不扣铜钱，已答对的题也会保留。补满体力后，继续刚才的题。</p>" +
        y("refill", "免费休息，恢复体力") +
        "</div>",
    );
    p("#refill", () => {
      me(5);
      o.rest = false;
      B();
      Z();
      q("heal");
    });
  }
  function Ce() {
    o.n === 14 || i.practice || ((i.hp = Math.min(5, i.hp + 1)), (i.run = he(o.n + 1)), ne());
  }
  function ne() {
    B();
    Z();
    window.scrollTo(0, 0);
    q("travel");
  }
  function Q() {
    const e = o.n === 14 && !i.practice;
    let a = i.practice
      ? "试炼完成，最佳星级已更新"
      : e
        ? "五段商路全部打通！"
        : "第 " + (o.n + 1) + " 关 · " + H[o.n][0];
    const s = i.practice
        ? ""
        : '<div class="reward">' +
          M("coin") +
          "铜钱 +" +
          o.reward +
          (o.n % 3 === 2 ? M("heal") + "灵药 +1" : "") +
          "</div>",
      t = i.practice
        ? y("resume", "返回商路")
        : e
          ? y("journal", "查看商路", "jade") + y("newGrade", "换个年级")
          : y("deal", "进集市", "jade") + y("move", "前往" + H[o.n + 1][0] + x("go")),
      n = e
        ? '<p class="ribbon">已降伏 15 只妖怪 · 完成 60 题<br>商路星级 ' +
          je() +
          " / 45　铜钱 " +
          i.coin +
          " 文<br>交易净收益 " +
          i.profit +
          " 文" +
          (o.sold ? "（余货已售出）" : "") +
          "</p>"
        : "";
    S(
      e ? "天下通商" : i.practice ? "试炼战果" : "降妖成功",
      '<div class="result">' +
        M(e ? "hero" : "shop") +
        ue(o.clear) +
        "<h3>" +
        a +
        "</h3><p>" +
        xe[o.n] +
        "</p>" +
        s +
        n +
        "<small>答错 " +
        o.err +
        " 次 · " +
        o.hints.length +
        ' 题使用提示</small><div class="row">' +
        t +
        "</div></div>",
    );
    p("#deal", () => V(Q));
    p("#move", Ce);
    p("#journal", oe);
    p("#newGrade", qe);
    p("#resume", $);
  }
  function $() {
    i.practice = null;
    ne();
  }
  function qe() {
    S(
      "选择年级",
      '<p class="lead">每个年级段都有独立的商路和行囊，切换时自动保存。</p><div class="levels">' +
        ee
          .map((e, a) => {
            var s;
            return (
              '<button data-level="' +
              a +
              '" class="' +
              (g.l === a ? "selected" : "") +
              '">' +
              M(["m1", "m2", "m3"][a]) +
              "<span><b>" +
              e +
              "</b><small>" +
              ["加减法、找规律、人民币", "乘除法、周长、面积", "小数、分数、百分数"][a] +
              "</small></span><strong>" +
              (a === g.l
                ? "当前"
                : (s = g.profiles[a]) != null && s.marks.length
                  ? g.profiles[a].marks.filter(Boolean).length + "/15"
                  : "出发") +
              "</strong></button>"
            );
          })
          .join("") +
        "</div>",
    );
    I("[data-level]", (e) => {
      g.l = Number(e.dataset.level);
      ne();
    });
  }
  function oe() {
    const e = ["青竹山", "碧海湾", "赤沙岭", "飞雪原", "玄月天"];
    let a =
      '<div class="line"><span>' +
      ee[g.l] +
      " · 已过 " +
      i.marks.filter(Boolean).length +
      "/15</span><b>" +
      x("win") +
      je() +
      " / 45</b></div>";
    i.practice && (a += y("resume", "返回商路 · " + H[i.run.n][0], "jade wideBtn"));
    a +=
      '<div class="routes">' +
      e
        .map(
          (s, t) =>
            '<section class="' +
            (fe() === t ? "here" : "") +
            '"><h3>' +
            s +
            "</h3><div>" +
            te(3)
              .map((n) => {
                const c = t * 3 + n,
                  r = false;
                return (
                  '<button data-stage="' +
                  c +
                  '" ' +
                  (r ? "disabled" : "") +
                  ' class="' +
                  (c === o.n ? "selected" : "") +
                  '"><b>' +
                  (c + 1) +
                  " " +
                  H[c][0] +
                  "</b>" +
                  (i.marks[c] ? ue(i.marks[c]) : "<small>" + (c === i.run.n ? "当前关卡" : "去试炼") + "</small>") +
                  "</button>"
                );
              })
              .join("") +
            "</div></section>",
        )
        .join("") +
      '</div><p class="lead">每一关都可以单独试炼，刷新星级。试炼不改变商路上的货物和铜钱。</p>';
    S("商路地图", a);
    p("#resume", $);
    I("[data-stage]", (s) => {
      const t = +s.dataset.stage;
      if (t === o.n && !o.clear) {
        B();
        return;
      }
      if (t === i.run.n && !i.run.clear) {
        $();
        return;
      }
      ((i.practice = {
          ...he(t),
          hp: 5,
          pots: 2,
        }),
        ne());
    });
  }
  function Se(e = false) {
    const a = i.run.n,
      s = z[a],
      t = z[a + 1];
    return (
      '<div class="goods">' +
      le
        .map((n, c) => {
          const r = i.cargo[c],
            d = t ? t[c] - s[c] : 0,
            l = r.length ? s[c] - r[0] : 0,
            f = t ? "下站 " + t[c] + " 文 " + (d > 0 ? "↑" : "↓") : "最后一站",
            h = r.length ? "卖出一件" + (l >= 0 ? "赚 " + l : "亏 " + -l) + " 文" : "未进货";
          return (
            '<div class="sku">' +
            M(Ie[c]) +
            "<span><b>" +
            n +
            " × " +
            r.length +
            "</b><small>现价 " +
            s[c] +
            ' 文</small></span><div class="tradeInfo"><strong class="' +
            (d > 0 ? "rise" : "") +
            '">' +
            (e ? f : h) +
            "</strong><small>" +
            (e ? h : "进价 " + (r.length ? r[0] + " 文" : "—")) +
            "</small></div>" +
            (e
              ? '<div class="buyrow">' +
                (t
                  ? '<button data-buy="' +
                    c +
                    '" class="jade" ' +
                    (i.coin < s[c] || pe() >= 6 ? "disabled" : "") +
                    ">进货</button>"
                  : "") +
                '<button data-sell="' +
                c +
                '" class="sand" ' +
                (r.length ? "" : "disabled") +
                ">卖出</button></div>"
              : "") +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  const Ae = () =>
    '<div class="line"><b>' +
    M("coin") +
    i.coin +
    " 文</b><span>货物 " +
    pe() +
    " / 6</span><b>" +
    M("heal") +
    "× " +
    i.pots +
    "</b></div>";
  function V(e = null) {
    if (i.practice) {
      C("试炼中无法交易，可从地图返回商路");
      return;
    }
    if (o.n === 14 && o.clear) {
      Q();
      return;
    }
    const a = o.n < 14,
      s = a
        ? "下站是" + H[o.n + 1][0] + "。挑涨价的货物，带到下站卖。"
        : "商路终点，通关后余货将按现价自动售出。",
      t = o.clear
        ? y("next", "出发去" + H[o.n + 1][0] + x("go"), "gold wideBtn")
        : y("stay", "返回战斗", "gold wideBtn");
    S(
      H[o.n][0] + " · 集市",
      Ae() +
        '<p class="lead">' +
        s +
        "</p>" +
        Se(true) +
        '<div class="potion">' +
        M("heal") +
        '<span><b>回血灵药</b><small>每瓶恢复 2 点体力</small></span><button id="take" class="jade" ' +
        (i.coin < 9 ? "disabled" : "") +
        ">9 文买一瓶</button></div>" +
        t,
      e,
      "shopUI",
    );
    function n(c) {
      let r = u("#content").scrollTop;
      U();
      O();
      V(e);
      u("#content").scrollTop = r;
      q("buy");
      C(c, 1050);
    }
    I("[data-buy]", (c) => {
      const r = +c.dataset.buy,
        d = z[o.n][r];
      i.coin < d ||
        pe() >= 6 ||
        !a ||
        ((i.coin -= d), i.cargo[r].push(d), n("购入" + le[r] + "，花费 " + d + " 文"));
    });
    I("[data-sell]", (c) => {
      const r = +c.dataset.sell,
        d = z[o.n][r];
      if (!i.cargo[r].length) return;
      const l = d - i.cargo[r].shift();
      i.coin += d;
      i.profit += l;
      i.trades++;
      n(
        "卖得 " + d + " 文" + (l > 0 ? "，赚了 " + l + " 文" : l < 0 ? "，亏了 " + -l + " 文" : "，原价售出"),
      );
    });
    p("#take", () => {
      i.coin >= 9 && (i.pots++, (i.coin -= 9), n("灵药 +1"));
    });
    p("#stay", B);
    p("#next", Ce);
  }
  function ie() {
    const e = z[i.run.n],
      a = i.cargo.reduce((s, t, n) => s + t.length * e[n], 0);
    S(
      "我的行囊",
      Ae() +
        '<p class="lead">' +
        H[i.run.n][0] +
        " · 所有货物现值 " +
        a +
        " 文</p>" +
        Se() +
        '<div class="ribbon">共售出 ' +
        i.trades +
        " 件　交易净收益 " +
        i.profit +
        ' 文</div><p class="lead">多批货物按进货顺序卖出。进价和单件盈亏显示最先购入的一件。</p>' +
        (i.practice
          ? y("resume", "结束试炼，回到商路", "jade wideBtn")
          : i.run.n === 14 && i.run.clear
            ? y("reward", "查看通关战果", "gold wideBtn")
            : y("enter", "逛一逛集市", "jade wideBtn")),
    );
    p("#resume", $);
    p("#enter", () => V(ie));
    p("#reward", Q);
  }
  function _() {
    let e = i.wrong;
    S(
      "错题本",
      e.length
        ? '<p class="lead">还有 ' +
            e.length +
            ' 道题。点开重练，独立答对后就能移出。</p><div class="levels">' +
            e
              .map(
                ({ q: a, n: s }, t) =>
                  '<button data-study="' +
                  t +
                  '"><span><small>第 ' +
                  (s + 1) +
                  " 关 · " +
                  a.label +
                  "</small><b>" +
                  a.text +
                  "</b></span>" +
                  x("go") +
                  "</button>",
              )
              .join("") +
            "</div>"
        : '<div class="result">' +
            M("note") +
            "<h3>没有待复习的题</h3><p>旅途中答错的题都会记在这里。</p>" +
            y("ok", "继续旅行") +
            "</div>",
    );
    p("#ok", B);
    I("[data-study]", (a) => Be(+a.dataset.study));
  }
  function Be(e) {
    const { q: a, n: s } = i.wrong[e],
      t = {
        ...a,
        opts: ae(a.opts),
      };
    S(
      "错题重练",
      He(t, H[s][0] + " · " + a.label) + '<p class="lead" id="proof">复习不消耗体力。</p>',
      _,
      "study",
    );
    let n = false;
    I("#content [data-value]", (c) => {
      if (+c.dataset.value !== a.answer) {
        n = true;
        c.classList.add("miss");
        c.disabled = true;
        c.querySelector("i").innerHTML = x("close");
        q("miss");
        j("#proof", a.hint);
        return;
      }
      n || (i.wrong.splice(e, 1), U(), O());
      q("spell");
      S(
        "算对了",
        '<div class="result">' +
          M("logo") +
          "<h3>" +
          a.proof +
          "</h3><p>" +
          (n ? "刚才有选错，再独立答对一次就能移出错题本。" : "这道题已经移出错题本。") +
          "</p>" +
          y("more", n ? "再练一次" : i.wrong.length ? "下一道" : "完成复习") +
          "</div>",
        _,
      );
      p("#more", () => (i.wrong.length ? Be(n ? e : 0) : _()));
    });
  }
  function Ue() {
    S(
      "小掌柜手册",
      '<div class="guide">' +
        [
          [
            "hero",
            "踏上商路",
            "从桃花渡出发，闯过 15 关，赶到玄月城。点年级可切换难度，每个年级段单独保存在当前浏览器。",
          ],
          [
            "logo",
            "答对就能施法",
            "每答对一题，妖怪失去 1 点妖力。连续答对可以连击。每关最后一题是商队的账本题。可按 A、B、C、D 选答案。",
          ],
          [
            "heal",
            "补充体力",
            "答错扣 1 点体力，再试一次或看提示。点回血可用一瓶灵药恢复 2 点，过关出发恢复 1 点。体力用完可免费休息。",
          ],
          [
            "shop",
            "沿途做生意",
            "点集市看下站价格。低价进货，在高价的地方卖出赚差价。每次买卖一件，最多带 6 件。钱也能用来买灵药。",
          ],
          [
            "map",
            "点亮商路",
            "每关通过得一星，没有答错再得一星，不看提示再得一星。点地图重玩已通过的关卡，去错题本复习。",
          ],
        ]
          .map(([e, a, s]) => "<h3>" + M(e) + a + "</h3><p>" + s + "</p>")
          .join("") +
        "</div>" +
        y("ok", "知道了", "jade wideBtn"),
    );
    p("#ok", B);
  }
  Xe();
})();
