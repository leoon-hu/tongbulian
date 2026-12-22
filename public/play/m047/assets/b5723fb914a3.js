"use strict";

(() => {
  const getById = (e) => document.getElementById(e),
    selectAll = (e) => document.querySelectorAll(e),
    Z = [
      {
        p: "给小赛车装上3个齿轮、2个螺母和4个螺栓。",
        h: "开始时每种零件各有 1 个。点加号添一个，点减号退一个。",
        ex: "3 ＋ 2 ＋ 4 ＝ 9，小赛车收到了 9 个零件。",
        goal: [3, 2, 4],
        init: [1, 1, 1],
        clip: "c54f5dcee37e",
      },
      {
        p: "这次只留1个齿轮，再配4个螺母、2个螺栓。",
        h: "看清目标数量。齿轮多了要用减号，螺母和螺栓不够就用加号。",
        ex: "齿轮退回 2 个，螺母添 3 个，螺栓添 1 个。",
        goal: [1, 4, 2],
        init: [3, 1, 1],
        clip: "22675c2fa6d2",
      },
      {
        p: "三个料箱里的零件要一样多，每箱都装3个。",
        h: "每个料箱的数字都要是 3。一个一个比，不用把所有箱子清空。",
        ex: "3 个 3 合起来是 9，一共装了 9 个零件。",
        goal: [3, 3, 3],
        init: [2, 4, 1],
        clip: "1f53dbf535c4",
      },
      {
        p: "齿轮装4个，螺母比齿轮少1个，螺栓比螺母少1个。",
        h: "从 4 开始，往回数两次，每次少 1。",
        ex: "从左到右依次是 4、3、2，数量一个比一个少 1。",
        goal: [4, 3, 2],
        init: [2, 2, 2],
        clip: "1323f81dc1aa",
      },
      {
        p: "这一批不需要齿轮。请装2个螺母和5个螺栓。",
        h: "一个也不需要时，计数器应该显示 0。",
        ex: "没有齿轮，用 0 表示。2 个螺母和 5 个螺栓共 7 个。",
        goal: [0, 2, 5],
        init: [2, 1, 3],
        clip: "43138fee452c",
      },
      {
        p: "齿轮装5个。螺母比齿轮少1个，螺栓比齿轮多1个。",
        h: "在 5 的前面和后面各找一个数。",
        ex: "比 5 少 1 是 4，比 5 多 1 是 6。",
        goal: [5, 4, 6],
        init: [4, 4, 4],
        clip: "4b8f1e3720f0",
      },
      {
        p: "风扇有前后两面，每面用2个齿轮。另备3个螺母和5个螺栓。",
        h: "两个面都需要齿轮。把前面和后面用的齿轮合起来。",
        ex: "2 ＋ 2 ＝ 4，要用 4 个齿轮。",
        goal: [4, 3, 5],
        init: [1, 2, 2],
        clip: "63f496a92854",
      },
      {
        p: "共需10个零件。齿轮要3个，螺栓要2个，其余都用螺母。",
        h: "从总数里去掉已知的两种零件。",
        ex: "10 − 3 − 2 ＝ 5，螺母一共要装 5 个。",
        goal: [3, 5, 2],
        init: [3, 1, 1],
        clip: "36fd9ee9cbbb",
      },
      {
        p: "齿轮要5个，螺母比齿轮多2个，螺栓比螺母少3个。",
        h: "从齿轮数开始，先加 2 得到螺母数，再减 3。",
        ex: "螺母有 5 ＋ 2 ＝ 7 个，螺栓有 7 − 3 ＝ 4 个。",
        goal: [5, 7, 4],
        init: [2, 4, 2],
        clip: "2f7f00da7343",
      },
      {
        p: "共装14个零件，螺母和螺栓各4个，剩下的装齿轮。",
        h: "“各 4 个”就是两种零件都要 4 个。",
        ex: "14 − 4 − 4 ＝ 6，需要 6 个齿轮。",
        goal: [6, 4, 4],
        init: [3, 3, 5],
        clip: "4a8c6f6c370b",
      },
      {
        p: "两个齿轮配6个螺母，螺栓数量等于前两种零件的总和。",
        h: "先装好前两箱，再把它们的数量相加。",
        ex: "2 ＋ 6 ＝ 8，螺栓要装 8 个。",
        goal: [2, 6, 8],
        init: [1, 4, 4],
        clip: "3e17e8f68e6c",
      },
      {
        p: "一共装17个零件，其中齿轮有4个，螺母比齿轮多3个，其余是螺栓。",
        h: "先算出螺母数，再用 17 连续减去齿轮数和螺母数。",
        ex: "螺母有 4 ＋ 3 ＝ 7 个，螺栓有 17 − 4 − 7 ＝ 6 个。",
        goal: [4, 7, 6],
        init: [2, 5, 4],
        clip: "e6d833ab7aa3",
      },
      {
        p: "做2节车厢，每节用1个齿轮、2个螺母、3个螺栓。请配齐两节的用量。",
        h: "每种零件的单节用量都要乘 2。",
        ex: "两节车厢要 1 × 2 ＝ 2 个齿轮、2 × 2 ＝ 4 个螺母、3 × 2 ＝ 6 个螺栓。",
        goal: [2, 4, 6],
        init: [1, 2, 3],
        clip: "a7aa72669b47",
      },
      {
        p: "火车头要3个齿轮。螺母数是齿轮的2倍，螺栓数是齿轮的3倍。",
        h: "两处说的倍数都以 3 个齿轮为基础。",
        ex: "3 × 2 ＝ 6 个螺母，3 × 3 ＝ 9 个螺栓。",
        goal: [3, 6, 9],
        init: [2, 3, 6],
        clip: "ffa23d473504",
      },
      {
        p: "把12个齿轮、9个螺母和15个螺栓平均分给3辆火车。请装出一辆的用量。",
        h: "每种总数都除以 3。",
        ex: "12 ÷ 3 ＝ 4，9 ÷ 3 ＝ 3，15 ÷ 3 ＝ 5。",
        goal: [4, 3, 5],
        init: [2, 2, 2],
        clip: "1241a84aea2a",
      },
      {
        p: "齿轮有6个，螺母数是齿轮的一半。每个螺母配2个螺栓。",
        h: "先用齿轮数除以 2，再用螺母数乘 2。",
        ex: "6 ÷ 2 ＝ 3 个螺母，3 × 2 ＝ 6 个螺栓。",
        goal: [6, 3, 6],
        init: [4, 4, 4],
        clip: "c345b4096af8",
      },
      {
        p: "要装4对齿轮，螺母有4个，每2个螺母配1个螺栓。",
        h: "一对就是 2 个，再看看 4 个螺母能分成几组。",
        ex: "4 × 2 ＝ 8 个齿轮，4 ÷ 2 ＝ 2 个螺栓。",
        goal: [8, 4, 2],
        init: [5, 2, 4],
        clip: "b49448fe08ee",
      },
      {
        p: "每节车厢要2个齿轮、3个螺母和1个螺栓。齿轮共用6个，配齐其余零件。",
        h: "先算出 6 个齿轮能做几节车厢，再按节数配料。",
        ex: "6 ÷ 2 ＝ 3 节。螺母要 3 × 3 ＝ 9 个，螺栓要 3 × 1 ＝ 3 个。",
        goal: [6, 9, 3],
        init: [5, 6, 1],
        clip: "82e3ed525980",
      },
      {
        p: "按齿轮、螺母、螺栓的顺序，数量依次多1个，三种合计15个。",
        h: "想象配好后，从最多的一箱取 1 个补给最少的一箱，三箱就一样多了。试试用总数除以 3。",
        ex: "中间数是 15 ÷ 3 ＝ 5，前一个是 4，后一个是 6。",
        goal: [4, 5, 6],
        init: [3, 3, 3],
        clip: "4b15abde122b",
      },
      {
        p: "齿轮和螺母共9个，齿轮数是螺母的2倍。另加4个螺栓。",
        h: "把螺母看成 1 份，齿轮是 2 份。两种一共有几份？",
        ex: "9 ÷ 3 ＝ 3 个螺母，3 × 2 ＝ 6 个齿轮。",
        goal: [6, 3, 4],
        init: [3, 3, 2],
        clip: "49bc5da0afbd",
      },
      {
        p: "齿轮和螺母共11个，齿轮比螺母多3个。再配3个螺栓。",
        h: "先去掉多出的 3 个，剩下的分成两份。",
        ex: "螺母有（11 − 3）÷ 2 ＝ 4 个，齿轮有 4 ＋ 3 ＝ 7 个。",
        goal: [7, 4, 3],
        init: [4, 4, 4],
        clip: "412a0e73600e",
      },
      {
        p: "齿轮和螺母共11个，螺母和螺栓共10个。已知齿轮有5个。",
        h: "两组总数里都有螺母。从有齿轮的那组开始算。",
        ex: "螺母有 11 − 5 ＝ 6 个，螺栓有 10 − 6 ＝ 4 个。",
        goal: [5, 6, 4],
        init: [3, 4, 5],
        clip: "41e1c3ba6a13",
      },
      {
        p: "共18个零件，螺栓有6个，螺母数是齿轮的2倍。",
        h: "先减去螺栓数，再把齿轮和螺母的总数分成 3 份。",
        ex: "齿轮有（18 − 6）÷ 3 ＝ 4 个，螺母有 4 × 2 ＝ 8 个。",
        goal: [4, 8, 6],
        init: [5, 5, 5],
        clip: "35abacf712d6",
      },
      {
        p: "齿轮与螺母共11个，螺母与螺栓共12个，三种零件一共18个。",
        h: "三种的总数减去其中两种的总数，就是第三种的数量。",
        ex: "18 − 12 ＝ 6 个齿轮，18 − 11 ＝ 7 个螺栓，11 − 6 ＝ 5 个螺母。",
        goal: [6, 5, 7],
        init: [4, 3, 5],
        clip: "562abdc62a02",
      },
      {
        p: "齿轮每个0.5元，要买1.5元的齿轮。另装4个螺母和2个螺栓。",
        h: "总价除以单价，就能得到数量。",
        ex: "1.5 ÷ 0.5 ＝ 3，能买 3 个齿轮。",
        goal: [3, 4, 2],
        init: [1, 2, 1],
        clip: "7f06248a34f2",
      },
      {
        p: "每个齿轮重0.2千克，齿轮共重1.2千克。再配5个螺母和3个螺栓。",
        h: "把 1.2 和 0.2 都扩大到原来的 10 倍，商不变。",
        ex: "1.2 ÷ 0.2 ＝ 12 ÷ 2 ＝ 6 个齿轮。",
        goal: [6, 5, 3],
        init: [4, 3, 4],
        clip: "726678673c3d",
      },
      {
        p: "齿轮装4个。螺母每个0.3元，共买1.8元。螺栓每个0.4元，共买2元。",
        h: "分别用两种零件的总价除以各自的单价。",
        ex: "1.8 ÷ 0.3 ＝ 6 个螺母，2 ÷ 0.4 ＝ 5 个螺栓。",
        goal: [4, 6, 5],
        init: [2, 4, 4],
        clip: "c9212135c579",
      },
      {
        p: "每个螺栓长1.5厘米，首尾相接长12厘米。另装5个齿轮和4个螺母。",
        h: "不重叠地接在一起，总长度除以每个的长度就是个数。",
        ex: "12 ÷ 1.5 ＝ 8，需要 8 个螺栓。",
        goal: [5, 4, 8],
        init: [3, 5, 5],
        clip: "d527e32e3b73",
      },
      {
        p: "3元正好买完齿轮和螺母。4个螺母共花1.2元，每个齿轮0.3元。另配3个螺栓。",
        h: "先从 3 元中扣除螺母的总价，剩下的钱全部买齿轮。",
        ex: "3 − 1.2 ＝ 1.8 元，1.8 ÷ 0.3 ＝ 6 个齿轮。",
        goal: [6, 4, 3],
        init: [4, 2, 4],
        clip: "c0e9a7806cb3",
      },
      {
        p: "每个齿轮0.6元，每个螺母0.2元，每个螺栓0.1元。装4个齿轮、5个螺母，再配螺栓，正好4元。",
        h: "先求齿轮和螺母的合计价格，剩下的钱除以螺栓单价。",
        ex: "4 − 4 × 0.6 − 5 × 0.2 ＝ 0.6 元。0.6 ÷ 0.1 ＝ 6 个螺栓。",
        goal: [4, 5, 6],
        init: [2, 4, 4],
        clip: "3fd6b72d3611",
      },
      {
        p: "总共12个零件，齿轮占1/3，螺母占1/6，其余是螺栓。",
        h: "总数乘对应分数，先求两种零件的个数。",
        ex: "12 × 1/3 ＝ 4 个齿轮，12 × 1/6 ＝ 2 个螺母，还剩 6 个螺栓。",
        goal: [4, 2, 6],
        init: [2, 2, 3],
        clip: "e4b2112fa80f",
      },
      {
        p: "齿轮、螺母和螺栓的数量比是1∶2∶3，一共18个零件。",
        h: "三种零件一共有 1 ＋ 2 ＋ 3 份。先算每份是多少。",
        ex: "18 ÷ 6 ＝ 3，每份 3 个。三种零件分别是 3 个、6 个和 9 个。",
        goal: [3, 6, 9],
        init: [2, 5, 6],
        clip: "bca77b695fdd",
      },
      {
        p: "螺母有4个，是齿轮数的2/3。螺栓数是齿轮数的5/6。",
        h: "螺母数除以 2/3 得到齿轮数。再用齿轮数乘 5/6。",
        ex: "齿轮有 4 ÷（2/3） ＝ 6 个，螺栓有 6 × 5/6 ＝ 5 个。",
        goal: [6, 4, 5],
        init: [4, 3, 3],
        clip: "fdae7fc48e7e",
      },
      {
        p: "齿轮有5个，占总数的1/3。螺母占总数的1/5，剩下的都是螺栓。",
        h: "先根据齿轮求总数。注意螺母占的是全部零件的五分之一。",
        ex: "5 ÷（1/3） ＝ 15 个。螺母有 15 × 1/5 ＝ 3 个，螺栓有 15 − 5 − 3 ＝ 7 个。",
        goal: [5, 3, 7],
        init: [3, 4, 4],
        clip: "f4d1dd9d8a59",
      },
      {
        p: "齿轮与螺母的数量比为4∶3，螺母与螺栓的数量比为3∶2。螺母有6个。",
        h: "两组比里的螺母都占 3 份。用 6 除以 3 求出每份是多少。",
        ex: "6 ÷ 3 ＝ 2，每份 2 个。齿轮有 4 × 2 ＝ 8 个，螺栓有 2 × 2 ＝ 4 个。",
        goal: [8, 6, 4],
        init: [5, 3, 6],
        clip: "f599aeeb1eea",
      },
      {
        p: "火箭共需20个零件。齿轮占总数的30%，剩下的按5∶9分给螺母和螺栓。",
        h: "先算 20 的 30% 是多少。剩余零件才是按比分配的总数。",
        ex: "20 × 30% ＝ 6 个齿轮。剩 14 个，每份 1 个，配 5 个螺母和 9 个螺栓。",
        goal: [6, 5, 9],
        init: [3, 4, 6],
        clip: "a4d6883d4b0d",
      },
    ],
    oe = {
      part0: "art/32088a449804.webp",
      part1: "art/07a8e527fd21.webp",
      part2: "art/d5407867eb2e.webp",
      toy0: "art/1c23640d8769.webp",
      toy1: "art/a1c616da1f6b.webp",
      toy2: "art/7e8f208ff09d.webp",
      toy3: "art/7943a418ed79.webp",
      toy4: "art/833f4fcbd38e.webp",
      toy5: "art/a68cc621a7b7.webp",
    },
    ie = {
      c54f5dcee37e: "audio/5a9b013a7f90.mp3",
      "22675c2fa6d2": "audio/94877870d185.mp3",
      "1f53dbf535c4": "audio/38efad48ef01.mp3",
      "1323f81dc1aa": "audio/13df85b129a0.mp3",
      "43138fee452c": "audio/b582253d7859.mp3",
      "4b8f1e3720f0": "audio/f218f308bfd8.mp3",
      "63f496a92854": "audio/e1aad4a2339b.mp3",
      "36fd9ee9cbbb": "audio/250a4247f7d7.mp3",
      "2f7f00da7343": "audio/ba1b7c8dfb9c.mp3",
      "4a8c6f6c370b": "audio/8c9a4d12070b.mp3",
      "3e17e8f68e6c": "audio/33532393cf76.mp3",
      e6d833ab7aa3: "audio/ba8a85cda7f0.mp3",
      a7aa72669b47: "audio/daa6bd49772c.mp3",
      ffa23d473504: "audio/df17e2a6df93.mp3",
      "1241a84aea2a": "audio/886bdaecdfde.mp3",
      c345b4096af8: "audio/3b4be671e3f0.mp3",
      b49448fe08ee: "audio/5420a6738f04.mp3",
      "82e3ed525980": "audio/06c5089bcd86.mp3",
      "4b15abde122b": "audio/1b0c7e730d52.mp3",
      "49bc5da0afbd": "audio/8c32f333f072.mp3",
      "412a0e73600e": "audio/1f94b8808b41.mp3",
      "41e1c3ba6a13": "audio/3e2ce27ea701.mp3",
      "35abacf712d6": "audio/b2b17028f81d.mp3",
      "562abdc62a02": "audio/7cc87df2591c.mp3",
      "7f06248a34f2": "audio/2c4795202d94.mp3",
      "726678673c3d": "audio/306aaab02035.mp3",
      c9212135c579: "audio/f62d1f58b3d1.mp3",
      d527e32e3b73: "audio/d86315e422d3.mp3",
      c0e9a7806cb3: "audio/7019543c290f.mp3",
      "3fd6b72d3611": "audio/e3eeba2fb375.mp3",
      e4b2112fa80f: "audio/ef4ef784993f.mp3",
      bca77b695fdd: "audio/1c665574b797.mp3",
      fdae7fc48e7e: "audio/d5856409fb85.mp3",
      f4d1dd9d8a59: "audio/2276a978d3d5.mp3",
      f599aeeb1eea: "audio/333ad3c1e5e0.mp3",
      a4d6883d4b0d: "audio/cd3b67a62e91.mp3",
    };
  function O(e) {
    return "./" + e;
  }
  const j = ["齿轮", "螺母", "螺栓"],
    v = ["小赛车", "小风扇", "小火车", "双翼飞机", "旋转木马", "探险火箭"],
    ce = ["点数与比较", "加减法", "乘除与倍数", "数量推理", "小数与计量", "分数与比"],
    de = {
      shop: '<path d="M2 21V9l7 4V9l7 4V4h4l2 17ZM6 17h1m4 0h1m4 0h1"/>',
      cup: '<path d="M6 3h12v3q0 9-6 9T6 6ZM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 3v5m-5 1h10"/>',
      mute: '<path d="M2 9h4l5-4v14l-5-4H2ZM16 9l6 6m-6 0 6-6"/>',
      sound: '<path d="M2 9h4l5-4v14l-5-4H2Z" fill="currentColor"/><path d="M15 8q4 4 0 8M18 5q7 7 0 14"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2.5" fill="currentColor"/>',
      reset: '<path d="M4 4v6h6M4 10a8 8 0 1 1 .35 6"/>',
      van: '<path d="M2 11v6h3m5 0h5V5H2v2m13 2h4l3 4v4h-2m-5 0h1M1 9h5m-5 3h3"/><circle cx="7.5" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/>',
      idea: '<path d="M9 17q0-1-2-3a7 7 0 1 1 10 0q-2 2-2 3z" fill="#ffe56b"/><path d="M10 21h4M12 17v-6m-2-1 2 2 2-2"/>',
      plus: '<path d="M5 12h14M12 5v14" stroke-width="3.5"/>',
      minus: '<path d="M5 12h14" stroke-width="3.5"/>',
      close: '<path d="m6 6 12 12m-12 0 12-12" stroke-width="3"/>',
      yes: '<path d="m4 12 5 5L20 6" stroke-width="3"/>',
      go: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      right: '<path d="m9 5 7 7-7 7"/>',
      list: '<path d="M4 4h16v16H4zM8 8h8m-8 4h8m-8 4h4"/>',
      tool: '<path d="M14 10l-9 9a2 2 0 0 0 3 3l9-9a6 6 0 0 0 6-7l-4 4-4-4 4-4a6 6 0 0 0-7 7z"/>',
      star: '<path stroke-width="1.5" fill="currentColor" d="m12 2 3.1 6.2 7 1-5 4.9 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5-4.9 7-1Z"/>',
    },
    i = (e) =>
      `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${de[e]}</svg>`,
    F = (e) => `<img alt="" draggable="false" src="${O(oe[e])}">`,
    C = (e) => F("toy" + e);
  selectAll("[data-icon]").forEach((e) => (e.outerHTML = i(e.dataset.icon)));
  const $ = "toy-works-v1",
    E = Z.map((e, t) => t),
    h = (e) => E.slice(6 * e, 6 * e + 6),
    re = () => ({
      active: 0,
      sound: true,
      last: v.map((e, t) => t * 6),
      rows: Z.map((e) => ({
        n: [...e.init],
        done: false,
        review: false,
        attempt: 0,
      })),
    });
  let d = re();
  try {
    const e = JSON.parse(localStorage.getItem($));
    e &&
      E.includes(e.active) &&
      e.rows.length === 36 &&
      e.last.every((t, a) => h(a).includes(t)) &&
      e.rows.every((t) => t.n.length === 3 && t.n.every((a) => Number.isInteger(a) && a >= 0 && a <= 9)) &&
      (d = e);
  } catch {}
  const x = () => {
      try {
        localStorage.setItem($, JSON.stringify(d));
      } catch {}
    },
    w = () => d.active,
    k = () => Math.floor(w() / 6),
    o = () => d.rows[w()],
    r = () => Z[w()],
    l = (e) => d.rows[e].done,
    P = (e) => h(e).filter(l).length,
    T = (e) => P(e) === 6,
    W = () => E.filter((e) => d.rows[e].review),
    D = () => v.filter((e, t) => T(t)).length;
  let A = "",
    f = false,
    L,
    p = null,
    m,
    G,
    b = false,
    V = false,
    J = false;
  function K(e) {
    clearTimeout(G);
    getById("toast").textContent = e;
    getById("toast").hidden = false;
    G = setTimeout(() => (getById("toast").hidden = true), 1800);
  }
  function M(e) {
    !d.sound ||
      p ||
      (m && m.pause(),
      (m = new Audio(O("audio/fx/" + e + ".mp3"))),
      (m.volume = 0.62),
      m.play().catch(() => {}));
  }
  function U() {
    getById("sound").innerHTML = i(d.sound ? "sound" : "mute");
    getById("sound").setAttribute("aria-pressed", String(d.sound));
    getById("sound").title = d.sound ? "关闭音效" : "打开音效";
    getById("hear").innerHTML = i(p ? "stop" : "sound") + "<span>" + (p ? "停止" : "听单") + "</span>";
    getById("hear").setAttribute("aria-label", p ? "停止朗读" : "听订单");
    getById("hear").setAttribute("aria-pressed", String(!!p));
  }
  function g() {
    p && (p.pause(), (p = null));
    U();
  }
  getById("hear").onclick = () => {
    if (f) return;
    if (p) {
      g();
      return;
    }
    m && m.pause();
    const e = (p = new Audio(O(ie[r().clip])));
    U();
    e.onended = () => {
      p === e && g();
    };
    e.play().catch(() => {
      p === e && (g(), K("朗读未能播放，请再试一次"));
    });
  };
  getById("sound").onclick = () => {
    m && m.pause();
    d.sound = !d.sound;
    x();
    g();
    M("tap");
    K(d.sound ? "音效已开启" : "音效已关闭，仍可听订单");
  };
  document.addEventListener("visibilitychange", () => {
    document.hidden && (g(), m && m.pause());
  });
  function le(e) {
    return e.replace(
      /(\d+(?:[.∶/]\d+)*%?)(个(?:齿轮|螺母|螺栓)|节车厢|千克|厘米|元|个|辆|倍|对)?/g,
      (t, a, s) => "<span><b>" + a + "</b>" + (s || "") + "</span>",
    );
  }
  function fe() {
    getById("bins").innerHTML = j
      .map(
        (e, t) => `<section class="bin type${t}" id="bin${t}" aria-label="${e}料箱">
 <div class="label"><i></i><h2>${e}</h2><i></i></div>
 <button class="window" id="well${t}" aria-label="点按添加一个${e}"><span class="parts" id="parts${t}"></span></button>
 <div class="step"><button aria-label="减少一个${e}" id="minus${t}" class="minus">${i("minus")}</button><output id="number${t}" aria-label="${e}数量"></output><button class="plus" id="plus${t}" aria-label="添加一个${e}">${i("plus")}</button></div>
 <span id="signal${t}" class="signal"></span></section>`,
      )
      .join("");
    j.forEach((e, t) => {
      getById("well" + t).onclick = getById("plus" + t).onclick = () => Y(t, 1);
      getById("minus" + t).onclick = () => Y(t, -1);
    });
    getById("rollers").innerHTML = "<i></i>".repeat(15);
  }
  function _(e, t = false) {
    const a = o().n[e],
      s = getById("parts" + e);
    getById("number" + e).textContent = a;
    getById("minus" + e).disabled = a === 0 || f;
    getById("plus" + e).disabled = a === 9 || f;
    getById("well" + e).disabled = f;
    s.className = "parts n" + a;
    s.innerHTML = a
      ? Array.from(
          {
            length: a,
          },
          (c, S) => `<span class="${t && S === a - 1 ? "fall" : ""}">${F("part" + e)}</span>`,
        ).join("")
      : "<em>空箱</em>";
  }
  function pe(e) {
    const t = getById("bin" + e),
      a = getById("signal" + e),
      s = o().n[e] - r().goal[e];
    t.classList.toggle("ok", b && !s);
    t.classList.toggle("bad", b && !!s);
    a.innerHTML = b ? (s ? (s > 0 ? "多了" : "少了") : i("yes") + "正好") : "";
  }
  function I() {
    j.forEach((t, a) => pe(a));
    let e = b ? "看料箱上方的提示，调整后再出货。" : "";
    b && o().n.every((t, a) => r().goal[a] === t) && (e = "数量已配齐，可以出货啦！");
    getById("feedback").textContent = e;
  }
  function Y(e, t) {
    if (A || f) return;
    const a = o().n[e] + t;
    if (a > 9 || a < 0) {
      K("每箱可装 0 到 9 个");
      return;
    }
    o().n[e] = a;
    x();
    M(t > 0 ? "drop" : "undo");
    _(e, t > 0);
    b && I();
  }
  function Q() {
    const e = k(),
      t = w() % 6;
    getById("topic").innerHTML = v[e] + "车间" + i("right");
    getById("sequence").innerHTML =
      `<strong>${V ? "返工" : "订单"} ${t + 1}<small> / 6</small></strong><span class="dots">${h(e)
        .map((a) => `<i class="${a === w() ? "here" : l(a) ? "passed" : ""}"></i>`)
        .join("")}</span>`;
    getById("prompt").innerHTML = le(r().p);
    getById("prompt").className = r().p.length > 40 ? "long" : r().p.length > 28 ? "medium" : "";
    getById("product").innerHTML = C(e);
    getById("product").title = "查看" + v[e];
    getById("ship").disabled = false;
    getById("reset").disabled = false;
    getById("hint").disabled = false;
    U();
    j.forEach((a, s) => _(s));
    I();
  }
  function y(e, t = false, a = false) {
    f ||
      (g(),
      X(),
      (d.active = e),
      (d.last[k()] = e),
      (t || (o().done && o().n.every((s, c) => s === r().goal[c]))) &&
        ((o().n = [...r().init]), (o().attempt = 0)),
      (V = a),
      (b = false),
      x(),
      Q(),
      window.scrollTo(0, 0));
  }
  getById("reset").onclick = () => {
    f || ((o().n = [...r().init]), (b = false), x(), Q(), M("undo"));
  };
  function ue() {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      for (let e = 0; e < 22; e++) {
        const t = document.createElement("i"),
          a = (e * Math.PI) / 11;
        t.innerHTML = i("star");
        t.style.cssText =
          "--dx:" +
          Math.cos(a) * (20 + 12 * Math.random()) +
          "vmin;--dy:" +
          Math.sin(a) * (20 + 12 * Math.random()) +
          "vmin;animation-delay:" +
          Math.random() * 0.12 +
          "s";
        getById("confetti").append(t);
        setTimeout(() => t.remove(), 1350);
      }
  }
  function ee() {
    if (A || f) return;
    if ((g(), !o().n.every((s, c) => s === r().goal[c]))) {
      o().review = true;
      o().attempt++;
      x();
      b = true;
      I();
      M("retry");
      document.querySelectorAll(".bad").forEach((s) => {
        s.animate &&
          !matchMedia("(prefers-reduced-motion:reduce)").matches &&
          s.animate(
            [
              {
                transform: "translateX(-4px)",
              },
              {
                transform: "translateX(3px)",
              },
              {
                transform: "translateX(0)",
              },
            ],
            {
              duration: 270,
            },
          );
      });
      return;
    }
    const e = k(),
      t = !T(e);
    f = true;
    b = false;
    I();
    o().done = true;
    o().attempt || (o().review = false);
    J = t && T(e);
    x();
    M("ship");
    getById("ship").disabled = getById("reset").disabled = getById("hint").disabled = true;
    getById("factory").classList.add("sending");
    const a = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(
      () => {
        f = false;
        getById("factory").classList.remove("sending");
        me();
        ue();
        J && M("win");
      },
      a ? 190 : 940,
    );
  }
  getById("ship").onclick = ee;
  function N(e, t, a = "go", s = "go") {
    return `<button id="${e}" class="${s}">${t} ${i(a)}</button>`;
  }
  function me() {
    const e = k(),
      t = P(e),
      a = w(),
      s = h(e).filter((u) => !l(u)),
      c = W().filter((u) => u !== a),
      S = s.find((u) => u > a) ?? s[0],
      ae = J ? (D() === 6 ? "六种玩具全部完工！" : v[e] + "完工啦！") : "出货成功！",
      ne = V
        ? c.length
          ? "下一张返工单"
          : "返回订单册"
        : S != null
          ? "下一张订单"
          : D() === 6
            ? "查看成品柜"
            : "前往下一车间";
    H(
      "success",
      ae,
      `<div class="reveal">${C(e)}</div>
 <div class="doneText">${v[e]}车间 · 完成 ${t} / 6</div>
 <div class="lights">${h(e)
   .map((u) => '<i class="' + (l(u) ? "lit" : "") + '"></i>')
   .join("")}</div>
 <p class="explain">${r().ex}</p>
 ${N("next", ne)}
 <button id="redo" class="textBtn">${i("reset")}再做一次</button>`,
    );
    getById("next").onclick = () => {
      if ((M("tap"), V)) {
        c.length ? y(c[0], true, true) : B(e);
        return;
      }
      if (S != null) {
        y(S);
        return;
      }
      if (D() === 6) {
        te();
        return;
      }
      for (let u = 1; u <= 6; u++) {
        const R = (e + u) % 6;
        if (!T(R)) {
          y(h(R).find((se) => !l(se)));
          return;
        }
      }
    };
    getById("redo").onclick = () => y(a, true, V);
  }
  function H(e, t, a) {
    if (f) return;
    g();
    A || (L = document.activeElement);
    A = e;
    getById("cover").hidden = false;
    getById("factory").inert = true;
    document.body.classList.add("open");
    const s = getById("modal");
    s.className = e;
    s.innerHTML = `<div class="head"><h2 id="caption">${t}</h2><button id="close" aria-label="关闭">${i("close")}</button></div>${a}`;
    getById("close").onclick = X;
    s.scrollTop = 0;
    s.focus({
      preventScroll: true,
    });
    e !== "success" && M(e === "hint" ? "hint" : "tap");
  }
  function X() {
    A &&
      ((A = ""),
      (getById("cover").hidden = true),
      (getById("factory").inert = false),
      document.body.classList.remove("open"),
      getById("ship").disabled && !f && ((o().n = [...r().init]), (o().attempt = 0), x(), Q()),
      L != null &&
        L.isConnected &&
        L.focus({
          preventScroll: true,
        }));
  }
  function B(e) {
    if (f) return;
    const t = v
        .map(
          (s, c) => `<button class="line ${e === c ? "selected" : ""}" data-work="${c}">
 <span class="thumb">${C(c)}</span><span class="naming"><b>${s}</b><small>${ce[c]}</small></span>
 <strong>${T(c) ? i("yes") : P(c) + "/6"}</strong></button>`,
        )
        .join(""),
      a = h(e)
        .map(
          (s) =>
            `<button class="ticket ${l(s) ? "checked" : ""} ${s === w() ? "current" : ""}" data-ord="${s}" aria-label="订单 ${(s % 6) + 1} ${l(s) ? "已完成" : "待完成"}">${(s % 6) + 1}${l(s) ? i("yes") : ""}</button>`,
        )
        .join("");
    H(
      "pick",
      i("shop") + " 车间订单册",
      `<div class="lines">${t}</div><h3>${v[e]}车间 · 选择订单</h3><div class="tickets">${a}</div>
 <div class="buttons">${N("repeatList", "返工单 " + W().length, "tool", "tool") + N("enter", "进入车间")}</div>`,
    );
    selectAll("[data-work]").forEach((s) => (s.onclick = () => B(+s.dataset.work)));
    selectAll("[data-ord]").forEach((s) => (s.onclick = () => y(+s.dataset.ord, l(+s.dataset.ord))));
    getById("repeatList").onclick = he;
    getById("enter").onclick = () => {
      const s = d.last[e];
      y(l(s) ? (h(e).find((c) => !l(c)) ?? h(e)[0]) : s);
    };
  }
  function he() {
    const e = W(),
      t = e
        .map(
          (a) =>
            `<button data-review="${a}"><span>${C(Math.floor(a / 6))}</span><b>${v[Math.floor(a / 6)]} · 订单 ${(a % 6) + 1}</b>${i("right")}</button>`,
        )
        .join("");
    H(
      "review",
      i("tool") + " 返工单",
      `<p>${e.length ? "这些订单需要再练习。第一次检查就通过，订单就会从这里移除。" : "暂时没有返工单。第一次没配对的订单会收在这里。"}</p>
 <div class="redoList">${t}</div>${N("book", "返回订单册", "list", "tool")}`,
    );
    getById("book").onclick = () => B(k());
    selectAll("[data-review]").forEach((a) => (a.onclick = () => y(+a.dataset.review, true, true)));
  }
  function te() {
    const e = v
      .map(
        (t, a) =>
          `<button class="prize ${T(a) ? "complete" : ""}" data-toy="${a}"><div>${C(a)}</div><b>${t}</b><span>${T(a) ? i("yes") + " 已完工" : P(a) + " / 6"}</span></button>`,
      )
      .join("");
    H(
      "shelf",
      i("cup") + " 成品柜",
      `<p>已集齐 ${D()} / 6 种玩具 · 完成 ${E.filter(l).length} / 36 张订单</p><div class="prizes">${e}</div><p class="mini">完成一个车间的 6 张订单，点亮一件玩具。</p>${N("more", "查看车间订单", "list")}`,
    );
    selectAll("[data-toy]").forEach((t) => (t.onclick = () => B(+t.dataset.toy)));
    getById("more").onclick = () => B(k());
  }
  function be() {
    if (!f) {
      if (o().attempt > 1)
        H(
          "hint",
          i("idea") + " 配料提示",
          `<p class="explain">${r().h}</p><div class="solve">${r().ex}</div>${N("try", "再试一次", "yes")}`,
        );
      else {
        const e = j.map((t, a) => `<span>${F("part" + a)}${t} × ${o().n[a]}</span>`).join("");
        H(
          "hint",
          i("idea") + " 配料提示",
          `<div class="levels">${e}</div><p class="explain">${r().h}</p><p class="mini">订单说的是最终数量。点零件或加号增加，点减号取出，每箱最多装 9 个。</p>${N("try", "我来试试", "yes")}`,
        );
      }
      getById("try").onclick = X;
    }
  }
  getById("shops").onclick = getById("sequence").onclick = getById("topic").onclick = () => B(k());
  getById("shelf").onclick = getById("product").onclick = te;
  getById("hint").onclick = be;
  getById("cover").onclick = (e) => {
    e.target === getById("cover") && X();
  };
  document.addEventListener("keydown", (e) => {
    if (A) {
      if ((e.key === "Escape" && X(), e.key === "Tab")) {
        const t = selectAll("#modal button"),
          a = t[0],
          s = t[t.length - 1];
        e.shiftKey && (document.activeElement === a || document.activeElement === getById("modal"))
          ? (e.preventDefault(), s.focus())
          : !e.shiftKey && document.activeElement === s && (e.preventDefault(), a.focus());
      }
      return;
    }
    f ||
      e.repeat ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      (e.code.startsWith("Digit") && [1, 2, 3].includes(+e.code[5]) && Y(+e.code[5] - 1, e.shiftKey ? -1 : 1),
      e.key === "Enter" && document.activeElement.tagName !== "BUTTON" && ee());
  });
  fe();
  let q = w();
  l(q) &&
    o().n.every((e, t) => e === r().goal[t]) &&
    (q = h(k()).find((e) => !l(e)) ?? E.find((e) => !l(e)) ?? q);
  y(q);
})();
