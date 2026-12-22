"use strict";

(() => {
  const o = (e) => document.querySelector(e),
    b = (e) => Array.from(document.querySelectorAll(e)),
    Te = {
      edit: "M4 15.8 15.9 3.9a2.84 2.84 0 0 1 4 4L8 19.8l-5.2 1.4L4 15.8ZM14 6l4 4",
      bell: "M18 9a6 6 0 0 0-12 0c0 5-2.8 5.5-2.8 7.2A.8.8 0 0 0 4 17h16a.8.8 0 0 0 .8-.8C20.8 14.5 18 14 18 9ZM10 20q2 3 4 0M12 2v1",
      mute: "M2 2l20 20M5.8 7.3C5.3 13 3 14.2 3 16q0 1 1 1h13M9 3.8q2-1 3-1A6 6 0 0 1 18 9q0 2.8 1.4 5M10 20q2 3 4 0",
      expand: "M3 9V4q0-1 1-1h5m6 0h5q1 0 1 1v5M3 15v5q0 1 1 1h5m6 0h5q1 0 1-1v-5",
      shrink: "M3 9h5q1 0 1-1V3m6 0v5q0 1 1 1h5M3 15h5q1 0 1 1v5m6 0v-5q0-1 1-1h5",
      timer: "M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM10 2h4m-2 0v3m6 3 1.5-1.5M12 14l3-4",
      calendar: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM8 3v4m8-4v4M3 10h18m-13 5h2m4 0h2",
      minus: "M5 12h14",
      plus: "M5 12h14M12 5v14",
      down: "m6 9 6 6 6-6",
      play: "M6 4.7c0-1.2 1.2-1.8 2.2-1.2l12 7.3c1 .5 1 1.9 0 2.5l-12 7.2c-1 .6-2.2 0-2.2-1.1Z",
      pause: "M6 4h3v16H6zM15 4h3v16h-3z",
      reset: "M4 3v6h6M4.5 9A8.5 8.5 0 1 1 4 14",
      check: "m5 12 4.5 4.5L19 7",
      close: "M6 6l12 12M6 18 18 6",
      volume: "M11 4L5 9H2v6h3l6 5ZM15 9q3 3 0 6M18 6q6 6 0 12",
      stop: "M5 5h14v14H5z",
    },
    d = (e) => `<svg class="i ${e}" aria-hidden="true" viewBox="0 0 24 24"><path d="${Te[e]}"/></svg>`;
  for (const e of b("[data-i]")) e.outerHTML = d(e.dataset.i);
  const p = document.body,
    L = [o("#h"), o("#m"), o("#s")],
    ce = b(".readout"),
    T = o("#date"),
    m = o("#panel"),
    fe = "dusk.focus.timer.v1",
    de = "dusk.focus.settings.v1",
    ae = {
      bell: "清脆双铃",
      chime: "微风风铃",
      piano: "轻柔钢琴",
      beep: "电子提示音",
      none: "静音",
    },
    ee = "专注倒计时",
    N = (e) => String(e).padStart(2, "0"),
    Y = 359999,
    K = (e) => [e.getFullYear(), N(e.getMonth() + 1), N(e.getDate())].join("-"),
    F = (e = 0) => {
      const t = new Date();
      t.setDate(t.getDate() + e);
      return K(t);
    },
    V = (e) => [Math.floor(e / 3600), Math.floor(e / 60) % 60, e % 60].map(N),
    me = (e) => [e.getHours(), e.getMinutes(), e.getSeconds()].map(N).join(":"),
    qe = () => new Date(Math.ceil((Date.now() + 6e5) / 6e4) * 6e4);
  let s = {
      title: ee,
      tone: "bell",
      tick: false,
      repeat: false,
    },
    a = "idle",
    r = "length",
    k = 300,
    h = "",
    w = 0,
    q = 0,
    l = 0,
    P = 0,
    ue = 0;
  function c(e, t = 2500) {
    clearTimeout(ue);
    const n = o("#toast");
    n.textContent = e;
    n.classList.toggle("show", !!e);
    e && (ue = setTimeout(() => c(""), t));
  }
  function te() {
    try {
      localStorage.setItem(de, JSON.stringify(s));
    } catch {}
  }
  function C() {
    try {
      sessionStorage.setItem(
        fe,
        JSON.stringify({
          state: a,
          mode: r,
          duration: k,
          target: h,
          end: w,
          amount: q,
          remaining: l,
        }),
      );
    } catch {}
  }
  function Se() {
    try {
      const e = JSON.parse(localStorage.getItem(de));
      e &&
        Object.keys(ae).includes(e.tone) &&
        typeof e.title == "string" &&
        e.title.length <= 32 &&
        (s = {
          ...s,
          ...e,
        });
    } catch {}
    try {
      const e = JSON.parse(sessionStorage.getItem(fe));
      if (
        !e ||
        !["idle", "running", "paused", "done"].includes(e.state) ||
        !["length", "target"].includes(e.mode) ||
        ![e.end, e.duration, e.amount, e.remaining].every((t) => Number.isFinite(t) && t >= 0) ||
        e.duration > Y ||
        typeof e.target != "string" ||
        (e.state !== "idle" && !e.amount)
      )
        return;
      ({ state: a, mode: r, duration: k, target: h, end: w, amount: q, remaining: l } = e);
    } catch {}
  }
  function se() {
    o("#title").textContent = s.title;
    o("#sound").innerHTML =
      d(s.tone === "none" ? "mute" : "bell") + "<span>" + (s.tone === "none" ? "静音" : "铃声") + "</span>";
    o("#sound").title = "铃声 · " + ae[s.tone];
    a === "idle" && (document.title = s.title);
  }
  function ge(e, t, n) {
    m.className = n;
    m.innerHTML =
      `<div class="dialoghead"><h2 id="dtitle">${e}</h2><button aria-label="关闭" data-close>${d("close")}</button></div>` +
      t;
    m.open || m.showModal();
  }
  function X() {
    m.open && m.close();
    a !== "done" && g();
  }
  function Ce() {
    ge(
      "设置标题",
      '<form id="nameform"><input type="text" id="activity" maxlength="16" placeholder="例如　课堂练习" aria-label="倒计时标题" autocomplete="off"><div class="pair"><button type="button" id="defaultname">恢复默认</button><button class="ok" type="submit">保存</button></div></form>',
      "titles",
    );
    const e = o("#activity");
    e.value = s.title;
    e.focus();
    e.select();
    o("#defaultname").onclick = () => {
      e.value = ee;
      e.select();
    };
    o("#nameform").onsubmit = (t) => {
      t.preventDefault();
      s.title = e.value.trim() || ee;
      te();
      se();
      X();
      a !== "idle" && G();
    };
  }
  m.addEventListener("click", (e) => {
    const t = m.getBoundingClientRect();
    (e.target.closest("[data-close]") ||
      (e.target === m &&
        (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom))) &&
      X();
  });
  m.addEventListener("cancel", (e) => {
    e.preventDefault();
    X();
  });
  o("#rename").onclick = Ce;
  let M = null,
    H = 0,
    I = null,
    he = 0,
    O = null;
  const R = new Map(),
    pe = (e) => document.getElementById("clip-" + e)?.textContent || "audio/" + e + ".mp3";
  function U() {
    if (!(s.tone === "none" && !m.open))
      try {
        M || (M = new (window.AudioContext || window.webkitAudioContext)());
        M.state !== "running" && M.resume().catch(() => {});
      } catch {}
  }
  function ne(e) {
    if (!M) return Promise.resolve(null);
    if (!R.has(e)) {
      const t = pe(e);
      if (location.protocol === "file:" && !t.startsWith("data:")) return Promise.resolve(null);
      const n = fetch(t)
        .then((i) => i.arrayBuffer())
        .then((i) => M.decodeAudioData(i))
        .catch(() => (R.delete(e), null));
      R.set(e, n);
    }
    return R.get(e);
  }
  function W() {
    s.tone !== "none" && (U(), ne(s.tone), s.tick && ne("tick"));
  }
  function g() {
    if ((H++, clearTimeout(he), (o("#silence").innerHTML = d("mute") + "停止铃声"), I)) {
      const e = I;
      if (((I = null), (e.onended = null), e.pause)) e.pause();
      else
        try {
          e.stop();
        } catch {}
    }
    p.classList.remove("ringing");
    O && ((O.innerHTML = d("volume")), (O = null));
  }
  async function D(e, t = 1, n = false, i = null) {
    if ((g(), e === "none")) return;
    const u = H;
    n && p.classList.add("ringing");
    i && ((i.innerHTML = d("stop")), (O = i));
    const f = await ne(e);
    if (H !== u) return;
    function y() {
      H === u &&
        (t > 1
          ? (he = setTimeout(() => {
              H === u && D(e, t - 1, n);
            }, 310))
          : g());
    }
    function Q() {
      const v = new Audio(pe(e));
      I = v;
      v.onended = y;
      v.play().catch(() => {
        H === u &&
          (g(),
          n
            ? (p.classList.add("blocked"),
              (o("#silence").innerHTML = d("volume") + "播放铃声"),
              c("时间到！点“播放铃声”可手动响铃。", 4800))
            : c("铃声播放受限，请再试一次"));
      });
    }
    if (f && M.state === "running")
      try {
        const v = M.createBufferSource();
        v.buffer = f;
        v.connect(M.destination);
        v.onended = y;
        I = v;
        v.start();
        return;
      } catch {}
    Q();
  }
  function Ae() {
    g();
    p.classList.remove("blocked");
    const e = Object.entries(ae)
      .map(
        ([n, i]) => `<div class="soundrow">
 <button class="selecttone" data-tone="${n}"><b></b>${i}</button>
 ${n === "none" ? "" : '<button class="listen" aria-label="试听' + i + '" data-listen="' + n + '">' + d("volume") + "</button>"}</div>`,
      )
      .join("");
    ge(
      "铃声设置",
      `<div class="sounds">${e}</div>
 <label class="opt"><span>最后 10 秒节拍</span><input type="checkbox" id="tick"></label>
 <label class="opt"><span>结束铃声响三次</span><input type="checkbox" id="repeat"></label>
 <button class="ok" data-close>完成</button>`,
      "soundmenu",
    );
    function t() {
      for (const n of b(".selecttone")) n.setAttribute("aria-pressed", n.dataset.tone === s.tone);
      for (const n of ["tick", "repeat"]) {
        const i = o("#" + n);
        i.checked = !!s[n] && s.tone !== "none";
        i.disabled = s.tone === "none";
      }
    }
    t();
    for (const n of b(".selecttone"))
      n.onclick = () => {
        s.tone = n.dataset.tone;
        te();
        se();
        t();
        g();
        s.tone !== "none" && (W(), D(s.tone, 1, false, n.nextElementSibling));
      };
    for (const n of b(".listen"))
      n.onclick = () => {
        n === O ? g() : (U(), D(n.dataset.listen, 1, false, n));
      };
    for (const n of ["tick", "repeat"])
      o("#" + n).onchange = (i) => {
        s[n] = i.target.checked;
        te();
        g();
        n === "tick" && s[n] && (U(), D("tick"));
      };
  }
  o("#sound").onclick = Ae;
  o("#silence").onclick = () => {
    p.classList.contains("blocked") ? (p.classList.remove("blocked"), c(""), U(), D(s.tone, 1, true)) : g();
  };
  const re = (e) => K(e) + "T" + me(e);
  function ie(e) {
    const t = e.value.length;
    e.style.fontSize = t <= 2 ? "" : (e.parentElement.clientWidth * 1.51) / t + "px";
  }
  function $(e) {
    L.forEach((t, n) => {
      t.value = N(e[n]);
      ie(t);
    });
  }
  function Z() {
    T.min = F();
    const e = T.value;
    o("#daylabel").textContent = e ? e.replace(/-/g, " / ") : "选择日期";
    o("#today").setAttribute("aria-pressed", F() === e);
    o("#tomorrow").setAttribute("aria-pressed", F(1) === e);
  }
  function le() {
    const e = qe();
    h = re(e);
  }
  function z() {
    p.dataset.mode = r;
    L.forEach((e, t) => (e.maxLength = r === "target" ? 2 : [2, 4, 6][t]));
    for (const e of ["length", "target"]) o("#" + e).setAttribute("aria-pressed", e === r);
    if (r === "length") ($(V(k)), B());
    else {
      (!h || !Number.isFinite(new Date(h).getTime())) && le();
      const e = h.split("T");
      T.value = e[0];
      $(e[1].split(":"));
      Z();
    }
    for (const [e, t] of b(".unit label").entries())
      t.textContent = (r === "target" ? ["时", "分", "秒"] : ["小时", "分钟", "秒"])[e];
    o("#reset").innerHTML = d("reset") + (r === "target" ? "重置" : "清零");
  }
  function B() {
    const [e, t, n] = L.map((i) => Number(i.value));
    for (const i of b("[data-min]")) i.setAttribute("aria-pressed", !e && !n && t === Number(i.dataset.min));
  }
  function S() {
    if (a !== "idle") return true;
    const [e, t, n] = L.map((i) => Number(i.value) || 0);
    if (r === "length") {
      const i = e * 3600 + t * 60 + n;
      if (i > Y) return (c("按时长最多可设 99 小时 59 分 59 秒"), false);
      k = i;
      $(V(i));
      B();
    } else {
      if (!T.value) return (c("请选择结束日期"), false);
      if (e > 23 || t > 59 || n > 59) return (c("小时填 0 到 23，分和秒填 0 到 59"), false);
      $([e, t, n]);
      const i = T.value + "T" + [e, t, n].map(N).join(":"),
        u = new Date(i);
      if (!Number.isFinite(+u) || re(u) !== i) return (c("请选择有效的当地时间"), false);
      h = i;
      Z();
    }
    C();
    return true;
  }
  function ve(e) {
    r === e ||
      a !== "idle" ||
      (S(), c(""), (r = e), e === "target" && (!h || new Date(h).getTime() <= Date.now()) && le(), z(), C());
  }
  function be(e, t) {
    if (a !== "idle" || (c(""), !S())) return;
    const n = t * [3600, 60, 1][e];
    if (r === "length") ((k = Math.max(0, Math.min(Y, k + n))), $(V(k)), B());
    else {
      const i = new Date(h);
      if ((i.setSeconds(i.getSeconds() + n), i.getFullYear() > 9999 || K(i) < F())) {
        c("请选择今天或之后的日期");
        return;
      }
      h = re(i);
      z();
    }
    C();
  }
  for (const [e, t] of L.entries()) {
    const n = () => {
      try {
        t.select();
      } catch {}
    };
    t.addEventListener("focus", () => {
      c("");
      n();
    });
    t.addEventListener("click", n);
    t.addEventListener("blur", () => {
      a === "idle" && S();
    });
    t.addEventListener("input", (i) => {
      const u = t.value
        .replace(/[０-９]/g, (f) => String.fromCharCode(f.charCodeAt(0) - 65248))
        .replace(/\D/g, "");
      t.value = u.slice(0, t.maxLength);
      ie(t);
      B();
    });
    t.addEventListener("keydown", (i) => {
      i.key === "ArrowUp" || i.key === "ArrowDown"
        ? (i.preventDefault(), be(e, i.key === "ArrowUp" ? 1 : -1), n())
        : i.key === ":" || i.key === "："
          ? (i.preventDefault(), e < 2 && L[e + 1].focus())
          : i.key === "Enter"
            ? (i.preventDefault(),
              e < 2 && matchMedia("(pointer:coarse)").matches ? L[e + 1].focus() : (t.blur(), Me()))
            : i.key === "Escape" && t.blur();
    });
    t.addEventListener("paste", (i) => {
      const u = i.clipboardData?.getData("text").trim() || "";
      if (!u) return;
      if ((i.preventDefault(), /^\d+$/.test(u))) {
        if (u.length > t.maxLength) {
          c("数字太长，请检查输入");
          return;
        }
        t.value = u;
        ie(t);
        B();
        return;
      }
      const f = u.replace(/：/g, ":").split(":");
      if (f.length >= 2 && f.length <= 3 && f.every((y) => /^\d{1,2}$/.test(y))) {
        f.length === 2 && (r === "length" ? f.unshift("00") : f.push("00"));
        $(f);
        S();
        return;
      }
      c("可粘贴数字或 00:05:00 格式的时间");
    });
  }
  for (const e of b("[data-step]")) {
    const t = L.indexOf(e.closest(".box").querySelector("input"));
    e.onclick = () => be(t, Number(e.dataset.step));
  }
  for (const e of b("[data-min]"))
    e.onclick = () => {
      k = Number(e.dataset.min) * 60;
      c("");
      z();
      C();
    };
  o("#length").onclick = () => ve("length");
  o("#target").onclick = () => ve("target");
  T.addEventListener("change", () => {
    Z();
    S();
  });
  for (const [e, t] of [o("#today"), o("#tomorrow")].entries())
    t.onclick = () => {
      T.value = F(e);
      Z();
      S();
      c("");
    };
  let x = null,
    _ = false,
    E = -1;
  async function ke() {
    if (!(!navigator.wakeLock || x || _ || a !== "running" || document.hidden)) {
      _ = true;
      try {
        const e = await navigator.wakeLock.request("screen");
        a !== "running" || document.hidden
          ? await e.release()
          : ((x = e),
            e.addEventListener(
              "release",
              () => {
                x === e && (x = null);
              },
              {
                once: true,
              },
            ));
      } catch {
      } finally {
        _ = false;
      }
    }
  }
  function we() {
    x && x.release().catch(() => {});
    x = null;
  }
  function G() {
    const e = Math.max(0, Math.ceil(l / 1e3)),
      t = r === "target" ? Math.floor(e / 86400) : 0,
      n = V(t ? e % 86400 : e);
    for (let A = 0; A < 3; A++) ce[A].textContent !== n[A] && (ce[A].textContent = n[A]);
    const i = q ? Math.min(1, l / q) : 0;
    o("#progress b").style.transform = "scaleX(" + i + ")";
    const u = a === "paused" ? "已暂停" : a === "done" ? "时间到！" : "倒计时中";
    let f = u;
    t && (f += " · 还剩 " + t + " 天");
    o("#status").textContent !== f && (o("#status").textContent = f);
    const y = new Date(w),
      Q = K(y) === F() ? "" : y.getMonth() + 1 + "月" + y.getDate() + "日 ",
      v = a === "paused" ? "计时已暂停" : Q + me(y) + " 结束";
    o("#eta").textContent !== v && (o("#eta").textContent = v);
    o('[data-shift="-1"]').disabled = l <= 6e4;
    o('[data-shift="1"]').disabled =
      r === "length" ? l + 6e4 > Y * 1e3 : new Date(w + 6e4).getFullYear() > 9999;
    p.classList.toggle("near", a === "running" && e <= 10);
    document.title = (a === "done" ? u : (t ? t + "天 " : "") + n.join(":")) + " · " + s.title;
  }
  function J(e) {
    a = e;
    p.dataset.state = e;
    p.classList.remove("near", "blocked");
    const t = o("#toggle");
    if (e === "idle") ((document.title = s.title), z(), (t.innerHTML = d("play") + "开始倒计时"));
    else {
      for (const [n, i] of b(".unit label").entries()) i.textContent = ["小时", "分钟", "秒"][n];
      t.innerHTML =
        e === "running"
          ? d("pause") + "暂停"
          : e === "paused"
            ? d("play") + "继续倒计时"
            : r === "length"
              ? d("play") + "再来一次"
              : d("calendar") + "重新设置";
      o("#reset").innerHTML =
        d("reset") + (e === "done" && r === "target" ? "按时长" : e === "done" ? "返回" : "重置");
      G();
    }
    e === "running" ? ke() : we();
    C();
  }
  function j() {
    if ((clearTimeout(P), a !== "running")) return;
    l = Math.max(0, w - Date.now());
    const e = Math.ceil(l / 1e3);
    if (!l) {
      ye();
      return;
    }
    e !== E &&
      (s.tick && s.tone !== "none" && e <= 10 && e > 0 && !m.open && E > e && D("tick"), (E = e), G());
    const t = l - (e - 1) * 1e3;
    P = setTimeout(j, Math.max(8, t + 4));
  }
  function ye() {
    a === "running" && (clearTimeout(P), X(), c(""), (l = 0), J("done"), D(s.tone, s.repeat ? 3 : 1, true));
  }
  function Me() {
    if (a === "running" || m.open) return;
    if ((g(), c(""), a === "done" && r === "target")) {
      Le(true);
      return;
    }
    const e = Date.now();
    if (!(a === "idle" && !S())) {
      if (a !== "paused") {
        if (r === "target") {
          const t = new Date(h).getTime();
          if (!Number.isFinite(t) || t <= e) {
            c("结束时间要晚于现在，可改选明天");
            return;
          }
          l = t - e;
        } else {
          if (!k) {
            c("请先输入大于 0 的时长");
            return;
          }
          l = k * 1e3;
        }
        q = l;
      }
      W();
      w = e + l;
      E = Math.ceil(l / 1e3);
      J("running");
      j();
    }
  }
  function He() {
    if (a === "running") {
      if (((l = Math.max(0, w - Date.now())), !l)) {
        ye();
        return;
      }
      clearTimeout(P);
      g();
      J("paused");
      r === "target" && c("继续时，结束时间将按暂停时长顺延");
    }
  }
  function Le(e = false) {
    clearTimeout(P);
    g();
    c("");
    a === "done" && r === "target" && !e && (r = "length");
    a === "idle" && r === "length" && (k = 0);
    r === "target" && (e || a === "idle" || new Date(h).getTime() <= Date.now()) && le();
    q = l = w = 0;
    E = -1;
    J("idle");
  }
  function Fe(e) {
    if (!["running", "paused"].includes(a) || (a === "running" && j(), !["running", "paused"].includes(a)))
      return;
    const t = l + e;
    t <= 0 ||
      (r === "length" && t > Y * 1e3) ||
      new Date(w + e).getFullYear() > 9999 ||
      ((l = t), (q += e), (w += e), (E = Math.ceil(t / 1e3)), G(), C(), a === "running" && j());
  }
  for (const e of b("[data-shift]")) e.onclick = () => Fe(Number(e.dataset.shift) * 6e4);
  const xe = () => (a === "running" ? He() : Me());
  o("#toggle").onclick = xe;
  o("#reset").onclick = () => Le();
  function De(e) {
    p.classList.toggle("immersive", e);
    o("#full").innerHTML = d(e ? "shrink" : "expand") + "<span>" + (e ? "退出全屏" : "全屏") + "</span>";
    o("#full").setAttribute("aria-label", e ? "退出全屏" : "进入全屏");
  }
  async function oe() {
    const e = document.documentElement,
      t = p.classList.contains("immersive");
    De(!t);
    try {
      t
        ? document.fullscreenElement
          ? await document.exitFullscreen()
          : document.webkitFullscreenElement && document.webkitExitFullscreen()
        : e.requestFullscreen
          ? await e.requestFullscreen()
          : e.webkitRequestFullscreen && e.webkitRequestFullscreen();
    } catch {}
  }
  o("#full").onclick = oe;
  for (const e of ["fullscreenchange", "webkitfullscreenchange"])
    document.addEventListener(e, () =>
      De(!!(document.fullscreenElement || document.webkitFullscreenElement)),
    );
  document.addEventListener("keydown", (e) => {
    if (!(e.repeat || e.altKey || e.ctrlKey || e.metaKey || m.open || e.target.matches("input"))) {
      if (e.key === "Escape" && p.classList.contains("immersive")) {
        oe();
        return;
      }
      if (e.key.toLowerCase() === "f") {
        oe();
        return;
      }
      e.code === "Space" &&
        (!e.target.closest("button") || !e.target.matches(":focus-visible") || e.target.closest("#toggle")) &&
        (e.preventDefault(), xe());
    }
  });
  function Ee() {
    a === "running" && ((E = -1), j(), ke());
    a === "idle" && r === "target" && Z();
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden || Ee();
  });
  window.addEventListener("pageshow", Ee);
  window.addEventListener("pagehide", () => {
    C();
    we();
    g();
  });
  document.addEventListener(
    "pointerdown",
    () => {
      a === "running" && s.tone !== "none" && W();
    },
    {
      passive: true,
    },
  );
  Se();
  se();
  z();
  for (let e = 0; e < 31; e++) {
    const t = document.createElement("b"),
      n = 0.06 + (e % 4) * 0.024;
    t.style.cssText =
      "width:" +
      n +
      "rem;height:" +
      n +
      "rem;left:" +
      (((e * 13.61) % 98) + 1) +
      "%;top:" +
      (((e * 7.34) % 47) + 1) +
      "%;animation-delay:" +
      -e * 0.79 +
      "s";
    o(".flares").appendChild(t);
  }
  a === "running" && ((l = Math.max(0, w - Date.now())), l ? W() : (a = "done"));
  J(a);
  a === "running" && j();
})();
