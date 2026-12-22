"use strict";

(() => {
  const he = (e) => e,
    K = [
      ["3420003412034010", "3421213412434312"],
      ["3021123001404002", "3421123421434312"],
      ["0130430210200241", "2134431214233241"],
      ["0302014010343420", "4312214312343421"],
      ["2104302003400213", "2134342113424213"],
      ["3040040340122100", "3241142343122134"],
      ["2100001203044031", "2143341213244231"],
      ["0041413032000023", "2341413232141423"],
      ["0201403020100423", "3241413223141423"],
      ["0204341001032040", "1234341241232341"],
      ["4002300104101320", "4132324124131324"],
      ["1020041342003002", "1324241342313142"],
      ["0012210004033040", "4312213414233241"],
      ["2003032000414100", "2413132432414132"],
      ["0120200410303040", "4123231414323241"],
      ["1030040240000103", "1234341243212143"],
      ["0204402003001030", "3214412323411432"],
      ["0340000312000012", "2341412312343412"],
      ["0204100003002040", "3214143243212143"],
      ["0200300103104000", "1243342123144132"],
      ["4002001010030400", "4132231412433421"],
      ["0020020010000403", "3124423113422413"],
      ["2000040300300100", "2314142342313142"],
      ["0100002030000402", "2143432132141432"],
      ["521043006510350061164200243050600324", "521643436512352461164235243156615324"],
      ["130006065213240100503024024560651340", "132456465213246135513624324561651342"],
      ["061430240016402005150320604250305601", "561432243516432165156324614253325641"],
      ["256043401600120430003051010362062504", "256143431625125436643251514362362514"],
      ["206300014052503216062005400503630104", "256341314652543216162435421563635124"],
      ["310254054300600043405106060012102035", "316254254361621543435126563412142635"],
      ["504036006502031005002410243050160304", "524136316542431265652413243651165324"],
      ["004520201306500610416200100032340065", "634521251346523614416253165432342165"],
      ["604002012050403010160203546300200560", "654132312456423615165243546321231564"],
      ["052006130402014200063540600305305010", "452136136452514263263541641325325614"],
      ["600140413502500031320000005610064020", "652143413562546231321456235614164325"],
      ["204150005430060005040601021063300204", "234156615432162345543621421563356214"],
      ["045200026041032005600030003154010006", "145263326541432615651432263154514326"],
      ["002405065030230006100024601540003010", "312465465231234156156324621543543612"],
      ["023065000203040012001600564001000450", "423165615243346512251634564321132456"],
      ["005300420500050134310000006021240600", "165342423516652134314265536421241653"],
      ["200306640200000530502004010003006015", "251346643251164532532164415623326415"],
      ["401000000406012600003051320060050340", "461523235416512634643251324165156342"],
      ["301500004306020000040120400061002005", "361542254316123654546123435261612435"],
      ["520000400500002600601003030100065034", "526341413562342615651423234156165234"],
      ["000040004032605400000260000351510000", "352146164532625413431265246351513624"],
      ["006002005041360000000136023400500000", "146352235641361524452136623415514263"],
      ["061020000001005406030050300200400010", "561324243561125436634152316245452613"],
      ["020030360520050001140000002600000400", "524136361524256341143265412653635412"],
    ],
    getById = (e) => document.getElementById(e),
    G = (e) => [...document.querySelectorAll(e)],
    q = (e, t = "", n = "") =>
      `<img draggable="false" class="${t}" src="${he("./art/" + e + ".webp")}" alt="${n}">`,
    Te = {
      grid: "M4 2.8h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1ZM15 2.8h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1ZM15 14h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z",
      help: "M6.5 7.5C6.5 .8 18 .9 18 7.4c0 4.6-6 4.4-6 8M12 20.5h.05",
      sound: "M3 9H6L12 4.4v15.2L6 15H3ZM16 8.3a5.1 5.1 0 0 1 0 7.4M19 5a9.3 9.3 0 0 1 0 14",
      mute: "M3 9H6L12 4.4v15.2L6 15H3ZM16 9l6 6m0-6-6 6",
      undo: "M9 4 3 10l6 6M4 10h10q7 0 7 6 0 4-5 4h-3",
      erase: "M9 20.5l-6-6q-1-1 0-2L13 2.8q1-1 2 0l6 6q1 1 0 2l-9.5 9.7ZM7.8 8.4l7.9 7.8M9 20.5H22",
      pen: "M15 3.8a3.5 3.5 0 0 1 5 5L9 19.9 2.6 21.4 4 15ZM13.3 5.6l5 5M4 15l5 5",
      reset: "M4.3 8A8.7 8.7 0 1 1 3.6 15M3 3.4V9h5.6",
      ok: "m5 12 5 5 10-11",
      x: "M6 6l12 12M18 6 6 18",
      next: "m9 5 7 7-7 7",
      down: "m5 9 7 7 7-7",
      play: "M6 4v16l13-8Z",
      star: "M12 2 15 8 22 9 17 14 18 21 12 18 6 21 7 14 2 9 9 8Z",
    },
    N = (e) =>
      `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${["help", "ok"].includes(e) ? 3.5 : 2.3}"><path d="${Te[e]}"/></svg>`;
  for (const e of G("[data-icon]")) e.outerHTML = N(e.dataset.icon);
  getById("shells").insertAdjacentHTML("afterbegin", q("b1"));
  const Z = ["", "圆形", "三角形", "正方形", "五角星", "爱心", "菱形"],
    be = ["桃粉扇贝", "蜜糖海螺", "碧波螺", "珍珠贝", "珊瑚螺", "彩虹扇贝"],
    ye = ["4×4 入门", "4×4 进阶", "6×6 提高", "6×6 挑战"],
    U = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, n) => n,
      ),
    ge = "islet.shapes.v1";
  let H = {};
  try {
    H = JSON.parse(localStorage.getItem(ge)) || {};
  } catch {}
  const ve = (e) => Number.isInteger(e) && e >= 0 && e < K.length,
    v = new Set((Array.isArray(H.w) ? H.w : []).filter(ve)),
    X = {};
  var me;
  for (let e of U(48)) {
    const t = (me = H.d) == null ? undefined : me[e],
      n = K[e][0],
      l = Math.sqrt(n.length);
    t &&
      typeof t.p == "string" &&
      t.p.length === n.length &&
      [...t.p].every((o, i) => /^\d$/.test(o) && o <= l && (n[i] == 0 || o === n[i])) &&
      t.p !== K[e][1] &&
      (X[e] = {
        p: t.p,
        z: [...n].map((o, i) => {
          var c;
          return t.p[i] == 0 && Number.isInteger((c = t.z) == null ? undefined : c[i])
            ? t.z[i] & ((1 << l) - 1)
            : 0;
        }),
        i: n[t.i] == 0 && Number.isInteger(t.i) ? t.i : n.indexOf("0"),
      });
  }
  let L = !!H.m,
    m = ve(H.c) ? H.c : 0,
    p = false,
    k = false,
    u,
    Y,
    D,
    oe,
    w,
    R,
    r,
    g,
    a,
    P,
    b,
    A,
    le;
  const z = new Audio(),
    _ = new Audio();
  let ke = "rules",
    $ = [];
  const x = () => {
      r &&
        !p &&
        (X[m] = {
          p: r.join(""),
          z: g,
          i: a,
        });
      try {
        localStorage.setItem(
          ge,
          JSON.stringify({
            c: p ? ie() : m,
            m: L,
            w: [...v],
            d: X,
          }),
        );
      } catch {}
    },
    ie = () => {
      for (let e = 1; e <= 48; e++) {
        let t = (m + e) % 48;
        if (!v.has(t)) return t;
      }
      return (m + 1) % 48;
    },
    re = () => {
      getById("sound").innerHTML = N(L ? "mute" : "sound");
      getById("sound").setAttribute("aria-label", L ? "打开声音" : "关闭声音");
      getById("sound").setAttribute("aria-pressed", String(!L));
    },
    y = () => {
      z.pause();
      $ = [];
      getById("say").classList.remove("talk");
    },
    ae = (e, t) => {
      L ||
        ((e.src = he("./audio/" + t + ".mp3")), (e.volume = e === _ ? 0.38 : 0.97), e.play().catch(() => {}));
    },
    d = (e) => ae(_, e);
  function J(e, t = false) {
    y();
    t && L && ((L = false), re(), x());
    !(L || !e) && (($ = Array.isArray(e) ? e.slice() : [e]), ae(z, $.shift()));
  }
  z.onplaying = () => getById("say").classList.add("talk");
  z.onended = () => {
    $.length ? ae(z, $.shift()) : getById("say").classList.remove("talk");
  };
  function f(e = "", t = "rules", n = false) {
    getById("line").textContent =
      e ||
      `每行、每列和每个小宫
图形都不能重复哦！`;
    getById("say").classList.toggle("long", e.length > 20);
    ke = t;
    n && J(t);
  }
  getById("say").onclick = () => J(ke, true);
  getById("sound").onclick = () => {
    L = !L;
    y();
    _.pause();
    re();
    x();
    L || d("pop");
  };
  const O = (e) => Math.floor(e / u),
    V = (e) => e % u,
    Pe = (e) => Math.floor(O(e) / 2) * 2 + Math.floor(V(e) / (u / 2)),
    qe = (e) => `第 ${O(e) + 1} 行第 ${V(e) + 1} 列`,
    Q = (e) => oe.filter((t) => t.includes(e));
  function E(e) {
    y();
    m = e;
    p = k = false;
    P = [];
    A = [];
    b = null;
    const t = X[e],
      n = K[e];
    w = Array.from(n[0], Number);
    R = Array.from(n[1], Number);
    u = Math.sqrt(w.length);
    D = U(u * u);
    Y = U(u).map((l) => l + 1);
    r = t ? Array.from(t.p, Number) : w.slice();
    g = t ? t.z.slice() : w.map(() => 0);
    a = (t == null ? undefined : t.i) ?? r.indexOf(0);
    a < 0 && (a = w.indexOf(0));
    oe = [O, V, Pe].flatMap((l) => U(u).map((o) => D.filter((i) => l(i) === o)));
    getById("app").style.setProperty("--n", u);
    getById("app").classList.toggle("six", u === 6);
    getById("stage").innerHTML = `第 ${e + 1} 关 ${N("down")}`;
    getById("kind").textContent = ye[Math.floor(e / 12)];
    getById("board").innerHTML = D.map((l) => `<button class="cell" data-i="${l}"></button>`).join("");
    getById("palette").innerHTML = Y.map(
      (l) =>
        `<button class="token c${l}" data-v="${l}" aria-label="${Z[l]}">${q("s" + l)}<span>${Z[l]}</span></button>`,
    ).join("");
    f();
    S();
    x();
  }
  function S() {
    const e = new Set();
    for (let o of oe) for (let i of o) r[i] && o.some((c) => i !== c && r[c] === r[i]) && e.add(i);
    le = [...e];
    const t = Q(a).flat(),
      n = G(".cell");
    for (let o of D) {
      const i = n[o],
        c = r[o],
        j = o === a,
        T = e.has(o) || A.includes(o);
      let M = "cell";
      V(o) === u / 2 - 1 && (M += " splitX");
      O(o) % 2 === 1 && O(o) !== u - 1 && (M += " splitY");
      w[o] ? (M += " given") : c && (M += " filled");
      (b ? b.group.includes(o) : t.includes(o)) && (M += " lit");
      c && r[a] === c && !b && (M += " same");
      j && (M += " active");
      T && (M += " bad");
      g[o] && (M += " marked");
      i.className = M;
      i.setAttribute("aria-pressed", j ? "true" : "false");
      const ee = Y.filter((I) => g[o] & (1 << (I - 1)));
      i.setAttribute(
        "aria-label",
        qe(o) +
          (c ? "，" + Z[c] : "，空格") +
          (w[o] ? "，题目" : "") +
          (T ? "，需要修改" : "") +
          (ee.length ? "，笔记" + ee.map((I) => Z[I]).join("、") : ""),
      );
      const pe = [c, g[o], j].join("/");
      i.dataset.stamp !== pe &&
        ((i.dataset.stamp = pe),
        (i.innerHTML = c
          ? q("s" + c)
          : g[o]
            ? `<span class="marks">${Y.map((I) => (ee.includes(I) ? q("s" + I) : "<i></i>")).join("")}</span>`
            : j
              ? "<b>?</b>"
              : ""));
    }
    getById("score").textContent = v.size;
    getById("shells").setAttribute("aria-label", `贝壳图鉴，已收集 ${v.size} 枚，共 48 枚`);
    const l = r.filter((o) => !o).length;
    getById("left").innerHTML = p ? "已过关" : k ? "笔记模式" : `还剩 <strong>${l}</strong> 格`;
    getById("undo").disabled = !P.length || p;
    getById("erase").disabled = p || !!w[a] || !(g[a] || r[a]);
    getById("note").disabled = getById("hint").disabled = p;
    getById("note").setAttribute("aria-pressed", String(k));
    getById("check").innerHTML = p ? "下一关" + N("next") : N("ok") + "检查";
    for (let o of G(".token")) {
      o.disabled = p;
      const i = Number(o.dataset.v);
      o.classList.toggle("match", (!!r[a] && r[a] === i) || !!(k && g[a] & (1 << (i - 1))));
    }
  }
  function ce(e) {
    if ((y(), (a = e), (b = null), r[e])) {
      const t = r[e];
      f(Z[t] + (w[e] ? "是题目给出的，找找相同的图形吧。" : "是你填的，可以擦掉或换一个。"), "s" + t, true);
    } else
      (d("bump"),
        k
          ? f("先记下可能的图形，再点一次就能取消。", "note")
          : f("选一个图形，放进亮起的格子里吧！", "guide"));
    S();
    x();
  }
  function Me() {
    P.push({
      tiles: r.slice(),
      marks: g.slice(),
      selected: a,
    });
    P.length > 120 && P.shift();
    A = [];
    b = null;
  }
  function de(e, t = a) {
    var l, o;
    if (p || !Y.includes(e) || !D.includes(t)) return;
    if ((y(), w[t])) {
      d("down");
      f("这格是题目，选一个空格再放吧！", "guide", true);
      return;
    }
    if (k && r[t]) {
      d("down");
      f("笔记只能写在空格里，先选一个空格。", "try", true);
      return;
    }
    if (!k && r[t] === e) {
      ce(t);
      return;
    }
    if (((a = t), Me(), k)) {
      g[t] ^= 1 << (e - 1);
      d("bump");
      f("铅笔亮起时，可以记下几个可能的图形。", "note");
      S();
      x();
      return;
    }
    r[t] = e;
    g[t] = 0;
    for (let i of Q(t).flat()) g[i] &= ~(1 << (e - 1));
    if ((S(), le.length)) (d("soft"), f("红色的格子里有重复图形，换一个试试。", "again", true));
    else if (r.includes(0))
      (d("pop"), (a = D.map((c) => (t + 1 + c) % r.length).find((c) => !r[c])), f(), J("s" + e));
    else {
      if (r.every((i, c) => i === R[c])) {
        De();
        return;
      }
      ue();
    }
    S();
    x();
    const n = getById("board").children[t];
    n.firstElementChild &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      ((o = (l = n.firstElementChild).animate) == null ||
        o.call(
          l,
          [
            {
              transform: "scale(.7)",
            },
            {
              transform: "scale(1.1)",
            },
            {
              transform: "scale(1)",
            },
          ],
          {
            duration: 220,
          },
        ));
  }
  function we() {
    w[a] || p || !(r[a] || g[a]) || (y(), Me(), (r[a] = g[a] = 0), d("back"), f(), S(), x());
  }
  function Ae() {
    if (!P.length || p) return;
    y();
    d("back");
    const e = P.pop();
    r = e.tiles;
    g = e.marks;
    a = e.selected;
    A = [];
    b = null;
    f();
    S();
    x();
  }
  function xe() {
    p ||
      (y(),
      (k = !k),
      (b = null),
      k
        ? (r[a] && r.includes(0) && (a = r.indexOf(0)),
          f("先记下可能的图形，再点一次就能取消。", "note", true))
        : (d("down"), f("笔记已收好，现在可以正式填图形了。", "guide")),
      S(),
      x());
  }
  function Le() {
    return D.filter((e) => r[e] && R[e] !== r[e]);
  }
  function ue() {
    if (p) {
      E(ie());
      d("pop");
      return;
    }
    if ((y(), (b = null), (A = Le()), A.length))
      ((a = A[0]),
        (k = false),
        d("soft"),
        f(`有 ${A.length} 格需要修改，先看看红色的格子。`, le.includes(a) ? "again" : "check", true));
    else if (r.includes(0))
      r.every((e, t) => w[t] === e)
        ? f("还没填呢，先选一个图形试试吧！", "guide", true)
        : (d("magic"), f("目前填的都对，继续加油！", "clear", true));
    else {
      De();
      return;
    }
    S();
    x();
  }
  function Ne() {
    const e = D.filter((n) => !r[n]),
      t = D.map((n) =>
        Y.filter(
          (l) =>
            !Q(n)
              .flat()
              .some((o) => r[o] === l),
        ),
      );
    e.includes(a) && e.unshift(...e.splice(e.indexOf(a), 1));
    for (let n of e) {
      const l = t[n],
        o = Q(n);
      for (let i = 0; i < 3; i++) {
        const c = o[i],
          j = ["row", "col", "box"][i],
          T = [`第 ${O(n) + 1} 行`, `第 ${V(n) + 1} 列`, "这个小宫"][i];
        if (c.filter((M) => !r[M]).length === 1)
          return {
            i: n,
            group: c,
            key: j,
            text: T + "只剩一个空格，还缺" + Z[l[0]] + "！",
          };
      }
      if (l.length === 1)
        return {
          i: n,
          group: o.flat(),
          key: "only",
          text: "排除同行、同列和同宫已有的，只能填" + Z[l[0]] + "。",
        };
      for (let i = 0; i < 3; i++) {
        const c = o[i];
        for (let j of l)
          if (c.every((T) => T === n || r[T] || !t[T].includes(j)))
            return {
              i: n,
              group: c,
              key: "place",
              text: `${["这一行", "这一列", "这个小宫"][i]}只有这里能放${Z[j]}。`,
            };
      }
    }
  }
  function Se() {
    if (!p) {
      if ((y(), (k = false), (A = Le()), A.length))
        ((a = A[0]),
          (b = {
            i: a,
            group: [a],
          }),
          f("先擦掉亮起格里的" + Z[r[a]] + "，再看看缺什么。", "check", true),
          d("soft"));
      else {
        if (((b = Ne()), !b)) {
          ue();
          return;
        }
        a = b.i;
        f(b.text, [b.key, "s" + R[a]], true);
        d("magic");
      }
      S();
      x();
    }
  }
  getById("undo").onclick = Ae;
  getById("erase").onclick = we;
  getById("note").onclick = xe;
  getById("hint").onclick = Se;
  getById("check").onclick = ue;
  getById("board").onclick = (e) => {
    const t = e.target.closest(".cell");
    t && ce(+t.dataset.i);
  };
  let h,
    fe = 0;
  const C = getById("palette");
  C.onclick = (e) => {
    if (e.detail && performance.now() < fe) return;
    const t = e.target.closest(".token");
    t && de(+t.dataset.v);
  };
  C.onpointerdown = (e) => {
    const t = e.target.closest(".token");
    !e.isPrimary ||
      !t ||
      p ||
      e.button !== 0 ||
      ((fe = 0),
      (h = {
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        v: +t.dataset.v,
      }),
      t.setPointerCapture(e.pointerId));
  };
  function je(e) {
    var t;
    return (t = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : t.closest(".cell");
  }
  C.onpointermove = (e) => {
    var t, n;
    if (!(!h || e.pointerId !== h.id)) {
      if (!h.el && Math.hypot(e.clientX - h.x, e.clientY - h.y) > 7) {
        const l = document.createElement("div");
        l.id = "ghost";
        l.innerHTML = q("s" + h.v);
        document.body.appendChild(l);
        h.el = l;
      }
      h.el &&
        ((h.el.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-75%)`),
        (t = h.hit) == null || t.classList.remove("over"),
        (h.hit = je(e)),
        (n = h.hit) == null || n.classList.add("over"));
    }
  };
  function Xe(e) {
    var l;
    if (!h || e.pointerId !== h.id) return;
    const t = h;
    if (((h = null), !t.el)) return;
    t.el.remove();
    (l = t.hit) == null || l.classList.remove("over");
    fe = performance.now() + 280;
    const n = je(e);
    e.type === "pointerup" && n && de(t.v, +n.dataset.i);
  }
  C.onpointerup = C.onpointercancel = C.onlostpointercapture = Xe;
  document.addEventListener("keydown", (e) => {
    if (!getById("shade").hidden) {
      if (e.key === "Escape") {
        ne();
        return;
      }
      if (e.key === "Tab") {
        const t = G("#modal button:not(:disabled)"),
          n = t[t.length - 1];
        e.shiftKey && [t[0], getById("modal")].includes(document.activeElement)
          ? (e.preventDefault(), n.focus())
          : !e.shiftKey && n === document.activeElement && (e.preventDefault(), t[0].focus());
      }
      return;
    }
    if (!(e.metaKey || e.altKey || e.ctrlKey)) {
      if (e.key === "Backspace" || e.key === "Delete") (e.preventDefault(), we());
      else if (Y.includes(+e.key)) de(+e.key);
      else if (e.key === "z") Ae();
      else if (e.key === "n") xe();
      else if (e.key === "h") Se();
      else if (e.key.startsWith("Arrow")) {
        const t = {
          ArrowUp: -u,
          ArrowDown: u,
          ArrowLeft: -1,
          ArrowRight: 1,
        }[e.key];
        e.preventDefault();
        ce((a + t + u * u) % (u * u));
        getById("board").children[a].focus({
          preventScroll: true,
        });
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (y(), _.pause());
  });
  let W, He;
  const F = getById("shade"),
    te = getById("modal");
  function B(e, t) {
    F.hidden && (W = document.activeElement);
    F.hidden = false;
    document.body.classList.add("open");
    te.innerHTML = `<button class="close" aria-label="关闭" data-act="close">${N("x")}</button><h2 id="heading">${e}</h2>${t}`;
    te.scrollTop = 0;
    te.focus({
      preventScroll: true,
    });
  }
  function ne() {
    y();
    F.hidden = true;
    document.body.classList.remove("open");
    getById("party").replaceChildren();
    W == null ||
      W.focus({
        preventScroll: true,
      });
  }
  function se(e = Math.floor(m / 12)) {
    He = e;
    y();
    d("bump");
    B(
      "选择关卡",
      `<p class="sub">已通关 ${v.size} / 48</p>
 <nav>${ye.map((t, n) => `<button class="${n === e ? "on" : ""}" data-page="${n}">${t.replace(" ", "<br>")}</button>`).join("")}</nav>
 <div class="levels">${U(12)
   .map((t) => {
     let n = e * 12 + t,
       l = v.has(n) ? "已通关" : n === m ? "当前关卡" : X[n] && X[n].p !== K[n][0] ? "进行中" : "";
     return `<button data-level="${n}" aria-label="第 ${n + 1} 关 ${l}" class="${v.has(n) ? "won " : ""}${n === m ? "now" : ""}">${n + 1}${v.has(n) ? q("b" + ((n % 6) + 1)) : l === "进行中" ? "<i></i>" : ""}</button>`;
   })
   .join("")}</div><p class="foot">黄框是当前关卡，带贝壳的关卡已经完成。</p>`,
    );
  }
  function Ze() {
    y();
    d("magic");
    B(
      "贝壳图鉴",
      `<p class="sub">每关首次过关，收集一枚贝壳</p><div class="collection">
 ${be
   .map((e, t) => {
     let n = [...v].filter((l) => l % 6 === t).length;
     return `<div class="${n ? "" : "dull"}">${q("b" + (t + 1))}<b>${e}</b>${n} / 8</div>`;
   })
   .join("")}</div><button class="sea wide" data-act="close">已收集 ${v.size} / 48</button>`,
    );
  }
  function Ye() {
    y();
    d("bump");
    B(
      "怎么玩",
      `<div class="lessons">${[
        ["welcome", "和船长一起闯关，每关都能赢一枚贝壳。"],
        ["rules", "每行、每列和每个粗线围成的小宫里，每种图形都只能出现一次。"],
        [
          u === 4 ? "four" : "six",
          u === 4 ? "4×4 的每个小宫有两排，每排两格。" : "6×6 的每个小宫有两排，每排三格。",
        ],
        ["guide", "先点空格，再选图形。也可以直接拖进去。"],
        ["repeat", "点棋盘上的图形，找出相同的图形。"],
        ["note", "没想好就点「笔记」做标记，再点「笔记」就能正式填入。"],
      ]
        .map(([t, n]) => `<button data-listen="${t}">${N("sound")}<span>${n}</span></button>`)
        .join("")}</div><button class="sea wide" data-act="close">我会啦</button>`,
    );
  }
  function Ie() {
    y();
    d("down");
    B(
      "重新开始这关？",
      `<p class="question">第 ${m + 1} 关填过的图形和笔记会清空，已收集的贝壳都会保留。</p><div class="row"><button class="plain" data-act="close">取消</button><button class="sea" data-act="restart">重新开始</button></div>`,
    );
  }
  function Ue() {
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (getById("party").innerHTML = U(52)
        .map(
          (e) =>
            `<i style="left:${Math.random() * 100}%;background:${["#fb446b", "#33daef", "#ffdc36", "#89ed4f", "#ffab31"][e % 5]};animation-delay:${Math.random() * 0.55}s;animation-duration:${1 + Math.random() * 1.6}s"></i>`,
        )
        .join(""));
  }
  function De() {
    const e = !v.has(m),
      t = m % 6;
    p = true;
    k = false;
    A = [];
    b = null;
    P = [];
    v.add(m);
    delete X[m];
    S();
    x();
    const n = v.size === 48 && e;
    d("chime");
    J(n ? "all" : e ? ["win", "piece"] : "end");
    f("这关完成啦！继续挑战下一关吧！", "end");
    B(
      n ? "全部通关！" : "挑战成功！",
      `<div class="reward">${q("b" + (t + 1))}</div>
 <p class="earned">${e ? "收集到" + be[t] + "！" : "第 " + (m + 1) + " 关再次完成！"}</p>
 <p class="sub">${n ? "你集齐了所有贝壳！" : "已收集 " + v.size + " / 48 枚贝壳"}</p>
 <div class="row"><button class="plain" data-act="book">选关</button><button class="sea" data-act="${n ? "collection" : "next"}">${n ? "看图鉴" : "下一关" + N("next")}</button></div>`,
    );
    Ue();
  }
  getById("choose").onclick = getById("stage").onclick = () => se();
  getById("shells").onclick = Ze;
  getById("help").onclick = Ye;
  getById("reset").onclick = Ie;
  F.onclick = (e) => {
    if (e.target === F) return ne();
    const t = e.target.closest("button");
    if (!t) return;
    const { act: n, level: l, page: o, listen: i } = t.dataset;
    if (o != null) {
      se(+o);
      return;
    }
    if (i) {
      J(i, true);
      return;
    }
    ne();
    l != null
      ? ((+l !== m || p) && E(+l), d("pop"))
      : n === "book"
        ? se()
        : n === "restart"
          ? (delete X[m], E(m), d("back"))
          : n === "next"
            ? (E(ie()), d("pop"))
            : n === "collection" && Ze();
  };
  re();
  E(m);
})();
