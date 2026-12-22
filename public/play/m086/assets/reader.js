"use strict";

(() => {
  const ee = [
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
      ["最多几组", "试着用总数除以每组的数量。剩下的不够再分一组，只算完整的组数。", "8f8ee5c36510"],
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
    u = (e, t) => e + Math.floor(Math.random() * (t - e + 1)),
    R = (e) => e[u(0, e.length - 1)];
  function Se(e) {
    let t = [...e];
    for (let n = t.length - 1; n > 0; n--) {
      let r = u(0, n);
      [t[n], t[r]] = [t[r], t[n]];
    }
    return t;
  }
  const ae = (e, t) => (t ? ae(t, e % t) : e),
    ge = (e, t) => {
      let n = ae(e, t);
      return t === n ? String(e / n) : e / n + "/" + t / n;
    };
  function Be(e, t = "") {
    let n = String(e)
      .normalize("NFKC")
      .trim()
      .replace(/[⁄∕]/g, "/")
      .replace(/\s*\/\s*/g, "/");
    if ((t && n.endsWith(t) && (n = n.slice(0, -t.length).trim()), n.length > 30)) return null;
    if (/^\d{1,11}\/\d{1,11}$/.test(n)) {
      const [c, h] = n.split("/").map(BigInt);
      return h ? [c, h] : null;
    }
    if (!/^(?:\d{1,12}(?:\.\d{0,10})?|\.\d{1,10})$/.test(n)) return null;
    let [r, i = ""] = n.split(".");
    return [BigInt(r + i), 10n ** BigInt(i.length)];
  }
  function Ze(e, t) {
    let n = Be(e, t.unit),
      r = Be(t.ans);
    return !n || !r ? null : n[0] * r[1] === n[1] * r[0];
  }
  const ye = (e) => "一二三四五六"[e] + "年级",
    Ye = ["基础", "标准", "挑战"],
    Ge = "小宇 小禾 果果 小乐 朵朵 明明 琪琪 天天 安安 米粒 亮亮 佳佳 小林 小雨 小满 乐乐".split(" "),
    Xe = [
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
    _e = [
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
  function je(e, t) {
    const n = (...s) => s[t],
      r = (s, a, o, $) => u(s, n(a, o, $)),
      i = (s, a, o, ...$) => ({
        t: e,
        d: t,
        text: s,
        ans: String(a),
        unit: o,
        steps: $,
      }),
      [c, h] = Se(Ge),
      [y, l] = R(Xe),
      [C, P] = R(_e),
      W = R(et),
      S = R(["学校", "少年宫", "夏令营", "兴趣班", "冬令营", "科技社", "学校社团", "班级"]),
      x = (s, a = y, o = l) => s + o + a,
      A = n(10, 20, 100);
    if (e <= 5) {
      const s = u(Math.ceil(A * 0.55), A),
        a = u(1, s - 1),
        o = s - a;
      if (e === 0)
        return i(
          `${c}有${x(a)}，${h}有${x(o)}。两人一共有多少${l}${y}？`,
          s,
          l,
          `把两人的数量相加　${a}＋${o}＝${s}（${l}）`,
        );
      if (e === 1)
        return i(
          `${S}有${x(s)}，发给同学们${a}${l}。还剩多少${l}${y}？`,
          o,
          l,
          `总数减去发出的数量　${s}－${a}＝${o}（${l}）`,
        );
      if (e === 2) {
        const d = u(0, 1);
        return i(
          `${c}收集了${x(s)}，${h}收集了${x(a)}。${d ? c + "比" + h + "多" : h + "比" + c + "少"}收集了多少${l}？`,
          o,
          l,
          `大数减小数　${s}－${a}＝${o}（${l}）`,
        );
      }
      if (e === 3)
        return i(
          `${c}送给${h}${x(a)}后，自己还剩${o}${l}。${c}原来有多少${l}${y}？`,
          s,
          l,
          `送出的加上剩下的　${a}＋${o}＝${s}（${l}）`,
        );
      if (e === 4) {
        const d = u(1, s - 2),
          p = u(1, s - d - 1),
          g = s - d - p;
        return u(0, 1)
          ? i(
              `${c}有${x(d)}，又收到${p}${l}，后来又收到${g}${l}。现在一共有多少${l}${y}？`,
              s,
              l,
              `第一次收到后　${d}＋${p}＝${d + p}（${l}）`,
              `第二次收到后　${d + p}＋${g}＝${s}（${l}）`,
            )
          : i(
              `${c}有${x(s)}，上午送出${d}${l}，下午又送出${p}${l}。还剩多少${l}？`,
              g,
              l,
              `上午过后　${s}－${d}＝${s - d}（${l}）`,
              `下午过后　${s - d}－${p}＝${g}（${l}）`,
            );
      }
      const $ = u(1, s - 1);
      return i(
        `${c}原来有${x(a)}，又得到${o}${l}，后来送给${h}${$}${l}。现在${c}有多少${l}${y}？`,
        s - $,
        l,
        `得到后共有　${a}＋${o}＝${s}（${l}）`,
        `减去送出的　${s}－${$}＝${s - $}（${l}）`,
      );
    }
    if (e <= 11) {
      const s = u(n(2, 2, 5), n(5, 9, 9)),
        a = u(n(2, 3, 5), n(5, 9, 9)),
        o = s * a;
      if (e === 6)
        return i(
          `${S}有${a}个小组，每组领到${x(s)}。一共领到多少${l}${y}？`,
          o,
          l,
          `每组数量乘组数　${s}×${a}＝${o}（${l}）`,
        );
      if (e === 7)
        return i(
          `${S}把${x(o)}平均分给${a}个小组，每组分到多少${l}${y}？`,
          s,
          l,
          `总数除以组数　${o}÷${a}＝${s}（${l}）`,
        );
      if (e === 8)
        return i(
          `${c}整理${x(o)}，每${s}${l}放进一个袋子，正好装满多少个袋子？`,
          a,
          "个",
          `总数除以每袋数量　${o}÷${s}＝${a}（个）`,
        );
      if (e === 9) {
        const w = R([10, 20, 50, 100].filter((D) => D > o && D <= n(50, 100, 100)));
        return i(
          `每${P}${C}${s}元，${c}买了${a}${P}，付了${w}元。应找回多少元？`,
          w - o,
          "元",
          `先算总价　${s}×${a}＝${o}（元）`,
          `再算找零　${w}－${o}＝${w - o}（元）`,
        );
      }
      if (e === 10) {
        const w = u(1, Math.min(n(5, 9, 18), o - 1)),
          D = u(0, 1),
          E = D ? o + w : o - w;
        return i(
          `桌上有${a}盒${y}，每盒${s}${l}。${D ? "旁边另有" + w + l + "散放的" + y : "同学们从中拿走了" + w + l}，现在桌上一共有多少${l}${y}？`,
          E,
          l,
          `先算整盒的数量　${s}×${a}＝${o}（${l}）`,
          `${D ? "加上散放的" : "减去拿走的"}　${o}${D ? "＋" : "－"}${w}＝${E}（${l}）`,
        );
      }
      if (e === 11) {
        const p = u(1, a - 1),
          g = o + p;
        return i(
          `${S}有${x(g)}，每${a}${l}装成一包。最多可以装满多少包？`,
          s,
          "包",
          `总数除以每包数量　${g}÷${a}＝${s}（包）……${p}（${l}）`,
          `余下的${p}${l}不够再装满一包，只计${s}包。`,
        );
      }
      const $ = u(7, 17),
        d = n(u(1, 4) * 10, u(2, 11) * 5, u(11, 57)),
        p = n(u((60 - d) / 10, 6) * 10, u(Math.max(3, (60 - d) / 5), 16) * 5, u(Math.max(28, 60 - d), 110)),
        g = d + p,
        U = $ + Math.floor(g / 60),
        v = g % 60,
        f = (w, D) => w + "时" + (D ? D + "分" : ""),
        k = R(["在操场上练习", "参加社团活动", "在图书馆读书", "在画室画画", "帮忙整理图书"]);
      return i(
        `${c}从${f($, d)}开始${k}，到当天${f(U, v)}结束。一共用了多少分钟？`,
        p,
        "分钟",
        `从开始到${$ + 1}时　60－${d}＝${60 - d}（分钟）`,
        ...(g >= 120 ? [`从${$ + 1}时到结束　60＋${v}＝${g - 60}（分钟）`] : []),
        ...(g > 60 ? [`合计　${60 - d}＋${g - 60}＝${p}（分钟）`] : []),
      );
    }
    if (e <= 17) {
      const s = r(3, 8, 23, 68),
        a = r(2, 5, 8, 9);
      if (e === 12)
        return i(
          `${c}收集了${x(s)}，${h}收集的数量是${c}的${a}倍。${h}收集了多少${l}${y}？`,
          s * a,
          l,
          `把${s}${l}看作一份，求${a}份　${s}×${a}＝${s * a}（${l}）`,
        );
      if (e === 13) {
        const p = u(1, a - 1),
          g = s * a + p;
        return i(
          `${S}有${x(g)}，每${a}${l}装成一包。最多可以装满多少包？`,
          s,
          "包",
          `总数除以每包数量　${g}÷${a}＝${s}（包）……${p}（${l}）`,
          `余下的${p}${l}不够再装满一包，只计${s}包。`,
        );
      }
      if (e === 14) {
        const p = r(2, 5, 7, 9),
          g = r(2, 4, 6, 9),
          U = r(2, 4, 5, 9),
          v = t === 0 ? p : R([p, g, U]),
          f = t === 0 ? p * a : p * U,
          k = f * g;
        return i(
          `${S}有${g}箱${y}，每箱${p}盒，每盒${f / p}${l}。把这些${y}平均分给${v}个小组，每组得到多少${l}？`,
          k / v,
          l,
          `每箱　${p}×${f / p}＝${f}（${l}）`,
          `全部　${f}×${g}＝${k}（${l}）`,
          `平均分　${k}÷${v}＝${k / v}（${l}）`,
        );
      }
      if (e === 15) {
        const p = a + r(1, 3, 8, 15),
          g = r(2, 5, 9, 9);
        return i(
          `${c}买${a}${P}${C}花了${g * a}元。照这样的价钱，${h}买${p}${P}要花多少元？`,
          g * p,
          "元",
          `每${P}要　${g * a}÷${a}＝${g}（元）`,
          `${p}${P}要　${g}×${p}＝${g * p}（元）`,
        );
      }
      const o = e === 17 ? r(2, 6, 9, 9) : r(2, 6, 14, 35),
        $ = o + r(1, 4, 10, 28),
        d = R(["菜地", "花坛", "草坪", "操场", "苗圃", "果园"]);
      return e === 16
        ? i(
            `一块长方形${d}长${$}米，宽${o}米。沿着边线走一圈，一共走多少米？`,
            ($ + o) * 2,
            "米",
            `一条长与一条宽的和　${$}＋${o}＝${$ + o}（米）`,
            `两组对边合计　${$ + o}×2＝${2 * ($ + o)}（米）`,
          )
        : i(
            `一块长方形${d}长${$}米，宽${o}米。这块${d}的面积是多少平方米？`,
            $ * o,
            "平方米",
            `面积等于长乘宽　${$}×${o}＝${$ * o}（平方米）`,
          );
    }
    if (e <= 23) {
      const s = r(2, 4, 6, 9);
      if (e === 18) {
        const [v, f] = R([
            ["一辆汽车", 40],
            ["一列火车", 80],
            ["一辆大巴", 45],
            ["一辆自行车", 10],
            ["一艘轮船", 20],
          ]),
          k = f + n(u(0, 1) * 10, u(0, 2) * 5, u(1, 10)),
          w = k * s,
          D = t === 0 ? 0 : u(0, 2);
        return D === 0
          ? i(
              `${v}平均每小时行驶${k}千米，行驶${s}小时一共走多少千米？`,
              w,
              "千米",
              `速度乘时间　${k}×${s}＝${w}（千米）`,
            )
          : D === 1
            ? i(
                `${v}用了${s}小时行驶${w}千米。平均每小时行驶多少千米？`,
                k,
                "千米",
                `路程除以时间　${w}÷${s}＝${k}（千米）`,
              )
            : i(
                `${v}平均每小时行驶${k}千米。按这个速度，行驶${w}千米需要几小时？`,
                s,
                "小时",
                `路程除以速度　${w}÷${k}＝${s}（小时）`,
              );
      }
      if (e === 19) {
        const v = t === 2 ? u(31, 45) : u(4, 7) * 10 + n(0, 5, 0),
          f = t === 2 ? u(46, 99 - v) : u(5, 8) * 10,
          k = s * (v + f),
          [w, D] = R([
            ["星河镇", "云溪镇"],
            ["青山村", "海滨城"],
            ["南城", "北城"],
            ["松林镇", "柳叶镇"],
            ["甲地", "乙地"],
          ]),
          E = t === 2 && u(0, 1);
        return i(
          `${E ? w + "和" + D + "相距" + k + "千米。" : ""}王叔叔和李阿姨分别从${w}和${D}同时开车相向出发，速度分别是每小时${v}千米和${f}千米。${E ? "几小时后相遇？" : s + "小时后相遇，两地相距多少千米？"}`,
          E ? s : k,
          E ? "小时" : "千米",
          `速度和　${v}＋${f}＝${v + f}（千米/时）`,
          E ? `相遇时间　${k}÷${v + f}＝${s}（小时）` : `两地距离　${v + f}×${s}＝${k}（千米）`,
        );
      }
      if (e === 20) {
        const v = r(8, 25, 100, 435),
          f = r(3, 9, 29, 98),
          k = v * 2 + f,
          w = t > 0 && u(0, 1);
        return i(
          `${c}和${h}一共有${x(k)}，${c}比${h}多${f}${l}。${w ? c : h}有多少${l}${y}？`,
          v + (w ? f : 0),
          l,
          `去掉多出的部分　${k}－${f}＝${v * 2}（${l}）`,
          `${h}的数量　${v * 2}÷2＝${v}（${l}）`,
          ...(w ? [`${c}的数量　${v}＋${f}＝${v + f}（${l}）`] : []),
        );
      }
      if (e === 21) {
        const v = n(3, 4, 5),
          f = r(12, 29, 65, 132),
          k = [],
          w = u(2, 7),
          D = u(1, 6);
        k.push(f + w, f - w);
        v > 3 && k.push(f + D, f - D);
        v % 2 && k.push(f);
        const [E, V] = R([
            ["跳绳", "下"],
            ["读书", "页"],
            ["做口算", "道"],
            ["给小树浇水", "棵"],
            ["整理卡片", "张"],
          ]),
          qe = E === "给小树浇水" ? "浇树" : E,
          Ae = Se(k);
        return i(
          `${c}连续${v}天${qe}，每天的数量分别为${Ae.join("、")}${V}。平均每天${qe}多少${V}？`,
          f,
          V,
          `先合计　${Ae.join("＋")}＝${f * v}（${V}）`,
          `总数除以天数　${f * v}÷${v}＝${f}（${V}）`,
        );
      }
      if (e === 22) {
        const v = R(n([10, 20, 30], [18, 25, 36, 45], [28, 39, 46, 52])),
          f = r(2, 5, 9, 15),
          k = u(1, v - 1),
          w = f * v + k,
          D = R(["参观科技馆", "去秋游", "参加研学活动", "到博物馆参观", "去看演出"]);
        return i(
          `学校组织${w}名师生乘车${D}，每辆车最多可载${v}名师生。至少需要多少辆车？`,
          f + 1,
          "辆",
          `计算满载车辆　${w}÷${v}＝${f}（辆）……${k}（人）`,
          `剩下的人还需要一辆车　${f}＋1＝${f + 1}（辆）`,
        );
      }
      const a = r(2, 3, 5, 8),
        o = r(2, 3, 6, 9),
        $ = r(3, 6, 14, 36),
        d = a + u(1, 4),
        p = o + u(1, 3),
        [g, U] = R([
          ["零件", "个"],
          ["包装盒", "个"],
          ["文具袋", "个"],
          ["杯垫", "片"],
          ["纽扣", "枚"],
        ]);
      return i(
        `${a}台同样的机器${o}小时共生产${a * o * $}${U}${g}。照这样计算，${d}台机器${p}小时能生产多少${U}？`,
        $ * d * p,
        U,
        `每台每小时　${a * o * $}÷${a}÷${o}＝${$}（${U}）`,
        `先算${d}台，再算${p}小时　${$}×${d}×${p}＝${$ * d * p}（${U}）`,
      );
    }
    if (e === 24 || e === 25) {
      const s = r(2, 8, 12, 18) * 10 + n(5, u(1, 9), u(1, 9)),
        a = r(2, 5, 6, 8) * 10 + n(0, 5, R([2, 3, 4, 6, 7, 8, 9])),
        o = (s * a) / 100;
      return e === 24
        ? i(
            `${W}每千克${s / 10}元，${c}买了${a / 10}千克。应付多少元？`,
            o,
            "元",
            `单价乘数量　${s / 10}×${a / 10}＝${o}（元）`,
          )
        : i(
            `${c}买${a / 10}千克${W}花了${o}元。每千克${W}多少元？`,
            s / 10,
            "元",
            `总价除以数量　${o}÷${a / 10}＝${s / 10}（元）`,
          );
    }
    if (e === 26) {
      const s = r(2, 4, 8, 12),
        a = r(3, 9, 19, 45),
        o = r(1, 8, 25, 57),
        $ = s * a + o;
      return i(
        `${S}买了${s}盒同样的${y}，又单独买了${x(o)}，一共有${$}${l}。每盒有多少${l}？`,
        a,
        l,
        `设每盒有 x ${l}，列等式　${s}x＋${o}＝${$}`,
        `两边同时减去${o}　${s}x＝${$ - o}`,
        `两边同时除以${s}　x＝${$ - o}÷${s}＝${a}`,
      );
    }
    if (e === 27) {
      const s = r(3, 8, 15, 24) * 2,
        a = r(3, 9, 17, 25) + n(0, 0, 0.5),
        o = R(["彩旗", "纸片", "图案", "贴纸", "木板"]);
      return i(
        `三角形${o}的底是${s}厘米，对应的高是${a}厘米。它的面积是多少平方厘米？`,
        (s * a) / 2,
        "平方厘米",
        `底乘高　${s}×${a}＝${s * a}`,
        `再除以二　${s * a}÷2＝${(s * a) / 2}（平方厘米）`,
      );
    }
    if (e === 28) {
      const s = r(6, 10, 24, 45),
        a = u(3, s - 1),
        o = r(2, 6, 15, 20) + n(0, 0, 0.5),
        $ = R(["积木", "木块", "模型", "石块", "纸盒"]);
      return i(
        `长方体${$}长${s}厘米，宽${a}厘米，高${o}厘米。它的体积是多少立方厘米？`,
        s * a * o,
        "立方厘米",
        `先求底面积　${s}×${a}＝${s * a}（平方厘米）`,
        `底面积乘高　${s * a}×${o}＝${s * a * o}（立方厘米）`,
      );
    }
    if (e === 29) {
      const [s, a] = R(
        n(
          [
            [5, 5],
            [7, 7],
            [8, 8],
            [9, 9],
            [11, 11],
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
      let o = u(1, s - 1),
        $ = u(1, a - 1);
      for (; o * a === $ * s || o * a + $ * s >= s * a;) ((o = u(1, s - 1)), ($ = u(1, a - 1)));
      const d = (s * a) / ae(s, a),
        p = o * (d / s),
        g = $ * (d / a),
        U = u(0, 1),
        v = ge(U ? p + g : Math.abs(p - g), d),
        f = ge(o, s),
        k = ge($, a),
        w = U || p > g ? p : g,
        D = U || p > g ? g : p,
        E = U ? "＋" : "－",
        V = R(["一项手工任务", "一个拼图作品", "一项绘画任务", "一份读书计划"]);
      return i(
        `${c}计划完成${V}，第一天完成全部的${f}，第二天完成全部的${k}。${U ? "两天一共完成全部的几分之几？" : "两天的完成量相差全部的几分之几？"}`,
        v,
        "",
        f === p + "/" + d && k === g + "/" + d
          ? "分母相同，直接将分子相加或相减。"
          : "通分　" +
              [
                f !== p + "/" + d ? f + "＝" + p + "/" + d : "",
                k !== g + "/" + d ? k + "＝" + g + "/" + d : "",
              ]
                .filter(Boolean)
                .join("，"),
        `${U ? "求和" : "大数减小数"}　${w}/${d}${E}${D}/${d}＝${v}`,
      );
    }
    if (e === 30 || e === 31) {
      let s = r(3, 5, 9, 15),
        a = t === 0 ? 1 : u(2, s - 1);
      for (; ae(a, s) !== 1;) a = u(1, s - 1);
      const o = r(3, 9, 19, 36),
        $ = s * o,
        d = a * o,
        p = ge(a, s);
      return e === 30
        ? i(
            `${S}共有${x($)}，已发出总数的${p}。已经发出多少${l}？`,
            d,
            l,
            `总量乘对应分数　${$}×${p}＝${d}（${l}）`,
          )
        : i(
            `${S}发出了${x(d)}，占原来总数的${p}。原来共有多少${l}${y}？`,
            $,
            l,
            `部分量除以对应分数　${d}÷（${p}）＝${$}（${l}）`,
          );
    }
    if (e === 32) {
      let s = r(1, 3, 5, 9),
        a = r(2, 5, 7, 12);
      for (; ae(s, a) > 1 || s === a;) a = u(2, 13);
      const o = r(2, 6, 15, 38),
        $ = u(0, 1),
        d = $ ? s : a,
        p = $ ? c : h;
      return i(
        `把${x(o * (s + a))}按${s}∶${a}的比分给${c}和${h}。${p}分到多少${l}？`,
        d * o,
        l,
        `总份数　${s}＋${a}＝${s + a}（份）`,
        `每份　${o * (s + a)}÷${s + a}＝${o}（${l}）`,
        `${p}占${d}份　${o}×${d}＝${o * d}（${l}）`,
      );
    }
    if (e === 33) {
      const s = R(n([10, 20, 50], [15, 25, 30, 40], [12, 16, 18, 28, 32, 45])),
        a = 100 / ae(100, s),
        o = a * u(6, n(10, 22, 35)),
        $ = (o * s) / 100,
        d = u(0, 1),
        p = d ? o + $ : o - $,
        [g, U] = R([
          ["图书借阅量", "本"],
          ["博物馆参观人数", "人"],
          ["展览入场人数", "人"],
          ["面包销量", "个"],
          ["公园游客人数", "人"],
        ]);
      return i(
        `上周的${g}是${o}${U}，本周比上周${d ? "增加" : "减少"}了${s}%。本周的${g}是多少${U}？`,
        p,
        U,
        `以上周为标准，变化量为　${o}×${s}%＝${$}（${U}）`,
        `计算本周数量　${o}${d ? "＋" : "－"}${$}＝${p}（${U}）`,
      );
    }
    if (e === 34) {
      const [s, a] = R([
          ["书包", "个"],
          ["词典", "本"],
          ["篮球", "个"],
          ["保温杯", "个"],
          ["运动鞋", "双"],
          ["故事书套装", "套"],
        ]),
        o = n(u(4, 15) * 10, u(16, 98) * 2, u(39, 327)),
        $ = R(n([60, 70, 80, 90], [65, 75, 85, 95], [68, 72, 78, 82, 88, 92])),
        d = "零一二三四五六七八九",
        p = d[Math.floor($ / 10)] + ($ % 10 ? d[$ % 10] : "");
      return i(
        `一${a}${s}原价${o}元，现在打${p}折出售。实际要付多少元？`,
        (o * $) / 100,
        "元",
        `${p}折表示按原价的${$}%付款。`,
        `原价乘折扣　${o}×${$ / 100}＝${(o * $) / 100}（元）`,
      );
    }
    const j = r(2, 6, 14, 28),
      B = u(0, 1),
      z = t === 0 ? !B : u(0, 1),
      N = R(["杯垫", "纸片", "桌面模型", "徽章图案", "钟面", "圆盘"]),
      te = (314 * (B ? j * j : 2 * j)) / 100,
      I = B && z ? [`半径　${2 * j}÷2＝${j}（厘米）`] : !B && !z ? [`直径　${j}×2＝${2 * j}（厘米）`] : [],
      ne = B ? "平方厘米" : "厘米";
    return i(
      `圆形${N}的${z ? "直径" : "半径"}是${z ? 2 * j : j}厘米。它的${B ? "面积" : "周长"}是多少${ne}？（π 取 3.14）`,
      te,
      ne,
      ...I,
      B
        ? `圆周率乘半径的平方　3.14×${j}×${j}＝${te}（平方厘米）`
        : `圆周率乘直径　3.14×${2 * j}＝${te}（厘米）`,
    );
  }
  function tt(e) {
    var c;
    const t = [],
      n = new Set();
    let r = [];
    const i = e.types.map((h) => h + 6 * e.g);
    for (let h = 0; h < e.n; h++) {
      r.length ||
        ((r = Se(i)),
        i.length > 1 && r[0] === ((c = t[t.length - 1]) == null ? undefined : c.t) && r.push(r.shift()));
      const y = r.shift();
      let l;
      for (let C = 0; C < 200 && ((l = je(y, e.d)), !!n.has(l.text)); C++);
      if (n.has(l.text)) throw new Error("请重新生成一组");
      n.add(l.text);
      t.push(l);
    }
    return t;
  }
  function Ue(e, t) {
    const n = [],
      r = e.set.length === 6 ? 6 : 5;
    for (let i of t === 2 ? [true] : t === 1 ? [false, true] : [false])
      for (let c = 0; c < e.set.length; c += r)
        n.push({
          title: e.title,
          tag: e.key.slice(-6).toUpperCase(),
          answers: i,
          offset: c,
          n: c / r + 1,
          total: Math.ceil(e.set.length / r),
          rows: e.set.slice(c, c + r),
          per: r,
        });
    return n;
  }
  const ze = (e) => (e.answers ? "参考答案与解析" : "数学应用题练习卷");
  function nt(e) {
    const t = document.createElement("canvas");
    t.width = 1488;
    t.height = 2104;
    const n = t.getContext("2d", {
      alpha: false,
    });
    n.scale(2, 2);
    const r = (S, x = false) => {
        n.font = (x ? "700 " : "400 ") + S + 'px "PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
      },
      i = "#15273e",
      c = "#2356a4",
      h = (S, x, A, j, B = false, z = i, N = "left") => {
        r(j, B);
        n.textAlign = N;
        n.fillStyle = z;
        n.fillText(S, x, A);
      },
      y = (S, x = "#d3dbe6", A = 1, j = 49, B = 695) => {
        n.beginPath();
        n.strokeStyle = x;
        n.lineWidth = A;
        n.moveTo(j, S);
        n.lineTo(B, S);
        n.stroke();
      };
    function l(S, x, A, j, B, z, N = false, te = i) {
      r(j, N);
      let I = "";
      for (let ne of S)
        (I &&
          n.measureText(I + ne).width > B &&
          !/[，。；：？！）]/.test(ne) &&
          (h(I, x, A, j, N, te), (A += z), (I = "")),
          (I += ne));
      h(I, x, A, j, N, te);
      return A + z;
    }
    const C = e.answers;
    n.fillStyle = "#fff";
    n.fillRect(0, 0, 744, 1052);
    h(ze(e), 49, 66, 28, true);
    h("卷号 " + e.tag, 695, 64, 14, false, c, "right");
    h(e.title, 50, 103, 15, true, c);
    h(
      C ? "先独立完成，再核对思路。" : "姓名 __________　 日期 __________　 得分 ______",
      694,
      103,
      14,
      false,
      i,
      "right",
    );
    y(122, c, 2);
    const P = 855 / e.per;
    e.rows.forEach((S, x) => {
      const A = 153 + x * P;
      if ((h(String(e.offset + x + 1).padStart(2, "0"), 50, A, 17, true, c), C)) {
        h(ee[S.t][0], 88, A, 16, true, i);
        h("答案   " + S.ans + " " + S.unit, 683, A, 17, true, c, "right");
        let j = A + 28;
        for (const B of S.steps) j = l(B, 88, j, 14.4, 584, 23);
        if (j > A + P - 9) throw Error("解析超过排版范围");
      } else {
        let j = l(S.text, 88, A, 17, 583, 27);
        const B = A + P - 65;
        if (j > B - 6) throw Error("题干超过排版范围");
        y(B, "#cfd7e1", 0.9, 88, 685);
        h("答", 88, B + 32, 14, false, "#576779");
        y(B + 35, "#cfd7e1", 0.9, 110, 685);
      }
      y(A + P - 29, "#e3e9ef");
    });
    h((C ? "解析" : "练习") + "   " + e.n + " / " + e.total, 372, 1013, 13, false, "#637890", "center");
    const W = atob(t.toDataURL("image/jpeg", 0.9).split(",")[1]);
    t.width = t.height = 1;
    return Uint8Array.from(W, (S) => S.charCodeAt(0));
  }
  async function st(e, t) {
    const n = [],
      r = [0],
      i = new TextEncoder();
    let c = 0;
    function h(C) {
      let P = typeof C == "string" ? i.encode(C) : C;
      c += P.length;
      n.push(P);
    }
    function y(C, P) {
      r[C] = c;
      h(
        C +
          ` 0 obj
` +
          P +
          `
endobj
`,
      );
    }
    h(`%PDF-1.4
%âãÏÓ
`);
    y(1, "<< /Type /Catalog /Pages 2 0 R >>");
    y(
      2,
      "<< /Type /Pages /Count " +
        e.length +
        " /Kids [" +
        e.map((C, P) => 3 + P * 3 + " 0 R").join(" ") +
        "] >>",
    );
    document.fonts && (await document.fonts.ready);
    for (let C = 0; C < e.length; C++) {
      t && t(C + 1, e.length);
      await new Promise((x) => setTimeout(x, 10));
      let P = 3 + C * 3,
        W = nt(e[C]);
      y(
        P,
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Image " +
          (P + 2) +
          " 0 R >> >> /Contents " +
          (P + 1) +
          " 0 R >>",
      );
      let S = `q
595.28 0 0 841.89 0 0 cm
/Image Do
Q
`;
      y(
        P + 1,
        "<< /Length " +
          S.length +
          ` >>
stream
` +
          S +
          "endstream",
      );
      r[P + 2] = c;
      h(
        P +
          2 +
          ` 0 obj
<< /Type /XObject /Subtype /Image /Width 1488 /Height 2104 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ` +
          W.length +
          ` >>
stream
`,
      );
      h(W);
      h(`
endstream
endobj
`);
    }
    let l = c;
    h(
      `xref
0 ` +
        r.length +
        `
0000000000 65535 f 
`,
    );
    for (let C of r.slice(1))
      h(
        String(C).padStart(10, "0") +
          ` 00000 n 
`,
      );
    h(
      `trailer
<< /Size ` +
        r.length +
        ` /Root 1 0 R >>
startxref
` +
        l +
        `
%%EOF`,
    );
    return new Blob(n, {
      type: "application/pdf",
    });
  }
  function rt(e) {
    const t = document.querySelector("#paperPrint");
    t.innerHTML = e
      .map(
        (n) =>
          `<section class="printPage ${n.per === 6 ? "tight" : ""}"><h1>${ze(n)}</h1><div class="pInfo"><strong>${T(n.title)}　卷号 ${T(n.tag)}</strong>${n.answers ? "参考解法" : "姓名 ________　日期 ________　得分 ________"}</div>${n.rows.map((r, i) => `<article><b>${n.offset + i + 1}.</b><div>${n.answers ? "<b>" + T(ee[r.t][0]) + "　" + T(r.ans + r.unit) + "</b><br>" + r.steps.map(T).join("<br>") : T(r.text) + "<hr><hr>"}</div></article>`).join("")}<div>${n.n} / ${n.total}</div></section>`,
      )
      .join("");
    window.print();
  }
  const q = (e) => document.querySelector(e),
    at = (e) => [...document.querySelectorAll(e)],
    it = q("#app"),
    L = q("#modal"),
    re = q("#voice"),
    oe = q("#fx"),
    T = (e) =>
      String(e ?? "").replace(
        /[&<>"']/g,
        (t) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[t],
      ),
    ot = {
      doc: '<path d="M5 2h10l5 5v15H5zM14 3v5h5M9 12h7m-7 5h5"/>',
      wrong:
        '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4m-4 5h4m-4 5h4m5-7 5 5m0-5-5 5"/>',
      clock: '<path d="M3 12a9 9 0 1 0 1-4l-2 2m0-6v6h6m4-3v6l4 2"/>',
      sound: '<path d="M2 9h4l5-5v16l-5-5H2zm13-1q3 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M2 9h4l5-5v16l-5-5H2zm13 1 6 6m0-6-6 6"/>',
      help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.7 2.4q-1.7.9-1.7 2.6m0 3v.2"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      back: '<path d="m10 5-7 7 7 7M4 12h17"/>',
      check: '<path d="m4 13 5 5L20 6" stroke-width="2.7"/>',
      close: '<path d="m5 5 14 14m-14 0 14-14"/>',
      cap: '<path d="m2 9 10-5 10 5-10 5zm4 3v5q6 5 12 0v-5m4-2v6"/>',
      grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
      level: '<path d="M4 21V14h3v7zm7 0V9h3v12zm7 0V3h3v18Z"/>',
      num: '<path d="M4 8h16M4 16h16M11 3 7 21M18 3l-4 18"/>',
      refresh: '<path d="M4 10a8.3 8.3 0 0 1 14-4l2 3m0-6v6h-6m6 5a8.3 8.3 0 0 1-14 4l-2-3m0 6v-6h6"/>',
      pen: '<path d="m4 16 13-13a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-6 2zM15 5l4 4M4 16l4 4m5 1h9"/>',
      bulb: '<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4m-2-4v-6l-2-2m2 2 2-2"/>',
      list: '<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1" stroke-width="2.6"/>',
      eye: '<path d="M2 12Q12-4 22 12 12 28 2 12Z"/><circle cx="12" cy="12" r="3.2"/>',
      play: '<path fill="currentColor" d="m6 4 14 8-14 8z"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2.2" fill="currentColor"/>',
      out: '<path d="M4 16v5h16v-5M12 3v12m-5-5 5 5 5-5"/>',
      print: '<path d="M6 8V3h12v5M6 18H3V9h18v9h-3m-12-4h12v8H6zm11-2h.1"/>',
      cup: '<path d="M6 3h12v7a6 6 0 1 1-12 0zM6 5H2v2q0 5 4 5m12 0q4-1 4-5V5h-4m-6 11v5m-4 0h8"/>',
      home: '<path d="M2 11 12 3l10 8m-17-1v11h5v-7h4v7h5V10"/>',
      star: '<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="currentColor"/>',
    },
    m = (e, t = 18) =>
      `<svg width="${t}" height="${t}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.95" aria-hidden="true">${ot[e]}</svg>`,
    b = (e, t, n = "", r = "", i = "") =>
      `<button type="button" data-a="${e}" class="${n}" ${r ? 'title="' + r + '" aria-label="' + r + '"' : ""} ${i}>${t}</button>`,
    $e = (e, t, n, r = "") => b(e, t, r + (n ? " on" : ""), "", 'aria-pressed="' + n + '"'),
    Z = [0, 1, 2, 3, 4, 5],
    lt = [5, 6, 10, 15, 20],
    Le = "xl.arithmetic.v2",
    Ke = (e) => {
      var t;
      return ((t = window.__clips) == null ? undefined : t[e]) || "./audio/" + e + ".mp3";
    },
    We = () => ({
      g: 2,
      types: Z.slice(),
      n: 10,
      d: 1,
    });
  let H = {
    cfg: We(),
    sound: true,
    sessions: [],
    wrong: [],
  };
  var Ee, Je;
  try {
    let e = JSON.parse(localStorage.getItem(Le));
    (Je = (Ee = e == null ? undefined : e.cfg) == null ? undefined : Ee.types) != null &&
      Je.length &&
      Array.isArray(e.wrong) &&
      Array.isArray(e.sessions) &&
      Object.assign(H, e);
  } catch {}
  let M = H.cfg,
    Ce = "home",
    G,
    Y,
    ue,
    be,
    Fe,
    He = 0,
    ie = false,
    Q = false,
    J = null,
    Ie = "home",
    he = -1;
  const we = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    Ne = (e) => ye(e.g) + " · " + Ye[e.d] + " · " + e.n + " 题",
    Ve = (e) => JSON.parse(JSON.stringify(e));
  function De(e = M) {
    return {
      set: tt(e),
      cfg: Ve(e),
      key: we(),
      title: Ne(e),
    };
  }
  G = De();
  const fe = (e) => e.entries.filter((t) => (t == null ? undefined : t.marked)).length,
    pe = (e) => e.entries.filter((t) => (t == null ? undefined : t.ok)).length;
  function X(e, t = 2100) {
    let n = q("#toast");
    clearTimeout(Fe);
    n.hidden = false;
    n.textContent = e;
    Fe = setTimeout(() => (n.hidden = true), t);
  }
  function _() {
    try {
      localStorage.setItem(Le, JSON.stringify(H));
      return true;
    } catch {
      X("当前浏览器无法保存，练习仍可继续");
      return false;
    }
  }
  function Te(e) {
    H.sound && ((oe.src = Ke(e)), oe.play().catch(() => {}));
  }
  function K() {
    He++;
    re.pause();
    let e = q('[data-a="hear"]');
    e && (e.innerHTML = m("sound", 17) + "听提示");
  }
  function ct() {
    if (!re.paused) {
      K();
      return;
    }
    K();
    oe.pause();
    const e = He,
      t = Y.set[Y.i],
      n = q('[data-a="hear"]');
    n.innerHTML = m("stop", 16) + "停止";
    q("#hint").hidden = false;
    const r = () => {
      e === He && (K(), X("音频未能播放，可以直接看文字提示"));
    };
    re.onended = K;
    re.onerror = r;
    re.src = Ke(ee[t.t][2]);
    re.play().catch(r);
  }
  function Oe() {
    q("#bar").innerHTML =
      `${Ce === "home" ? '<div class="brand"><i><b>+</b><b>−</b><b>×</b><b>÷</b></i>小学数学</div>' : b("home", m("back") + "出题首页", "home")}
 <div class="grow"></div>${b("history", m("clock") + "<span>练习记录</span>", "navbtn", "练习记录")}${b("errors", m("wrong") + "错题本" + (H.wrong.length ? "<em>" + H.wrong.length + "</em>" : ""), "navbtn err")}${b("sound", m(H.sound ? "sound" : "mute"), "round", H.sound ? "关闭音效" : "开启音效")}${b("help", m("help", 19), "round", "使用帮助")}`;
  }
  function le() {
    L.hidden = true;
    L.innerHTML = "";
    document.body.classList.remove("locked");
    q("main").removeAttribute("inert");
    be == null ||
      be.focus({
        preventScroll: true,
      });
  }
  function me(e, t) {
    K();
    L.hidden && (be = document.activeElement);
    L.innerHTML = `<section class="dialog box" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="line"><h2 id="modalTitle">${e}</h2>${b("close", m("close"), "round", "关闭")}</div><div class="modalBody">${t}</div></section>`;
    document.body.classList.add("locked");
    q("main").setAttribute("inert", "");
    L.hidden = false;
    L.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function F(e, t = true) {
    L.hidden || le();
    Ce = e;
    K();
    Oe();
    document.body.classList.toggle("subpage", Ce !== "home");
    it.innerHTML = {
      home: ut,
      play: bt,
      report: wt,
      paper: ft,
    }[e]();
    t && window.scrollTo(0, 0);
  }
  const de = (e, t, n = "") => `<div class="line"><h2>${m(e, 21)}${t}</h2>${n}</div>`,
    xe = (e) => `<span class="tag color${e.t % 6}">${ee[e.t][0]}</span>`,
    $t = (e) => String(e + 1).padStart(2, "0"),
    dt = (e, t) => `<article class="previewQ"><div><b>${$t(t)}</b>${xe(e)}</div><p>${e.text}</p></article>`,
    pt = () => `<section class="settings box">
 ${de("cap", "选择年级", b("default", m("refresh", 15) + "重置", "link muted"))}
 <div class="grades">${Z.map((e) => $e("grade:" + e, "<b>" + (e + 1) + "</b><span>年级</span>", e === M.g)).join("")}</div>
 ${de("grid", "练习题型", '<small>可多选</small><div class="grow"></div>' + b("all", m("check", 15) + "全部混合", M.types.length === 6 ? "link active" : "link muted"))}
 <div class="types">${Z.map((e) => $e("type:" + e, ee[e + M.g * 6][0] + (M.types.includes(e) ? "<i>" + m("check", 10) + "</i>" : ""), M.types.includes(e))).join("")}</div>
 ${de("level", "难度")}
 <div class="diff">${Ye.map((e, t) => $e("level:" + t, "<i>" + m("star", 15).repeat(t + 1) + "</i>" + e, M.d === t)).join("")}</div>
 ${de("num", "题目数量")}
 <div class="sizes">${lt.map((e) => $e("num:" + e, e + " 题", e === M.n)).join("")}</div>
 <div class="actions">${b("preview", m("doc", 19) + "生成试卷", "alt")}${b("begin", m("pen", 20) + "开始练习", "primary")}</div>
 </section>`;
  function ut() {
    return `<div class="workspace">${pt()}<section class="peek box">
 ${de("eye", "题目预览", b("roll", m("refresh", 16) + "换一批", "link"))}
 <div class="info">${Ne(M)} · ${M.types.length === 6 ? "综合练习" : M.types.length + " 种题型"}</div>
 <div class="samples">${G.set.slice(0, 3).map(dt).join("")}</div>
 <div class="peekFoot">${b("preview", "查看全部 " + M.n + " 题" + m("next", 15), "link")}${b("exportDraft", m("out", 17) + "下载 PDF", "link")}</div></section></div>`;
  }
  function O() {
    G = De();
    _();
    F("home", false);
  }
  function se(e) {
    Y = {
      ...Ve(e),
      created: Date.now(),
      sid: we(),
      i: 0,
      entries: e.set.map(() => ({
        answer: "",
        marked: false,
        ok: false,
      })),
      ended: false,
    };
    H.sessions.unshift(Y);
    H.sessions.length > 8 && (H.sessions.length = 8);
    _();
    F("play");
    Te("start");
  }
  function ht(e, t) {
    J = e;
    Ie = t;
    Q = false;
    F("paper");
  }
  function Me(e) {
    return `<div class="solution"><b>解题步骤</b>${e.steps.map((t, n) => `<p><i>${n + 1}</i><span>${T(t)}</span></p>`).join("")}<strong>答　${T(e.ans + e.unit)}</strong></div>`;
  }
  function ft() {
    return `<section class="center pagePaper box">
 <div class="strip">${b("backPaper", m("back", 16) + "返回", "link")}<span>卷号 ${T(J.key.slice(-6).toUpperCase())}</span>${b("exportBook", m("out", 16) + "下载 PDF", "link")}</div>
 <h2>数学应用题练习卷</h2><p class="meta">${T(J.title)}</p>
 <div class="paperOptions">${$e("toggle", m(Q ? "check" : "eye", 16) + (Q ? "收起答案" : "显示答案"), Q, "textBtn")}${b("print", m("print", 16) + "打印", "textBtn")}</div>
 ${J.set.map((e, t) => `<article class="item"><div class="line"><b>第 ${t + 1} 题</b>${xe(e)}<div class="grow"></div>${J === G ? b("replace:" + t, m("refresh", 15) + "换一题", "link") : ""}</div><p>${T(e.text)}</p>${Q ? Me(e) : ""}</article>`).join("")}
 <div class="actions">${b("exportBook", m("out") + "下载 PDF", "alt")}${b("useBook", m("pen") + "开始作答", "primary")}</div></section>`;
  }
  function ve(e) {
    ue = e;
    me(
      "下载 A4 练习卷",
      `<p class="modalIntro">${T(e.title)}　·　卷号 ${T(e.key.slice(-6).toUpperCase())}</p><div id="formats">${["只要题目", "题目 + 独立答案页", "只要答案解析"].map((t, n) => b("pdf:" + n, m("doc", 21) + "<b>" + t + '</b><span class="grow"></span><small>' + Ue(e, n).length + " 页</small>" + m("out", 16), "format")).join("")}</div><p class="hintText">每题都留有演算空间。也可使用浏览器打印或另存为 PDF。</p>${b("native", m("print") + "浏览器打印", "alt full")}`,
    );
  }
  function Pe(e) {
    ue = e;
    me(
      "打印设置",
      `<p class="modalIntro">${T(e.title)}</p>${["仅打印题目", "打印题目和独立答案页", "仅打印答案解析"].map((t, n) => b("nativeMode:" + n, m("print", 18) + t, "format")).join("")}`,
    );
  }
  async function mt(e) {
    if (ie) return;
    ie = true;
    const t = ue;
    try {
      const n = await st(Ue(t, e), (c, h) => {
          let y = q("#formats");
          y && (y.innerHTML = `<p class="building">正在制作第 ${c} / ${h} 页…</p>`);
        }),
        r = URL.createObjectURL(n),
        i = document.createElement("a");
      i.href = r;
      i.download =
        "数学应用题-" +
        t.title.replaceAll(" · ", "-") +
        "-" +
        ["练习", "含解析", "解析"][e] +
        "-" +
        t.key.slice(-6) +
        ".pdf";
      document.body.append(i);
      i.click();
      i.remove();
      setTimeout(() => URL.revokeObjectURL(r), 6e4);
      le();
    } catch {
      Pe(t);
      X("此浏览器可通过打印菜单保存 PDF");
    } finally {
      ie = false;
    }
  }
  function gt(e) {
    return `<div class="pad" aria-label="题号">${e.entries.map((t, n) => b("jump:" + n, n + 1, (t.marked ? (t.ok ? "right" : "wrong") : "") + (e.i === n ? " current" : ""), "第" + (n + 1) + "题" + (t.marked ? (t.ok ? "，正确" : "，有误") : ""))).join("")}</div>`;
  }
  const vt = (e) =>
    `<div class="progress"><div><strong>${fe(e)}</strong> / ${e.set.length} 已答</div><div class="track"><i style="width:${(fe(e) / e.set.length) * 100}%"></i></div><span>答对 ${pe(e)} 题</span></div>`;
  function bt() {
    const e = Y,
      t = e.i,
      n = e.set[t],
      r = e.entries[t],
      i = fe(e) === e.set.length,
      c = `<div class="moving">${b("prev", m("back", 16) + "上一题", "alt", "", t === 0 ? "disabled" : "")}${b(i ? "results" : "next", (i ? "查看成绩" : r.marked ? "下一题" : "暂时跳过") + m("next", 16), r.marked ? "primary" : "alt")}</div>`;
    return `<div class="center">
 <section class="box play">
 <div class="line"><h2>${m("pen", 19)}${e.cfg ? ye(e.cfg.g) + "练习" : "错题重练"}</h2>${b("exportSession", m("out", 16) + "下载试卷", "link")}</div>
 ${vt(e)}
 <section class="exercise"><div class="line"><b>第 ${t + 1} 题</b>${xe(n)}<span class="grow"></span><small>${Ye[n.d]}</small></div>
 <p class="question">${T(n.text)}</p>
 <div class="helpers">${b("hint", m("bulb", 18) + "解题提示", "hintBtn")}${b("hear", m("sound", 17) + "听提示", "hintBtn audio")}</div>
 <div id="hint" hidden>${ee[n.t][1]}</div>
 </section>
 ${
   r.marked
     ? `<div class="feedback ${r.ok ? "right" : "wrong"}">${m(r.ok ? "check" : "close", 22)}<strong>${r.ok ? "答对了！" : "再想一想"}</strong><span>你的答案　${T(r.answer)}</span></div>
 ${r.ok ? "" : b("retry", m("refresh", 16) + "重新作答", "link retry")}
 <details class="analysis" ${r.ok ? "open" : ""}><summary>查看解析与答案</summary>${Me(n)}</details>`
     : `<form id="answerForm">
 <label for="answer">你的答案<small>${n.t === 29 ? "可以输入分数，如 2/3" : "填写数值即可"}</small></label>
 <div class="inputRow"><div class="inputBox"><input id="answer" maxlength="24" inputmode="${n.t === 29 ? "text" : "decimal"}" placeholder="${n.t === 29 ? "分子/分母" : "请输入答案"}" enterkeyhint="done" autocomplete="off" value="${T(r.answer)}"><strong>${n.unit}</strong></div>
 ${n.t === 29 ? b("slash", "/", "slash", "输入分数线") : ""}
 <button type="submit" class="primary">提交答案</button></div>
 <div id="validation" role="alert"></div></form>`
 }
 ${c}
 </section>
 <section class="box jumpbox"><div class="line"><h2>答题卡</h2><small>点题号跳转</small></div>${gt(e)}</section></div>`;
  }
  function kt() {
    const e = q("#answer");
    if (!e) return;
    const t = Y,
      n = t.set[t.i],
      r = t.entries[t.i];
    let i = e.value.trim(),
      c = Ze(i, n);
    if (c === null) {
      q("#validation").textContent = i ? "请输入有效的整数、小数或分数，分母不能为 0。" : "请先写下答案";
      e.focus();
      return;
    }
    r.answer = i;
    r.ok = c;
    r.marked = true;
    r.first ??= c;
    const h = H.wrong.findIndex((y) => y.text === n.text);
    c && h >= 0
      ? H.wrong.splice(h, 1)
      : !c && h < 0
        ? (H.wrong.unshift({
            ...n,
            miss: i,
          }),
          H.wrong.length > 100 && (H.wrong.length = 100))
        : c || (H.wrong[h].miss = i);
    fe(t) === t.set.length && (t.ended = true);
    _();
    F("play", false);
    Te(c ? "right" : "retry");
    q(".feedback").getBoundingClientRect().bottom > innerHeight &&
      q(".feedback").scrollIntoView({
        block: "center",
      });
  }
  function Re(e) {
    K();
    Y.i = e;
    _();
    F("play");
  }
  function yt() {
    var n;
    const e = Y,
      t = e.set.length;
    for (let r = 1; r <= t; r++) {
      const i = (e.i + r) % t;
      if (!e.entries[i].marked) {
        i === e.i ? (X("只剩这一题啦"), (n = q("#answer")) == null || n.focus()) : Re(i);
        return;
      }
    }
    F("report");
  }
  function wt() {
    const e = Y,
      t = e.entries.filter((r) => r.first).length,
      n = pe(e) === e.set.length;
    return `<section class="center box report"><div class="cup">${m("cup", 50)}</div><h2>${n ? "全部答对啦！" : "完成本组练习"}</h2>
 <p class="meta">${T(e.title)}</p>
 <div class="numbers"><div><b>${pe(e)} / ${e.set.length}</b>当前答对</div><div><b>${t}</b>首次答对</div><div><b>${Math.round((pe(e) * 100) / e.set.length)}%</b>当前正确率</div></div>
 <div class="actions">${b("home", "返回首页", "alt")}${n ? b("again", "再练一组", "primary") : b("redo", "重练错题", "primary")}</div>
 <div class="line reviewHead"><h2>逐题回顾</h2>${b("exportSession", m("out", 16) + "下载本卷", "link")}</div>
 ${e.set.map((r, i) => `<details class="resRow"><summary><span class="verdict ${e.entries[i].ok ? "good" : "bad"}">${m(e.entries[i].ok ? "check" : "close", 16)}</span>第 ${i + 1} 题　${ee[r.t][0]}<span class="grow"></span>${m("next", 16)}</summary><p>${T(r.text)}</p><small>你的答案　${T(e.entries[i].answer)}</small>${Me(r)}</details>`).join("")}</section>`;
  }
  function ce(e) {
    const t = e.map((n) => {
      let { miss: r, ...i } = n;
      return i;
    });
    return {
      title: "错题重练 · " + t.length + " 题",
      cfg: null,
      key: we(),
      set: t,
    };
  }
  function xt() {
    me(
      "练习记录",
      H.sessions.length
        ? `<p class="modalIntro">本机最近 8 组练习，作答进度自动保存。</p>${H.sessions.map((e, t) => b("restore:" + t, `<div><b>${T(e.title)}</b><small>${new Date(e.created).toLocaleDateString("zh-CN")}　已答 ${fe(e)}/${e.set.length}　答对 ${pe(e)}</small></div><span>${e.ended ? "查看" : "继续"}${m("next", 14)}</span>`, "historyRow")).join("")}`
        : `<div class="empty">${m("clock", 40)}<h3>还没有练习记录</h3>开始练习后，可以从这里继续。</div>`,
    );
  }
  const ke = () => H.wrong.filter((e) => he < 0 || Math.floor(e.t / 6) === he);
  function Qe() {
    const e = ke();
    me(
      "错题本",
      `<div class="errorBar"><select id="wrongGrade" aria-label="按年级筛选错题">${[-1, ...Z].map((t) => `<option value="${t}" ${he === t ? "selected" : ""}>${t < 0 ? "全部年级" : ye(t)}</option>`).join("")}</select><small>共 ${e.length} 道错题</small></div>
 ${
   e.length
     ? `<p class="modalIntro">重练答对后自动移出。每次最多选取最近 20 题。</p><div class="actions">${b("exportErrors", m("out", 16) + "错题卷", "alt")}${b("practiceErrors", "开始重练", "primary")}</div>
 ${e.map((t, n) => `<article class="mistake"><div class="line">${xe(t)}<small>${ye(Math.floor(t.t / 6))}</small><span class="grow"></span>${b("miss:" + n, "练这题", "link")}</div><p>${T(t.text)}</p><small>上次填写　${T(t.miss)}</small><details class="analysis"><summary>查看解析</summary>${Me(t)}</details></article>`).join("")}`
     : `<div class="empty">${m("check", 40)}<h3>这里暂时没有错题</h3>答错的题目会自动加入错题本。</div>`
 }`,
    );
  }
  function Mt() {
    me(
      "出题与练习",
      '<div class="guide"><h3>怎样出题？</h3><p>先选年级，再选题型。全部混合时点一种即可单练，继续点其他题型可以组合练。难度影响数字范围、条件或运算步骤。年级按常见知识点分组，各教材进度可能不同。</p><h3>怎样作答？</h3><p>只填数值即可。接受等值的整数、小数和分数，分数线用 / 表示。点“听提示”可听解题思路。右上角喇叭只控制操作音效。</p><h3>错了怎么办？</h3><p>可以重做，或查看步骤。成绩分别记录首次答对和当前答对的题数。再次答对会从错题本移出。当前浏览器最多保留 8 组练习和 100 道错题，清理网站数据后会丢失。</p><h3>怎样打印？</h3><p>点“生成试卷”查看完整题目，可单独替换某一题。下载时可选仅题目、带独立答案页或仅解析。手机如无法保存文件，可使用浏览器打印功能。</p></div>',
    );
  }
  function St(e) {
    let [t, n] = e.split(":"),
      r = Number(n);
    if (!ie)
      switch (t) {
        case "home":
          F("home");
          break;
        case "close":
          le();
          break;
        case "history":
          xt();
          break;
        case "errors":
          he = -1;
          Qe();
          break;
        case "help":
          Mt();
          break;
        case "sound":
          H.sound = !H.sound;
          oe.pause();
          Oe();
          _();
          X(H.sound ? "已开启音效" : "音效已关闭，语音提示仍可播放");
          break;
        case "default":
          M = H.cfg = We();
          O();
          break;
        case "grade":
          r !== M.g && ((M.g = r), (M.types = Z.slice()), O());
          break;
        case "level":
          r !== M.d && ((M.d = r), O());
          break;
        case "num":
          r !== M.n && ((M.n = r), O());
          break;
        case "type":
          M.types.length === 6
            ? (M.types = [r])
            : M.types.includes(r)
              ? M.types.length === 1
                ? (M.types = Z.slice())
                : (M.types = M.types.filter((i) => i !== r))
              : M.types.push(r);
          M.types.sort((i, c) => i - c);
          O();
          break;
        case "all":
          M.types = Z.slice();
          O();
          break;
        case "roll":
          O();
          X("已换一组新题");
          break;
        case "begin":
          se(G);
          break;
        case "preview":
          ht(G, "home");
          break;
        case "backPaper":
          F(Ie);
          break;
        case "useBook":
          se(J);
          break;
        case "toggle":
          Q = !Q;
          F("paper", false);
          break;
        case "replace": {
          let i = J.set[r];
          do i = je(i.t, i.d);
          while (J.set.some((c) => c.text === i.text));
          J.set[r] = i;
          J.key = we();
          F("paper", false);
          X("已换成同题型的新题");
          break;
        }
        case "exportDraft":
          ve(G);
          break;
        case "exportSession":
          ve(Y);
          break;
        case "exportBook":
          ve(J);
          break;
        case "print":
          Pe(J);
          break;
        case "native":
          Pe(ue);
          break;
        case "nativeMode":
          le();
          rt(Ue(ue, r));
          break;
        case "pdf":
          mt(r);
          break;
        case "hint":
          q("#hint").hidden = !q("#hint").hidden;
          break;
        case "hear":
          ct();
          break;
        case "jump":
          Re(r);
          break;
        case "prev":
          Re(Y.i - 1);
          break;
        case "next":
          yt();
          break;
        case "slash": {
          const i = q("#answer");
          i.setRangeText("/", i.selectionStart, i.selectionEnd, "end");
          i.dispatchEvent(
            new Event("input", {
              bubbles: true,
            }),
          );
          i.focus();
          break;
        }
        case "retry":
          Y.entries[Y.i] = {
            ok: false,
            marked: false,
            answer: "",
            first: false,
          };
          Y.ended = false;
          _();
          F("play");
          q("#answer").focus();
          break;
        case "results":
          F("report");
          Te("end");
          break;
        case "restore":
          Y = H.sessions[r];
          F(Y.ended ? "report" : "play");
          break;
        case "redo":
          se(ce(Y.set.filter((i, c) => !Y.entries[c].ok)));
          break;
        case "again":
          se(
            Y.cfg
              ? De(Y.cfg)
              : {
                  ...ce(Y.set.map((i) => je(i.t, i.d))),
                  title: "同类题练习 · " + Y.set.length + " 题",
                },
          );
          break;
        case "practiceErrors":
          se(ce(ke().slice(0, 20)));
          break;
        case "exportErrors":
          ve(ce(ke().slice(0, 20)));
          break;
        case "miss":
          se(ce([ke()[r]]));
          break;
      }
  }
  document.addEventListener("click", (e) => {
    if (e.target === L && !ie) {
      le();
      return;
    }
    const t = e.target.closest("[data-a]");
    t && !t.disabled && St(t.dataset.a);
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.id === "answerForm" && kt();
  });
  document.addEventListener("input", (e) => {
    e.target.id === "answer" &&
      ((Y.entries[Y.i].answer = e.target.value), (q("#validation").textContent = ""), _());
  });
  document.addEventListener("change", (e) => {
    e.target.id === "wrongGrade" && ((he = Number(e.target.value)), Qe());
  });
  document.addEventListener("keydown", (e) => {
    if (L.hidden) return;
    if (e.key === "Escape" && !ie) {
      le();
      return;
    }
    if (e.key !== "Tab") return;
    let t = at("#modal button,#modal select,#modal summary"),
      n = t[t.length - 1];
    e.shiftKey && document.activeElement === t[0]
      ? (e.preventDefault(), n.focus())
      : !e.shiftKey && document.activeElement === n && (e.preventDefault(), t[0].focus());
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (K(), oe.pause());
  });
  window.addEventListener("pagehide", () => {
    K();
    oe.pause();
  });
  F("home");
})();
