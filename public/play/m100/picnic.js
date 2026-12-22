(() => {
  const Zt = {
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
    A = (t) => `<svg aria-hidden="true" viewBox="0 0 24 24" class="ico ${t}"><path d="${Zt[t]}"/></svg>`,
    select = (t) => document.querySelector(t),
    C = (t) => Array.from(document.querySelectorAll(t)),
    bt = null,
    xt = (t) => (bt ? bt[t] : "audio/" + t + ".mp3"),
    lt = [
      "art/picnic0.webp",
      "art/picnic1.webp",
      "art/picnic2.webp",
      "art/picnic3.webp",
      "art/picnic4.webp",
      "art/picnic5.webp",
    ],
    h = ["草莓", "橙子", "猕猴桃", "西瓜", "蓝莓", "杨桃"],
    x = "颗片片片颗片",
    st = [
      [
        [
          [0, 3],
          [1, 2],
          [2, 2],
        ],
        [
          [3, 3],
          [4, 3],
        ],
        [
          [5, 4],
          [0, 2],
        ],
        [
          [1, 3],
          [2, 3],
          [4, 2],
        ],
        [
          [0, 2],
          [3, 4],
          [5, 2],
        ],
        [
          [2, 2],
          [4, 4],
          [5, 3],
        ],
        [
          [3, 2],
          [0, 4],
          [1, 3],
        ],
        [
          [1, 2],
          [4, 3],
          [5, 3],
          [2, 2],
        ],
        [
          [4, 5],
          [2, 2],
          [3, 4],
        ],
        [
          [0, 3],
          [1, 3],
          [4, 3],
          [5, 3],
        ],
      ],
      [
        [0, 3, 2],
        [3, 6, -2],
        [2, 4, 3],
        [4, 8, -3],
        [5, 5, 4],
        [1, 10, -4],
        [3, 7, 5],
        [0, 9, -6],
        [4, 6, 3, -4],
        [2, 10, -5, 3],
      ],
      [
        [2, [0, 6]],
        [3, [3, 6]],
        [2, [1, 8]],
        [4, [4, 8]],
        [3, [5, 9]],
        [4, [2, 12]],
        [2, [3, 6], [0, 4]],
        [3, [4, 6], [1, 3]],
        [4, [5, 4], [0, 8]],
        [3, [2, 6], [4, 6]],
      ],
      [
        [6, 0, 1, 2, 2],
        [8, 1, 1, 4, 4],
        [9, 3, 1, 3, 5],
        [8, 2, 3, 4, 0],
        [10, 4, 2, 5, 1],
        [6, 5, 2, 3, -1],
        [12, 2, 1, 4, -1],
        [10, 1, 3, 5, -1],
        [12, 0, 5, 6, -1],
        [12, 3, 2, 3, -1],
      ],
    ],
    J = ["照单摆", "加减法", "平均分", "分数盘", "自由拼"],
    ot = ["list", "math", "share", "pie", "palette"],
    k = (t, n, e = "", a = "") => `<button data-act="${t}" class="${a}">${e ? A(e) : ""}${n}</button>`,
    B = (t) => `<img src="${lt[t]}" alt="" draggable="false">`,
    rt = (t, n) => n + " " + x[t] + h[t],
    dt = (t, n) =>
      Array.from(
        {
          length: t,
        },
        (e, a) => n(a),
      ).join(""),
    ut = (t) => t.reduce((n, e) => n + e, 0),
    S = (t, n) => t.filter((e) => e === n).length,
    q = (t) => t.filter((n) => n !== null).length,
    Pt = "picnic-math-v1";
  let d = {
    m: 0,
    index: [0, 0, 0, 0, 0],
    games: {},
    stars: {},
    fx: true,
  };
  try {
    const t = JSON.parse(localStorage.getItem(Pt));
    t && t.games && t.stars && J[t.m] && (d = t);
  } catch {}
  function ct() {
    try {
      localStorage.setItem(Pt, JSON.stringify(d));
    } catch {}
  }
  let r,
    P,
    H,
    l,
    y,
    m,
    o,
    b,
    L,
    Q,
    I,
    j,
    gt,
    G = -1;
  const Ht = () => o.plates.flat(),
    D = () => o.plates[o.active],
    z = () => Object.keys(d.stars).length,
    Z = new Audio(),
    K = new Audio();
  function O() {
    K.pause();
    K.onended = null;
    K.onerror = null;
    Q && (Q.classList.remove("playing"), (Q.innerHTML = A("sound") + Q.dataset.label), (Q = null));
  }
  function Mt(t, n) {
    const e = Q === t;
    if ((O(), e)) return;
    Z.pause();
    Q = t;
    t.dataset.label = t.textContent;
    t.classList.add("playing");
    t.innerHTML = A("stop") + "停止";
    function a() {
      Q === t && (O(), T("音频未能播放，请检查音频文件"));
    }
    K.onended = O;
    K.onerror = a;
    K.src = xt(n);
    K.play().catch((i) => {
      i.name !== "AbortError" && a();
    });
  }
  function E(t) {
    !d.fx || Q || ((Z.volume = 0.56), (Z.src = xt(t)), Z.play().catch(() => {}));
  }
  function wt() {
    let t = select("#sound");
    t.innerHTML = A(d.fx ? "sound" : "mute");
    t.title = d.fx ? "关闭音效" : "开启音效";
    t.setAttribute("aria-label", t.title);
  }
  function T(t) {
    const n = select("#toast");
    clearTimeout(gt);
    n.hidden = false;
    n.textContent = t;
    gt = setTimeout(() => (n.hidden = true), 1800);
  }
  function Jt() {
    if (r === 0) return l;
    if (r === 1) return [[l[0], ut(l.slice(1))]];
    if (r === 2) return l.slice(1).map(([t, n]) => [t, n / l[0]]);
    if (r === 3) {
      const [t, n, e, a, i] = l,
        s = (t * e) / a;
      return [
        [n, s],
        [i, t - s],
      ];
    }
    return [];
  }
  function Qt(t = 7) {
    const n = Array.from(
      {
        length: m ? l[0] : 1,
      },
      () => [],
    );
    (y || r === 0 || r === 3) && (n[0] = Array(y ? t : L).fill(null));
    r === 0
      ? P
        ? b.forEach(([e, a], i) => {
            n[0][Math.floor((i * L) / b.length)] = e;
          })
        : (n[0] = [0, 1, null, 2, null, 0, null])
      : r === 1 && (n[0] = Array(l[1]).fill(l[0]));
    return {
      plates: n,
      active: 0,
      done: false,
      history: [],
    };
  }
  function ft() {
    O();
    G = -1;
    r = d.m;
    P = d.index[r];
    H = r * 10 + P;
    y = r === 4;
    m = r === 2;
    l = y ? null : st[r][P];
    b = Jt();
    L = r === 0 || r === 3 ? ut(b.map((t) => t[1])) : 12;
    o = d.games[H] || (d.games[H] = Qt());
    select("#tabs").innerHTML = J.map(
      (t, n) => `<button aria-pressed="${n === r}" data-mode="${n}">${A(ot[n])}${t}</button>`,
    ).join("");
    select(".game").className = "game mode" + r;
    select(".stars").innerHTML = A("star") + z() + "<small>/ 40</small>";
    select(".stars").setAttribute("aria-label", "已获得 " + z() + " 颗星，查看关卡");
    jt();
    Gt();
    tt();
    select(".bottom").classList.toggle("win", o.done);
    select("#actions").innerHTML = y
      ? k("clear", "清空", "trash", "hint") + k("export", "保存作品", "save", "primary")
      : o.done
        ? k("again", "再玩", "back", "hint") +
          k("next", z() === 40 ? "查看奖章" : P === 9 ? "本组成绩" : "下一关", "next", "primary")
        : k("hint", "提示", "bulb", "hint") + k("check", "检查拼盘", "check", "primary");
    o.done ? At(Xt(), "good") : Dt();
    ct();
  }
  function jt() {
    let t = y
        ? `<h2>${A("palette")}我的创意拼盘</h2>`
        : `<button data-act="map" id="level" aria-label="第 ${P + 1} 关，切换关卡">${A("flag")}第 ${P + 1} <small>/ 10 关</small> ${A("down")}</button><span class="progress">${dt(10, (e) => `<i class="${d.stars[10 * r + e] ? "passed" : e === P ? "here" : ""}"></i>`)}</span>`,
      n = "";
    r ||
      (n = `<div class="listrow n${l.length}">${l.map(([e, a]) => `<span class="f${e}">${B(e)}<span>${h[e]}<b> × ${a}</b></span></span>`).join("")}</div>`);
    r === 1 &&
      (n = `<div class="mathtext">${B(l[0])}<div>${h[l[0]]}原有 ${l[1]} ${x[l[0]]}，${l
        .slice(2)
        .map((e) => (e > 0 ? "放入 " : "取走 ") + Math.abs(e) + " " + x[l[0]])
        .join("，")}<strong>${_()} = ${o.done ? b[0][1] : "？"}</strong></div></div>`);
    m &&
      (n = `<div class="lines">把 ${l
        .slice(1)
        .map(([e, a]) => "<strong>" + rt(e, a) + "</strong>")
        .join(
          "和 ",
        )} 平均分到 <strong>${l[0]} 个盘</strong>里。${l.length > 2 ? "每种都要分得一样多。" : ""}</div>`);
    r === 3 &&
      (n = `<div class="lines">共 <strong>${l[0]} 份</strong>，${h[l[1]]}占 <span class="fraction" aria-label="${l[3]}分之${l[2]}"><b>${l[2]}</b><b>${l[3]}</b></span>，其余${l[4] < 0 ? "任选其他水果" : "放" + h[l[4]]}。</div>`);
    y &&
      (n = `<div class="sizes">选择盘格${[7, 12, 19].map((e) => `<button data-size="${e}" aria-pressed="${e === D().length}">${e} 格</button>`).join("")}</div>`);
    select("#mission").innerHTML =
      `<div class="taskhead">${t}${k("speak", "听题", "sound", "listen")}</div>${n}`;
  }
  function _() {
    return (
      l[1] +
      l
        .slice(2)
        .map((t) => (t > 0 ? " + " : " − ") + Math.abs(t))
        .join("")
    );
  }
  function Gt() {
    const t = m ? l.slice(1).map((e) => e[0]) : [0, 1, 2, 3, 4, 5],
      n = y
        ? "先选空位，再点水果"
        : m
          ? "选中餐盘，再点水果"
          : r === 1
            ? "点水果添加，点盘中水果取回"
            : "点击或拖动水果入盘";
    select("#fruitbox").innerHTML =
      `<div class="boxhead"><h2>${A("basket")}${m ? "待分水果" : "水果篮"}</h2><span>${n}</span></div><div class="produce">${t.map((e) => `<button class="f${e}" data-add="${e}" aria-label="放入${h[e]}">${B(e)}<span>${h[e]}</span>${A("add")}<small></small></button>`).join("")}</div>`;
  }
  function Y(t) {
    return l.slice(1).find((n) => n[0] === t)[1] - S(Ht(), t);
  }
  function tt(t = -1) {
    const n = o.plates,
      e = q(Ht());
    select("#sum").innerHTML =
      A("plate") +
      (m ? "已分" : "盘中") +
      "<b>" +
      e +
      "</b>" +
      (m ? " / " + ut(l.slice(1).map((i) => i[1])) : "") +
      " 份";
    select("[data-act=undo]").disabled = !o.history.length || o.done;
    select("[data-act=reset]").disabled = o.done;
    C("[data-add]").forEach((i) => {
      const s = +i.dataset.add;
      i.disabled = o.done || (m && Y(s) === 0);
      m && (i.querySelector("small").textContent = "剩 " + Y(s) + " " + x[s]);
    });
    const a = select("#stage");
    a.className = "stage plates" + n.length;
    a.innerHTML = n
      .map((i, s) => {
        const g = Lt(i.length),
          v = i
            .map((p, c) => {
              const [w, N, at, it] = g[c];
              return `<button class="spot ${p === null ? "blank" : "full"} ${!m && G === c ? "focus" : ""} ${s === o.active && t === c ? "pop" : ""}" data-index="${c}" data-dish="${s}" style="left:${w}%;top:${N}%;width:${at}%;--a:${it}deg" aria-label="${p === null ? "选择空位 " + (c + 1) : "取回" + h[p]}" ${o.done ? "disabled" : ""}>${p === null ? A("add") : B(p)}</button>`;
            })
            .join("");
        return `<div class="mat ${s === o.active ? "active" : ""}" data-p="${s}"><div class="dish"><button data-plate="${s}" class="china" aria-label="${m ? "选择第" + (s + 1) + "个盘" : "餐盘"}" ${!m || o.done ? "disabled" : ""}></button>${v}${i.length ? "" : '<span class="empty">' + (m ? "盘 " + (s + 1) : "点水果入盘") + "</span>"}</div>${m ? `<button class="tag" data-plate="${s}">${s === o.active ? A("check") : ""}${s + 1} 号盘 · ${i.length} 份</button>` : ""}</div>`;
      })
      .join("");
    m || a.insertAdjacentHTML("beforeend", Ut);
    select("#announcement").textContent =
      (m ? "当前第 " + (o.active + 1) + " 盘，" : "") + "共 " + q(D()) + " 份";
    ct();
  }
  function Lt(t) {
    const n = [];
    function e(a, i, s, g = -90) {
      for (let v = 0; v < a; v++) {
        const p = ((g + (360 * v) / a) * Math.PI) / 180;
        n.push([50 + i * Math.cos(p), 50 + i * Math.sin(p), s, [0, -9, 7, 0, 10, -6, 4][n.length % 7]]);
      }
    }
    if (
      (t === 1 && e(1, 0, 45),
      t === 2 && e(2, 19, 35, 0),
      t === 3 && e(3, 20, 32),
      t === 4 && e(4, 22, 29, -45),
      t === 5 && e(5, 24, 26),
      t >= 6 && t <= 9)
    ) {
      const a = [23, 24, 22, 20][t - 6];
      e(1, 0, a + 1);
      e(t - 1, t >= 8 ? 27 : 25, a);
    }
    t === 10 && (e(2, 10, 18, 0), e(8, 29, 19, -67.5));
    (t === 11 || t === 12) && (e(3, 10.6, 17.4), e(t - 3, 29.6, 18.3));
    t === 19 && (e(1, 0, 14), e(6, 15, 14), e(12, 30, 14.4));
    return n;
  }
  const Ut =
      '<svg class="utensils" aria-hidden="true" viewBox="0 0 500 388"><defs><linearGradient id="wood"><stop stop-color="#dc893c"/><stop offset=".25" stop-color="#ffdc91"/><stop offset=".66" stop-color="#ffbd65"/><stop offset="1" stop-color="#dc8036"/></linearGradient><linearGradient id="scoop" x2=".8" y2=".2"><stop stop-color="#d67731"/><stop offset="1" stop-color="#ffcf7e"/></linearGradient></defs><g fill="url(#wood)" stroke="#cf7832" stroke-width="2" stroke-linejoin="round"><path d="M28 85Q31 78 34 85L35 134Q37 138 39 134L41 85Q44 80 46 85L48 134Q50 138 52 134L54 85Q56 80 59 85L60 134Q62 138 64 134L66 85Q69 80 72 85L74 141Q75 151 62 161Q55 165 56 180L63 294Q63 315 50 315Q37 315 37 294L44 180Q45 165 38 161Q25 151 26 141Z" transform="rotate(-6 50 200) translate(-9 0)"/><g transform="rotate(6 450 200) translate(7 0)"><path d="M420 135C420 64 480 64 480 135Q480 156 465 164Q455 170 456 185L463 295Q463 315 450 315Q437 315 437 295L444 185Q445 170 435 164Q420 156 420 135Z"/><ellipse cx="450" cy="128" rx="23" ry="34" stroke="none" fill="url(#scoop)"/></g></g></svg>',
    X = () => y || r === 0 || r === 3;
  function F() {
    o.history.push({
      plates: o.plates.map((t) => t.slice()),
      active: o.active,
    });
    o.history.length > 40 && o.history.shift();
  }
  function Dt() {
    select("#feedback").hidden = true;
  }
  function R(t = -1) {
    G = -1;
    Dt();
    E("tap");
    tt(t);
    y && C("[data-size]").forEach((n) => n.setAttribute("aria-pressed", +n.dataset.size === D().length));
  }
  function Ct(t) {
    o.done || ((o.active = t), tt(), E("tap"));
  }
  function Et(t, n = o.active, e = G) {
    if (o.done || (m && Y(t) <= 0)) return;
    const a = o.plates[n];
    if (X()) {
      if ((e < 0 && (e = a.indexOf(null)), e < 0)) {
        T("盘子满啦，点盘里的水果可以取回");
        return;
      }
    } else if (a.length >= L) {
      T("盘子满啦，先取回几份吧");
      return;
    }
    F();
    o.active = n;
    X() ? (a[e] = t) : (a.push(t), (e = a.length - 1));
    R(e);
  }
  function zt(t, n) {
    if (o.done) return;
    const e = o.plates[t];
    if (e[n] === null) {
      G = G === n ? -1 : n;
      tt();
      E("tap");
      return;
    }
    F();
    o.active = t;
    X() ? (e[n] = null) : e.splice(n, 1);
    R();
  }
  function Rt(t, n, e, a) {
    if (o.done) return;
    let i = o.plates[t],
      s = o.plates[e];
    (t === e && (n === a || (a < 0 && !X()))) ||
      (a < 0 && X() && (a = s.indexOf(null)),
      !(t === e && a < 0) &&
        (F(),
        (o.active = e),
        t === e ? ([i[n], s[a]] = [s[a], i[n]]) : (s.push(i[n]), i.splice(n, 1), (a = s.length - 1)),
        R(a)));
  }
  function Nt() {
    o.done || !o.history.length || (Object.assign(o, o.history.pop()), R());
  }
  function Vt(t) {
    const n = D().filter((e) => e !== null);
    if (t !== D().length) {
      if (t < n.length) {
        T("先取回 " + (n.length - t) + " 份，再换小盘");
        return;
      }
      F();
      o.plates = [n.concat(Array(t - n.length).fill(null))];
      R();
    }
  }
  function yt() {
    o.done || (F(), (o.plates = Qt(D().length).plates), (o.active = 0), R());
  }
  function At(t, n = "tip") {
    const e = select("#feedback");
    e.textContent = t;
    e.className = n;
    e.hidden = false;
  }
  function Ot() {
    requestAnimationFrame(() => {
      const t = select(".bottom");
      t.getBoundingClientRect().bottom > innerHeight - 4 &&
        t.scrollIntoView({
          block: "end",
          behavior: "auto",
        });
    });
  }
  function Kt() {
    if (m) {
      for (let [i] of b) if (Y(i) > 0) return "还有 " + rt(i, Y(i)) + " 没分完。点餐盘，再点水果。";
      for (let [i, s] of b) {
        const g = o.plates.findIndex((v) => S(v, i) > s);
        if (g >= 0) {
          let v = o.plates.findIndex((p) => S(p, i) < s);
          return g + 1 + " 号盘的" + h[i] + "较多，试着移一些到 " + (v + 1) + " 号盘。";
        }
      }
      return "";
    }
    const t = D(),
      n = q(t);
    if (r === 3 && n < L) return "还空着 " + (L - n) + " 格，先把 " + L + " 份摆满。";
    const e = t.find((i) => i !== null && !b.some(([s]) => s === i || s < 0));
    if (e !== undefined) return "这关用不到" + h[e] + "，点盘里的" + h[e] + "取回吧。";
    if (r === 3) {
      const [i, s, g, v] = l;
      return S(t, s) === b[0][1]
        ? ""
        : h[s] +
            "现在占 " +
            S(t, s) +
            "/" +
            i +
            "，试着把 " +
            i +
            " 份平均分成 " +
            v +
            " 组，取其中 " +
            g +
            " 组。";
    }
    const a = b.map(([i, s]) => [i, S(t, i) - s]);
    for (const [i, s] of a)
      if (s > 0)
        return r === 1
          ? "现在有 " + n + " " + x[i] + "，多了些，再算一下 " + _() + "。"
          : h[i] + "多了 " + s + " " + x[i] + "，点盘里的水果取回吧。";
    for (const [i, s] of a)
      if (s < 0)
        return r === 1
          ? "现在有 " + n + " " + x[i] + "，还少一些。再看一遍题目吧。"
          : h[i] + "还差 " + -s + " " + x[i] + "，加油！";
    return "";
  }
  function Yt() {
    let t = "";
    r === 0 && (t = Kt() || "数量都对上了，快检查拼盘吧！");
    r === 1 &&
      (t =
        _() +
        "，从 " +
        l[1] +
        " 开始，" +
        l
          .slice(2)
          .map((n) => (n > 0 ? "向后加 " : "减去 ") + Math.abs(n))
          .join("，再") +
        "。点盘中水果可以取回。");
    m &&
      (t =
        "每次给每个盘都放一份同样的水果。" +
        l
          .slice(1)
          .map(([n, e]) => h[n] + "每盘有 " + e + " ÷ " + l[0] + " = " + e / l[0] + " " + x[n] + "。")
          .join(""));
    r === 3 &&
      (t =
        "每格算一份。" +
        l[0] +
        " ÷ " +
        l[3] +
        " = " +
        l[0] / l[3] +
        "，" +
        h[l[1]] +
        "要放 " +
        l[2] +
        " 组，每组 " +
        l[0] / l[3] +
        " 份。");
    At(t);
    E("tap");
    Ot();
  }
  function Xt() {
    return r
      ? r === 1
        ? "算对啦！" + _() + " = " + b[0][1] + "，盘里有 " + rt(...b[0]) + "。"
        : m
          ? "分得一样多！" +
            l
              .slice(1)
              .map(([t, n]) => h[t] + "每盘 " + n + " ÷ " + l[0] + " = " + n / l[0] + " " + x[t] + "。")
              .join("")
          : "答对啦！" +
            l[0] +
            " ÷ " +
            l[3] +
            " × " +
            l[2] +
            " = " +
            b[0][1] +
            "，其中 " +
            b[0][1] +
            " 份是" +
            h[l[1]] +
            "。"
      : "拼对啦！" + b.map((t) => t[1]).join(" + ") + " = " + L + "，共 " + L + " 份水果。";
  }
  function Ft() {
    if (o.done || y) return;
    O();
    const t = Kt();
    if (t) (At(t, "bad"), E("retry"));
    else if (
      ((d.stars[H] = true),
      (o.done = true),
      (o.history = []),
      ft(),
      E(P === 9 || z() === 40 ? "crown" : "star"),
      !matchMedia("(prefers-reduced-motion: reduce)").matches)
    )
      for (let n = 0; n < 16; n++) {
        const e = document.createElement("i");
        e.className = "glint";
        e.innerHTML = A("star");
        e.style.cssText = `left:${Math.random() * 96}%;animation-delay:${Math.random() * 0.36}s`;
        document.body.appendChild(e);
        setTimeout(() => e.remove(), 1800);
      }
    Ot();
  }
  let f,
    M,
    $ = false,
    Tt;
  function W() {
    M == null || M.remove();
    M = null;
    f = null;
    cancelAnimationFrame(Tt);
    document.body.classList.remove("dragging");
    C(".hovered").forEach((t) => t.classList.remove("hovered"));
  }
  function mt() {
    var a;
    if (!f) return;
    const { x: t, y: n } = f,
      e = (a = document.elementFromPoint(t, n)) == null ? undefined : a.closest("[data-index],[data-p]");
    C(".hovered").forEach((i) => i.classList.remove("hovered"));
    e == null || e.classList.add("hovered");
    return e;
  }
  function Wt() {
    M &&
      ((f.y < 45 || f.y > innerHeight - 45) && (window.scrollBy(0, f.y < 45 ? -8 : 8), mt()),
      (Tt = requestAnimationFrame(Wt)));
  }
  document.addEventListener("pointerdown", (t) => {
    if (!t.isPrimary || t.button !== 0 || (($ = false), o.done || j)) return;
    const n = t.target.closest("[data-add]:not(:disabled),.spot.full");
    if (!n) return;
    let { add: e, dish: a, index: i } = n.dataset,
      s = e !== undefined ? +e : o.plates[+a][+i];
    f = {
      id: t.pointerId,
      b: n,
      f: s,
      from: e === undefined ? +a : -1,
      idx: +i,
      x0: t.clientX,
      y0: t.clientY,
    };
    n.setPointerCapture(t.pointerId);
  });
  document.addEventListener(
    "pointermove",
    (t) => {
      if (!(!f || f.id !== t.pointerId)) {
        if (((f.x = t.clientX), (f.y = t.clientY), !M)) {
          if (Math.hypot(f.x - f.x0, f.y - f.y0) < 8) return;
          M = document.createElement("img");
          M.className = "ghost";
          M.src = lt[f.f];
          document.body.appendChild(M);
          document.body.classList.add("dragging");
          Wt();
        }
        M.style.left = f.x + "px";
        M.style.top = f.y + "px";
        mt();
      }
    },
    {
      passive: true,
    },
  );
  document.addEventListener("pointerup", (t) => {
    var p;
    if (!f || f.id !== t.pointerId) return;
    if (!M) {
      W();
      return;
    }
    const { from: n, idx: e, f: a } = f;
    f.x = t.clientX;
    f.y = t.clientY;
    const i = mt(),
      s = i == null ? undefined : i.closest("[data-p]"),
      g = (i == null ? undefined : i.dataset.index) == null ? -1 : +i.dataset.index,
      v = (p = document.elementFromPoint(t.clientX, t.clientY)) == null ? undefined : p.closest("#fruitbox");
    if ((($ = true), W(), s)) {
      let c = +s.dataset.p;
      n < 0 ? Et(a, c, g) : Rt(n, e, c, g);
    } else n >= 0 && v && zt(n, e);
  });
  document.addEventListener("pointercancel", W);
  window.addEventListener("blur", W);
  function et() {
    O();
    j = null;
    select("#veil").hidden = true;
    document.body.classList.remove("open");
    select("main").removeAttribute("inert");
    I &&
      I.isConnected &&
      I.focus({
        preventScroll: true,
      });
  }
  function nt(t, n, e) {
    O();
    W();
    j || (I = document.activeElement);
    j = t;
    const a = select("#dialog");
    a.className = t;
    a.innerHTML = `<div class="dhead"><h2 id="dialogTitle">${n}</h2><button aria-label="关闭" data-act="close">${A("close")}</button></div>${e}`;
    select("#veil").hidden = false;
    document.body.classList.add("open");
    select("main").setAttribute("inert", "");
    a.scrollTop = 0;
    a.focus({
      preventScroll: true,
    });
  }
  function It() {
    nt(
      "helpbox",
      "小厨师手册",
      `<p class="instruction">点水果放入，点盘里的水果取回。拖到已有水果的格子上可以替换。每关答对得一颗星，提示不扣星。</p>${["照单摆|照着图片旁的数量补齐拼盘。每颗水果或每片水果算一份。", "加减法|从盘里已有的数量开始，放入就加，取走就减。", "平均分|点选一个盘再放水果。每种水果都要分完，并且每盘同一种水果的数量要相同。", "分数盘|每格算一份，按水果的份数计算分数。把所有格子放满。", "自由拼|点空格，再点水果。也可以拖动交换位置，拼好后保存作品。"].map((n, e) => `<div class="teach">${A(ot[e])}<p><b>${J[e]}</b>${n.split("|")[1]}</p></div>`).join("")}<div class="db">${k("how", "听玩法", "sound", "hint")}${k("close", "知道啦", "check", "primary")}</div>`,
    );
  }
  function kt() {
    nt(
      "catalog",
      "我的关卡",
      `<div class="reward">${A("star")} 已收集 ${z()} / 40 颗星</div>${st
        .map(
          (t, n) =>
            `<h3>${A(ot[n])}${J[n]}<small>${t.filter((e, a) => d.stars[10 * n + a]).length} / 10</small></h3><div class="levels">${dt(
              10,
              (e) => {
                const a = n * 10 + e;
                return `<button data-level="${a}" class="${d.stars[a] ? "won" : ""}" aria-current="${H === a}" aria-label="${J[n]}第 ${e + 1} 关${d.stars[a] ? "已完成" : ""}">${d.stars[a] ? A("star") : ""}${e + 1}</button>`;
              },
            )}</div>`,
        )
        .join("")}<p>点数字自由选关。每关的进度保存在当前浏览器里。</p>`,
    );
  }
  function U(t, n = false) {
    W();
    et();
    n && delete d.games[t];
    d.m = Math.floor(t / 10);
    d.index[d.m] = t % 10;
    ft();
    window.scrollTo(0, 0);
    E("sail");
  }
  function Bt() {
    if (P < 9 && z() < 40) return U(H + 1);
    let t = st[r].filter((e, a) => d.stars[10 * r + a]).length,
      n = z() === 40;
    nt(
      "result",
      n ? "水果拼盘大师" : J[r] + " · 本组成绩",
      `<div class="ribbon"><img src="${select("h1 img").src}" alt=""><h3>${n ? "40 关全部通过！" : t === 10 ? "本组全部通过！" : "本组已完成 " + t + " 关"}</h3><div>${dt(10, (e) => `<span class="${d.stars[10 * r + e] ? "" : "dim"}">${A("star")}</span>`)}</div></div><div class="db">${k("map", "选关", "list", "hint")}${k("advance", n ? "自由创作" : "继续挑战", "next", "primary")}</div>`,
    );
  }
  function qt() {
    if (z() === 40) return U(40);
    for (let t = 1; t <= 40; t++) if (!d.stars[(H + t) % 40]) return U((H + t) % 40);
  }
  async function $t() {
    if (!q(D())) {
      T("先放几份水果，拼出你的图案吧");
      return;
    }
    const t = D().slice(),
      n = [];
    if (
      (await Promise.all(
        [...new Set(t)]
          .filter((c) => c !== null)
          .map(async (c) => {
            let w = new Image();
            w.src = lt[c];
            await w.decode();
            n[c] = w;
          }),
      ),
      !y || j)
    )
      return;
    const e = document.createElement("canvas");
    e.width = 1080;
    e.height = 1080;
    const a = e.getContext("2d");
    a.fillStyle = "#fff9e6";
    a.fillRect(0, 0, 1080, 1080);
    for (let c = 0; c < 1080; c += 104)
      ((a.fillStyle = "rgba(255,186,66,.19)"), a.fillRect(c, 0, 52, 1080), a.fillRect(0, c, 1080, 52));
    function i(c, w, N = 0) {
      a.beginPath();
      a.arc(540, 540 + N, c, 0, Math.PI * 2);
      a.fillStyle = w;
      a.fill();
    }
    a.shadowBlur = 26;
    a.shadowColor = "#9c562f69";
    a.shadowOffsetY = 14;
    i(481, "#e9dfc6", 6);
    a.shadowBlur = 0;
    a.shadowOffsetY = 0;
    i(481, "#fff");
    i(456, "#5ebc9e");
    i(445, "#fffef7");
    i(432, "#b1deca");
    i(428, "white");
    let s = a.createRadialGradient(540, 575, 260, 540, 540, 414);
    s.addColorStop(0, "#fffffc");
    s.addColorStop(0.87, "#fffcf4");
    s.addColorStop(1, "#eae7da");
    i(414, s);
    let g = Lt(t.length);
    t.forEach((c, w) => {
      if (c === null) return;
      const [N, at, it, St] = g[w],
        V = n[c],
        ht = (9.5 * it) / Math.max(V.naturalWidth, V.naturalHeight);
      a.save();
      a.translate(540 + (N - 50) * 9.6, 540 + (at - 50) * 9.6);
      a.rotate((St * Math.PI) / 180);
      a.shadowColor = "#60361650";
      a.shadowBlur = 10;
      a.shadowOffsetY = 7;
      const vt = V.naturalWidth * ht,
        pt = V.naturalHeight * ht;
      a.drawImage(V, -vt / 2, -pt / 2, vt, pt);
      a.restore();
    });
    const v = e.toDataURL("image/webp", 0.89),
      p = v.startsWith("data:image/webp") ? "webp" : "png";
    nt(
      "photo",
      "我的水果拼盘",
      `<img class="work" src="${v}" alt="水果拼盘作品"><p>点下方按钮保存，也可以长按图片保存。</p><a class="primary" download="水果拼盘-我的作品.${p}" href="${v}">${A("save")}下载图片</a>`,
    );
    E("star");
  }
  const _t = {
    stars: kt,
    map: kt,
    help: It,
    close: et,
    next: Bt,
    advance: qt,
    undo: Nt,
    check: Ft,
    reset: yt,
    hint: Yt,
    speak: (t) => Mt(t, y ? "free" : "q" + H),
    how: (t) => Mt(t, "play"),
    sound: () => {
      d.fx = !d.fx;
      wt();
      ct();
      Z.pause();
      E("tap");
      T(d.fx ? "已打开操作音效" : "已关闭音效，仍可点听题");
    },
    again: () => U(H, true),
    clear: yt,
    export: () => $t().catch(() => T("保存失败，请换用系统浏览器打开")),
  };
  document.addEventListener("click", (t) => {
    if ($ && t.detail) {
      $ = false;
      return;
    }
    if (t.target === select("#veil")) return et();
    const n = t.target.closest("button");
    if (!n || n.disabled) return;
    const e = n.dataset;
    e.act
      ? _t[e.act](n)
      : "mode" in e
        ? U(+e.mode * 10 + d.index[+e.mode])
        : "level" in e
          ? U(+e.level)
          : "add" in e
            ? Et(+e.add)
            : "plate" in e
              ? Ct(+e.plate)
              : "index" in e
                ? zt(+e.dish, +e.index)
                : "size" in e && Vt(+e.size);
  });
  document.addEventListener("keydown", (t) => {
    if (j) {
      if (t.key === "Escape") et();
      else if (t.key === "Tab") {
        const n = C("#dialog button,#dialog a"),
          e = n[0],
          a = n[n.length - 1];
        t.shiftKey && [e, select("#dialog")].includes(document.activeElement)
          ? (a.focus(), t.preventDefault())
          : !t.shiftKey && document.activeElement === a && (e.focus(), t.preventDefault());
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (O(), Z.pause(), W());
  });
  C("[data-icon]").forEach((t) => t.insertAdjacentHTML("afterbegin", A(t.dataset.icon)));
  wt();
  ft();
})();
