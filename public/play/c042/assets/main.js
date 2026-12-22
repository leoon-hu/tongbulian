"use strict";

(() => {
  const n = (t) => document.querySelector(t),
    j = n("#book"),
    u = n("#modal"),
    c = n("#text"),
    F = n("#title"),
    V = n("#sfx"),
    Vt = {
      book: "M3 5c3-2 6-1 9 1 3-2 6-3 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1ZM12 6v14",
      cal: "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16m-12 4h1m3 0h1m-5 3h1m3 0h1m3-3h1",
      gear: "M10 2h4l.6 2.6 2.2.9L19 4.2l2.8 3-1.4 2.1 1 2.2 1.1.5v2.5l-2.5.6-1.2 1.8.6 2.3-2.7 2-2-1.5-2.6.4L10.7 22l-3.4-1 .1-2.7-1.9-1.6-2.4.3-1.6-3.4 2-1.7.3-2.3L2.3 8l1.9-3.2 2.4.7 2.5-1.2ZM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 1 1 7.2 0",
      download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
      vol: "M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12",
      quiet: "M3 9h4l5-5v16l-5-5H3zM16 10l5 5m-5 0 5-5",
      left: "m15 5-7 7 7 7",
      right: "m9 5 7 7-7 7",
      down: "m6 9 6 6 6-6",
      ink: "m3 20 7-15 7 15M6 15h8m1-5h7m-3.5 0v10",
      photo: "M3 4h18v16H3zM3 17l5-5 4 4 4-5 5 5M15 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",
      sticker: "M21 12a9 9 0 1 0-9 9q3 0 9-9ZM13 20v-4a3 3 0 0 1 3-3h4M8 9h.3m4 0h.3M8 13q1.5 1.4 3 0",
      more: "M5 12a1 1 0 1 0-2 0 1 1 0 1 0 2 0m8 0a1 1 0 1 0-2 0 1 1 0 1 0 2 0m8 0a1 1 0 1 0-2 0 1 1 0 1 0 2 0",
      pen: "m3 21 5.5-1.4L21 7l-4-4L4.5 15.5zM14 6l4 4M4.5 15.5l4 4M12 21h9",
      star: "m12 2 3 6.4 7 1-5 5 1.2 7-6.2-3.5-6.3 3.5 1.2-7L2 9.4l7-1Z",
      close: "m6 6 12 12m0-12L6 18",
      check: "m4 12 5 5L20 6",
      trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
      file: "M5 3h9l5 5v13H5zM14 3v6h5m-10 4h6m-6 4h6",
      print: "M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1",
      upload: "M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5",
      search: "M17 17l5 5m-3-12a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
    },
    h = (t, e = 20) =>
      `<svg width="${e}" height="${e}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Vt[t]}"/></svg>`;
  document.querySelectorAll("i[data-icon]").forEach((t) => (t.outerHTML = h(t.dataset.icon)));
  const d = (t, e, a = "", o = "", i = "") =>
      `<button data-act="${t}" data-val="${o}" class="${a}" ${i}>${e}</button>`,
    T = (t) =>
      String(t ?? "").replace(
        /[&<>"']/g,
        (e) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[e],
      ),
    U = ["晴", "多云", "阴", "雨", "雪", "有风"],
    B = ["开心", "平静", "激动", "疲惫", "难过", "生气"],
    Ht = ["#28312e", "#234f83", "#8e352b", "#215b48", "#6f476c"],
    Wt = ["楷体", "宋体", "黑体"],
    Zt = ["小", "中", "大"],
    jt = ["风吹过，日子慢慢发光。", "去听大海说说话。", "把秋天夹进书页里。", "山河远阔，人间烟火。"];
  function tt(t, e = 32) {
    return `<svg viewBox="0 0 ${e} ${e}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`;
  }
  const yt =
      '<circle cx="16" cy="16" r="8.4" fill="#f8bf43" stroke="#c9812c" stroke-width="1.5"/><path d="M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2.2 2.3m15.6 15.4L26 26m-20 0 2.2-2.3M24 8l2-2" stroke="#ce8227" stroke-width="2"/>',
    st =
      '<path d="M8 24a6 6 0 0 1-.2-12 8.4 8.4 0 0 1 16.2 2 5 5 0 0 1 0 10z" fill="#e0e8e7" stroke="#627b8b" stroke-width="1.6"/>',
    Et = [
      yt,
      '<g transform="scale(.73)">' + yt + '</g><g transform="translate(3,7) scale(.9)">' + st + "</g>",
      st,
      '<g transform="translate(0 -5)">' +
        st +
        '</g><path d="m10 22-2 5m9-5-2 6m9-6-2 5" stroke="#517ba0" stroke-width="2.6"/>',
      '<path d="M16 2v28m-5-26 5 5 5-5m-10 24 5-5 5 5M4 9l24 14m-24 0L28 9M4 15l6-3-1-6m14 20-1-6 6-3m-24 0 6 3-1 6M23 6l-1 6 6 3" stroke="#6095ad" stroke-width="2"/>',
      '<path d="M3 12h13a4 4 0 1 0-4-4m-7 9h21a3 3 0 1 0-3-3M4 22h12a3.5 3.5 0 1 1-3 5" stroke="#64877a" stroke-width="2.2"/>',
    ],
    Dt = (t) =>
      tt(
        `<circle cx="16" cy="16" r="13.2" fill="${["#ffcf61", "#f8d997", "#ffd468", "#d2d9c9", "#aaccdf", "#ff9c7c"][t]}" stroke="#916036" stroke-width="1.35"/><path stroke="#5a402b" stroke-width="2" d="${["M11 12v2m10-2v2M10 19q6 8 12 0", "M8 13q3 3 6 0m4 0q3 3 6 0m-11 7q3 2 6 0", "M8 14q3-6 6 0m4 0q3-6 6 0M10 19h12q-6 11-12 0", "M8 14h5m6 0h5M14 21h4", "M10 12v2m12-2v2M11 23q5-7 10 0", "M9 10l5 4m9-4-5 4M11 23q5-6 10 0"][t]}"/><path d="M6.5 18h2m15 0h2" stroke="#ec9175" stroke-width="3"/>`,
      ),
    Yt = [
      '<path d="M5 54Q25 38 52 11M17 44l3-19m11 6 16-4M30 33l5-22M11 50l22-4" stroke="#6f7545" stroke-width="1.6"/><path fill="#798656" d="M18 42Q7 27 21 17q6 10-3 25M25 46Q36 36 49 45q-11 9-24 1M34 27Q26 11 38 3q6 9-4 24M37 28Q48 16 60 25q-10 8-23 3"/><path fill="#a0a061" d="M39 24Q43 6 60 7q-4 13-21 17M13 48Q2 42 9 33q7 5 4 15"/>',
      '<g fill="#fff8dd" stroke="#bc9765" stroke-width="1.5">' +
        Array.from(
          {
            length: 9,
          },
          (t, e) => '<ellipse transform="rotate(' + e * 40 + ' 32 32)" cx="32" cy="17" rx="6" ry="13"/>',
        ).join("") +
        '</g><circle cx="32" cy="32" r="11" fill="#da9420" stroke="#ac6926" stroke-width="2"/>',
      '<path d="M32 56Q-9 29 10 13q14-10 22 4 10-15 23-4 18 17-23 43" fill="#d86e5a" stroke="#994937" stroke-width="2"/><path d="M12 25q0-8 8-10" stroke="#ffd0b9" stroke-width="3"/>',
      '<path d="M32 4 41 22l19 3-14 14 3 20-17-10-17 10 3-20L4 25l20-3z" fill="#efbb55" stroke="#9d692c" stroke-width="2"/><path d="M26 29v3m12-3v3m-11 6q5 6 10 0" stroke="#6b4d32" stroke-width="2"/>',
      '<path d="M10 25 9 7l16 9q7-2 14 0l16-9-1 18Q70 55 32 55T10 25Z" fill="#f9ce9a" stroke="#7f593c" stroke-width="2"/><path d="M19 30v4m26-4v4m-19 5q3 6 6 0 3 6 6 0M4 36l9 2m-9 5 9-1m47-6-9 2m9 5-9-1" stroke="#5b3d30" stroke-width="2.4"/>',
      "",
    ],
    It = (t) => tt(Yt[t], 64),
    $t = (t) => String(t).padStart(2, "0");
  function D(t = new Date()) {
    return t.getFullYear() + "-" + $t(t.getMonth() + 1) + "-" + $t(t.getDate());
  }
  const N = (t) => new Date(t + "T12:00:00"),
    X = (t) => typeof t == "string" && /^(19|20|21)\d\d-\d\d-\d\d$/.test(t) && D(N(t)) === t,
    Pt = (t, e) => {
      let a = N(t);
      a.setDate(a.getDate() + e);
      return D(a);
    },
    gt = (t) => "星期" + "日一二三四五六"[N(t).getDay()];
  function Kt() {
    try {
      return JSON.parse(localStorage.getItem("shiguang-prefs-1")) || {};
    } catch {
      return {};
    }
  }
  const f = {
    sound: true,
    font: 0,
    ink: 0,
    scale: 1,
    rules: true,
    flip: true,
    ...Kt(),
  };
  function nt() {
    try {
      localStorage.setItem("shiguang-prefs-1", JSON.stringify(f));
    } catch {}
  }
  function dt() {
    let t = n("#sound");
    t.innerHTML = h(f.sound ? "vol" : "quiet");
    t.title = f.sound ? "关闭音效" : "打开音效";
    t.setAttribute("aria-label", t.title);
    t.setAttribute("aria-pressed", f.sound);
  }
  function H(t = "tap") {
    f.sound && ((V.src = "./audio/" + t + ".mp3"), (V.volume = 0.47), V.play().catch(() => {}));
  }
  const Y = (t) => ({
      date: t,
      title: "",
      text: "",
      weather: -1,
      mood: -1,
      stamp: 0,
      star: false,
      land: 0,
      photo: false,
      caption: "",
      ink: f.ink,
      font: f.font,
      scale: f.scale,
      v: 0,
    }),
    A = (t) =>
      !!(
        t.title.trim() ||
        t.text.trim() ||
        t.photo ||
        t.land ||
        t.stamp ||
        t.weather !== -1 ||
        t.mood !== -1 ||
        t.star ||
        t.caption
      ),
    m = new Map();
  let R = null,
    l = D(),
    I = l.slice(0, 7),
    s = Y(l),
    p = "",
    ft,
    Lt,
    L = null,
    E = false,
    G = false,
    At = true,
    W = null;
  const pt = (t) => "sgdiary3:" + t;
  let q = "memory",
    it = false,
    rt = Promise.resolve(),
    z = 0;
  const ut = (t) =>
      new Promise((e, a) => {
        t.onsuccess = () => e(t.result);
        t.onerror = () => a(t.error);
      }),
    Xt = (t) =>
      new Promise((e, a) => {
        t.oncomplete = e;
        t.onabort = t.onerror = () => a(t.error);
      });
  async function Gt() {
    try {
      const t = indexedDB.open("shiguang-journal-3", 1);
      t.onupgradeneeded = () => {
        t.result.createObjectStore("entries", {
          keyPath: "date",
        });
        t.result.createObjectStore("photos");
      };
      R = await ut(t);
      (await ut(R.transaction("entries").objectStore("entries").getAll())).forEach((a) => m.set(a.date, a));
      q = "db";
      R.onversionchange = () => R.close();
    } catch {
      try {
        for (let t = 0; t < localStorage.length; t++) {
          let e = localStorage.key(t);
          if (e.startsWith(pt(""))) {
            let a = JSON.parse(localStorage.getItem(e));
            m.set(a.date, a);
          }
        }
        localStorage.setItem("sg-canwrite", "1");
        q = "local";
      } catch {
        q = "memory";
      }
    }
  }
  async function wt(t) {
    var e;
    return (e = m.get(t)) != null && e.photo
      ? q === "db"
        ? (await ut(R.transaction("photos").objectStore("photos").get(t))) || ""
        : (q === "local" && localStorage.getItem("sgphoto3:" + t)) || ""
      : "";
  }
  async function _(t, e, a, o = false) {
    const i = t.date;
    if (q === "db") {
      const r = R.transaction(["entries", "photos"], "readwrite"),
        k = Xt(r),
        w = r.objectStore("entries"),
        b = r.objectStore("photos");
      o ? (w.delete(i), b.delete(i)) : (w.put(t), a && (e ? b.put(e, i) : b.delete(i)));
      await k;
    } else if (q === "local") {
      if (o) (localStorage.removeItem(pt(i)), localStorage.removeItem("sgphoto3:" + i));
      else {
        const r = "sgphoto3:" + i,
          k = localStorage.getItem(r);
        try {
          a && (e ? localStorage.setItem(r, e) : localStorage.removeItem(r));
          localStorage.setItem(pt(i), JSON.stringify(t));
        } catch (w) {
          throw (k ? localStorage.setItem(r, k) : localStorage.removeItem(r), w);
        }
      }
    } else throw Error("不能保存到本机，请先导出日记");
    o ? m.delete(i) : m.set(i, t);
  }
  function Z(t, e = false) {
    n("#status").textContent = t;
    n("#status").classList.toggle("bad", e);
  }
  function zt() {
    n("#count").textContent = Array.from(s.text.replace(/\s/g, "")).length + " 字";
    requestAnimationFrame(et);
  }
  let Q = 0;
  function et() {
    const t = c.clientHeight;
    if (!t) return;
    const e = Math.max(1, Math.ceil((c.scrollHeight - 1) / t));
    Q = c.scrollTop + t >= c.scrollHeight - 1 ? e - 1 : Math.floor((c.scrollTop + 1) / t);
    n("#pages").hidden = e < 2;
    n("#num").textContent = Q + 1 + " / " + e;
    n("#pages button:first-child").disabled = Q === 0;
    n("#pages button:last-child").disabled = Q >= e - 1;
  }
  function bt() {
    const t = n("#writing").clientHeight;
    if (!t) return;
    const e = parseFloat(getComputedStyle(c).fontSize),
      a = Math.max(1, Math.round(t / (e * (s.scale === 2 ? 1.76 : 1.92)))),
      o = Math.floor(t / a);
    c.style.setProperty("--rule", o + "px");
    c.style.height = o * a + "px";
    et();
  }
  c.addEventListener("scroll", et);
  new ResizeObserver(bt).observe(n("#writing"));
  function Nt(t) {
    return t != null && t.v ? "已保存到本机" : "自动保存到本机";
  }
  function x(t = false) {
    z++;
    E = true;
    G = G || t;
    zt();
    Z("正在保存…");
    clearTimeout(ft);
    ft = setTimeout(() => y(), 260);
  }
  async function y() {
    if ((clearTimeout(ft), !E)) return (await rt, !E);
    const t = z,
      e = {
        ...s,
        v: Date.now(),
      },
      a = p,
      o = G,
      i = rt.then(() => _(e, a, o, !A(e)));
    rt = i.catch(() => {});
    try {
      await i;
      t === z && e.date === l && ((E = false), (G = false), (s.v = A(e) ? e.v : 0), Z(Nt(s)), at());
      return !E;
    } catch {
      Z("未保存，请导出备份", true);
      return false;
    }
  }
  function M(t, e = false) {
    const a = n("#snack");
    clearTimeout(Lt);
    a.textContent = t;
    a.classList.add("show");
    Lt = setTimeout(() => a.classList.remove("show"), e ? 5500 : 2400);
  }
  function $(t, e, a = "") {
    u.innerHTML = `<div class="dialogtop"><h2 id="heading">${T(t)}</h2>${d("close", h("close"), "mini", "", 'aria-label="关闭"')}</div>${e}`;
    u.className = a;
    u.open || (u.showModal ? u.showModal() : u.setAttribute("open", ""));
    u.scrollTop = 0;
  }
  function v() {
    u.open && (u.close ? u.close() : u.removeAttribute("open"));
    W = null;
  }
  function g(t) {
    $("温馨提示", `<p>${T(t)}</p>${d("close", "知道了", "primary wide")}`);
  }
  function at() {
    const [t, e] = I.split("-").map(Number),
      a = I + "-01",
      o = N(a).getDay(),
      i = new Date(t, e, 0).getDate();
    n("#month").innerHTML = `<strong>${t}</strong> 年 <strong>${e}</strong> 月`;
    let r = "",
      k = Math.ceil((i + o) / 7);
    for (let w = 0; w < k * 7; w++) {
      const b = Pt(a, w - o),
        J = m.get(b),
        Jt = N(b).getDate();
      let Qt = [
        b === l ? "chosen" : "",
        b === D() ? "today" : "",
        b.slice(0, 7) !== I ? "faded" : "",
        J ? "noted" : "",
        J != null && J.star ? "important" : "",
      ].join(" ");
      r += d(
        "datePick",
        "<span>" + Jt + "</span>",
        Qt,
        b,
        `aria-label="${b}${J ? "，已有日记" : ""}" aria-pressed="${b === l}"`,
      );
    }
    n("#grid").innerHTML = r;
    n("#grid").style.setProperty("--weeks", k);
  }
  function ht() {
    j.dataset.font = s.font;
    j.style.setProperty("--ink", Ht[s.ink]);
    j.dataset.size = s.scale;
    j.classList.toggle("plain", !f.rules);
    requestAnimationFrame(bt);
  }
  function O() {
    const t = p || "./art/moment" + s.land + ".webp";
    if (!matchMedia("(max-width:800px)").matches || j.classList.contains("calendar")) {
      const e = n("#scenery");
      e.getAttribute("src") !== t && (e.src = t);
      n("#caption").innerHTML = p
        ? T(s.caption || l.replaceAll("-", "."))
        : `<img src="./art/line${s.land}.webp" alt="${jt[s.land]}">`;
    }
    n("#picTool").innerHTML = p ? `<img alt="我的照片" src="${p}">` : h("photo", 21);
  }
  function K() {
    const { weather: t, mood: e, star: a, stamp: o } = s,
      i = n("#star");
    i.classList.toggle("picked", a);
    i.setAttribute("aria-pressed", a);
    i.title = a ? "取消收藏" : "收藏这篇日记";
    i.setAttribute("aria-label", i.title);
    n("#weather").innerHTML =
      tt(Et[Math.max(0, t)]) + "<span>" + (U[t] || "天气") + "</span>" + h("down", 13);
    n("#mood").innerHTML = Dt(Math.max(0, e)) + "<span>" + (B[e] || "心情") + "</span>" + h("down", 13);
    n("#weather").setAttribute("aria-label", "天气 " + (U[t] || "未选择"));
    n("#mood").setAttribute("aria-label", "心情 " + (B[e] || "未选择"));
    n("#stamp").innerHTML = It(o);
    n("#stamp").hidden = o === 5;
  }
  function vt() {
    let t = N(l);
    n("#date").innerHTML =
      `<span><b>${t.getMonth() + 1}</b>月<b>${t.getDate()}</b>日</span><em><small>${t.getFullYear()} 年　</small>${gt(l)}</em>`;
    n("#date").title = l + " · 更换日期";
    F.value = s.title;
    c.value = s.text;
    c.scrollTop = 0;
    F.scrollLeft = 0;
    document.title = l + " · 拾光日记";
    at();
    ht();
    K();
    O();
    zt();
    q === "memory" ? Z("无法保存，请导出备份", true) : Z(Nt(s));
  }
  function Ot(t = false) {
    if ((H("page"), !f.flip || matchMedia("(prefers-reduced-motion:reduce)").matches)) return;
    let e = n("#turn");
    e.className = "";
    e.offsetWidth;
    e.className = t ? "back" : "forward";
  }
  function kt(t) {
    j.classList.toggle("calendar", t);
    t && O();
    n("#calToggle").innerHTML = h(t ? "pen" : "cal") + (t ? "书写" : "月历");
  }
  async function C(t) {
    if (!X(t)) {
      M("请选择 1900 至 2199 年之间的日期");
      return;
    }
    if (!it) {
      it = true;
      try {
        if (!(await y())) {
          g("当前内容还没保存，请先导出这篇日记，检查浏览器存储空间。");
          return;
        }
        let e = z;
        const a = l,
          o = await wt(t);
        if (e !== z) return;
        const i = j.classList.contains("calendar");
        v();
        l = t;
        I = t.slice(0, 7);
        s = {
          ...(m.get(t) || Y(t)),
        };
        p = o;
        z++;
        vt();
        kt(false);
        a !== l || i ? Ot(l < a) : M("已回到这一天");
      } finally {
        it = false;
      }
    }
  }
  function _t() {
    $(
      "翻到指定日期",
      `<input id="dateInput" type="date" aria-label="日期" min="1900-01-01" max="2199-12-31" value="${I === l.slice(0, 7) ? l : I + "-01"}"><div class="pair">${d("today", "回到今天", "soft")}${d("jump", "翻到这天", "primary")}</div><small id="dateWarn"></small>`,
    );
  }
  function te(t) {
    $(
      t === "weather" ? "今天的天气" : t === "mood" ? "现在的心情" : "选一枚贴纸",
      `<div class="palette">${(t === "weather" ? U : t === "mood" ? B : ["新叶", "小花", "爱心", "星星", "小猫", "不贴"]).map((a, o) => d("select", (t === "weather" ? tt(Et[o]) : t === "mood" ? Dt(o) : o === 5 ? h("close") : It(o)) + "<span>" + a + "</span>", s[t] === o ? "selected" : "", t + o)).join("")}</div>${t !== "stamp" ? d("resetTag", "清除选择", "soft wide", t) : ""}`,
    );
  }
  function xt() {
    const t = (e, a, o) =>
      `<h3>${e}</h3><div class="samples">${o.map((i, r) => d("style", i, s[a] === r ? "selected" : "", a + r, `aria-pressed="${s[a] === r}"`)).join("")}</div>`;
    $(
      "书写样式",
      t(
        "墨色",
        "ink",
        Ht.map(
          (e, a) =>
            `<span class="dot" style="background:${e}" title="${["墨黑", "靛蓝", "朱红", "松绿", "紫藤"][a]}">${a === s.ink ? h("check", 18) : ""}</span>`,
        ),
      ) +
        t(
          "字体",
          "font",
          Wt.map((e, a) => `<span class="font${a}">${e}</span>`),
        ) +
        t("字号", "scale", Zt) +
        `<p class="hint">样式用于本篇日记和今后新建的空白页。</p>${d("close", "完成", "primary wide")}`,
    );
  }
  function mt() {
    $(
      "这一天的照片",
      `<img class="enlarge" src="${p || "./art/moment" + s.land + ".webp"}" alt="选中的照片">
 ${p ? `<input id="phototext" autocomplete="off" maxlength="24" placeholder="给照片写一句话" value="${T(s.caption)}" aria-label="照片说明">` : `<div class="scenes">${jt.map((t, e) => d("land", `<img src="./art/moment${e}.webp" alt="${t}">`, s.land === e ? "selected" : "", e)).join("")}</div>`}
 <p class="hint">照片会在这台设备上压缩，随当天的日记一起保存。</p><div class="pair">${p ? d("removePhoto", "移除照片", "soft") : ""}${d("upload", h("photo", 18) + (p ? "更换照片" : "用自己的照片"), "soft")}${p ? d("close", "完成", "primary") : ""}</div>`,
      "pics",
    );
  }
  async function ee(t) {
    if (!t) return;
    const e = l,
      a = URL.createObjectURL(t);
    try {
      let o = new Image();
      o.src = a;
      await o.decode();
      let i = Math.min(1, 1440 / Math.max(o.naturalWidth, o.naturalHeight)),
        r = document.createElement("canvas");
      r.width = Math.max(1, Math.round(o.naturalWidth * i));
      r.height = Math.max(1, Math.round(o.naturalHeight * i));
      let k = r.getContext("2d");
      k.fillStyle = "#fff";
      k.fillRect(0, 0, r.width, r.height);
      k.drawImage(o, 0, 0, r.width, r.height);
      let w = r.toDataURL("image/webp", 0.78);
      if ((w.startsWith("data:image/webp;") || (w = r.toDataURL("image/jpeg", 0.78)), !Ft(w))) throw Error();
      if (l !== e) return;
      p = w;
      s.photo = true;
      O();
      x(true);
      mt();
    } catch {
      g("这张照片无法读取，请试试较小的 JPG、PNG 或 WebP 图片。");
    } finally {
      URL.revokeObjectURL(a);
    }
  }
  let P = false;
  function ae() {
    const t = [...m.values()].length;
    $(
      "日记目录",
      `<div class="bar"><input type="search" id="find" placeholder="搜索日期、标题或正文" aria-label="搜索日记">${d("favorites", h("star", 16) + "收藏", P ? "selected soft" : "soft")}</div><div id="list"></div>`,
      "directory",
    );
    Mt();
  }
  function Mt() {
    const t = n("#find").value.trim().toLowerCase(),
      e = [...m.values()]
        .filter(
          (a) =>
            (!P || a.star) &&
            [a.date, a.title, a.text, a.caption, U[a.weather], B[a.mood]].join(" ").toLowerCase().includes(t),
        )
        .sort((a, o) => o.date.localeCompare(a.date));
    n("#list").innerHTML =
      `<small>共 ${e.length} 篇</small>` +
      (e
        .map((a) =>
          d(
            "datePick",
            `<span class="littleDay"><b>${a.date.slice(5).replace("-", ".")}</b>${a.date.slice(0, 4)} 年</span><span class="digest"><b>${T(a.title || a.text.slice(0, 32) || a.caption || "随手记")}</b><small>${T([a.title ? a.text.slice(0, 60) : "", U[a.weather], B[a.mood], a.photo ? "有照片" : ""].filter(Boolean).join(" · ") || gt(a.date))}</small></span>${a.star ? h("star", 16) : h("right", 16)}`,
            "item",
            a.date,
          ),
        )
        .join("") ||
        `<div class="empty">${h("book", 40)}<p>${t ? "没有找到匹配的日记" : P ? "还没有收藏的日记" : "写下第一篇日记后，就能在这里找到它。"}</p>${d("close", "返回书写", "soft")}</div>`);
  }
  const S = (t, e, a, o = "", i = "") =>
    d(t, h(e, 20) + `<span>${a}${o ? "<small>" + o + "</small>" : ""}</span>` + h("right", 17), "item " + i);
  function oe() {
    $(
      "日记备份",
      `<p>日记只保存在当前浏览器，不会自动同步。清理浏览器数据、更换设备或网址前，请先下载备份。</p>${S("export", "download", "导出全部日记", "含文字、照片和书写样式的 JSON 文件") + S("import", "upload", "导入备份", "只补入空白日期，保留已有日记") + S("txt", "file", "下载本篇文字", "保存为 TXT 文件")}<p class="hint">备份含有日记原文和照片，请放在自己的私密位置。</p>`,
    );
  }
  function se() {
    $(
      "本篇日记",
      S("txt", "file", "下载本篇文字") +
        S("print", "print", "打印或存为 PDF") +
        S("askDelete", "trash", "删除本篇日记", "", "danger") +
        (L ? S("undo", "left", "恢复刚删除的日记", L.r.date) : ""),
    );
  }
  function St() {
    $(
      "书桌设置",
      ["sound", "flip", "rules"]
        .map((t, e) =>
          d(
            "switch",
            `<span>${["翻页和操作音效", "翻页动画", "显示书写横线"][e]}</span><i class="switch ${f[t] ? "on" : ""}"></i>`,
            "item",
            t,
            `aria-pressed="${f[t]}"`,
          ),
        )
        .join("") +
        S("ink", "ink", "字体与墨色") +
        S("backup", "download", "备份与恢复") +
        '<p class="hint">每个日期一篇日记。内容自动保存在本浏览器，其他使用此浏览器的人也可能看到。请定期备份。</p>',
    );
  }
  function Ct(t, e, a) {
    const o = URL.createObjectURL(
        new Blob([t], {
          type: e,
        }),
      ),
      i = document.createElement("a");
    i.href = o;
    i.download = a;
    document.body.append(i);
    i.click();
    i.remove();
    setTimeout(() => URL.revokeObjectURL(o), 6e4);
  }
  function Rt(t) {
    return [t.date, gt(t.date), U[t.weather], B[t.mood]].filter(Boolean).join("　");
  }
  function ne() {
    Ct(
      "\uFEFF" +
        [s.title, Rt(s), "", s.text, "", s.caption].join(`\r
`),
      "text/plain;charset=utf-8",
      "拾光日记-" + l + ".txt",
    );
    v();
    M("已生成文字文件");
  }
  function ie() {
    v();
    n("#print").innerHTML =
      `<h1>${T(s.title || "拾光日记")}</h1><p>${Rt(s)}</p>${p ? `<figure><img src="${p}"><figcaption>${T(s.caption)}</figcaption></figure>` : ""}<article>${T(s.text)}</article>`;
    const t = n("#print img");
    (t ? t.decode() : Promise.resolve()).then(() => window.print());
  }
  async function re() {
    await y();
    const t = new Set(m.keys());
    if ((A(s) && t.add(l), !t.size)) {
      g("还没有可备份的日记。");
      return;
    }
    let e = [];
    for (let a of t) {
      const o = a === l ? s : m.get(a);
      e.push({
        ...o,
        image: a === l ? p : await wt(a),
      });
    }
    Ct(
      JSON.stringify({
        app: "shiguang-diary",
        version: 1,
        records: e,
      }),
      "application/json",
      "拾光日记备份-" + D() + ".json",
    );
    v();
    M("已生成 " + t.size + " 篇日记的备份");
  }
  function Ft(t) {
    return (
      typeof t == "string" && t.length < 6e6 && /^data:image\/(?:jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(t)
    );
  }
  function le(t) {
    if (
      !X(t.date) ||
      typeof t.text != "string" ||
      typeof t.title != "string" ||
      typeof t.caption != "string" ||
      t.title.length > 80 ||
      t.caption.length > 24 ||
      typeof t.star != "boolean" ||
      typeof t.photo != "boolean" ||
      (t.photo && !Ft(t.image))
    )
      throw Error();
    let e = Y(t.date);
    for (const [a, o, i] of [
      ["ink", 0, 4],
      ["scale", 0, 2],
      ["font", 0, 2],
      ["stamp", 0, 5],
      ["mood", -1, 5],
      ["weather", -1, 5],
      ["land", 0, 3],
    ]) {
      if (!Number.isInteger(t[a]) || t[a] < o || t[a] > i) throw Error();
      e[a] = t[a];
    }
    for (const a of ["text", "title", "caption", "star", "photo"]) e[a] = t[a];
    e.v = Date.now();
    return {
      r: e,
      pic: t.photo ? t.image : "",
    };
  }
  async function ce(t) {
    if (t)
      try {
        const e = JSON.parse(await t.text());
        if (e.app !== "shiguang-diary" || e.version !== 1 || !Array.isArray(e.records)) throw Error();
        const a = new Set(m.keys());
        let o = [];
        for (const i of e.records) {
          let r = le(i);
          !a.has(r.r.date) && A(r.r) && (o.push(r), a.add(r.r.date));
        }
        if (!o.length) {
          g("没有可新增的日记。已有日期的内容都已保留。");
          return;
        }
        W = o;
        $(
          "确认恢复",
          `<p>将新增 ${o.length} 篇，跳过 ${e.records.length - o.length} 篇。原有日记会保留。</p><div class="pair">${d("close", "取消", "soft")}${d("restore", "确认导入", "primary")}</div>`,
        );
      } catch {
        g("无法识别这个文件，请使用拾光日记导出的 JSON 备份。");
      }
  }
  async function de() {
    if (!W) return;
    const t = W;
    W = null;
    let e = 0;
    try {
      for (const { r: a, pic: o } of t) m.has(a.date) || (await _(a, o, true), e++);
      v();
      await C(l);
      M("已恢复 " + e + " 篇日记");
    } catch {
      at();
      g("已导入 " + e + " 篇。请检查存储空间后重试，已有日期会自动跳过。");
    }
  }
  async function fe(t, e) {
    const a = Number(e);
    switch (t) {
      case "close":
        v();
        break;
      case "today":
        await C(D());
        break;
      case "day":
        await C(Pt(l, a));
        break;
      case "sheet":
        c.scrollTop = Math.max(0, (Q + a) * c.clientHeight);
        et();
        H("page");
        break;
      case "datePick":
        await C(e);
        break;
      case "date":
        _t();
        break;
      case "jump":
        X(n("#dateInput").value)
          ? await C(n("#dateInput").value)
          : (n("#dateWarn").textContent = "请选择 1900 至 2199 年之间的日期");
        break;
      case "month": {
        let o = N(I + "-01");
        o.setMonth(o.getMonth() + a);
        X(D(o)) && ((I = D(o).slice(0, 7)), at(), H());
        break;
      }
      case "calendar": {
        let o = !j.classList.contains("calendar");
        kt(o);
        Ot(o);
        break;
      }
      case "index":
        (await y()) ? ((P = false), ae()) : g("请先导出尚未保存的内容");
        break;
      case "favorites":
        P = !P;
        n("#modal [data-act=favorites]").classList.toggle("selected", P);
        Mt();
        break;
      case "sound":
        f.sound = !f.sound;
        dt();
        nt();
        f.sound ? H() : V.pause();
        M(f.sound ? "已打开音效" : "已关闭音效");
        break;
      case "settings":
        St();
        break;
      case "switch":
        f[e] = !f[e];
        nt();
        dt();
        ht();
        e === "sound" && (f.sound ? H() : V.pause());
        St();
        break;
      case "save": {
        if (!A(s)) {
          c.focus();
          M("先写点什么吧");
          return;
        }
        (await y()) ? (H("ink"), M("日记已保存在这台设备上")) : g("暂时无法保存，请通过备份菜单导出日记。");
        break;
      }
      case "star":
        s.star = !s.star;
        K();
        x();
        H();
        M(s.star ? "已收藏，可在日记目录里查看" : "已取消收藏");
        break;
      case "weather":
      case "mood":
      case "stamp":
        te(t);
        break;
      case "select":
        s[e.slice(0, -1)] = Number(e.slice(-1));
        v();
        K();
        x();
        H();
        break;
      case "resetTag":
        s[e] = -1;
        v();
        K();
        x();
        break;
      case "ink":
        xt();
        break;
      case "style": {
        let o = e.slice(0, -1);
        f[o] = s[o] = Number(e.slice(-1));
        nt();
        ht();
        A(s) && x();
        xt();
        break;
      }
      case "picture":
        mt();
        break;
      case "upload":
        n("#chooseFile").click();
        break;
      case "removePhoto":
        p = "";
        s.photo = false;
        s.caption = "";
        O();
        x(true);
        mt();
        break;
      case "land":
        s.land = a;
        O();
        x();
        v();
        break;
      case "more":
        se();
        break;
      case "backup":
        oe();
        break;
      case "txt":
        ne();
        break;
      case "print":
        ie();
        break;
      case "export":
        await re();
        break;
      case "import":
        (await y()) ? n("#importFile").click() : g("请先导出未保存的日记");
        break;
      case "restore":
        await de();
        break;
      case "askDelete":
        if (!A(s)) {
          g("这一天还没有写日记。");
          break;
        }
        $(
          "删除这篇日记？",
          `<p>${l} 的文字和照片会一起删除。关闭网页前，可从“更多操作”恢复最近删除的一篇。</p><div class="pair">${d("close", "保留", "soft")}${d("delete", "确认删除", "danger primary")}</div>`,
        );
        break;
      case "delete": {
        if (!(await y())) return g("未能保存，请先导出备份。");
        const o = {
          r: {
            ...s,
          },
          pic: p,
        };
        await _(s, "", true, true);
        L = o;
        s = Y(l);
        p = "";
        z++;
        v();
        vt();
        M("已删除，可在更多操作中恢复");
        break;
      }
      case "undo": {
        if (!L || !(await y())) break;
        if (m.has(L.r.date)) {
          g("这一天已有新日记，为防止覆盖，暂时不能恢复。");
          return;
        }
        let o = L.r.date;
        await _(L.r, L.pic, true);
        L = null;
        await C(o);
        M("已恢复日记");
        break;
      }
    }
  }
  function Ut() {
    g("操作未完成，请检查本机空间或浏览器的存储权限，并导出备份。");
  }
  let lt = false;
  document.addEventListener("click", async (t) => {
    const e = t.target.closest("[data-act]");
    if (!(!e || At || lt || e.disabled)) {
      lt = true;
      try {
        await fe(e.dataset.act, e.dataset.val);
      } catch {
        Ut();
      } finally {
        lt = false;
      }
    }
  });
  u.addEventListener("click", (t) => {
    if (t.target === u) {
      let e = u.getBoundingClientRect();
      (t.clientX < e.left || t.clientX > e.right || t.clientY < e.top || t.clientY > e.bottom) && v();
    }
  });
  document.addEventListener("keydown", (t) => {
    t.isComposing ||
      ((t.ctrlKey || t.metaKey) &&
        t.key.toLowerCase() === "s" &&
        (t.preventDefault(), u.open || n("#save").click()),
      t.key === "Escape" && u.open && v(),
      t.key === "Enter" && t.target.id === "dateInput" && n("#modal [data-act=jump]").click(),
      t.key === "Enter" && t.target.id === "title" && (t.preventDefault(), c.focus()));
  });
  document.addEventListener("input", (t) => {
    const e = t.target;
    (e === c || e === F) && ((s[e.id] = e.value), x());
    e.id === "phototext" && ((s.caption = e.value), O(), x());
    e.id === "find" && Mt();
  });
  n("#chooseFile").addEventListener("change", (t) => {
    const e = t.target.files[0];
    t.target.value = "";
    ee(e);
  });
  n("#importFile").addEventListener("change", (t) => {
    const e = t.target.files[0];
    t.target.value = "";
    ce(e);
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && E && y();
  });
  window.addEventListener("pagehide", () => {
    E && y();
  });
  const Bt = matchMedia("(max-width:800px)");
  Bt.addEventListener("change", () => {
    kt(false);
    O();
  });
  var Tt;
  let ct = ((Tt = window.visualViewport) == null ? undefined : Tt.height) || innerHeight;
  function ot() {
    var o;
    const t = document.activeElement === c || document.activeElement === F,
      e = ((o = window.visualViewport) == null ? undefined : o.height) || innerHeight;
    (!t || e > ct) && (ct = e);
    const a = t && Bt.matches && (ct - e > 135 || e < 485);
    document.body.classList.toggle("typing", a);
    a &&
      (document.body.style.setProperty("--vh", Math.floor(e) + "px"),
      document.activeElement === c &&
        c.selectionEnd === c.value.length &&
        requestAnimationFrame(() => {
          bt();
          c.scrollTop = c.scrollHeight;
        }),
      window.scrollY > 0 && window.scrollTo(0, 0));
  }
  var qt;
  (qt = window.visualViewport) == null || qt.addEventListener("resize", ot);
  window.addEventListener("resize", ot);
  document.addEventListener("focusin", ot);
  document.addEventListener("focusout", () => setTimeout(ot, 180));
  window.addEventListener("beforeunload", (t) => {
    E && (y(), t.preventDefault(), (t.returnValue = ""));
  });
  async function pe() {
    F.disabled = true;
    dt();
    await Gt();
    s = {
      ...(m.get(l) || Y(l)),
    };
    p = await wt(l);
    vt();
    c.disabled = F.disabled = false;
    At = false;
    q === "memory" && g("本浏览器不允许保存日记。可以临时书写，离开前请导出备份。");
  }
  pe().catch(Ut);
})();
