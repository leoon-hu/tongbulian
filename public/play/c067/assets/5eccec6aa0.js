"use strict";

(() => {
  const select = (t) => document.querySelector(t),
    O = (t) => Array.from(document.querySelectorAll(t)),
    d = (t) =>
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
    vt = {
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
      out: '<path d="M4 14v6h16v-6M12 15V3M7 8l5-5 5 5"/>',
      write: '<path d="M12 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-7M9 16l1-5 9-9 3 3-9 9z"/>',
      list: '<path d="M3 4h5v16H3zm6 0h5v16H9zm6 2 4-1 3 14-4 1z"/>',
      month:
        '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3h2"/>',
      star: '<path d="m12 2.5 3.1 6.1 6.9 1-5 4.9 1.2 6.9L12 18l-6.2 3.4L7 14.5 2 9.6l6.9-1z" fill="currentColor" stroke-width="1.5"/>',
      time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      close: '<path d="m6 6 12 12m0-12L6 18"/>',
      right: '<path d="m9 5 7 7-7 7"/>',
      left: '<path d="m15 5-7 7 7 7"/>',
      book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
      ok: '<path d="m5 12 5 5 10-11"/>',
      light: '<path d="M8 16c0-2-3-3-3-7a7 7 0 1 1 14 0c0 4-3 5-3 7zm1 4h6"/>',
      print: '<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1"/>',
    },
    r = (t, e = 19) =>
      `<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt[t]}</svg>`,
    q = (t) => String(t).padStart(2, "0"),
    $t = (t) => t.getFullYear() + "-" + q(t.getMonth() + 1),
    Q = (t) => $t(t) + "-" + q(t.getDate()),
    f = () => Q(new Date()),
    wt = (t) =>
      /^\d{4}-\d\d-\d\d$/.test(t) &&
      t >= "1900-01-01" &&
      t <= "9999-12-31" &&
      Q(new Date(t + "T12:00:00")) === t,
    Z = (t) => +t.slice(5, 7) + "月" + +t.slice(-2) + "日",
    yt = (t) => "星期" + "日一二三四五六"[new Date(t + "T12:00:00").getDay()],
    ot = "tbl.reading.notebook.1",
    et = {
      v: 1,
      name: "",
      cls: "",
      stage: "p",
      sound: true,
      rows: [],
      draft: null,
    },
    G = select("#entry"),
    $ = select("#dlg");
  let i,
    E = true,
    h = "write",
    v = null,
    p = "p",
    _ = 0,
    u = f();
  let at,
    m = false;
  try {
    if (((i = JSON.parse(localStorage.getItem(ot)) || et), !Array.isArray(i.rows))) throw Error();
  } catch {
    i = et;
    E = false;
  }
  const A = {
      p: "小学版",
      s: "中学版",
    },
    K = {
      p: [
        ["故事里发生了什么？", "谁在哪里做了什么？试着用自己的话说一说。"],
        ["我摘下的好词好句", "抄下一个好词或一句喜欢的话，写上页码。"],
        ["我想说的话", "你最喜欢谁？如果换成你，你会怎么做？"],
      ],
      s: [
        ["内容概括", "梳理情节转折，或概括这一节的主要观点。"],
        ["原文摘录与出处", "摘录关键句，标明章节或页码。"],
        ["我的批注与思考", "哪处细节支持你的看法？写下你的理解、质疑或联想。"],
      ],
    },
    _t = ["", "不太喜欢", "有点喜欢", "还不错", "很喜欢", "特别喜欢"],
    H = (t) => t.slice().sort((e, a) => a.date.localeCompare(e.date) || a.time - e.time),
    b = (t) => select("#" + t).value.trim(),
    j = (t) => (b(t) ? Number(b(t)) : null),
    L = (t) => (t.first && t.last ? t.last - t.first + 1 : 0),
    X = (t) => (L(t) ? "第 " + t.first + "–" + t.last + " 页" : ""),
    lt = () => Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 11),
    C = (t) => i.rows.find((e) => e.id === t);
  function k(t) {
    clearTimeout(at);
    select("#toast").textContent = t;
    select("#toast").classList.add("on");
    at = setTimeout(() => select("#toast").classList.remove("on"), 2400);
  }
  function T() {
    try {
      localStorage.setItem(ot, JSON.stringify(i));
      E = true;
      return true;
    } catch {
      E = false;
      select("#draft").textContent = "仅本次有效，请导出备份";
      return false;
    }
  }
  function Mt() {
    var e;
    if (!i.sound) return;
    const t = select("#saved");
    t.src || (t.src = t.dataset.file);
    try {
      t.currentTime = 0;
      (e = t.play()) == null || e.catch(() => {});
    } catch {}
  }
  function rt() {
    const t = f();
    select("#today").innerHTML = r("month", 16) + t.slice(0, 4) + "年" + Z(t) + "　" + yt(t);
    select("#greet").textContent =
      h === "write"
        ? v
          ? "修改阅读记录"
          : i.name
            ? i.name.slice(0, 6) + "，今天读了什么？"
            : "今天读了什么？"
        : h === "list"
          ? "书页里的足迹"
          : "日子里的书香";
    select("#subtitle").textContent =
      h === "write"
        ? "记下书里的故事，也记下自己的想法。"
        : h === "list"
          ? "在这里，重温读过的书和当时的感受。"
          : "点选日期，回看那一天的阅读记录。";
  }
  function ct() {
    O("[data-stage]").forEach((t) => t.setAttribute("aria-pressed", t.dataset.stage === p));
    K[p].forEach(([t, e], a) => {
      select("#l" + a).textContent = t;
      select("#n" + a).placeholder = e;
    });
    select("#tip").innerHTML =
      "<b>" +
      r("light", 20) +
      "阅读小提示</b><p>" +
      (p === "p"
        ? "读完一小段，合上书，用三句话把故事讲给家人听。"
        : "挑一处让你停下来的细节，想想删去它会有什么不同。") +
      "</p>";
    select("#entryHeading").innerHTML = r("write", 21) + (v ? "修改记录" : "写阅读记录");
    select("#save").innerHTML = r("ok", 19) + (v ? "保存修改" : "保存记录");
    select("#clear").textContent = v ? "取消修改" : "清空";
    rt();
  }
  function dt() {
    select("#stars").innerHTML = [1, 2, 3, 4, 5]
      .map(
        (t) =>
          `<button type="button" aria-label="${t}星" aria-pressed="${_ === t}" class="${_ >= t ? "lit" : ""}" data-rate="${t}">${r("star", 25)}</button>`,
      )
      .join("");
    select("#starText").textContent = _t[_] || "";
  }
  function ut() {
    const t = j("first"),
      e = j("last");
    select("#pages").textContent = t && e && t <= e ? "共 " + (e - t + 1) + " 页" : "页";
    select("#last").setCustomValidity(
      t && !e ? "请填写结束页" : t && e && t > e ? "结束页应不小于起始页" : "",
    );
    select("#first").setCustomValidity(e && !t ? "请填写起始页" : "");
  }
  function R() {
    return {
      id: v,
      title: b("title"),
      author: b("author"),
      date: b("date"),
      mins: j("mins"),
      first: j("first"),
      last: j("last"),
      done: select("#done").checked,
      stage: p,
      rating: _,
      notes: [0, 1, 2].map((t) => b("n" + t)),
    };
  }
  function D() {
    m = true;
    i.draft = R();
    i.stage = p;
    T() && (select("#draft").textContent = "草稿已暂存");
  }
  function x(t) {
    G.reset();
    select("#title").setCustomValidity("");
    v = (t == null ? undefined : t.id) || null;
    p = (t == null ? undefined : t.stage) || i.stage;
    _ = (t == null ? undefined : t.rating) || 0;
    select("#date").max = f();
    select("#date").value = (t == null ? undefined : t.date) || f();
    for (let e of ["title", "author", "mins", "first", "last"])
      select("#" + e).value = (t == null ? undefined : t[e]) ?? "";
    select("#done").checked = (t == null ? undefined : t.done) || false;
    [0, 1, 2].forEach((e) => {
      var a;
      return (select("#n" + e).value =
        ((a = t == null ? undefined : t.notes) == null ? undefined : a[e]) || "");
    });
    select("#draft").textContent = "";
    ut();
    ct();
    dt();
  }
  function nt() {
    const t = v;
    m = false;
    i.draft = null;
    T();
    x(null);
    t && S("list");
  }
  G.addEventListener("input", () => {
    select("#title").setCustomValidity("");
    ut();
    D();
  });
  select("#title").onchange = () => {
    const t = H(i.rows).find((e) => e.title === b("title"));
    t && !b("author") && ((select("#author").value = t.author), D());
  };
  G.onsubmit = (t) => {
    t.preventDefault();
    const e = R();
    if (!e.title) {
      select("#title").setCustomValidity("请填写书名或篇名");
      select("#title").reportValidity();
      return;
    }
    e.id = v || lt();
    e.time = Date.now();
    i.rows = i.rows.filter((o) => o.id !== e.id).concat(e);
    i.stage = p;
    i.draft = null;
    m = false;
    const a = T();
    x();
    select("#search").value = "";
    select("#scope").value = "";
    u = e.date;
    S("list");
    Mt();
    k(a ? "已保存《" + e.title + "》的阅读记录" : "仅本次有效，请立即导出备份");
  };
  function S(t) {
    h = t;
    ["write", "list", "month"].forEach((e) => (select("#" + e).hidden = e !== h));
    O("nav button").forEach((e) => e.setAttribute("aria-pressed", e.dataset.tab === h));
    document.body.dataset.view = h;
    F();
    window.scrollTo(0, 0);
  }
  function F() {
    rt();
    const t = f().slice(0, 7),
      e = H(i.rows),
      a = [],
      o = new Set();
    for (const s of e) o.has(s.title) || (a.push(s), o.add(s.title));
    select("#books").innerHTML = a.map((s) => `<option value="${d(s.title)}"></option>`).join("");
    select("#monthLabel").textContent = +t.slice(-2) + " 月";
    select("#stats").innerHTML = ht(e.filter((s) => s.date.startsWith(t)));
    select("#miniCal").innerHTML = pt(t, true);
    select("#recent").innerHTML = a.length
      ? a
          .slice(0, 3)
          .map(
            (s, c) =>
              `<button class="recentRow" data-view="${s.id}"><i class="cover tone${c}">${r("book", 21)}</i><span><b>${d(s.title)}</b><small>${Z(s.date)} · ${s.done ? "已读完" : s.last ? "读到第 " + s.last + " 页" : s.mins + " 分钟"}</small></span>${r("right", 15)}</button>`,
          )
          .join("")
      : '<p class="emptySide">' + r("book", 26) + "保存第一篇记录后，书会出现在这里。</p>";
    select("#account").innerHTML = i.name ? d(Array.from(i.name)[0]) : r("user", 21);
    h === "list" && tt();
    h === "month" && z();
  }
  function ht(t) {
    const e = new Set(t.map((s) => s.date)).size,
      a = t.reduce((s, c) => s + c.mins, 0),
      o = t.reduce((s, c) => s + L(c), 0);
    return [
      [e, "天", "阅读天数"],
      [a, "分钟", "阅读时长"],
      [o, "页", "累计阅读"],
    ]
      .map(([s, c, l]) => `<div><strong>${s}</strong> ${c}<small>${l}</small></div>`)
      .join("");
  }
  function pt(t, e) {
    const a = new Date(t + "-01T12:00:00"),
      o = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate();
    let s =
      [..."一二三四五六日"].map((l) => "<b>" + l + "</b>").join("") + "<i></i>".repeat((a.getDay() + 6) % 7);
    const c = new Set(i.rows.map((l) => l.date));
    for (let l = 1; l <= o; l++) {
      const g = t + "-" + q(l);
      s += `<button data-day="${g}" aria-label="${g}${c.has(g) ? " 有记录" : ""}" class="${c.has(g) ? "has " : ""}${g === f() ? "today " : ""}${!e && g === u ? "focus" : ""}">${l}</button>`;
    }
    return '<div class="cal">' + s + "</div>";
  }
  function z() {
    const t = u.slice(0, 7),
      e = H(i.rows.filter((o) => o.date.startsWith(t)));
    select("#bigCal").innerHTML =
      `<div class="monthTitle"><button data-move="-1" aria-label="上月">${r("left")}</button><b>${t.slice(0, 4)} 年 ${+t.slice(-2)} 月</b><button data-move="1" aria-label="下月">${r("right")}</button></div><div class="summary">${ht(e)}</div>${pt(t, false)}`;
    const a = e.filter((o) => o.date === u);
    select("#dayList").innerHTML =
      `<div class="heading"><h3>${Z(u)} · ${a.length} 篇</h3>${u <= f() ? '<button class="link" data-add="' + u + '">＋ 补记这天</button>' : ""}</div>` +
      (a.map(ft).join("") || '<div class="empty">这一天还没有阅读记录。</div>');
  }
  function V() {
    const t = b("search").toLowerCase(),
      e = b("scope");
    return H(
      i.rows.filter(
        (a) =>
          (!e || e === a.stage || (e === "done" && a.done) || (e === "open" && !a.done)) &&
          [a.title, a.author, ...a.notes].some((o) => o.toLowerCase().includes(t)),
      ),
    );
  }
  function ft(t) {
    const e = t.notes.find(Boolean);
    return `<button class="row" data-view="${t.id}"><div class="heading"><span class="when">${t.date}　${A[t.stage]}</span>${t.done ? '<small class="complete">已读完</small>' : ""}</div><b>${d(t.title)}</b><div class="meta">${d(t.author ? t.author + " · " : "")}${t.mins} 分钟${L(t) ? " · " + X(t) : ""} <span>${"★".repeat(t.rating)}</span></div>${e ? "<p>" + d(e) + "</p>" : ""}${r("right", 18)}</button>`;
  }
  function tt() {
    const t = V();
    select(".results").innerHTML =
      `<span>共 ${t.length} 篇 · ${t.reduce((e, a) => e + a.mins, 0)} 分钟</span>${t.length ? '<button class="link" data-act="printList">打印这些记录</button>' : ""}`;
    select("#items").innerHTML =
      t.map(ft).join("") ||
      '<div class="empty">' +
        r("book", 40) +
        (i.rows.length ? "没有找到符合条件的记录。" : "还没有记录，写下今天读的第一本书吧。") +
        "</div>";
  }
  select("#search").oninput = tt;
  select("#scope").onchange = tt;
  function N(t, e) {
    $.innerHTML = `<div class="dialogBody"><div class="heading"><h2 id="dlgTitle">${d(t)}</h2><button data-act="close" class="x" aria-label="关闭">${r("close", 22)}</button></div>${e}</div>`;
    $.open || $.showModal();
    $.scrollTop = 0;
  }
  let Y;
  function I(t, e, a = "确定") {
    Y = e;
    N(
      "请确认",
      `<p>${d(t)}</p><div class="actions"><button class="secondary" data-act="close">取消</button><button class="primary" data-act="yes">${a}</button></div>`,
    );
  }
  function J(t) {
    const e = () => {
      $.close();
      x(t);
      D();
      S("write");
    };
    m && !(t.id && t.id === v)
      ? I("当前还有未保存的草稿，继续将替换这份草稿。", e, "继续")
      : t.id && t.id === v
        ? ($.close(), S("write"))
        : e();
  }
  select("#clear").onclick = () => {
    m ? I(v ? "放弃这次修改，保留原来的记录？" : "清空正在填写的这一篇草稿？", nt) : nt();
  };
  function Lt(t) {
    const e = C(t);
    e &&
      N(
        "阅读记录",
        `<article><small>${A[e.stage]}　${e.date}　${e.mins} 分钟</small><h3>${d(e.title)}</h3><p>${[d(e.author), X(e), e.done ? "已读完" : "阅读中"].filter(Boolean).join(" · ")} <span class="gold">${"★".repeat(e.rating)}</span></p>${e.notes.map((a, o) => (a ? "<h4>" + K[e.stage][o][0] + "</h4><p>" + d(a) + "</p>" : "")).join("")}</article>
 <div class="actions"><button class="primary" data-continue="${t}">继续读这本</button><button class="secondary" data-edit="${t}">修改</button><button class="secondary" data-print="${t}">打印</button><button class="danger" data-remove="${t}">删除</button></div>`,
      );
  }
  function kt() {
    N(
      "个人资料",
      `<form id="settings"><label>姓名或昵称<input maxlength="20" id="nick" value="${d(i.name)}" placeholder="选填"></label><label>班级<input id="grade" maxlength="30" value="${d(i.cls)}" placeholder="选填，用于打印"></label><label class="sound"><input type="checkbox" id="audioOpt" ${i.sound ? "checked" : ""}> 保存成功时播放音效</label><p>记录只留在此设备的当前浏览器。清理浏览数据、换设备或更换网页地址前，请先导出备份。</p><button class="primary full">保存资料</button></form>`,
    );
    select("#settings").onsubmit = (t) => {
      t.preventDefault();
      i.name = b("nick");
      i.cls = b("grade");
      i.sound = select("#audioOpt").checked;
      const e = T();
      F();
      $.close();
      k(e ? "资料已保存" : "资料仅在本次有效");
    };
  }
  function Tt() {
    const t = h === "month" ? u.slice(0, 7) : f().slice(0, 7);
    N(
      "导出与打印",
      `<div class="options">
 <h3>打印或存为 PDF</h3>
 <button data-act="draftPrint">${r("print")}${m ? "打印正在填写的记录" : "打印空白记录页"} · ${A[p]}${r("right", 16)}</button>
 <button data-act="sheetP">小学版 · 空白记录页${r("right", 16)}</button>
 <button data-act="sheetS">中学版 · 空白记录页${r("right", 16)}</button>
 <button data-act="blankLog">空白月度阅读表${r("right", 16)}</button>
 <button data-act="log">月度阅读表 · ${t}${r("right", 16)}</button>
 ${i.rows.length ? '<button data-act="printAll">打印全部记录（' + i.rows.length + " 篇）" + r("right", 16) + "</button>" : ""}
 <h3>数据备份</h3>
 <button data-act="backup">导出完整备份 · JSON${r("right", 16)}</button>
 <button data-act="restore">从备份恢复记录${r("right", 16)}</button>
 <button data-act="csv">导出记录表 · CSV${r("right", 16)}</button>
 </div><p>记录仅保存在当前浏览器。备份文件含个人填写的内容，请妥善保管。恢复时会保留当前记录。</p>`,
    );
  }
  function mt(t, e, a) {
    const o = URL.createObjectURL(
        new Blob([e], {
          type: a,
        }),
      ),
      s = document.createElement("a");
    s.href = o;
    s.download = t;
    document.body.appendChild(s);
    s.click();
    s.remove();
    setTimeout(() => URL.revokeObjectURL(o), 3e4);
  }
  function St() {
    if (!i.rows.length) {
      k("保存一篇记录后即可导出");
      return;
    }
    const t = [
        [
          "姓名",
          "班级",
          "版本",
          "日期",
          "书名或篇名",
          "作者",
          "时长（分钟）",
          "起始页",
          "结束页",
          "页数",
          "已读完",
          "喜欢程度",
          "内容概括",
          "原文摘录",
          "我的感想与批注",
        ],
        ...H(i.rows).map((a) => [
          i.name,
          i.cls,
          A[a.stage],
          a.date,
          a.title,
          a.author,
          a.mins,
          a.first,
          a.last,
          L(a) || "",
          a.done ? "是" : "否",
          a.rating || "",
          ...a.notes,
        ]),
      ],
      e = (a) => {
        let o = String(a ?? "");
        /^\s*[=+@-]/.test(o) && (o = "'" + o);
        return '"' + o.replaceAll('"', '""') + '"';
      };
    mt(
      "阅读记录-" + f() + ".csv",
      "\uFEFF" +
        t.map((a) => a.map(e).join(",")).join(`\r
`),
      "text/csv;charset=utf-8",
    );
  }
  function st(t, e = false) {
    var a;
    if (
      !t ||
      !["p", "s"].includes(t.stage) ||
      (!e &&
        (!wt(t.date) ||
          !((a = t.title) != null && a.trim()) ||
          !Number.isInteger(t.mins) ||
          t.mins < 1 ||
          t.mins > 1440)) ||
      !Number.isInteger(t.rating) ||
      t.rating < 0 ||
      t.rating > 5 ||
      !Array.isArray(t.notes) ||
      t.notes.length !== 3 ||
      [t.title, t.author, ...t.notes].some((o) => typeof o != "string" || o.length > 3e3) ||
      (!e &&
        (t.first || t.last) &&
        (!Number.isInteger(t.first) ||
          !Number.isInteger(t.last) ||
          t.first < 1 ||
          t.last < t.first ||
          t.last > 99999))
    )
      throw Error();
    return {
      id: /^[a-zA-Z0-9-]{1,80}$/.test(t.id || "") ? String(t.id) : e ? null : lt(),
      title: t.title,
      author: t.author,
      date: String(t.date || ""),
      mins: Number(t.mins) || null,
      first: Number(t.first) || null,
      last: Number(t.last) || null,
      done: !!t.done,
      stage: t.stage,
      rating: t.rating,
      notes: t.notes,
      time: Number(t.time) || 0,
    };
  }
  select("#upload").onchange = async (t) => {
    const e = t.target.files[0];
    if (e) {
      t.target.value = "";
      try {
        if (e.size > 15e6) throw Error();
        const a = JSON.parse(await e.text());
        if (a.v !== 1 || !Array.isArray(a.rows)) throw Error();
        const o = new Set(i.rows.map((l) => l.id)),
          s = a.rows.map((l) => st(l)).filter((l) => (o.has(l.id) ? false : (o.add(l.id), true))),
          c = !m && a.draft ? st(a.draft, true) : null;
        I(
          "将新增 " + s.length + " 篇记录。已有记录和当前草稿会保留。" + (c ? "同时恢复备份里的草稿。" : ""),
          () => {
            const l = i;
            if (
              ((i = {
                ...i,
                rows: i.rows.concat(s),
                draft: c || i.draft,
                name: i.name || String(a.name || "").slice(0, 20),
                cls: i.cls || String(a.cls || "").slice(0, 30),
              }),
              !T())
            ) {
              i = l;
              k("浏览器空间不足，未导入");
              return;
            }
            c && (x(c), (m = true));
            select("#scope").value = "";
            select("#search").value = "";
            S("list");
            k("已恢复 " + s.length + " 篇记录");
          },
          "合并记录",
        );
      } catch {
        N("无法导入", "<p>请选择从本阅读记录本导出的完整 JSON 备份。</p>");
      }
    }
  };
  function gt(t, e) {
    return `<header class="paperHead"><div><small>同步练　 /　${e}</small><h1>${t}</h1></div><div class="ident">姓名　${d(i.name) || "____________"}<br>班级　${d(i.cls) || "____________"}</div></header>`;
  }
  function M(t) {
    const e = !t,
      a = (t == null ? undefined : t.stage) || p,
      o = [
        ["书名或篇名", t == null ? undefined : t.title],
        ["作者", t == null ? undefined : t.author],
        ["日期", t == null ? undefined : t.date],
        ["时长", t != null && t.mins ? t.mins + " 分钟" : "　　　 分钟"],
        ["页码", t && L(t) ? X(t) : "　　 至　　 页"],
        ["阅读进度", t ? (t.done ? "已读完" : "阅读中") : "□ 阅读中　□ 已读完"],
      ];
    return `<div class="paperSheet ${e ? "blank" : "filled"}">${gt("阅读记录单", A[a])}
 <div class="paperInfo">${o.map(([s, c]) => "<div><b>" + s + "</b><span>" + d(c) + "</span></div>").join("")}</div>
 <div class="paperRate">喜欢程度　<span>${"★".repeat((t == null ? undefined : t.rating) || 0) + "☆".repeat(5 - ((t == null ? undefined : t.rating) || 0))}</span></div>
 ${K[a].map(([s, c], l) => `<section class="paperNote"><h2><i>0${l + 1}</i>${s}</h2>${e ? "<small>" + c + "</small>" + Ht(l === 1 ? 4 : 5) : "<p>" + d(t.notes[l] || "") + "</p>"}</section>`).join("")}
 <div class="signature">自我检查　□ 认真阅读　　□ 独立记录<span>家长或老师签名　____________</span></div><div class="credit">同步练</div></div>`;
  }
  const Ht = (t) => '<div class="ruled">' + "<div></div>".repeat(t) + "</div>";
  function W(t) {
    const e = t ? i.rows.filter((l) => l.date.startsWith(t)) : [],
      a = t ? new Date(+t.slice(0, 4), +t.slice(-2), 0).getDate() : 31,
      o = new Set(e.map((l) => l.date)).size,
      s = e.reduce((l, g) => l + g.mins, 0),
      c = e.reduce((l, g) => l + L(g), 0);
    return `<div class="paperSheet ledger">${gt("月度阅读表", t ? t.slice(0, 4) + " 年 " + Number(t.slice(-2)) + " 月" : "______ 年　_____ 月")}
 <div class="ledgerStats">阅读天数　${t ? o : "______"} 天　　 阅读时长　${t ? s : "______"} 分钟　　 累计阅读　${t ? c : "______"} 页</div>
 <table><thead><tr><th>日期</th><th>书名或篇名</th><th>页数</th><th>分钟</th><th>一句话收获</th></tr></thead><tbody>${Array.from(
   {
     length: a,
   },
   (l, g) => {
     const P = e.filter((y) => y.date === t + "-" + q(g + 1)),
       bt = P.map((y) => y.title).join("、");
     return (
       "<tr><td>" +
       (g + 1) +
       "</td><td>" +
       d(bt) +
       "</td><td>" +
       (P.reduce((y, B) => y + L(B), 0) || "") +
       "</td><td>" +
       (P.reduce((y, B) => y + B.mins, 0) || "") +
       "</td><td></td></tr>"
     );
   },
 ).join("")}</tbody></table><div class="credit">同步练</div></div>`;
  }
  function w(t) {
    $.close();
    select("#print").innerHTML = t;
    window.print();
  }
  function it(t) {
    const e = p;
    p = t;
    const a = M(null);
    p = e;
    return a;
  }
  const U = {
    close: () => $.close(),
    yes: () => {
      $.close();
      const t = Y;
      Y = null;
      t == null || t();
    },
    backup: () => mt("阅读记录备份-" + f() + ".json", JSON.stringify(i), "application/json"),
    restore: () => select("#upload").click(),
    csv: St,
    printList: () => w(V().map(M).join("")),
    printAll: () => w(H(i.rows).map(M).join("")),
    draftPrint: () => w(M(m ? R() : null)),
    sheetP: () => w(it("p")),
    sheetS: () => w(it("s")),
    log: () => w(W((h === "month" ? u : f()).slice(0, 7))),
    blankLog: () => w(W("")),
  };
  document.addEventListener("click", (t) => {
    var o;
    const e = t.target.closest("button");
    if (!e) return;
    const a = e.dataset;
    if (
      (a.tab && (e.id === "monthLink" && (u = f()), S(a.tab)),
      a.act && ((o = U[a.act]) == null || o.call(U)),
      a.stage && ((p = a.stage), (i.stage = p), ct(), m ? D() : T()),
      a.rate && ((_ = _ === +a.rate ? 0 : +a.rate), dt(), D()),
      a.day && ((u = a.day), h === "month" ? z() : S("month")),
      a.move)
    ) {
      const s = new Date(u.slice(0, 7) + "-01T12:00:00");
      s.setMonth(s.getMonth() + Number(a.move));
      s.getFullYear() >= 1900 && s.getFullYear() < 1e4 && ((u = Q(s)), z());
    }
    if (
      (a.add &&
        J({
          date: a.add,
          stage: p,
        }),
      a.view && Lt(a.view),
      a.edit && J(C(a.edit)),
      a.continue)
    ) {
      const s = C(a.continue);
      J({
        stage: s.stage,
        title: s.title,
        author: s.author,
        first: s.done || !s.last || s.last >= 99999 ? null : s.last + 1,
        date: f(),
      });
    }
    a.print && w(M(C(a.print)));
    a.remove &&
      I(
        "确定删除《" + C(a.remove).title + "》这一篇记录吗？",
        () => {
          i.rows = i.rows.filter((s) => s.id !== a.remove);
          v === a.remove && ((i.draft = null), (m = false), x());
          T();
          F();
          k("记录已删除");
        },
        "确认删除",
      );
  });
  select("#now").onclick = () => {
    u = f();
    z();
  };
  select("#account").onclick = kt;
  select("#export").onclick = Tt;
  select("#export").innerHTML = r("out", 19) + "<span>导出 / 打印</span>";
  O("nav button").forEach((t) => t.insertAdjacentHTML("afterbegin", r(t.dataset.tab)));
  O("aside h2").forEach((t, e) => t.insertAdjacentHTML("afterbegin", r(e ? "book" : "month", 20)));
  select("#monthLink").insertAdjacentHTML("beforeend", r("right", 15));
  x(i.draft);
  m = !!i.draft;
  F();
  m && (select("#draft").textContent = "已恢复草稿");
  E || k("此浏览器不能保存记录，请及时导出");
  window.addEventListener("beforeprint", () => {
    select("#print").innerHTML ||
      (select("#print").innerHTML =
        h === "month"
          ? W(u.slice(0, 7))
          : h === "list" && V().length
            ? V().map(M).join("")
            : M(m ? R() : null));
  });
  window.addEventListener("afterprint", () => {
    select("#print").innerHTML = "";
  });
})();
