"use strict";

(() => {
  const getById = (e) => document.getElementById(e),
    iconPaths = {
      book: "M2 5q5-3 10 1 5-4 10-1v15q-5-3-10 0-5-3-10 0zM12 6v14M5 9l4 1m6 0 4-1",
      list: "M8 6h13M8 12h13M8 18h13M3 6h.3M3 12h.3M3 18h.3",
      award: "M6 2h12v6a6 6 0 1 1-12 0zM6 4H2q0 8 5 7M18 4h4q0 8-5 7M12 14v5m-5 3v-2h10v2z",
      sound: "M3 9h4l6-5v16l-6-5H3zM17 9q3 3 0 6m3-9q5 6 0 12",
      off: "M3 9h4l6-5v16l-6-5H3zM17 10l5 5m0-5-5 5",
      play: "M6 4l13 8-13 8z",
      pause: "M8 5v14M16 5v14",
      arrow: "M3 12h18m-7-7 7 7-7 7",
      down: "M5 9l7 7 7-7",
      print: "M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1",
      lamp: "M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zM10 21h4",
      pen: "M4 2h11l4 4v5m-9 10H4zM8 7h4M8 11h3M13 17l7-7 3 3-7 7-4 1z",
      edit: "M4 16 17 3l4 4L8 20l-6 2zM14 6l4 4M4 16l4 4",
      yes: "M4 12l5 5L21 5",
      no: "M5 5l14 14M5 19 19 5",
      back: "M21 12H3m7-7-7 7 7 7",
      retry: "M3 11a9 9 0 1 1 2 7M3 4v8h7",
      target: "M15 4a9 9 0 1 0 5 5M12 8a4 4 0 1 0 4 4m-4 0 9-9M17 7V3M17 7h4",
      star: "M12 2l3 6.5L22 10l-5 5 1 7-6-3.5L6 22l1-7-5-5 7-1.5z",
      search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6",
      leaf: "M4 20C3 7 10 8 20 3q2 18-13 15m-4 4 12-12",
      boat: "M11 2v13H3zM14 6l6 9h-6zM2 18h20l-4 4H6z",
      rocket:
        "M6 14Q10 3 21 3q0 11-11 15zM7 11l-5 2 5-6 3-1m3 11-2 5 6-5 1-3M6 18l-3 3M16 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0",
    },
    svgIcon = (e) =>
      `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${iconPaths[e]}" fill="${e === "play" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${e === "pause" ? 4 : 2}" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    icon = (e) => `<i data-i="${e}">${svgIcon(e)}</i>`;
  document.querySelector(".brand i").dataset.i = ["", "book", "boat", "search", "leaf", "book", "rocket"][
    grade
  ];
  document.querySelectorAll("i[data-i]").forEach((e) => (e.innerHTML = svgIcon(e.dataset.i)));
  const indices = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    articleIndices = indices(8),
    questionIndices = indices(5),
    pad2 = (e) => String(e).padStart(2, "0"),
    storageKey = "tbl-sixread-v1-" + grade;
  let state = {
      cur: 0,
      large: false,
      pinyin: grade === 1,
      sound: true,
      speed: 1,
      rows: [],
    },
    canSave = true;
  try {
    Object.assign(state, JSON.parse(localStorage.getItem(storageKey) || "{}"));
  } catch {
    canSave = false;
  }
  function newProgress() {
    return {
      picked: [],
      draft: "",
      step: 0,
      seed: Math.floor(Math.random() * 1e5),
    };
  }
  articleIndices.includes(state.cur) || (state.cur = 0);
  state.rows = articleIndices.map((e) => {
    var s;
    const t = (s = state.rows) == null ? undefined : s[e];
    return t &&
      Array.isArray(t.picked) &&
      typeof t.draft == "string" &&
      Number.isInteger(t.seed) &&
      [0, 1, 2, 3, 4, 5].includes(t.step)
      ? t
      : newProgress();
  });
  [1, 0.8, 1.2].includes(state.speed) || (state.speed = 1);
  let articleIndex = state.cur,
    article = articles[articleIndex],
    progress = state.rows[articleIndex],
    sortOrder = [],
    previousFocus,
    modalType = "",
    toastTimer,
    loadedTrack = "",
    pendingSeek = null;
  const narration = getById("audio"),
    effects = getById("fx"),
    modal = getById("modal"),
    shade = getById("shade"),
    currentQuestion = () => article.q[progress.step];
  function saveProgress() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      canSave = false;
    }
  }
  function showToast(e) {
    clearTimeout(toastTimer);
    getById("toast").textContent = e;
    getById("toast").classList.add("on");
    toastTimer = setTimeout(() => getById("toast").classList.remove("on"), 2350);
  }
  function scrollIntoView(e, t = "start") {
    e.scrollIntoView({
      behavior: "instant",
      block: t,
    });
  }
  const hasAnswer = (e) => e != null,
    completed = (e) => questionIndices.every((t) => hasAnswer(e.picked[t])),
    score = (e) => e.picked.filter((t) => (t == null ? undefined : t.ok)).length * 20,
    countMistakes = (e) => e.picked.filter((t) => t && !t.ok).length;
  function shuffleChoices(e, t) {
    let s = indices(e[2].length);
    for (let o = s.length - 1; o > 0; o--) {
      t = (Math.imul(t, 1664525) + 1013904223) >>> 0;
      let c = t % (o + 1);
      [s[c], s[o]] = [s[o], s[c]];
    }
    e[0] === "排顺序" && s.every((o, c) => c === o) && s.push(s.shift());
    return s;
  }
  const choiceOrder = (e) => shuffleChoices(article.q[e], progress.seed + (e + 1) * 697);
  function renderSound() {
    getById("sound").innerHTML = icon(state.sound ? "sound" : "off");
    getById("sound").setAttribute("aria-label", state.sound ? "关闭音效" : "打开音效");
  }
  function playEffect(e) {
    !state.sound ||
      !narration.paused ||
      (effects.pause(),
      (effects.volume = 0.52),
      (effects.src = "audio/" + e + ".mp3"),
      effects.play().catch(() => {}));
  }
  const formatTime = (e) => Math.floor(e / 60) + ":" + pad2(Math.floor(e % 60));
  function renderPlayback() {
    const e = narration.paused;
    getById("play").innerHTML =
      icon(e ? "play" : "pause") +
      (e ? (narration.currentTime > 0 && !narration.ended ? "继续" : "朗读") : "暂停");
    getById("play").setAttribute("aria-label", e ? "播放朗读" : "暂停朗读");
    getById("speed").textContent = state.speed + "×";
  }
  function renderTime() {
    const e =
        hasDuration() && loadedTrack === article.key ? narration.duration : article.seconds,
      t = loadedTrack === article.key ? narration.currentTime : 0;
    getById("time").textContent = formatTime(t) + " / " + formatTime(e);
    getById("seek").matches(":active") || (getById("seek").value = Math.round((1e3 * t) / e));
    getById("seek").style.setProperty("--at", Math.round((100 * t) / e) + "%");
  }
  function loadTrack() {
    if (loadedTrack === article.key) return;
    loadedTrack = article.key;
    narration.src = "audio/" + loadedTrack + ".mp3";
    narration.load();
  }
  function playNarration() {
    effects.pause();
    loadTrack();
    loadedTrack &&
      ((narration.playbackRate = state.speed),
      narration.play().catch((e) => {
        e.name !== "AbortError" && showToast("请重新点一下朗读按钮");
      }));
  }
  function resetNarration() {
    narration.pause();
    loadedTrack = "";
    pendingSeek = null;
    narration.hasAttribute("src") && (narration.removeAttribute("src"), narration.load());
  }
  function hasDuration() {
    return Number.isFinite(narration.duration) && narration.duration > 0;
  }

  function applyPendingSeek() {
    if (!loadedTrack || !hasDuration()) return;
    if (pendingSeek !== null) {
      narration.currentTime = pendingSeek * narration.duration;
      pendingSeek = null;
    }
    renderTime();
  }

  narration.onloadedmetadata = () => {
    narration.playbackRate = state.speed;
    applyPendingSeek();
  };
  narration.ondurationchange = applyPendingSeek;
  narration.ontimeupdate = renderTime;
  narration.onpause = narration.onplay = narration.onended = renderPlayback;
  getById("seek").oninput = (event) => {
    loadTrack();
    pendingSeek = Number(event.target.value) / 1000;
    applyPendingSeek();
  };
  function withPinyin(e, t) {
    if (!t || !state.pinyin) return e;
    const s = t.split(" ");
    return Array.from(e)
      .map((o, c) => (s[c] === "-" ? o : `<ruby>${o}<rt>${s[c]}</rt></ruby>`))
      .join("");
  }
  function renderArticle() {
    getById("page").classList.toggle("large", !!state.large);
    getById("font").textContent = state.large ? "标准字" : "大字";
    getById("pinyin").hidden = grade > 2;
    getById("pinyin").textContent = state.pinyin ? "关拼音" : "开拼音";
    getById("body").classList.toggle("ruby", !!state.pinyin && grade < 3);
    getById("body").innerHTML = article.lines
      .map(
        (e, t) =>
          `<p><b class="paraNo">${t + 1}</b>${e
            .map((s, o) => {
              var c;
              return `<span id="s-${t}-${o}">${withPinyin(s, (c = article.py[t]) == null ? undefined : c[o])}</span>`;
            })
            .join("")}</p>`,
      )
      .join("");
    highlightProof();
  }
  function highlightProof() {
    document.querySelectorAll("#body .marked").forEach((t) => t.classList.remove("marked"));
    const e = currentQuestion();
    e && progress.picked[progress.step] && getById("s-" + e[3] + "-" + e[4]).classList.add("marked");
  }
  function renderProgress() {
    getById("completed").textContent = state.rows.filter(completed).length + " / 8 篇";
    getById("shortcuts").innerHTML = articleIndices
      .map(
        (e) =>
          `<button data-open="${e}" class="${articleIndex === e ? "here" : ""} ${completed(state.rows[e]) ? "finished" : ""}" aria-label="第${e + 1}篇 ${articles[e].title}" title="${articles[e].title}"><b>${pad2(e + 1)}</b><span>${articles[e].title}</span>${completed(state.rows[e]) ? icon("yes") : ""}</button>`,
      )
      .join("");
    getById("continue").innerHTML =
      (completed(progress) ? "查看成绩" : progress.picked.some(hasAnswer) ? "继续答题" : "开始答题") +
      icon("arrow");
  }
  function openArticle(e) {
    modalType && closeModal();
    resetNarration();
    articleIndex = e;
    state.cur = articleIndex;
    article = articles[e];
    progress = state.rows[e];
    sortOrder = [];
    getById("no").textContent =
      ["", "故事 ", "航程 ", "档案 ", "笔记 ", "卷 ", "任务 "][grade] + pad2(e + 1) + " / 08";
    getById("genre").textContent = article.genre;
    getById("size").textContent = article.n + " 字";
    getById("article").textContent = article.title;
    getById("tip").textContent = article.tip;
    getById("prompt").textContent = article.prompt;
    getById("draft").value = progress.draft;
    getById("sample").innerHTML =
      (article.rubric ? "<b>想一想</b><p>" + article.rubric + "</p>" : "") +
      "<b>参考示例</b><p>" +
      article.model +
      "</p>";
    getById("writing").hidden = getById("sample").hidden = true;
    getById("see").textContent = "看参考示例";
    getById("pen").setAttribute("aria-expanded", "false");
    renderArticle();
    renderPlayback();
    renderTime();
    renderDraft();
    renderQuestion();
    saveProgress();
    window.scrollTo(0, 0);
  }
  function renderDraft() {
    const e = progress.draft.length;
    getById("wstate").textContent = e ? (canSave ? "已保存" : "临时保存") : "选做";
    getById("count").textContent = e + " / 500　" + (canSave ? "仅存本机" : "仅本次有效");
  }
  getById("draft").oninput = (e) => {
    progress.draft = e.target.value;
    saveProgress();
    renderDraft();
  };
  function button(e, t, s = "mainBtn") {
    return `<button data-a="${e}" class="${s}">${t}</button>`;
  }
  function renderQuestion() {
    const e = progress.step,
      t = progress.picked[e],
      s = completed(progress);
    if (
      ((getById("status").textContent = e === 5 ? score(progress) + " 分" : "第 " + (e + 1) + " / 5 题"),
      (getById("steps").innerHTML = questionIndices
        .map(
          (r) =>
            `<button data-step="${r}" aria-label="第${r + 1}题${progress.picked[r] ? (progress.picked[r].ok ? "已答对" : "需复习") : "未作答"}" class="${progress.picked[r] ? (progress.picked[r].ok ? "right" : "miss") : ""} ${e === r ? "active" : ""}">${r + 1}${progress.picked[r] ? icon(progress.picked[r].ok ? "yes" : "no") : ""}</button>`,
        )
        .join("")),
      renderProgress(),
      highlightProof(),
      e === 5 && s)
    ) {
      const r = !countMistakes(progress);
      getById("task").innerHTML =
        `<div class="result">${icon(r ? "award" : "book")}<h3>${r ? "全部答对啦！" : "完成本篇练习"}</h3><p>答对 ${score(progress) / 20} 题，共 5 题。${r ? "来试试小练笔吧。" : "点上面的题号可以看解析。"}</p></div>
   <div class="pair">${button(r ? "confirm" : "wrong", r ? "重练本篇" : "再练错题 " + countMistakes(progress), "subBtn")}${button(articleIndex === 7 ? "record" : "next", articleIndex === 7 ? "学习记录" : "下一篇" + icon("arrow"))}</div>${button("toWrite", "去写一写", "link")}`;
      return;
    }
    if (e > 4) {
      progress.step = 0;
      renderQuestion();
      return;
    }
    const [o, c, u, p, f, x] = currentQuestion(),
      z = o === "排顺序",
      O = !u.length;
    let v = `<span class="kind">${o}</span><h3 id="ask">${c}</h3>`;
    if (O)
      v += t
        ? `<p class="pickedText">你选了“${article.lines[t.val[0]][t.val[1]]}”</p>`
        : button("locate", icon("search") + "去原文选一句", "findBtn");
    else if (z) {
      const r = t ? t.val : sortOrder;
      v +=
        '<p class="note">按顺序点选，再点一次可取消。</p><div class="opts">' +
        choiceOrder(e)
          .map(
            (S) =>
              `<button data-sort="${S}" class="choice ${r.includes(S) ? "selected" : ""}" ${t ? "disabled" : ""}><b>${r.includes(S) ? r.indexOf(S) + 1 : "·"}</b><span>${u[S]}</span></button>`,
          )
          .join("") +
        "</div>";
      t ||
        (v += `<button data-a="submitSort" class="mainBtn wide" ${sortOrder.length === u.length ? "" : "disabled"}>确认顺序</button>`);
    } else
      v +=
        '<div class="opts">' +
        choiceOrder(e)
          .map(
            (r, S) =>
              `<button class="choice ${t ? (r === 0 ? "correct" : t.val === r ? "wrong" : "") : ""}" data-pick="${r}" ${t ? "disabled" : ""}><b>${"ABCD"[S]}</b><span>${u[r]}</span>${t && (r === 0 || r === t.val) ? icon(r === 0 ? "yes" : "no") : ""}</button>`,
          )
          .join("") +
        "</div>";
    if (t) {
      const r = z ? u.join(" → ") : O ? "“" + article.lines[p][f] + "”" : u[0];
      v += `<div class="feedback ${t.ok ? "good" : "redo"}"><b>${t.ok ? "答对啦！" : z ? "正确顺序" : "参考答案"}</b>${!t.ok || z ? "<p>" + r + "</p>" : ""}<p>${x}</p>${button("proof", icon("search") + "看第" + (p + 1) + "段依据", "link")}</div>
  ${button("advance", (s ? "本篇成绩" : "下一题") + icon("arrow"), "mainBtn wide")}`;
    }
    v += button("toread", icon("back") + "回看短文", "link mobile");
    getById("task").innerHTML = v;
  }
  function goToQuestion(e) {
    progress.step = e;
    sortOrder = [];
    saveProgress();
    renderQuestion();
    scrollIntoView(getById("quiz"));
  }
  function answer(e, t) {
    if (progress.picked[progress.step] || !currentQuestion()) return;
    progress.picked[progress.step] = {
      val: e,
      ok: t,
    };
    saveProgress();
    renderQuestion();
    playEffect(completed(progress) && !countMistakes(progress) ? "win" : t ? "right" : "again");
    const s = document.querySelector(".feedback");
    s && scrollIntoView(s, "nearest");
  }
  function showModal(e, t, s) {
    modalType || (previousFocus = document.activeElement);
    modalType = e;
    shade.hidden = false;
    document.body.classList.add("lock");
    getById("page").setAttribute("inert", "");
    modal.className = e;
    modal.innerHTML = `<div class="cap"><h2 id="cap">${t}</h2><button data-a="close" aria-label="关闭">${icon("no")}</button></div><div class="inner">${s}</div>`;
    modal.focus({
      preventScroll: true,
    });
  }
  function closeModal() {
    modalType = "";
    shade.hidden = true;
    modal.innerHTML = "";
    document.body.classList.remove("lock");
    getById("page").removeAttribute("inert");
    previousFocus != null &&
      previousFocus.isConnected &&
      previousFocus.focus({
        preventScroll: true,
      });
  }
  function showLibrary(e) {
    const t = state.rows.filter(completed).length,
      s = state.rows.reduce((u, p) => u + countMistakes(p), 0),
      o = e
        ? `<div class="stats"><b>已完成 ${t} / 8 篇</b><span>待复习 ${s} 题</span><span>练笔 ${state.rows.filter((u) => u.draft.trim()).length} 篇</span></div>`
        : "",
      c = articles
        .map((u, p) => {
          const f = state.rows[p],
            x = f.picked.filter(hasAnswer).length;
          return `<button data-open="${p}" class="row ${p === articleIndex ? "current" : ""}"><b>${pad2(p + 1)}</b><span>${u.title}<small>${u.genre} · ${u.n} 字${f.draft.trim() ? " · 有练笔" : ""}</small></span><em>${completed(f) ? score(f) + " 分" : x ? x + "/5 题" : "未答"}${e && countMistakes(f) ? "<small>待复习 " + countMistakes(f) + "</small>" : ""}</em>${icon("arrow")}</button>`;
        })
        .join("");
    showModal(
      "catalog",
      e ? "学习记录" : "选择短文",
      o +
        '<div class="rows">' +
        c +
        "</div>" +
        (e
          ? '<p class="note">每题 20 分，练笔不计分。点击篇目可查看、继续或重练。进度仅保存在当前浏览器。</p>'
          : ""),
    );
  }
  function chooseSentence() {
    showModal(
      "locator",
      "找出原句",
      "<h3>" +
        currentQuestion()[1] +
        '</h3><p class="note">点一句，再点确认。</p><div class="quotes">' +
        article.lines
          .map(
            (e, t) =>
              "<p>" + e.map((s, o) => `<button data-sentence="${t}-${o}">${s}</button>`).join("") + "</p>",
          )
          .join("") +
        '</div><button class="mainBtn wide sticky" data-a="send" disabled>确认选择</button>',
    );
  }
  function printWorksheet() {
    const e = article.lines
        .map(
          (s, o) =>
            "<p>" +
            s
              .map((c, u) => {
                var p;
                return withPinyin(c, (p = article.py[o]) == null ? undefined : p[u]);
              })
              .join("") +
            "</p>",
        )
        .join(""),
      t = article.q
        .map(
          ([s, o, c], u) =>
            `<section><b>${u + 1}. ${o}</b>${
              c.length
                ? "<p>" +
                  choiceOrder(u)
                    .map((p, f) => "ABCD"[f] + ". " + c[p])
                    .join("　") +
                  (s === "排顺序" ? "　顺序 ____________" : "") +
                  "</p>"
                : "<p>在原文中画出这句话。</p>"
            }</section>`,
        )
        .join("");
    getById("printArea").innerHTML =
      `<div>${"一二三四五六"[grade - 1]}年级语文 · 阅读短文训练　　姓名 ____________　日期 __________</div><h2>${article.title}</h2><article class="${state.pinyin ? "ruby" : ""}">${e}</article>${t}<section><b>读写练习　${article.prompt}</b><div class="ruled"></div></section><footer>© 同步练</footer>`;
    narration.pause();
    window.print();
  }
  const actions = {
    play: () => {
      narration.paused ? playNarration() : narration.pause();
    },
    speed: () => {
      state.speed = state.speed === 1 ? 0.8 : state.speed === 0.8 ? 1.2 : 1;
      narration.playbackRate = state.speed;
      renderPlayback();
      saveProgress();
    },
    sound: () => {
      state.sound = !state.sound;
      state.sound || effects.pause();
      renderSound();
      saveProgress();
      showToast(state.sound ? "答题音效已开启" : "已关闭答题音效，仍可朗读");
    },
    pinyin: () => {
      state.pinyin = !state.pinyin;
      renderArticle();
      saveProgress();
    },
    font: () => {
      state.large = !state.large;
      renderArticle();
      saveProgress();
    },
    library: () => showLibrary(false),
    record: () => showLibrary(true),
    close: closeModal,
    sheet: printWorksheet,
    locate: chooseSentence,
    send: () => {
      const e = modal.querySelector(".sel");
      if (!e) return;
      const t = e.dataset.sentence.split("-").map(Number);
      closeModal();
      answer(t, t[0] === currentQuestion()[3] && t[1] === currentQuestion()[4]);
    },
    submitSort: () => {
      sortOrder.length === currentQuestion()[2].length &&
        answer(
          sortOrder.slice(),
          sortOrder.every((e, t) => e === t),
        );
    },
    proof: () => {
      const e = currentQuestion();
      scrollIntoView(getById("s-" + e[3] + "-" + e[4]), "center");
      showToast("已标出原句，点文末按钮回到练习");
    },
    toquiz: () => scrollIntoView(getById("quiz")),
    toread: () => scrollIntoView(getById("read")),
    next: () => {
      articleIndex < 7 && (playEffect("turn"), openArticle(articleIndex + 1));
    },
    advance: () => {
      if (completed(progress)) goToQuestion(5);
      else {
        let e = (progress.step + 1) % 5;
        for (; progress.picked[e];) e = (e + 1) % 5;
        goToQuestion(e);
      }
    },
    wrong: () => {
      progress.picked = progress.picked.map((e) => (e != null && e.ok ? e : null));
      goToQuestion(questionIndices.find((e) => !progress.picked[e]));
    },
    confirm: () =>
      showModal(
        "confirm",
        "重新练习",
        '<p>将清除这篇的 5 道题的作答记录。你写的练笔会保留。</p><div class="pair">' +
          button("close", "取消", "subBtn") +
          button("reset", "确认重练") +
          "</div>",
      ),
    reset: () => {
      closeModal();
      state.rows[articleIndex] = progress = {
        ...newProgress(),
        draft: progress.draft,
      };
      goToQuestion(0);
    },
    write: () => {
      getById("writing").hidden = !getById("writing").hidden;
      getById("pen").setAttribute("aria-expanded", !getById("writing").hidden);
      getById("writing").hidden || scrollIntoView(document.querySelector(".write"), "nearest");
    },
    toWrite: () => {
      getById("writing").hidden && actions.write();
      scrollIntoView(getById("pen"));
    },
    sample: () => {
      getById("sample").hidden = !getById("sample").hidden;
      getById("see").textContent = getById("sample").hidden ? "看参考示例" : "收起示例";
      getById("sample").hidden || scrollIntoView(getById("sample"), "nearest");
    },
  };
  document.addEventListener("click", (e) => {
    var o;
    const t = e.target.closest("button");
    if (!t || t.disabled || (modalType && !modal.contains(t))) return;
    const s = t.dataset;
    if (s.open != null) openArticle(+s.open);
    else if (s.step != null) goToQuestion(+s.step);
    else if (s.pick != null) answer(+s.pick, +s.pick == 0);
    else if (s.sort != null) {
      const c = +s.sort;
      sortOrder = sortOrder.includes(c) ? sortOrder.filter((u) => u !== c) : sortOrder.concat(c);
      renderQuestion();
    } else
      s.sentence != null
        ? ((o = modal.querySelector(".sel")) == null || o.classList.remove("sel"),
          t.classList.add("sel"),
          (modal.querySelector(".sticky").disabled = false))
        : s.a && actions[s.a] && actions[s.a]();
  });
  shade.onclick = (e) => {
    e.target === shade && closeModal();
  };
  document.addEventListener("keydown", (e) => {
    if (modalType && (e.key === "Escape" && closeModal(), e.key === "Tab")) {
      const t = modal.querySelectorAll("button:not(:disabled)"),
        s = t[0],
        o = t[t.length - 1];
      e.shiftKey && [s, modal].includes(document.activeElement)
        ? (e.preventDefault(), o.focus())
        : !e.shiftKey && document.activeElement === o && (e.preventDefault(), s.focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && narration.pause();
  });
  renderSound();
  openArticle(articleIndex);
  canSave || showToast("当前浏览器无法长期保存进度");
})();
