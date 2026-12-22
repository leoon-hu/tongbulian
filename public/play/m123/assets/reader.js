"use strict";

(() => {
  const Ge = [
      [
        ["合起来", "找到题里的两部分。想知道一共有多少，就把这两部分加在一起。", "151447fd35d0"],
        ["还剩多少", "先找出原来的数量，再看少了多少。用原来的数量减去少掉的部分。", "ce8f7e40c023"],
        ["谁多谁少", "把两边的物品一个对一个排好。用大数减去小数，看看多出来几个。", "7d91815a8e20"],
        ["原来有多少", "倒过来想一想。把已经拿走的部分和剩下的部分合起来，就是原来的数量。", "de8c49cc4c52"],
        ["连续加减", "一步一步算。先看第一次变化，再从刚算出的数量出发，算第二次变化。", "f4d885535b21"],
        ["先加再减", "先把新添的和原来的合起来，别忘了再减去后来用掉的部分。", "a526f8242135"],
        ["几个几", "每一组都一样多。数一数有几组，再用每组的数量乘组数。", "3ea57eefef24"],
        ["平均分", "先找出总数，再找平均分成几份。用总数除以份数，就知道每份有多少。", "1064ea5b8418"],
        ["能分几组", "题目告诉你每组有多少。用总数除以每组的数量，就能算出组数。", "cfc1c919a487"],
        ["购物找零", "先算买这些东西一共要花多少钱，再从付出的钱里减去总价。", "1694378844ba"],
        ["乘加乘减", "先用乘法算出整组的总数，再读一遍题目，看看还要加上还是减去一部分。", "c6643e31557b"],
        ["经过时间", "看清开始和结束的时刻。可以先走到下一个整点，再数还要走几分钟。", "ca108b2c1e11"],
        ["倍的应用", "找出表示一份的那个数量。要求几份一共有多少，就用一份的数量乘倍数。", "079e372a649d"],
        ["最多几组", "试着用总数除以每组的数量。剩下的不够再分一组，只算完整的组数。", "8f8ee5c36510"],
        ["连乘再除", "先看清每箱装几盒，再看每盒有几个。算出总数后，再按要求平均分。", "7c9ae24a3586"],
        ["买东西算价钱", "先想办法求出一件物品的价格，再用这个单价算出新数量对应的总价。", "e0639200924f"],
        ["长方形周长", "沿着长方形走一圈，会走过两条长和两条宽。把长与宽的和乘二。", "3391592b5f45"],
        ["长方形面积", "想想每行能摆几个小正方形，一共可以摆几行。把长乘宽，注意面积单位。", "205047741823"],
        ["速度与路程", "看看题目缺哪一个量。速度乘时间等于路程，也可以用除法反过来求。", "c687a6291a05"],
        ["相遇问题", "两边同时向对方出发，每小时缩短的距离是两人的速度之和。", "8a676af08202"],
        ["和差问题", "先从总数里去掉多出来的部分。剩下的刚好是两个较小数的和。", "77379eacefd2"],
        ["求平均数", "把每次的数量全部加起来，再看一共记录了几次。总数除以次数就是平均数。", "6d0ba9f5c8c3"],
        ["至少几辆", "先算能坐满几辆车。如果还有人没坐上车，就要再准备一辆。", "047e9fdcd43a"],
        ["归一问题", "先算出每台机器每小时能完成多少，再想一想，换了台数和时间该怎样算。", "04daadf3c4ea"],
        ["小数乘法", "看清每千克多少钱，买了多少千克。两数相乘后，检查小数点的位置。", "1e9a0871ac4d"],
        ["小数除法", "先分清总价和数量。把总价除以数量，结果就是每千克的价格。", "74e02c883c74"],
        ["求未知数", "把不知道的量设为未知数。先根据题意写出相等关系，再按相反顺序解开它。", "3cef98e5c280"],
        ["三角形面积", "找出一组对应的底和高。想想两个相同的三角形能拼成什么，再计算面积。", "eaf5bcd9ba8a"],
        ["长方体体积", "先用长乘宽算出底面积，再乘高。注意最后要用立方单位。", "aec57f785d5c"],
        ["分数加减", "先看分母是否相同。分母不同就先通分，再加减分子，最后检查能不能约分。", "c22467cfe576"],
        ["求几分之几", "找出把哪个总量看作单位一。这个总量乘对应的分数，就能得到那一部分。", "92989c6f7f0a"],
        [
          "已知部分求整体",
          "找准题中已知的部分和它对应的分数。用这部分的量除以分数，求出整体。",
          "29e82091ef5c",
        ],
        ["按比分配", "先把比的前项和后项加起来，求出总份数。算出每份的量，再看要取几份。", "379ffd74e8d9"],
        ["百分数应用", "找出作为标准的原来数量。先算出变化的量，再判断要加上还是减去。", "b21356f9eaba"],
        ["折扣购物", "几折就表示按原价的十分之几出售。先把折扣写成小数，再用原价乘它。", "717d6df29aa2"],
        [
          "圆的计算",
          "看清给的是半径还是直径。求周长用圆周率乘直径，求面积用圆周率乘半径的平方。",
          "b11c57e84665",
        ],
      ],
      [
        ["十以内加法", 0, "00000", "ten"],
        ["十以内减法", 1, "00000", "ten"],
        ["先加再减", 5, "00000", ""],
        ["原来有多少", 3, "00111", "teen"],
        ["连加与连减", 4, "00000", ""],
        ["退位减法", 1, "11111", "borrow"],
        ["二十以内加减", 5, "11111", ""],
        ["百以内加法", 0, "22222", "simple"],
        ["百以内减法", 1, "22222", "simple"],
        ["找出差多少", 2, "22222", "simple"],
        ["百以内混合", 5, "22222", ""],
        ["乘法口诀", 6, "00111", ""],
        ["购物找零", 9, "00111", ""],
        ["乘加与乘减", 10, "00111", ""],
        
        ["平均分一分", 7, "00111", ""],
        ["能装几袋", 8, "00111", ""],
        ["装满多少包", 13, "00000", ""],
        ["几倍是多少", 12, "00000", ""],
        ["乘法巧应用", 10, "11222", ""],
        ["比较多少", 2, "22222", ""],
        ["加减大闯关", 5, "22222", "large"],
        ["求一个数的几倍", 12, "00111", ""],
        ["多位数乘一位数", 6, "11122", "multi"],
        ["买东西算价钱", 15, "00111", ""],
        ["同分母分数", 29, "00000", ""],
        ["除法与余数", 13, "11122", ""],
        ["长方形周长", 16, "00111", ""],
        ["长方形面积", 17, "00112", ""],
        ["先求总数再平分", 14, "00111", ""],
        ["小数加法", 0, "11111", "plusMoney"],
        ["三位数乘两位数", 6, "22222", "hundred"],
        ["速度与路程", 18, "00111", ""],
        ["和差问题", 20, "00011", ""],
        ["至少几辆车", 22, "00111", ""],
        ["归一小能手", 23, "00011", ""],
        ["小数减法", 1, "11111", "minusMoney"],
        ["除数是两位数", 13, "22222", "dozen"],
        ["相遇问题", 19, "00111", ""],
        ["求平均数", 21, "00112", ""],
        ["归一进阶", 23, "11122", ""],
        ["小数乘法", 24, "00112", ""],
        ["小数除法", 25, "01112", ""],
        ["求未知数", 26, "00112", ""],
        ["三角形面积", 27, "00112", ""],
        ["小数相乘进阶", 24, "22222", ""],
        ["正方体体积", 28, "00111", "cube"],
        ["长方体体积", 28, "01112", ""],
        ["异分母加法", 29, "11122", "add"],
        ["异分母减法", 29, "11122", "sub"],
        ["分数综合", 29, "11222", ""],
        ["分数乘法", 30, "00112", ""],
        ["分数除法", 31, "01112", ""],
        ["分数乘法进阶", 30, "11222", ""],
        ["圆的周长和面积", 35, "00112", ""],
        ["百分数应用", 33, "00111", ""],
        ["商场打折", 34, "00112", ""],
        ["百分数增减", 33, "11222", ""],
        ["圆柱体积", 28, "00112", "cylinder"],
        ["比的综合应用", 32, "11222", ""],
        ["行程与相遇", 19, "22222", "meet"],
      ],
    ],
    c = (e, t) => e + Math.floor(Math.random() * (t - e + 1)),
    S = (e) => e[c(0, e.length - 1)];
  function F(e) {
    let t = [...e];
    for (let n = t.length - 1; n > 0; n--) {
      let l = c(0, n);
      [t[n], t[l]] = [t[l], t[n]];
    }
    return t;
  }
  const _ = (e, t) => (t ? _(t, e % t) : e),
    ee = (e, t) => {
      let n = _(e, t);
      return t === n ? String(e / n) : e / n + "/" + t / n;
    };
  function He(e, t = "") {
    let n = String(e)
      .normalize("NFKC")
      .trim()
      .replace(/[⁄∕]/g, "/")
      .replace(/\s*\/\s*/g, "/");
    if ((t && n.endsWith(t) && (n = n.slice(0, -t.length).trim()), n.length > 30)) return null;
    if (/^\d{1,11}\/\d{1,11}$/.test(n)) {
      const [r, m] = n.split("/").map(BigInt);
      return m ? [r, m] : null;
    }
    if (!/^(?:\d{1,12}(?:\.\d{0,10})?|\.\d{1,10})$/.test(n)) return null;
    let [l, $ = ""] = n.split(".");
    return [BigInt(l + $), 10n ** BigInt($.length)];
  }
  function _e(e, t) {
    let n = He(e, t.unit),
      l = He(t.ans);
    return !n || !l ? null : n[0] * l[1] === n[1] * l[0];
  }
  const Ze = "小宇 小禾 果果 小乐 朵朵 明明 琪琪 天天 安安 米粒 亮亮 佳佳 小林 小雨 小满 乐乐".split(" "),
    qe = [
      ["彩笔", "支"],
      ["铅笔", "支"],
      ["橡皮", "块"],
      ["练习本", "本"],
      ["故事书", "本"],
      ["贴纸", "张"],
      ["卡片", "张"],
      ["书签", "枚"],
      ["彩纸", "张"],
      ["积木", "块"],
      ["乒乓球", "个"],
      ["小红花", "朵"],
      ["贝壳", "枚"],
      ["玻璃珠", "颗"],
      ["折纸星星", "颗"],
      ["气球", "个"],
    ],
    We = [
      ["笔记本", "本"],
      ["橡皮", "块"],
      ["小尺子", "把"],
      ["练习本", "本"],
      ["中性笔", "支"],
      ["胶棒", "支"],
      ["文件夹", "个"],
      ["卡纸", "张"],
    ],
    et = ["苹果", "橘子", "梨", "桃子", "西红柿", "黄瓜", "葡萄", "西瓜", "胡萝卜", "土豆"];
  function tt(e, t, n) {
    const l = (...s) => s[t],
      $ = (s, i, a, d) => c(s, l(i, a, d)),
      r = (s, i, a, ...d) => ({
        t: e,
        d: t,
        text: s,
        ans: String(i),
        unit: a,
        steps: d,
      }),
      [m, v] = F(Ze),
      [u, o] = S(qe),
      [B, W] = S(We),
      k = S(et),
      b = S(["学校", "少年宫", "夏令营", "兴趣班", "冬令营", "科技社", "学校社团", "班级"]),
      w = (s, i = u, a = o) => s + a + i,
      Q = n === "large" ? 999 : n === "teen" ? l(10, 19, 19) : l(10, 20, 100);
    if (e <= 5) {
      const s = c(Math.ceil(Q * 0.55), Q),
        i = c(1, s - 1),
        a = s - i;
      if (e === 0)
        return r(
          `${m}有${w(i)}，${v}有${w(a)}。两人一共有多少${o}${u}？`,
          s,
          o,
          `把两人的数量相加　${i}＋${a}＝${s}（${o}）`,
        );
      if (e === 1)
        return r(
          `${b}有${w(s)}，发给同学们${i}${o}。还剩多少${o}${u}？`,
          a,
          o,
          `总数减去发出的数量　${s}－${i}＝${a}（${o}）`,
        );
      if (e === 2) {
        const f = c(0, 1);
        return r(
          `${m}收集了${w(s)}，${v}收集了${w(i)}。${f ? m + "比" + v + "多" : v + "比" + m + "少"}收集了多少${o}？`,
          a,
          o,
          `大数减小数　${s}－${i}＝${a}（${o}）`,
        );
      }
      if (e === 3)
        return r(
          `${m}送给${v}${w(i)}后，自己还剩${a}${o}。${m}原来有多少${o}${u}？`,
          s,
          o,
          `送出的加上剩下的　${i}＋${a}＝${s}（${o}）`,
        );
      if (e === 4) {
        const f = c(1, s - 2),
          p = c(1, s - f - 1),
          x = s - f - p;
        return c(0, 1)
          ? r(
              `${m}有${w(f)}，又收到${p}${o}，后来又收到${x}${o}。现在一共有多少${o}${u}？`,
              s,
              o,
              `第一次收到后　${f}＋${p}＝${f + p}（${o}）`,
              `第二次收到后　${f + p}＋${x}＝${s}（${o}）`,
            )
          : r(
              `${m}有${w(s)}，上午送出${f}${o}，下午又送出${p}${o}。还剩多少${o}？`,
              x,
              o,
              `上午过后　${s}－${f}＝${s - f}（${o}）`,
              `下午过后　${s - f}－${p}＝${x}（${o}）`,
            );
      }
      const d = c(1, s - 1);
      return r(
        `${m}原来有${w(i)}，又得到${a}${o}，后来送给${v}${d}${o}。现在${m}有多少${o}${u}？`,
        s - d,
        o,
        `得到后共有　${i}＋${a}＝${s}（${o}）`,
        `减去送出的　${s}－${d}＝${s - d}（${o}）`,
      );
    }
    if (e <= 11) {
      const s = c(l(2, 2, 5), l(5, 9, 9)),
        i = c(l(2, 3, 5), l(5, 9, 9)),
        a = s * i;
      if (e === 6)
        return r(
          `${b}有${i}个小组，每组领到${w(s)}。一共领到多少${o}${u}？`,
          a,
          o,
          `每组数量乘组数　${s}×${i}＝${a}（${o}）`,
        );
      if (e === 7)
        return r(
          `${b}把${w(a)}平均分给${i}个小组，每组分到多少${o}${u}？`,
          s,
          o,
          `总数除以组数　${a}÷${i}＝${s}（${o}）`,
        );
      if (e === 8)
        return r(
          `${m}整理${w(a)}，每${s}${o}放进一个袋子，正好装满多少个袋子？`,
          i,
          "个",
          `总数除以每袋数量　${a}÷${s}＝${i}（个）`,
        );
      if (e === 9) {
        const j = S([10, 20, 50, 100].filter((q) => q > a && q <= l(50, 100, 100)));
        return r(
          `每${W}${B}${s}元，${m}买了${i}${W}，付了${j}元。应找回多少元？`,
          j - a,
          "元",
          `先算总价　${s}×${i}＝${a}（元）`,
          `再算找零　${j}－${a}＝${j - a}（元）`,
        );
      }
      if (e === 10) {
        const j = c(1, Math.min(l(5, 9, 18), a - 1)),
          q = c(0, 1),
          N = q ? a + j : a - j;
        return r(
          `桌上有${i}盒${u}，每盒${s}${o}。${q ? "旁边另有" + j + o + "散放的" + u : "同学们从中拿走了" + j + o}，现在桌上一共有多少${o}${u}？`,
          N,
          o,
          `先算整盒的数量　${s}×${i}＝${a}（${o}）`,
          `${q ? "加上散放的" : "减去拿走的"}　${a}${q ? "＋" : "－"}${j}＝${N}（${o}）`,
        );
      }
      const d = c(7, 17),
        f = l(c(1, 4) * 10, c(2, 11) * 5, c(11, 57)),
        p = l(c((60 - f) / 10, 6) * 10, c(Math.max(3, (60 - f) / 5), 16) * 5, c(Math.max(28, 60 - f), 110)),
        x = f + p,
        Z = d + Math.floor(x / 60),
        M = x % 60,
        y = (j, q) => j + "时" + (q ? q + "分" : ""),
        L = S(["在操场上练习", "参加社团活动", "在图书馆读书", "在画室画画", "帮忙整理图书"]);
      return r(
        `${m}从${y(d, f)}开始${L}，到当天${y(Z, M)}结束。一共用了多少分钟？`,
        p,
        "分钟",
        `从开始到${d + 1}时　60－${f}＝${60 - f}（分钟）`,
        ...(x >= 120 ? [`从${d + 1}时到结束　60＋${M}＝${x - 60}（分钟）`] : []),
        ...(x > 60 ? [`合计　${60 - f}＋${x - 60}＝${p}（分钟）`] : []),
      );
    }
    if (e <= 17) {
      const s = $(3, 8, 23, 68),
        i = $(2, 5, 8, 9);
      if (e === 12)
        return r(
          `${m}收集了${w(s)}，${v}收集的数量是${m}的${i}倍。${v}收集了多少${o}${u}？`,
          s * i,
          o,
          `把${s}${o}看作一份，求${i}份　${s}×${i}＝${s * i}（${o}）`,
        );
      if (e === 13) {
        const p = c(1, i - 1),
          x = s * i + p;
        return r(
          `${b}有${w(x)}，每${i}${o}装成一包。最多可以装满多少包？`,
          s,
          "包",
          `总数除以每包数量　${x}÷${i}＝${s}（包）……${p}（${o}）`,
          `余下的${p}${o}不够再装满一包，只计${s}包。`,
        );
      }
      if (e === 14) {
        const p = $(2, 5, 7, 9),
          x = $(2, 4, 6, 9),
          Z = $(2, 4, 5, 9),
          M = t === 0 ? p : S([p, x, Z]),
          y = t === 0 ? p * i : p * Z,
          L = y * x;
        return r(
          `${b}有${x}箱${u}，每箱${p}盒，每盒${y / p}${o}。把这些${u}平均分给${M}个小组，每组得到多少${o}？`,
          L / M,
          o,
          `每箱　${p}×${y / p}＝${y}（${o}）`,
          `全部　${y}×${x}＝${L}（${o}）`,
          `平均分　${L}÷${M}＝${L / M}（${o}）`,
        );
      }
      if (e === 15) {
        const p = i + $(1, 3, 8, 15),
          x = $(2, 5, 9, 12);
        return r(
          `${m}买${i}${W}${B}花了${x * i}元。照这样的价钱，${v}买${p}${W}要花多少元？`,
          x * p,
          "元",
          `每${W}要　${x * i}÷${i}＝${x}（元）`,
          `${p}${W}要　${x}×${p}＝${x * p}（元）`,
        );
      }
      const a = e === 17 ? $(2, 6, 9, 9) : $(2, 6, 14, 35),
        d = a + $(1, 4, 10, 28),
        f = S(["菜地", "花坛", "草坪", "操场", "苗圃", "果园"]);
      return e === 16
        ? r(
            `一块长方形${f}长${d}米，宽${a}米。沿着边线走一圈，一共走多少米？`,
            (d + a) * 2,
            "米",
            `一条长与一条宽的和　${d}＋${a}＝${d + a}（米）`,
            `两组对边合计　${d + a}×2＝${2 * (d + a)}（米）`,
          )
        : r(
            `一块长方形${f}长${d}米，宽${a}米。这块${f}的面积是多少平方米？`,
            d * a,
            "平方米",
            `面积等于长乘宽　${d}×${a}＝${d * a}（平方米）`,
          );
    }
    if (e <= 23) {
      const s = $(2, 4, 6, 9);
      if (e === 18) {
        const [M, y] = S([
            ["一辆汽车", 40],
            ["一列火车", 90],
            ["一辆大巴", 45],
            ["一辆自行车", 10],
            ["一艘轮船", 20],
          ]),
          L = y + l(c(0, 1) * 10, c(0, 2) * 5, c(1, 10)),
          j = L * s,
          q = t === 0 ? 0 : c(0, 1);
        return q === 0
          ? r(
              `${M}平均每小时行驶${L}千米，行驶${s}小时一共走多少千米？`,
              j,
              "千米",
              `速度乘时间　${L}×${s}＝${j}（千米）`,
            )
          : q === 1
            ? r(
                `${M}用了${s}小时行驶${j}千米。平均每小时行驶多少千米？`,
                L,
                "千米",
                `路程除以时间　${j}÷${s}＝${L}（千米）`,
              )
            : r(
                `${M}平均每小时行驶${L}千米。按这个速度，行驶${j}千米需要几小时？`,
                s,
                "小时",
                `路程除以速度　${j}÷${L}＝${s}（小时）`,
              );
      }
      if (e === 19) {
        const M = t === 2 ? c(31, 45) : c(4, 7) * 10 + l(0, 5, 0),
          y = t === 2 ? c(46, 99 - M) : c(5, 8) * 10,
          L = s * (M + y),
          [j, q] = S([
            ["星河镇", "云溪镇"],
            ["青山村", "海滨城"],
            ["南城", "北城"],
            ["松林镇", "柳叶镇"],
            ["甲地", "乙地"],
          ]),
          N = n === "meet" || (t === 2 && c(0, 1));
        return r(
          `${N ? j + "和" + q + "相距" + L + "千米。" : ""}王叔叔和李阿姨分别从${j}和${q}同时开车相向出发，速度分别是每小时${M}千米和${y}千米。${N ? "几小时后相遇？" : s + "小时后相遇，两地相距多少千米？"}`,
          N ? s : L,
          N ? "小时" : "千米",
          `速度和　${M}＋${y}＝${M + y}（千米/时）`,
          N ? `相遇时间　${L}÷${M + y}＝${s}（小时）` : `两地距离　${M + y}×${s}＝${L}（千米）`,
        );
      }
      if (e === 20) {
        const M = $(8, 25, 100, 435),
          y = $(3, 9, 29, 98),
          L = M * 2 + y,
          j = t > 0 && c(0, 1);
        return r(
          `${m}和${v}一共有${w(L)}，${m}比${v}多${y}${o}。${j ? m : v}有多少${o}${u}？`,
          M + (j ? y : 0),
          o,
          `去掉多出的部分　${L}－${y}＝${M * 2}（${o}）`,
          `${v}的数量　${M * 2}÷2＝${M}（${o}）`,
          ...(j ? [`${m}的数量　${M}＋${y}＝${M + y}（${o}）`] : []),
        );
      }
      if (e === 21) {
        const M = l(3, 4, 5),
          y = $(12, 29, 65, 132),
          L = [],
          j = c(2, 7),
          q = c(1, 6);
        L.push(y + j, y - j);
        M > 3 && L.push(y + q, y - q);
        M % 2 && L.push(y);
        const [N, V] = S([
            ["跳绳", "下"],
            ["读书", "页"],
            ["做口算", "道"],
            ["给小树浇水", "棵"],
            ["整理卡片", "张"],
          ]),
          Le = N === "给小树浇水" ? "浇树" : N,
          je = F(L);
        return r(
          `${m}连续${M}天${Le}，每天的数量分别为${je.join("、")}${V}。平均每天${Le}多少${V}？`,
          y,
          V,
          `先合计　${je.join("＋")}＝${y * M}（${V}）`,
          `总数除以天数　${y * M}÷${M}＝${y}（${V}）`,
        );
      }
      if (e === 22) {
        const M = S(l([4, 5, 6], [6, 7, 8, 9], [28, 39, 46, 52])),
          y = $(2, 5, 12, 15),
          L = c(1, M - 1),
          j = y * M + L,
          q = S(["参观科技馆", "去秋游", "参加研学活动", "到博物馆参观", "去看演出"]);
        return r(
          `学校组织${j}名师生乘车${q}，每辆车最多可载${M}名师生。至少需要多少辆车？`,
          y + 1,
          "辆",
          `计算满载车辆　${j}÷${M}＝${y}（辆）……${L}（人）`,
          `剩下的人还需要一辆车　${y}＋1＝${y + 1}（辆）`,
        );
      }
      const i = $(2, 3, 5, 8),
        a = $(2, 3, 6, 9),
        d = $(3, 6, 14, 36),
        f = i + c(1, 4),
        p = a + c(1, 3),
        [x, Z] = S([
          ["零件", "个"],
          ["包装盒", "个"],
          ["文具袋", "个"],
          ["杯垫", "片"],
          ["纽扣", "枚"],
        ]);
      return r(
        `${i}台同样的机器${a}小时共生产${i * a * d}${Z}${x}。照这样计算，${f}台机器${p}小时能生产多少${Z}？`,
        d * f * p,
        Z,
        `每台每小时　${i * a * d}÷${i}÷${a}＝${d}（${Z}）`,
        `先算${f}台，再算${p}小时　${d}×${f}×${p}＝${d * f * p}（${Z}）`,
      );
    }
    if (e === 24 || e === 25) {
      const s = $(2, 8, 12, 18) * 10 + l(5, c(1, 9), c(1, 9)),
        i = $(2, 5, 6, 8) * 10 + l(0, 5, S([2, 3, 4, 6, 7, 8, 9])),
        a = (s * i) / 100;
      return e === 24
        ? r(
            `${k}每千克${s / 10}元，${m}买了${i / 10}千克。应付多少元？`,
            a,
            "元",
            `单价乘数量　${s / 10}×${i / 10}＝${a}（元）`,
          )
        : r(
            `${m}买${i / 10}千克${k}花了${a}元。每千克${k}多少元？`,
            s / 10,
            "元",
            `总价除以数量　${a}÷${i / 10}＝${s / 10}（元）`,
          );
    }
    if (e === 26) {
      const s = $(2, 4, 8, 12),
        i = $(3, 9, 19, 45),
        a = $(1, 8, 25, 57),
        d = s * i + a;
      return r(
        `${b}买了${s}盒同样的${u}，又单独买了${w(a)}，一共有${d}${o}。每盒有多少${o}？`,
        i,
        o,
        `设每盒有 x ${o}，列等式　${s}x＋${a}＝${d}`,
        `两边同时减去${a}　${s}x＝${d - a}`,
        `两边同时除以${s}　x＝${d - a}÷${s}＝${i}`,
      );
    }
    if (e === 27) {
      const s = $(3, 8, 15, 24) * 2,
        i = $(3, 9, 17, 25) + l(0, 0, 0.5),
        a = S(["彩旗", "纸片", "图案", "贴纸", "木板"]);
      return r(
        `三角形${a}的底是${s}厘米，对应的高是${i}厘米。它的面积是多少平方厘米？`,
        (s * i) / 2,
        "平方厘米",
        `底乘高　${s}×${i}＝${s * i}`,
        `再除以二　${s * i}÷2＝${(s * i) / 2}（平方厘米）`,
      );
    }
    if (e === 28) {
      const s = $(6, 10, 24, 45),
        i = c(3, s - 1),
        a = $(2, 6, 15, 20) + l(0, 0, 0.5),
        d = S(["积木", "木块", "模型", "石块", "纸盒"]);
      return r(
        `长方体${d}长${s}厘米，宽${i}厘米，高${a}厘米。它的体积是多少立方厘米？`,
        s * i * a,
        "立方厘米",
        `先求底面积　${s}×${i}＝${s * i}（平方厘米）`,
        `底面积乘高　${s * i}×${a}＝${s * i * a}（立方厘米）`,
      );
    }
    if (e === 29) {
      const [s, i] = S(
        l(
          [
            [5, 5],
            [7, 7],
            [8, 8],
            [9, 9],
            [6, 6],
            [10, 10],
          ],
          [
            [3, 6],
            [4, 8],
            [2, 6],
            [5, 10],
            [3, 9],
          ],
          [
            [3, 5],
            [4, 7],
            [5, 8],
            [6, 7],
            [4, 9],
            [5, 9],
          ],
        ),
      );
      let a = c(1, s - 1),
        d = c(1, i - 1);
      for (; a * i === d * s || a * i + d * s >= s * i;) ((a = c(1, s - 1)), (d = c(1, i - 1)));
      const f = (s * i) / _(s, i),
        p = a * (f / s),
        x = d * (f / i),
        Z = n === "add" ? 1 : n === "sub" ? 0 : c(0, 1),
        G = t ? ee : (h, g) => h + "/" + g,
        M = G(Z ? p + x : Math.abs(p - x), f),
        y = G(a, s),
        L = G(d, i),
        j = Z || p > x ? p : x,
        q = Z || p > x ? x : p,
        N = Z ? "＋" : "－",
        V = S(["一项手工任务", "一个拼图作品", "一项绘画任务", "一份读书计划"]);
      return r(
        `${m}计划完成${V}，第一天完成全部的${y}，第二天完成全部的${L}。${Z ? "两天一共完成全部的几分之几？" : "两天的完成量相差全部的几分之几？"}`,
        M,
        "",
        y === p + "/" + f && L === x + "/" + f
          ? "分母相同，直接将分子相加或相减。"
          : "通分　" +
              [
                y !== p + "/" + f ? y + "＝" + p + "/" + f : "",
                L !== x + "/" + f ? L + "＝" + x + "/" + f : "",
              ]
                .filter(Boolean)
                .join("，"),
        `${Z ? "求和" : "大数减小数"}　${j}/${f}${N}${q}/${f}＝${M}`,
      );
    }
    if (e === 30 || e === 31) {
      let s = $(3, 5, 9, 15),
        i = t === 0 ? 1 : c(2, s - 1);
      for (; _(i, s) !== 1;) i = c(1, s - 1);
      const a = $(3, 9, 19, 36),
        d = s * a,
        f = i * a,
        p = ee(i, s);
      return e === 30
        ? r(
            `${b}共有${w(d)}，已发出总数的${p}。已经发出多少${o}？`,
            f,
            o,
            `总量乘对应分数　${d}×${p}＝${f}（${o}）`,
          )
        : r(
            `${b}发出了${w(f)}，占原来总数的${p}。原来共有多少${o}${u}？`,
            d,
            o,
            `部分量除以对应分数　${f}÷（${p}）＝${d}（${o}）`,
          );
    }
    if (e === 32) {
      let s = $(1, 3, 5, 9),
        i = $(2, 5, 7, 12);
      for (; _(s, i) > 1 || s === i;) i = c(2, 13);
      const a = $(2, 6, 15, 38),
        d = c(0, 1),
        f = d ? s : i,
        p = d ? m : v;
      return r(
        `把${w(a * (s + i))}按${s}∶${i}的比分给${m}和${v}。${p}分到多少${o}？`,
        f * a,
        o,
        `总份数　${s}＋${i}＝${s + i}（份）`,
        `每份　${a * (s + i)}÷${s + i}＝${a}（${o}）`,
        `${p}占${f}份　${a}×${f}＝${a * f}（${o}）`,
      );
    }
    if (e === 33) {
      const s = S(l([10, 20, 50], [15, 25, 30, 40], [12, 16, 18, 28, 32, 45])),
        i = 100 / _(100, s),
        a = i * c(6, l(10, 22, 35)),
        d = (a * s) / 100,
        f = c(0, 1),
        p = f ? a + d : a - d,
        [x, Z] = S([
          ["图书借阅量", "本"],
          ["博物馆参观人数", "人"],
          ["展览入场人数", "人"],
          ["面包销量", "个"],
          ["公园游客人数", "人"],
        ]);
      return r(
        `上周的${x}是${a}${Z}，本周比上周${f ? "增加" : "减少"}了${s}%。本周的${x}是多少${Z}？`,
        p,
        Z,
        `以上周为标准，变化量为　${a}×${s}%＝${d}（${Z}）`,
        `计算本周数量　${a}${f ? "＋" : "－"}${d}＝${p}（${Z}）`,
      );
    }
    if (e === 34) {
      const [s, i] = S([
          ["书包", "个"],
          ["词典", "本"],
          ["篮球", "个"],
          ["保温杯", "个"],
          ["运动鞋", "双"],
          ["故事书套装", "套"],
        ]),
        a = l(c(4, 15) * 10, c(16, 98) * 2, c(39, 327)),
        d = S(l([60, 70, 80, 90], [65, 75, 85, 95], [68, 72, 78, 82, 88, 92])),
        f = "零一二三四五六七八九",
        p = f[Math.floor(d / 10)] + (d % 10 ? f[d % 10] : "");
      return r(
        `一${i}${s}原价${a}元，现在打${p}折出售。实际要付多少元？`,
        (a * d) / 100,
        "元",
        `${p}折表示按原价的${d}%付款。`,
        `原价乘折扣　${a}×${d / 100}＝${(a * d) / 100}（元）`,
      );
    }
    const D = $(2, 6, 14, 28),
      T = c(0, 1),
      X = t === 0 ? !T : c(0, 1),
      Ue = S(["杯垫", "纸片", "桌面模型", "徽章图案", "钟面", "圆盘"]),
      pe = (314 * (T ? D * D : 2 * D)) / 100,
      Ye = T && X ? [`半径　${2 * D}÷2＝${D}（厘米）`] : !T && !X ? [`直径　${D}×2＝${2 * D}（厘米）`] : [],
      Me = T ? "平方厘米" : "厘米";
    return r(
      `圆形${Ue}的${X ? "直径" : "半径"}是${X ? 2 * D : D}厘米。它的${T ? "面积" : "周长"}是多少${Me}？（π 取 3.14）`,
      pe,
      Me,
      ...Ye,
      T
        ? `圆周率乘半径的平方　3.14×${D}×${D}＝${pe}（平方厘米）`
        : `圆周率乘直径　3.14×${2 * D}＝${pe}（厘米）`,
    );
  }
  const [Qe, nt] = Ge,
    De = ["萌芽森林", "碧海灯塔", "金穗风车", "冰雪山谷", "糖果乐园", "星光城堡"],
    Ke = (e) => "一二三四五六"[e] + "年级",
    J = (e) => Ke(e >> 1) + "上下"[e % 2] + "册",
    Be = (e) => nt[Math.floor(e / 6) * 5 + (e % 6)],
    $e = (e) => (e % 6 === 5 ? "综合挑战" : Be(e)[0]);
  function st(e, t) {
    const [n, l, $, r] = e,
      m = Number($[t]),
      [v, u] = S(qe),
      [o, B] = F(Ze),
      W = (k, b, w, ...Q) => ({
        t: l,
        d: m,
        text: k,
        ans: String(b),
        unit: w,
        steps: Q,
      });
    if (r === "borrow" || r === "simple") {
      const k = r === "borrow",
        b = k ? c(2, 9) : c(11, 79);
      let w = k ? c(11, 9 + b) : b + c(1, 100 - b);
      !k && w % 10 < b % 10 && t < 3 && (w = b + 10);
      const Q = w - b;
      return l === 2
        ? W(
            `${o}有${w}${u}${v}，${B}有${b}${u}。${o}比${B}多多少${u}？`,
            Q,
            u,
            `用较多的数量减去较少的数量　${w}－${b}＝${Q}（${u}）`,
          )
        : l === 0
          ? W(
              `${o}带来${b}${u}${v}，${B}又带来${Q}${u}。两人一共带来多少${u}${v}？`,
              w,
              u,
              `把两人的数量合起来　${b}＋${Q}＝${w}（${u}）`,
            )
          : W(
              `${o}有${w}${u}${v}，送给${B}${b}${u}。现在还剩多少${u}${v}？`,
              Q,
              u,
              `总数减去送出的数量　${w}－${b}＝${Q}（${u}）`,
            );
    }
    if (r === "plusMoney" || r === "minusMoney") {
      const k = l === 0,
        b = F(We).slice(0, 2),
        w = c(22, 166) * (k ? 10 : 1),
        Q = c(13, 95) * (k ? 10 : 1),
        D = w / 100,
        T = Q / 100,
        X = (w + Q) / 100;
      return k
        ? W(
            `${o}买一${b[0][1]}${b[0][0]}花了${D}元，又买一${b[1][1]}${b[1][0]}花了${T}元。一共花了多少元？`,
            X,
            "元",
            `把小数点对齐，再把两笔钱相加　${D}＋${T}＝${X}（元）`,
          )
        : W(
            `${o}有${X}元，买一${b[0][1]}${b[0][0]}用去${D}元。还剩多少钱？`,
            T,
            "元",
            `把小数点对齐，用原有的钱减去花掉的钱　${X}－${D}＝${T}（元）`,
          );
    }
    if (r === "multi" || r === "hundred") {
      const k = r === "multi" ? (t < 3 ? c(12, 99) : c(101, 298)) : c(101, 695),
        b = r === "multi" ? c(2, 9) : c(12, 76);
      return W(
        `工厂每天生产${k}${u}${v}。照这样计算，${b}天一共能生产多少${u}？`,
        k * b,
        u,
        `一天生产的数量乘天数　${k}×${b}＝${k * b}（${u}）`,
      );
    }
    if (r === "dozen") {
      const k = c(3, 24),
        b = c(12, 40),
        w = c(1, b - 1),
        Q = k * b + w;
      return W(
        `仓库里有${Q}${u}${v}，每${b}${u}装满一箱。最多能装满多少箱？`,
        k,
        "箱",
        `总数除以每箱的数量　${Q}÷${b}＝${k}（箱）……${w}（${u}）`,
        `剩下的${w}${u}不够装满一箱，只计满箱。`,
      );
    }
    if (r === "cube") {
      const k = c(2, 9 + t * 2),
        b = S(["木块", "石块", "积木", "模型", "冰块"]);
      return W(
        `一块正方体${b}的棱长是${k}厘米。它的体积是多少立方厘米？`,
        k ** 3,
        "立方厘米",
        `正方形底面积　${k}×${k}＝${k * k}（平方厘米）`,
        `底面积乘高　${k * k}×${k}＝${k ** 3}（立方厘米）`,
      );
    }
    if (r === "cylinder") {
      const k = c(2, 6 + t),
        b = c(3, 10 + 2 * t),
        w = (314 * k * k) / 100,
        Q = t >= 3,
        D = (314 * k * k * b) / 100;
      return W(
        `一个圆柱形${S(["积木", "模型", "木块", "零件"])}的底面${Q ? "直径" : "半径"}是${Q ? 2 * k : k}厘米，高是${b}厘米。体积是多少立方厘米？（π 取 3.14）`,
        D,
        "立方厘米",
        ...(Q ? [`半径　${2 * k}÷2＝${k}（厘米）`] : []),
        `圆形底面积　3.14×${k}×${k}＝${w}（平方厘米）`,
        `底面积乘高　${w}×${b}＝${D}（立方厘米）`,
      );
    }
    for (let k = 0; k < 200; k++) {
      const b = tt(l, m, r);
      if (!((r === "add" || r === "sub") && b.steps[0].startsWith("分母相同"))) return b;
    }
    throw Error("生成题目失败");
  }
  function it(e) {
    const t = e.ans,
      n = new Set([t]);
    if (t.includes("/")) {
      const [l, $] = t.split("/").map(Number);
      for (const r of F([1, -1, 2, -2, 3, -3])) l + r > 0 && l + r < $ && n.size < 4 && n.add(e.t === 29 && e.d === 0 ? l + r + "/" + $ : ee(l + r, $));
      for (; n.size < 4;) {
        let r = c(2, 12);
        n.add(ee(c(1, r - 1), r));
      }
    } else {
      const l = Number(t),
        $ = 10 ** (t.split(".")[1] || "").length;
      let r = Math.round(l * $);
      const m = r >= 1e3 ? [1, 10, 20, 100, 200, $] : r > 20 ? [1, 2, 5, 10, 20] : [1, 2, 3, 4];
      for (let v of F(m.flatMap((u) => [u, -u]))) r + v > 0 && n.size < 4 && n.add(String((r + v) / $));
    }
    return F([...n]);
  }
  function ot(e) {
    const t = new Set(),
      n = F([0, 1, 2, 3, 4]);
    return Array.from(
      {
        length: 5,
      },
      (l, $) => {
        const r = Be(e % 6 === 5 ? e - 5 + n[$] : e);
        for (let m = 0; m < 300; m++) {
          const v = st(r, $),
            y = v.t + v.text.replace(/[^\d.]+/g, " ");
          if (!t.has(y))
            return (
              t.add(y),
              {
                ...v,
                skill: r[0],
                options: $ < 2 ? it(v) : null,
              }
            );
        }
        throw Error("请再试一次");
      },
    );
  }
  const z = (e) => document.querySelector(e),
    Ne = (e) => [...document.querySelectorAll(e)],
    ve = (e, t = 22, n = 24, l = "") =>
      `<svg class="${l}" width="${t}" height="${t}" viewBox="0 0 ${n} ${n}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,
    at = {
      next: "M9 5l7 7-7 7",
      close: "M6 6l12 12M6 18 18 6",
      back: "M20 12H4m7-7-7 7 7 7",
      down: "M5 9l7 7 7-7",
      sound: "M3 9h4l5-5v16l-5-5H3zm13 0q3 3 0 6m3-10q6 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6",
      stop: "M6 5h12v14H6z",
      lock: "M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5zm7 4v2",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 4.4 2.6Q12 12 12 14m0 3v.1",
      pin: "M12 22S4 14.5 4 9a8 8 0 1 1 16 0c0 5.5-8 13-8 13zm3-13a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
      note: "M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M11 8h5m-5 5h4",
      pen: "M15 5l4 4M3 21l5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16zm10 0h8",
      ok: "M4 12l5 5L20 6",
      hint: "M8.5 17c0-4-4-4-4-9a7.5 7.5 0 0 1 15 0c0 5-4 5-4 9zM10 21h4m-2-4v-6m-3-2 3 3 3-3",
      reset: "M3 11a9 9 0 1 1 3 8M3 4v7h7",
      undo: "M9 4l-6 6 6 6m-6-6h11q7 0 7 10",
      del: "M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7",
      flag: "M4 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0",
      erase: "M3 15l10-12 9 7-10 11H9zm4-5 9 7m-6 4h11",
      home: "M2 12 12 3l10 9m-17-1v10h5v-7h4v7h5V11",
      map: "M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15m8-12v15",
    },
    Te = "M16 2L20.6 10.5 30 12 23 19 24.6 29 16 24.3 7.4 29 9 19 2 12 11.4 10.5Z",
    Ee = {
      star: `<path d="${Te}" fill="#ffba0f" stroke="#ed900b" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 2L20.6 10.5 30 12 16 16 2 12 11.4 10.5Z" fill="#ffec6a"/><path d="M16 2V16L2 12 11.4 10.5Z" fill="#fff399"/><path d="M16 16L9 19 7.4 29 16 24Z" fill="#ffda21"/><path d="M16 16L30 12 23 19 24.6 29Z" fill="#ff980f"/>`,
      cup: '<path d="M9 6H2q0 11 10 11m11-11h7q0 11-10 11M16 16v10M10 26h12" stroke="#e98113" stroke-width="3"/><path d="M6 3h20L24 14Q16 27 8 14Z" fill="#ffb115" stroke="#ed8d0e" stroke-width="1.4"/><path d="M8 4h7v13Q9 15 8 4" fill="#ffdd4b"/><path d="M7 3h18" stroke="#ffe97f" stroke-width="3"/><path d="M9 26h14l2 4H7z" fill="#ee7633"/><path d="M16 5l1.6 3.1 3.4.5-2.5 2.5.6 3.4L16 13l-3.1 1.5.6-3.4L11 8.6l3.4-.5z" fill="white"/>',
      book: '<path fill="#2c66d3" d="M5 5q0-3 4-3h17v27H9q-4 0-4-4z"/><path d="M9 23h16v4H9q-3-2 0-4" fill="white"/><path fill="#6698ff" d="M5 5q0-3 4-3h18v20H9q-3 0-4 3z"/><path d="M10 2v20" stroke="#386edf" stroke-width="2"/><path d="M15 8h8M15 12h6" stroke="white" stroke-width="2"/><path d="M17 24h5v7l-2.5-2-2.5 2" fill="#ff7658"/>',
      compass:
        '<circle cx="16" cy="16" r="15" fill="#fb9911"/><circle cx="16" cy="15" r="14" fill="#ffdb45"/><circle cx="16" cy="15" r="10.8" fill="#fff" stroke="#ed9e23" stroke-width="1"/><path d="M23 7l-4 11-6-6Z" fill="#ff6451"/><path d="M9 23l4-11 6 6Z" fill="#167ae6"/><circle cx="16" cy="15" r="2" fill="#19468a"/>',
    },
    g = (e, t = 21) =>
      Ee[e] ? ve('<g stroke="none">' + Ee[e] + "</g>", t, 32, "ico " + e) : ve(`<path d="${at[e]}"/>`, t),
    Ae = (e, t = 22) =>
      `<span class="stars" aria-label="${e} 颗星">${[0, 1, 2].map((n) => (n < e ? g("star", t) : ve(`<path fill="currentColor" d="${Te}"/>`, t, 32, "unlit"))).join("")}</span>`,
    ye = (e) =>
      `<i aria-hidden="true" class="island" style="background-position:${(e % 3) * 50}% ${Math.floor(e / 3) * 100}%"></i>`,
    rt = () =>
      '<picture><source media="(max-width:700px)" srcset="./art/p.webp"><img class="pilot" src="./art/pilot.webp" width="540" height="360" alt="小狗飞行员" fetchpriority="high" draggable="false"></picture>';
  function lt() {
    const e =
        '<svg viewBox="0 0 255 100"><path fill="white" d="M16 91a16 16 0 0 1 1-32q6-41 51-29c20-48 101-37 104 16 27-22 55-1 56 19 32-2 34 26 8 26z"/></svg>',
      t =
        '<svg viewBox="0 0 380 175" fill="none"><path d="M-10 80q58-50 141 14c83 64 114-24 70-25-44-1 3 135 184 14" stroke="white" opacity=".95" stroke-width="4" stroke-dasharray="10 12" stroke-linecap="round"/></svg>';
    z("#scenery").innerHTML =
      `<div class="vapor">${[0, 1, 2, 3, 4, 5, 6].map((n) => "<i>" + e + "</i>").join("")}</div><div class="trail">${t}</div><div class="trail two">${t}</div><div class="bottomSky"><svg width="100%" height="100%" viewBox="0 0 1400 240" preserveAspectRatio="none"><path fill="#b8ecfe" d="M0 100Q120-9 270 160T670 165T1020 170T1400 50V240H0"/><path fill="#dbf5ff" d="M0 40Q100 8 230 157T610 140T985 200T1400 105V240H0"/><path fill="#f8fdff" d="M0 60Q95 36 120 122Q206 93 242 180Q315 130 390 200Q480 160 530 218H988Q1040 148 1120 186Q1160 116 1240 158Q1260 95 1310 111Q1350 45 1400 66V240H0"/></svg></div>`;
  }
  const $t = z("#app"),
    A = z("#overlay"),
    P = z("#voice"),
    ne = z("#fx"),
    U = (e) =>
      String(e ?? "").replace(
        /[<>"'&]/g,
        (t) =>
          ({
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
            "&": "&amp;",
          })[t],
      ),
    E = (e, t, n = "", l = "", $ = "") =>
      `<button type="button" data-a="${e}" class="${n}" ${l ? 'aria-label="' + l + '" title="' + l + '"' : ""} ${$}>${t}</button>`,
    Ce = "islet.math.1",
    ct = ["上册", "下册"],
    Y = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, n) => n,
      ),
    I = (e) => H.best[e] || 0;
  let H = {
    best: {},
    active: {},
    last: null,
    sound: true,
    wrong: [],
    review: null,
    reports: {},
  };
  try {
    let e = JSON.parse(localStorage.getItem(Ce));
    e != null && e.best && e != null && e.active && Array.isArray(e.wrong) && Object.assign(H, e);
  } catch {}
  let O = "home",
    K = 0,
    h,
    be,
    le,
    ge = 0,
    Se = false;
  function se(e) {
    clearTimeout(be);
    z("#toast").textContent = e;
    z("#toast").hidden = false;
    be = setTimeout(() => (z("#toast").hidden = true), 2400);
  }
  function G() {
    try {
      localStorage.setItem(Ce, JSON.stringify(H));
    } catch {
      Se || se("本次进度只能临时保存");
      Se = true;
    }
  }
  const Xe = (e) => {
    var t;
    return ((t = window.__audio) == null ? undefined : t[e]) || "./audio/" + e + ".mp3";
  };
  function de(e) {
    H.sound && ((ne.src = Xe(e)), ne.play().catch(() => {}));
  }
  function R() {
    ge++;
    P.pause();
    const e = z('[data-a="hear"]');
    e && (e.innerHTML = g("sound", 17) + "听提示");
  }
  function dt() {
    if (!P.paused) {
      R();
      return;
    }
    R();
    ne.pause();
    const e = ge,
      t = z('[data-a="hear"]');
    z("#tip").hidden = false;
    t.innerHTML = g("stop", 17) + "停止";
    P.onended = R;
    P.onerror = () => {
      ge === e && (R(), se("无法播放录音，可以看文字提示"));
    };
    P.src = Xe(Qe[ae().t][2]);
    P.play().catch(P.onerror);
  }
  function ue(e, t, n = "") {
    R();
    A.hidden && (le = document.activeElement);
    z("main").setAttribute("inert", "");
    document.body.classList.add("locked");
    A.innerHTML = `<section class="pop ${n}" role="dialog" aria-modal="true" aria-labelledby="popTitle"><div class="pophead"><h2 id="popTitle">${e}</h2>${E("close", g("close", 23), "round", "关闭")}</div><div class="inside">${t}</div></section>`;
    A.hidden = false;
    A.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function he() {
    A.hidden = true;
    A.innerHTML = "";
    z("main").removeAttribute("inert");
    document.body.classList.remove("locked");
    le == null ||
      le.focus({
        preventScroll: true,
      });
  }
  const ce = (e) => Y(6).reduce((t, n) => t + I(e * 6 + n), 0),
    Oe = () => Y(12).reduce((e, t) => e + ce(t), 0),
    te = (e) => Y(6).filter((t) => I(e * 6 + t) > 0).length,
    Re = () => true;
  function Fe() {
    const e = O === "home",
      t = O === "play" || O === "result",
      n = e
        ? '<div class="logo">' + g("compass", 37) + "数学探险岛</div>"
        : E(
            t && h.k >= 0 ? "map" : "home",
            g("back", 19) + (t && h.k >= 0 ? "关卡地图" : "选年级"),
            "hudbtn goBack",
          );
    z("#hud").innerHTML =
      n +
      `<div class="spacer"></div>
 ${E("awards", g("star", 23) + "<strong>" + Oe() + "</strong>", "hudbtn score", "我的星星和勋章")}
 ${O !== "play" ? E("wrongs", g("book", 23) + "错题本" + (H.wrong.length ? "<i>" + H.wrong.length + "</i>" : ""), "hudbtn journal") : E("scratch", g("pen", 18) + "草稿板", "hudbtn journal")}
 ${E("sound", g(H.sound ? "sound" : "mute"), "hudbtn round", H.sound ? "关闭音效" : "打开音效")}
 ${E("help", g("help", 23), "hudbtn round", "玩法说明")}`;
  }
  function C(e, t = true) {
    A.hidden || he();
    clearTimeout(be);
    z("#toast").hidden = true;
    R();
    O = e;
    Fe();
    document.body.dataset.page = O;
    $t.innerHTML = {
      home: ht,
      map: ft,
      play: vt,
      result: bt,
    }[O]();
    t && window.scrollTo(0, 0);
  }
  const fe = (e) => "hue" + Math.floor(e / 2);
  function ut() {
    return '<u class="shine"></u>'.repeat(4);
  }
  function ht() {
    let e = H.last,
      t = e != null && H.active[e],
      n = e != null && I(e) && e % 6 !== 5 && !I(e + 1) ? e + 1 : e;
    const l =
      e != null
        ? E(
            "continue:" + n,
            (t ? "继续" : "前往") +
              " · " +
              J(Math.floor(n / 6)) +
              " 第" +
              ((n % 6) + 1) +
              "关" +
              g("next", 16),
            "continue",
          )
        : "<p>选择年级和学期，出发去闯关！</p>";
    return `<header class="hero">${ut()}<div class="htext"><h1><span data-t="应用题">应用题</span><span data-t="大闯关">大闯关</span></h1>${l}</div>${rt()}</header>
 <section class="grades" aria-label="选择年级和学期">${Y(6)
   .map(($) => {
     const r = ce(2 * $) + ce(2 * $ + 1);
     return `<article class="grade hue${$}">
   <div class="scene"><div class="land"><h2>${Ke($)}</h2><p>${g("pin", 16)}${De[$]}</p>
   <div class="earned">${g("star", 20)}<b>${r}</b> / 36</div></div>
   ${ye($)}</div><div class="books">${[0, 1]
     .map((m) => {
       let v = 2 * $ + m,
         u = te(v);
       return E(
         "term:" + v,
         `${ct[m]}<span>闯关</span>${u === 6 ? g("cup", 20) : g("next", 16)}`,
         "big",
         J(v) + "，已通关" + u + "关",
       );
     })
     .join("")}</div>
  </article>`;
   })
   .join("")}</section>`;
  }
  function ft() {
    const e = te(K);
    return `<section class="map ${fe(K)}"><div class="cover">
 <div><div class="eyebrow">${De[K >> 1]}</div><h1>${J(K)}</h1>
 <div class="stats">${g("flag", 16)}已通关 ${e}/6 <span></span>${g("star", 20)}${ce(K)}/18</div></div>${ye(K >> 1)}</div>
 <div class="road">
 <svg preserveAspectRatio="none" viewBox="0 0 400 500" class="route" aria-hidden="true"><path d="M120 0 C120 66 280 34 280 100 S120 134 120 200 S280 234 280 300 S120 334 120 400 S280 434 280 500" fill="none" stroke="white" stroke-width="14" stroke-linecap="round"/><path d="M120 0 C120 66 280 34 280 100 S120 134 120 200 S280 234 280 300 S120 334 120 400 S280 434 280 500" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="7 12" stroke-linecap="round"/></svg>
 ${Y(6)
   .map((t) => {
     const n = K * 6 + t,
       l = H.active[n],
       $ = Re(n),
       r = I(n),
       m = l ? "继续 " + l.a.length + "/5" : r ? "再挑战" : $ ? "去闯关" : "未解锁";
     return E(
       "launch:" + n,
       `<div class="stone">${$ ? (t === 5 ? g("cup", 34) : t + 1) : g("lock", 23)}${$ ? Ae(r, 17) : ""}</div>
   <div class="lvtext"><b>${$e(n)}</b><small>${m}${$ ? g("next", 13) : ""}</small></div>`,
       "node " + ($ ? (r ? "done" : "now") : "shut") + (t % 2 ? " rev" : ""),
       "第" + (t + 1) + "关 " + $e(n) + " " + m,
     );
   })
   .join("")}
 </div>
 <div class="caption">${e === 6 ? E("awards", g("cup") + "已获得本册勋章，去看看" + g("next", 16), "minor") : "想玩哪一关就点哪一关，每关 5 题，答对 3 题过关"}</div></section>`;
  }
  function pt() {
    ue(
      "怎么玩？",
      `<div class="help"><h3>${g("map")}选一座岛</h3><p>每个年级有上、下两册，都能直接选。每册有 5 个专项关和 1 个综合关，综合关会从前五关各抽一道题。年级与分册按常见学习进度安排，可能与所用教材略有不同。</p>
 <h3>${g("star")}点亮星星</h3><p>每关 5 题，答对 3、4、5 题分别得 1、2、3 颗星。每一关都能直接玩。重玩会换题，星星保留最高纪录。完成一册可获得勋章。</p>
 <h3>${g("pen")}动手算一算</h3><p>前两题选择答案，后三题填写数字。分数可用 / 输入，等值的分数和小数都算对。可以用草稿板演算，或点“听提示”听思路。喇叭只控制操作音效。</p>
 <h3>${g("book")}再练错题</h3><p>答错会收进错题本，重练答对后移出。错题重练不改变关卡成绩。进度和最近 100 道错题保存在当前浏览器，清除浏览数据会丢失。</p></div>`,
    );
  }
  function mt() {
    ue(
      "我的勋章",
      `<div class="count"><div>${g("star", 27)}${Oe()} / 216</div><div>${g("cup", 29)}${Y(12).filter((e) => te(e) === 6).length} / 12</div></div><p class="muted">每通过一册的 6 关，就能点亮一枚勋章。</p>
 <div class="badges">${Y(12)
   .map((e) =>
     E(
       "term:" + e,
       `<div class="medal">${ye(e >> 1)}${te(e) === 6 ? g("cup", 28) : g("lock", 17)}</div><b>${J(e)}</b><small>通关 ${te(e)} / 6</small>`,
       "badge " + fe(e) + (te(e) === 6 ? " lit" : ""),
     ),
   )
   .join("")}</div>`,
    );
  }
  function ze(e) {
    if (!Re(e)) {
      se("先通过第 " + (e % 6) + " 关，就能解锁啦");
      return;
    }
    K = Math.floor(e / 6);
    H.last = e;
    h = H.active[e] ??= {
      k: e,
      set: ot(e),
      i: 0,
      a: [],
      draft: "",
    };
    G();
    C("play");
    de("start");
  }
  const ae = () => h.set[h.i],
    ie = () => h.a.filter((e) => e.ok).length,
    oe = (e, t) => U(t) + (e.unit ? " " + e.unit : "");
  function we(e) {
    return `<div class="steps">${e.steps.map((t, n) => `<p><b>${n + 1}</b><span>${U(t)}</span></p>`).join("")}<strong>答　${oe(e, e.ans)}</strong></div>`;
  }
  function vt() {
    const e = h.i,
      t = h.a[e],
      n = ae(),
      l = h.k < 0,
      $ = e === h.set.length - 1;
    return `<section class="play ${fe(K)}"><div class="bar">
 <div><small>${l ? "错题本" : J(K) + " · 第 " + ((h.k % 6) + 1) + " 关"}</small><h2>${l ? "错题重练" : $e(h.k)}</h2></div>
 <div class="number"><b>${e + 1}</b> / ${h.set.length} 题</div></div>
 <div class="ticks">${h.set.map((r, m) => `<i class="${h.a[m] ? (h.a[m].ok ? "yes" : "no") : e === m ? "at" : ""}"></i>`).join("")}</div>
 <article class="question">
 <div class="tagline"><b>${n.options ? "选择题" : "填空题"}</b><span></span>${E("hint", g("hint", 18) + "提示", "linky") + E("hear", g("sound", 17) + "听提示", "linky")}</div>
 <div class="ask">${U(n.text)}</div>
 <div id="tip" hidden>${Qe[n.t][1]}</div>
 </article>
 ${
   t
     ? `<section class="reply ${t.ok ? "win" : "miss"}">
 <div class="feedback">${g(t.ok ? "ok" : "close", 24)}<b>${t.ok ? "答对啦！" : "再看看解题步骤"}</b><small>你答了 ${oe(n, t.v)}</small></div>
 ${we(n)}</section>
 ${E("next", ($ ? "查看成绩" : "下一题") + g("next", 17), "big full")}`
     : `
 <form id="quiz" novalidate>
 ${
   n.options
     ? `<div class="choices">${n.options.map((r, m) => E("pick:" + m, `<i>${"ABCD"[m]}</i><strong>${oe(n, r)}</strong>`, "choice" + (h.draft === r ? " chosen" : ""), "", 'aria-pressed="' + (h.draft === r) + '"')).join("")}</div>`
     : `<div class="answerline"><label for="answer">答案</label><input id="answer" maxlength="24" inputmode="none" autocomplete="off" spellcheck="false" enterkeyhint="done" value="${U(h.draft)}" placeholder="${n.t === 29 ? "分数可写成 1/2" : "请输入数字"}"><strong>${n.unit}</strong>${E("erase", g("erase", 23), "wipe", "退格")}</div>
 <div class="keyboard">${["1", "2", "3", "4", "5", "6", "7", "8", "9", n.t === 29 ? "/" : ".", "0", "清空"].map((r) => E("num:" + r, r, r === "清空" ? "clear" : "")).join("")}</div>`
 }
 <button type="submit" class="big full">确认答案 ${g("ok", 21)}</button></form>`
 }
 <div class="caption">${l ? "重新答对，错题会从错题本移出" : `已答对 ${ie()} 题 <span>·</span> ${ie() >= 3 ? "已达到通关要求" : "答对 3 题就能通关"}`}</div>
 </section>`;
  }
  function xe(e) {
    z("#toast").hidden = true;
    h.draft = e;
    G();
  }
  function ke(e) {
    const t = z("#answer");
    if (!t) return;
    let n = t.selectionStart,
      l = t.selectionEnd;
    e === "清空"
      ? (t.value = "")
      : e === "erase"
        ? t.setRangeText("", n === l ? Math.max(0, n - 1) : n, l, "end")
        : t.value.length - l + n < 24 && t.setRangeText(e, n, l, "end");
    xe(t.value);
    t.focus({
      preventScroll: true,
    });
  }
  function Je(e) {
    xe(ae().options[e]);
    Ne(".choice").forEach((t, n) => {
      t.classList.toggle("chosen", n === e);
      t.setAttribute("aria-pressed", String(n === e));
    });
  }
  function Ie() {
    var l;
    if (O !== "play" || h.a[h.i]) return;
    const e = ae(),
      t = (((l = z("#answer")) == null ? undefined : l.value) ?? h.draft).trim();
    if (!t) {
      se(e.options ? "请先选一个答案" : "请先写下答案");
      return;
    }
    const n = _e(t, e);
    if (n === null) {
      se("请填写有效数字或分数，分母不能为 0");
      return;
    }
    h.a.push({
      ok: n,
      v: t,
    });
    H.wrong = H.wrong.filter(($) => $.q.text !== e.text);
    n ||
      (H.wrong.unshift({
        q: {
          ...e,
          options: null,
        },
        miss: t,
        k: h.k < 0 ? e.from : h.k,
      }),
      (H.wrong.length = Math.min(100, H.wrong.length)));
    h.k >= 0 &&
      h.a.length === h.set.length &&
      ((h.stars = Math.max(0, ie() - 2)), (h.old = I(h.k)), (H.best[h.k] = Math.max(h.old, h.stars)));
    G();
    C("play");
    de(n ? "right" : "retry");
    n && Pe(15);
    requestAnimationFrame(() => {
      const $ = z("[data-a=next]");
      $ &&
        $.getBoundingClientRect().bottom > innerHeight - 10 &&
        $.scrollIntoView({
          block: "end",
        });
    });
  }
  function Ve() {
    if (h.a[h.i]) {
      if (h.i < h.set.length - 1) {
        h.i++;
        h.draft = "";
        G();
        C("play");
        return;
      }
      h.k >= 0 ? (delete H.active[h.k], (H.reports[h.k] = h.a.map((e) => e.ok))) : (H.review = null);
      G();
      C("result");
      (h.stars || (h.k < 0 && ie() === h.set.length)) && (de("end"), Pe(50));
    }
  }
  function bt() {
    const e = h.k,
      t = ie(),
      n = e < 0,
      l = h.stars,
      $ = e % 6 === 5,
      r = n
        ? t === h.set.length
          ? "全部订正啦！"
          : "重练完成"
        : l
          ? $
            ? "本册通关啦！"
            : l === 3
              ? "三星通关！"
              : "成功过关！"
          : "再试一次吧！",
      m = n
        ? "重练答对的题目已移出错题本"
        : l
          ? $
            ? "已点亮" + J(K) + "勋章"
            : l === 3
              ? "全部答对，继续向下一关出发！"
              : "本关最高纪录 " + I(e) + " 颗星"
          : `再多答对 ${3 - t} 题就能过关，换一组试试。`;
    return `<section class="result ${fe(K)}">
 <div class="prize">
 ${n ? g("book", 68) : l && $ ? g("cup", 80) : Ae(l, 53)}
 <h1>${r}</h1>
 <p>${n ? "错题重练" : J(K) + " · " + $e(e)}　答对 <b>${t} / ${h.set.length}</b> 题</p>
 <p class="muted">${m}</p>
 <div class="actions">${n ? E("home", "回首页", "minor") + E("wrongs", "错题本", "big") : l ? E("launch:" + e, "再玩一次", "minor") + E($ ? "awards" : "launch:" + (e + 1), $ ? "查看勋章" : "下一关" + g("next", 16), "big") : E("map", "关卡地图", "minor") + E("launch:" + e, "再挑战" + g("reset", 18), "big")}</div>
 ${!n && t < 5 ? E("reviewRun", "重练本关错题（" + (5 - t) + "）" + g("next", 15), "textbtn") : ""}
 </div>
 <div class="review"><h2>逐题回顾</h2>
 ${h.set.map((v, u) => `<details><summary><em class="${h.a[u].ok ? "yes" : "no"}">${g(h.a[u].ok ? "ok" : "close", 16)}</em>第 ${u + 1} 题　${v.skill}${g("down", 17)}</summary><p>${U(v.text)}</p><small>你答了 ${oe(v, h.a[u].v)}</small>${we(v)}</details>`).join("")}</div></section>`;
  }
  function gt() {
    const e = H.wrong;
    ue(
      "错题本",
      `${H.review ? E("resumeReview", "继续上次重练 " + H.review.a.length + "/" + H.review.set.length, "minor wide") : ""}
 ${
   e.length
     ? `<p class="muted">还有 ${e.length} 道错题，答对后自动移出。</p>
 ${E("review", "重练最近 " + Math.min(5, e.length) + " 题" + g("next", 17), "big wide")}
 ${e
   .map(
     (
       { q: t, k: n, miss: l },
       $,
     ) => `<div class="mistake"><div><b>${J(Math.floor(n / 6))} · ${t.skill}</b>${E("practice:" + $, "重练" + g("next", 15), "textbtn")}</div>
 <p>${U(t.text)}</p><small>上次填写　${oe(t, l)}</small><details><summary>查看解析 ${g("down", 16)}</summary>${we(t)}</details></div>`,
   )
   .join("")}`
     : `<div class="empty">${g("book", 65)}<h3>这里暂时没有错题</h3>答错的题目会自动收进来。</div>`
 }`,
    );
  }
  function re(e) {
    e &&
      (H.review = {
        k: -1,
        set: e.map(({ q: t, k: n }) => ({
          ...t,
          from: n,
          options: null,
        })),
        i: 0,
        a: [],
        draft: "",
      });
    h = H.review;
    K = Math.floor(h.set[0].from / 6);
    G();
    C("play");
    de("start");
  }
  function Pe(e) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      for (let t = 0; t < e; t++) {
        let n = document.createElement("i");
        n.style.cssText = `background:${S(["#ffbf0c", "#fc719d", "#74d844", "#538fff", "#ab73ff"])};left:${c(3, 97)}%;--x:${c(-120, 120)}px;animation-delay:${c(0, 360)}ms`;
        z("#party").append(n);
        setTimeout(() => n.remove(), 2e3);
      }
  }
  let me = {
    text: null,
    lines: [],
  };
  function kt() {
    const e = ae();
    me.text !== e.text &&
      (me = {
        text: e.text,
        lines: [],
      });
    ue(
      "草稿板",
      `<div class="prompt">${U(e.text)}</div><canvas id="pad" aria-label="请在这里用手指或鼠标演算"></canvas><div class="tools">${E("undo", g("undo", 18) + "撤销", "minor") + E("clear", g("del", 17) + "清空", "minor") + E("close", "写好了", "big")}</div>`,
      "scratch",
    );
    const t = z("#pad"),
      n = t.getContext("2d"),
      l = me.lines;
    let $ = null;
    function r() {
      const v = t.clientWidth,
        u = t.clientHeight;
      t.width = v * 2;
      t.height = u * 2;
      n.scale(2, 2);
      n.lineCap = "round";
      n.lineJoin = "round";
      n.lineWidth = 2.8;
      n.strokeStyle = "#194887";
      for (const o of l) {
        n.beginPath();
        for (const [B, W] of o) n.lineTo(B * v, W * u);
        n.lineTo(o[o.length - 1][0] * v + 0.1, o[o.length - 1][1] * u);
        n.stroke();
      }
    }
    r();
    function m(v) {
      if ($ !== v.pointerId) return;
      const u = t.getBoundingClientRect(),
        o = l[l.length - 1],
        B = (v.clientX - u.left) / u.width,
        W = (v.clientY - u.top) / u.height,
        [k, b] = o.length ? o[o.length - 1] : [B - 1e-4, W];
      n.beginPath();
      n.moveTo(k * t.clientWidth, b * t.clientHeight);
      n.lineTo(B * t.clientWidth, W * t.clientHeight);
      n.stroke();
      o.push([B, W]);
    }
    t.onpointerdown = (v) => {
      $ == null && (($ = v.pointerId), t.setPointerCapture($), l.push([]), m(v));
    };
    t.onpointermove = m;
    t.onpointerup =
      t.onlostpointercapture =
      t.onpointercancel =
        (v) => {
          $ === v.pointerId && ($ = null);
        };
    z('[data-a="undo"]').onclick = () => {
      $ == null && (l.pop(), r());
    };
    z('[data-a="clear"]').onclick = () => {
      $ == null && ((l.length = 0), r());
    };
  }
  function yt(e) {
    const [t, n] = e.split(":"),
      l = Number(n);
    switch (t) {
      case "home":
        C("home");
        break;
      case "map":
        C("map");
        break;
      case "term":
        K = l;
        C("map");
        break;
      case "launch":
        ze(l);
        break;
      case "continue":
        H.active[l] ? ze(l) : ((K = Math.floor(l / 6)), C("map"));
        break;
      case "pick":
        Je(l);
        break;
      case "num":
        ke(n);
        break;
      case "erase":
        ke("erase");
        break;
      case "hint":
        z("#tip").hidden = !z("#tip").hidden;
        break;
      case "hear":
        dt();
        break;
      case "scratch":
        kt();
        break;
      case "help":
        pt();
        break;
      case "sound":
        H.sound = !H.sound;
        ne.pause();
        G();
        Fe();
        se(H.sound ? "操作音效已开启" : "音效已关闭，语音提示仍可播放");
        break;
      case "next":
        Ve();
        break;
      case "awards":
        mt();
        break;
      case "wrongs":
        gt();
        break;
      case "practice":
        re([H.wrong[l]]);
        break;
      case "review":
        re(H.wrong.slice(0, 5));
        break;
      case "resumeReview":
        re();
        break;
      case "reviewRun":
        re(
          h.set
            .filter(($, r) => !h.a[r].ok)
            .map(($) => ({
              q: $,
              k: h.k,
            })),
        );
        break;
      case "close":
        he();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === A) {
      he();
      return;
    }
    const t = e.target.closest("button[data-a]");
    t && !t.disabled && (A.hidden || A.contains(t)) && yt(t.dataset.a);
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.id === "quiz" && Ie();
  });
  document.addEventListener("input", (e) => {
    e.target.id === "answer" && xe(e.target.value);
  });
  document.addEventListener("keydown", (e) => {
    if (!A.hidden) {
      if ((e.key === "Escape" && he(), e.key === "Tab")) {
        const t = Ne("#overlay button,#overlay summary"),
          n = t[t.length - 1];
        e.shiftKey && document.activeElement === t[0] && (e.preventDefault(), n.focus());
        !e.shiftKey && document.activeElement === n && (e.preventDefault(), t[0].focus());
      }
      return;
    }
    O !== "play" ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.target.matches("input") ||
      (z("#answer") && /^[0-9./]$/.test(e.key)
        ? (e.preventDefault(), ke(e.key))
        : z(".choice") && /^[a-dA-D]$/.test(e.key)
          ? Je("ABCD".indexOf(e.key.toUpperCase()))
          : e.key === "Enter" &&
            !e.target.matches("button,summary") &&
            !e.repeat &&
            (e.preventDefault(), z("#quiz") ? Ie() : Ve()));
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (R(), ne.pause());
  });
  window.addEventListener("pagehide", () => {
    R();
    ne.pause();
  });
  lt();
  C("home");
})();
