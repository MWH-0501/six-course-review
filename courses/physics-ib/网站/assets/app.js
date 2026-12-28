(() => {
  "use strict";

  const content = window.PHYSICS_IB_CONTENT;
  const ACCOUNTS_KEY = "physics-ib-review-accounts-v1";
  const ACTIVE_STUDENT_KEY = "physics-ib-review-active-student-v1";
  const DEFAULT_EXAM_DATE = "2027-01-11";

  if (!content || !Array.isArray(content.chapters) || !Array.isArray(content.rounds)) {
    document.body.innerHTML = "<p style='padding:40px;font-family:sans-serif'>题库配置未加载，请确认 content.js 与 index.html 位于同一目录。</p>";
    return;
  }

  const rounds = content.rounds;
  const chapters = content.chapters;

  let accounts = loadAccounts();
  let activeStudentId = "";
  let state = null;
  let saveTimer = null;

  function progressStorageKey(studentId) {
    return `physics-ib-review-progress-v1-${studentId}`;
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
    return `大物同学 ${studentId.slice(-4)}`;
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
    document.getElementById("accountAvatar").textContent = Array.from(account.nickname)[0] || "物";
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
      roundsFor(chapter).forEach(round => {
        values[`${chapter.id}-${round.id}`] = 0;
      });
      noteUnitsFor(chapter).forEach(unit => {
        values[noteUnitTaskId(chapter, unit.id)] = 0;
      });
    });
    return {
      version: 3,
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
      const sourceValues = parsed.values && typeof parsed.values === "object" ? parsed.values : {};
      const values = { ...fallback.values, ...sourceValues };
      migrateLegacyNoteValues(values, sourceValues, Number(parsed.version) || 1);
      return {
        version: 3,
        values,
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

  function noteUnitsFor(chapter) {
    const units = chapter.tasks?.r1?.units;
    return Array.isArray(units) ? units : [];
  }

  function noteUnitTaskId(chapter, unitId) {
    return `${chapter.id}-r1-${unitId}`;
  }

  function migrateLegacyNoteValues(values, sourceValues, sourceVersion = 1) {
    chapters.forEach(chapter => {
      const units = noteUnitsFor(chapter);
      if (!units.length) {
        if (sourceVersion < 3) {
          const legacyIds = roundData(chapter, rounds[0]).legacyUnitIds || [];
          const allLegacyCompleted = legacyIds.length > 0 && legacyIds.every(id => (
            Number(sourceValues[noteUnitTaskId(chapter, id)]) === 1
          ));
          if (allLegacyCompleted) values[`${chapter.id}-r1`] = 1;
        }
        return;
      }
      const unitKeys = units.map(unit => noteUnitTaskId(chapter, unit.id));
      const hasUnitValues = unitKeys.some(key => (
        Object.prototype.hasOwnProperty.call(sourceValues, key)
      ));
      if (!hasUnitValues && Number(sourceValues[`${chapter.id}-r1`]) === 1) {
        unitKeys.forEach(key => {
          values[key] = 1;
        });
      }
    });
  }

  function roundData(chapter, round) {
    return chapter.tasks?.[round.id] || {};
  }

  function taskLabel(chapter, round) {
    return roundData(chapter, round).label || round.label;
  }

  function isNotesRound(round) {
    return round.id === "r1";
  }

  function isApplicable(chapter, round) {
    return roundData(chapter, round).applicable !== false;
  }

  function roundsFor(chapter) {
    return rounds.filter(round => isApplicable(chapter, round));
  }

  function totalWeightFor(chapter) {
    return roundsFor(chapter).reduce((sum, round) => sum + round.weight, 0);
  }

  function taskKicker(chapter, round) {
    const share = round.weight * 100 / totalWeightFor(chapter);
    return escapeHtml(round.name) + " · 占本部分 " + Number(share.toFixed(2)) + "%";
  }

function paperStats(chapter,round){
 const counts=roundData(chapter,round).paper
 if(!counts)return null
 let points=0,max=0,done=0
 const groups=counts.map((n,g)=>{
  const score=[3,5,10][g],name=['选择题','填空题','大题'][g]
  const numbers=Array.isArray(n)?n:Array.from({length:n},(_,i)=>i+1)
  max+=numbers.length*score
  const items=numbers.map(number=>{
   const key=taskId(chapter,round)+'-pdf-'+g+'-'+number
   const checked=state.values[key]===1
   if(checked){points+=score;done++}
   return {key,checked,number}
  })
  return {items,name,score}
 })
 return {groups,done,points,max}
}
function paperControls(paper,id){
 const old=state.percents[id] ?? (state.totals[id]>0 ? 100*(state.values[id]||0)/state.totals[id]:0)
 return '<p>加权进度 · '+paper.points+' / '+paper.max+' 分'+(old>0?'（原手填 '+formatPercent(old)+'，仅供参考）':'')+'</p>'+paper.groups.map(({items,name,score})=>
 '<div style="margin:12px 0"><strong>'+name+' · '+items.filter(x=>x.checked).length+'/'+items.length+' 题 · 每题 '+score+' 分</strong><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(52px,1fr));gap:5px;margin-top:6px">'+items.map(({key,checked,number})=>
 '<label style="display:flex;align-items:center;justify-content:center;gap:4px;cursor:pointer;padding:8px 0;border-radius:7px;background:'+(checked?'#c9efdd':'#f1f4f7')+';color:#183d38"><input type="checkbox" style="width:16px;height:16px;accent-color:#13785e" data-paper="'+key+'" aria-label="'+name+'第'+number+'题" '+(checked?'checked':'')+'>'+number+'</label>').join('')+'</div></div>').join('')
}
  function totalFor(chapter, round) {
    if(round.id==="r2") return roundData(chapter,round).homeworkSections.length;
    if(roundData(chapter,round).paper)return roundData(chapter,round).total;
    const id = taskId(chapter, round);
    if (isNotesRound(round)) {
      const unitCount = noteUnitsFor(chapter).length;
      if (unitCount > 0) return unitCount;
      return roundData(chapter, round).singleCheck ? 1 : 0;
    }
    if (Object.prototype.hasOwnProperty.call(state.totals, id)) {
      return Math.max(0, Math.floor(Number(state.totals[id]) || 0));
    }
    return Math.max(0, Math.floor(Number(roundData(chapter, round).total) || 0));
  }

  function completedFor(chapter, round) {
    if(round.id==="r2") return roundData(chapter,round).homeworkSections.filter(s=>state.values[taskId(chapter,round)+"-section-"+s.split(" ")[0]]===1).length;
    const paper=paperStats(chapter,round); if(paper)return paper.done;
    const id = taskId(chapter, round);
    const total = totalFor(chapter, round);
    if (total <= 0) return 0;
    if (isNotesRound(round)) {
      if (!noteUnitsFor(chapter).length) {
        return clamp(state.values[id] || 0, 0, total);
      }
      return noteUnitsFor(chapter).reduce((sum, unit) => (
        sum + (Number(state.values[noteUnitTaskId(chapter, unit.id)]) === 1 ? 1 : 0)
      ), 0);
    }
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
    const paper=paperStats(chapter,round); if(paper)return paper.points/paper.max*100;
    if (!isApplicable(chapter, round)) return 0;
    const total = totalFor(chapter, round);
    if (total <= 0) return manualPercentFor(chapter, round);
    return completedFor(chapter, round) / total * 100;
  }

  function average(values) {
    return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
  }

  function roundProgress(round) {
    return average(
      chapters
        .filter(chapter => isApplicable(chapter, round))
        .map(chapter => taskPercent(chapter, round))
    );
  }

  function chapterProgress(chapter) {
    const applicableWeight = totalWeightFor(chapter);
    if (applicableWeight <= 0) return 0;
    const weighted = roundsFor(chapter).reduce(
      (sum, round) => sum + taskPercent(chapter, round) * round.weight,
      0
    );
    return weighted / applicableWeight;
  }

  function overallProgress() {
    return rounds.reduce((sum, round) => sum + roundProgress(round) * round.weight / 100, 0);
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
      .filter(round => !isNotesRound(round) && round.id!=="r2")
      .reduce((sum, round) => sum + roundStats(round).total, 0);
    const solvedQuestions = rounds
      .filter(round => !isNotesRound(round) && round.id!=="r2")
      .reduce((sum, round) => sum + roundStats(round).solved, 0);
    const noteTotal = chapters.reduce((sum, chapter) => sum + totalFor(chapter, rounds[0]), 0);
    const noteCompleted = chapters.reduce((sum, chapter) => sum + completedFor(chapter, rounds[0]), 0);
    const overall = overallProgress();

    document.getElementById("heroOverall").textContent = formatPercent(overall);
    document.getElementById("heroSolved").textContent = solvedQuestions;
    document.getElementById("heroQuestionTotal").textContent = totalQuestions;
    document.getElementById("heroNotes").textContent = `${noteCompleted} / ${noteTotal}`;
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
    let message = "从静电学笔记整理开始";
    let detail = "先完成各部分的笔记闭环；题库没有确认真实题数时，可直接按完成百分比记录。";

    if (rounded >= 90) {
      status = "冲刺收口";
      message = "进入最后查漏补缺";
      detail = "优先回看仍未满的部分和轮次，保持公式推导与限时计算手感。";
    } else if (rounded >= 70) {
      status = "主体成型";
      message = "多数复习闭环已经形成";
      detail = "把最低完成度的部分排在前面，避免任何一部分长期空白。";
    } else if (rounded >= 40) {
      status = "刷题推进";
      message = "复习已经进入主推进阶段";
      detail = "保持每部分至少一个轮次在推进，优先补齐缺口最大的部分。";
    } else if (rounded > 0) {
      status = "已经起步";
      message = "先把静电学完整闭环";
      detail = "下一项优先完成仍为空白的轮次，不要同时铺开过多部分。";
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
      const countText = round.id==="r2" ? `${stats.solved} / ${stats.total} 节` : isNotesRound(round)
        ? `${stats.solved} / ${stats.total} 项 · ${chapters.filter(chapter => taskPercent(chapter, round) === 100).length} / ${chapters.length} 部分`
        : stats.total > 0
          ? `${stats.solved} / ${stats.total} 题${stats.percentTasks ? ` · ${stats.percentTasks} 部分按百分比` : ""}`
          : `${stats.percentTasks} 部分按完成百分比`;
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
            <strong>${round.weight.toFixed(2)}%</strong>
            <span>贡献 ${contribution.toFixed(1)}%</span>
          </div>
        </div>`;
    }).join("");
  }

  function renderMatrix() {
    const body = document.getElementById("chapterMatrix");
    body.innerHTML = chapters.map(chapter => {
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
    if (data.pdfFile) {
      links.push(`<a class="resource-link" href="${escapeHtml(data.pdfFile)}" target="_blank" rel="noreferrer">PDF</a>`);
    }
    if (data.texFile) {
      links.push(`<a class="resource-link" href="${escapeHtml(data.texFile)}" target="_blank" rel="noreferrer">TeX</a>`);
    }
    if (!links.length) {
      return `<span class="resource-missing">题册或资料待归档</span>`;
    }
    return links.join("");
  }

  function renderNotesTask(chapter, round) {
    const data = roundData(chapter, round);
    const units = noteUnitsFor(chapter);
    const total = totalFor(chapter, round);
    const completed = completedFor(chapter, round);
    const progress = taskPercent(chapter, round);
    const complete = total > 0 && completed === total;
    const noteLink = data.noteFile
      ? `<a class="resource-link" href="${escapeHtml(data.noteFile)}" target="_blank" rel="noreferrer">${data.singleCheck ? "打开笔记 PDF" : "打开笔记"}</a>`
      : `<span class="resource-missing">笔记文件待归档</span>`;
    if (!units.length) {
      const id = taskId(chapter, round);
      return `
        <article class="task-card notes-task single-note-task ${complete ? "is-complete" : ""}">
          <div class="task-card-head">
            <div>
              <span class="task-kicker">${taskKicker(chapter, round)}</span>
              <h4>${escapeHtml(data.noteLabel || `${chapter.name}笔记整理`)}</h4>
            </div>
            <label class="check-control">
              <input type="checkbox" data-note-id="${id}" ${complete ? "checked" : ""}>
              <span></span>
              已完成
            </label>
          </div>
          <p>本部分内容较少，整理并回顾完这份核心笔记后直接勾选，按本部分 100% 计入一轮。</p>
          <div class="note-progress-line">
            <div class="mini-track"><i style="width:${progress}%"></i></div>
            <span>${completed} / ${total} 项</span>
          </div>
          <div class="task-footer">
            <span class="task-count">${complete ? "本部分笔记已完成" : "完成整份笔记后打卡"}</span>
            ${noteLink}
          </div>
        </article>`;
    }
    const unitRows = units.map(unit => {
      const unitId = noteUnitTaskId(chapter, unit.id);
      const checked = Number(state.values[unitId]) === 1;
      return `
        <label class="note-unit-row ${checked ? "is-complete" : ""}">
          <input type="checkbox" data-note-id="${unitId}" ${checked ? "checked" : ""}>
          <span class="note-unit-check" aria-hidden="true"></span>
          <span class="note-unit-id">${escapeHtml(unit.id)}</span>
          <span class="note-unit-label">${escapeHtml(unit.label)}</span>
        </label>`;
    }).join("");
    return `
      <article class="task-card notes-task ${complete ? "is-complete" : ""}">
        <div class="task-card-head">
          <div>
            <span class="task-kicker">${taskKicker(chapter, round)}</span>
            <h4>${escapeHtml(data.noteLabel || `${chapter.name}手写笔记`)}</h4>
          </div>
          <strong class="task-percent">${formatPercent(progress)}</strong>
        </div>
        <p>${escapeHtml(content.rounds[0].source)}。每整理完一个小节就勾选一次，本部分进度按已完成小节数计算。</p>
        <div class="note-progress-line">
          <div class="mini-track"><i style="width:${progress}%"></i></div>
          <span>${completed} / ${total} 小节</span>
        </div>
        <div class="note-unit-list">${unitRows}</div>
        <div class="task-footer">
          <span class="task-count">${complete ? "本部分笔记已完成" : `还剩 ${total - completed} 小节`}</span>
          ${noteLink}
        </div>
      </article>`;
  }

  function renderQuestionTask(chapter, round) {
    const data = roundData(chapter, round);
    const id = taskId(chapter, round);
    const total = totalFor(chapter, round);
    const completed = completedFor(chapter, round);
    const progress = taskPercent(chapter, round);
    const hasBank = total > 0;
    const manualPercent = manualPercentFor(chapter, round);
    const paper=paperStats(chapter,round);
    let homework="";
    if(data.homeworkSections){
    const unitRows = data.homeworkSections.map(section => {
      const [num,label]=section.split(" ");
      const unitId = id+"-section-"+num;
      const checked = Number(state.values[unitId]) === 1;
      return `
        <label class="note-unit-row ${checked ? "is-complete" : ""}">
          <input type="checkbox" data-paper="${unitId}" ${checked ? "checked" : ""}>
          <span class="note-unit-check" aria-hidden="true"></span>
          <span class="note-unit-id">${num}</span>
          <span class="note-unit-label">${escapeHtml(label)}</span>
        </label>`;
    }).join("");
    const old=state.percents[id] ?? (state.totals[id]>0 ? 100*(state.values[id]||0)/state.totals[id]:0);
    homework='<div class="note-unit-list" style="grid-template-columns:1fr">'+unitRows+'</div>'+(old>0?'<small>原手填进度 '+formatPercent(old)+'（仅供参考）</small>':"");
    }
    const controls = data.homeworkSections || paper ? "" : hasBank
      ? `
        <div class="stepper">
          <button type="button" data-step="-1" data-task-id="${id}" aria-label="减少已完成题数">−</button>
          <input type="number" min="0" max="${total}" step="1" value="${completed}"
            data-completed-id="${id}" aria-label="${escapeHtml(chapter.name)}${escapeHtml(round.label)}已完成题数">
          <button type="button" data-step="1" data-task-id="${id}" aria-label="增加已完成题数">+</button>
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
            <span class="task-kicker">${taskKicker(chapter, round)}</span>
            <h4>${escapeHtml(taskLabel(chapter, round))}</h4>
          </div>
          <strong class="task-percent">${formatPercent(progress)}</strong>
        </div>
        <p>${escapeHtml(data.note || round.description)}</p>
        <div class="task-progress-line">
          <span>${data.homeworkSections ? `${completed} / ${total} 节` : hasBank ? `${completed} / ${total} 题` : `按完成度记录 · ${formatPercent(manualPercent)}`}</span>
          <div class="mini-track"><i style="width:${progress}%"></i></div>
        </div>
        <div class="task-footer">
          <div class="task-resources">${resourceLinks(data, chapter, round)}</div>
          ${controls}
        </div>
        ${homework}
        ${paper ? paperControls(paper,id) : ""}
      </article>`;
  }

  function renderChapters() {
    const grid = document.getElementById("chapterGrid");
    grid.innerHTML = chapters.map((chapter, index) => {
      const progress = chapterProgress(chapter);
      const chapterRounds = roundsFor(chapter);
      const roundCards = chapterRounds.map(round => (
        isNotesRound(round)
          ? renderNotesTask(chapter, round)
          : renderQuestionTask(chapter, round)
      )).join("");
      return `
        <details class="chapter-card" ${index === 0 ? "open" : ""}>
          <summary>
            <span class="chapter-number">${String(index + 1).padStart(2, "0")}</span>
            <div class="chapter-heading">
              <span>${escapeHtml(chapter.number)} · 共 ${chapterRounds.length} 轮</span>
              <h3>${escapeHtml(chapter.name)}</h3>
              <p>${escapeHtml(chapter.scope)}</p>
            </div>
            <div class="chapter-summary-progress">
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
    const questionRounds = rounds.filter(round => !isNotesRound(round));
    body.innerHTML = chapters.map(chapter => {
      const cells = questionRounds.map(round => {
        const id = taskId(chapter, round);
        if (!isApplicable(chapter, round)) {
          return `<td>—</td>`;
        }
        const total = totalFor(chapter, round);
        const completed = completedFor(chapter, round);
        if(round.id==="r2")return `<td>${completed} / ${total} 节</td>`;
        if(roundData(chapter,round).paper)return `<td>${completed} / ${total} 题<br>加权 ${formatPercent(taskPercent(chapter,round))}</td>`;
        return `
          <td>
            <label class="total-editor">
              <input type="number" min="0" step="1" value="${total}"
                data-total-id="${id}" aria-label="${escapeHtml(chapter.name)}${escapeHtml(round.label)}题库总数">
              <span>题</span>
            </label>
            <small>${total > 0 ? `已完成 ${completed}` : `按 ${formatPercent(manualPercentFor(chapter, round))} 记录`}</small>
          </td>`;
      }).join("");
      return `
        <tr>
          <td><strong>${escapeHtml(chapter.number)}</strong><span class="bank-chapter-name">${escapeHtml(chapter.name)}</span></td>
          ${cells}
        </tr>`;
    }).join("");

    const total = rounds
      .filter(round => !isNotesRound(round) && round.id!=="r2")
      .reduce((sum, round) => sum + roundStats(round).total, 0);
    document.getElementById("bankSummary").textContent = `当前已登记题库：${total} 题`;
  }

  function renderResources() {
    const grid = document.getElementById("resourceGrid");
    grid.innerHTML = chapters.map(chapter => {
      const questionRounds = roundsFor(chapter).filter(round => !isNotesRound(round));
      const rows = questionRounds.map(round => {
        const data = roundData(chapter, round);
        const total = totalFor(chapter, round);
        return `
          <div class="resource-row">
            <div>
              <strong>${escapeHtml(round.name)} · ${escapeHtml(taskLabel(chapter, round))}</strong>
              <span>${round.id==="r2" ? `${total} 节` : total > 0 ? `${total} 题` : `按 ${formatPercent(manualPercentFor(chapter, round))} 记录`}</span>
            </div>
            <div class="resource-actions">${resourceLinks(data, chapter, round)}</div>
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
        <div class="guide-weight">${round.weight.toFixed(2)}%</div>
        <div>
          <span>${escapeHtml(round.name)}</span>
          <h3>${escapeHtml(round.label)}</h3>
          <p>${escapeHtml(round.description)}</p>
          <small>${escapeHtml(round.source)}</small>
        </div>
      </article>`).join("");
  }

  function renderExamIntel() {
    const intel = content.examIntel;
    if (!intel) return;

    document.getElementById("examIntelDate").textContent = `情报整理：${intel.infoDate} · 以老师最终通知为准`;

    document.getElementById("examScoreCards").innerHTML = intel.sections.map(section => `
      <article class="exam-score-card exam-score-${escapeHtml(section.id)}">
        <div class="exam-score-card-top">
          <span>${escapeHtml(section.label)}</span>
          <b>${section.total}<small>分</small></b>
        </div>
        <strong>${escapeHtml(section.detail)}</strong>
        <p>${escapeHtml(section.note)}</p>
      </article>`).join("");

    document.getElementById("examPointBar").innerHTML = intel.sections.map(section => `
      <div class="exam-point-segment exam-score-${escapeHtml(section.id)}" style="width:${section.total}%">
        <strong>${section.total} 分</strong>
        <span>${escapeHtml(section.label)}</span>
      </div>`).join("");

    document.getElementById("examBigQuestions").innerHTML = intel.bigQuestions.map(question => `
      <article class="big-question-card">
        <div class="big-question-top">
          <span class="big-question-index">${escapeHtml(question.number)}</span>
          <span class="difficulty-tag">${escapeHtml(question.difficulty)}</span>
        </div>
        <h4>${escapeHtml(question.topic)}</h4>
        <p class="big-question-style">${escapeHtml(question.style)}</p>
        <p>${escapeHtml(question.action)}</p>
      </article>`).join("");

    document.getElementById("examSmallFocus").innerHTML = intel.smallQuestionFocus.map((item, index) => `
      <div class="intel-list-item">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <p>${escapeHtml(item)}</p>
      </div>`).join("");

    document.getElementById("examPrepActions").innerHTML = intel.prepActions.map((item, index) => `
      <article class="exam-action-card">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <div>
          <small>${escapeHtml(item.label)}</small>
          <strong>${escapeHtml(item.value)}</strong>
          <p>${escapeHtml(item.note)}</p>
        </div>
      </article>`).join("");

    document.getElementById("examIntelDisclaimer").innerHTML = `
      <strong>信息边界</strong>
      <p>${escapeHtml(intel.disclaimer)}</p>`;
  }

  function findNextTask() {
    const chapterOrder = chapters
      .map((chapter, index) => ({ chapter, index, progress: chapterProgress(chapter) }))
      .filter(item => item.progress < 99.999)
      .sort((a, b) => a.progress - b.progress || a.index - b.index);

    if (chapterOrder.length) {
      const target = chapterOrder[0].chapter;
      const round = roundsFor(target).find(item => taskPercent(target, item) < 99.999) || rounds[0];
      return {
        chapter: target,
        round,
        message: isNotesRound(round)
          ? `继续整理本部分笔记，还剩 ${totalFor(target, round) - completedFor(target, round)} 项。`
          : totalFor(target, round) <= 0 && manualPercentFor(target, round) > 0
            ? `本轮当前按 ${formatPercent(manualPercentFor(target, round))} 记录；登记真实题库后会改为逐题计算。`
          : totalFor(target, round) <= 0
            ? "该轮还没有登记题数，可先按完成百分比记录，或在题库中心补齐真实题数。"
            : `继续完成本部分“${taskLabel(target, round)}”，剩余 ${totalFor(target, round) - completedFor(target, round)} ${round.id==="r2"?"节":"题"}。`
      };
    }

    return {
      chapter: chapters[0],
      round: rounds[0],
      message: "五个部分的复习任务已全部完成，可以回顾公式、做限时整卷和重练错题。"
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
    renderBankTable();
    renderResources();
    renderGuide();
    renderExamIntel();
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
    if(event.target.dataset.paper){
      const key=event.target.dataset.paper;
      const opened=Array.from(document.querySelectorAll(".chapter-card"),card=>card.open);
      state.values[key]=event.target.checked?1:0;
      saveState({immediate:true});
      document.querySelectorAll(".chapter-card").forEach((card,i)=>card.open=opened[i]);
      document.querySelector('[data-paper="'+key+'"]')?.focus({preventScroll:true});
      return;
    }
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

    const totalInput = event.target.closest("[data-total-id]");
    if (totalInput) {
      const id = totalInput.dataset.totalId;
      const [chapterId, roundId] = id.split("-");
      const chapter = chapters.find(item => item.id === chapterId);
      const round = rounds.find(item => item.id === roundId);
      const total = Math.max(0, Math.floor(Number(totalInput.value) || 0));
      state.totals[id] = total;
      state.values[id] = clamp(state.values[id] || 0, 0, total);
      saveState({ immediate: true });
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
      app: "大学物理 IB 期末复习进度",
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
    link.download = `大学物理IB复习进度_${activeStudentId}_${new Date().toISOString().slice(0, 10)}.json`;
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
      const fallback = defaultState();
      const sourceValues = imported.values && typeof imported.values === "object" ? imported.values : {};
      const values = { ...fallback.values, ...sourceValues };
      migrateLegacyNoteValues(values, sourceValues, Number(imported.version) || 1);
      state = {
        version: 3,
        values,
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
