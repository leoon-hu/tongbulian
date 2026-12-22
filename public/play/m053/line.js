(() => {
  const Ke = {
      pin: "M19.5 10C19.5 16 12 22 12 22S4.5 16 4.5 10a7.5 7.5 0 1 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
      people:
        "M13 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM3 20v-2a5 5 0 0 1 5-4h3a5 5 0 0 1 5 4v2M16 5a3.3 3.3 0 0 1 0 6m2 3q4 1 4 6",
      rows: "M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18",
      sort: "M2 7h18l-5-4M22 17H4l5 4",
      move: "M14.5 4.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M4 6l5 5h6l5-5m-8 5v4m-6 7 6-7 6 7",
      play: "M6 3v18l14-9Z",
      pause: "M8 5v14M16 5v14",
      less: "M4 12h16",
      music:
        "M9 18V6l11-3v12M9 18a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0M20 15a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0",
      touch: "M9 13V5a2 2 0 0 1 4 0v6q5 0 7 3l-1 7H9l-6-7q-1-4 3-2l3 2M5 6Q5 2 8 2m8 0q3 1 3 4",
      flip: "M4 12h16M8 7l-5 5 5 5M16 7l5 5-5 5",
      redo: "M5 9a8 8 0 1 1-1 6M5 3v6h6",
      board: "M14 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9M17 3l4 4-9 9-5 1 1-5Z",
      list: "M9 5H6q-2 0-2 2v13q0 1 2 1h12q2 0 2-2V7q0-2-2-2h-3M9 3h6v4H9ZM8 12l1 1 2-2m3 1h2m-8 5h.5m5.5 0h2",
      share: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
      pie: "M10 3a9 9 0 1 0 11 11H10z M14 2v8h8q-1-7-8-8Z",
      palette: "M12 3a9 9 0 1 0 0 18c5 0-2-7 5-7 7 0 5-11-5-11ZM6.8 13H7m1-4h.2M12 7h.2M16 9h.2",
      math: "M2 8h10M7 3v10M13 17h9",
      basket: "M2 10h20l-3 11H5zM8 14l1 3m7-3-1 3M6 10l4-7m8 7-4-7",
      plate: "M4 3v6q0 2 3 2t3-2V3M7 3v18M17 21V3q-5 5-3 11h3",
      flag: "M4 22V4q5-3 9 0t7 0v11q-3 3-7 0t-9 0",
      add: "M4 12h16M12 4v16",
      save: "M12 3v12M6 9l6 6 6-6M4 15v6h16v-6",
      sparkle: "M12 2Q13 10 22 12Q13 13 12 22Q10 13 2 12Q10 10 12 2Z",
      book: "M12 6Q8 2 2 5v15q6-3 10 0 4-3 10 0V5q-6-3-10 1v14",
      help: "M10 9a2.3 2.3 0 1 1 3 2.2q-1 .5-1 2.3M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
      sound: "M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m0-5-5 5",
      star: "M12 2l3.2 6.5 7.1 1-5.1 5 1.2 7.1-6.4-3.4-6.4 3.4 1.2-7.1-5.1-5 7.1-1Z",
      down: "M6 9l6 6 6-6",
      close: "M6 6l12 12M18 6 6 18",
      undo: "M9 5 3 11l6 6M4 11h10q7 0 7 8",
      trash: "M3 6h18M9 5V3h6v2M5 6l1 15h12l1-15M10 10v7m4-7v7",
      bulb: "M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM10 21h4M9 10l3 2 3-2m-3 2v5",
      check: "m4 12 5 5L20 6",
      next: "M4 12h16m-7-7 7 7-7 7",
      back: "M3 4v6h6M3 10a9 9 0 1 1 1 7",
      stop: "M6 6h12v12H6z",
      bag: "M5 7h14l2 14H3ZM9 10V6a3 3 0 0 1 6 0v4",
      count: "M4 3h16v18H4zM8 7h8M8 12h.1m4 0h.1m4 0h.1M8 16h.1m4 0h.1m4 0h.1",
    },
    d = (e) => `<svg aria-hidden="true" viewBox="0 0 24 24" class="ico ${e}"><path d="${Ke[e]}"/></svg>`,
    ze = `<svg viewBox="0 0 99 95"><defs><linearGradient id="wh" x2=".55" y2="1"><stop stop-color="#ff945d"/><stop offset=".54" stop-color="#ff5b35"/><stop offset="1" stop-color="#e83630"/></linearGradient></defs>
<g transform="rotate(-23 48 52)" stroke-linecap="round" stroke-linejoin="round">
<path d="M22 49Q-2 38 7 23Q19 6 39 30" fill="none" stroke="#2c86cb" stroke-width="6"/>
<path d="M85 54 55 58A25 25 0 1 1 35 30H86Z" stroke="#fff" stroke-width="10" fill="#fff"/>
<path d="M86 54 55 58A25 25 0 1 1 35 30H86Z" fill="#bb3929" stroke="#bf352b" stroke-width="3"/>
<path d="M86 48 55 53A24 24 0 1 1 32 27H86Z" fill="url(#wh)"/>
<path d="M36 27h20v8H36" fill="#8d2e28"/><path d="M81 28v20" stroke="#ffc361" stroke-width="8"/>
<path d="M21 36q5-4 10-4M64 33h8" fill="none" stroke="#ffcbc0" stroke-width="4"/>
<circle cx="32" cy="52" r="16" fill="#d33626"/><circle cx="32" cy="51" r="14" fill="#ffcc4e"/>
<path d="m32 41 3.2 6.5 7.1 1-5.1 5 1.2 7.1-6.4-3.4-6.4 3.4 1.2-7.1-5.1-5 7.1-1Z" fill="#fff"/>
</g><path d="M72 10l3-6m7 10 8-6m-4 14 8-1" stroke="#ffa11d" stroke-width="5" stroke-linecap="round"/></svg>`,
    ge = ["小雨", "乐乐", "小明", "可可", "小宇", "天天", "小林", "果果"],
    te = ["#f65981", "#13af84", "#ff8638", "#fcb429", "#238beb", "#8b68e3", "#ec4651", "#05b7cd"],
    Re = ["#552f38", "#392e39", "#73422d", "#4d3030", "#382e38", "#723529", "#362841", "#493139"],
    je = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="peach" cx=".47" cy=".37" r=".65"><stop stop-color="#fff2d2"/><stop offset=".72" stop-color="#ffdaa9"/><stop offset="1" stop-color="#f4ab79"/></radialGradient>
<linearGradient id="shade" x1="0" y1="0" x2=".35" y2="1"><stop stop-color="#fff" stop-opacity=".47"/><stop offset=".47" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5b253b" stop-opacity=".20"/></linearGradient>
<linearGradient id="navy" x2=".4" y2="1"><stop stop-color="#467ac0"/><stop offset="1" stop-color="#22396a"/></linearGradient>
<linearGradient id="hairshine" x2=".18" y2="1"><stop stop-color="#ffbc74" stop-opacity=".33"/><stop offset=".67" stop-color="#502535" stop-opacity=".05"/><stop offset="1" stop-color="#270e14" stop-opacity=".24"/></linearGradient>
</defs></svg>`,
    ae = [
      "M18 48Q14 8 50 10Q84 10 82 49Q72 48 70 34L69 40Q54 38 47 25Q45 33 33 40L33 36Q26 46 18 48Z",
      "M18 46Q15 35 20 27L13 29Q18 19 28 16L24 11L41 12Q52 3 66 9L61 13Q88 16 81 48L74 40L74 31Q69 39 57 39L61 33Q48 42 34 39L39 32Q26 41 18 46Z",
      "M18 50Q14 34 21 26L12 27Q19 16 29 17L23 8Q34 8 39 13Q52 3 67 6L61 12Q76 11 82 20L75 20Q87 32 81 49L75 43L71 30Q64 39 53 38L57 31Q48 39 34 40L38 33Q26 37 18 50Z",
      "M18 48Q9 10 50 9Q91 11 82 50Q75 45 72 35L72 41L60 39L58 32L56 40H40L38 33L36 40L26 42L25 36Q22 45 18 48Z",
      "M18 49Q12 12 48 13Q82 10 83 46L74 43L72 36L64 40L65 35L50 37L50 33Q40 40 25 38L24 44Z",
      "M15 54Q10 11 49 9Q87 7 86 54L77 67L75 44Q63 42 53 29Q53 37 37 41L39 36L23 44L22 63Z",
      "M18 48Q14 34 19 22L13 20L28 14L25 8L39 11L48 4L52 9L69 7L67 13L84 18L80 23Q87 32 81 47L76 43L71 34Q50 37 29 33L25 42Z",
      "M17 50Q13 9 48 10Q87 7 83 49Q70 43 65 27Q55 42 36 42L41 36Q29 42 23 43L22 56Z",
    ];
  function We(e) {
    const t = Re[e],
      s = te[e];
    let o = "",
      l = "";
    e === 0 || e === 3
      ? (o = [0, 1]
          .map(
            (M) =>
              `<g transform="${M ? "translate(100 0) scale(-1 1)" : ""}">${e === 0 ? `<path d="M25 32Q9 26 8 47Q7 60 1 60Q23 76 24 44Z" fill="${t}" stroke="#442431" stroke-width="1.5"/><circle cx="20" cy="35" r="6" fill="${s}"/>` : `<circle cx="25" cy="19" r="13" fill="${t}"/><path d="M16 19q2-7 9-8" fill="none" stroke="#94574b" stroke-width="3"/><path d="M14 30q4-11 17-10" stroke="#ff7047" fill="none" stroke-width="5"/>`}</g>`,
          )
          .join(""))
      : e === 5
        ? (o = `<path d="M15 43Q13 65 10 69Q22 78 49 75Q78 79 90 68Q87 68 85 42Q84 5 49 9Q15 8 15 43Z" fill="${t}"/>`)
        : e === 7 &&
          (o = `<path d="M55 17Q76 -3 87 21Q97 50 84 72Q70 69 69 52Z" fill="${t}"/><circle cx="69" cy="19" r="7" fill="#ffd755"/>`);
    e === 1 &&
      (l =
        '<g stroke="#373554" stroke-width="2.3" fill="#e3f8ff" fill-opacity=".13"><rect x="24" y="42" width="23" height="20" rx="9"/><rect x="53" y="42" width="23" height="20" rx="9"/><path d="M47 49q3-2 6 0M24 48l-5-2M76 48l5-2"/></g>');
    e === 4 &&
      (l =
        '<path d="M16 34Q13 7 49 7Q80 5 84 32Z" fill="#318fea" stroke="#1b569d" stroke-width="2"/><path d="M35 30Q36 13 50 7Q65 12 66 30Z" fill="#cfedff"/><path d="M12 35Q28 20 72 26Q85 27 88 35Q47 31 18 39Z" fill="#2883de" stroke="#174b8c" stroke-width="1.6"/><circle cx="50" cy="18" r="4" fill="#ffad28"/>');
    e === 6 &&
      (l =
        '<path d="M16 31Q47 22 84 31L83 39Q51 31 17 39Z" fill="#ff4646"/><path d="M17 35Q47 27 83 35" stroke="#fff" stroke-width="3" fill="none"/>');
    (e === 0 || e === 5 || e === 7) &&
      (l = `<g transform="translate(${e === 5 ? 25 : 72},31) rotate(${e === 5 ? -34 : 34})"><path d="M-10 -5Q-4 -5 0 -1Q4 -6 10 -5Q13 0 10 5Q4 6 0 1Q-6 6-10 5Q-13 0-10-5Z" fill="${e === 5 ? "#ffc942" : s}" stroke="#fff6" stroke-width="1.2"/><circle r="3.2" fill="#ffef9a"/></g>`);
    const u = [35.5, 64.5]
      .map(
        (M) =>
          `<g transform="translate(${M} 52)"><path d="M-5 -10Q0 -13 5 -10" fill="none" stroke="#693e35" stroke-width="2.1" stroke-linecap="round"/><g class="pupil"><ellipse rx="5.2" ry="7.15" fill="#382232"/><ellipse cy="3" rx="3.7" ry="2.9" fill="#884737"/><circle cx="-1.5" cy="-3.1" r="2.05" fill="white"/><circle cx="2" cy="2.2" r=".95" fill="white"/></g></g>`,
      )
      .join("");
    return `${o}<ellipse cx="50" cy="42" rx="32.8" ry="31" fill="${t}"/><g stroke="#c57454" stroke-width="1.6" fill="#ffca97"><circle cx="20" cy="54" r="7"/><circle cx="80" cy="54" r="7"/></g><path d="M20 48Q20 15 50 16Q81 15 80 49Q82 78 50 79Q18 78 20 48Z" fill="url(#peach)" stroke="#b66c51" stroke-width="1.55"/>
 <g fill="#ff8c82" opacity=".65"><ellipse cx="28" cy="61" rx="6.4" ry="3.5"/><ellipse cx="72" cy="61" rx="6.4" ry="3.5"/></g>${u}
 <path d="M49 57q-1 2 2.6 1" stroke="#d88660" stroke-width="1.2" fill="none"/>
 ${e === 1 || e === 5 || e === 6 ? '<path d="M44 63q6 7 12 0" stroke="#943731" stroke-width="2.2" fill="none" stroke-linecap="round"/>' : '<path d="M43 63Q50 65 57 63Q55 72 50 72Q44 72 43 63Z" fill="#8b3434" stroke="#873b38" stroke-width="1.3"/><path d="M46 68q5-3 9 0q-4 7-9 0" fill="#ff7b80"/>'}
 <path d="${ae[e]}" fill="${t}" stroke="#392233" stroke-linejoin="round" stroke-width="1.55"/><path d="${ae[e]}" fill="url(#hairshine)"/>
 <g stroke-linecap="round" fill="none" stroke="#fff6cf" opacity=".26"><path d="M26 27q4-6 10-7" stroke-width="3.7"/><path d="M41 18l3-1" stroke-width="3"/></g>${l}`;
  }
  function de(e, t) {
    return `<g transform="translate(${e ? 65 : 35} 90) scale(${e ? 1 : -1} 1)"><g class="swing ${e ? "right" : "left"}">
 <path d="M0 0V18" stroke="#b9694e" stroke-width="12" stroke-linecap="round"/><path d="M0 0V18" stroke="#ffce99" stroke-width="9.4" stroke-linecap="round"/>
 <g transform="translate(0 17)"><g class="fore ${e ? "right" : "left"}"><path d="M0 0V12" stroke="#b9694e" stroke-width="11.5" stroke-linecap="round"/><path d="M0 -1V12" stroke="#ffd39d" stroke-width="9.2" stroke-linecap="round"/><circle cy="13" r="5.5" fill="#ffcf99"/><circle cx="-4.1" cy="10" r="2.35" fill="#ffdbb2"/></g></g>
 <path d="M-7 -4Q0-10 6-3L8 10H-7Z" fill="${t}" stroke="#503039" stroke-width="1.4" stroke-linejoin="round"/><path d="M-6 6H7" stroke="white" stroke-width="3"/>
 </g></g>`;
  }
  function ce(e, t) {
    return `<g transform="translate(${e ? 61 : 39} 118) scale(${e ? 1 : -1} 1)"><g class="leg ${e ? "right" : "left"}">
 <rect x="-6" y="1" width="12" height="26" rx="5" fill="#ffce99" stroke="#b9694e" stroke-width="1.7"/>
 <rect x="-6.6" y="16" width="13.2" height="13" rx="2" fill="white" stroke="#9d7a6b" stroke-width="1.2"/>
 <path d="M-6 19H6" stroke="${t}" stroke-width="2.4"/>
 <path d="M-8 35L-7 26Q2 20 10 27L15 31V36Q11 39-7 37Z" fill="${t}" stroke="#38354d" stroke-width="1.8"/>
 <path d="M-7 34H14" stroke="white" stroke-width="3"/><path d="M5 25l-3 4m7-2-2 3" stroke="white" stroke-width="1.8"/></g></g>`;
  }
  function ve(e, t) {
    const s = te[e];
    return `<svg viewBox="0 0 100 163" class="person" aria-hidden="true" style="--delay:${e * -0.67}s">
 <ellipse cx="50" cy="155" rx="35" ry="6.5" fill="#345f29" opacity=".25"/>
 <g class="body">${ce(0, s)}${ce(1, s)}
 <path d="M30 107H70L71 128L53 129L50 119L47 129L29 128Z" fill="url(#navy)" stroke="#252c4b" stroke-width="1.8" stroke-linejoin="round"/>
 <path d="M33 113v13m34-13v13" stroke="#fff" stroke-width="2" opacity=".8"/>
 <g class="torso">${de(0, s)}${de(1, s)}
 <path d="M31 85Q50 73 69 85L68 112Q50 117 32 112Z" fill="${s}" stroke="#694345" stroke-width="1.5"/>
 <path d="M31 85Q50 73 69 85L68 112Q50 117 32 112Z" fill="url(#shade)"/>
 <path d="M34 85l6 3m26-3-6 3" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/>
 <path d="M42 76V82L50 88L58 82V76" fill="#ffbe87" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>
 ${t ? `<rect x="39" y="89" height="21" width="22" rx="4" fill="white"/><text x="50" y="106" font-size="18" text-anchor="middle" font-weight="900" fill="#243f74">${e + 1}</text>` : '<path d="M50 91l3 5 6 1-4.5 4.2 1 6L50 104l-5.5 3.2 1-6L41 97l6-1Z" fill="white" opacity=".96"/>'}
 <g class="face">${We(e)}</g></g></g></svg>`;
  }
  const select = (e) => document.querySelector(e),
    b = (e) => Array.from(document.querySelectorAll(e)),
    fe = null,
    Le = (e) => (fe ? fe[e] : e),
    Ve = [
      {
        text: "从左边数，点出第 3 位同学。",
        hint: "从最左边数，数到 3 就停，只选这一位。",
        why: "从左边数，第 3 位是小明。",
        n: 6,
        kind: "pick",
        multi: false,
        answer: [2],
        path: [0, 1, 2, 3, 4, 5],
        side: "左",
      },
      {
        text: "从左边起，选中连续的 3 位同学。",
        hint: "从最左边开始，把数到的前 3 位都选上。",
        why: "小雨、乐乐、小明，一共 3 位。",
        n: 6,
        kind: "pick",
        multi: true,
        answer: [0, 1, 2],
        path: [0, 1, 2, 3, 4, 5],
        side: "左",
      },
      {
        text: "从右边数，点出第 2 位同学。",
        hint: "从最右边数，数到 2 就停，只选这一位。",
        why: "从右边数，第 2 位是可可。",
        n: 5,
        kind: "pick",
        multi: false,
        answer: [3],
        path: [4, 3, 2, 1, 0],
        side: "右",
      },
      {
        text: "从右边起，选中连续的 2 位同学。",
        hint: "从最右边开始，把数到的前 2 位都选上。",
        why: "小宇、可可，一共 2 位。",
        n: 5,
        kind: "pick",
        multi: true,
        answer: [3, 4],
        path: [4, 3, 2, 1, 0],
        side: "右",
      },
      {
        text: "从左边数，点出第 5 位同学。",
        hint: "从最左边数，数到 5 就停，只选这一位。",
        why: "从左边数，第 5 位是小宇。",
        n: 7,
        kind: "pick",
        multi: false,
        answer: [4],
        path: [0, 1, 2, 3, 4, 5, 6],
        side: "左",
      },
      {
        text: "从右边数，点出第 4 位同学。",
        hint: "从最右边数，数到 4 就停，只选这一位。",
        why: "从右边数，第 4 位是小宇。",
        n: 8,
        kind: "pick",
        multi: false,
        answer: [4],
        path: [7, 6, 5, 4, 3, 2, 1, 0],
        side: "右",
      },
      {
        text: "从右边起，选中连续的 3 位同学。",
        hint: "从最右边开始，把数到的前 3 位都选上。",
        why: "小林、天天、小宇，一共 3 位。",
        n: 7,
        kind: "pick",
        multi: true,
        answer: [4, 5, 6],
        path: [6, 5, 4, 3, 2, 1, 0],
        side: "右",
      },
      {
        text: "从左边起，选中连续的 5 位同学。",
        hint: "从最左边开始，把数到的前 5 位都选上。",
        why: "小雨、乐乐、小明、可可、小宇，一共 5 位。",
        n: 8,
        kind: "pick",
        multi: true,
        answer: [0, 1, 2, 3, 4],
        path: [0, 1, 2, 3, 4, 5, 6, 7],
        side: "左",
      },
      {
        text: "点出队伍正中间的同学。",
        hint: "从两头同时往中间数，看看哪位同学的左右人数一样多。",
        why: "可可在正中间，左边和右边各有 3 人。",
        n: 7,
        kind: "pick",
        multi: false,
        answer: [3],
        path: [],
        side: "",
      },
      {
        text: "从左数第 2 位和从右数第 3 位，分别是谁？",
        hint: "从左边选一位，再从右边选一位。",
        why: "从左数第 2 位是乐乐，从右数第 3 位是天天。",
        n: 8,
        kind: "pick",
        multi: true,
        answer: [1, 5],
        path: [],
        side: "",
      },
      {
        text: "小明前面有几位同学？",
        hint: "队首在左边。数小明左边的人，不要数小明自己。",
        why: "小明从队首数是第 3 位，前面有 3 − 1 = 2 人。",
        n: 6,
        kind: "number",
        focus: 2,
        method: "front",
        answer: 2,
        ordinal: false,
      },
      {
        text: "小明后面有几位同学？",
        hint: "队首在左边。数小明右边的人，不要数小明自己。",
        why: "小明从队尾数是第 4 位，后面有 4 − 1 = 3 人。",
        n: 6,
        kind: "number",
        focus: 2,
        method: "back",
        answer: 3,
        ordinal: false,
      },
      {
        text: "小宇前面有几位同学？",
        hint: "队首在左边。数小宇左边的人，不要数小宇自己。",
        why: "小宇从队首数是第 5 位，前面有 5 − 1 = 4 人。",
        n: 7,
        kind: "number",
        focus: 4,
        method: "front",
        answer: 4,
        ordinal: false,
      },
      {
        text: "天天后面有几位同学？",
        hint: "队首在左边。数天天右边的人，不要数天天自己。",
        why: "天天从队尾数是第 3 位，后面有 3 − 1 = 2 人。",
        n: 8,
        kind: "number",
        focus: 5,
        method: "back",
        answer: 2,
        ordinal: false,
      },
      {
        text: "小雨前面有几位同学？",
        hint: "队首在左边。数小雨左边的人，不要数小雨自己。",
        why: "小雨从队首数是第 1 位，前面有 1 − 1 = 0 人。",
        n: 5,
        kind: "number",
        focus: 0,
        method: "front",
        answer: 0,
        ordinal: false,
      },
      {
        text: "小明前面有 2 人，后面有 4 人，全队有几人？",
        hint: "前面的人数加后面的人数，别漏了中间这位。",
        why: "加上小明自己，2 + 1 + 4 = 7 人。",
        n: 7,
        kind: "number",
        focus: 2,
        method: "total",
        answer: 7,
        ordinal: false,
      },
      {
        text: "可可前面有 3 人，后面有 4 人，全队有几人？",
        hint: "前面的人数加后面的人数，别漏了中间这位。",
        why: "加上可可自己，3 + 1 + 4 = 8 人。",
        n: 8,
        kind: "number",
        focus: 3,
        method: "total",
        answer: 8,
        ordinal: false,
      },
      {
        text: "共 6 人，可可从前数第 4，从后数第几？",
        hint: "从右边的队尾开始数，数到戴星星的同学。",
        why: "可可后面有 6 − 4 = 2 人，从后数是第 3 位。",
        n: 6,
        kind: "number",
        focus: 3,
        method: "reverse",
        answer: 3,
        ordinal: true,
      },
      {
        text: "共 7 人，小宇从前数第 5，从后数第几？",
        hint: "从右边的队尾开始数，数到戴星星的同学。",
        why: "小宇后面有 7 − 5 = 2 人，从后数是第 3 位。",
        n: 7,
        kind: "number",
        focus: 4,
        method: "reverse",
        answer: 3,
        ordinal: true,
      },
      {
        text: "小明从前数第 3，从后数第 6，一共有几人？",
        hint: "两个位置数都数到了同一个人，想想应该减去几。",
        why: "小明被数了两次，所以是 3 + 6 − 1 = 8 人。",
        n: 8,
        kind: "number",
        focus: 2,
        method: "both",
        answer: 8,
        ordinal: false,
      },
      {
        text: "请让小明站到最左边。",
        hint: "先找到小明，再点从左数第 1 位。",
        why: "从左数，小明站第 1 位。",
        n: 5,
        kind: "sort",
        start: [0, 1, 2, 3, 4],
        rules: [[0, 2]],
        numbered: false,
      },
      {
        text: "把小雨换到从右数第 2 位。",
        hint: "先找到小雨，再点从左数第 4 位。",
        why: "从右数，小雨站第 2 位。",
        n: 5,
        kind: "sort",
        start: [0, 1, 2, 3, 4],
        rules: [[3, 0]],
        numbered: false,
      },
      {
        text: "让乐乐站到队伍正中间。",
        hint: "先找到乐乐，再点从左数第 4 位。",
        why: "从左数，乐乐站第 4 位。",
        n: 7,
        kind: "sort",
        start: [3, 1, 2, 0, 4, 5, 6],
        rules: [[3, 1]],
        numbered: false,
      },
      {
        text: "让小宇排在最左边，天天排在最右边。",
        hint: "先找到小宇，再点从左数第 1 位。",
        why: "从左数，小宇站第 1 位，天天站第 6 位。",
        n: 6,
        kind: "sort",
        start: [1, 0, 5, 3, 4, 2],
        rules: [
          [0, 4],
          [5, 5],
        ],
        numbered: false,
      },
      {
        text: "从左数，小林站第 2 位，可可站第 4 位。",
        hint: "先找到小林，再点从左数第 2 位。",
        why: "从左数，小林站第 2 位，可可站第 4 位。",
        n: 5,
        kind: "sort",
        start: [6, 3, 0, 4, 1],
        rules: [
          [1, 6],
          [3, 3],
        ],
        numbered: false,
      },
      {
        text: "从右数，果果站第 1 位，小明站第 3 位。",
        hint: "先找到果果，再点从左数第 6 位。",
        why: "从右数，果果站第 1 位，小明站第 3 位。",
        n: 6,
        kind: "sort",
        start: [2, 5, 7, 4, 0, 3],
        rules: [
          [5, 7],
          [3, 2],
        ],
        numbered: false,
      },
      {
        text: "从左数，前 3 位依次是小雨、小明和天天。",
        hint: "先找到小雨，再点从左数第 1 位。",
        why: "从左数，小雨站第 1 位，小明站第 2 位，天天站第 3 位。",
        n: 6,
        kind: "sort",
        start: [3, 5, 0, 2, 1, 4],
        rules: [
          [0, 0],
          [1, 2],
          [2, 5],
        ],
        numbered: false,
      },
      {
        text: "从左数，乐乐站第 2 位，果果站第 4 位，小宇站第 6 位。",
        hint: "先找到乐乐，再点从左数第 2 位。",
        why: "从左数，乐乐站第 2 位，果果站第 4 位，小宇站第 6 位。",
        n: 6,
        kind: "sort",
        start: [1, 7, 4, 2, 3, 0],
        rules: [
          [1, 1],
          [3, 7],
          [5, 4],
        ],
        numbered: false,
      },
      {
        text: "按号码从小到大，从左往右排好。",
        hint: "先把最小的号放在最左边，再依次排好其他号码。",
        why: "从左到右的号码是 1、2、3、4、5。",
        n: 5,
        kind: "sort",
        start: [2, 0, 4, 1, 3],
        rules: [
          [0, 0],
          [1, 1],
          [2, 2],
          [3, 3],
          [4, 4],
        ],
        numbered: true,
      },
      {
        text: "按号码从大到小，从左往右排好。",
        hint: "先把最大的号放在最左边，再依次排好其他号码。",
        why: "从左到右的号码是 6、5、4、3、2、1。",
        n: 6,
        kind: "sort",
        start: [0, 4, 2, 5, 1, 3],
        rules: [
          [0, 5],
          [1, 4],
          [2, 3],
          [3, 2],
          [4, 1],
          [5, 0],
        ],
        numbered: true,
      },
      {
        text: "请点出第 1 排、第 2 列的同学。",
        hint: "从下往上数排，从左往右数列，找到交叉的位置。",
        why: "从下往上数第 1 排，再从左往右数第 2 位。",
        kind: "pick",
        n: 6,
        rows: 2,
        cols: 3,
        method: "one",
        row: 1,
        col: 2,
        multi: false,
        answer: [1],
      },
      {
        text: "请点出第 2 排、第 3 列的同学。",
        hint: "从下往上数排，从左往右数列，找到交叉的位置。",
        why: "从下往上数第 2 排，再从左往右数第 3 位。",
        kind: "pick",
        n: 8,
        rows: 2,
        cols: 4,
        method: "one",
        row: 2,
        col: 3,
        multi: false,
        answer: [6],
      },
      {
        text: "请点出第 2 排、第 1 列的同学。",
        hint: "从下往上数排，从左往右数列，找到交叉的位置。",
        why: "从下往上数第 2 排，再从左往右数第 1 位。",
        kind: "pick",
        n: 12,
        rows: 3,
        cols: 4,
        method: "one",
        row: 2,
        col: 1,
        multi: false,
        answer: [4],
      },
      {
        text: "请点出第 3 排、第 4 列的同学。",
        hint: "从下往上数排，从左往右数列，找到交叉的位置。",
        why: "从下往上数第 3 排，再从左往右数第 4 位。",
        kind: "pick",
        n: 12,
        rows: 3,
        cols: 4,
        method: "one",
        row: 3,
        col: 4,
        multi: false,
        answer: [11],
      },
      {
        text: "选出第 2 排的所有同学。",
        hint: "横着的是排，从最下面一排开始数。",
        why: "第 2 排横着共有 3 人。",
        kind: "pick",
        n: 9,
        rows: 3,
        cols: 3,
        method: "row",
        row: 2,
        col: 0,
        multi: true,
        answer: [3, 4, 5],
      },
      {
        text: "选出第 3 列的所有同学。",
        hint: "竖着的是列，从最左边一列开始数。",
        why: "第 3 列竖着共有 3 人。",
        kind: "pick",
        n: 12,
        rows: 3,
        cols: 4,
        method: "col",
        row: 0,
        col: 3,
        multi: true,
        answer: [2, 6, 10],
      },
      {
        text: "请点出第 1 排、第 4 列的同学。",
        hint: "从下往上数排，从左往右数列，找到交叉的位置。",
        why: "从下往上数第 1 排，再从左往右数第 4 位。",
        kind: "pick",
        n: 15,
        rows: 3,
        cols: 5,
        method: "one",
        row: 1,
        col: 4,
        multi: false,
        answer: [3],
      },
      {
        text: "一共有 2 排，每排 5 人，共有几人？",
        hint: "先数一排有几人，再看看有这样的几排。",
        why: "5 + 5 = 10 人，也可以算 5 × 2 = 10。",
        kind: "number",
        method: "grid",
        n: 10,
        rows: 2,
        cols: 5,
        answer: 10,
      },
      {
        text: "一共有 3 排，每排 4 人，共有几人？",
        hint: "先数一排有几人，再看看有这样的几排。",
        why: "4 + 4 + 4 = 12 人，也可以算 4 × 3 = 12。",
        kind: "number",
        method: "grid",
        n: 12,
        rows: 3,
        cols: 4,
        answer: 12,
      },
      {
        text: "一共有 3 排，每排 5 人，共有几人？",
        hint: "先数一排有几人，再看看有这样的几排。",
        why: "5 + 5 + 5 = 15 人，也可以算 5 × 3 = 15。",
        kind: "number",
        method: "grid",
        n: 15,
        rows: 3,
        cols: 5,
        answer: 15,
      },
    ],
    G = ["找位置", "数人数", "排排队", "排与列", "做早操"],
    se = ["pin", "people", "sort", "rows", "move"],
    ye = "morning-pe-line-v1";
  let a = {
    m: 0,
    at: [0, 0, 0, 0],
    games: {},
    stars: {},
    sound: true,
    rows: 2,
    cols: 4,
  };
  try {
    let e = JSON.parse(localStorage.getItem(ye));
    e && e.games && e.at && e.stars && G[e.m] && (a = e);
  } catch {}
  function z() {
    try {
      localStorage.setItem(ye, JSON.stringify(a));
    } catch {}
  }
  let g, y, T, n, i, f, v, k, ue, j, B;
  const Q = () => Object.keys(a.stars).length,
    E = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (s, o) => t(o),
      ).join(""),
    m = (e, t, s = "", o = "") => `<button data-act="${e}" class="${o}">${s ? d(s) : ""}${t}</button>`,
    Z = new Audio(),
    q = new Audio(),
    p = new Audio(),
    ne = (e) => Le("audio/" + e + ".mp3");
  function w() {
    Z.pause();
    Z.onended = null;
    Z.onerror = null;
    k && ((k.innerHTML = d("sound") + k.dataset.txt), k.classList.remove("playing"), (k = null));
  }
  function he(e, t) {
    const s = k === e;
    if ((w(), s)) return;
    L && O();
    q.pause();
    k = e;
    e.dataset.txt = e.textContent;
    e.classList.add("playing");
    e.innerHTML = d("stop") + "停止";
    function o() {
      k === e && (w(), oe("朗读未能播放，请检查音频文件"));
    }
    Z.onended = w;
    Z.onerror = o;
    Z.src = ne(t);
    Z.play().catch((l) => {
      l.name !== "AbortError" && o();
    });
  }
  function H(e) {
    !a.sound || k || L || ((q.volume = 0.5), (q.src = ne(e)), q.play().catch(() => {}));
  }
  function we() {
    const e = select("#sound");
    p.muted = !a.sound;
    e.innerHTML = d(a.sound ? "sound" : "mute");
    e.title = a.sound ? "关闭音乐和音效" : "开启音乐和音效";
    e.setAttribute("aria-label", e.title);
  }
  function oe(e) {
    const t = select("#toast");
    t.hidden = false;
    t.textContent = e;
    clearTimeout(ue);
    ue = setTimeout(() => (t.hidden = true), 2100);
  }
  function De(e) {
    return e.replace(
      /第 ?[0-9]+ ?[排位列]?|[0-9]+ ?[排人位列]?|最左边|最右边|正中间|从小到大|从大到小|左边|右边|前面|后面|从右|从左|小雨|乐乐|小明|可可|小宇|天天|小林|果果/g,
      (t) => "<em>" + t + "</em>",
    );
  }
  function Ge() {
    const e = {
      order: n.start
        ? n.start.slice()
        : Array.from(
            {
              length: n.n,
            },
            (t, s) => s,
          ),
      sel: [],
      num: null,
      done: false,
      history: [],
      hint: false,
    };
    if (f === "number") {
      let t = n.answer,
        s = [t, Math.max(0, t - 1), t + 1];
      t || (s = [0, 1, 2]);
      n.method === "grid" && (s = [t, n.rows + n.cols, t - n.rows]);
      t === n.n && n.method !== "grid" && (s = [t, t - 1, t - 2]);
      for (let o = 2; o > 0; o--) {
        let l = Math.floor(Math.random() * (o + 1));
        [s[o], s[l]] = [s[l], s[o]];
      }
      e.opts = s;
    }
    return e;
  }
  function ke() {
    w();
    F();
    K();
    g = a.m;
    T = a.at[g] || 0;
    y = g * 10 + T;
    n = Ve[y];
    f = (n == null ? undefined : n.kind) || "move";
    v = g === 3;
    i = n ? a.games[y] || (a.games[y] = Ge()) : null;
    select("#modes").innerHTML = G.map(
      (e, t) => `<button data-mode="${t}" aria-pressed="${g === t}">${d(se[t])}${e}</button>`,
    ).join("");
    select("#card").className = "mode" + g;
    be();
    xe();
    X();
    n ? Ee() : R();
    z();
  }
  function be() {
    select("#stars").innerHTML = d("star") + Q() + "<small>/ 40</small>";
    select("#stars").setAttribute("aria-label", "已获得 " + Q() + " 颗星，打开关卡");
  }
  function xe() {
    let e = n
        ? `<button data-act="map" class="level">${d("flag")}第 ${T + 1} <small>/ 10 关</small> ${d("down")}</button>`
        : `<b class="level">${d("music")}四个八拍</b>`,
      t = n
        ? `<div class="track">${E(10, (s) => `<i class="${a.stars[10 * g + s] ? "won" : s === T ? "now" : ""}"></i>`)}</div>`
        : "";
    select("#head").innerHTML =
      e +
      t +
      `<h2 class="${n && n.text.length >= 21 ? "long" : ""}">${n ? De(n.text) : "一起做早操，跟着节拍数一数！"}</h2>` +
      m("speak", n ? "听题" : "听玩法", "sound", "listen");
  }
  function Be(e) {
    return !n || v ? ((e % 8) + Math.floor(e / 8) * 3) % 8 : i.order[e];
  }
  function W(e) {
    return n != null && n.numbered ? e + 1 + " 号" : ge[e];
  }
  function Ie() {
    let e = g === 1 ? "队首" : "左边",
      t = g === 1 ? "队尾" : "右边";
    return v
      ? '<span class="axes">从下往上数排 ↑　从左往右数列 →</span>'
      : n
        ? `<span class="l">${e}${d("next")}</span><span class="r">${d("next")}${t}</span>`
        : '<span class="axes" id="exerciseStep">' + d("music") + " 准备集合</span>";
  }
  function X() {
    const e = v ? n.cols : n ? n.n : a.cols,
      t = v ? n.rows : n ? 1 : a.rows;
    select("#field").className =
      (v ? "grid " : n ? "single " : "exercise ") +
      (t >= 3 ? "deep " : "") +
      ((n == null ? undefined : n.n) >= 7 && !v ? "dense " : "");
    select("#directions").innerHTML = Ie();
    const s = select("#team");
    s.style.cssText = `--cols:${e};--rows:${t}`;
    s.innerHTML = E(
      t,
      (o) =>
        `<div class="rank">${E(e, (l) => {
          let u = o * e + l,
            M = Be(u),
            A = W(M);
          const $ = v ? "从下第 " + (o + 1) + " 排，从左第 " + (l + 1) + " 列" : n ? A : "做操的同学";
          return `<button ${n ? `data-kid="${u}" aria-label="${$}"` : 'tabindex="-1"'} data-who="${M}" class="student ${(n == null ? undefined : n.focus) === u ? "focus" : ""}" ${!n || i.done ? "disabled" : ""}>
  <span class="unit">${ve(M, n == null ? undefined : n.numbered)}<i class="badge"></i></span>${!v && n ? `<span class="name">${A}</span>` : ""}</button>`;
        })}</div>`,
    );
    n ? J() : select("#marks").replaceChildren();
  }
  function J() {
    const e = i.hint || i.done;
    b("[data-kid]").forEach((t, s) => {
      const o = i.sel.includes(s);
      t.classList.toggle("chosen", o);
      t.setAttribute("aria-pressed", o);
      t.disabled = i.done;
      let l = "";
      if (n.focus === s) l = d("star");
      else if (!v && e && !n.numbered) {
        const u =
          n.side === "右" ||
          (y === 9 && s >= 4) ||
          ["reverse", "back"].includes(n.method) ||
          (f === "sort" && n.text.includes("从右"));
        l = u ? n.n - s : s + 1;
        t.classList.toggle("countRight", u);
      } else o && (l = d("check"));
      t.querySelector(".badge").innerHTML = l;
      t.classList.toggle("hasnum", typeof l == "number");
      t.classList.toggle("numbered", f === "number" && o);
    });
    select("#marks").innerHTML = v
      ? `<div class="first">前面</div>${e ? E(n.rows, (t) => `<b class="rowid" style="--p:${((t + 0.5) / n.rows) * 100}%">${t + 1}</b>`) + E(n.cols, (t) => `<b class="colid" style="--p:${((t + 0.5) / n.cols) * 100}%">${t + 1}</b>`) : ""}`
      : "";
  }
  function Qe() {
    return f === "number"
      ? i.sel.length
        ? "已点数 " + i.sel.length + " 人"
        : "可以点同学帮忙计数"
      : f === "sort"
        ? i.sel.length
          ? "再点一位，和" + W(i.order[i.sel[0]]) + "换位"
          : "点两位同学交换，或直接拖动"
        : i.sel.length
          ? "已选 " + i.sel.length + " 位同学"
          : n.multi
            ? "可以选多位，再点一次取消"
            : "点击同学，选出正确的位置";
  }
  function Ee() {
    const e = i.done,
      t =
        f === "number" && !e
          ? `<div id="answers">${i.opts.map((o) => `<button data-num="${o}" aria-pressed="${o === i.num}">${n.ordinal ? "第 " + o + " 位" : o + " 人"}</button>`).join("")}</div>`
          : "",
      s = e
        ? ""
        : `<div class="info">${d(f === "sort" ? "flip" : "touch")}<span id="status">${Qe()}</span>${m("undo", f === "sort" ? "撤销" : "重选", f === "sort" ? "undo" : "redo", "plain")}</div>`;
    select("#panel").innerHTML =
      `<div id="feedback" role="status" hidden></div>${t}<div class="foot">${s}<div class="actions">${e ? m("again", "再玩", "redo", "hint") + m("next", Q() === 40 ? "查看奖章" : T === 9 ? "查看成绩" : "下一关", "next", "primary") : m("hint", "提示", "bulb", "hint") + m("check", "检查答案", "check", "primary")}</div></div>`;
    e ? V("答对啦！" + n.why, "good") : (He(), i.hint && V(ie(), "tip"));
  }
  function He() {
    select("#status").textContent = Qe();
    select("[data-act=undo]").disabled = !(i.sel.length || i.num !== null || i.history.length);
    b("[data-num]").forEach((e) => e.setAttribute("aria-pressed", +e.dataset.num === i.num));
  }
  function V(e, t) {
    const s = select("#feedback");
    s.hidden = false;
    s.className = t;
    s.textContent = e;
  }
  function _() {
    requestAnimationFrame(() => {
      const e = select("#panel");
      e.getBoundingClientRect().bottom > innerHeight - 5 &&
        e.scrollIntoView({
          block: "end",
        });
    });
  }
  function ie() {
    if (f === "sort" && !n.numbered) {
      let e = n.rules.find(([s, o]) => i.order[s] !== o);
      const t = e && n.text.includes("从右") ? "从右数第 " + (n.n - e[0]) : e ? "从左数第 " + (e[0] + 1) : "";
      return e ? "找到" + ge[e[1]] + "，把这位同学换到" + t + " 位。" : "位置都已排好，可以检查答案了。";
    }
    return n.hint;
  }
  function Se() {
    i.hint = true;
    J();
    V(ie(), "tip");
    H("tap");
    z();
    _();
  }
  function N(e = "tap") {
    i.hint ? V(ie(), "tip") : (select("#feedback").hidden = true);
    He();
    J();
    z();
    H(e);
  }
  function Xe(e) {
    if (!(!n || i.done)) {
      if (f === "sort" && i.sel.length && i.sel[0] !== e) return Ze(i.sel[0], e);
      i.sel.includes(e)
        ? (i.sel = i.sel.filter((t) => t !== e))
        : n.multi || f === "number"
          ? i.sel.push(e)
          : (i.sel = [e]);
      N();
    }
  }
  function Ze(e, t) {
    if (i.done || f !== "sort" || e === t) return;
    w();
    const s = b("[data-kid]").map((o) => o.getBoundingClientRect().left);
    i.history.push(i.order.slice());
    i.history.length > 45 && i.history.shift();
    [i.order[e], i.order[t]] = [i.order[t], i.order[e]];
    i.sel = [];
    X();
    N("sail");
    for (const [o, l] of [
      [e, t],
      [t, e],
    ]) {
      const u = select('[data-kid="' + o + '"]');
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches && u.animate) {
        const M = s[l] - s[o];
        u.animate(
          [
            {
              transform: `translateX(${M}px)`,
            },
            {
              transform: `translate(${M / 2}px, ${o === e ? -22 : 8}px)`,
            },
            {
              transform: "none",
            },
          ],
          {
            duration: 320,
            easing: "ease-in-out",
          },
        );
      }
    }
    select("#live").textContent = W(i.order[e]) + "和" + W(i.order[t]) + "交换了位置";
  }
  function Je() {
    f === "sort" && !i.sel.length && i.history.length && ((i.order = i.history.pop()), X());
    i.sel = [];
    i.num = null;
    N();
  }
  function Ne() {
    if (!n || i.done) return;
    w();
    let e = false,
      t = "";
    if (f === "pick")
      ((e = n.answer.length === i.sel.length && n.answer.every((s) => i.sel.includes(s))),
        i.sel.length
          ? n.multi && i.sel.length !== n.answer.length
            ? (t = "你选了 " + i.sel.length + " 位。再看看题目要选几位。")
            : v
              ? (t = "先从下面数排，再从左边数列。换个位置试试。")
              : !n.multi && n.side
                ? (t =
                    "你点的是从" +
                    n.side +
                    "边数第 " +
                    (n.side === "左" ? i.sel[0] + 1 : n.n - i.sel[0]) +
                    " 位。再数一遍吧。")
                : (t = n.hint)
          : (t = "先点一下你选的同学吧。"));
    else if (f === "number")
      ((e = i.num === n.answer), (t = i.num === null ? "先点选下方的数字答案。" : "再数一遍。" + n.hint));
    else if (((e = n.rules.every(([s, o]) => i.order[s] === o)), !e)) {
      const [s, o] = n.rules.find(([l, u]) => i.order[l] !== u);
      t =
        W(o) +
        "的位置还需要调整。" +
        (n.numbered
          ? n.hint
          : n.text.includes("从右")
            ? "从右数，应该站第 " + (n.n - s) + " 位。"
            : "从左数，应该站第 " + (s + 1) + " 位。");
    }
    if (!e) {
      V(t, "bad");
      H("retry");
      _();
      return;
    }
    if (
      ((i.done = true),
      (i.history = []),
      (a.stars[y] = true),
      f !== "pick" && (i.sel = []),
      be(),
      xe(),
      J(),
      Ee(),
      z(),
      H(Q() === 40 || T === 9 ? "crown" : "star"),
      select("#team").classList.add("cheer"),
      setTimeout(() => select("#team").classList.remove("cheer"), 1e3),
      !matchMedia("(prefers-reduced-motion: reduce)").matches)
    )
      for (let s = 0; s < 17; s++) {
        const o = document.createElement("i");
        o.className = "spark";
        o.style.cssText = `left:${3 + Math.random() * 94}%;background:${te[s % 8]};animation-delay:${Math.random() * 0.3}s;--x:${Math.random() * 120 - 60}px`;
        document.body.appendChild(o);
        setTimeout(() => o.remove(), 1700);
      }
    _();
  }
  let c = null,
    I = false;
  function K() {
    var e;
    c &&
      ((e = c.ghost) == null || e.remove(),
      c.el.classList.remove("moving"),
      b(".drop").forEach((t) => t.classList.remove("drop")),
      (c = null));
  }
  document.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.isPrimary || ((I = false), j || f !== "sort" || i.done)) return;
    let t = e.target.closest("[data-kid]");
    t &&
      ((c = {
        el: t,
        sx: e.clientX,
        sy: e.clientY,
        id: e.pointerId,
        from: +t.dataset.kid,
      }),
      t.setPointerCapture(e.pointerId));
  });
  document.addEventListener("pointermove", (e) => {
    var s;
    if (!c || c.id !== e.pointerId) return;
    if (!c.ghost) {
      if (Math.hypot(e.clientX - c.sx, e.clientY - c.sy) < 8) return;
      const o = document.createElement("div"),
        l = c.el.querySelector(".unit").getBoundingClientRect();
      o.className = "ghost";
      o.style.width = l.width + "px";
      o.style.height = l.height + "px";
      o.innerHTML = ve(i.order[c.from], n.numbered);
      document.body.appendChild(o);
      c.ghost = o;
      c.el.classList.add("moving");
    }
    c.ghost.style.left = e.clientX + "px";
    c.ghost.style.top = e.clientY + "px";
    const t =
      (s = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : s.closest("[data-kid]");
    b("[data-kid]").forEach((o) => o.classList.toggle("drop", o === t && t !== c.el));
  });
  document.addEventListener("pointerup", (e) => {
    var o;
    if (!c || c.id !== e.pointerId) return;
    if (!c.ghost) return K();
    I = true;
    const t = c.from,
      s = (o = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : o.closest("[data-kid]");
    K();
    s && Ze(t, +s.dataset.kid);
  });
  document.addEventListener("pointercancel", K);
  window.addEventListener("blur", K);
  let L = false,
    x = false,
    D = false,
    P = 0,
    ee = 0,
    re,
    Y = -1,
    S = false;
  const Ye = ["侧平举", "左右伸展", "原地踏步", "舒展收操"];
  function pe(e, t, s, o, l) {
    return `<div class="stepper"><span>${t}</span><button data-step="${e}" data-d="-1" aria-label="减少${t}" ${s === o ? "disabled" : ""}>${d("less")}</button><strong>${s}</strong><button data-step="${e}" data-d="1" aria-label="增加${t}" ${s === l ? "disabled" : ""}>${d("add")}</button></div>`;
  }
  function R() {
    const e = L || x;
    select("#panel").innerHTML =
      `<div id="beats">${E(8, (t) => `<i>${t + 1}</i>`)}</div><div class="foot"><div class="formation">${e ? '<strong id="group"></strong>' : pe("rows", "排数", a.rows, 1, 3) + pe("cols", "每排人数", a.cols, 2, 6)}<span class="formula">${a.cols} × ${a.rows} = ${a.rows * a.cols} 人</span></div><div class="actions">${e ? m("stop", "停止", "stop", "hint") + m(x ? "resume" : "pause", x ? "继续" : "暂停", x ? "play" : "pause", "primary") : m("start", D ? "再做一次" : "开始做操", "play", "primary")}</div></div>`;
    e
      ? qe(Math.max(0, Y))
      : (select("#exerciseStep").innerHTML = d("music") + (D ? "完成 4 个八拍，共 32 拍！" : "准备集合"));
  }
  function qe(e) {
    Y = e;
    const t = Math.floor(e / 8);
    select("#exerciseStep").innerHTML = d("music") + (x ? "已暂停 · " : "") + Ye[t];
    select("#group").textContent = "第 " + (t + 1) + " 个八拍";
    b("#beats i").forEach((s, o) => (s.className = o === e % 8 ? "beat" : o < e % 8 ? "played" : ""));
  }
  function me(e) {
    const t = [17, 17, 0, 0, 0, 0, 0, 0],
      s = [90, 90, 0, 0, 0, 0, 0, -1],
      o = [137, 137, -4, -4, 0, 0, 0, -2];
    if (e < 0 || e > 31) return t;
    const l = e % 4;
    return e < 8
      ? [s, o, s, t][l]
      : e < 16
        ? [[145, 48, 1, -62, 11, 0, 0, 0], t, [48, 145, -62, 1, -11, 0, 0, 0], t][l]
        : e < 24
          ? [[26, 54, -42, 51, 1, 13, 0, 1], t, [54, 26, 51, -42, -1, 0, 13, 1], t][l]
          : [s, o, s, t][l];
  }
  function Fe(e) {
    const t = e / 500,
      s = Math.min(31, Math.floor(t));
    Y !== s && qe(s);
    const o = me(s - 1),
      l = me(s),
      u = Math.min(1, (t - s) / 0.78),
      M = u * u * (3 - 2 * u),
      A = o.map((h, Ce) => h + (l[Ce] - h) * M),
      $ = select("#team").style;
    for (let h = 0; h < 8; h++)
      $.setProperty(
        ["--aL", "--aR", "--bL", "--bR", "--tilt", "--kL", "--kR", "--lift"][h],
        (h < 4 || h === 5 || h === 6 ? -A[h] : A[h]).toFixed(2) + (h < 5 ? "deg" : "px"),
      );
  }
  function Te() {
    if (L) {
      if (((P = S ? p.currentTime * 1e3 : performance.now() - ee), P >= 15998)) {
        Ae();
        return;
      }
      Fe(P);
      re = requestAnimationFrame(Te);
    }
  }
  function Oe() {
    const e = select("#team");
    for (const t of ["--aL", "--aR", "--bL", "--bR", "--tilt", "--kL", "--kR", "--lift"])
      e.style.removeProperty(t);
  }
  function F() {
    cancelAnimationFrame(re);
    L = false;
    x = false;
    D = false;
    p.pause();
    p.onended = null;
    P = 0;
    Y = -1;
    S = false;
    Oe();
  }
  function Ae() {
    L && (F(), (D = true), R(), H("star"), b("#beats i").forEach((e) => e.classList.add("played")));
  }
  function Me(e = false) {
    w();
    q.pause();
    e || (F(), p.getAttribute("src") || (p.src = ne("rhythm")), (p.currentTime = 0));
    x = false;
    L = true;
    p.muted = !a.sound;
    p.volume = 0.74;
    p.onended = Ae;
    ee = performance.now() - P;
    R();
    const t = () => {
      L && ((S = false), (ee = performance.now() - P), oe("音乐暂时无法播放，跟着数字做操吧"));
    };
    p.onerror = t;
    p.play()
      .then(() => {
        L && (S = true);
      })
      .catch((s) => {
        s.name !== "AbortError" && t();
      });
    Te();
  }
  function O() {
    L && (cancelAnimationFrame(re), (L = false), (x = true), p.pause(), R());
  }
  function U() {
    w();
    j = null;
    select(".shade").hidden = true;
    document.body.classList.remove("open");
    select("main").removeAttribute("inert");
    B &&
      B.isConnected &&
      B.focus({
        preventScroll: true,
      });
  }
  function le(e, t, s) {
    w();
    L && O();
    j || (B = document.activeElement);
    j = e;
    const o = select("#popup");
    o.className = e;
    o.innerHTML = `<div class="dh"><h2 id="heading">${t}</h2><button aria-label="关闭" data-act="close">${d("close")}</button></div>${s}`;
    select(".shade").hidden = false;
    document.body.classList.add("open");
    select("main").setAttribute("inert", "");
    o.scrollTop = 0;
    o.focus({
      preventScroll: true,
    });
  }
  function Ue() {
    le(
      "catalog",
      "我的关卡",
      `<div class="prize">${d("star")}已收集 ${Q()} / 40 颗星</div>${E(4, (e) => `<h3>${d(se[e])}${G[e]}</h3><div class="levels">${E(10, (t) => `<button data-level="${e * 10 + t}" class="${a.stars[e * 10 + t] ? "won" : ""}" aria-current="${y === e * 10 + t}">${a.stars[e * 10 + t] ? d("star") : ""}${t + 1}</button>`)}</div>`)}<p>点数字可以直接选关。每关首次答对得一颗星，进度自动保存在当前浏览器中。</p>`,
    );
  }
  function $e() {
    le(
      "help",
      "怎么玩？",
      `<div class="how">${["根据题目点一位或多位同学。“第 3 位”只选一个人，“前 3 位”要选三个人。", "画面左边是队首，右边是队尾。星星标出题目里的同学。可以逐个点人做标记，最后选择数字。", "先点一位同学，再点另一位，就能交换位置。也可以直接把同学拖到要换的位置。", "最下面是第 1 排，最左边是第 1 列。横着看排，竖着看列。", "调整排数和每排人数，看看一共有多少人。跟着音乐数四个八拍，随时可以暂停。"].map((e, t) => `<div>${d(se[t])}<p><b>${G[t]}</b>${e}</p></div>`).join("")}</div><div class="db">${m("how", "听玩法", "sound", "hint")}${m("close", "知道啦", "check", "primary")}</div>`,
    );
  }
  function C(e, t = false) {
    U();
    t && delete a.games[e];
    a.m = Math.floor(e / 10);
    e < 40 && (a.at[a.m] = e % 10);
    ke();
    H("tap");
    window.scrollTo(0, 0);
  }
  function _e() {
    if (T < 9 && Q() < 40) return C(y + 1);
    const e = Q() === 40,
      t = Array.from(
        {
          length: 10,
        },
        (s, o) => a.stars[g * 10 + o],
      ).filter(Boolean).length;
    le(
      "result",
      e ? "数学小队长" : "本组成绩",
      `<div class="award">${d("star")}<h3>${e ? "40 关全部通过！" : G[g] + " · " + t + " / 10 关"}</h3><p>${e ? "小队长，带大家做一套早操吧！" : "累计收集了 " + Q() + " 颗星。"}</p></div><div class="db">${m("map", "选关", "rows", "hint")}${m("advance", e ? "去做早操" : "继续挑战", "next", "primary")}</div>`,
    );
  }
  const et = {
    map: Ue,
    help: $e,
    close: U,
    check: Ne,
    hint: Se,
    undo: Je,
    next: _e,
    start: () => Me(),
    pause: O,
    resume: () => Me(true),
    stop: () => {
      F();
      R();
    },
    sound: () => {
      a.sound = !a.sound;
      we();
      z();
      q.pause();
      H("tap");
      oe(a.sound ? "已开启音乐和音效" : "已静音，仍可点听题");
    },
    speak: (e) => he(e, n ? "q" + y : "move"),
    how: (e) => he(e, "help"),
    again: () => C(y, true),
    advance: () => {
      for (let e = 1; e <= 40; e++) {
        const t = (y + e) % 40;
        if (!a.stars[t]) return C(t);
      }
      C(40);
    },
  };
  document.addEventListener("click", (e) => {
    if (I && e.detail) {
      I = false;
      return;
    }
    if (e.target === select(".shade")) return U();
    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    const s = t.dataset;
    s.act
      ? et[s.act](t)
      : "kid" in s
        ? Xe(+s.kid)
        : "num" in s
          ? ((i.num = +s.num), N())
          : "mode" in s
            ? +s.mode !== g && C(+s.mode * 10 + (a.at[+s.mode] || 0))
            : "level" in s
              ? C(+s.level)
              : "step" in s && ((a[s.step] += +s.d), (D = false), z(), X(), R(), H("tap"));
  });
  document.addEventListener("keydown", (e) => {
    if (j) {
      if (e.key === "Escape") U();
      else if (e.key === "Tab") {
        const t = b("#popup button"),
          s = t[0],
          o = t[t.length - 1];
        e.shiftKey && [s, select("#popup")].includes(document.activeElement)
          ? (o.focus(), e.preventDefault())
          : !e.shiftKey && document.activeElement === o && (s.focus(), e.preventDefault());
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (w(), q.pause(), O(), K());
  });
  function Pe() {
    const e = matchMedia("(max-width:760px)").matches ? "art/yard-s.webp" : "art/yard.webp";
    select("#yard").dataset.img !== e && ((select("#yard").src = Le(e)), (select("#yard").dataset.img = e));
  }
  select("#whistle").innerHTML = ze;
  document.body.insertAdjacentHTML("afterbegin", je);
  b("[data-icon]").forEach((e) => e.insertAdjacentHTML("afterbegin", d(e.dataset.icon)));
  window.addEventListener("resize", Pe);
  Pe();
  we();
  ke();
})();
