(() => {
  "use strict";

  const content = window.METAL_REVIEW_CONTENT;
  if (!content || !Array.isArray(content.chapters) || !Array.isArray(content.exams)) {
    document.body.textContent = "复习站内容配置加载失败，请检查 content.js。";
    return;
  }

  const chapters = content.chapters;
  const exams = content.exams;
  const questionTypes = content.round2Types;
  const COLLECTION_NAME = "metalworking-review-2026";
  const ACCOUNTS_KEY = `${COLLECTION_NAME}-accounts-v1`;
  const ACTIVE_ACCOUNT_KEY = `${COLLECTION_NAME}-active-account-v1`;
  const STATE_VERSION = 2;
  const EXAM_DATE = parseCalendarDate(content.examDate);
  const ROUND_INFO = {
    r1: { label: "一轮", detail: "重点知识", weight: 0.4, tone: "r1" },
    r2: { label: "二轮", detail: "分类题", weight: 0.3, tone: "r2" },
    r3: { label: "三轮", detail: "真题练习", weight: 0.1, tone: "r3" },
    r4: { label: "四轮", detail: "资料背诵", weight: 0.2, tone: "r4" }
  };

  const ui = {
    activePanel: "dashboard",
    questionChapter: "all",
    questionType: "all"
  };

  let accounts = loadAccounts();
  let activeStudentId = "";
  let state = null;
  let saveTimer = null;
  let toastTimer = null;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function stateKey(studentId) {
    return `${COLLECTION_NAME}-progress-v1-${studentId}`;
  }

  function loadAccounts() {
    try {
      const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function persistAccounts() {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  }

  function normalizeStudentId(value) {
    return String(value || "").trim().toUpperCase();
  }

  function isValidStudentId(studentId) {
    return /^[A-Z0-9_-]{4,24}$/.test(studentId);
  }

  function defaultNickname(studentId) {
    return `金属工艺·${studentId.slice(-4)}`;
  }

  function renderSavedAccounts() {
    const wrap = $("#savedAccountsWrap");
    const list = $("#savedAccountList");
    if (!wrap || !list) return;

    const saved = Object.values(accounts).sort((a, b) => {
      return String(b.lastSeenAt || "").localeCompare(String(a.lastSeenAt || ""));
    });

    wrap.hidden = saved.length === 0;
    list.innerHTML = "";
    saved.forEach((account) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "saved-account";
      button.textContent = `${account.nickname} · ${maskedStudentId(account.studentId)}`;
      button.title = `学号 ${account.studentId}`;
      button.addEventListener("click", () => enterAccount(account.studentId));
      list.appendChild(button);
    });
  }

  function maskedStudentId(studentId) {
    if (studentId.length <= 6) return studentId;
    return `${studentId.slice(0, 3)}…${studentId.slice(-3)}`;
  }

  function renderAccountIdentity() {
    const account = accounts[activeStudentId];
    if (!account) return;
    $("#accountNickname").textContent = account.nickname;
    $("#accountStudentId").textContent = account.studentId;
    $("#accountAvatar").textContent = Array.from(account.nickname)[0] || "金";
  }

  function showAccountGate(message = "") {
    $("#accountGate").hidden = false;
    $("#appShell").hidden = true;
    const error = $("#accountError");
    if (error) error.textContent = message;
    renderSavedAccounts();
  }

  function createOrOpenAccount(rawId) {
    const studentId = normalizeStudentId(rawId);
    const error = $("#accountError");

    if (!isValidStudentId(studentId)) {
      error.textContent = "学号需为 4—24 位数字或字母，可包含下划线和短横线。";
      $("#studentIdInput").focus();
      return;
    }

    error.textContent = "";
    if (!accounts[studentId]) {
      accounts[studentId] = {
        studentId,
        nickname: defaultNickname(studentId),
        createdAt: new Date().toISOString(),
        lastSeenAt: new Date().toISOString()
      };
      persistAccounts();
    }
    enterAccount(studentId);
  }

  function enterAccount(studentId) {
    const account = accounts[studentId];
    if (!account) return;

    activeStudentId = studentId;
    account.lastSeenAt = new Date().toISOString();
    persistAccounts();
    localStorage.setItem(ACTIVE_ACCOUNT_KEY, studentId);

    $("#accountGate").hidden = true;
    $("#appShell").hidden = false;
    $("#accountError").textContent = "";
    $("#studentIdInput").value = "";

    state = loadProgressState();
    saveState(true);
    renderAccountIdentity();
    renderApplication();

    const requestedPanel = location.hash.replace("#", "");
    switchPanel(Object.prototype.hasOwnProperty.call(ROUND_INFO, requestedPanel) || requestedPanel === "dashboard" || requestedPanel === "chapters" || requestedPanel === "questions" || requestedPanel === "exams" || requestedPanel === "recite"
      ? requestedPanel
      : "dashboard", false);
  }

  function logoutAccount() {
    if (activeStudentId) saveState(true);
    activeStudentId = "";
    state = null;
    localStorage.removeItem(ACTIVE_ACCOUNT_KEY);
    closeAccountMenu();
    showAccountGate("");
    $("#studentIdInput").focus();
  }

  function createDefaultState() {
    const r1 = {};
    const r2 = {};
    const r4 = {};

    chapters.forEach((chapter) => {
      r1[chapter.id] = Boolean(chapter.r1.completed);
      r4[chapter.id] = 0;
      r2[chapter.id] = {};
      questionTypes.forEach((type) => {
        r2[chapter.id][type.id] = 0;
      });
    });

    const r3 = {};
    exams.forEach((exam) => {
      r3[exam.id] = { done: false, score: "", total: "", completedAt: "" };
    });

    return {
      version: STATE_VERSION,
      r1,
      r2,
      r3,
      r4,
      history: {},
      updatedAt: ""
    };
  }

  function loadProgressState() {
    const fallback = createDefaultState();
    try {
      const raw = localStorage.getItem(stateKey(activeStudentId));
      if (!raw) return fallback;
      return mergeProgressState(JSON.parse(raw), fallback);
    } catch {
      return fallback;
    }
  }

  function mergeProgressState(raw, fallback = createDefaultState()) {
    if (!raw || typeof raw !== "object") return fallback;

    const merged = createDefaultState();
    const sourceVersion = Number(raw.version) || 1;
    chapters.forEach((chapter) => {
      const wasCompleted = Boolean(raw.r1 && raw.r1[chapter.id]);
      merged.r1[chapter.id] = sourceVersion < STATE_VERSION
        ? wasCompleted || Boolean(chapter.r1.completed)
        : wasCompleted;
      merged.r4[chapter.id] = clamp(Number(raw.r4 && raw.r4[chapter.id]) || 0, 0, 100);

      questionTypes.forEach((type) => {
        const total = chapter.r2[type.id].total;
        const rawValue = raw.r2 && raw.r2[chapter.id] && raw.r2[chapter.id][type.id];
        merged.r2[chapter.id][type.id] = Math.round(clamp(Number(rawValue) || 0, 0, total));
      });
    });

    exams.forEach((exam) => {
      const source = raw.r3 && raw.r3[exam.id] ? raw.r3[exam.id] : {};
      merged.r3[exam.id] = {
        done: Boolean(source.done),
        score: source.score === 0 || source.score ? String(source.score) : "",
        total: source.total === 0 || source.total ? String(source.total) : "",
        completedAt: typeof source.completedAt === "string" ? source.completedAt : ""
      };
    });

    if (raw.history && typeof raw.history === "object") {
      Object.entries(raw.history).forEach(([dateKey, entry]) => {
        if (!isDateKey(dateKey) || !entry || typeof entry !== "object") return;
        const values = {};
        chapters.forEach((chapter) => {
          values[chapter.id] = clamp(Number(entry.values && entry.values[chapter.id]) || 0, 0, 100);
        });
        merged.history[dateKey] = {
          values,
          average: clamp(Number(entry.average) || 0, 0, 100),
          at: typeof entry.at === "string" ? entry.at : ""
        };
      });
    }

    merged.updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : "";
    return merged;
  }

  function saveState(immediate = false) {
    if (!state || !activeStudentId) return;
    clearTimeout(saveTimer);

    const commit = () => {
      state.updatedAt = new Date().toISOString();
      localStorage.setItem(stateKey(activeStudentId), JSON.stringify(state));
    };

    if (immediate) {
      commit();
    } else {
      saveTimer = setTimeout(commit, 150);
    }
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value) || 0));
  }

  function average(values) {
    if (!values.length) return 0;
    return values.reduce((sum, value) => sum + Number(value || 0), 0) / values.length;
  }

  function formatPercent(value) {
    return `${Math.round(clamp(value, 0, 100))}%`;
  }

  function round1Progress() {
    return average(chapters.map((chapter) => state.r1[chapter.id] ? 100 : 0));
  }

  function questionPointConfig(typeConfig, typeId, total) {
    if (Array.isArray(typeConfig.pointsByQuestion)) {
      const rawPoints = typeConfig.pointsByQuestion.slice(0, total);
      const points = rawPoints.map((value) => {
        if (value === null || value === undefined || value === "") return null;
        const number = Number(value);
        return Number.isFinite(number) && number >= 0 ? number : null;
      });
      const configuredCount = points.filter((value) => value !== null).length;
      const configured = points.length === total && configuredCount === total;
      return {
        pointsEach: null,
        pointsByQuestion: configuredCount > 0 ? points : null,
        configuredCount,
        maxPoints: points.reduce((sum, value) => sum + (value === null ? 0 : value), 0),
        configured
      };
    }

    const raw = typeConfig.pointsEach !== undefined
      ? typeConfig.pointsEach
      : content.round2Scoring && content.round2Scoring[typeId];
    if (raw === null || raw === undefined || raw === "") {
      return { pointsEach: null, pointsByQuestion: null, maxPoints: 0, configured: false };
    }
    const value = Number(raw);
    const configured = Number.isFinite(value) && value >= 0;
    return {
      pointsEach: configured ? value : null,
      pointsByQuestion: null,
      maxPoints: configured ? total * value : 0,
      configured
    };
  }

  function formatPoints(value) {
    const rounded = Math.round(Number(value || 0) * 100) / 100;
    return Number.isInteger(rounded)
      ? String(rounded)
      : rounded.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  }

  function questionStatsForType(chapter, type) {
    const typeConfig = chapter.r2[type.id];
    const total = Number(typeConfig.total) || 0;
    const solved = clamp(state.r2[chapter.id][type.id], 0, total);
    const pointConfig = questionPointConfig(typeConfig, type.id, total);
    return {
      total,
      solved,
      pointsEach: pointConfig.pointsEach,
      pointsByQuestion: pointConfig.pointsByQuestion,
      pointsConfigured: pointConfig.configured,
      maxPoints: pointConfig.maxPoints,
      earnedPoints: total ? pointConfig.maxPoints * solved / total : 0
    };
  }

  function questionTotalsForChapter(chapter) {
    let total = 0;
    let solved = 0;
    let maxPoints = 0;
    let earnedPoints = 0;
    let hasUnconfiguredPoints = false;
    questionTypes.forEach((type) => {
      const stats = questionStatsForType(chapter, type);
      total += stats.total;
      solved += stats.solved;
      maxPoints += stats.maxPoints;
      earnedPoints += stats.earnedPoints;
      if (stats.total > 0 && !stats.pointsConfigured) hasUnconfiguredPoints = true;
    });
    return { total, solved, maxPoints, earnedPoints, hasUnconfiguredPoints };
  }

  function questionTotals() {
    return chapters.reduce((sum, chapter) => {
      const chapterStats = questionTotalsForChapter(chapter);
      sum.total += chapterStats.total;
      sum.solved += chapterStats.solved;
      sum.maxPoints += chapterStats.maxPoints;
      sum.earnedPoints += chapterStats.earnedPoints;
      sum.hasUnconfiguredPoints ||= chapterStats.hasUnconfiguredPoints;
      return sum;
    }, { total: 0, solved: 0, maxPoints: 0, earnedPoints: 0, hasUnconfiguredPoints: false });
  }

  function round2Progress() {
    const stats = questionTotals();
    return stats.total ? stats.solved / stats.total * 100 : 0;
  }

  function round3Progress() {
    return average(exams.map((exam) => state.r3[exam.id].done ? 100 : 0));
  }

  function round4Progress() {
    return average(chapters.map((chapter) => state.r4[chapter.id] || 0));
  }

  function chapterProgress(chapter) {
    return (
      (state.r1[chapter.id] ? 100 : 0) * ROUND_INFO.r1.weight +
      questionChapterProgress(chapter) * ROUND_INFO.r2.weight +
      round3Progress() * ROUND_INFO.r3.weight +
      (state.r4[chapter.id] || 0) * ROUND_INFO.r4.weight
    );
  }

  function questionChapterProgress(chapter) {
    const stats = questionTotalsForChapter(chapter);
    return stats.total ? stats.solved / stats.total * 100 : 0;
  }

  function overallProgress() {
    return (
      round1Progress() * ROUND_INFO.r1.weight +
      round2Progress() * ROUND_INFO.r2.weight +
      round3Progress() * ROUND_INFO.r3.weight +
      round4Progress() * ROUND_INFO.r4.weight
    );
  }

  function dateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function isDateKey(value) {
    return /^\d{4}-\d{2}-\d{2}$/.test(value);
  }

  function offsetDate(days) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + days);
    return date;
  }

  function parseCalendarDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ""));
    if (!match) return null;
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0);
  }

  function daysUntilExam(now = new Date()) {
    if (!EXAM_DATE) return null;
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
    return Math.round((EXAM_DATE - today) / 86400000);
  }

  function renderExamCountdown(now) {
    const value = $("#examCountdownValue");
    const kicker = $("#examCountdownKicker");
    const label = $("#examCountdownLabel");
    const container = $("#examCountdown");
    if (!value || !kicker || !label || !container) return;

    container.classList.remove("is-urgent", "is-past");
    if (!EXAM_DATE) {
      kicker.textContent = "FINAL EXAM";
      value.textContent = "未设置";
      label.textContent = "请配置考试日期";
      return;
    }

    kicker.textContent = `FINAL EXAM · ${[
      EXAM_DATE.getFullYear(),
      String(EXAM_DATE.getMonth() + 1).padStart(2, "0"),
      String(EXAM_DATE.getDate()).padStart(2, "0")
    ].join(".")}`;

    const days = daysUntilExam(now);
    if (days > 0) {
      value.textContent = `D-${days}`;
      label.textContent = `距离期末考试 ${days} 天`;
      container.classList.toggle("is-urgent", days <= 14);
    } else if (days === 0) {
      value.textContent = "D-DAY";
      label.textContent = "今天期末考试，稳住节奏";
      container.classList.add("is-urgent");
    } else {
      value.textContent = "已结束";
      label.textContent = `考试日期已过去 ${Math.abs(days)} 天`;
      container.classList.add("is-past");
    }
  }

  function historyEntriesDescending() {
    return Object.entries(state.history)
      .sort(([dateA], [dateB]) => dateB.localeCompare(dateA));
  }

  function checkinStreak() {
    let cursor = 0;
    if (!state.history[dateKey()]) cursor = -1;
    let streak = 0;

    while (state.history[dateKey(offsetDate(cursor))]) {
      streak += 1;
      cursor -= 1;
    }
    return streak;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function resourceLink(path, label) {
    if (!path) return '<span class="resource-pending">待录入</span>';
    return `<a class="resource-link" href="${escapeHtml(path)}" target="_blank" rel="noopener">${escapeHtml(label)} ↗</a>`;
  }

  function miniResource(path, label) {
    if (!path) return "";
    return `<a class="mini-resource" href="${escapeHtml(path)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;
  }

  function renderApplication() {
    const now = new Date();
    renderExamCountdown(now);
    $("#todayDate").textContent = new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long"
    }).format(now);
    $("#checkinTodayLabel").textContent = new Intl.DateTimeFormat("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      weekday: "short"
    }).format(now);

    renderDashboard();
    renderChapterList();
    renderQuestionFiltersAndCards();
    renderExamCards();
    renderReciteCards();
    applyQuestionFilters();
    refreshComputedViews();
  }

  function renderDashboard() {
    $("#roundOverviewList").innerHTML = Object.entries(ROUND_INFO).map(([round, info]) => `
      <div class="round-row">
        <div class="round-row-label">
          <strong>${info.label} · ${info.detail}</strong>
          <span>权重 ${Math.round(info.weight * 100)}%</span>
        </div>
        <div class="round-track"><div class="round-fill ${info.tone}" data-round-fill="${round}"></div></div>
        <div class="round-value" data-round-value="${round}">0%</div>
      </div>
    `).join("");
  }

  function renderChapterList() {
    const grid = $("#chapterGrid");
    grid.innerHTML = chapters.map((chapter, index) => {
      const typeCards = questionTypes.map((type) => {
        const current = state.r2[chapter.id][type.id] || 0;
        const total = chapter.r2[type.id].total;
        const typeStats = questionStatsForType(chapter, type);
        const percent = total ? current / total * 100 : 0;
        const texLink = miniResource(chapter.r2[type.id].texFile, "TeX");
        const pdfLink = miniResource(chapter.r2[type.id].pdfFile, "PDF");
        const pointRule = total === 0
          ? "尚未收录题目"
          : !typeStats.pointsConfigured
            ? typeStats.maxPoints > 0
              ? `已配置 ${formatPoints(typeStats.maxPoints)} 分 · 待补齐`
              : "分值待设置"
            : typeStats.pointsByQuestion
              ? `题分：${typeStats.pointsByQuestion.map(formatPoints).join(" + ")} 分`
              : `${formatPoints(typeStats.pointsEach)} 分/题`;
        const maxPointText = total === 0
          ? "共 0 分"
          : !typeStats.pointsConfigured
            ? typeStats.maxPoints > 0
              ? `已知 ${formatPoints(typeStats.maxPoints)} 分`
              : "—"
            : `共 ${formatPoints(typeStats.maxPoints)} 分`;
        const linkBlock = texLink || pdfLink
          ? `<div class="question-type-links">${texLink}${pdfLink}</div>`
          : "";

        return `
          <div class="type-progress-card" data-chapter-type="${chapter.id}-${type.id}">
            <div class="type-progress-head">
              <b><i class="type-dot" style="background:${type.color}"></i>${type.label}</b>
              <span class="type-count" data-chapter-type-count="${chapter.id}-${type.id}">0 / ${total} 题</span>
            </div>
            <div class="thin-track">
              <div class="thin-fill" style="width:${percent}%;background:${type.color}" data-chapter-type-fill="${chapter.id}-${type.id}"></div>
            </div>
            <div class="type-progress-bottom">
              <span data-chapter-type-percent="${chapter.id}-${type.id}">${formatPercent(percent)}</span>
              <input class="count-input" type="number" min="0" max="${total}" step="1"
                value="${current}" ${total ? "" : "disabled"}
                aria-label="${escapeHtml(chapter.name)}${type.label}已完成题数"
                data-question-input data-chapter-id="${chapter.id}" data-type-id="${type.id}">
            </div>
            <div class="type-point-summary">
              <span data-type-point-rule="${chapter.id}-${type.id}">${pointRule}</span>
              <b data-type-max-points="${chapter.id}-${type.id}">${maxPointText}</b>
            </div>
            ${linkBlock}
          </div>
        `;
      }).join("");

      return `
        <details class="chapter-card" data-chapter-card="${chapter.id}" data-search="${escapeHtml(`${chapter.number} ${chapter.name} ${chapter.focus.join(" ")}`.toLowerCase())}" ${index === 0 ? "open" : ""}>
          <summary class="chapter-summary">
            <span class="chapter-number">${chapter.number}</span>
            <div>
              <h2>${escapeHtml(chapter.name)}</h2>
              <p>${escapeHtml(chapter.kicker)}</p>
            </div>
            <div class="chapter-progress-box">
              <strong data-chapter-progress="${chapter.id}">0%</strong>
              <span>综合进度</span>
            </div>
            <span class="chevron" aria-hidden="true">+</span>
          </summary>
          <div class="chapter-body">
            <div class="chapter-guide">
              <div>
                <p>${escapeHtml(chapter.guide)}</p>
                <div class="focus-chips">${chapter.focus.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
              </div>
              <span class="micro-note">${chapter.focus.length} 个重点线索</span>
            </div>

            <section class="chapter-round">
              <div class="chapter-round-head">
                <h3>一轮 · 重点知识总结</h3>
                <span>权重 40%</span>
              </div>
              <div class="note-task">
                <div class="note-task-copy">
                  <b>本章重点总结与手写笔记</b>
                  <span>${chapter.r1.noteFile ? "笔记附件已归档，可随时打开复习。" : "附件入口已预留，收到手写笔记后会附在这里。"}</span>
                </div>
                <div class="task-actions">
                  ${resourceLink(chapter.r1.noteFile, chapter.r1.noteLabel || "打开笔记")}
                  <label class="check-label">
                    <input type="checkbox" data-r1-chapter="${chapter.id}" ${state.r1[chapter.id] ? "checked" : ""}>
                    本章完成
                  </label>
                </div>
              </div>
            </section>

            <section class="chapter-round">
              <div class="chapter-round-head">
                <h3>二轮 · 重点题再梳理</h3>
                <span>权重 30% · 选择 / 判断 / 简答</span>
              </div>
              <div class="type-progress-grid">${typeCards}</div>
            </section>

            <section class="chapter-round">
              <div class="chapter-round-head">
                <h3>四轮 · 本章背诵</h3>
                <span>权重 20%</span>
              </div>
              <div class="chapter-recite-row">
                <div class="range-wrap">
                  <input type="range" min="0" max="100" step="1" value="${state.r4[chapter.id] || 0}"
                    data-recite-chapter="${chapter.id}" aria-label="${escapeHtml(chapter.name)}背诵进度">
                </div>
                <span class="range-value" data-recite-value="${chapter.id}">${Math.round(state.r4[chapter.id] || 0)}%</span>
              </div>
            </section>
          </div>
        </details>
      `;
    }).join("");

    $$('input[type="range"]', grid).forEach(updateRangeFill);
  }

  function renderQuestionFiltersAndCards() {
    const select = $("#questionChapterFilter");
    select.innerHTML = `
      <option value="all">全部九章</option>
      ${chapters.map((chapter) => `<option value="${chapter.id}">${chapter.number} · ${escapeHtml(chapter.name)}</option>`).join("")}
    `;
    select.value = ui.questionChapter;

    $("#questionGrid").innerHTML = chapters.map((chapter) => {
      const rows = questionTypes.map((type) => {
        const total = chapter.r2[type.id].total;
        const current = state.r2[chapter.id][type.id] || 0;
        const typeStats = questionStatsForType(chapter, type);
        const percent = total ? current / total * 100 : 0;
        const pointsText = total === 0
          ? "尚未收录题目"
          : !typeStats.pointsConfigured
            ? typeStats.maxPoints > 0
              ? `已配置题分合计 ${formatPoints(typeStats.maxPoints)} 分 · 其余待补齐`
              : "分值待设置"
            : typeStats.pointsByQuestion
              ? `题分：${typeStats.pointsByQuestion.map(formatPoints).join(" + ")} 分 · 共 ${formatPoints(typeStats.maxPoints)} 分`
              : `${formatPoints(typeStats.pointsEach)} 分/题 · 共 ${formatPoints(typeStats.maxPoints)} 分`;
        const links = miniResource(chapter.r2[type.id].texFile, "TeX") + miniResource(chapter.r2[type.id].pdfFile, "PDF");
        return `
          <div class="question-type-row" data-question-type-row="${chapter.id}-${type.id}" data-type="${type.id}">
            <div class="question-type-main">
              <span class="question-type-label"><i class="type-dot" style="background:${type.color}"></i>${type.label}</span>
              <div class="thin-track">
                <div class="thin-fill" style="width:${percent}%;background:${type.color}" data-page-type-fill="${chapter.id}-${type.id}"></div>
              </div>
              <span class="question-type-count" data-page-type-count="${chapter.id}-${type.id}">0 / ${total} 题</span>
            </div>
            <div class="question-type-points" data-page-type-points="${chapter.id}-${type.id}">${pointsText}</div>
            ${links ? `<div class="question-type-links">${links}</div>` : ""}
          </div>
        `;
      }).join("");

      const stats = questionTotalsForChapter(chapter);
      return `
        <article class="question-chapter-card" data-question-chapter-card="${chapter.id}">
          <div class="question-chapter-head">
            <div>
              <span>${chapter.number}</span>
              <h3>${escapeHtml(chapter.name)}</h3>
            </div>
            <span class="question-chapter-total" data-chapter-question-total="${chapter.id}">${stats.solved} / ${stats.total} 题 · ${formatPoints(stats.earnedPoints)} / ${formatPoints(stats.maxPoints)} 分</span>
          </div>
          ${rows}
        </article>
      `;
    }).join("");
  }

  function renderExamCards() {
    $("#examGrid").innerHTML = exams.map((exam) => {
      const examState = state.r3[exam.id];
      const paperLink = exam.file
        ? `<a class="resource-link" href="${escapeHtml(exam.file)}" target="_blank" rel="noopener">打开试卷 ↗</a>`
        : '<span class="resource-pending">试卷待录入</span>';
      const answerLink = exam.answerFile
        ? `<a class="resource-link" href="${escapeHtml(exam.answerFile)}" target="_blank" rel="noopener">参考答案 ↗</a>`
        : "";

      return `
        <article class="exam-card ${examState.done ? "is-done" : ""}" data-exam-card="${exam.id}">
          <div class="exam-card-head">
            <span class="exam-card-index">${exam.number}</span>
            <span class="exam-status" data-exam-status="${exam.id}">${examState.done ? "已完成" : "未完成"}</span>
          </div>
          <h3>${escapeHtml(exam.title)}</h3>
          <p>${escapeHtml(exam.subtitle)}</p>
          <div class="exam-file-row">${paperLink}${answerLink}</div>
          <div class="exam-fields">
            <div class="exam-field">
              <label for="score-${exam.id}">得分</label>
              <input id="score-${exam.id}" type="number" min="0" step="1" value="${escapeHtml(examState.score)}" placeholder="—" data-exam-score="${exam.id}">
            </div>
            <div class="exam-field">
              <label for="total-${exam.id}">满分</label>
              <input id="total-${exam.id}" type="number" min="1" step="1" value="${escapeHtml(examState.total)}" placeholder="100" data-exam-total="${exam.id}">
            </div>
          </div>
          <div class="exam-done-row">
            <span data-exam-date="${exam.id}">${examState.completedAt ? `完成于 ${examState.completedAt}` : "完成后计入三轮进度"}</span>
            <label class="check-label">
              <input type="checkbox" data-exam-done="${exam.id}" ${examState.done ? "checked" : ""}>
              标记完成
            </label>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderReciteCards() {
    $("#reciteGrid").innerHTML = chapters.map((chapter) => `
      <article class="recite-card">
        <div class="recite-card-head">
          <div>
            <span>${chapter.number}</span>
            <h3>${escapeHtml(chapter.name)}</h3>
          </div>
          <strong class="recite-percent" data-recite-card-value="${chapter.id}">${Math.round(state.r4[chapter.id] || 0)}%</strong>
        </div>
        <div class="range-wrap">
          <input type="range" min="0" max="100" step="1" value="${state.r4[chapter.id] || 0}"
            data-recite-chapter="${chapter.id}" aria-label="${escapeHtml(chapter.name)}背诵进度">
        </div>
        <div class="recite-card-foot">
          <span>${escapeHtml(chapter.kicker)}</span>
          <span data-recite-today="${chapter.id}">${state.history[dateKey()] ? "今日已记录" : "尚未记录今日进度"}</span>
        </div>
      </article>
    `).join("");

    $$('input[type="range"]', $("#reciteGrid")).forEach(updateRangeFill);
  }

  function updateRangeFill(input) {
    const value = Number(input.value) || 0;
    input.style.setProperty("--range-fill", `${value}%`);
  }

  function refreshComputedViews() {
    if (!state) return;

    const overall = overallProgress();
    const roundValues = {
      r1: round1Progress(),
      r2: round2Progress(),
      r3: round3Progress(),
      r4: round4Progress()
    };

    $("#overallDial").style.setProperty("--progress", Math.round(overall));
    $("#overallDial").setAttribute("aria-label", `总进度 ${Math.round(overall)}%`);
    $("#overallPercent").textContent = formatPercent(overall);

    Object.entries(roundValues).forEach(([round, value]) => {
      const fill = $(`[data-round-fill="${round}"]`);
      const label = $(`[data-round-value="${round}"]`);
      if (fill) fill.style.width = `${value}%`;
      if (label) label.textContent = formatPercent(value);
    });

    refreshProgressNarrative(overall, roundValues);
    renderChapterMatrix();

    $$('[data-chapter-progress]').forEach((element) => {
      const chapter = chapters.find((item) => item.id === element.dataset.chapterProgress);
      if (chapter) element.textContent = formatPercent(chapterProgress(chapter));
    });

    refreshQuestionViews();
    refreshExamViews();
    refreshReciteViews(roundValues.r4);
  }

  function refreshProgressNarrative(overall, roundValues) {
    let headline = "建立你的第一章知识骨架";
    let detail = `一轮 ${formatPercent(roundValues.r1)} · 二轮 ${formatPercent(roundValues.r2)} · 三轮 ${formatPercent(roundValues.r3)} · 四轮 ${formatPercent(roundValues.r4)}`;

    if (overall >= 85) {
      headline = "查漏补缺，把节奏保持到考前";
    } else if (overall >= 60) {
      headline = "真题与背诵开始合拢";
    } else if (overall >= 30) {
      headline = "进入题型强化与真题校验";
    } else if (overall > 0) {
      headline = "知识链正在成形";
    }

    $("#progressHeadline").textContent = headline;
    $("#progressDetail").textContent = detail;

    const todayDone = Boolean(state.history[dateKey()]);
    const remainingDays = daysUntilExam();
    const countdownLead = remainingDays === null
      ? ""
      : remainingDays > 0
        ? `距期末 ${remainingDays} 天 · `
        : remainingDays === 0
          ? "今天期末考试 · "
          : "";
    $("#todayHeadline").textContent =
      `${countdownLead}一轮 ${formatPercent(roundValues.r1)} · 二轮 ${formatPercent(roundValues.r2)} · ${todayDone ? "今日已背诵打卡" : "今日背诵待打卡"}`;
  }

  function renderChapterMatrix() {
    const r3 = round3Progress();
    $("#chapterMatrixBody").innerHTML = chapters.map((chapter) => `
      <tr>
        <td class="matrix-name"><span class="matrix-chapter">${chapter.number}</span>${escapeHtml(chapter.name)}</td>
        <td>${state.r1[chapter.id] ? "已完成" : "待完成"}</td>
        <td>${formatPercent(questionChapterProgress(chapter))}</td>
        <td>${formatPercent(r3)}</td>
        <td>${formatPercent(state.r4[chapter.id] || 0)}</td>
        <td class="matrix-overall">${formatPercent(chapterProgress(chapter))}</td>
      </tr>
    `).join("");
  }

  function refreshQuestionViews() {
    const allStats = questionTotals();
    const r2 = round2Progress();
    $("#questionTotalCount").textContent = allStats.total;
    $("#questionSolvedCount").textContent = allStats.solved;
    $("#questionRoundPercent").textContent = formatPercent(r2);
    $("#questionMaxPoints").textContent = formatPoints(allStats.maxPoints);
    $("#questionEarnedPoints").textContent = `${formatPoints(allStats.earnedPoints)} 分`;
    $("#questionPendingPoints").textContent = `${formatPoints(allStats.maxPoints - allStats.earnedPoints)} 分`;
    $("#questionScoreStatus").textContent = allStats.total === 0
      ? "待录入"
      : allStats.hasUnconfiguredPoints
        ? "分值待补齐"
        : "全部已配置";
    $("#questionEmptyGuide").hidden = allStats.total > 0;

    chapters.forEach((chapter) => {
      const chapterStats = questionTotalsForChapter(chapter);
      questionTypes.forEach((type) => {
        const total = chapter.r2[type.id].total;
        const current = state.r2[chapter.id][type.id] || 0;
        const percent = total ? current / total * 100 : 0;
        const key = `${chapter.id}-${type.id}`;
        const count = $(`[data-chapter-type-count="${key}"]`);
        const chapterFill = $(`[data-chapter-type-fill="${key}"]`);
        const chapterPercent = $(`[data-chapter-type-percent="${key}"]`);
        const pageCount = $(`[data-page-type-count="${key}"]`);
        const pageFill = $(`[data-page-type-fill="${key}"]`);

        if (count) count.textContent = `${current} / ${total} 题`;
        if (chapterFill) chapterFill.style.width = `${percent}%`;
        if (chapterPercent) chapterPercent.textContent = formatPercent(percent);
        if (pageCount) pageCount.textContent = `${current} / ${total} 题`;
        if (pageFill) pageFill.style.width = `${percent}%`;
      });

      const totalLabel = $(`[data-chapter-question-total="${chapter.id}"]`);
      if (totalLabel) {
        totalLabel.textContent = `${chapterStats.solved} / ${chapterStats.total} 题 · ${formatPoints(chapterStats.earnedPoints)} / ${formatPoints(chapterStats.maxPoints)} 分`;
      }
    });
  }

  function refreshExamViews() {
    const r3 = round3Progress();
    const doneCount = exams.filter((exam) => state.r3[exam.id].done).length;
    $("#examProgressPercent").textContent = formatPercent(r3);
    $("#examProgressTitle").textContent = doneCount
      ? `已完成 ${doneCount} / 3 套真题`
      : "三套真题等待录入";

    exams.forEach((exam) => {
      const card = $(`[data-exam-card="${exam.id}"]`);
      const status = $(`[data-exam-status="${exam.id}"]`);
      const date = $(`[data-exam-date="${exam.id}"]`);
      const examState = state.r3[exam.id];
      if (card) card.classList.toggle("is-done", examState.done);
      if (status) status.textContent = examState.done ? "已完成" : "未完成";
      if (date) {
        date.textContent = examState.done
          ? `完成于 ${examState.completedAt || dateKey()}`
          : "完成后计入三轮进度";
      }
    });
  }

  function refreshReciteViews(roundValue) {
    const today = dateKey();
    const todayEntry = state.history[today];
    const averageNow = round4Progress();
    const streak = checkinStreak();
    const totalDays = Object.keys(state.history).length;

    $("#todayAverageDial").style.setProperty("--progress", Math.round(averageNow));
    $("#todayAverageValue").textContent = formatPercent(averageNow);
    $("#reciteStreak").textContent = `${streak} 天`;
    $("#reciteDays").textContent = totalDays;
    $("#reciteRoundValue").textContent = formatPercent(roundValue);
    $("#dashboardStreak").textContent = `${streak} 天`;
    $("#dashboardCheckinCount").textContent = totalDays;
    $("#dashboardReciteAverage").textContent = formatPercent(averageNow);
    $("#dashboardTodayStatus").textContent = todayEntry ? "已打卡" : "未打卡";

    if (todayEntry) {
      $("#checkinHeadline").textContent = "今天已经留下背诵快照";
      $("#todayCheckinButton").textContent = "更新今日打卡";
    } else {
      $("#checkinHeadline").textContent = "今天还没有背诵打卡";
      $("#todayCheckinButton").textContent = "今日完成打卡";
    }

    chapters.forEach((chapter) => {
      const value = Math.round(state.r4[chapter.id] || 0);
      $$(`[data-recite-chapter="${chapter.id}"]`).forEach((range) => {
        range.value = value;
        updateRangeFill(range);
      });
      $(`[data-recite-value="${chapter.id}"]`)?.replaceChildren(document.createTextNode(`${value}%`));
      $(`[data-recite-card-value="${chapter.id}"]`)?.replaceChildren(document.createTextNode(`${value}%`));
      const todayLabel = $(`[data-recite-today="${chapter.id}"]`);
      if (todayLabel) todayLabel.textContent = todayEntry ? "今日已记录" : "尚未记录今日进度";
    });

    renderDashboardWeek();
    renderHistory();
  }

  function renderDashboardWeek() {
    $("#dashboardWeekStrip").innerHTML = Array.from({ length: 7 }, (_, index) => {
      const date = offsetDate(index - 6);
      const key = dateKey(date);
      const checked = Boolean(state.history[key]);
      const isToday = index === 6;
      const label = new Intl.DateTimeFormat("zh-CN", { weekday: "narrow" }).format(date);
      return `
        <div class="week-day ${checked ? "is-checked" : ""} ${isToday ? "is-today" : ""}" title="${key}${checked ? " 已打卡" : ""}">
          <i></i><span>${label}</span>
        </div>
      `;
    }).join("");
  }

  function renderHistory() {
    const rows = historyEntriesDescending().slice(0, 10);
    const list = $("#historyList");
    if (!rows.length) {
      list.innerHTML = '<div class="empty-state">还没有打卡记录。调整九章进度条后，点“今日完成打卡”生成第一条记录。</div>';
      return;
    }

    list.innerHTML = rows.map(([date, entry]) => {
      const checkedChapters = Object.values(entry.values || {}).filter((value) => Number(value) > 0).length;
      return `
        <div class="history-row">
          <span class="history-date">${escapeHtml(date)}</span>
          <div>
            <div class="thin-track"><div class="thin-fill" style="width:${entry.average}%;background:#4e8470"></div></div>
          </div>
          <strong>${formatPercent(entry.average)}</strong>
        </div>
        <div class="micro-note" style="margin:-6px 0 5px 99px">${checkedChapters} / 9 章有背诵记录</div>
      `;
    }).join("");
  }

  function recordCheckin() {
    const today = dateKey();
    const values = {};
    chapters.forEach((chapter) => {
      values[chapter.id] = Number(state.r4[chapter.id] || 0);
    });

    state.history[today] = {
      values,
      average: round4Progress(),
      at: new Date().toISOString()
    };

    saveState(true);
    refreshComputedViews();
    showToast("今日背诵状态已记录。");
  }

  function switchPanel(panelName, updateHash = true) {
    ui.activePanel = panelName;
    $$(".nav-item").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.panel === panelName);
    });
    $$("[data-panel-view]").forEach((panel) => {
      const active = panel.dataset.panelView === panelName;
      panel.hidden = !active;
      panel.classList.toggle("is-visible", active);
    });
    if (updateHash) {
      history.replaceState(null, "", `#${panelName}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    closeAccountMenu();
  }

  function applyQuestionFilters() {
    $$("[data-question-chapter-card]").forEach((card) => {
      const chapterMatch = ui.questionChapter === "all" || card.dataset.questionChapterCard === ui.questionChapter;
      card.hidden = !chapterMatch;
    });

    $$("[data-question-type-row]").forEach((row) => {
      const typeMatch = ui.questionType === "all" || row.dataset.type === ui.questionType;
      row.hidden = !typeMatch;
    });
  }

  function toggleAccountMenu(force) {
    const menu = $("#accountMenu");
    const button = $("#accountMenuButton");
    const next = typeof force === "boolean" ? force : menu.hidden;
    menu.hidden = !next;
    button.setAttribute("aria-expanded", String(next));
  }

  function closeAccountMenu() {
    toggleAccountMenu(false);
  }

  function showNicknameDialog() {
    closeAccountMenu();
    const account = accounts[activeStudentId];
    if (!account) return;
    $("#nicknameInput").value = account.nickname;
    $("#nicknameError").textContent = "";
    $("#nicknameDialog").showModal();
    $("#nicknameInput").focus();
    $("#nicknameInput").select();
  }

  function saveNickname(event) {
    event.preventDefault();
    const nickname = $("#nicknameInput").value.trim();
    const error = $("#nicknameError");
    if (nickname.length < 2 || nickname.length > 20) {
      error.textContent = "昵称长度需为 2—20 个字符。";
      return;
    }
    accounts[activeStudentId].nickname = nickname;
    persistAccounts();
    renderAccountIdentity();
    $("#nicknameDialog").close();
    showToast("昵称已更新。");
  }

  function exportProgress() {
    saveState(true);
    const payload = {
      app: COLLECTION_NAME,
      version: 1,
      exportedAt: new Date().toISOString(),
      account: accounts[activeStudentId],
      progress: state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const filenameDate = dateKey().replaceAll("-", "");
    link.href = url;
    link.download = `金属工艺学复习进度_${activeStudentId}_${filenameDate}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("进度备份已导出。");
  }

  async function importProgress(file) {
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const progress = payload.progress || payload.state || payload;
      if (!progress || typeof progress !== "object" || !progress.r1 || !progress.r2 || !progress.r4) {
        throw new Error("invalid progress schema");
      }
      state = mergeProgressState(progress);
      saveState(true);
      renderApplication();
      showToast("进度已导入当前账户。");
    } catch {
      showToast("导入失败：文件不是有效的复习进度备份。");
    } finally {
      $("#importInput").value = "";
    }
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function handleDocumentClick(event) {
    const navItem = event.target.closest("[data-panel]");
    if (navItem) {
      switchPanel(navItem.dataset.panel);
      return;
    }

    const goPanel = event.target.closest("[data-go-panel]");
    if (goPanel) {
      switchPanel(goPanel.dataset.goPanel);
      return;
    }

    if (!event.target.closest("#accountMenu") && !event.target.closest("#accountMenuButton")) {
      closeAccountMenu();
    }
  }

  function handleDocumentInput(event) {
    const target = event.target;

    if (target.matches("[data-r1-chapter]")) {
      state.r1[target.dataset.r1Chapter] = target.checked;
      saveState();
      refreshComputedViews();
      return;
    }

    if (target.matches("[data-question-input]")) {
      const chapterId = target.dataset.chapterId;
      const typeId = target.dataset.typeId;
      const chapter = chapters.find((item) => item.id === chapterId);
      const total = chapter?.r2[typeId].total || 0;
      const value = Math.round(clamp(Number(target.value) || 0, 0, total));
      if (String(value) !== target.value) target.value = String(value);
      state.r2[chapterId][typeId] = value;
      saveState();
      refreshComputedViews();
      return;
    }

    if (target.matches("[data-recite-chapter]")) {
      const value = Math.round(clamp(Number(target.value) || 0, 0, 100));
      state.r4[target.dataset.reciteChapter] = value;
      updateRangeFill(target);
      saveState();
      refreshComputedViews();
      return;
    }

    if (target.matches("[data-exam-score]")) {
      state.r3[target.dataset.examScore].score = target.value;
      saveState();
      return;
    }

    if (target.matches("[data-exam-total]")) {
      state.r3[target.dataset.examTotal].total = target.value;
      saveState();
      return;
    }

    if (target.matches("[data-exam-done]")) {
      const examId = target.dataset.examDone;
      state.r3[examId].done = target.checked;
      state.r3[examId].completedAt = target.checked ? dateKey() : "";
      saveState();
      refreshComputedViews();
    }
  }

  function initialize() {
    renderSavedAccounts();

    $("#accountForm").addEventListener("submit", (event) => {
      event.preventDefault();
      createOrOpenAccount($("#studentIdInput").value);
    });

    $("#logoutButton").addEventListener("click", logoutAccount);
    $("#editNicknameButton").addEventListener("click", showNicknameDialog);
    $("#accountMenuButton").addEventListener("click", () => toggleAccountMenu());
    $("#exportButton").addEventListener("click", exportProgress);
    $("#importButton").addEventListener("click", () => $("#importInput").click());
    $("#importInput").addEventListener("change", (event) => importProgress(event.target.files[0]));

    $("#nicknameForm").addEventListener("submit", saveNickname);
    $("#closeNicknameDialog").addEventListener("click", () => $("#nicknameDialog").close());
    $("#cancelNicknameButton").addEventListener("click", () => $("#nicknameDialog").close());
    $("#todayCheckinButton").addEventListener("click", recordCheckin);

    $("#chapterSearch").addEventListener("input", (event) => {
      const query = event.target.value.trim().toLowerCase();
      $$("[data-chapter-card]").forEach((card) => {
        card.hidden = Boolean(query) && !card.dataset.search.includes(query);
      });
    });

    $("#questionChapterFilter").addEventListener("change", (event) => {
      ui.questionChapter = event.target.value;
      applyQuestionFilters();
    });

    $("#questionTypeFilter").addEventListener("click", (event) => {
      const button = event.target.closest("[data-type-filter]");
      if (!button) return;
      ui.questionType = button.dataset.typeFilter;
      $$("#questionTypeFilter button").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
      applyQuestionFilters();
    });

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("input", handleDocumentInput);

    const savedSession = localStorage.getItem(ACTIVE_ACCOUNT_KEY);
    if (savedSession && accounts[savedSession]) {
      enterAccount(savedSession);
    } else {
      showAccountGate("");
    }
  }

  initialize();
})();
