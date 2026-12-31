(() => {
  "use strict";

  const ACCOUNTS_KEY = "six-course-review-hub-accounts-v1";
  const ACTIVE_KEY = "six-course-review-hub-active-student-v1";
  const STATE_PREFIX = "six-course-review-hub-state-v1-";
  const TOTAL_CREDITS = 22;
  const views = {
    dashboard: { eyebrow: "REVIEW OVERVIEW", title: "期末复习总览" },
    announcements: { eyebrow: "LATEST UPDATES", title: "全站公告" },
    courses: { eyebrow: "COURSE WORKSPACES", title: "六科复习入口" },
    rules: { eyebrow: "CREDIT-WEIGHTED MODEL", title: "学分与计分规则" }
  };
  const courses = [
    {
      id: "thermodynamics",
      name: "工程热力学",
      short: "工热",
      subtitle: "Engineering Thermodynamics",
      mark: "热",
      credits: 4,
      exam: "2027-01-13T00:00:00+08:00",
      examLabel: "2027.01.13",
      color: "#b8603d",
      path: "courses/thermodynamics/网站/index.html"
    },
    {
      id: "fluid-mechanics",
      name: "工程流体力学",
      short: "工流",
      subtitle: "Engineering Fluid Mechanics",
      mark: "流",
      credits: 4,
      exam: "2027-01-14T00:00:00+08:00",
      examLabel: "2027.01.14",
      color: "#39758b",
      path: "courses/fluid-mechanics/网站/index.html"
    },
    {
      id: "metal-technology",
      name: "金属工艺学",
      short: "金工",
      subtitle: "Metal Technology",
      mark: "金",
      credits: 3.5,
      exam: "2027-01-04T00:00:00+08:00",
      examLabel: "2027.01.04",
      color: "#b47735",
      path: "courses/metal-technology/网站/index.html"
    },
    {
      id: "linear-algebra",
      name: "线性代数",
      short: "线代",
      subtitle: "Linear Algebra",
      mark: "线",
      credits: 2,
      exam: "2027-01-12T00:00:00+08:00",
      examLabel: "2027.01.12",
      color: "#53669a",
      path: "courses/linear-algebra/网站/index.html"
    },
    {
      id: "physics-ib",
      name: "大学物理 IB",
      short: "大物",
      subtitle: "Physics IB",
      mark: "物",
      credits: 3.5,
      exam: "2027-01-11T00:00:00+08:00",
      examLabel: "2027.01.11",
      color: "#4d6c8e",
      path: "courses/physics-ib/网站/index.html"
    },
    {
      id: "engineering-mechanics",
      name: "工程力学",
      short: "工力",
      subtitle: "Engineering Mechanics",
      mark: "力",
      credits: 5,
      exam: "2027-01-11T00:00:00+08:00",
      examLabel: "2027.01.11",
      color: "#3e746c",
      path: "courses/engineering-mechanics/网站/index.html"
    }
  ];
  document.addEventListener("DOMContentLoaded", () => window.mountReviewAnnouncements?.(courses));
  const quotes = [
    ["把今天该做的事，做到比昨天更清楚。", "先完成一个最小闭环，再开始下一章。"],
    ["复习不是把书再看一遍，而是把不会的题变少。", "打开题库前，先挑出今天最想解决的一类问题。"],
    ["稳定的节奏，比偶然的爆发更接近高分。", "给今天留出一段不被打断的时间。"],
    ["你现在写下的每一步，都会在考场上替你说话。", "把推导写完整，把易错点标出来。"],
    ["难题不会因为焦虑而变简单，却会因为拆解而变清楚。", "先写已知，再画图，再找方程。"],
    ["今天多弄懂一道题，明天就少一个不确定。", "从最薄弱的一科开始，完成一个具体任务。"],
    ["真正的进度，藏在那些没有人看见的重复里。", "重复不是机械，要每次都找出一点更清楚。"],
    ["把大目标缩成下一道题、下一页笔记。", "不追求一次学完，只追求今天向前。"],
    ["状态可以等，任务不能一直等。", "先做十分钟，再决定要不要继续。"],
    ["每一次订正，都是在提前修正考场上的错误。", "错题的价值不在于看过，而在于能重新做对。"],
    ["记住公式，也记住它为什么成立。", "合上资料，尝试用自己的话复述一遍。"],
    ["让自己慢一点，但不要停下来。", "卡住时回到定义、条件与图示。"],
    ["今天的专注，会变成明天的底气。", "关闭无关页面，只留下当前这一科。"],
    ["复习的尽头不是看过，而是能够独立写出。", "挑一道题，从空白纸开始完整推导。"],
    ["每门课都推进一点，总进度就会开始移动。", "先消除完全空白的章节。"],
    ["别和整本书比较，只和昨天的自己比较。", "完成一个章节的闭环，比浏览十页更有效。"],
    ["理解让记忆有位置，练习让理解变可靠。", "笔记之后紧跟一道典型题。"],
    ["考前的从容，来自今天一次次的按时完成。", "把任务写小，把完成标准写清楚。"],
    ["你不需要一次记住全部，只需要今天不再遗漏。", "优先处理反复出错的知识点。"],
    ["最有效的复习，是能说出自己还不会什么。", "给每科列一个只含三个问题的清单。"],
    ["先做最重要的一件事，剩下的会变得容易。", "从最近的一场考试开始安排。"],
    ["公式是工具，条件是边界，图示是路标。", "做题时先把适用条件写在旁边。"],
    ["把复杂问题拆开，是工科生最重要的能力之一。", "系统、过程、状态量，一步一步写。"],
    ["今天解决的疑问，会成为明天答题的速度。", "不要跳过看不懂的符号，当场查清。"],
    ["持续完成小任务，是对抗焦虑最实际的方法。", "完成一项就记录一项，让进度可见。"],
    ["没有完美的一天，只有可以继续的一天。", "中断后不要自责，回到下一项任务。"],
    ["复习不是和无数的题赛跑，而是和自己赛跑。", "只比较今天与昨天的掌握程度。"],
    ["把知识连成线，考场上才能快速找到入口。", "每章结束时画出结构图。"],
    ["每完成一科的一小步，六科总进度都会回应你。", "去看一眼首页，确认努力正在累积。"],
    ["离考试越近，越要把时间交给真正重要的事。", "减少浏览，增加独立作答与订正。"],
    ["愿你合上笔盖时，有把该做的事都做完的踏实。", "今天也认真完成一小步。"],
    ["如今机会就在眼前，我必须考虑这会不会是我此生仅有的机会。", "今天，就是你的决赛。"],
    ["接下来，我们一场都不会输。", "下一场，照赢不误。"],
    ["我不是来等奇迹的，我是来把奇迹打成日常的。", "稳定发挥，就是最强的天赋。"],
    ["如果连最擅长的这件事都不能全力以赴，我拿什么去赢？", "全力以赴，别给遗憾留位置。"],
    ["目标从来不是及格，是把这个学期彻底拿下。", "把目标定在拿下，而不是混过。"],
    ["我就是要把这一章打穿，直到它再也没有盲点。", "正面突破，直到没有盲点。"],
    ["你可以永远相信正在认真复习的自己。", "相信练习，也相信重复的力量。"],
    ["机会既然落在我手里，我就不会让它再溜走。", "机会到手，就一分都不丢。"],
    ["我不会只满足于会做，我要做到闭卷也能写出来。", "合上答案，独立重做一遍。"],
    ["失误可以出现在草稿纸上，但不能出现在同一道题第二次。", "同样的错，绝不再犯第二次。"],
    ["既然选择了这条路，就没有给懒惰留位置。", "打开书，先拿下最小任务。"],
    ["我宁愿在难题上犯错，也不愿因为害怕而什么都不做。", "先动笔，卡住的地方就是入口。"],
    ["认定的路就自己走到底，别人的进度不是你的答案。", "走自己的路，只和昨天的自己比较。"],
    ["别问对手强不强，先问自己敢不敢赢。", "敢赢，别提前给难题让路。"],
    ["真正的强者不是从不失误，而是下一题立刻把场子找回来。", "上一题失手，下一题立刻稳住。"],
    ["我不是来适应试卷的，我是来让试卷适应我的准备。", "准备到能应对任何问法。"],
    ["把每一章都当成决赛，就没有哪一场可以随便放掉。", "六科并进，不留空白章节。"],
    ["今天的我不需要向谁证明，只需要比昨天更敢下笔。", "少一点犹豫，多一点独立作答。"],
    ["你可以暂时落后，但不能在交卷前先认输。", "暂时落后不可怕，先认输才可怕。"],
    ["所有质疑都一样，答完这张卷子就安静了。", "用结果回应焦虑。"],
    ["我会赢，不是因为我从不害怕，而是害怕也不会退。", "带着紧张，也继续往前。"],
    ["别把机会让给明天，今天能拿的分今天就拿。", "今天能拿的分，今天就拿。"],
    ["真正的天才，是把别人觉得枯燥的重复做到极致。", "把基础练到稳、快、零失误。"],
    ["故事还没有结束，最后一笔由我自己写下。", "考试结束之前，一切都还能改写。"],
    ["把一切交给准备，把结果交给考场。", "只专注能控制的事情。"],
    ["稳住，能赢。", "稳住节奏，先拿下一分。"],
    ["我不是来争一个名额的，我是来把目标亲手拿走的。", "把想要的结果拆成今天能做的动作。"],
    ["每一次重新站起来，都是在告诉对手：我还没出局。", "错题不是失败，是下一次答对的起点。"]
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  let accounts = loadJson(ACCOUNTS_KEY, {});
  let activeStudentId = "";
  let state = null;
  let activeCourseId = "";
  let toastTimer = null;
  let liveTimer = null;
  const frames = new Map();

  function loadJson(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      return value && typeof value === "object" ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function normalizeStudentId(value) {
    return String(value || "").trim().toUpperCase();
  }

  function isValidStudentId(value) {
    return /^[A-Z0-9_-]{4,24}$/.test(value);
  }

  function maskStudentId(studentId) {
    if (studentId.length <= 6) return studentId;
    return `${studentId.slice(0, 3)}****${studentId.slice(-3)}`;
  }

  function stateKey(studentId) {
    return `${STATE_PREFIX}${studentId}`;
  }

  function createState(nickname = "") {
    return {
      version: 1,
      nickname,
      progress: Object.fromEntries(courses.map((course) => [course.id, 0])),
      updatedAt: Object.fromEntries(courses.map((course) => [course.id, ""])),
      seenAt: "",
      lastSyncAt: ""
    };
  }

  function loadState(studentId) {
    const saved = loadJson(stateKey(studentId), null);
    const fallback = createState(accounts[studentId]?.nickname || "");
    if (!saved) return fallback;
    return {
      version: 1,
      nickname: typeof saved.nickname === "string" ? saved.nickname : fallback.nickname,
      progress: { ...fallback.progress, ...(saved.progress || {}) },
      updatedAt: { ...fallback.updatedAt, ...(saved.updatedAt || {}) },
      seenAt: typeof saved.seenAt === "string" ? saved.seenAt : "",
      lastSyncAt: typeof saved.lastSyncAt === "string" ? saved.lastSyncAt : ""
    };
  }

  function saveState() {
    if (!activeStudentId || !state) return;
    saveJson(stateKey(activeStudentId), state);
  }

  function renderSavedAccounts() {
    const block = $("#savedAccountsBlock");
    const list = $("#savedAccountsList");
    const saved = Object.values(accounts).sort((a, b) => {
      return String(b.lastSeenAt || b.createdAt || "").localeCompare(String(a.lastSeenAt || a.createdAt || ""));
    });
    block.hidden = saved.length === 0;
    list.replaceChildren();
    saved.forEach((account) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "saved-account";
      const name = document.createElement("span");
      name.textContent = account.nickname;
      const id = document.createElement("small");
      id.textContent = maskStudentId(account.studentId);
      button.append(name, id);
      button.addEventListener("click", () => enterAccount(account.studentId));
      list.appendChild(button);
    });
  }

  function showLogin(message = "") {
    renderDaily();
    clearInterval(liveTimer);
    liveTimer = null;
    activeStudentId = "";
    state = null;
    activeCourseId = "";
    localStorage.removeItem(ACTIVE_KEY);
    $("#appView").hidden = true;
    $("#studyWorkspace").hidden = true;
    $("#loginView").hidden = false;
    $("#loginError").textContent = message;
    $("#studentIdInput").value = "";
    $("#nicknameInput").value = "";
    renderSavedAccounts();
    requestAnimationFrame(() => $("#studentIdInput").focus());
  }

  function createOrOpenAccount(rawId, rawNickname = "") {
    const studentId = normalizeStudentId(rawId);
    const nickname = String(rawNickname || "").trim();
    if (!isValidStudentId(studentId)) {
      $("#loginError").textContent = "学号需为 4—24 位数字或字母，可包含下划线和短横线。";
      $("#studentIdInput").focus();
      return;
    }
    if (Array.from(nickname).length > 20) {
      $("#loginError").textContent = "昵称不能超过 20 个字符。";
      $("#nicknameInput").focus();
      return;
    }

    if (!accounts[studentId]) {
      accounts[studentId] = {
        studentId,
        nickname: nickname || `复习同学 ${studentId.slice(-4)}`,
        createdAt: new Date().toISOString(),
        lastSeenAt: new Date().toISOString()
      };
    } else if (nickname) {
      accounts[studentId].nickname = nickname;
    }
    saveJson(ACCOUNTS_KEY, accounts);
    enterAccount(studentId);
  }

  function enterAccount(studentId) {
    if (!accounts[studentId]) return;
    activeStudentId = studentId;
    accounts[studentId].lastSeenAt = new Date().toISOString();
    saveJson(ACCOUNTS_KEY, accounts);
    localStorage.setItem(ACTIVE_KEY, studentId);
    state = loadState(studentId);
    state.nickname = accounts[studentId].nickname;
    state.seenAt = new Date().toISOString();
    saveState();

    $("#loginError").textContent = "";
    $("#loginView").hidden = true;
    $("#appView").hidden = false;
    $("#sideNickname").textContent = state.nickname;
    $("#sideStudentId").textContent = studentId;
    $("#sideAvatar").textContent = Array.from(state.nickname)[0] || "复";
    $("#dashboardNickname").textContent = state.nickname;
    $("#sidebar").classList.remove("is-open");
    showView(location.hash === "#announcements" ? "announcements" : "dashboard");
    buildCourseFrames();
    renderAll();
    startLiveTimer();
    setTimeout(() => requestFrameProgress(), 1100);
    setTimeout(() => requestFrameProgress(), 2800);
  }

  function courseUrl(course, embedded) {
    const params = new URLSearchParams({
      hubAccount: activeStudentId,
      hubNickname: state?.nickname || accounts[activeStudentId]?.nickname || "",
      hubEmbedded: embedded ? "1" : "0"
    });
    return `${course.path}?${params.toString()}`;
  }

  function buildCourseFrames() {
    const bay = $("#frameBay");
    bay.replaceChildren();
    frames.clear();
    courses.forEach((course) => {
      const iframe = document.createElement("iframe");
      iframe.title = `${course.name}复习网站`;
      iframe.dataset.courseId = course.id;
      iframe.src = courseUrl(course, true);
      bay.appendChild(iframe);
      frames.set(course.id, iframe);
    });
  }

  function requestFrameProgress() {
    frames.forEach((iframe) => {
      try {
        iframe.contentWindow?.postMessage({ type: "subject-hub:request-progress" }, "*");
      } catch {
        // Each course reports progress independently when ready.
      }
    });
  }

  function progressFor(courseId) {
    const value = Number(state?.progress?.[courseId] || 0);
    return Math.max(0, Math.min(courseId === "metal-technology" ? Infinity : 100, Number.isFinite(value) ? value : 0));
  }

  function weightedProgress() {
    return courses.reduce((sum, course) => sum + progressFor(course.id) * course.credits, 0) / TOTAL_CREDITS;
  }

  function weightedPoints() {
    return courses.reduce((sum, course) => sum + progressFor(course.id) * course.credits, 0) / 100;
  }

  function averageProgress() {
    return courses.reduce((sum, course) => sum + progressFor(course.id), 0) / courses.length;
  }

  function formatPercent(value, digits = 0) {
    return `${Number(value).toFixed(digits)}%`;
  }

  function formatDateCN(date) {
    return new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short"
    }).format(date);
  }

  function dayDiff(dateString, now = new Date()) {
    const target = new Date(dateString);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const examDay = new Date(target.getFullYear(), target.getMonth(), target.getDate());
    return Math.ceil((examDay - today) / 86400000);
  }

  function countdownText(targetString) {
    const target = new Date(targetString);
    let diff = target - new Date();
    if (diff <= 0) return "已进入考试日";
    const days = Math.floor(diff / 86400000);
    diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;
    const minutes = Math.floor(diff / 60000);
    diff -= minutes * 60000;
    const seconds = Math.floor(diff / 1000);
    return `${days}天 ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function nearestCourse(now = new Date()) {
    return [...courses]
      .filter((course) => new Date(course.exam) > now)
      .sort((a, b) => new Date(a.exam) - new Date(b.exam))[0] || [...courses].sort((a, b) => new Date(b.exam) - new Date(a.exam))[0];
  }

  const metalQuotes = [
    "如果直面金属工艺学是天命，那我们将证明我命由我不由天",
    "金属工艺学确实很难，但是这一次，它拦不住我们",
    "所有的坚持与努力都将证明，我们一次次地创造着奇迹",
    "金属工艺学，这一次，你拦不住我们"
];
  function dailyQuote(now = new Date()) {
    const day = (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2026, 11, 31)) / 86400000;
    if (metalQuotes[day]) return [metalQuotes[day], "金属工艺学 · 考前寄语"];
    const seed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate();
    return quotes[seed % quotes.length];
  }

  function greeting() {
    const hour = new Date().getHours();
    if (hour < 6) return "夜深了";
    if (hour < 11) return "早上好";
    if (hour < 14) return "中午好";
    if (hour < 18) return "下午好";
    return "晚上好";
  }

  function courseCard(course, large = false) {
    const progress = progressFor(course.id);
    const days = dayDiff(course.exam);
    const contribution = progress * course.credits / TOTAL_CREDITS;
    const examText = days > 0 ? `D-${days} · ${course.examLabel}` : days === 0 ? `今天考试 · ${course.examLabel}` : `已考 · ${course.examLabel}`;
    return `
      <article class="course-card${large ? " is-large" : ""}" style="--course-color:${course.color}">
        <div class="course-card-top">
          <span class="course-symbol">${course.mark}</span>
          <span class="credit-tag">${course.credits} 学分</span>
        </div>
        <h3>${course.name}</h3>
        <span class="course-subtitle">${course.subtitle}</span>
        <div class="course-progress">
          <div class="course-progress-label">
            <span>单科总进度 · 贡献 ${formatPercent(contribution, 2)}</span>
            <strong>${formatPercent(progress, course.id === "metal-technology" && !Number.isInteger(progress) ? 1 : 0)}</strong>
          </div>
          <div class="course-track"><span style="width:${Math.min(100, progress)}%"></span></div>
          <div class="course-card-footer">
            <span>${examText}</span>
            <button class="course-open" type="button" data-open-course="${course.id}">进入复习 →</button>
          </div>
        </div>
      </article>`;
  }

  function renderProgress() {
    const overall = weightedProgress();
    const rounded = Math.round(overall * 100) / 100;
    $("#overallRing").style.setProperty("--progress", Math.min(100, rounded));
    $("#overallRing").setAttribute("aria-label", `期末复习总进度 ${rounded}%`);
    $("#overallPercent").textContent = `${rounded}%`;
    $("#weightedPoints").textContent = `${weightedPoints().toFixed(2)} / 22`;
    $("#averageProgress").textContent = formatPercent(averageProgress());

    const weakest = [...courses].sort((a, b) => progressFor(a.id) - progressFor(b.id))[0];
    $("#weakestCourse").textContent = weakest.name;
    $("#weakestCourseDetail").textContent = `当前 ${formatPercent(progressFor(weakest.id))} · 优先消除空白`;
    $("#syncStatus").textContent = state?.lastSyncAt ? "六科在线汇总" : "等待各科载入";
    $("#lastSyncTime").textContent = state?.lastSyncAt
      ? `同步于 ${new Date(state.lastSyncAt).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`
      : "首次进入可能需要几秒";

    const narrative = rounded >= 85
      ? "六科主体复习已经成形。接下来优先查漏补缺，保持题感与公式记忆。"
      : rounded >= 60
        ? "总进度已经越过六成。优先补齐最低科目与仍未完成的整章。"
        : rounded >= 30
          ? "复习正在进入稳定推进阶段。确保六科都没有长期空白的章节。"
          : rounded > 0
            ? "进度已经启动。接下来只做一件事：让最低的那一科先向前移动。"
            : "六科复习正在等待第一步。先打开任意一科，今天的进度就会开始累积。";
    $("#progressNarrative").textContent = rounded > 100 ? "已超出目标 " + Number((rounded - 100).toFixed(2)) + "% · 复刷继续累计" : narrative;

    const next = courses
      .filter((course) => progressFor(course.id) < 100)
      .sort((a, b) => new Date(a.exam) - new Date(b.exam))[0] || courses[0];
    $("[data-open-next]").dataset.openCourse = next.id;
  }

  function renderCourseBoards() {
    $("#dashboardCourseGrid").innerHTML = courses.map((course) => courseCard(course)).join("");
    $("#courseGrid").innerHTML = courses.map((course) => courseCard(course, true)).join("");
  }

  function renderExamList() {
    const list = [...courses].sort((a, b) => new Date(a.exam) - new Date(b.exam));
    $("#examList").innerHTML = list.map((course) => {
      const days = dayDiff(course.exam);
      return `
        <div class="exam-row" style="--course-color:${course.color}">
          <i class="exam-dot"></i>
          <strong>${course.name}</strong>
          <span>${course.examLabel}</span>
          <b>${days > 0 ? `D-${days}` : days === 0 ? "今天" : "已考"}</b>
        </div>`;
    }).join("");
  }

  function renderRules() {
    $("#creditBreakdown").innerHTML = `<div class="credit-list">${courses.map((course) => `
      <div class="credit-row" style="--course-color:${course.color}">
        <span>${course.name}</span>
        <div class="credit-bar"><i style="width:${course.credits / 5 * 100}%"></i></div>
        <b>${course.credits}</b>
      </div>`).join("")}</div>`;
    $("#rulesTableBody").innerHTML = courses.map((course) => {
      const progress = progressFor(course.id);
      return `
        <tr style="--course-color:${course.color}">
          <td><span class="table-course"><i class="table-dot"></i>${course.name}</span></td>
          <td>${course.credits}</td>
          <td>${course.examLabel}</td>
          <td>${formatPercent(progress, course.id === "metal-technology" && !Number.isInteger(progress) ? 1 : 0)}</td>
          <td>${formatPercent(progress * course.credits / TOTAL_CREDITS, 2)}</td>
        </tr>`;
    }).join("");
  }

  let quoteTimer;
  function renderDaily() {
    clearTimeout(quoteTimer);
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    quoteTimer = setTimeout(renderDaily, Math.max(1, midnight.getTime() - Date.now()));
    const [text, note] = dailyQuote();
    $("#loginQuote").textContent = text;
    $("#dailyQuote").textContent = text;
    $("#dailyQuoteNote").textContent = note;
    const now = new Date();
    $("#quoteDate").textContent = `${String(now.getMonth() + 1).padStart(2, "0")} / ${String(now.getDate()).padStart(2, "0")}`;
    $("#todayGreeting").textContent = `TODAY · ${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;
    $("#greetingPrefix").textContent = greeting();
    $("#quoteExamDays").textContent = Math.max(0, dayDiff(nearestCourse(now).exam, now));
  }

  function renderAll() {
    renderDaily();
    renderProgress();
    renderCourseBoards();
    renderExamList();
    renderRules();
  }

  function updateLiveTime() {
    if (!activeStudentId) return;
    const now = new Date();
    const next = nearestCourse(now);
    const days = dayDiff(next.exam, now);
    $("#nearestExamName").textContent = next.name;
    $("#liveCountdown").textContent = next ? countdownText(next.exam) : "待设置";
    $("#quoteExamDays").textContent = Math.max(0, days);
    if (activeCourseId) {
      const course = courses.find((item) => item.id === activeCourseId);
      $("#studyCountdown").textContent = course ? countdownText(course.exam) : "";
    }
  }

  function startLiveTimer() {
    clearInterval(liveTimer);
    updateLiveTime();
    liveTimer = setInterval(updateLiveTime, 1000);
  }

  function showView(viewId) {
    const meta = views[viewId] || views.dashboard;
    $("#viewEyebrow").textContent = meta.eyebrow;
    $("#viewTitle").textContent = meta.title;
    $("#dashboardView").hidden = viewId !== "dashboard";
    $("#announcementsView").hidden = viewId !== "announcements";
    $("#coursesView").hidden = viewId !== "courses";
    $("#rulesView").hidden = viewId !== "rules";
    $$(".nav-item").forEach((button) => button.classList.toggle("is-active", button.dataset.view === viewId));
    $("#sidebar").classList.remove("is-open");
    $("#mobileMenuButton").setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openCourse(courseId) {
    const course = courses.find((item) => item.id === courseId);
    const iframe = frames.get(courseId);
    if (!course || !iframe) return;
    activeCourseId = courseId;
    $("#studyCourseMark").textContent = course.mark;
    $("#studyCourseName").textContent = course.name;
    $("#studyCourseMeta").textContent = `${course.credits} 学分 · ${course.examLabel}`;
    $("#studyCountdown").textContent = countdownText(course.exam);
    $("#openCourseButton").dataset.courseId = courseId;
    $("#studyFrameHost").replaceChildren(iframe);
    $("#studyWorkspace").hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => requestFrameProgress(), 200);
  }

  function closeCourse() {
    if (!activeCourseId) return;
    const iframe = frames.get(activeCourseId);
    if (iframe) $("#frameBay").appendChild(iframe);
    activeCourseId = "";
    $("#studyWorkspace").hidden = true;
    $("#studyFrameHost").replaceChildren();
    document.body.style.overflow = "";
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  $("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    createOrOpenAccount($("#studentIdInput").value, $("#nicknameInput").value);
  });

  $("#logoutButton").addEventListener("click", () => {
    if (window.confirm("切换学号后，当前总站会话会退出；各科学号进度仍会保留。继续吗？")) {
      showLogin();
    }
  });

  $("#mobileMenuButton").addEventListener("click", () => {
    const sidebar = $("#sidebar");
    const open = sidebar.classList.toggle("is-open");
    $("#mobileMenuButton").setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (event) => {
    const nav = event.target.closest("[data-view]");
    if (nav) {
      showView(nav.dataset.view);
      return;
    }

    const jump = event.target.closest("[data-view-jump]");
    if (jump) {
      showView(jump.dataset.viewJump);
      return;
    }

    const courseButton = event.target.closest("[data-open-course]");
    if (courseButton) {
      openCourse(courseButton.dataset.openCourse);
    }
  });

  $("#studyBackButton").addEventListener("click", closeCourse);
  $("#openCourseButton").addEventListener("click", (event) => {
    const course = courses.find((item) => item.id === event.currentTarget.dataset.courseId);
    if (course) window.open(courseUrl(course, false), "_blank", "noopener");
  });

  window.addEventListener("message", (event) => {
    const data = event.data;
    if (!data || data.type !== "subject-hub:progress") return;
    if (data.studentId !== activeStudentId || !state) return;
    const course = courses.find((item) => item.id === data.course);
    if (!course) return;
    if (!Number.isFinite(Number(data.progress))) return;
    const value = Math.max(0, Math.min(course.id === "metal-technology" ? Infinity : 100, Number(data.progress)));
    if (Math.abs(progressFor(course.id) - value) < 0.01 && state.lastSyncAt) return;
    state.progress[course.id] = Math.round(value * 100) / 100;
    state.updatedAt[course.id] = data.reportedAt || new Date().toISOString();
    state.lastSyncAt = new Date().toISOString();
    saveState();
    renderProgress();
    renderCourseBoards();
    renderExamList();
    renderRules();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeCourseId) closeCourse();
  });

  window.addEventListener("beforeunload", () => {
    if (activeStudentId) saveState();
  });

  const savedSession = localStorage.getItem(ACTIVE_KEY);
  if (savedSession && accounts[savedSession]) {
    enterAccount(savedSession);
  } else {
    showLogin();
  }
})();
