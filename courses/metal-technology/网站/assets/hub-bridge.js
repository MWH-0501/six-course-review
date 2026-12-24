(() => {
  "use strict";

  const script = document.currentScript;
  const course = script?.dataset.course || "";
  const embedded = new URLSearchParams(location.search).get("hubEmbedded") === "1";
  const rawAccount = new URLSearchParams(location.search).get("hubAccount") || "";
  const shouldUppercase = course === "metal-technology";
  const account = shouldUppercase ? rawAccount.trim().toUpperCase() : rawAccount.trim();
  const nickname = (new URLSearchParams(location.search).get("hubNickname") || "").trim();

  const configs = {
    thermodynamics: {
      accountsKey: "thermo-review-accounts-v1",
      activeKey: "thermo-review-active-student-v1",
      progressKey: (id) => `thermo-review-progress-v3-${id}`,
      legacyKey: "thermo-review-progress-v2-20261208-reset",
      defaultNickname: (id) => `工热同学 ${id.slice(-4)}`,
      progressSelector: "#overallPercent"
    },
    "fluid-mechanics": {
      progressKey: (id) => `fluid-mechanics-review-progress-v2-account-${id}`,
      legacyKey: "fluid-mechanics-review-progress-v2-20261208-reset",
      progressSelector: "#overallPercent"
    },
    "metal-technology": {
      accountsKey: "metalworking-review-2026-accounts-v1",
      activeKey: "metalworking-review-2026-active-account-v1",
      progressKey: (id) => `metalworking-review-2026-progress-v1-${id}`,
      defaultNickname: (id) => `金属工艺·${id.slice(-4)}`,
      progressSelector: "#overallPercent"
    },
    "linear-algebra": {
      accountsKey: "linear-algebra-review-accounts-v1",
      activeKey: "linear-algebra-review-active-student-v1",
      progressKey: (id) => `linear-algebra-review-progress-v2-${id}`,
      legacyKey: "linear-algebra-review-progress-v1-20261212",
      defaultNickname: (id) => `线代同学 ${id.slice(-4)}`,
      progressSelector: "#heroOverall, #overallPercent"
    },
    "physics-ib": {
      accountsKey: "physics-ib-review-accounts-v1",
      activeKey: "physics-ib-review-active-student-v1",
      progressKey: (id) => `physics-ib-review-progress-v1-${id}`,
      defaultNickname: (id) => `大物同学 ${id.slice(-4)}`,
      progressSelector: "#heroOverall, #overallPercent"
    },
    "engineering-mechanics": {
      accountsKey: "engineering-mechanics-review-accounts-v1",
      activeKey: "engineering-mechanics-review-active-student-v1",
      progressKey: (id) => `engineering-mechanics-review-progress-v1-${id}`,
      defaultNickname: (id) => `力学同学 ${id.slice(-4)}`,
      progressSelector: "#heroOverall, #overallPercent"
    }
  };

  const config = configs[course] || {};

  function parseJson(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      return value && typeof value === "object" ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function seedAccount() {
    if (!account) return;

    if (course === "fluid-mechanics") {
      window.SUBJECT_HUB_STUDENT_ID = account;
      window.SUBJECT_HUB_NICKNAME = nickname;
      const progressKey = config.progressKey(account);
      if (!localStorage.getItem(progressKey) && config.legacyKey) {
        const legacy = localStorage.getItem(config.legacyKey);
        if (legacy) localStorage.setItem(progressKey, legacy);
      }
      return;
    }

    if (!config.accountsKey || !config.activeKey) return;
    const accounts = parseJson(config.accountsKey, {});
    const firstAccount = Object.keys(accounts).length === 0;

    if (!accounts[account]) {
      accounts[account] = {
        studentId: account,
        nickname: nickname || config.defaultNickname(account),
        createdAt: new Date().toISOString(),
        lastSeenAt: new Date().toISOString()
      };
    } else {
      if (nickname) accounts[account].nickname = nickname;
      accounts[account].lastSeenAt = new Date().toISOString();
    }

    localStorage.setItem(config.accountsKey, JSON.stringify(accounts));
    localStorage.setItem(config.activeKey, account);

    if (firstAccount && config.legacyKey) {
      const progressKey = config.progressKey(account);
      const legacy = localStorage.getItem(config.legacyKey);
      if (legacy && !localStorage.getItem(progressKey)) {
        localStorage.setItem(progressKey, legacy);
      }
    }
  }

  function applyUnifiedTheme() {
    if (!embedded && !account) return;
    document.documentElement.dataset.subjectHubEmbedded = "true";
    const style = document.createElement("style");
    style.id = "subject-hub-unified-theme";
    const embeddedAccountRules = embedded
      ? `
        #logoutBtn, #logoutButton, #accountMenuButton, .logout-button {
          display: none !important;
        }
      `
      : "";
    style.textContent = `
      :root {
        --ink: #182033 !important;
        --ink-soft: #42505f !important;
        --muted: #697383 !important;
        --paper: #f2efe6 !important;
        --paper-deep: #e8e2d4 !important;
        --card: #fffdf8 !important;
        --navy: #172440 !important;
        --navy-deep: #101a30 !important;
        --navy-2: #355777 !important;
        --cobalt: #3d5d83 !important;
        --cobalt-soft: #dfe7ee !important;
        --amber: #cc6b42 !important;
        --orange: #cc6b42 !important;
        --orange-soft: #f3dfd5 !important;
        --forge: #cc6b42 !important;
        --forge-deep: #9b4725 !important;
        --forge-soft: #f3dfd5 !important;
        --gold: #b4873e !important;
        --mist: #edf0f2 !important;
        --line: #d9d5ca !important;
        --line-soft: #e9e5dc !important;
        --line-strong: #c9c2b2 !important;
        --radius: 24px !important;
        --shadow: 0 22px 60px rgba(28, 35, 52, .10) !important;
        --shadow-small: 0 8px 25px rgba(28, 35, 52, .07) !important;
      }
      body {
        background:
          radial-gradient(circle at 8% 7%, rgba(61, 93, 131, .12), transparent 28rem),
          radial-gradient(circle at 92% 18%, rgba(204, 107, 66, .10), transparent 24rem),
          linear-gradient(180deg, #fbf8f1 0%, var(--paper) 56%, #eae4d8 100%) !important;
      }
      .hero, .topbar {
        background: linear-gradient(118deg, #172440 0%, #233b5c 62%, #355777 100%) !important;
      }
      .hero {
        margin-top: 14px !important;
        border-radius: 26px !important;
      }
      .section-head h2, .page-title, .dashboard-title {
        font-family: "STZhongsong", "SimSun", "Songti SC", serif !important;
      }
      .tab[aria-selected="true"], .nav-item.is-active {
        background: #172440 !important;
      }
      ${embeddedAccountRules}
      @media (max-width: 720px) {
        .shell { width: calc(100% - 20px) !important; }
        .hero { padding: 22px !important; border-radius: 22px !important; }
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function readProgress() {
    const exact = Number(document.documentElement.dataset.hubProgress);
    if (Number.isFinite(exact)) {
      return Math.max(0, Math.min(course === "metal-technology" ? Infinity : 100, exact));
    }
    const element = document.querySelector(config.progressSelector || "#overallPercent");
    if (!element) return null;
    const match = element.textContent.match(/(\d+(?:\.\d+)?)\s*%/);
    if (!match) return null;
    return Math.max(0, Math.min(course === "metal-technology" ? Infinity : 100, Number(match[1])));
  }

  function reportProgress(force = false) {
    if (!embedded || !account || !config.progressKey || window.parent === window) return;
    const progress = readProgress();
    if (progress === null || (!force && progress === reportProgress.lastValue)) return;
    reportProgress.lastValue = progress;
    window.parent.postMessage({
      type: "subject-hub:progress",
      course,
      studentId: account,
      progress,
      reportedAt: new Date().toISOString()
    }, "*");
  }

  window.addEventListener("message", (event) => {
    if (event.data?.type === "subject-hub:request-progress") {
      reportProgress(true);
    }
  });

  seedAccount();
  applyUnifiedTheme();

  if (embedded && account) {
    const scheduleReport = () => setTimeout(() => reportProgress(true), 80);
    document.addEventListener("DOMContentLoaded", scheduleReport, { once: true });
    window.addEventListener("load", scheduleReport, { once: true });
    new MutationObserver(() => reportProgress()).observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true
    });
    setInterval(() => reportProgress(), 1200);
  }
})();
