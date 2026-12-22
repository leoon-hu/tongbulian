"use strict";

(() => {
  const tt = {
      pen: [
        "..........###",
        ".........#ppp#",
        "........#pssp#",
        ".......#d#psp#",
        "......#wwd#p#",
        ".....#y#wwd#",
        "....#yyg#d#",
        "...#yyggg#",
        "..#yyggg#",
        ".#dyggg#",
        ".#tdgg#",
        ".#ttd#",
        "####",
      ],
      cross: [
        "..##.....##..",
        ". #rr#...#rr#.".replace(" ", ""),
        "#rwwr#.#rwwr#",
        "#prrrr#rrrrp#",
        ".#prrrrrrrp#.",
        "..#prrrrrp#..",
        "...#prrrp#...",
        "..#rrrrrrp#..",
        ".#rrrrrrrrp#.",
        "#rrrrp#rrrrp#",
        "#prrp#.#prrp#",
        ".#pp#...#pp#.",
        "..##.....##..",
      ],
      rub: [
        ".......###",
        "......#hpp#",
        ".....#hhppp#",
        "....#hhppppr#",
        "...#hhpppprr#",
        "..#d#pppprr#",
        ".#wwd#pprr#",
        "#wwwdd#rr#",
        "#wwddbd##",
        ".#ddbbd#",
        "..#bbd#..####",
        "...###",
      ],
      bulb: [
        "......#",
        "..#...#...#",
        "...#.###.#",
        "....#yyy#",
        "...#ywwyy#",
        "..#ywygyyy#",
        "###yygygyg###",
        "..#yygygyg#",
        "...#ygygg#",
        "....#ggg#",
        "...#dwwd#",
        "....#bb#",
        "....####",
      ],
      check: [
        "..........##",
        ".........#ll#",
        "........#lmm#",
        ".......#lmme#",
        "..##..#lmme#",
        ".#ll##lmme#",
        "#lmmllmme#",
        "#emmmmme#",
        ".#emmee#",
        "..#eee#",
        "...###",
      ],
      tiles: [
        "######..######",
        "#wwww#..#wwww#",
        "#bbbb#..#bbbb#",
        "#bbbb#..#bbbb#",
        "#vvvv#..#vvvv#",
        "######..######",
        "..............",
        "######..######",
        "#wwww#..#wwww#",
        "#bbbb#..#bbbb#",
        "#bbbb#..#bbbb#",
        "#vvvv#..#vvvv#",
        "######..######",
      ],
      flag: [
        ".##",
        " #yy#".trim(),
        " #yy######..###".trim(),
        ".###rrrpp##rr#",
        ".#d#rhhrrprrr#",
        ".#d#rrrrrrrpp#",
        ".#d#rrrpppppp#",
        ".#d######ppp##",
        ".#d#.....###",
        ".#d#",
        ".#d#",
        ".#d#",
        "####",
      ],
      undo: [
        "....##",
        "...###",
        "..####",
        ".#########",
        "###########",
        ".####...####",
        "..###.....##",
        "...##.....##",
        ".........###",
        "........###",
        ".....#####",
      ],
      reset: [
        "...######",
        "..########.##",
        ".###....#####",
        "###......####",
        "##......#####",
        "##",
        "##.........##",
        "###.......###",
        ".###.....###",
        "..#########",
        "....#####",
      ],
      album: [
        "..##########",
        ".#ddddddddd##",
        "############b#",
        "#bvrrrrrrrr#b#",
        "#bvwwrrwwrr#b#",
        "#bvwwwwwwrr#b#",
        "#bvwwwwwwrr#b#",
        "#bvwwwwwwrr#b#",
        "#bvrrrrrrrr#b#",
        "#bvrrhhrr#r#b#",
        "#bvrrrrrrrr#b#",
        "############b#",
        "#ddddddddddd#",
        ".###########",
      ],
      sound: [
        "......##",
        ".....#b#...#",
        "....#wb#....#",
        "####wbb#.#...#",
        "#wwwwbb#..#..#",
        "#bbbwbb#..#..#",
        "#bbbvbb#..#..#",
        "#vvvvlb#.#...#",
        "####vvb#....#",
        "....#vb#...#",
        ".....#v#",
        "......##",
      ],
      mute: [
        "......##",
        ".....#d#",
        "....#wd#",
        "####wdd#.#...#",
        "#wwwddd#..#.#",
        "#dddwdd#...#",
        "#dddwdd#..#.#",
        "#dddwdv#.#...#",
        "####vdv#",
        "....#vv#",
        ".....#v#",
        "......##",
      ],
      help: [
        "...######",
        "..#yyyyyy#",
        ".#yggggggy#",
        "#ygg####ggg#",
        "#ygg#..#ygg#",
        ".###..#ygg#",
        ".....#ygg#",
        "....#ygg#",
        "....#gg#",
        ".....##",
        "....####",
        "....#yg#",
        "....####",
      ],
      star: [
        "......##",
        ".....#yy#",
        ".....#yy#",
        "....#yyyy#",
        ".####ywyy####",
        "#yywwyyyyyyyg#",
        "#gyyyyyyyyygg#",
        ".#gyyyyyyygg#",
        "..#gyyyyygg#",
        "..#yyyyyyyg#",
        ".#gyyy##yygg#",
        ".#gyy#..#ygg#",
        ".#gg#....#gg#",
        "..##......##",
      ],
      lock: [
        "...######",
        "..#wwwwwd#",
        ".#wd####dd#",
        ".#dd#..#dd#",
        ".#dd#..#dd#",
        "############",
        "#yygggggggg#",
        "#yggh##gggg#",
        "#ygg####ggg#",
        "#gggg##gggg#",
        "#gggg##gggg#",
        "############",
      ],
      pin: [
        "....######",
        "...#ywwyyy#",
        "..#ywwyyyyg#",
        "..#yyyyyygg#",
        "..#ygyyyggg#",
        "...#gggggg#",
        "....######",
        ".....#dd#",
        ".....#dd#",
        ".....#dd#",
        "......##",
      ],
      next: [
        "....##",
        "....#m#",
        "....#lm#",
        "....#lmm#",
        "#####lmmm#",
        "#lmmmmmmmm#",
        "#emmmmmmmme#",
        "#eeemmmmme#",
        "#####mmme#",
        "....#mme#",
        "....#me#",
        "....#e#",
        "....##",
      ],
    },
    bt = {
      "#": "#192c51",
      w: "#ffffff",
      d: "#bdd4ea",
      b: "#539bff",
      v: "#315cc0",
      l: "#c1ffbf",
      m: "#5bf6b3",
      e: "#159c79",
      p: "#ff7694",
      h: "#ffc0c5",
      s: "#ff8d83",
      r: "#fa4e59",
      y: "#ffec59",
      g: "#ffac20",
      t: "#ffdb99",
    };
  tt.redo = tt.undo.map((t) => t.padEnd(12, ".").split("").reverse().join(""));
  const _ = {};
  function E(t) {
    if (_[t]) return _[t];
    const e = tt[t],
      r = Math.max(...e.map((s) => s.length)),
      n = {};
    e.forEach((s, i) =>
      Array.from(s).forEach((o, c) => {
        bt[o] && (n[o] = (n[o] || "") + "M" + c + " " + i + "h1v1h-1z");
      }),
    );
    return (_[t] =
      '<svg class="icon ' +
      (t === "album" ? "book" : t) +
      '" viewBox="0 0 ' +
      r +
      " " +
      e.length +
      '" shape-rendering="crispEdges" aria-hidden="true">' +
      Object.keys(n)
        .map((s) => '<path fill="' + bt[s] + '" d="' + n[s] + '"/>')
        .join("") +
      "</svg>");
  }
  for (const t of document.querySelectorAll("[data-icon]")) t.outerHTML = E(t.dataset.icon);
  const select = (t) => document.querySelector(t),
    G = (t) => Array.from(document.querySelectorAll(t)),
    Q = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, r) => r,
      ),
    [b, wt, Ct] = [
      [
        {
          name: "爱心",
          rows: [".a.r.", "rUrrR", "rrrrR", ".rrR.", "..R.."],
        },
        {
          name: "小屋",
          rows: ["..r..", ".arr.", "rrrrR", ".fWf.", ".chc."],
        },
        {
          name: "皇冠",
          rows: ["Y.Y.Y", "lYYYY", "YYYyY", "yByPy", "....."],
        },
        {
          name: "蘑菇",
          rows: [".arr.", "rWrrR", "rrrWR", ".fff.", ".hfh."],
        },
        {
          name: "小猫",
          rows: ["C...C", "UYYYU", "YYyYY", "YkYkY", "YWhWY"],
        },
        {
          name: "沙漏",
          rows: ["ccccH", ".sbs.", "..B..", ".fYc.", "ccccH"],
        },
        {
          name: "星星",
          rows: ["..l..", ".lYl.", "lYYYY", ".YyY.", "yY.Yy"],
        },
        {
          name: "小花",
          rows: ["..p..", ".pYp.", "..p..", ".gGg.", "..G.."],
        },
        {
          name: "奖杯",
          rows: ["YYYYY", "l.Y.o", "lYYYy", "..y..", ".uhu."],
        },
        {
          name: "风车",
          rows: [".j.rr", ".g.r.", "ggHYY", ".b.y.", "bb.y."],
        },
        {
          name: "冰淇淋",
          rows: [".QQp.", "Qpppm", "pPpPp", ".YcY.", "..c.."],
        },
        {
          name: "向上箭头",
          rows: ["..t..", ".ttT.", "tTTTq", "..T..", "..q.."],
        },
        {
          name: "奶茶",
          rows: ["...h.", "..h..", "ofWfo", "cHccH", ".khk."],
        },
        {
          name: "雨伞",
          rows: ["..H..", ".arr.", "rWrWr", "..h..", ".hh.."],
        },
        {
          name: "松树",
          rows: ["..j..", ".ggG.", "..G..", "gGGGe", "..h.."],
        },
        {
          name: "蝴蝶",
          rows: ["v...v", "vpkpv", "vvkVv", ".bkB.", ".b.B."],
        },
        {
          name: "小鱼",
          rows: ["..o..", ".oYoo", "okYo.", ".oYoo", "..o.."],
        },
        {
          name: "小鸭",
          rows: ["..YY.", "..Yko", "l.YY.", "YYYy.", ".oo.."],
        },
        {
          name: "彩虹",
          rows: [".rrr.", "rYYYr", "YgggY", "gB.Bg", "BB..B"],
        },
        {
          name: "小船",
          rows: ["..Rr.", ".sh..", "ssh..", "..h..", "yHHHy"],
        },
        {
          name: "西瓜",
          rows: [
            "...r....",
            "..rUr...",
            "..rrkr..",
            ".rkrrr..",
            ".rrrrkr.",
            "rkrrrrrr",
            "EEEEEEgE",
            "gGggggGg",
          ],
        },
        {
          name: "礼物盒",
          rows: [
            ".rR..rR.",
            "r..rr..R",
            ".rRrrrR.",
            "YYYrrYYY",
            "oyyrRyyO",
            ".YYrRYy.",
            ".YYrRYy.",
            ".yyrRyy.",
          ],
        },
        {
          name: "照相机",
          rows: [
            "........",
            "...kkk..",
            ".r.kkk..",
            "nNnnnnNn",
            "kkkBBkkk",
            "kkBiBbkk",
            "kkBbbBkk",
            ".kknnkk.",
          ],
        },
        {
          name: "甜甜圈",
          rows: [
            "..PppP..",
            ".pQlppp.",
            "Pvpppipp",
            "pao..ppo",
            "ppo..ypo",
            "oYppvppo",
            ".Ooyyyo.",
            "..OuuO..",
          ],
        },
        {
          name: "雪人",
          rows: [
            "..VVV...",
            ".VVVVV..",
            "..NkN...",
            "..NNot..",
            ".PPPPP..",
            "hNiPPrNh",
            ".iikiiN.",
            ".iiiiiN.",
          ],
        },
        {
          name: "小飞机",
          rows: [
            "...B....",
            "..sbs...",
            "..bBb...",
            ".bbBbB..",
            "bbrRrbbb",
            "bb.Bb.bb",
            "...Bb...",
            "..rRr...",
          ],
        },
        {
          name: "小螃蟹",
          rows: [
            "r.r..r.r",
            "ror..ror",
            ".r.aa.r.",
            "..raar..",
            ".rkrrkr.",
            "rrrrrrrr",
            ".RrrrrR.",
            "r.r..r.r",
          ],
        },
        {
          name: "破壳小鸡",
          rows: [
            "...YYY..",
            "..YlYYY.",
            "..YkYkY.",
            ".YYYooYY",
            "yYYYYYYy",
            ".NisNiN.",
            ".iiisiN.",
            "..NNNN..",
          ],
        },
        {
          name: "樱桃",
          rows: [
            "...hgjj.",
            "...h.GGg",
            "..h.h...",
            "..h..h..",
            ".rr..h..",
            "rUrr.rr.",
            "rrrRrUrR",
            ".RR.rrR.",
          ],
        },
        {
          name: "小龙",
          rows: [
            "...Jgggg",
            "...gggkg",
            "g..Ggggg",
            "g..gg...",
            "gjgggGg.",
            ".gGgg...",
            ".ggGg...",
            ".GG.GG..",
          ],
        },
        {
          name: "小兔",
          rows: [
            ".p...p..",
            ".Up..Up.",
            ".pQ..pQ.",
            ".QQQQQQ.",
            "QkQQQkQQ",
            "QpQkQpQQ",
            ".QQQQQp.",
            "..pppp..",
          ],
        },
        {
          name: "草莓",
          rows: [
            "..g.Gj..",
            ".gGGggG.",
            ".rggGra.",
            "raUrrrrR",
            "rrYrrYrR",
            ".arYrrR.",
            "..rrRR..",
            "...RR...",
          ],
        },
        {
          name: "铅笔",
          rows: [
            ".....pp.",
            "....nPpp",
            "...yynpP",
            "..yYyyn.",
            ".yYyyO..",
            "fyYyO...",
            "fffO....",
            "Kknnnnn.",
          ],
        },
        {
          name: "椰子树",
          rows: [
            ".gGj.gG.",
            "jgggGggG",
            "gg.hy..g",
            "..g.ch..",
            ".g..c...",
            "...hC...",
            "...Cc...",
            ".YYyyyy.",
          ],
        },
        {
          name: "蜗牛",
          rows: [
            "....PPp.",
            ".g.gpppP",
            ".g.gpvpP",
            "..ggPvPP",
            ".gkggPPP",
            "ggYggggg",
            ".gggggG.",
            "..GGGG..",
          ],
        },
        {
          name: "鲸鱼",
          rows: [
            "....sts.",
            ".....b..",
            ".b..bb..",
            "bs..bbbb",
            "bb.bbbkb",
            ".bBBBBBb",
            ".ssbsis.",
            "...ss...",
          ],
        },
        {
          name: "盆栽",
          rows: [
            ".......j",
            "ggj..jgg",
            ".Ggg.gg.",
            "..GeeG..",
            "....e...",
            ".occccc.",
            "..cHcH..",
            "..HhhH..",
          ],
        },
        {
          name: "小狐狸",
          rows: [
            "oo.....o",
            "oao...ao",
            "oOooooOo",
            "oooyoooo",
            "QoKooKoQ",
            ".WfooWf.",
            "..fkkf..",
            "...ff...",
          ],
        },
        {
          name: "金钥匙",
          rows: [
            ".yyy....",
            "yLlly...",
            "yo.yo...",
            "yyyYy...",
            ".OOyYY..",
            "....yYy.",
            ".....yYY",
            "......yy",
          ],
        },
        {
          name: "胡萝卜",
          rows: [
            "...jg.g.",
            "....gGgj",
            "....GgG.",
            "...ooGeJ",
            "..oyOo..",
            ".oOoo...",
            ".ooo....",
            "yO......",
          ],
        },
        {
          name: "生日蛋糕",
          rows: [
            "..o..o..o.",
            "..........",
            "..b..p..b.",
            ".pvppvppv.",
            ".pQpQpQpp.",
            ".ffffffcf.",
            ".cHcHcHcH.",
            "AAAfUffffc",
            "fUffUffUfc",
            "HHHHHHHHHH",
          ],
        },
        {
          name: "小青蛙",
          rows: [
            "..gg..gg..",
            ".giiggiiG.",
            ".gKiggKiG.",
            "gggjjjjggG",
            "gjgggggggG",
            "gUUggggUUG",
            ".ggkkkkgG.",
            "..GfWWfG..",
            ".GgfWWfgG.",
            "eeee..eeee",
          ],
        },
        {
          name: "企鹅",
          rows: [
            "...kkkk...",
            "..kSSSSk..",
            ".kSSSSSSk.",
            ".kNwSSwNk.",
            ".kiKiiKik.",
            "kkwiYYiwkk",
            "kkiiwwiikk",
            ".kNiiiiNk.",
            "..kkkkkk..",
            "..yo..oy..",
          ],
        },
        {
          name: "小城堡",
          rows: [
            "....rR....",
            ".r..r.....",
            ".h..h...rr",
            ".h.iNi..h.",
            "n.niNin.nn",
            "NNNNsNNNNN",
            "NSNNnNNSNN",
            "NNNNNNNNNN",
            "nNNhhhhNNn",
            "nnHhHHhHnn",
          ],
        },
        {
          name: "热气球",
          rows: [
            "...rrra...",
            ".yrQrrQoy.",
            ".yrWrrWry.",
            "yyraararyy",
            "yyrraaaryy",
            ".yorrrory.",
            "..yorroy..",
            "...H..H...",
            "...cCcc...",
            "...HhHH...",
          ],
        },
        {
          name: "行星",
          rows: [
            ".....b....",
            "...ssbbb..",
            "..sbBBb.by",
            ".sbBBSoyyy",
            ".bBByyybS.",
            ".ByyySSSS.",
            "yyyBSSSSI.",
            "yo.BbBSS..",
            "...BBBS...",
            "....BB....",
          ],
        },
        {
          name: "蝙蝠",
          rows: [
            "...I..I...",
            ".k.kkkk.k.",
            "kk.kkkk.kk",
            "kkkpkkpkkk",
            "kkkkCCkkkk",
            "VIkKkkKkIV",
            ".VIIkkIIV.",
            ".V..II..V.",
            "....vv....",
            "....vv....",
          ],
        },
        {
          name: "小刺猬",
          rows: [
            "..j.g.....",
            ".rgrr.....",
            ".aUrr.h.h.",
            ".rRRhhhHh.",
            "...hHhHhhh",
            "..cfCchHhH",
            ".FfkcFhChh",
            "kCFFFFfchH",
            "..FFFCFFF.",
            "...hh.hh..",
          ],
        },
        {
          name: "小丑鱼",
          rows: [
            "....o.....",
            "...oOOO...",
            "..okwwko.o",
            ".okkwwkooo",
            "oookwwkook",
            "okoKiwkooo",
            "oookiikooo",
            ".ookwwko.o",
            "..oOOOo...",
            "...oo.....",
          ],
        },
        {
          name: "长颈鹿",
          rows: [
            "..c..c....",
            ".YhYYhY...",
            "YYyYYYYyY.",
            ".YKYykY...",
            ".FCFFCF...",
            "..hhcc....",
            "...YC.....",
            "..YhYyYYh.",
            "..YyYhYyYh",
            "..hc...ch.",
          ],
        },
        {
          name: "仙人掌",
          rows: [
            "....gg....",
            "...gggG...",
            ".g.gjgG.g.",
            "ggggjgGggG",
            "gGggjgGgGG",
            "gGggjgge..",
            ".eegege...",
            "...egeG...",
            ".cooooooc.",
            "..cHHHHc..",
          ],
        },
        {
          name: "小火车",
          rows: [
            ".....i..N.",
            ".rrr..s...",
            ".NiN..k...",
            ".NiN.hhH..",
            ".rRr.bBb..",
            ".bBBbBbBb.",
            "rrRrrrrrrr",
            "rrRrrrrrrR",
            ".kk...kk..",
            ".kk...kk..",
          ],
        },
        {
          name: "双音符",
          rows: [
            ".......yyY",
            "....yyYYYy",
            ".YYYYYyyYY",
            ".yYyYYy..y",
            ".yo......y",
            ".y.......y",
            ".y.....rrr",
            "rrr...rrrr",
            "rrrr..rRR.",
            ".RR.......",
          ],
        },
        {
          name: "小海龟",
          rows: [
            "...gg..gg.",
            "g..eejje..",
            "ggeJGGGge.",
            ".eJjjGGJgg",
            ".GJGGggGgk",
            ".eGGgjJggg",
            "ggeJJGJe..",
            "g..eejje..",
            "...gg..gg.",
            "....G...G.",
          ],
        },
        {
          name: "吉他",
          rows: [
            "........hH",
            ".......cCf",
            "......chh.",
            ".....chh..",
            "..OOoch...",
            ".oOoyhO...",
            ".oykkoO...",
            "ooykkyO...",
            "OoooyoO...",
            ".OOOOO....",
          ],
        },
        {
          name: "火箭",
          rows: [
            "....rR....",
            "...rrrR...",
            "...iWWN...",
            "..iBBBBN..",
            "..ibibBN..",
            ".riBBbBNr.",
            ".riiiiNNr.",
            "rRkiNNikRr",
            "r..oyyo..r",
            "N...oo....",
          ],
        },
        {
          name: "小蜜蜂",
          rows: [
            "...k..k...",
            "....kk..s.",
            "...ssssi..",
            "..bsiisi..",
            ".KYkkYYK..",
            "kYYkkYYKK.",
            "rYkKKYkYYk",
            ".KYkkYUYY.",
            "..YkkYYK..",
            "...kkkk...",
          ],
        },
        {
          name: "小象",
          rows: [
            "....iii...",
            "..ssibbbs.",
            ".bsbbssbbb",
            ".bbkbsSbbB",
            ".bbbbsbbbB",
            ".bsbbbbbBB",
            "sbsbbbbBbB",
            "bbsbb..bbB",
            "B..BSB.BBS",
            "...NN..NN.",
          ],
        },
        {
          name: "猫头鹰",
          rows: [
            "HH.......H",
            "CH..c...HC",
            "cHHcHHcHHc",
            "hCCChhCCCh",
            "CWwWCCWwWC",
            "cWkWoOWkWc",
            "HCCooOOCCc",
            ".hCcCcCch.",
            "..chCchc..",
            "..YY..YY..",
          ],
        },
        {
          name: "摇摇木马",
          rows: [
            "......H...",
            "...H.HCCc.",
            "....CHckcC",
            "....cHcCCC",
            "....cCH...",
            "..CccRRc..",
            ".HCCcccC..",
            "H.Hc..C...",
            "o..H..H..o",
            ".OooooooO.",
          ],
        },
      ],
      {
        k: "#28274A",
        K: "#141532",
        h: "#7E392B",
        H: "#B35528",
        c: "#D88239",
        C: "#F4B55B",
        d: "#542531",
        D: "#9D153E",
        u: "#C13216",
        U: "#FFA9A8",
        w: "#FFFEF2",
        W: "#FFF5CE",
        n: "#74839E",
        N: "#C5D6E8",
        f: "#FFE1AB",
        F: "#F4B684",
        r: "#FF3845",
        R: "#D7193C",
        a: "#FF7264",
        A: "#FFCFB4",
        p: "#FC76AC",
        P: "#DB356C",
        m: "#CE39B9",
        M: "#8C258F",
        Q: "#FFC5DE",
        o: "#FF8327",
        O: "#ED5017",
        y: "#FFAB10",
        Y: "#FFD02C",
        l: "#FFEA52",
        L: "#FFF689",
        g: "#4DD363",
        G: "#22A459",
        e: "#0A7053",
        E: "#99F8B8",
        j: "#AEF038",
        J: "#74BE22",
        t: "#4AEFD9",
        T: "#1ACDA7",
        q: "#078A99",
        b: "#50BCFF",
        B: "#3172E2",
        s: "#84E6FF",
        S: "#234280",
        i: "#D5F7FF",
        I: "#403EB0",
        v: "#A271E9",
        V: "#6B45C9",
        z: "#CCB7FF",
      },
      [
        "左边的数字看横行，上面的数字看竖列。数字三，表示连续涂满三格。",
        "一和二，表示先涂一格，再连续涂两格。两组之间，至少空一格。",
        "数字零，表示这一行或这一列都不用涂。确定空白的格子，可以打叉。",
        "横行和竖列要同时满足。把所有该涂的格子涂完，就能点亮像素画啦！",
      ],
    ],
    C = (t) => String(t).padStart(2, "0"),
    x = [5, 8, 10],
    Lt = ["入门", "进阶", "挑战"],
    y = select("#popup"),
    h = select("#board"),
    Ft = select("#tip"),
    v = (t, e, r = "", n = "", s = "") =>
      `<button data-act="${t}" data-val="${n}" class="key ${r}" ${s}>${e}</button>`,
    Et = "nonogram.pixel.kids.v1",
    g = {
      at: 0,
      won: [],
      grids: {},
      sound: true,
    };
  let nt = false;
  try {
    const t = JSON.parse(localStorage.getItem(Et));
    t && b[t.at] && t.grids && Array.isArray(t.won) && Object.assign(g, t);
  } catch {
    nt = true;
  }
  function jt() {
    try {
      localStorage.setItem(Et, JSON.stringify(g));
    } catch {
      nt = true;
    }
  }
  const kt = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  function pt(t) {
    return Math.floor(Math.random() * t);
  }
  const Y = [new Audio(), new Audio(), new Audio()],
    K = new Audio(),
    Mt = (t) => document.getElementById("clip-" + t)?.textContent || "audio/" + t + ".mp3";
  let mt = 0,
    Nt = 0;
  function T(t = "tap") {
    if (!g.sound || document.hidden) return;
    if (["fill", "mark", "erase"].includes(t)) {
      if (performance.now() - mt < 61) return;
      mt = performance.now();
    }
    const e = Y[Nt++ % Y.length];
    e.volume = 0.62;
    e.src = Mt(t);
    e.play().catch(() => {});
  }
  function Pt() {
    select("#sound").innerHTML = E(g.sound ? "sound" : "mute");
    select("#sound").setAttribute("aria-label", g.sound ? "关闭音效" : "开启音效");
  }
  function I() {
    K.pause();
    const t = select('[data-act="speak"]');
    t && (t.classList.remove("talking"), (t.innerHTML = E("sound") + "听讲解"));
  }
  function xt(t) {
    const e = select('[data-act="speak"]');
    if (e.classList.contains("talking")) {
      I();
      return;
    }
    I();
    K.src = Mt("how" + (t + 1));
    e.classList.add("talking");
    e.textContent = "停止播放";
    K.onended = I;
    K.play().catch((r) => {
      r.name !== "AbortError" && (I(), (e.textContent = "点此重试"));
    });
  }
  function W(t, e, r = "") {
    clearTimeout(ot);
    I();
    y.className = r;
    y.innerHTML =
      `<div class="heading"><h2 id="dtitle">${t}</h2><button data-act="close" class="exit" aria-label="关闭">×</button></div>` +
      e;
    y.open || y.showModal();
    y.scrollTop = 0;
  }
  function S() {
    I();
    y.close();
  }
  let ht;
  function Rt(t) {
    clearTimeout(ht);
    const e = select("#toast");
    e.textContent = t;
    e.classList.add("show");
    ht = setTimeout(() => e.classList.remove("show"), 1900);
  }
  function at(t) {
    const e = t
      .map((r) => (r === 1 ? "1" : "0"))
      .join("")
      .split("0")
      .filter(Boolean)
      .map((r) => r.length);
    return e.length ? e : [0];
  }
  let a,
    u,
    R,
    H,
    X,
    A,
    et,
    B,
    U,
    d,
    m,
    D = 1,
    f = null,
    P = -1,
    st = -1,
    z = [],
    O = [],
    ot = 0;
  function Dt(t) {
    return Q(a).map((e) => (t < a ? t * a + e : e * a + t - a));
  }
  function Ot() {
    return Array(a * a).fill(0);
  }
  function it() {
    g.at = u;
    g.grids[u] = d.join("");
    jt();
  }
  const ct = () => d.reduce((t, e) => t + (e === 1), 0),
    Tt = () => d.every((t, e) => (t === 1) == !!R[e]),
    At = () => Q(d.length).filter((t) => d[t] !== 0 && (d[t] === 1) != !!R[t]);
  function Z(t, e = false) {
    clearTimeout(ot);
    select("#sparks").replaceChildren();
    S();
    u = t;
    a = b[u].rows.length;
    et = b[u].rows.join("");
    R = Array.from(et, (n) => +(n !== "."));
    H = R.reduce((n, s) => n + s);
    X = Q(2 * a).map(Dt);
    A = X.map((n) => at(n.map((s) => R[s])));
    const r = g.grids[u];
    d = Ot();
    e ||
      (r && r.length === a * a && /^[012]+$/.test(r)
        ? (d = Array.from(r, Number))
        : u === 0 && d.splice(0, 8, 2, 1, 2, 1, 2, 1, 1, 1));
    f = null;
    st = -1;
    P = -1;
    z = [];
    O = [];
    m = Tt();
    J(1);
    it();
    Vt();
    V();
    lt();
  }
  function J(t) {
    D = t;
    for (const e of G(".tool")) e.setAttribute("aria-pressed", Number(e.dataset.val) === D);
  }
  function Vt() {
    const t = x.indexOf(a);
    select("#level").textContent = "第 " + C(u + 1) + " 关";
    select("#tag").className = "rank" + t;
    select("#tag").textContent = Lt[t];
    const e = Math.max(...A.map((s) => s.length)),
      r = a === 5 ? (e > 2 ? 1.93 : 1.46) : a === 8 ? (e > 3 ? 2.61 : 2.02) : e > 3 ? 2.86 : 2.19;
    h.style.setProperty("--n", a);
    h.style.setProperty("--edge", (100 * r) / (r + a) + "%");
    h.className = "n" + a;
    const n = (s) =>
      `<div class="cl ${s < a ? "row" : "col"} ${s % a === 4 && a === 10 ? "seam" : ""}" data-clue="${s}" aria-label="第${(s % a) + 1}${s < a ? "行" : "列"}，${A[s].join("，")}">${A[s].map((i) => "<b>" + i + "</b>").join("")}</div>`;
    h.innerHTML = `<div class="corner">${a}<span>×</span>${a}</div><div class="cols">${Q(a)
      .map((s) => n(a + s))
      .join(
        "",
      )}</div><div class="rows">${Q(a).map(n).join("")}</div><div id="matrix">${d.map((s, i) => '<div role="button" data-i="' + i + '" style="--paint:' + (wt[et[i]] || "transparent") + '"></div>').join("")}</div>`;
    B = G("#matrix>div");
    U = X.map((s, i) => select('[data-clue="' + i + '"]'));
  }
  function V() {
    h.classList.toggle("solved", m);
    d.forEach((e, r) => {
      B[r].className =
        "cell " +
        (e === 1 ? "ink" : e === 2 ? "x" : "") +
        (a === 10 && r % 10 === 4 ? " east" : "") +
        (a === 10 && Math.floor(r / 10) === 4 ? " south" : "");
      B[r].setAttribute(
        "aria-label",
        Math.floor(r / a) + 1 + "行" + ((r % a) + 1) + "列，" + ["未填", "已涂色", "已标空"][e],
      );
    });
    X.forEach((e, r) => {
      const n = e.map((i) => d[i]),
        s = at(n).join() === A[r].join() && (A[r][0] || !n.includes(0));
      U[r].classList.toggle("ready", !!s || m);
    });
    const t = ct();
    select("#collection").textContent = g.won.length + "/" + b.length;
    select("#amount").innerHTML = "<b>" + t + "</b> / " + H + " 格";
    select("#meter b").style.width = Math.min(100, (100 * t) / H) + "%";
    select("#meter").classList.toggle("over", t > H);
    select("#meter").setAttribute("aria-valuemax", H);
    select("#meter").setAttribute("aria-valuenow", Math.min(H, t));
    select('[data-act="undo"]').disabled = !z.length;
    select('[data-act="redo"]').disabled = !O.length;
    select("#controls").hidden = m;
    select("#after").hidden = !m;
    m &&
      (select("#after").innerHTML =
        `<h3>${E("star")} 已点亮 · ${b[u].name}</h3>${v("won", "查看作品", "mint")}<div class="twins">${v("restart", "再画一次")}${v("next", Ut(), "gold")}</div>`);
  }
  function M(t) {
    st = t;
    B.forEach((e, r) => {
      e.classList.toggle("aim", r === t);
      e.classList.toggle("track", t >= 0 && (r % a === t % a || Math.floor(r / a) === Math.floor(t / a)));
    });
    U.forEach((e, r) =>
      e.classList.toggle("watch", t >= 0 && (r === Math.floor(t / a) || r === (t % a) + a)),
    );
  }
  function $() {
    G("#board .warning,#board .hinted").forEach((t) => t.classList.remove("warning", "hinted"));
    h.classList.remove("pointing");
  }
  function L(t) {
    Ft.innerHTML = t;
  }
  function lt() {
    if (m) {
      L("太棒了！你画出了<b>" + b[u].name + "</b>，快去图鉴里看看吧！");
      return;
    }
    if (u === 0 && d.join("") === "2121211100000000000000000") {
      L("看<b>第 2 行</b>的数字 5，<br>要连续涂满 5 格哦！");
      return;
    }
    if (ct() >= H) {
      L("格子数量够啦，点一下<b>检查</b>，看看位置对不对。");
      return;
    }
    const t = X.findIndex((r, n) => A[n][0] === a && r.some((s) => d[s] !== 1));
    if (t >= 0) {
      L(
        "<b>第 " +
          ((t % a) + 1) +
          (t < a ? " 行" : " 列") +
          "</b>的数字是 " +
          a +
          "，这一" +
          (t < a ? "行" : "列") +
          "可以全部涂满。",
      );
      return;
    }
    if (u === 0 && !At().length && d.slice(5, 15).every((r) => r === 1) && d[21] === 0) {
      L("从上往下看，<b>第 2 列</b>要连续涂 4 格，最后一格可以标空。");
      return;
    }
    U.filter((r) => r.classList.contains("ready")).length > 0
      ? L("变绿的数字表示这一行或列已符合线索。再对照另一方向吧！")
      : L("同一行里有几个数字，就涂几组。两组之间<b>至少空一格</b>。");
  }
  const yt = new Map();
  function Kt(t, e) {
    const r = [t.length, ...e].join("/");
    let n = yt.get(r);
    if (!n) {
      n = [];
      for (let s = 0; s < 1 << t.length; s++) {
        const i = Q(t.length).map((o) => (s >> o) & 1);
        at(i).join() === e.join() && n.push(i);
      }
      yt.set(r, n);
    }
    return n.filter((s) => s.every((i, o) => !t[o] || i === (t[o] === 1 ? 1 : 0)));
  }
  function Zt() {
    const t = [];
    X.forEach((e, r) => {
      const n = e.map((p) => d[p]),
        s = A[r],
        i = Kt(n, s);
      if (!i.length) return;
      const o = n.filter((p) => p === 1).length,
        c = s.reduce((p, k) => p + k),
        j = s.length - 1 + c === a,
        w =
          c === a
            ? "整" + (r < a ? "行" : "列") + "都要涂满"
            : c
              ? o === c
                ? "已经涂够了 " + c + " 格"
                : j
                  ? "各组加上间隔刚好占满"
                  : i.length === 1
                    ? "只剩一种排法"
                    : "有 " + i.length + " 种排法"
              : "数字 0 表示全部留空";
      e.forEach((p, k) => {
        if (n[k] !== 0 || !i.every((Bt) => Bt[k] === i[0][k])) return;
        const gt = i[0][k] === 1,
          Xt = (gt ? 100 : 0) + (c === a ? 50 : j ? 30 : 0) - i.length;
        t.push({
          i: p,
          k: r,
          j: k,
          reason: w,
          score: Xt,
          fill: gt,
        });
      });
    });
    return t.sort((e, r) => r.score - e.score)[0];
  }
  function vt(t) {
    if (m) return;
    $();
    M(-1);
    const e = At();
    if (e.length) {
      const w = e[0];
      M(w);
      for (const p of e) B[p].classList.add("warning");
      L("红框里有 <b>" + e.length + " 格</b>需要修改。试着先擦掉，再核对行列数字。");
      T("oops");
      return;
    }
    if (!t) {
      L("现在涂的和标空的都对！<br>还需要涂 <b>" + (H - ct()) + " 格</b>，继续加油！");
      T("ok");
      return;
    }
    const r = Zt();
    if (!r) {
      L("看看还没变绿的线索，换个方向试一试。");
      return;
    }
    const { i: n, k: s, j: i, reason: o, fill: c } = r;
    M(n);
    B[n].classList.add("hinted");
    h.classList.add("pointing");
    U[s].classList.add("hinted");
    const j = "第 " + ((s % a) + 1) + (s < a ? " 行" : " 列");
    L(
      "<b>" +
        j +
        "</b>，" +
        o +
        "。" +
        (s < a ? "从左" : "从上") +
        "数第 " +
        (i + 1) +
        " 格" +
        (o.startsWith("有") ? "都" : "") +
        (c ? "要涂色。" : "要标空。"),
    );
    T("hint");
    J(c ? 1 : 2);
  }
  function dt(t, e) {
    if (m || f || t < 0 || t >= a * a) return;
    const r = d[t] === e ? 0 : e;
    f = {
      start: t,
      now: t,
      action: r,
      before: d.slice(),
      checked: U.filter((n) => n.classList.contains("ready")).length,
    };
    $();
    ft(t);
  }
  function ft(t) {
    if (!f || t < 0 || t >= d.length) return;
    const { start: e, action: r, before: n } = f;
    let s = (t % a) - (e % a),
      i = Math.floor(t / a) - Math.floor(e / a);
    const o = Math.abs(s) < Math.abs(i),
      c = o ? i : s,
      j = Math.sign(c) * (o ? a : 1);
    if (((t = e + Math.abs(c) * j), !(f.moved && f.now === t))) {
      f.now = t;
      f.moved = true;
      d = n.slice();
      for (let w = 0; w <= Math.abs(c); w++) {
        const p = e + w * j;
        (w === 0 || r === 0 || n[p] === 0) && (d[p] = r);
      }
      T(["erase", "fill", "mark"][r]);
      V();
      M(t);
    }
  }
  function F(t = false) {
    const e = f;
    if (e) {
      if (((f = null), t)) {
        d = e.before;
        V();
        M(-1);
        return;
      }
      e.before.join() !== d.join() && (z.push(e.before), z.length > 150 && z.shift(), (O = []));
      Ht(e.checked);
    }
  }
  function rt(t) {
    if (f || m) return;
    const e = t ? z : O,
      r = t ? O : z;
    e.length && (r.push(d), (d = e.pop()), $(), Ht());
  }
  function Ht(t = 1 / 0) {
    if ((M(-1), Tt())) {
      Yt();
      return;
    }
    V();
    it();
    lt();
    U.filter((e) => e.classList.contains("ready")).length > t && T("line");
  }
  function It() {
    if (kt()) return;
    const t = ["#5fe7bb", "#ffb947", "#ff647c", "#fff6a0", "#538dfb"],
      e = y.open ? select("#rain") : select("#sparks");
    e &&
      ((e.innerHTML = Q(38)
        .map(
          (r) => `<i style="left:${pt(100)}%;background:${t[r % 5]};animation-delay:${pt(45) / 100}s"></i>`,
        )
        .join("")),
      setTimeout(() => e.replaceChildren(), 2400));
  }
  function Yt() {
    m = true;
    g.won.includes(u) || g.won.push(u);
    V();
    it();
    lt();
    T("win");
    It();
    ot = setTimeout(
      () => {
        m && !y.open && q(u, true);
      },
      kt() ? 60 : 720,
    );
  }
  function Qt() {
    for (let t = 1; t <= b.length; t++) {
      const e = (u + t) % b.length;
      if (!g.won.includes(e)) return e;
    }
    return -1;
  }
  function Ut() {
    return Qt() < 0 ? "看图鉴" : "下一关";
  }
  function zt(t) {
    const e = select("#matrix").getBoundingClientRect(),
      r = Math.floor((a * (t.clientX - e.left)) / e.width),
      n = Math.floor((a * (t.clientY - e.top)) / e.height),
      s = (i) => Math.max(0, Math.min(i, a - 1));
    return s(n) * a + s(r);
  }
  function St(t) {
    const e = t < a,
      r = "第 " + ((t % a) + 1) + (e ? " 行" : " 列"),
      n = A[t],
      s =
        n[0] === 0
          ? "全部留空。"
          : n.length === 1
            ? "连续涂 " + n[0] + " 格。"
            : "依次涂 " + n.join("、") + " 格，各组之间至少空一格。";
    L("<b>" + r + "</b>，" + s);
    $();
    M(-1);
    for (const i of X[t]) B[i].classList.add("track");
    U[t].classList.add("watch");
  }
  h.addEventListener("pointerdown", (t) => {
    if (f || y.open || !t.isPrimary) return;
    if (m) {
      q(u);
      return;
    }
    const e = t.target.closest("[data-clue]");
    if (e) {
      St(Number(e.dataset.clue));
      T();
      return;
    }
    const r = t.target.closest("[data-i]");
    !r ||
      ![0, 2].includes(t.button) ||
      (t.preventDefault(),
      h.setPointerCapture(t.pointerId),
      dt(Number(r.dataset.i), t.button === 2 ? 2 : D),
      (f.pointer = t.pointerId));
  });
  h.addEventListener("contextmenu", (t) => t.preventDefault());
  h.addEventListener("pointermove", (t) => {
    if (!m) {
      if (f && f.pointer === t.pointerId) {
        ft(zt(t));
        return;
      }
      if (!f && t.pointerType === "mouse" && !select("#board .hinted")) {
        const e = t.target.closest("[data-i]");
        e && st !== Number(e.dataset.i) && M(Number(e.dataset.i));
      }
    }
  });
  h.addEventListener("pointerleave", () => {
    !f && !select("#board .hinted") && M(-1);
  });
  h.addEventListener("pointerup", (t) => {
    f?.pointer === t.pointerId && (ft(zt(t)), F());
  });
  for (const t of ["pointercancel", "lostpointercapture"])
    h.addEventListener(t, (e) => {
      f?.pointer === e.pointerId && F(true);
    });
  h.addEventListener("click", (t) => {
    if (t.detail === 0 && !m && !f) {
      const e = t.target.closest("[data-i]");
      e && (dt(Number(e.dataset.i), D), F());
    }
  });
  document.addEventListener("keydown", (t) => {
    if (y.open || f || m || t.altKey) return;
    const e = t.key.toLowerCase();
    if ((t.ctrlKey || t.metaKey) && ["z", "y"].includes(e)) {
      t.preventDefault();
      rt(e === "z" && !t.shiftKey);
      return;
    }
    if (t.ctrlKey || t.metaKey) return;
    if ("123".split("").includes(e)) {
      J(Number(e) % 3);
      return;
    }
    const r = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -a,
      ArrowDown: a,
    };
    if (r[t.key]) {
      t.preventDefault();
      h.focus({
        preventScroll: true,
      });
      const n = P < 0 ? 0 : P + r[t.key];
      n >= 0 && n < a * a && (P = n);
      M(P);
    } else
      (document.activeElement === h || document.activeElement === document.body) &&
        [" ", "Enter", "x", "Delete", "Backspace"].includes(t.key) &&
        !t.repeat &&
        (t.preventDefault(),
        P < 0 && (P = 0),
        dt(P, e === "x" ? 2 : e === "delete" || e === "backspace" ? 0 : D),
        F(),
        m || M(P));
  });
  window.addEventListener("blur", () => {
    f && F(true);
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (I(), Y.forEach((t) => t.pause()), f && F(true));
  });
  function ut(t, e, r = 200, n = 0) {
    const s = b[e].rows,
      i = s.length,
      o = Math.ceil(r / (i + n * 2));
    t.width = t.height = o * (i + n * 2);
    const c = t.getContext("2d");
    s.forEach((j, w) =>
      Array.from(j).forEach((p, k) => {
        p !== "." && ((c.fillStyle = wt[p]), c.fillRect((k + n) * o, (w + n) * o, o, o));
      }),
    );
  }
  function qt(t) {
    const e = document.createElement("canvas");
    ut(e, t, 1080, 1);
    const r = document.createElement("a");
    r.href = e.toDataURL("image/png");
    r.download = "数织像素画-" + C(t + 1) + "-" + b[t].name + ".png";
    document.body.appendChild(r);
    r.click();
    r.remove();
  }
  function N(t = false, e = x.indexOf(a)) {
    const r = Q(b.length).filter((o) => b[o].rows.length === x[e]),
      n = r.filter((o) => g.won.includes(o)).length,
      s = t ? "我的图鉴" : "选择关卡",
      i = r
        .map((o) => {
          const c = g.won.includes(o),
            j = o === u,
            w = g.grids[o]?.match(/[12]/) && !c,
            p = t && c,
            k = t
              ? c
                ? '<canvas data-pic="' + o + '"></canvas><small>' + b[o].name + "</small>"
                : E("lock") + "<small>第 " + C(o + 1) + " 关</small>"
              : C(o + 1) + (c ? E("star") : "");
          return `<button class="tile ${j ? "here" : ""} ${c ? "collected" : ""} ${w ? "begun" : ""}" data-act="${p ? "work" : "go"}" data-val="${o}" aria-label="第 ${o + 1} 关${c ? " 已通关 " + b[o].name : ""}">${k}</button>`;
        })
        .join("");
    W(
      E(t ? "album" : "flag") + s,
      `<div class="tabs">${x.map((o, c) => v(t ? "albumTab" : "levelTab", Lt[c] + " <strong>" + o + "×" + o + "</strong>", c === e ? "sky" : "", c)).join("")}</div>
 <div class="shelfLabel"><span>${t ? "点亮图案可保存，没点亮的点一下就去画" : "每一关都可以直接挑战"}</span><b>${E("star")} ${n} / ${r.length}</b></div>
 <div class="catalog ${t ? "pics" : ""}">${i}</div>
 <div class="foot">${nt ? "当前浏览器无法保存进度。" : t ? "共点亮 " + g.won.length + " 幅，作品保存在当前浏览器。" : "蓝点表示这关已经开始，进度自动保存。"}</div>`,
      "picker",
    );
    G("[data-pic]").forEach((o) => ut(o, Number(o.dataset.pic)));
  }
  function q(t, e = false, r = false) {
    const s = g.won.length === b.length && e ? "全部点亮！" : e ? "挑战成功！" : "像素图鉴",
      i = x.indexOf(b[t].rows.length);
    W(
      s,
      `<div id="rain"></div><div class="prize"><div class="stars">${E("star").repeat(3)}</div><div class="painting"><canvas id="art" aria-label="${b[t].name}"></canvas></div>
 <h3>${b[t].name}</h3>
 <p>第 ${C(t + 1)} 关 · 图鉴已点亮 ${g.won.length} / ${b.length}</p>
 <div class="twins">${v("export", "保存图片", "", t)}${r ? v("albumTab", "返回图鉴", "gold", i) : v("next", Ut() + E("next"), "gold")}</div>
 </div>`,
      "reward",
    );
    ut(select("#art"), t, 430);
    e && It();
  }
  function Gt() {
    W(
      "重新开始",
      `<p class="confirm">清空第 ${C(u + 1)} 关的格子，自己从头画一次？已经点亮的作品会留在图鉴里。</p>
 <div class="twins">${v("close", "取消")}${v("clear", "从头开始", "gold")}</div>`,
    );
  }
  function Wt(t) {
    const e = ["看数字，涂格子", "数字分组看", "留空可以打叉", "横竖一起看"],
      r = (i, o) =>
        '<div class="strip"><b>' +
        i +
        "</b>" +
        Array.from(
          o,
          (c) => '<span class="cell ' + (c === "1" ? "ink" : c === "2" ? "x" : "") + '"></span>',
        ).join("") +
        "</div>",
      n = [
        r("3", "01110"),
        r("1　2", "12011"),
        r("0", "22222"),
        '<div class="example"><b></b><b>1</b><b>3</b><b>1</b>' +
          ["212", "111", "212"]
            .map(
              (i, o) =>
                "<b>" +
                [1, 3, 1][o] +
                "</b>" +
                Array.from(i, (c) => '<span class="cell ' + (c === "1" ? "ink" : "x") + '"></span>').join(""),
            )
            .join("") +
          "</div>",
      ],
      s = [
        "按住格子横拖或竖拖，就能连续涂色。再点一次同色格可以擦掉。",
        "从左往右看行，从上往下看列。点击画板上的数字，可以查看对应线索。",
        "标空用来做记号。只要涂色全对，即使没打完叉也能通关。",
        "数字变绿表示这个方向符合线索。还不确定时，可以试试“提示”和“检查”。",
      ];
    W(
      E("help") + "玩法教学",
      `<div class="lesson"><h3>${e[t]}</h3>
 <div class="demo">${n[t]}</div>
 <p>${Ct[t]}</p>
 <p class="sub">${s[t]}</p>
 <div class="speak">${v("speak", E("sound") + "听讲解", "", t)}<b>${t + 1} / 4</b></div>
 <div class="twins">${t ? v("lesson", "上一步", "", t - 1) : v("close", "返回游戏")}${t === 3 ? v("close", "开始涂色", "mint") : v("lesson", "下一步", "gold", t + 1)}</div></div>`,
      "how",
    );
  }
  document.addEventListener("click", (t) => {
    const e = t.target.closest("[data-act]");
    if (!e || e.disabled || f) return;
    const r = e.dataset.act,
      n = Number(e.dataset.val || 0);
    if (r === "speak") {
      xt(n);
      return;
    }
    switch ((["hint", "check", "sound"].includes(r) || T(), r)) {
      case "album":
        N(true);
        break;
      case "albumTab":
        N(true, n);
        break;
      case "levels":
        N();
        break;
      case "levelTab":
        N(false, n);
        break;
      case "work":
        q(n, false, true);
        break;
      case "won":
        q(u);
        break;
      case "export":
        qt(n);
        break;
      case "go":
        u === n ? S() : Z(n);
        break;
      case "next": {
        const s = Qt();
        s === -1 ? N(true) : Z(s);
        break;
      }
      case "tool":
        J(n);
        break;
      case "check":
        vt(false);
        break;
      case "hint":
        vt(true);
        break;
      case "undo":
        rt(true);
        break;
      case "redo":
        rt(false);
        break;
      case "restart":
        Gt();
        break;
      case "clear":
        Z(u, true);
        break;
      case "close":
        S();
        break;
      case "lesson":
        Wt(n);
        break;
      case "sound":
        g.sound = !g.sound;
        jt();
        Y.forEach((s) => s.pause());
        T();
        Pt();
        Rt(g.sound ? "游戏音效已开启" : "音效已关闭，仍可点读教学");
        break;
    }
  });
  y.addEventListener("close", I);
  y.addEventListener("click", (t) => {
    const e = y.getBoundingClientRect();
    t.target === y &&
      (t.clientX < e.left || t.clientX > e.right || t.clientY < e.top || t.clientY > e.bottom) &&
      S();
  });
  Pt();
  Z(g.at);
})();
