(() => {
  "use strict";

  const board = document.querySelector("[data-announcements]");
  if (!board) return;
  const scope = board.dataset.announcements;
  const hub = scope === "hub";
  const dayMs = 86400000;
  const chinaDate = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
  });
  const dayLabel = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai", month: "long", day: "numeric", weekday: "short"
  });

  function element(tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function updatesFor(id, date) {
    const entries = id === "thermodynamics"
      ? window.THERMO_ANNOUNCEMENTS?.entries
      : window.REVIEW_UPDATES?.[id];
    return (entries || []).filter(entry => entry.date === date)
      .flatMap(entry => entry.items || [])
      .filter(item => item.title && item.tag !== "状态");
  }

  function renderGroup(course, items) {
    const group = element("article", "notice-group");
    if (hub) {
      const isSite = course.id === "hub";
      const name = element(isSite ? "strong" : "button", "notice-course");
      name.style.setProperty("--course-color", course.color);
      name.append(element("span", "notice-mark", course.mark), course.name);
      if (!isSite) {
        name.type = "button";
        name.dataset.openCourse = course.id;
        name.setAttribute("aria-label", "进入" + course.name + "复习");
        const arrow = element("span", "notice-arrow", "→");
        arrow.setAttribute("aria-hidden", "true");
        name.append(arrow);
      }
      group.append(name);
    }
    const list = element("ul", "notice-items");
    for (const item of items) {
      const li = element("li", "notice-item");
      const title = element("h3", "notice-title");
      const tag = element("span", "notice-tag", item.tag || "更新");
      tag.dataset.kind = tag.textContent;
      title.append(tag, item.title);
      li.append(title);
      if (item.detail) li.append(element("p", "notice-detail", item.detail));
      list.append(li);
    }
    group.append(list);
    return group;
  }

  function renderDay(date, label, groups, count) {
    const block = element("section", "notice-day");
    const heading = element("div", "notice-heading");
    const stamp = element("time", "notice-date", dayLabel.format(new Date(date + "T00:00:00+08:00")).replace("周", " · 周"));
    stamp.dateTime = date;
    heading.append(element("h2", "notice-label", label), stamp,
      element("span", "notice-total", count + " 项更新"));
    const sheet = element("div", "notice-sheet");
    for (const {course, items} of groups) sheet.append(renderGroup(course, items));
    block.append(heading, sheet);
    return block;
  }

  function mount(courses) {
    const sources = hub ? [...courses, { id: "hub", name: "六科总站", mark: "总", color: "#243752" }]
      : [{ id: scope }];
    let renderedDay, timer;
    function refresh() {
      const now = Date.now();
      const today = chinaDate.format(now);
      if (renderedDay === today) return;
      renderedDay = today;
      const content = document.createDocumentFragment();
      let todayCount = 0;
      for (const [date, label] of [[today, "今天"], [chinaDate.format(now - dayMs), "昨天"]]) {
        const groups = sources.map(course => ({ course, items: updatesFor(course.id, date) }))
          .filter(group => group.items.length);
        const count = groups.reduce((total, group) => total + group.items.length, 0);
        if (date === today) todayCount = count;
        if (count) content.append(renderDay(date, label, groups, count));
      }
      if (!content.childElementCount) {
        const empty = element("div", "notice-empty");
        const missing = (scope !== "thermodynamics" && !window.REVIEW_UPDATES)
          || (scope === "thermodynamics" && !window.THERMO_ANNOUNCEMENTS);
        empty.append(element("h2", "notice-label", missing ? "公告未能载入，请刷新重试" : "今天和昨天暂无更新"));
        content.append(empty);
      }
      board.replaceChildren(content);
      document.querySelectorAll("[data-notice-count]").forEach(badge => {
        badge.hidden = !todayCount;
        badge.textContent = todayCount ? String(todayCount) : "";
        badge.setAttribute("aria-label", "今天有 " + todayCount + " 项更新");
      });
      // 跨过北京时间零点时，已打开的页面也要自动移除前天的内容。
      clearTimeout(timer);
      const nextMidnight = Date.parse(today + "T00:00:00+08:00") + dayMs;
      timer = setTimeout(refresh, Math.max(100, nextMidnight - Date.now() + 100));
    }
    refresh();
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) refresh();
    });
  }

  if (hub) {
    window.mountReviewAnnouncements = mount;
  } else {
    mount();
    // 部分课程切页后默认回到很长的页头。公告要紧跟在固定导航下方。
    const tab = document.getElementById("tab-announcements");
    tab?.addEventListener("click", () => {
      requestAnimationFrame(() => {
        if (tab.getAttribute("aria-selected") !== "true") return;
        const gap = tab.closest(".tabs").offsetHeight + 26;
        window.scrollTo({ top: window.scrollY + board.getBoundingClientRect().top - gap, behavior: "instant" });
      });
    });
  }
})();
