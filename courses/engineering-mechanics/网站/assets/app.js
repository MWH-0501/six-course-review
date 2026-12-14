(() => {
  "use strict";

  const content = window.ENGINEERING_MECHANICS_CONTENT;
  const ACCOUNTS_KEY = "engineering-mechanics-review-accounts-v1";
  const ACTIVE_STUDENT_KEY = "engineering-mechanics-review-active-student-v1";
  const DEFAULT_EXAM_DATE = content?.defaultExamDate || "2027-01-11";
  const PROGRESS_VERSION = Math.max(2, Number(content?.progressVersion) || 2);

  if (!content || !Array.isArray(content.chapters) || !Array.isArray(content.rounds)) {
    document.body.innerHTML = "<p style='padding:40px;font-family:sans-serif'>讲义配置未加载，请确认 content.js 与 index.html 位于同一目录。</p>";
    return;
  }

  const rounds = content.rounds;
  const chapters = content.chapters;
  const includedChapters = chapters.filter(chapter => chapter.examStatus !== "not-exam");

  let accounts = loadAccounts();
  let activeStudentId = "";
  let state = null;
  let saveTimer = null;

  function progressStorageKey(studentId) {
    return `engineering-mechanics-review-progress-v${PROGRESS_VERSION}-${studentId}`;
  }

  function loadAccounts() {
    try {
      const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "{}");
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveAccounts() {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  }

  function normalizeStudentId(value) {
    return String(value || "").trim();
  }

  function maskedStudentId(studentId) {
    if (studentId.length <= 6) return studentId;
    return studentId.slice(0, 3) + "*".repeat(Math.min(4, studentId.length - 6)) + studentId.slice(-3);
  }

  function defaultNickname(studentId) {
    return `力学同学 ${studentId.slice(-4)}`;
  }

  function renderSavedAccounts() {
    const wrap = document.getElementById("savedAccountsWrap");
    const list = document.getElementById("savedAccountList");
    const saved = Object.values(accounts).sort((a, b) => {
      return String(b.lastSeenAt || b.createdAt || "").localeCompare(String(a.lastSeenAt || a.createdAt || ""));
    });
    list.replaceChildren();
    wrap.hidden = saved.length === 0;
    saved.forEach(account => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "saved-account";
      button.textContent = `${account.nickname} · ${maskedStudentId(account.studentId)}`;
      button.title = `学号 ${account.studentId}`;
      button.addEventListener("click", () => enterAccount(account.studentId));
      list.appendChild(button);
    });
  }

  function renderActiveAccount() {
    const account = accounts[activeStudentId];
    if (!account) return;
    document.getElementById("accountNickname").textContent = account.nickname;
    document.getElementById("accountStudentId").textContent = account.studentId;
    document.getElementById("accountAvatar").textContent = Array.from(account.nickname)[0] || "力";
  }

  function showAccountGate(message = "") {
    clearTimeout(saveTimer);
    activeStudentId = "";
    state = null;
    localStorage.removeItem(ACTIVE_STUDENT_KEY);
    document.getElementById("appShell").hidden = true;
    document.getElementById("accountGate").hidden = false;
    document.getElementById("accountError").textContent = message;
    document.getElementById("studentIdInput").value = "";
    renderSavedAccounts();
    requestAnimationFrame(() => document.getElementById("studentIdInput").focus());
  }

  function enterAccount(studentId) {
    const account = accounts[studentId];
    if (!account) return;
    clearTimeout(saveTimer);
    activeStudentId = studentId;
    account.lastSeenAt = new Date().toISOString();
    saveAccounts();
    localStorage.setItem(ACTIVE_STUDENT_KEY, studentId);
    state = loadState();
    document.getElementById("accountGate").hidden = true;
    document.getElementById("appShell").hidden = false;
    document.getElementById("accountError").textContent = "";
    renderActiveAccount();
    renderAll();
  }

  function createOrOpenAccount(rawStudentId) {
    const studentId = normalizeStudentId(rawStudentId);
    if (!/^[0-9A-Za-z_-]{4,24}$/.test(studentId)) {
      document.getElementById("accountError").textContent = "学号需为 4—24 位数字或字母，可包含下划线和短横线。";
      return;
    }

    if (!accounts[studentId]) {
      accounts[studentId] = {
        studentId,
        nickname: defaultNickname(studentId),
        createdAt: new Date().toISOString(),
        lastSeenAt: new Date().toISOString()
      };
      saveAccounts();
    }

    enterAccount(studentId);
  }

  function bootAccountSystem() {
    const savedSession = localStorage.getItem(ACTIVE_STUDENT_KEY);
    if (savedSession && accounts[savedSession]) {
      enterAccount(savedSession);
    } else {
      showAccountGate();
    }
  }

  function openNicknameDialog() {
    const account = accounts[activeStudentId];
    if (!account) return;
    document.getElementById("nicknameInput").value = account.nickname;
    document.getElementById("nicknameError").textContent = "";
    document.getElementById("nicknameModal").hidden = false;
    requestAnimationFrame(() => document.getElementById("nicknameInput").focus());
  }

  function closeNicknameDialog() {
    document.getElementById("nicknameModal").hidden = true;
    document.getElementById("nicknameError").textContent = "";
  }

  function defaultState() {
    const values = {};
    chapters.forEach(chapter => {
      rounds.forEach(round => {
        values[`${chapter.id}-${round.id}`] = 0;
      });
    });
    return {
      version: PROGRESS_VERSION,
      values,
      totals: {},
      percents: {},
      examDate: DEFAULT_EXAM_DATE,
      updatedAt: ""
    };
  }

  function loadState() {
    const fallback = defaultState();
    if (!activeStudentId) return fallback;
    try {
      const parsed = JSON.parse(localStorage.getItem(progressStorageKey(activeStudentId)) || "null");
      if (!parsed || typeof parsed !== "object") return fallback;
      return {
        version: PROGRESS_VERSION,
        values: { ...fallback.values, ...(parsed.values || {}) },
        totals: parsed.totals && typeof parsed.totals === "object" ? { ...parsed.totals } : {},
        percents: parsed.percents && typeof parsed.percents === "object" ? { ...parsed.percents } : {},
        examDate: typeof parsed.examDate === "string" && parsed.examDate ? parsed.examDate : fallback.examDate,
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : ""
      };
    } catch {
      return fallback;
    }
  }

  function clamp(value, min, max) {
    const number = Number(value);
    if (!Number.isFinite(number)) return min;
    return Math.min(max, Math.max(min, number));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
    }

  function taskId(chapter, round) {
    return `${chapter.id}-${round.id}`;
  }

  function roundData(chapter, round) {
    return chapter.tasks?.[round.id] || {};
  }

  function isCheckRound(round) {
    return round.id === "r1" || round.id === "r2";
  }

  function taskUnit(round) {
    if (round.id === "r2") return "份";
    return isCheckRound(round) ? "份" : "题";
  }

  function isIncluded(chapter) {
    return chapter.examStatus !== "not-exam";
  }

  function isApplicable(chapter, round) {
    return isIncluded(chapter) && roundData(chapter, round).applicable !== false;
  }

  function totalFor(chapter, round) {
    if (isCheckRound(round)) return 1;
    return Math.max(0, Math.floor(Number(roundData(chapter, round).total) || 0));
  }

  function completedFor(chapter, round) {
    const id = taskId(chapter, round);
    const total = totalFor(chapter, round);
    if (total <= 0) return 0;
    return clamp(state.values[id] || 0, 0, total);
  }

  function manualPercentFor(chapter, round) {
    const id = taskId(chapter, round);
    if (Object.prototype.hasOwnProperty.call(state.percents, id)) {
      return clamp(state.percents[id], 0, 100);
    }
    const estimate = Number(roundData(chapter, round).estimatedPercent);
    return Number.isFinite(estimate) ? clamp(estimate, 0, 100) : 0;
  }

  function taskPercent(chapter, round) {
    if (!isApplicable(chapter, round)) return 0;
    const total = totalFor(chapter, round);
    if (total <= 0) return manualPercentFor(chapter, round);
    return completedFor(chapter, round) / total * 100;
  }

  function chapterWeight(chapter) {
    if (!isIncluded(chapter)) return 0;
    const weight = Number(chapter.progressWeight);
    return Number.isFinite(weight) && weight > 0 ? weight : 0;
  }

  function roundProgress(round) {
    let weightedPercent = 0;
    let totalWeight = 0;
    chapters
      .filter(chapter => isApplicable(chapter, round))
      .forEach(chapter => {
        const weight = chapterWeight(chapter);
        weightedPercent += taskPercent(chapter, round) * weight;
        totalWeight += weight;
      });
    return totalWeight > 0 ? weightedPercent / totalWeight : 0;
  }

  function chapterProgress(chapter) {
    const applicableRounds = rounds.filter(round => isApplicable(chapter, round));
    const applicableWeight = applicableRounds.reduce((sum, round) => sum + round.weight, 0);
    if (applicableWeight <= 0) return 0;
    const weighted = applicableRounds.reduce(
      (sum, round) => sum + taskPercent(chapter, round) * round.weight,
      0
    );
    return weighted / applicableWeight;
  }

  function overallProgress() {
    let weightedPercent = 0;
    let totalWeight = 0;
    includedChapters.forEach(chapter => {
      const weight = chapterWeight(chapter);
      weightedPercent += chapterProgress(chapter) * weight;
      totalWeight += weight;
    });
    return totalWeight > 0 ? weightedPercent / totalWeight : 0;
  }

  function roundStats(round) {
    const applicable = chapters.filter(chapter => isApplicable(chapter, round));
    const total = applicable.reduce((sum, chapter) => sum + totalFor(chapter, round), 0);
    const solved = applicable.reduce((sum, chapter) => sum + completedFor(chapter, round), 0);
    const percentTasks = applicable.filter(chapter => totalFor(chapter, round) <= 0).length;
    return { total, solved, percentTasks, progress: roundProgress(round) };
  }

  function formatPercent(value) {
    return `${Math.round(value)}%`;
  }

  function formatDate(value) {
    if (!value) return "尚未记录";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "尚未记录";
    return date.toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function saveState({ immediate = false, announce = false } = {}) {
    if (!activeStudentId || !state) return;
    clearTimeout(saveTimer);
    const commit = () => {
      if (!activeStudentId || !state) return;
      state.updatedAt = new Date().toISOString();
      localStorage.setItem(progressStorageKey(activeStudentId), JSON.stringify(state));
      if (accounts[activeStudentId]) {
        accounts[activeStudentId].lastSeenAt = state.updatedAt;
        saveAccounts();
      }
      renderAll();
      if (announce) showToast("进度已保存");
    };
    if (immediate) commit();
    else saveTimer = setTimeout(commit, 100);
  }

  function renderCountdown() {
    const input = document.getElementById("examDateInput");
    const value = document.getElementById("countdownValue");
    const hint = document.getElementById("countdownHint");
    input.value = state.examDate || "";

    if (!state.examDate) {
      value.textContent = "待设置";
      hint.textContent = "设置日期后自动显示倒计时";
      return;
    }

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const exam = new Date(`${state.examDate}T00:00:00`);
    if (Number.isNaN(exam.getTime())) {
      value.textContent = "日期无效";
      hint.textContent = "请重新设置考试日期";
      return;
    }

    const days = Math.ceil((exam - today) / 86400000);
    if (days > 0) {
      value.textContent = `D-${days}`;
      hint.textContent = `距离 ${state.examDate.replaceAll("-", ".")}`;
    } else if (days === 0) {
      value.textContent = "今天考试";
      hint.textContent = "保持稳定，按既定节奏复盘";
    } else {
      value.textContent = "已结束";
      hint.textContent = "可在上方修改考试日期";
    }
  }

  function renderHeaderMetrics() {
    const totalQuestions = rounds
      .filter(round => !isCheckRound(round))
      .reduce((sum, round) => sum + roundStats(round).total, 0);
    const solvedQuestions = rounds
      .filter(round => !isCheckRound(round))
      .reduce((sum, round) => sum + roundStats(round).solved, 0);
    const notesCompleted = includedChapters.filter(chapter => taskPercent(chapter, rounds[0]) === 100).length;
    const overall = overallProgress();

    document.documentElement.dataset.hubProgress = overall.toFixed(2);
    document.getElementById("heroOverall").textContent = formatPercent(overall);
    document.getElementById("heroSolved").textContent = solvedQuestions;
    document.getElementById("heroQuestionTotal").textContent = totalQuestions;
    document.getElementById("heroNotes").textContent = `${notesCompleted} / ${includedChapters.length}`;
  }

  function renderOverall() {
    const overall = overallProgress();
    const rounded = Math.round(overall);
    const ring = document.getElementById("overallRing");
    ring.style.setProperty("--progress", rounded);
    ring.setAttribute("aria-label", `加权完成度 ${rounded}%`);
    document.getElementById("overallPercent").textContent = `${rounded}%`;
    document.getElementById("lastUpdated").textContent = `最近更新：${formatDate(state.updatedAt)}`;

    let status = "准备起步";
    let message = "从受力分析核心笔记开始";
    let detail = "一轮先看并记住自己的电子笔记；二轮汇总同样按章打卡。第四章不考，不进入总体进度。";

    if (rounded >= 90) {
      status = "冲刺收口";
      message = "进入最后查漏补缺";
      detail = "优先回看仍未满的章节和轮次，保持公式推导与限时计算手感。";
    } else if (rounded >= 70) {
      status = "主体成型";
      message = "多数复习闭环已经形成";
      detail = "把高权重且完成度偏低的章节排在前面，优先补齐对总分影响最大的缺口。";
    } else if (rounded >= 40) {
      status = "刷题推进";
      message = "复习已经进入主推进阶段";
      detail = "保持每章至少一个轮次在推进，优先补齐高权重章节的进度缺口。";
    } else if (rounded > 0) {
      status = "已经起步";
      message = "先把受力分析完整闭环";
      detail = "下一项优先完成仍为空白的轮次，不要同时铺开过多章节。";
    }

    document.getElementById("progressStatus").textContent = status;
    document.getElementById("overallMessage").textContent = message;
    document.getElementById("overallDetail").textContent = detail;
  }

  function renderRoundOverview() {
    const list = document.getElementById("roundOverviewList");
    list.innerHTML = rounds.map(round => {
      const stats = roundStats(round);
      const contribution = stats.progress * round.weight / 100;
      const countText = isCheckRound(round)
        ? `${includedChapters.filter(chapter => taskPercent(chapter, round) === 100).length} / ${includedChapters.length} 章`
        : stats.total > 0
          ? `${stats.solved} / ${stats.total} ${taskUnit(round)}${stats.percentTasks ? ` · ${stats.percentTasks} 章按百分比` : ""}`
          : `${stats.percentTasks} 章按完成百分比`;
      return `
        <div class="round-row">
          <div class="round-identity">
            <span class="round-index">${round.name.replace("轮", "")}</span>
            <div>
              <strong>${escapeHtml(round.label)}</strong>
              <small>${escapeHtml(round.description)}</small>
            </div>
          </div>
          <div class="round-progress">
            <div class="round-progress-top">
              <span>${countText}</span>
              <b>${formatPercent(stats.progress)}</b>
            </div>
            <div class="track">
              <i class="round-fill ${round.id}" style="width:${stats.progress}%"></i>
            </div>
          </div>
          <div class="round-weight">
            <strong>${round.weight}%</strong>
            <span>贡献 ${contribution.toFixed(1)}%</span>
          </div>
        </div>`;
    }).join("");
  }

  function renderMatrix() {
    const body = document.getElementById("chapterMatrix");
    body.innerHTML = chapters.map(chapter => {
      if (!isIncluded(chapter)) {
        return `
          <tr class="is-excluded">
            <td>
              <div class="table-chapter">
                <span>${escapeHtml(chapter.number)}</span>
                <strong>${escapeHtml(chapter.name)}</strong>
              </div>
            </td>
            <td><span class="chapter-weight-badge is-excluded">不计</span></td>
            ${rounds.map(() => "<td>—</td>").join("")}
            <td class="chapter-progress-cell"><b>不计入</b></td>
          </tr>`;
      }
      const cells = rounds.map(round => (
        `<td>${isApplicable(chapter, round) ? formatPercent(taskPercent(chapter, round)) : "—"}</td>`
      )).join("");
      const progress = chapterProgress(chapter);
      return `
        <tr>
          <td>
            <div class="table-chapter">
              <span>${escapeHtml(chapter.number)}</span>
              <strong>${escapeHtml(chapter.name)}</strong>
            </div>
          </td>
          <td><span class="chapter-weight-badge">${chapterWeight(chapter)}%</span></td>
          ${cells}
          <td class="chapter-progress-cell">
            <div class="mini-track"><i style="width:${progress}%"></i></div>
            <b>${formatPercent(progress)}</b>
          </td>
        </tr>`;
    }).join("");
  }

  function resourceLinks(data, chapter, round) {
    const links = [];
    if (data.noteFile) {
      links.push(`<a class="resource-link" href="${escapeHtml(data.noteFile)}" target="_blank" rel="noreferrer">详细解析</a>`);
    }
    if (data.pdfFile) {
      links.push(`<a class="resource-link" href="${escapeHtml(data.pdfFile)}" target="_blank" rel="noreferrer">PDF</a>`);
    }
    if (data.texFile) {
      const label = String(data.texFile).toLowerCase().endsWith(".tex") ? "TeX" : "扩展资料";
      links.push(`<a class="resource-link" href="${escapeHtml(data.texFile)}" target="_blank" rel="noreferrer">${label}</a>`);
    }
    if (!links.length) {
      return `<span class="resource-missing">题册或资料待归档</span>`;
    }
    return links.join("");
  }

  function roundThreeFileLinks(data) {
    const original = data.originalPdfFile
      ? `<a class="resource-link paper-file-link is-original" href="${escapeHtml(data.originalPdfFile)}" target="_blank" rel="noreferrer">查看原题 PDF <span aria-hidden="true">↗</span></a>`
      : `<span class="resource-link paper-file-link is-original is-pending" aria-disabled="true">原题 PDF 待上传</span>`;
    const handwritten = data.handwrittenPdfFile
      ? `<a class="resource-link paper-file-link is-handwritten" href="${escapeHtml(data.handwrittenPdfFile)}" target="_blank" rel="noreferrer">查看手写解析 <span aria-hidden="true">↗</span></a>`
      : `<span class="resource-link paper-file-link is-handwritten is-pending" aria-disabled="true">手写解析待上传</span>`;
    return `<div class="paper-file-actions">${original}${handwritten}</div>`;
  }

  function renderCheckTask(chapter, round) {
    const data = roundData(chapter, round);
    const id = taskId(chapter, round);
    const complete = completedFor(chapter, round) === 1;
    const isSummary = round.id === "r2";
    const defaultLabel = isSummary ? `${chapter.name} · 我的二轮汇总` : `${chapter.name} · 我的电子笔记`;
    const pdfLabel = isSummary ? "查看我的二轮汇总 PDF" : "查看我的电子笔记 PDF";
    const pendingLabel = isSummary ? "二轮汇总 PDF 待上传整理" : "电子笔记 PDF 待归档";
    const guide = isSummary
      ? "上传我的二轮汇总并整理成 PDF 后，看过、记住就勾选。每章一份，按本章 100% 计入二轮，不需要逐项加数。"
      : "查看并记住我的电子笔记后勾选。每章一份，按本章 100% 计入一轮；PDF 归档后从下方按钮直接打开。";
    const pdfLink = data.notePdfFile
      ? `<a class="note-pdf-link" href="${escapeHtml(data.notePdfFile)}" target="_blank" rel="noreferrer">${escapeHtml(data.notePdfLabel || pdfLabel)} <span aria-hidden="true">↗</span></a>`
      : `<span class="note-pdf-link is-pending" aria-disabled="true">${escapeHtml(data.notePdfLabel || pendingLabel)}</span>`;
    return `
      <article class="task-card notes-task check-task ${complete ? "is-complete" : ""}">
        <div class="task-card-head">
          <div>
            <span class="task-kicker">${escapeHtml(round.name)} · 轮次 ${round.weight}% · 本章 ${chapterWeight(chapter)}%</span>
            <h4>${escapeHtml(data.noteLabel || data.summaryLabel || defaultLabel)}</h4>
          </div>
          <label class="check-control">
            <input type="checkbox" data-note-id="${id}" ${complete ? "checked" : ""}>
            <span></span>
            看过并记住
          </label>
        </div>
        <p>${escapeHtml(guide)}</p>
        <div class="task-footer">
          <span class="task-count">${complete ? "1 / 1" : "0 / 1"}</span>
          ${pdfLink}
        </div>
      </article>`;
  }

  function renderQuestionTask(chapter, round) {
    const data = roundData(chapter, round);
    const id = taskId(chapter, round);
    if (!isApplicable(chapter, round)) {
      return `
        <article class="task-card is-not-applicable">
          <div class="task-card-head">
            <div>
              <span class="task-kicker">${escapeHtml(round.name)} · 轮次 ${round.weight}% · 本章 ${chapterWeight(chapter)}%</span>
              <h4>${escapeHtml(round.label)}</h4>
            </div>
            <strong class="task-percent">—</strong>
          </div>
          <p>${escapeHtml(data.note)}</p>
          <div class="task-progress-line">
            <span>本章不参加本轮平均</span>
            <div class="mini-track"><i style="width:0%"></i></div>
          </div>
          <div class="task-footer">
            <div class="task-resources"><span class="resource-missing">无需录入题数</span></div>
            <span class="empty-bank">不适用</span>
          </div>
        </article>`;
    }
    const total = totalFor(chapter, round);
    const completed = completedFor(chapter, round);
    const progress = taskPercent(chapter, round);
    const hasBank = total > 0;
    const manualPercent = manualPercentFor(chapter, round);
    const controls = hasBank
      ? `
        <div class="stepper">
          <button type="button" data-step="-1" data-task-id="${id}" aria-label="减少已掌握题数">−</button>
          <input type="number" min="0" max="${total}" step="1" value="${completed}"
            data-completed-id="${id}" aria-label="${escapeHtml(chapter.name)}${escapeHtml(round.label)}已掌握题数">
          <button type="button" data-step="1" data-task-id="${id}" aria-label="增加已掌握题数">+</button>
        </div>`
      : `
        <div class="percent-editor">
          <input type="range" min="0" max="100" step="5" value="${manualPercent}"
            data-percent-range="${id}" aria-label="${escapeHtml(chapter.name)}${escapeHtml(round.label)}完成百分比">
          <label>
            <input type="number" min="0" max="100" step="1" value="${manualPercent}"
              data-percent-number="${id}" aria-label="${escapeHtml(chapter.name)}${escapeHtml(round.label)}完成百分比数值">
            <span>%</span>
          </label>
        </div>`;

    return `
      <article class="task-card ${hasBank ? "" : "is-manual"}">
        <div class="task-card-head">
          <div>
            <span class="task-kicker">${escapeHtml(round.name)} · 轮次 ${round.weight}% · 本章 ${chapterWeight(chapter)}%</span>
            <h4>${escapeHtml(round.label)}</h4>
          </div>
          <strong class="task-percent">${formatPercent(progress)}</strong>
        </div>
        <p>${escapeHtml(data.note || round.description)}</p>
        <div class="task-progress-line">
          <span>${hasBank ? `已掌握 ${completed} / 题库上限 ${total} ${taskUnit(round)}` : `题目待上传 · 暂按完成度 ${formatPercent(manualPercent)} 估记`}</span>
          <div class="mini-track"><i style="width:${progress}%"></i></div>
        </div>
        <div class="task-footer">
          <div class="task-resources">${round.id === "r3" ? roundThreeFileLinks(data) : resourceLinks(data, chapter, round)}</div>
          ${controls}
        </div>
      </article>`;
  }

  function renderChapters() {
    const grid = document.getElementById("chapterGrid");
    grid.innerHTML = chapters.map((chapter, index) => {
      if (!isIncluded(chapter)) {
        return `
          <details class="chapter-card is-exam-exempt">
            <summary>
              <span class="chapter-number">${String(index + 1).padStart(2, "0")}</span>
              <div class="chapter-heading">
                <span>${escapeHtml(chapter.number)}</span>
                <h3>${escapeHtml(chapter.name)}</h3>
                <p>${escapeHtml(chapter.scope)}</p>
              </div>
              <div class="chapter-summary-progress">
                <strong>不考</strong>
                <span>权重 0% · 不计入总体进度</span>
              </div>
              <span class="accordion-icon" aria-hidden="true"></span>
            </summary>
            <div class="chapter-card-body">
              <div class="focus-tags">
                ${chapter.focus.map(item => `<span>${escapeHtml(item)}</span>`).join("")}
              </div>
              <div class="exempt-callout">
                <strong>这一章不进入任何一轮</strong>
                <p>保留章节位置供识别目录；一轮、二轮、三轮、四轮均不统计，也不会成为“下一步建议”。</p>
              </div>
            </div>
          </details>`;
      }
      const progress = chapterProgress(chapter);
      const roundCards = rounds.map(round => (
        isCheckRound(round)
          ? renderCheckTask(chapter, round)
          : renderQuestionTask(chapter, round)
      )).join("");
      return `
        <details class="chapter-card" ${index === 0 ? "open" : ""}>
          <summary>
            <span class="chapter-number">${String(index + 1).padStart(2, "0")}</span>
            <div class="chapter-heading">
              <span>${escapeHtml(chapter.number)}</span>
              <h3>${escapeHtml(chapter.name)}</h3>
              <p>${escapeHtml(chapter.scope)}</p>
            </div>
            <div class="chapter-summary-progress">
              <span class="chapter-weight-label">章节权重 ${chapterWeight(chapter)}%</span>
              <strong>${formatPercent(progress)}</strong>
              <div class="mini-track"><i style="width:${progress}%"></i></div>
            </div>
            <span class="accordion-icon" aria-hidden="true"></span>
          </summary>
          <div class="chapter-card-body">
            <div class="focus-tags">
              ${chapter.focus.map(item => `<span>${escapeHtml(item)}</span>`).join("")}
            </div>
            <div class="task-grid">${roundCards}</div>
          </div>
        </details>`;
    }).join("");
  }

  function renderBankTable() {
    const body = document.getElementById("bankTableBody");
    const questionRounds = rounds.filter(round => !isCheckRound(round));
    body.innerHTML = chapters.map(chapter => {
      if (!isIncluded(chapter)) {
        return `
          <tr class="is-excluded">
            <td><strong>${escapeHtml(chapter.number)}</strong><span class="bank-chapter-name">${escapeHtml(chapter.name)}</span></td>
            <td class="not-applicable-cell" colspan="${questionRounds.length}"><span>不考，无需登记题库</span></td>
          </tr>`;
      }
      const cells = questionRounds.map(round => {
        const id = taskId(chapter, round);
        if (!isApplicable(chapter, round)) {
          return `<td class="not-applicable-cell"><span>本轮不适用</span></td>`;
        }
        const total = totalFor(chapter, round);
        const completed = completedFor(chapter, round);
        return `
          <td>
            <span class="bank-limit">${total > 0 ? `上限 ${total} ${taskUnit(round)}` : "题目待上传"}</span>
            <small>${total > 0 ? `已掌握 ${completed}` : `暂按 ${formatPercent(manualPercentFor(chapter, round))} 估记`}</small>
          </td>`;
      }).join("");
      return `
        <tr>
          <td><strong>${escapeHtml(chapter.number)}</strong><span class="bank-chapter-name">${escapeHtml(chapter.name)}</span></td>
          ${cells}
        </tr>`;
    }).join("");

    const total = rounds
      .filter(round => !isCheckRound(round))
      .reduce((sum, round) => sum + roundStats(round).total, 0);
    document.getElementById("bankSummary").textContent = `当前已登记重点题库：${total} 题`;
  }

  function renderResources() {
    const questionRounds = rounds.filter(round => !isCheckRound(round));
    const grid = document.getElementById("resourceGrid");
    grid.innerHTML = includedChapters.map(chapter => {
      const rows = questionRounds.map(round => {
        const data = roundData(chapter, round);
        const total = totalFor(chapter, round);
        if (!isApplicable(chapter, round)) {
          return `
            <div class="resource-row is-not-applicable">
              <div>
                <strong>${escapeHtml(round.name)} · ${escapeHtml(round.label)}</strong>
                <span>本轮不适用</span>
              </div>
              <div class="resource-actions"><span class="resource-missing">无需归档</span></div>
            </div>`;
        }
        return `
          <div class="resource-row">
            <div>
              <strong>${escapeHtml(round.name)} · ${escapeHtml(round.label)}</strong>
              <span>${total > 0 ? `${total} ${taskUnit(round)}` : `按 ${formatPercent(manualPercentFor(chapter, round))} 记录`}</span>
            </div>
            <div class="resource-actions">${round.id === "r3" ? roundThreeFileLinks(data) : resourceLinks(data, chapter, round)}</div>
          </div>`;
      }).join("");
      return `
        <article class="card resource-card">
          <div class="resource-card-title">
            <span>${escapeHtml(chapter.number.slice(0, 2))}</span>
            <h3>${escapeHtml(chapter.name)}</h3>
          </div>
          ${rows}
        </article>`;
    }).join("");
  }

  function renderGuide() {
    const guide = document.getElementById("roundGuide");
    guide.innerHTML = rounds.map(round => `
      <article class="card guide-card">
        <div class="guide-weight">${round.weight}%</div>
        <div>
          <span>${escapeHtml(round.name)}</span>
          <h3>${escapeHtml(round.label)}</h3>
          <p>${escapeHtml(round.description)}</p>
          <small>${escapeHtml(round.source)}</small>
        </div>
      </article>`).join("");
    const weightGuide = document.getElementById("chapterWeightGuide");
    if (weightGuide) {
      weightGuide.innerHTML = includedChapters.map(chapter => `
        <div class="chapter-weight-chip">
          <span>${escapeHtml(chapter.number)}</span>
          <strong>${escapeHtml(chapter.name)}</strong>
          <b>${chapterWeight(chapter)}%</b>
        </div>`).join("");
    }
  }

  function studyLinks(item) {
    const links = [];
    if (item.noteFile) {
      links.push(`<a class="study-link" href="${escapeHtml(item.noteFile)}" target="_blank" rel="noreferrer">打开详细解析</a>`);
    }
    if (item.pdfFile) {
      links.push(`<a class="study-link" href="${escapeHtml(item.pdfFile)}" target="_blank" rel="noreferrer">打开题册 / PDF</a>`);
    }
    if (item.texFile && item.texFile !== item.pdfFile) {
      links.push(`<a class="study-link secondary" href="${escapeHtml(item.texFile)}" target="_blank" rel="noreferrer">扩展资料</a>`);
    }
    return links.join("");
  }

  function renderStudyNotes(chapter, index) {
    return `
      <article class="study-chapter-card" id="study-${chapter.id}">
        <div class="study-chapter-head">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <div>
            <p>${escapeHtml(chapter.number)}</p>
            <h3>${escapeHtml(chapter.name)}</h3>
            <small>${escapeHtml(chapter.scope)}</small>
          </div>
        </div>
        <div class="formula-grid">
          ${chapter.formulas.map(formula => `
            <div class="formula-chip">
              <span>${escapeHtml(formula.name)}</span>
              <strong>${escapeHtml(formula.expr)}</strong>
              <small>${escapeHtml(formula.note)}</small>
            </div>`).join("")}
        </div>
        <div class="note-grid">
          ${chapter.notes.map(note => `
            <section class="note-block">
              <h4>${escapeHtml(note.title)}</h4>
              <ul>${note.points.map(point => `<li>${escapeHtml(point)}</li>`).join("")}</ul>
            </section>`).join("")}
        </div>
      </article>`;
  }

  function renderStudyMethods(chapter, index) {
    return `
      <article class="study-chapter-card" id="method-${chapter.id}">
        <div class="study-chapter-head">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <div>
            <p>${escapeHtml(chapter.number)}</p>
            <h3>${escapeHtml(chapter.name)} · 重点考法</h3>
            <small>先识别触发信号，再按固定动作走完。</small>
          </div>
        </div>
        <div class="method-list">
          ${chapter.methods.map((method, methodIndex) => `
            <details class="method-card" ${methodIndex === 0 ? "open" : ""}>
              <summary>
                <span>${escapeHtml(method.trigger)}</span>
                <strong>${escapeHtml(method.title)}</strong>
              </summary>
              <ol>${method.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
              <p><b>易错边界</b>${escapeHtml(method.pitfall)}</p>
            </details>`).join("")}
        </div>
      </article>`;
  }

  function renderProblemCards(chapter, index, mode) {
    const items = mode === "highlighted" ? chapter.highlighted : chapter.keyProblems;
    const roundId = mode === "highlighted" ? "r4" : "r3";
    const round = rounds.find(item => item.id === roundId);
    const total = totalFor(chapter, round);
    const completed = completedFor(chapter, round);
    const emptyState = `
      <div class="study-empty">
        <strong>题目已清空</strong>
        <p>当前章节暂不展示题目卡片。你发来题目并确认轮次后，会按章节归档并同步题量上限。</p>
      </div>`;
    return `
      <article class="study-chapter-card" id="${mode}-${chapter.id}">
        <div class="study-chapter-head">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <div>
            <p>${escapeHtml(chapter.number)} · ${escapeHtml(round.name)}</p>
            <h3>${escapeHtml(chapter.name)} · ${mode === "highlighted" ? "勾画重点题" : "课本重点题"}</h3>
            <small>${total > 0 ? `${completed} / ${total} 已完成` : "题库待自行补充 · 当前按完成百分比记录"}</small>
          </div>
        </div>
        <div class="problem-stack">
          ${total > 0 ? items.map((problem, problemIndex) => `
            <details class="problem-card" ${problemIndex === 0 ? "open" : ""}>
              <summary>
                <span class="problem-index">${String(problemIndex + 1).padStart(2, "0")}</span>
                <div>
                  <p>${escapeHtml(problem.type)}</p>
                  <strong>${escapeHtml(problem.title)}</strong>
                </div>
              </summary>
              <div class="problem-body">
                <p><b>解题入口</b>${escapeHtml(problem.gist)}</p>
                <p><b>自检点</b>${escapeHtml(problem.check)}</p>
                <div class="study-links">${studyLinks(problem)}</div>
              </div>
            </details>`).join("") : emptyState}
        </div>
      </article>`;
  }

  function renderStudy() {
    const grid = document.getElementById("studyGrid");
    if (!grid) return;
    if (studyMode === "notes") {
      grid.innerHTML = includedChapters.map(renderStudyNotes).join("");
    } else if (studyMode === "methods") {
      grid.innerHTML = includedChapters.map(renderStudyMethods).join("");
    } else {
      grid.innerHTML = includedChapters.map((chapter, index) => renderProblemCards(chapter, index, studyMode)).join("");
    }
    document.querySelectorAll("[data-study-mode]").forEach(button => {
      button.classList.toggle("is-active", button.dataset.studyMode === studyMode);
      button.setAttribute("aria-pressed", String(button.dataset.studyMode === studyMode));
    });
  }

  function findNextTask() {
    const chapterOrder = includedChapters
      .map((chapter, index) => {
        const progress = chapterProgress(chapter);
        return {
          chapter,
          index,
          progress,
          impact: (100 - progress) * chapterWeight(chapter)
        };
      })
      .filter(item => item.progress < 99.999)
      .sort((a, b) => b.impact - a.impact || a.index - b.index);

    if (chapterOrder.length) {
      const target = chapterOrder[0].chapter;
      const round = rounds.find(item => isApplicable(target, item) && taskPercent(target, item) < 99.999) || rounds[0];
      return {
        chapter: target,
        round,
        message: isCheckRound(round)
          ? round.id === "r2"
            ? "查看并记住本章的二轮汇总 PDF 后，直接打勾计入二轮。"
            : "查看并记住本章的电子笔记 PDF 后，直接打勾计入一轮。"
          : totalFor(target, round) <= 0 && manualPercentFor(target, round) > 0
            ? `本轮当前按 ${formatPercent(manualPercentFor(target, round))} 记录；登记真实题库后会改为逐题计算。`
          : totalFor(target, round) <= 0
            ? "该轮还没有登记题数，可先按完成百分比记录，或在题库中心补齐真实题数。"
            : `继续完成本章“${round.label}”，剩余 ${totalFor(target, round) - completedFor(target, round)} ${taskUnit(round)}。`
      };
    }

    return {
      chapter: includedChapters[0],
      round: rounds[0],
      message: `${includedChapters.length} 个计分章节的四轮均已标记完成，进入公式回顾、限时整卷与错题二刷。`
    };
  }

  function renderNextAction() {
    const next = findNextTask();
    document.getElementById("nextChapter").textContent = `${next.chapter.number} · ${next.chapter.name}`;
    document.getElementById("nextAction").textContent = next.message;
  }

  function renderAll() {
    if (!state) return;
    renderCountdown();
    renderHeaderMetrics();
    renderOverall();
    renderRoundOverview();
    renderMatrix();
    renderChapters();
    renderGuide();
    renderNextAction();
  }

  function activateTab(tabId) {
    const tab = document.getElementById(tabId);
    if (!tab) return;
    document.querySelectorAll('[role="tab"]').forEach(button => {
      button.setAttribute("aria-selected", String(button === tab));
    });
    document.querySelectorAll('[role="tabpanel"]').forEach(panel => {
      panel.hidden = panel.id !== tab.getAttribute("aria-controls");
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("change", event => {
    const noteInput = event.target.closest("[data-note-id]");
    if (noteInput) {
      state.values[noteInput.dataset.noteId] = noteInput.checked ? 1 : 0;
      saveState({ immediate: true });
      return;
    }

    const percentInput = event.target.closest("[data-percent-range], [data-percent-number]");
    if (percentInput) {
      const id = percentInput.dataset.percentRange || percentInput.dataset.percentNumber;
      state.percents[id] = clamp(percentInput.value, 0, 100);
      saveState({ immediate: true });
      return;
    }

    const completedInput = event.target.closest("[data-completed-id]");
    if (completedInput) {
      const id = completedInput.dataset.completedId;
      const [chapterId, roundId] = id.split("-");
      const chapter = chapters.find(item => item.id === chapterId);
      const round = rounds.find(item => item.id === roundId);
      state.values[id] = clamp(completedInput.value, 0, totalFor(chapter, round));
      saveState({ immediate: true });
      return;
    }

  });

  document.addEventListener("click", event => {
    const stepButton = event.target.closest("[data-step]");
    if (stepButton) {
      const id = stepButton.dataset.taskId;
      const [chapterId, roundId] = id.split("-");
      const chapter = chapters.find(item => item.id === chapterId);
      const round = rounds.find(item => item.id === roundId);
      const step = Number(stepButton.dataset.step);
      state.values[id] = clamp((Number(state.values[id]) || 0) + step, 0, totalFor(chapter, round));
      saveState({ immediate: true });
      return;
    }

    const tab = event.target.closest('[role="tab"]');
    if (tab) {
      activateTab(tab.id);
      return;
    }

    const goTab = event.target.closest("[data-go-tab]");
    if (goTab) activateTab(goTab.dataset.goTab);
  });

  document.getElementById("examDateInput").addEventListener("change", event => {
    state.examDate = event.target.value;
    saveState({ immediate: true, announce: true });
  });

  document.getElementById("accountForm").addEventListener("submit", event => {
    event.preventDefault();
    createOrOpenAccount(document.getElementById("studentIdInput").value);
  });

  document.getElementById("editNicknameBtn").addEventListener("click", openNicknameDialog);
  document.getElementById("cancelNicknameBtn").addEventListener("click", closeNicknameDialog);
  document.getElementById("logoutBtn").addEventListener("click", () => showAccountGate());

  document.getElementById("nicknameForm").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("nicknameInput");
    const nickname = input.value.trim();
    if (!nickname) {
      document.getElementById("nicknameError").textContent = "昵称不能为空。";
      return;
    }
    if (Array.from(nickname).length > 20) {
      document.getElementById("nicknameError").textContent = "昵称不能超过 20 个字符。";
      return;
    }
    if (!accounts[activeStudentId]) return;
    accounts[activeStudentId].nickname = nickname;
    saveAccounts();
    closeNicknameDialog();
    renderActiveAccount();
    showToast("昵称已更新");
  });

  document.getElementById("nicknameModal").addEventListener("click", event => {
    if (event.target === event.currentTarget) closeNicknameDialog();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !document.getElementById("nicknameModal").hidden) {
      closeNicknameDialog();
    }
  });

  document.getElementById("exportBtn").addEventListener("click", () => {
    if (!activeStudentId || !state) return;
    const account = accounts[activeStudentId];
    const payload = {
      app: "工程力学期末复习进度",
      exportedAt: new Date().toISOString(),
      account: {
        studentId: account.studentId,
        nickname: account.nickname
      },
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `工程力学复习进度_${activeStudentId}_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("进度备份已导出");
  });

  document.getElementById("importFile").addEventListener("change", async event => {
    const file = event.target.files?.[0];
    if (!file || !activeStudentId) return;
    try {
      const parsed = JSON.parse(await file.text());
      const imported = parsed.state || parsed;
      if ((Number(imported.version) || 1) !== PROGRESS_VERSION) {
        showToast("这是旧版八模块备份；已保留原文件，但不会自动套入十五章进度");
        return;
      }
      const fallback = defaultState();
      state = {
        version: PROGRESS_VERSION,
        values: { ...fallback.values, ...(imported.values || {}) },
        totals: imported.totals && typeof imported.totals === "object" ? { ...imported.totals } : {},
        percents: imported.percents && typeof imported.percents === "object" ? { ...imported.percents } : {},
        examDate: typeof imported.examDate === "string" && imported.examDate ? imported.examDate : fallback.examDate,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(progressStorageKey(activeStudentId), JSON.stringify(state));
      renderAll();
      showToast("备份已导入");
    } catch {
      showToast("导入失败：不是有效的进度备份");
    } finally {
      event.target.value = "";
    }
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!activeStudentId || !state) return;
    const nickname = accounts[activeStudentId]?.nickname || "当前学号";
    if (!window.confirm(`确定清空“${nickname}”的全部复习进度、笔记状态、完成百分比和自定义题数吗？建议先导出备份。`)) return;
    state = defaultState();
    localStorage.setItem(progressStorageKey(activeStudentId), JSON.stringify(state));
    renderAll();
    showToast("全部进度已清空");
  });

  bootAccountSystem();
})();
