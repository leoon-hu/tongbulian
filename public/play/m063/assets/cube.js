(() => {
  const Mt = {},
    A = "RLUDFB",
    z = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
    ],
    Qe = [
      ["#ff7068", "#f34049", "#c32039", "#ffaea1"],
      ["#ffae4d", "#ff8027", "#db4f15", "#ffe1a1"],
      ["#fff280", "#ffd02c", "#f39c12", "#ffffcd"],
      ["#ffffff", "#edf2ff", "#a4afc6", "#ffffff"],
      ["#51e5a6", "#14c68c", "#099874", "#beffe2"],
      ["#69bcff", "#3886fa", "#1e51c9", "#ceefff"],
    ],
    Ce = ["#ff9696", "#ffc478", "#ffe275", "#ffffff", "#83e7c2", "#91c9ff"],
    $ = "右左上下前后",
    Te = Math.PI;
  function he() {
    const e = [];
    for (let t = -1; t < 2; t++)
      for (let n = -1; n < 2; n++)
        for (let i = -1; i < 2; i++) {
          if (!t && !n && !i) continue;
          let a = [t, n, i];
          e.push({
            p: a,
            c: z.map((r, o) => (ce(a, r) === 1 ? o : -1)),
          });
        }
    return e;
  }
  function ce([e, t, n], i) {
    return e * i[0] + t * i[1] + n * i[2];
  }
  function te(e, t, n = 1) {
    return [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n];
  }
  function re(e, t, n, i) {
    const a = (t + 1) % 3,
      r = (t + 2) % 3,
      o = e.slice();
    o[a] = e[a] * n - e[r] * i;
    o[r] = e[a] * i + e[r] * n;
    return o;
  }
  function Ze(e) {
    const t = A.indexOf(e[0]),
      n = t >> 1,
      i = t % 2 ? -1 : 1;
    return {
      axis: n,
      side: i,
      n: -i * (e[1] === "2" ? 2 : e[1] === "'" ? -1 : 1),
    };
  }
  function He(e, t) {
    let { axis: n, side: i, n: a } = Ze(t),
      r = Math.abs(a) === 2 ? -1 : 0,
      o = r ? 0 : a;
    const s = (f) => re(f, n, r, o);
    return e.map((f) => {
      if (f.p[n] !== i) return f;
      const u = Array(6).fill(-1);
      f.c.forEach((x, Me) => {
        if (x >= 0) {
          const we = s(z[Me]);
          u[z.findIndex((Le) => ce(we, Le) === 1)] = x;
        }
      });
      return {
        p: s(f.p),
        c: u,
      };
    });
  }
  function G(e) {
    return e
      .slice()
      .reverse()
      .map((t) => (t.length === 1 ? t + "'" : t[1] === "2" ? t : t[0]));
  }
  function Be(e, t) {
    return t.reduce(He, e);
  }
  function wt(e) {
    return e.every((t) => t.c.every((n, i) => n < 0 || n === i));
  }
  function Lt(e) {
    const t = Array.from(
      {
        length: 6,
      },
      () => Array(9).fill(-1),
    );
    for (const n of e) {
      let [i, a, r] = n.p,
        o = [-r, r, i, i, i, -i],
        s = [-a, -a, r, -r, -a, -a];
      n.c.forEach((f, u) => {
        f >= 0 && (t[u][4 + s[u] * 3 + o[u]] = f);
      });
    }
    return t;
  }
  function ne(e, t, n) {
    const i = t[3],
      a = t[0];
    e.beginPath();
    e.moveTo((i[0] + a[0]) / 2, (i[1] + a[1]) / 2);
    for (let r = 0; r < 4; r++) {
      let [o, s] = t[r],
        f = t[(r + 3) % 4],
        u = t[(r + 1) % 4];
      e.lineTo(o + (f[0] - o) * n, s + (f[1] - s) * n);
      e.quadraticCurveTo(o, s, o + (u[0] - o) * n, s + (u[1] - s) * n);
    }
    e.closePath();
  }
  function _e(e, t, n = 0.66, i = 0.485, a = null) {
    let r = e.getContext("2d"),
      o = e.width,
      s = e.height,
      f = o <= 190,
      u = Math.min(o, s) / 5.49;
    if (!u) return;
    r.setTransform(1, 0, 0, 1, 0, 0);
    r.clearRect(0, 0, o, s);
    r.lineCap = "round";
    r.lineJoin = "round";
    const x = Math.cos(n),
      Me = -Math.sin(n),
      we = Math.cos(i),
      Le = Math.sin(i),
      K = 16,
      Ue = (v) => re(re(v, 1, x, Me), 0, we, Le);
    function st([v, B, q]) {
      let y = (u * K) / (K - q);
      return [o * 0.5 + v * y, s * 0.49 - B * y];
    }
    const {
      axis: xe,
      side: Ne,
      n: ct,
    } = a
      ? Ze(a.m)
      : {
          axis: 1,
          side: 0,
          n: 0,
        };
    let Oe = a ? ((ct * Te) / 2) * a.t : 0,
      ft = Math.cos(Oe),
      dt = Math.sin(Oe);
    const ut = a && Ue(z[xe * 2])[2] * Ne * K > 0.5,
      pt = t
        .map(({ p: v, c: B }) => {
          let q = a && v[xe] === Ne,
            y = q ? (j) => Ue(re(j, xe, ft, dt)) : Ue;
          const D = y(v);
          return {
            center: D,
            c: B,
            trs: y,
            z: ce(D, D) - 2 * K * D[2],
            group: a && !!q === ut ? 1 : 0,
          };
        })
        .sort((v, B) => v.group - B.group || B.z - v.z);
    for (let { center: v, c: B, trs: q } of pt)
      for (let y = 0; y < 6; y++) {
        let D = B[y],
          j = q(z[y]),
          Ye = te(v, j, 0.498);
        if (j[2] * K - ce(Ye, j) < 0.002) continue;
        let Xe = y >> 1,
          mt = q(z[((Xe + 1) % 3) * 2]),
          ht = q(z[((Xe + 2) % 3) * 2]),
          Ke = (g, ee = 0) =>
            [
              [-g, -g],
              [g, -g],
              [g, g],
              [-g, g],
            ].map(([vt, yt]) => st(te(te(te(Ye, j, ee), mt, vt), ht, yt)));
        const gt = Ke(0.5);
        if (
          (ne(r, gt, 0.085),
          (r.fillStyle = D < 0 ? "#322b48" : "#27223b"),
          (r.strokeStyle = "#211d35"),
          (r.lineWidth = u * 0.035),
          r.fill(),
          r.stroke(),
          D < 0)
        )
          continue;
        const Re = Ke(0.444, 0.014);
        let We = Re.map((g) => g[1]),
          Z = Math.min(...We),
          ke = Math.max(...We);
        const _ = Qe[D];
        ne(r, Re, 0.155);
        r.fillStyle = _[2];
        r.fill();
        const bt = Math.min(u * 0.045, (ke - Z) * 0.065);
        let Je = Re.map(([g, ee]) => [g, ee - (bt * (ee - Z)) / (ke - Z)]);
        ne(r, Je, 0.155);
        const Ae = r.createLinearGradient(0, Z, 0, ke);
        Ae.addColorStop(0, _[0]);
        Ae.addColorStop(0.9, _[1]);
        r.fillStyle = Ae;
        r.fill();
        !f &&
          j[2] > 0.17 &&
          (r.save(),
          r.clip(),
          r.translate(0, u * 0.034),
          (r.lineWidth = u * 0.036),
          (r.strokeStyle = _[3] + "b0"),
          ne(r, Je, 0.18),
          r.stroke(),
          r.restore());
      }
  }
  const qe = [
      ["棋盘格", "R2 L2 U2 D2 F2 B2"],
      ["六面花", "U D' R L' F B' U D'"],
      ["方中方", "F L F U' R U F2 L2 U' L' B D' B' L2 U"],
      ["超级翻转", "U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2"],
      ["双手练习", "R U R' U' L' U' L U"],
      ["小鱼公式", "R U R' U R U2 R'"],
      ["左右交替", "R2 F2 L2 B2"],
      ["十字练习", "F R U R' U' F'"],
      ["旋转楼梯", "R L' U D' F B' R L' U D'"],
      ["三色拼图", "U2 F2 U2 B2 U2 F2 U2 B2"],
      ["双重回环", "(R U R' U')2"],
      ["四步小魔法", "R U R' U'"],
    ],
    $e = 200;
  function ge(e) {
    const t = e
      .normalize("NFKC")
      .toUpperCase()
      .replace(/[‘’′`´＇]/g, "'")
      .replace(/[，、,;；。\s·]+/gu, "")
      .replace(/右|左|上|下|前|后/g, (a) => A[$.indexOf(a)])
      .replace(/逆时针|逆/g, "'")
      .replace(/顺时针|顺/g, "")
      .replace(/两次|半圈|×2/g, "2");
    let n = 0;
    function i(a) {
      let r = [];
      if (a > 5) throw Error("括号嵌套请控制在 5 层内");
      for (; n < t.length;) {
        const o = t[n++];
        if (o === ")") {
          if (!a) throw Error("多了一个右括号");
          if (!r.length) throw Error("括号内还没有公式");
          return r;
        }
        if (o === "(") {
          let s = i(a + 1);
          t[n] === "'" && (n++, (s = G(s)));
          let f = t.slice(n).match(/^\d+/),
            u = f ? Number(f[0]) : 1;
          if ((f && (n += f[0].length), !u || u * s.length > $e)) throw Error("重复后应为 1～200 步");
          for (let x = 0; x < u; x++) r.push(...s);
        } else if (A.includes(o)) {
          let s = o;
          t[n] === "'" && (n++, (s += "'"));
          t[n] === "2" && (n++, (s = o + "2"), t[n] === "'" && n++);
          r.push(s);
        } else throw Error("无法识别“" + o + "”，请查看玩法说明");
        if (r.length > $e) throw Error("一次最多输入 200 步");
      }
      if (a) throw Error("还缺一个右括号");
      return r;
    }
    return i(0);
  }
  function Ut(e) {
    const t = Array.from(e.trim());
    if (t.length > 36) throw Error("文字魔法最多输入 36 个字");
    let n = 2166136261,
      i = [];
    for (let a of t) {
      n = Math.imul(n ^ a.codePointAt(0), 16777619) >>> 0;
      for (let r = 0; r < 2; r++) {
        n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
        let o = (n >>> 9) % 6;
        i.length && i[i.length - 1][0] === A[o] && (o = (o + 1) % 6);
        i.push(A[o] + ["", "'", "2"][(n >>> 4) % 3]);
      }
    }
    return i;
  }
  function xt(e) {
    return (
      $[A.indexOf(e[0])] + "面" + (e[1] === "2" ? "转 180°" : e[1] === "'" ? "逆时针 90°" : "顺时针 90°")
    );
  }
  const select = (e) => document.querySelector(e),
    I = (e) => Array.from(document.querySelectorAll(e)),
    T = (e) => '<svg class="ic" aria-hidden="true"><use href="#i-' + e + '"/></svg>',
    h = select("#cube"),
    c = select("#text"),
    w = select("#modal"),
    Ge = select("#details"),
    ie = [0.635, 0.494];
  let [fe, W] = ie,
    M = null,
    p = null,
    Ve = 0,
    Ee = 0,
    U = {};
  try {
    U = JSON.parse(localStorage.getItem("cubecat-v1") || "{}") || {};
  } catch {}
  function de() {
    try {
      localStorage.setItem("cubecat-v1", JSON.stringify(U));
      return true;
    } catch {
      return false;
    }
  }
  let k = Array.isArray(U.fav)
      ? U.fav
          .filter((e) => e && ["formula", "spell"].includes(e.mode) && typeof e.txt == "string")
          .slice(0, 40)
      : [],
    S = U.fx !== false,
    E = "formula",
    ae = "",
    m = 0,
    d = [],
    R = "",
    L = false;
  const oe = [0.5, 1, 1.5, 2],
    be = {
      formula: "R U R' U'",
      spell: "",
    };
  let N = oe.includes(U.speed) ? U.speed : 1,
    V = Be(he(), G(ge(be.formula))),
    b = V,
    Fe = 0,
    le = 0,
    ue = 0;
  const P = {};
  function et(e) {
    if (!P[e]) {
      let t = new Audio(Mt[e] || "./audio/" + e + ".mp3");
      t.preload = "none";
      P[e] = t;
    }
    return P[e];
  }
  function Y(e = "tap") {
    if (!S || pe) return;
    const t = et(e);
    t.volume = e === "slide" ? 0.62 : 0.7;
    try {
      t.currentTime = 0;
      t.play().catch(() => {});
    } catch {}
  }
  let pe = false;
  function se() {
    P.guide && P.guide.pause();
    pe = false;
    let e = select("#speak");
    e && (e.innerHTML = T("sound") + "听讲解");
  }
  function Rt() {
    if (pe) {
      se();
      return;
    }
    pe = true;
    let e = et("guide");
    e.currentTime = 0;
    e.onended = se;
    select("#speak").innerHTML = T("stop") + "停止讲解";
    e.play().catch(() => {
      se();
      C("请检查音频文件是否完整");
    });
  }
  function tt() {
    select("#sound").setAttribute("aria-pressed", String(S));
    select("#sound").innerHTML = T(S ? "sound" : "mute");
    select("#sound").title = S ? "关闭音效" : "开启音效";
    select("#sound").setAttribute("aria-label", select("#sound").title);
  }
  function C(e, t = 2200) {
    clearTimeout(Ve);
    const n = select("#toast");
    n.textContent = e;
    n.hidden = false;
    w.open ? w.append(n) : document.body.append(n);
    Ve = setTimeout(() => (n.hidden = true), t);
  }
  function H() {
    _e(h, b, fe, W, p);
  }
  function De() {
    let e = h.getBoundingClientRect(),
      t = Math.min(window.devicePixelRatio || 1, 2.5);
    h.width = Math.round(e.width * t);
    h.height = Math.round(e.height * t);
    H();
  }
  function je() {
    cancelAnimationFrame(le);
    let e = performance.now(),
      t = fe,
      n = W,
      i = Math.atan2(Math.sin(ie[0] - t), Math.cos(ie[0] - t));
    function a(r) {
      let o = 1 - Math.pow(1 - Math.max(0, Math.min(1, (r - e) / 260)), 3);
      fe = t + i * o;
      W = n + (ie[1] - n) * o;
      H();
      o < 1 && (le = requestAnimationFrame(a));
    }
    le = requestAnimationFrame(a);
  }
  function nt(e, t) {
    fe -= e;
    W = Math.min(Te / 2, Math.max(-Te / 2, W + t));
    H();
  }
  h.onpointerdown = (e) => {
    M ||
      e.button !== 0 ||
      (cancelAnimationFrame(le),
      h.setPointerCapture(e.pointerId),
      (M = [e.clientX, e.clientY, e.pointerId]),
      h.classList.add("moving"));
  };
  h.onpointermove = (e) => {
    if (!M || M[2] !== e.pointerId) return;
    let t = 4.8 / h.clientWidth;
    nt((e.clientX - M[0]) * t, (e.clientY - M[1]) * t);
    M[0] = e.clientX;
    M[1] = e.clientY;
  };
  h.onpointerup =
    h.onpointercancel =
    h.onlostpointercapture =
      (e) => {
        M && e.pointerId === M[2] && ((M = null), h.classList.remove("moving"));
      };
  h.onkeydown = (e) => {
    let t = ["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp"].indexOf(e.key);
    t >= 0 && (e.preventDefault(), nt([-0.15, 0.15, 0, 0][t], [0, 0, 0.15, -0.15][t]));
  };
  function ve() {
    const e = !document.body.classList.contains("big");
    document.body.classList.toggle("big", e);
    select("#backdrop").hidden = !e;
    select("#enlarge").innerHTML = T(e ? "contract" : "expand");
    select("#enlarge").title = e ? "退出放大" : "放大魔方";
    select("#enlarge").setAttribute("aria-label", select("#enlarge").title);
    select(".album").inert = e;
    select("header").inert = e;
    select("#editor").inert = e;
    select("#enlarge").focus({
      preventScroll: true,
    });
    De();
  }
  select("#backdrop").onclick = ve;
  function rt() {
    return k.findIndex((e) => e.mode === E && e.txt === c.value.trim());
  }
  function ze() {
    const e = rt() !== -1,
      t = select("#favorite");
    t.setAttribute("aria-pressed", String(e));
    t.title = e ? "取消收藏" : "收藏";
    t.setAttribute("aria-label", t.title);
  }
  function F() {
    let e = select("#count"),
      t = !!p || L,
      n = m < d.length,
      i = m === d.length && d.length > 0 && !t,
      a = d.length > 0 && !R;
    e.classList.toggle("bad", !!R);
    e.textContent =
      R ||
      (a
        ? m || t
          ? "第 " + (p ? p.to : m) + " / " + d.length + " 步"
          : "共 " + d.length + " 步"
        : E === "formula"
          ? "等待输入"
          : "最多 36 个字");
    c.setAttribute("aria-invalid", String(!!R));
    select("#field").classList.toggle("invalid", !!R);
    select("#play").innerHTML =
      T(L ? "pause" : i ? "reset" : "play") +
      "<span>" +
      (L ? "暂停" : i ? "重新播放" : m ? "继续播放" : E === "formula" ? "施展公式" : "施展魔法") +
      "</span>";
    select("#play").disabled = !a;
    I("[data-cmd=next]").forEach((o) => (o.disabled = t || !a || !n));
    I("[data-cmd=prev]").forEach((o) => (o.disabled = t || !m));
    select("#zoomPlay").disabled = !a;
    select("#zoomPlay").innerHTML = select("#play").innerHTML;
    select("[data-cmd=reverse]").disabled = t || !a;
    select("[data-cmd=backspace]").disabled = !c.value.length;
    select("#favorite").disabled = !a;
    select("#speed span").textContent = N + "×";
    select("#translation").textContent = d.join("  ") || "在上方输入文字，看看会生成什么公式";
    let r = p ? p.m : m ? d[m - 1] : null;
    if (((select("#cast").hidden = !r), (select("#drag").hidden = !!r), r)) {
      let o = p ? p.to : m;
      select("#cast").innerHTML = "<b>" + r + "</b>" + xt(r) + "<span>" + o + " / " + d.length + "</span>";
    }
    for (const o of I("#keys button")) o.classList.toggle("active", !!p && o.dataset.key === p.m[0]);
    ze();
  }
  function Pe() {
    clearTimeout(ue);
    cancelAnimationFrame(Fe);
    p = null;
    L = false;
    Ee++;
    H();
  }
  function it() {
    if (c.clientWidth < 1) return;
    c.style.height = "";
    const e = c.clientHeight,
      t = parseFloat(getComputedStyle(c).lineHeight);
    c.scrollHeight > e + 1 && (c.style.height = Math.min(c.scrollHeight + 2, Math.round(t * 3 + 14)) + "px");
  }
  function Ie() {
    it();
    Pe();
    V = b;
    m = 0;
    R = "";
    d = [];
    be[E] = c.value;
    try {
      d = E === "formula" ? ge(c.value) : Ut(c.value);
    } catch (e) {
      R = e.message;
    }
    F();
  }
  function O(e) {
    c.value = e;
    Ie();
    c.scrollTop = c.scrollHeight;
  }
  function at(e) {
    ae = e;
    for (let t of I("#turns button")) t.setAttribute("aria-pressed", String(t.dataset.turn === ae));
    for (let t of I("#keys button")) t.querySelector("strong").textContent = t.dataset.key + ae;
  }
  function J(e, t) {
    E = e;
    for (let i of I("#tabs button")) i.setAttribute("aria-pressed", String(i.dataset.mode === e));
    let n = E === "formula";
    select("#formulaKeys").hidden = !n;
    select("#spellKeys").hidden = n;
    c.setAttribute("aria-label", n ? "输入魔方公式" : "输入名字或一句话");
    c.setAttribute("autocapitalize", n ? "characters" : "sentences");
    c.placeholder = n ? "输入公式，如 R U R' U'" : "输入名字或一句话…";
    at("");
    O(t ?? be[e]);
  }
  function kt() {
    const e = select("#spark");
    if ((e.replaceChildren(), !window.matchMedia("(prefers-reduced-motion: reduce)").matches))
      for (let t = 0; t < 26; t++) {
        let n = document.createElement("div");
        e.append(n);
        n.style.cssText = "background:" + Ce[t % 6] + ";left:" + Math.random() * 100 + "%";
        n.animate(
          [
            {
              transform: "translateY(-25px) rotate(0deg)",
            },
            {
              transform: "translateY(" + e.offsetHeight + "px) rotate(" + (t % 2 ? 650 : -720) + "deg)",
              opacity: 0.4,
            },
          ],
          {
            duration: 1100 + Math.random() * 500,
            delay: Math.random() * 350,
            fill: "both",
          },
        ).onfinish = () => n.remove();
      }
  }
  function At() {
    L = false;
    F();
    wt(b)
      ? (kt(), Y("win"), C("六面同色，魔方还原啦！"))
      : (Y("finish"), C("施展完成！共 " + d.length + " 步", 1400));
  }
  function me(e) {
    if (p) return;
    clearTimeout(ue);
    let t = m + e;
    if (t > d.length || t < 0) return;
    let n = e > 0 ? d[m] : G([d[t]])[0],
      i = performance.now(),
      a = ++Ee;
    p = {
      m: n,
      t: 0,
      to: t,
    };
    F();
    Y("slide");
    const r = (n[1] === "2" ? 620 : 450) / N;
    function o(s) {
      if (Ee !== a) return;
      let f = Math.min(1, Math.max(0, s - i) / r);
      if (((p.t = f * f * (3 - 2 * f)), f < 1)) {
        H();
        Fe = requestAnimationFrame(o);
        return;
      }
      if (((b = He(b, n)), (m = t), (p = null), H(), e > 0 && m === d.length)) {
        At();
        return;
      }
      F();
      L &&
        (ue = setTimeout(() => {
          L && me(1);
        }, 190 / N));
    }
    Fe = requestAnimationFrame(o);
  }
  function Q() {
    if (!(!d.length || R)) {
      if (L) {
        L = false;
        clearTimeout(ue);
        F();
        return;
      }
      !p && m === d.length && ((b = V), (m = 0), H());
      L = true;
      p ? F() : me(1);
    }
  }
  function Se(e = false, t = false) {
    if ((Pe(), (b = he()), (m = 0), e)) {
      let n = -1;
      for (let i = 0; i < 22; i++) {
        let a = Math.floor(Math.random() * 6);
        a >> 1 === n && (a = (a + 2) % 6);
        n = a >> 1;
        b = He(b, A[a] + ["", "'", "2"][Math.floor(Math.random() * 3)]);
      }
    }
    V = b;
    H();
    F();
    je();
    t ||
      (Y(e ? "shuffle" : "finish"),
      C(e ? "已随机打乱，输入区里的公式已保留" : "已还原，公式可以从头播放", 1550));
  }
  function Tt() {
    let e = rt();
    if (e >= 0) k.splice(e, 1);
    else {
      if (k.length >= 40) return C("最多收藏 40 条，请先移除一条");
      k.unshift({
        txt: c.value.trim(),
        mode: E,
      });
    }
    U.fav = k;
    C(de() ? (e >= 0 ? "已取消收藏" : "已加入我的收藏") : "浏览器限制存储，仅本次打开有效");
    ze();
  }
  function ye(e, t) {
    (L || p) && (Pe(), F());
    select("#title").textContent = e;
    Ge.innerHTML = t;
    select("#toast").hidden = true;
    w.open || w.showModal();
    Ge.scrollTop = 0;
  }
  function X() {
    se();
    w.close();
    select("#toast").hidden = true;
    document.body.append(select("#toast"));
  }
  w.addEventListener("cancel", (e) => {
    e.preventDefault();
    X();
  });
  w.addEventListener("click", (e) => {
    if (e.target !== w) return;
    const t = w.getBoundingClientRect();
    (e.clientX < t.x || e.clientX > t.right || e.clientY < t.y || e.clientY > t.bottom) && X();
  });
  function ot() {
    ye("我的收藏", '<div class="favList"></div>');
    let e = select(".favList");
    if (!k.length) {
      e.innerHTML =
        '<div class="blank">' + T("heart") + "<b>还没有收藏</b>点输入框下的爱心，就能保存公式和文字。</div>";
      return;
    }
    e.before(Et("点选一条即可填入输入框，保留当前魔方状态。"));
    k.forEach((t, n) => {
      let i = document.createElement("div");
      i.innerHTML =
        '<button data-fav="' +
        n +
        '"><b>' +
        (t.mode === "formula" ? "公式" : "文字") +
        '</b><span></span></button><button data-delete="' +
        n +
        '" aria-label="移除第 ' +
        (n + 1) +
        ' 条">' +
        T("trash") +
        "</button>";
      i.querySelector("span").textContent = t.txt;
      e.append(i);
    });
  }
  function Et(e) {
    let t = document.createElement("p");
    t.className = "note";
    t.textContent = e;
    return t;
  }
  function Ft() {
    ye(
      "六面展开图",
      '<div class="net"></div><p class="note">以绿色中心为前、黄色中心为上。拖动只改变观察角度，公式始终按这个方向执行。</p>',
    );
    Lt(b).forEach((t, n) => {
      let i = document.createElement("div");
      i.style.gridArea = ["2/3", "2/1", "1/2", "3/2", "2/2", "2/4"][n];
      i.setAttribute("aria-label", $[n] + "面 " + t.map((a) => "红橙黄白绿蓝"[a]).join(""));
      t.forEach((a, r) => {
        let o = document.createElement("b");
        o.style.background = Qe[a][0];
        r === 4 && (o.textContent = A[n]);
        i.append(o);
      });
      select(".net").append(i);
    });
  }
  function St() {
    ye(
      "玩法说明",
      '<button class="listen" id="speak" data-cmd="talk">' +
        T("sound") +
        '听讲解</button><article><h3>先试试四步还原</h3><p>打开网页时，魔方已经转过四步。点「施展公式」就能还原。也可以点下面的按钮，重新体验这四步。</p><button class="starter" data-cmd="demo">试试四步还原 ' +
        T("right") +
        '</button><h3>哪一面，往哪转？</h3><p>绿色中心朝前，黄色中心朝上。拖动只改变视角，点准星回到初始视角。</p><div class="legend">' +
        Array.from(A, (e, t) => '<b style="background:' + Ce[t] + '">' + e + " " + $[t] + "</b>").join("") +
        "</div><p>想象正对要转的那一面。R 表示右面顺时针转 90°，R' 表示逆时针转 90°，R2 表示转 180°。先选转法，再点彩色按键。</p><h3>可以怎么输入？</h3><p>英文、中文、连续输入都可以，例如 R U R' U' 或「右 上 右逆 上逆」。输入 (R U R' U')6 可重复六遍。支持六个外层，每条最多 200 步。</p><p>选「文字魔法」，每个字会生成两步。相同的文字和起点会得到相同的图案。</p><h3>慢慢看，试着倒回去</h3><p>点速度切换快慢，左右单步键前进或退回。暂停会在当前一步转完时停下。编辑公式时，用当前已转好的魔方作为新起点。</p><p>「逆公式」把整条公式倒过来并反转方向。执行完原公式，接着施展逆公式，就能回到原来的样子。还原会重置魔方，清空只清除输入。</p><p>图鉴从六面同色开始。收藏保存在这台设备的当前浏览器中，只保存输入内容。</p></article>",
    );
  }
  function lt(e, t) {
    let n = select(e);
    qe.slice(0, t).forEach(([i, a], r) => {
      let o = ge(a),
        s = document.createElement("button");
      s.dataset.preset = r;
      s.className = "sample";
      s.style.setProperty(
        "--paper",
        ["#fff1bd", "#d5f7e9", "#ffddde", "#e2ddff", "#daedff", "#ffe6c9"][r % 6],
      );
      s.innerHTML =
        '<canvas width="150" height="150" aria-hidden="true"></canvas><span><strong>' +
        i +
        "</strong><small>" +
        o.length +
        " 步</small></span>" +
        T("right");
      n.append(s);
      _e(s.querySelector("canvas"), Be(he(), o));
    });
  }
  function Ct(e) {
    w.open && X();
    document.body.classList.contains("big") && ve();
    Se(false, true);
    J("formula", qe[e][1]);
    window.scrollTo(0, 0);
    Q();
  }
  function Ht() {
    X();
    J("formula", "R U R' U'");
    V = b = Be(he(), G(d));
    H();
    je();
    window.scrollTo(0, 0);
    Q();
  }
  const Bt = {
    recenter: je,
    enlarge: ve,
    net: Ft,
    play: Q,
    prev: () => me(-1),
    next: () => me(1),
    reset: () => Se(),
    shuffle: () => Se(true),
    save: Tt,
    help: St,
    favorites: ot,
    clear: () => O(""),
    backspace: () => {
      E === "formula" && d.length
        ? O(d.slice(0, -1).join(" "))
        : O(Array.from(c.value).slice(0, -1).join(""));
    },
    reverse: () => {
      J("formula", G(d).join(" "));
      C("已生成逆公式，点击播放即可施展");
    },
    speed: () => {
      N = oe[(oe.indexOf(N) + 1) % oe.length];
      U.speed = N;
      de();
      F();
    },
    sound: () => {
      if (((S = !S), (U.fx = S), de(), tt(), S)) Y();
      else for (let e in P) e !== "guide" && P[e].pause();
      C(S ? "音效已开启" : "音效已关闭", 1200);
    },
    all: () => {
      ye(
        "魔方图鉴",
        '<p class="note">点击图案，从还原状态开始演示公式。</p><div id="catalog" class="examples"></div>',
      );
      lt("#catalog", qe.length);
    },
    close: X,
    talk: Rt,
    demo: Ht,
  };
  document.addEventListener("click", (e) => {
    let t = e.target.closest("button");
    if (!t || t.disabled) return;
    let { cmd: n, key: i, word: a, preset: r, mode: o, turn: s, fav: f, delete: u } = t.dataset;
    if (
      (!["sound", "play", "next", "prev", "shuffle", "reset", "talk", "demo"].includes(n) &&
        r === undefined &&
        Y(),
      n)
    ) {
      Bt[n]();
      return;
    }
    if (
      (i && O((c.value.trim() + " " + i + ae).trim()),
      s !== undefined && at(s),
      o && o !== E && J(o),
      a && O(a),
      r !== undefined && Ct(Number(r)),
      f !== undefined)
    ) {
      const x = k[+f];
      X();
      J(x.mode, x.txt);
      C("已填入，可继续编辑");
    }
    u !== undefined && (k.splice(+u, 1), (U.fav = k), de(), ze(), ot());
  });
  c.oninput = (e) => {
    e.isComposing || Ie();
  };
  c.oncompositionend = Ie;
  c.onkeydown = (e) => {
    !e.isComposing &&
      e.key === "Enter" &&
      !e.shiftKey &&
      (e.preventDefault(), !R && d.length && (c.blur(), Q()));
  };
  document.addEventListener("keydown", (e) => {
    w.open ||
      e.target === c ||
      (e.key === "Escape" && document.body.classList.contains("big") && ve(),
      e.code === "Space" && e.target.tagName !== "BUTTON" && (e.preventDefault(), e.repeat || Q()));
  });
  select("#keys").innerHTML = Array.from(
    A,
    (e, t) =>
      '<button data-key="' +
      e +
      '" style="--tint:' +
      Ce[t] +
      '"><strong>' +
      e +
      "</strong><span>" +
      $[t] +
      "</span></button>",
  ).join("");
  select("#words").innerHTML = ["星光闪闪", "小小魔法师", "天天开心"]
    .map((e) => '<button data-word="' + e + '">' + e + "</button>")
    .join("");
  c.value = be.formula;
  d = ge(c.value);
  window.addEventListener("resize", it);
  tt();
  F();
  De();
  new ResizeObserver(De).observe(h);
  lt("#samples", 4);
})();
