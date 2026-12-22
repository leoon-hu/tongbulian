(() => {
  const he = `<svg class="brand-art" viewBox="0 0 104 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<g stroke-linecap="round" stroke-linejoin="round">
<path fill="white" stroke="white" stroke-width="8" d="M19 23Q18 13 29 13Q35 1 47 6Q59 2 61 16L87 19Q99 21 96 33L92 36V60Q100 68 89 72Q83 93 65 90Q58 90 52 84Q43 91 34 85Q24 94 14 83L6 82Q3 76 10 68Q4 62 12 57V47Q12 42 19 39L19 35Q10 31 19 23Z"/>
<path fill="#c2edff" stroke="#4a839c" stroke-width="3.2" d="M27 31C18 28 18 14 29 14C31 6 40 4 46 9C52 4 61 9 59 16C58 22 53 23 48 21Q43 27 36 24Q34 30 27 31Z"/>
<path fill="#f4fdff" d="M24 22Q24 16 32 17Q33 8 44 11Q36 12 36 20Q28 18 24 22Z"/>
<g stroke="#194f55" stroke-width="3.8">
<path fill="#168878" d="M20 46L18 31H33L32 46Z"/>
<rect x="14" y="24" width="23" height="10" rx="4.5" fill="#ffc744"/>
<path d="M20 27H29" stroke="#fff3a4" stroke-width="2.5"/>
<path fill="#ffbf3b" d="M40 44V38A6.6 6.6 0 0 1 53 38V44"/>
<path fill="#1fc4a6" d="M53 28H90V65H53Z"/>
<path fill="#079888" stroke="none" d="M82 31H88V61H55V56H80Q82 56 82 53Z"/>
<path fill="#ff6561" d="M48 29Q50 19 63 19H83Q93 19 96 29Q97 33 92 33H52Q47 33 48 29Z"/>
<path stroke="#ffaea2" stroke-width="3.5" d="M55 25Q57 23 65 23H81"/>
<rect x="61" y="38" width="20.5" height="17" rx="5" fill="#fff4bb" stroke-width="3.4"/>
<path fill="#89dcea" stroke="none" d="M63 49L75 40H77Q80 40 79.5 45L69 53H66Q63 53 63 49Z"/>
<path fill="#23c8a8" d="M13 62V50Q13 40 24 40H55V62Z"/>
<path stroke="none" fill="#049181" d="M15 54Q34 58 53 51V60H15Z"/>
<path d="M34 45H47" stroke="#91f1d4" stroke-width="3.5"/>
<path d="M30 40Q25 49 29 61" fill="none" stroke-width="3.5"/>
<circle cx="15" cy="51" r="7.7" fill="#ffca43" stroke-width="3.3"/>
<circle cx="13" cy="49" r="2.6" stroke="none" fill="#fffadc"/>
<path fill="#ff7e58" d="M14 65L6 77Q5 80 9 80H24L25 65Z"/>
<rect x="9" y="60" width="85" height="10.5" rx="4.7" fill="#ffbf35"/>
<path d="M15 64H47" stroke="#fff3a1" stroke-width="2.4"/>
<g fill="#ff6361">
<circle cx="25" cy="76" r="10.2"/>
<circle cx="46" cy="76" r="10.2"/>
<circle cx="72" cy="72" r="15.6"/>
</g>
<path d="M62 70Q64 62 72 62" fill="none" stroke="#ffb498" stroke-width="3"/>
<g fill="#fff0ae" stroke-width="2.3">
<circle cx="25" cy="76" r="4.1"/><circle cx="46" cy="76" r="4.1"/><circle cx="72" cy="72" r="6.9"/>
</g>
<circle cx="72" cy="72" r="2.5" fill="#24645d" stroke="none"/>
</g></g></svg>`,
    pe = {
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9.3 9a2.8 2.8 0 1 1 4.2 2.5Q12 12.3 12 14M12 17h.01",
      sound: "M3 9h4l5-4.5v15L7 15H3zM16 8.5q3 3.5 0 7M19 5.5q6 6.5 0 13",
      mute: "M3 9h4l5-4.5v15L7 15H3zM16 9.5l5 5m0-5-5 5",
      stop: "M7 4h10q3 0 3 3v10q0 3-3 3H7q-3 0-3-3V7q0-3 3-3Z",
      ticket:
        "M4 5h16q2 0 2 2v2a3 3 0 0 0 0 6v2q0 2-2 2H4q-2 0-2-2v-2a3 3 0 0 0 0-6V7q0-2 2-2ZM15 5v2m0 4v2m0 4v2M8 10h3m-3 4h2",
      train:
        "M9 3h6q4 0 4 4v8q0 3-3 3H8q-3 0-3-3V7q0-4 4-4ZM5 11h14M12 3v8M8.5 14.5h.1m6.8 0h.1M8 18l-3 3m11-3 3 3",
      move: "M3 8h17l-5-5M21 16H4l5 5",
      pin: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
      count: "M4 5.5h.5m4.5 0h5M4 12h.5M9 12h8M4 18.5h.5m4.5 0h11",
      calc: "M7 2.5h10q3 0 3 3v13q0 3-3 3H7q-3 0-3-3v-13q0-3 3-3ZM8 7.5h8m-8 5h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1",
      free: "M3 18 16 5l3 3L6 21Zm9-9 3 3M6 3v4M4 5h4M18 15v6m-3-3h6",
      down: "M5 9l7 7 7-7",
      next: "M4 12h16M13 5l7 7-7 7",
      left: "M15 5l-7 7 7 7",
      right: "M9 5l7 7-7 7",
      check: "M4 12.5 9 18 20 6",
      close: "M5.5 5.5l13 13m0-13-13 13",
      undo: "M8 4 3 9l5 5M4 9h11a6 6 0 0 1 0 12h-4",
      redo: "M16 4l5 5-5 5M20 9H9a6 6 0 0 0 0 12h4",
      bulb: "M9 17q0-2-1.5-3.4A6.7 6.7 0 1 1 16.5 13.6Q15 15 15 17ZM10 21h4M10 9l2 2 2-2m-2 2v5",
      hand: "M7.5 10V6a2 2 0 0 1 4 0v6-2a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v4q0 5-5 5h-3q-2.5 0-4-2L3 14q-1-3 2-3l2.5 2.5ZM3.5 6H2m3-3L4 2m10 1 1-1",
      shuffle: "M3 6h2q3 0 7 6t7 6h2M3 18h2q2 0 4-2.6M15 8.6Q17 6 19 6h2M18 3l3 3-3 3m0 6 3 3-3 3",
      plus: "M4 12h16M12 4v16",
      minus: "M4 12h16",
      crown: "M2 6l5.5 4L12 3l4.5 7L22 6l-2 11H4ZM5 21h14",
      flag: "M4 22V5q4-4 8-1t8 0v11q-4 3-8 0t-8 1",
      play: "M6 4.5Q6 2 8.3 3.5l12 7Q22 12 20.3 13.5l-12 7Q6 22 6 19.5Z",
      heart: "M12 21Q2 14 2 9a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3q0 5-10 12Z",
    };
  function h(e) {
    const t =
      e === "star"
        ? '<path d="M10.6 3.2q1.4-2.6 2.8 0l2.2 4.6 5.1.8q2.8.4.8 2.4l-3.8 3.7.9 5q.5 2.8-2.1 1.5L12 18.8l-4.5 2.4q-2.6 1.3-2.1-1.5l.9-5L2.5 11q-2-2 .8-2.4l5.1-.8Z" stroke="#ed8a12" stroke-width="1.7" fill="#ffcd34"/><path d="m6 11 4.3-.8L12 6.5" stroke="#fff3a5" stroke-width="1.9"/>'
        : '<path d="' + (pe[e] || "") + '"/>';
    return (
      '<svg class="ico ' +
      e +
      '" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      t +
      "</svg>"
    );
  }
  const select = (e) => document.querySelector(e),
    T = (e) => Array.from(document.querySelectorAll(e)),
    $ = null,
    L = (e) => ($ ? $[e] : e),
    me = [
      {
        kind: "move",
        start: [0, 1, 2, 3, 4],
        answer: [0, 3, 1, 2, 4],
        text: "把小兔移到从左数第 2 位。",
        hint: "先点小兔，再点标着 2 的位置。其他乘客会顺次挪动。",
        why: "小兔从左数第 2，从右数第 4。",
        a: 3,
        b: 1,
        method: "left",
        focus: [3],
      },
      {
        kind: "swap",
        start: [3, 4, 2, 1, 0],
        answer: [3, 1, 2, 4, 0],
        text: "让小猫和小鸭交换位置。",
        hint: "先点小猫，再点小鸭。只有它们两个换位置。",
        why: "从左数，小猫在第 4 位，小鸭在第 2 位。",
        a: 1,
        b: 3,
        method: "swap",
        focus: [4, 1],
      },
      {
        kind: "move",
        start: [4, 0, 5, 1, 3],
        answer: [0, 5, 1, 4, 3],
        text: "把小猫移到从右数第 2 位。",
        hint: "从右边开始数。第 2 位就是从左数第 4 位。",
        why: "小猫从左数第 4，从右数第 2。",
        a: 0,
        b: 3,
        method: "right",
        focus: [4],
      },
      {
        kind: "move",
        start: [6, 1, 2, 4, 3, 5],
        answer: [6, 1, 4, 3, 5, 2],
        text: "把熊猫移到队尾。",
        hint: "先点熊猫，再点标着 6 的位置。其他乘客会顺次挪动。",
        why: "熊猫从左数第 6，从右数第 1。",
        a: 2,
        b: 5,
        method: "last",
        focus: [2],
      },
      {
        kind: "move",
        start: [5, 3, 0, 4, 2, 7],
        answer: [2, 5, 3, 0, 4, 7],
        text: "把熊猫移到队首。",
        hint: "先点熊猫，再点标着 1 的位置。其他乘客会顺次挪动。",
        why: "熊猫从左数第 1，从右数第 6。",
        a: 4,
        b: 0,
        method: "first",
        focus: [2],
      },
      {
        kind: "swap",
        start: [7, 0, 2, 3, 4, 1],
        answer: [1, 0, 2, 3, 4, 7],
        text: "让狐狸和小鸭交换位置。",
        hint: "先点狐狸，再点小鸭。只有它们两个换位置。",
        why: "从左数，狐狸在第 6 位，小鸭在第 1 位。",
        a: 0,
        b: 5,
        method: "swap",
        focus: [7, 1],
      },
      {
        kind: "move",
        start: [4, 2, 5, 0, 1, 3, 7],
        answer: [4, 2, 7, 5, 0, 1, 3],
        text: "把狐狸移到熊猫的正后方。",
        hint: "先点狐狸，再点标着 3 的位置。其他乘客会顺次挪动。",
        why: "狐狸紧挨着熊猫，排在它的后面。",
        a: 6,
        b: 2,
        method: "after",
        focus: [7],
      },
      {
        kind: "move",
        start: [7, 1, 3, 4, 6, 0, 2],
        answer: [7, 3, 4, 6, 1, 0, 2],
        text: "把小鸭移到小熊的正前方。",
        hint: "先点小鸭，再点标着 5 的位置。其他乘客会顺次挪动。",
        why: "小鸭紧挨着小熊，排在它的前面。",
        a: 1,
        b: 4,
        method: "before",
        focus: [1],
      },
      {
        kind: "move",
        start: [2, 1, 0, 3, 6, 5, 7, 4],
        answer: [2, 1, 3, 6, 0, 5, 7, 4],
        text: "把小熊移到从右数第 4 位。",
        hint: "从右边开始数。第 4 位就是从左数第 5 位。",
        why: "小熊从左数第 5，从右数第 4。",
        a: 2,
        b: 4,
        method: "right",
        focus: [0],
      },
      {
        kind: "swap",
        start: [7, 4, 5, 1, 2, 6, 3, 0],
        answer: [7, 3, 5, 1, 2, 6, 4, 0],
        text: "让小猫和小兔交换位置。",
        hint: "先点小猫，再点小兔。只有它们两个换位置。",
        why: "从左数，小猫在第 7 位，小兔在第 2 位。",
        a: 1,
        b: 6,
        method: "swap",
        focus: [4, 3],
      },
      {
        kind: "pick",
        start: [5, 2, 4, 0, 3],
        answer: [2],
        text: "从左数，第 3 位是谁？",
        hint: "从左边的队首数，数到 3 就停。",
        why: "从左数，小猫在第 3 位。",
        focus: [],
        method: "left",
        multi: false,
      },
      {
        kind: "pick",
        start: [1, 3, 2, 7, 4],
        answer: [1],
        text: "从右数，第 4 位是谁？",
        hint: "从右边的队尾往左数，数到 4 就停。",
        why: "小兔从右数第 4，从左数第 2。",
        focus: [],
        method: "right",
        multi: false,
      },
      {
        kind: "pick",
        start: [4, 1, 7, 5, 2, 3],
        answer: [0, 1, 2],
        text: "选出队伍最前面的 3 位乘客。",
        hint: "从左边开始，连续选出前三位。",
        why: "从左到右是小猫、小鸭、狐狸，共 3 位。",
        focus: [],
        method: "first",
        multi: true,
      },
      {
        kind: "pick",
        start: [7, 2, 6, 0, 1, 5],
        answer: [4, 5],
        text: "选出队伍最后面的 2 位乘客。",
        hint: "从最右边往左选，别漏掉队尾。",
        why: "从左到右是小鸭、小象，共 2 位。",
        focus: [],
        method: "last",
        multi: true,
      },
      {
        kind: "pick",
        start: [6, 0, 4, 2, 3, 1, 7],
        answer: [3],
        text: "谁站在队伍的正中间？",
        hint: "从两头同时数，中间那位两边的人数相同。",
        why: "熊猫前面和后面各有 3 位乘客。",
        focus: [],
        method: "mid",
        multi: false,
      },
      {
        kind: "pick",
        start: [1, 2, 7, 4, 5, 0],
        answer: [2],
        text: "谁紧挨着小猫，站在它前面？",
        hint: "找小猫左边紧挨着它的那一位。",
        why: "从左数，狐狸在第 3 位。",
        focus: [4],
        method: "front",
        multi: false,
      },
      {
        kind: "pick",
        start: [0, 6, 5, 2, 3, 1, 7],
        answer: [3],
        text: "谁紧挨着小象，站在它后面？",
        hint: "找小象右边紧挨着它的那一位。",
        why: "从左数，熊猫在第 4 位。",
        focus: [5],
        method: "back",
        multi: false,
      },
      {
        kind: "pick",
        start: [2, 3, 5, 1, 7, 0, 6],
        answer: [3, 5],
        text: "选出紧挨着狐狸的两位乘客。",
        hint: "它的左边和右边各选一位。",
        why: "从左到右是小鸭、小熊，共 2 位。",
        focus: [7],
        method: "near",
        multi: true,
      },
      {
        kind: "pick",
        start: [7, 0, 4, 3, 2, 6, 5, 1],
        answer: [3, 4, 5],
        text: "选出小猫和小象之间的所有乘客。",
        hint: "从两个标记之间选，不包括两端的乘客。",
        why: "从左到右是小兔、熊猫、小羊，共 3 位。",
        focus: [4, 5],
        method: "between",
        multi: true,
      },
      {
        kind: "pick",
        start: [1, 5, 0, 6, 3, 4, 2, 7],
        answer: [1, 5],
        text: "选出从左数第 2 位和从右数第 3 位。",
        hint: "从队首和队尾各数一次，分别选中一位。",
        why: "从左到右是小象、小猫，共 2 位。",
        focus: [],
        method: "pair",
        multi: true,
      },
      {
        kind: "num",
        start: [7, 2, 0, 1, 4],
        answer: 2,
        text: "小熊前面有几位乘客？",
        hint: "只数星星左边的乘客，不数它自己。",
        why: "小熊从前数第 3，前面有 3 − 1 = 2 位。",
        method: "front",
        focus: [0],
        ordinal: false,
      },
      {
        kind: "num",
        start: [5, 3, 6, 2, 1],
        answer: 3,
        text: "小兔后面有几位乘客？",
        hint: "从队尾往前数，到星星前停下。",
        why: "小兔从后数第 4，后面有 4 − 1 = 3 位。",
        method: "back",
        focus: [3],
        ordinal: false,
      },
      {
        kind: "num",
        start: [4, 1, 0, 3, 7, 6],
        answer: 0,
        text: "小猫前面有几位乘客？",
        hint: "只数星星左边的乘客，不数它自己。",
        why: "小猫从前数第 1，前面有 1 − 1 = 0 位。",
        method: "front",
        focus: [4],
        ordinal: false,
      },
      {
        kind: "num",
        start: [5, 3, 6, 2, 1, 4],
        answer: 0,
        text: "小猫后面有几位乘客？",
        hint: "从队尾往前数，到星星前停下。",
        why: "小猫从后数第 1，后面有 1 − 1 = 0 位。",
        method: "back",
        focus: [4],
        ordinal: false,
      },
      {
        kind: "num",
        start: [1, 3, 7, 4, 0, 5],
        answer: 2,
        text: "小兔和小熊之间有几位乘客？",
        hint: "两端都不算。紧挨着时，中间就是零位。",
        why: "两位分别排第 2 和第 5，中间有 5 − 2 − 1 = 2 位。",
        method: "gap",
        focus: [3, 0],
        ordinal: false,
      },
      {
        kind: "num",
        start: [3, 2, 6, 4, 7, 5, 0],
        answer: 5,
        text: "小羊从前数第 3，从后数第几？",
        hint: "从右往左数，数到星星时要算上它。",
        why: "7 − 3 + 1 = 5，小羊从后数第 5 位。",
        method: "reverse",
        focus: [6],
        ordinal: true,
      },
      {
        kind: "num",
        start: [7, 3, 0, 4, 2, 6, 1],
        answer: 0,
        text: "小熊和小猫之间有几位乘客？",
        hint: "两端都不算。紧挨着时，中间就是零位。",
        why: "两位分别排第 3 和第 4，中间有 4 − 3 − 1 = 0 位。",
        method: "gap",
        focus: [0, 4],
        ordinal: false,
      },
      {
        kind: "num",
        start: [6, 7, 4, 0, 3, 2, 5, 1],
        answer: 3,
        text: "熊猫从前数第 6，从后数第几？",
        hint: "从右往左数，数到星星时要算上它。",
        why: "8 − 6 + 1 = 3，熊猫从后数第 3 位。",
        method: "reverse",
        focus: [2],
        ordinal: true,
      },
      {
        kind: "num",
        start: [3, 4, 7, 0, 6, 1, 2, 5],
        answer: 5,
        text: "小兔和熊猫之间有几位乘客？",
        hint: "两端都不算。紧挨着时，中间就是零位。",
        why: "两位分别排第 1 和第 7，中间有 7 − 1 − 1 = 5 位。",
        method: "gap",
        focus: [3, 2],
        ordinal: false,
      },
      {
        kind: "num",
        start: [6, 2, 1, 3, 0, 7, 5, 4],
        answer: 4,
        text: "小鸭前面和狐狸后面一共有几位乘客？",
        hint: "只数两颗星星外侧的乘客。",
        why: "小鸭前面 2 位，狐狸后面 2 位，共 2 + 2 = 4 位。",
        method: "outside",
        focus: [1, 7],
        ordinal: false,
      },
      {
        kind: "num",
        start: [0, 2, 5, 4, 3],
        answer: 5,
        text: "小象前面有 2 位，后面有 2 位，一共几位乘客？",
        hint: "前面和后面都没算到小象，别忘了加上它。",
        why: "加上小象自己，2 + 1 + 2 = 5（位）。",
        method: "sum",
        focus: [5],
        clue: [2, 2],
      },
      {
        kind: "num",
        start: [1, 4, 3, 5, 2, 0],
        answer: 6,
        text: "小猫从左数第 2，从右数第 5，一共几位乘客？",
        hint: "从左右两边数，都数到了小猫。想想要减去几。",
        why: "小猫被数了两次，2 + 5 − 1 = 6（位）。",
        method: "double",
        focus: [4],
        clue: [2, 5],
      },
      {
        kind: "num",
        start: [5, 7, 4, 2, 1, 6, 0],
        answer: 7,
        text: "小鸭前面有 4 位，后面有 2 位，一共几位乘客？",
        hint: "前面和后面都没算到小鸭，别忘了加上它。",
        why: "加上小鸭自己，4 + 1 + 2 = 7（位）。",
        method: "sum",
        focus: [1],
        clue: [4, 2],
      },
      {
        kind: "num",
        start: [6, 1, 5, 0, 7, 2, 3],
        answer: 7,
        text: "小象从左数第 3，从右数第 5，一共几位乘客？",
        hint: "从左右两边数，都数到了小象。想想要减去几。",
        why: "小象被数了两次，3 + 5 − 1 = 7（位）。",
        method: "double",
        focus: [5],
        clue: [3, 5],
      },
      {
        kind: "num",
        start: [0, 4, 2, 7, 1, 3],
        answer: 6,
        text: "小熊前面有 0 位，后面有 5 位，一共几位乘客？",
        hint: "前面和后面都没算到小熊，别忘了加上它。",
        why: "加上小熊自己，0 + 1 + 5 = 6（位）。",
        method: "sum",
        focus: [0],
        clue: [0, 5],
      },
      {
        kind: "num",
        start: [2, 3, 4, 1, 7],
        answer: 5,
        text: "狐狸从左数第 5，从右数第 1，一共几位乘客？",
        hint: "从左右两边数，都数到了狐狸。想想要减去几。",
        why: "狐狸被数了两次，5 + 1 − 1 = 5（位）。",
        method: "double",
        focus: [7],
        clue: [5, 1],
      },
      {
        kind: "num",
        start: [3, 0, 7, 4, 5, 2, 6, 1],
        answer: 8,
        text: "小象前面有 4 位，后面有 3 位，一共几位乘客？",
        hint: "前面和后面都没算到小象，别忘了加上它。",
        why: "加上小象自己，4 + 1 + 3 = 8（位）。",
        method: "sum",
        focus: [5],
        clue: [4, 3],
      },
      {
        kind: "num",
        start: [2, 1, 0, 7, 6, 3, 5, 4],
        answer: 8,
        text: "小鸭从左数第 2，从右数第 7，一共几位乘客？",
        hint: "从左右两边数，都数到了小鸭。想想要减去几。",
        why: "小鸭被数了两次，2 + 7 − 1 = 8（位）。",
        method: "double",
        focus: [1],
        clue: [2, 7],
      },
      {
        kind: "num",
        start: [5, 6, 4, 3, 7, 2, 0, 1],
        answer: 8,
        text: "小兔前面有 3 位，后面有 4 位，一共几位乘客？",
        hint: "前面和后面都没算到小兔，别忘了加上它。",
        why: "加上小兔自己，3 + 1 + 4 = 8（位）。",
        method: "sum",
        focus: [3],
        clue: [3, 4],
      },
      {
        kind: "num",
        start: [6, 5, 2, 3, 1, 0, 7, 4],
        answer: 8,
        text: "狐狸从左数第 7，从右数第 2，一共几位乘客？",
        hint: "从左右两边数，都数到了狐狸。想想要减去几。",
        why: "狐狸被数了两次，7 + 2 − 1 = 8（位）。",
        method: "double",
        focus: [7],
        clue: [7, 2],
      },
    ],
    v = ["小熊", "小鸭", "熊猫", "小兔", "小猫", "小象", "小羊", "狐狸"],
    N = ["排排队", "找位置", "数一数", "算总数", "自由排"],
    Y = ["move", "pin", "count", "calc", "free"];
  const se = "zoo-rail-tickets-1",
    Z = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (s, l) => t(l),
      ).join(""),
    A = (e) =>
      `<span class="animal" aria-hidden="true" style="--x:${((e % 4) * 100) / 3}%;--y:${(e >> 2) * 100}%"></span>`,
    m = (e, t, s = "", l = "", r = false) =>
      `<button data-act="${e}" class="${l}" ${r ? "disabled" : ""}>${s ? h(s) : ""}${t}</button>`,
    G = (e) => {
      const t = e.slice();
      for (let s = t.length - 1; s > 0; s--) {
        const l = Math.floor(Math.random() * (s + 1));
        [t[s], t[l]] = [t[l], t[s]];
      }
      return t;
    };
  let c = {
    mode: 0,
    place: [0, 0, 0, 0],
    won: {},
    games: {},
    fx: true,
    free: {
      order: [0, 3, 2, 4, 5],
      sel: [1],
      history: [],
    },
  };
  var te, ne;
  try {
    let e = JSON.parse(localStorage.getItem(se));
    e &&
      N[e.mode] &&
      ((te = e.place) == null ? undefined : te.length) === 4 &&
      (ne = e.free) != null &&
      ne.order &&
      e.games &&
      e.won &&
      (c = e);
  } catch {}
  const k = () => Object.keys(c.won).length;
  function j() {
    try {
      localStorage.setItem(se, JSON.stringify(c));
    } catch {}
  }
  let i,
    E,
    b,
    o,
    n,
    p,
    u,
    F = false,
    q = false,
    I,
    M,
    _;
  const oe = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    C = new Audio(),
    Q = new Audio();
  function y() {
    C.onended = C.onerror = null;
    C.pause();
    M && ((M.innerHTML = h("sound") + M.dataset.label), M.classList.remove("playing"), (M = null));
  }
  function ee(e, t) {
    const s = M === e;
    if ((y(), s)) return;
    Q.pause();
    e.dataset.label = e.textContent;
    e.innerHTML = h("stop") + "停止";
    e.classList.add("playing");
    M = e;
    function l() {
      M === e && (y(), V("无法播放，请检查音频文件"));
    }
    C.src = L("audio/" + t + ".mp3");
    C.onended = y;
    C.onerror = l;
    C.play().catch((r) => {
      r.name !== "AbortError" && l();
    });
  }
  function P(e = "tap") {
    !c.fx || M || ((Q.volume = 0.53), (Q.src = L("audio/" + e + ".mp3")), Q.play().catch(() => {}));
  }
  function V(e) {
    const t = select("#notice");
    t.hidden = false;
    t.textContent = e;
    clearTimeout(_);
    _ = setTimeout(() => (t.hidden = true), 2e3);
  }
  function X() {
    select("#stars").innerHTML = h("star") + k() + "<small>/ 40</small>";
    select("#stars").setAttribute("aria-label", "已获 " + k() + " 颗星，打开关卡和贴纸册");
    const e = select("#sound");
    e.innerHTML = h(c.fx ? "sound" : "mute");
    e.title = c.fx ? "关闭音效" : "开启音效";
    e.setAttribute("aria-label", e.title);
  }
  function ve() {
    let e = {
      order: o.start.slice(),
      sel: [],
      choice: null,
      done: false,
      hint: false,
      history: [],
    };
    if (o.kind === "num") {
      const t = o.answer,
        s = o.ordinal ? 1 : 0,
        l = o.method === "sum" ? -1 : o.method === "double" ? 1 : Math.random() < 0.5 ? -1 : 1,
        r = G([-1, 1, 2, -2])
          .map((a) => t + a)
          .filter((a) => a >= s && a <= Math.max(t + 2, o.start.length) && a !== t + l),
        f = t + l >= s ? t + l : r.shift();
      e.choices = G([t, f, r[0]]);
    }
    return e;
  }
  function le() {
    x();
    y();
    i = c.mode;
    p = i === 4;
    E = c.place[i] || 0;
    b = i * 10 + E;
    o = me[b];
    n = p ? c.free : c.games[b] || (c.games[b] = ve());
    select("#modes").innerHTML = N.map(
      (e, t) => `<button data-mode="${t}" aria-pressed="${t === i}">${h(Y[t])}${e}</button>`,
    ).join("");
    select("#ticket").className = "m" + i;
    X();
    be();
    re();
    ie();
    j();
  }
  function J(e) {
    return e.replace(
      /小熊|小兔|小猫|小鸭|熊猫|小象|小羊|狐狸|第 ?\d+ ?位?|从左|从右|队首|队尾|交换|前面|后面|之间|正前方|正后方|\d+ ?位/g,
      (t) => "<em>" + t + "</em>",
    );
  }
  function ge(e) {
    const t = e.split("，");
    return i === 3
      ? "<span>" + J(t.slice(0, -1).join("，")) + "，</span><span>" + J(t[t.length - 1]) + "</span>"
      : J(e);
  }
  function be() {
    const e = p
        ? `<strong class="level">${h("ticket")}自由排队</strong>`
        : m("map", `第 ${E + 1} <small>/ 10 关</small>${h("down")}`, "ticket", "level"),
      t = p
        ? ""
        : `<span class="progress">${Z(10, (l) => `<i class="${c.won[i * 10 + l] ? "ok" : l === E ? "here" : ""}"></i>`)}</span>`,
      s = p ? "点选乘客看位置，拖动乘客来调队。" : o.text;
    select("#question").innerHTML =
      e +
      t +
      `<h2 class="${s.length > 18 ? "long" : ""}">${ge(s)}</h2>` +
      m("speak", p ? "听玩法" : "听题", "sound", "listen");
  }
  function Me(e) {
    if ((o == null ? undefined : o.method) === "double" && i === 3) {
      const l = o.clue[0] - 1;
      return (
        (e <= l ? '<b class="spot fromLeft">' + (e + 1) + "</b>" : "") +
        (e >= l ? '<b class="spot fromRight">' + (n.order.length - e) + "</b>" : "")
      );
    }
    const t =
      (i === 1 && ["right", "last"].includes(o == null ? undefined : o.method)) ||
      (i === 2 && ["reverse", "back"].includes(o == null ? undefined : o.method)) ||
      ((o == null ? undefined : o.method) === "pair" && e >= 4);
    return (
      '<b class="spot ' +
      (t ? "fromRight" : (o == null ? undefined : o.method) === "pair" ? "fromLeft" : "") +
      '">' +
      (t ? n.order.length - e : e + 1) +
      "</b>"
    );
  }
  function re() {
    const e = select("#platform"),
      t = n.order.length,
      s = i === 3 && !n.done,
      l = i === 0 || p || n.done || n.hint;
    if (
      ((select("#stage").className =
        (t >= 7 ? "dense " : "") +
        (i === 0 || p ? "canmove " : "") +
        (s ? "mystery" : (o == null ? undefined : o.method) === "double" ? "double" : "")),
      (select("#signs").innerHTML =
        `<div class="headsign">队首${h("right")}</div><div class="tailsign">${h("left")}队尾</div>`),
      e.style.setProperty("--size", t),
      s)
    ) {
      const [r, f] = o.clue,
        a = o.focus[0],
        g = o.method === "sum";
      e.innerHTML = `<div class="clues">
   <div class="fact">${g ? "前面有" : "从左数"}<b>${g ? r + " 位" : "第 " + r + " 位"}</b></div>
   <div class="known">${A(a)}<span>${v[a]}</span></div>
   <div class="fact">${g ? "后面有" : "从右数"}<b>${g ? f + " 位" : "第 " + f + " 位"}</b></div></div>`;
      return;
    }
    e.innerHTML = n.order
      .map((r, f) => {
        let a = v[r],
          g = (i !== 0 || n.done || n.hint) && (o == null ? undefined : o.focus.includes(r)),
          H = n.sel.includes(f),
          W = g ? h("star") : H ? h("check") : "";
        const R = p || i === 0 ? `第 ${f + 1} 位，` : "";
        return `<button data-pos="${f}" data-id="${r}" class="pass ${H ? "chosen" : ""} ${g ? "target" : ""}" aria-label="${R}${a}${g ? "，星标乘客" : ""}" aria-pressed="${H}" ${n.done ? "disabled" : ""}>
  <span class="traveler"><span class="portrait">${A(r)}<span class="marker">${W}</span></span><span class="name">${a}</span></span>
  ${l ? `<span class="serial">${Me(f)}</span>` : ""}</button>`;
      })
      .join("");
  }
  function ke() {
    if (i === 0) {
      if (ae()) return "队伍已经排好啦，点检查答案吧！";
      const e = o.start[o.a];
      if (n.order.join() != o.start.join()) return "点“重排”回到开头，再试试。" + o.hint;
      if (o.kind === "move" && n.sel.length && n.order[n.sel[0]] !== e)
        return "先点已选的乘客取消，再找到" + v[e] + "。";
    }
    return o.hint;
  }
  function ye() {
    if (i === 0) {
      if (n.sel.length) {
        let e = v[n.order[n.sel[0]]];
        return o.kind === "move" ? "已选" + e + "，再点它要去的位置" : "再点一位，和" + e + "交换";
      }
      return o.kind === "move" ? "点乘客，再点目标位置，也可以拖动" : "点两位乘客交换，或直接拖动";
    }
    return i === 1
      ? n.sel.length
        ? "已选 " + n.sel.length + " 位乘客"
        : o.multi
          ? "点选多位乘客，再点一次可取消"
          : "点出符合条件的乘客"
      : i === 2
        ? n.sel.length
          ? "已标记 " + n.sel.length + " 位乘客"
          : "可以点乘客做标记，再选数字"
        : "选出整支队伍的乘客总数";
  }
  function ie() {
    if (p) return xe();
    const e = n.done,
      t =
        o.kind === "num" && !e
          ? `<div class="numbers">${n.choices.map((a) => `<button data-num="${a}" aria-pressed="${a === n.choice}">${o.ordinal ? "第 " : ""}${a} 位</button>`).join("")}</div>`
          : "",
      s = !n.sel.length && !n.history.length && n.choice === null,
      l = e
        ? ""
        : `<div class="status">${h(i === 0 && o.kind === "swap" ? "move" : "hand")}<span>${ye()}</span>
   ${i === 0 ? m("undo", "撤销", "undo", "minor", s) : m("undo", "重选", "redo", "minor", s)}</div>`,
      r = k() === 40 ? "领奖章" : E === 9 ? "本组成绩" : "下一关";
    let f = e
      ? m("again", "再玩", "redo", "hint") + m("next", r, "next", "mainbtn")
      : m("hint", "提示", "bulb", "hint") + m("check", "检查答案", "check", "mainbtn");
    select("#panel").innerHTML =
      `<div id="feedback" role="status" hidden></div>${t}<div class="strip">${l}<div class="actions">${f}</div></div>`;
    e ? D("答对啦！" + o.why, "good") : n.hint && D(ke(), "tip");
  }
  function D(e, t) {
    let s = select("#feedback");
    s.className = t;
    s.hidden = false;
    s.innerHTML =
      `<span>${e}</span>` +
      (i === 0 && t !== "good" && n.history.length ? m("reset", "重排", "redo", "reset") : "");
  }
  function U() {
    requestAnimationFrame(() => {
      const e = select("#panel");
      e.getBoundingClientRect().bottom > innerHeight - 10 &&
        e.scrollIntoView({
          block: "end",
        });
    });
  }
  function w(e = "tap") {
    re();
    ie();
    j();
    P(e);
  }
  function we(e) {
    if (n.done) return;
    const t = n.sel[0];
    if (!p && i === 0 && t !== undefined && t !== e) return B(t, e);
    p
      ? (n.sel = [e])
      : n.sel.includes(e)
        ? (n.sel = n.sel.filter((s) => s !== e))
        : i === 2 || o.multi
          ? n.sel.push(e)
          : (n.sel = [e]);
    w();
  }
  function O() {
    n.history.push({
      order: n.order.slice(),
      sel: p ? n.sel.slice() : [],
    });
    n.history.length > 32 && n.history.shift();
  }
  function B(e, t) {
    if (e === t || e < 0 || t < 0 || Math.max(e, t) >= n.order.length || n.done) return;
    y();
    const s = T(".pass").map((a) => [+a.dataset.id, a.getBoundingClientRect().left]);
    O();
    const l = n.order,
      r = l[e];
    if (
      ((o == null ? undefined : o.kind) === "swap"
        ? ([l[e], l[t]] = [l[t], l[e]])
        : l.splice(t, 0, l.splice(e, 1)[0]),
      (n.sel = p ? [t] : []),
      w("sail"),
      !oe())
    )
      for (const a of T(".pass")) {
        const g = +a.dataset.id,
          H = s.find((ue) => ue[0] === g)[1] - a.getBoundingClientRect().left;
        if (Math.abs(H) < 1 || !a.animate) continue;
        const W = a.querySelector(".traveler"),
          R = g === r;
        R && (W.style.zIndex = "4");
        const fe = W.animate(
          [
            {
              transform: "translateX(" + H + "px)",
            },
            {
              transform: "translate(" + H * 0.48 + "px," + (R ? -27 : 4) + "px)",
            },
            {
              transform: "none",
            },
          ],
          {
            duration: 330,
            easing: "ease-in-out",
          },
        );
        fe.onfinish = () => (W.style.zIndex = "");
      }
    select("#live").textContent = v[r] + "现在从左数第 " + (t + 1) + " 位。";
  }
  function He() {
    (p || !n.sel.length) && n.history.length
      ? Object.assign(n, n.history.pop())
      : p || ((n.sel = []), (n.choice = null));
    w();
  }
  function ae() {
    return n.order.every((e, t) => o.answer[t] === e);
  }
  function Ce() {
    if (p || n.done) return;
    y();
    let e = false,
      t = "";
    if (i === 0) {
      e = ae();
      const r = o.start[o.a],
        f = n.order.indexOf(r);
      n.sel.length
        ? (t = "再点一个位置，完成这次调整。")
        : o.kind === "swap"
          ? (t = "只有" + o.focus.map((a) => v[a]).join("和") + "要交换，其他乘客留在原位。")
          : f !== o.b
            ? (t = v[r] + "现在从左数第 " + (f + 1) + " 位。" + o.hint)
            : (t = v[r] + "的位置对了，其他乘客还要保持原来的先后顺序。");
    } else
      i === 1
        ? ((e = n.sel.length === o.answer.length && n.sel.every((r) => o.answer.includes(r))),
          (t = n.sel.length
            ? o.multi && n.sel.length !== o.answer.length
              ? "你选了 " + n.sel.length + " 位，再看看要选几位。"
              : o.hint
            : "先选一位乘客吧！"))
        : ((e = n.choice === o.answer), (t = n.choice === null ? "先在下面选一个数字吧！" : o.hint));
    if (!e) {
      D(t, "bad");
      P("retry");
      U();
      return;
    }
    const s = !c.won[b];
    c.won[b] = true;
    n.done = true;
    n.history = [];
    n.sel = i === 1 ? n.sel : [];
    const l = s && k() % 5 === 0;
    if ((X(), w(l ? "crown" : "star"), U(), l && V("获得了" + v[k() / 5 - 1] + "贴纸！点星星查看"), !oe())) {
      T(".traveler").forEach((r, f) => {
        var a;
        return (a = r.animate) == null
          ? undefined
          : a.call(
              r,
              [
                {
                  transform: "none",
                },
                {
                  transform: "translateY(-12px)",
                },
                {
                  transform: "none",
                },
              ],
              {
                duration: 405,
                delay: 55 * f,
              },
            );
      });
      for (let r = 0; r < 17; r++) {
        let f = document.createElement("i");
        f.className = "party";
        f.style.cssText = `background:${["#ff9348", "#11bb96", "#ffcf32", "#fc717e", "#84cafe"][r % 5]};left:${3 + Math.random() * 94}%;animation-delay:${Math.random() * 0.23}s`;
        document.body.append(f);
        setTimeout(() => f.remove(), 1550);
      }
    }
  }
  function xe() {
    const e = n.sel[0],
      t = n.order.length,
      s = n.order[e];
    select("#panel").innerHTML =
      `<div class="facts"><b>${v[s]}</b><span>从前数第 <em>${e + 1}</em></span><span>从后数第 <em>${t - e}</em></span><span>共 <em>${t}</em> 位</span></div>
 <div class="manage">${m("forward", "往前移", "left", "", e === 0)}${m("backward", "往后移", "right", "", e === t - 1)}${m("shuffle", "打乱", "shuffle") + m("undo", "撤销", "undo", "", !n.history.length)}</div>
 <div class="add"><strong>候车室</strong><small>点动物加入或离开队伍</small><div class="list">${Z(8, (l) => `<button data-wait="${l}" aria-label="${v[l]}${n.order.includes(l) ? "离队" : "加入"}" aria-pressed="${n.order.includes(l)}">${A(l)}${h(n.order.includes(l) ? "check" : "plus")}</button>`)}</div></div>`;
  }
  function Qe(e) {
    const t = n.order.indexOf(e);
    if (t !== -1 && n.order.length <= 2) return V("队伍至少要有两位乘客哦");
    O();
    const s = n.order[n.sel[0]];
    t === -1
      ? (n.order.push(e), (n.sel = [n.order.length - 1]))
      : (n.order.splice(t, 1), (n.sel = [s === e ? Math.min(t, n.order.length - 1) : n.order.indexOf(s)]));
    w("sail");
  }
  function Te() {
    O();
    const e = n.order[n.sel[0]],
      t = G(n.order);
    n.order.join() === t.join() && t.reverse();
    n.order = t;
    n.sel = [n.order.indexOf(e)];
    w("sail");
  }
  function x() {
    var e;
    u &&
      ((e = u.ghost) == null || e.remove(),
      u.b.classList.remove("held"),
      T(".over").forEach((t) => t.classList.remove("over")),
      (u = null));
  }
  function de(e) {
    var t;
    return (t = document.elementFromPoint(e.clientX, e.clientY)) == null
      ? undefined
      : t.closest("[data-pos]");
  }
  document.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0 || ((F = false), q || !(p || i === 0) || n.done)) return;
    const t = e.target.closest("[data-pos]");
    t &&
      ((u = {
        b: t,
        from: +t.dataset.pos,
        x: e.clientX,
        y: e.clientY,
        pointer: e.pointerId,
      }),
      t.setPointerCapture(e.pointerId));
  });
  document.addEventListener("pointermove", (e) => {
    if (!u || u.pointer !== e.pointerId) return;
    if (!u.ghost) {
      if (Math.hypot(e.clientX - u.x, e.clientY - u.y) < 8) return;
      const s = document.createElement("div");
      s.className = "ghost";
      s.style.width = u.b.querySelector(".animal").getBoundingClientRect().width + "px";
      s.innerHTML = A(n.order[u.from]);
      document.body.appendChild(s);
      u.ghost = s;
      u.b.classList.add("held");
    }
    u.ghost.style.left = e.clientX + "px";
    u.ghost.style.top = e.clientY + "px";
    const t = de(e);
    T(".pass").forEach((s) => s.classList.toggle("over", s === t && s !== u.b));
  });
  document.addEventListener("pointerup", (e) => {
    if (!u || u.pointer !== e.pointerId) return;
    if (!u.ghost) return x();
    const t = u.from,
      s = de(e);
    x();
    F = true;
    s && B(t, +s.dataset.pos);
  });
  document.addEventListener("pointercancel", x);
  window.addEventListener("blur", x);
  function S() {
    q &&
      (y(),
      (select("#shade").hidden = true),
      select("main").removeAttribute("inert"),
      (q = false),
      document.body.classList.remove("lock"),
      I != null &&
        I.isConnected &&
        I.focus({
          preventScroll: true,
        }));
  }
  function z(e, t, s) {
    q || (I = document.activeElement);
    y();
    x();
    q = true;
    const l = select("#dialog");
    l.className = e;
    l.innerHTML = `<div class="dhead"><h2 id="dtitle">${t}</h2><button aria-label="关闭" data-act="close">${h("close")}</button></div>${s}`;
    select("main").setAttribute("inert", "");
    select("#shade").hidden = false;
    document.body.classList.add("lock");
    l.scrollTop = 0;
    l.focus({
      preventScroll: true,
    });
  }
  function Ee() {
    const e = k(),
      t = Math.floor(e / 5);
    z(
      "levels",
      "我的车票",
      `<div class="collection"><b>${h("star")}${e} / 40</b><span>${t === 8 ? "动物贴纸已集齐！" : "再得 " + (5 - (e % 5)) + " 颗星，解锁" + v[t] + "贴纸"}</span></div>
 <div class="stamps">${Z(8, (s) => `<span title="${v[s]}" class="${s < t ? "stamp" : "locked"}">${A(s)}</span>`)}</div>
 ${Z(
   4,
   (s) =>
     `<h3>${h(Y[s])}${N[s]}</h3><div class="catalog">${Z(10, (l) => {
       let r = s * 10 + l;
       return `<button data-level="${r}" class="${c.won[r] ? "won" : ""}" aria-current="${r === b}">${c.won[r] ? h("star") : ""}${l + 1}</button>`;
     })}</div>`,
 )}
 <p>点数字选关。每关首次答对得一颗星，进度保存在当前浏览器。</p>`,
    );
  }
  function qe() {
    z(
      "help",
      "小管家怎么玩？",
      [
        "队首在左，队尾在右。移动时，先点乘客，再点目标位置，其他乘客按顺序让位。交换时只换两位乘客。两种操作都可以拖动。",
        "根据题目的方向和要求，点选一位或多位乘客。再点已选乘客可以取消。",
        "用星星标出题目提到的乘客。可以逐个点乘客帮忙计数，再选数字。",
        "看站台上的两条线索，想想中间这位乘客有没有被数到。答对后会显示整支队伍。",
        "点选一位乘客，看看从前、从后分别排第几。拖动可以调队，点候车室的动物可以加入或离开。",
      ]
        .map((t, s) => `<div class="tiprow">${h(Y[s])}<p><b>${N[s]}</b>${t}</p></div>`)
        .join("") +
        `<div class="buttons">${m("how", "听玩法", "sound", "hint") + m("close", "知道啦", "check", "mainbtn")}</div>`,
    );
  }
  function K(e, t = false) {
    S();
    t && delete c.games[e];
    c.mode = Math.floor(e / 10);
    e < 40 && (c.place[c.mode] = e % 10);
    le();
    window.scrollTo(0, 0);
    P();
  }
  function Ke() {
    if (k() < 40 && E < 9) return K(b + 1);
    const e = k() === 40,
      t = Array.from(
        {
          length: 10,
        },
        (s, l) => c.won[i * 10 + l],
      ).filter(Boolean).length;
    z(
      "report",
      e ? "金牌小管家" : "本组成绩",
      `<div class="award">${h("crown")}<h3>${e ? "40 关全部通过！" : N[i] + " · 已完成 " + t + " / 10 关"}</h3><p>${e ? "动物贴纸全部集齐，快来安排自己的队伍吧！" : "一共获得了 " + k() + " 颗星星。"}</p></div>
 <div class="buttons">${m("map", "选关", "ticket", "hint") + m("continue", e ? "去自由排" : "继续挑战", "next", "mainbtn")}</div>`,
    );
  }
  function We() {
    for (let e = 1; e <= 40; e++) {
      const t = (b + e) % 40;
      if (!c.won[t]) return K(t);
    }
    K(40);
  }
  const Ie = {
    map: Ee,
    help: qe,
    undo: He,
    shuffle: Te,
    close: S,
    check: Ce,
    next: Ke,
    continue: We,
    again: () => K(b, true),
    forward: () => B(n.sel[0], n.sel[0] - 1),
    backward: () => B(n.sel[0], n.sel[0] + 1),
    hint: () => {
      n.hint = true;
      w();
      U();
    },
    reset: () => {
      n.order = o.start.slice();
      n.sel = [];
      n.history = [];
      w();
    },
    speak: (e) => ee(e, p ? "free" : "q" + b),
    how: (e) => ee(e, "help"),
    sound: () => {
      c.fx = !c.fx;
      Q.pause();
      j();
      X();
      P();
      V(c.fx ? "音效已开启" : "音效已关闭，仍可听题");
    },
  };
  document.addEventListener("click", (e) => {
    if (F && e.detail) {
      F = false;
      return;
    }
    if (e.target === select("#shade")) return S();
    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    const s = t.dataset;
    if (s.act) Ie[s.act](t);
    else if (s.mode !== undefined) {
      const l = Number(s.mode);
      l !== i && K(10 * l + (c.place[l] || 0));
    } else
      s.pos !== undefined
        ? we(+s.pos)
        : s.level !== undefined
          ? K(+s.level)
          : s.wait !== undefined
            ? Qe(+s.wait)
            : s.num !== undefined && ((n.choice = +s.num), w());
  });
  document.addEventListener("keydown", (e) => {
    if (q && (e.key === "Escape" && S(), e.key === "Tab")) {
      const t = T("#dialog button"),
        s = t[0],
        l = t[t.length - 1];
      e.shiftKey && (document.activeElement === s || document.activeElement === select("#dialog"))
        ? (l.focus(), e.preventDefault())
        : !e.shiftKey && document.activeElement === l && (s.focus(), e.preventDefault());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (y(), x(), Q.pause());
  });
  function loadArtwork() {
    select("#station").src = L("art/station.webp");
    document.documentElement.style.setProperty("--friends", 'url("' + L("art/friends.webp") + '")');
  }
  select("#logo").innerHTML = he;
  select("#help").innerHTML = h("help");
  loadArtwork();
  le();
})();
