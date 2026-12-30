/* ==========================================================================
   Skill Proof 3D — Shared Shell
   Renders the sticky header, mobile drawer, footer, command palette,
   scroll progress bar and page-transition curtain on every page.
   ========================================================================== */
(function () {
  "use strict";

  var SP = (window.SP = window.SP || {});
  var doc = document;

  var ROUTES = [
    { id: "home", label: "Home", href: "index.html", icon: "layout", sub: "3D hero, KPIs and featured modules" },
    { id: "about", label: "About", href: "about.html", icon: "user", sub: "Story, milestones, roles and architecture" },
    { id: "skills", label: "Skills", href: "skills.html", icon: "sparkles", sub: "Stack rings, comparisons and simulator" },
    { id: "projects", label: "Projects", href: "projects.html", icon: "layers", sub: "Tilt gallery and project case studies" },
    { id: "schedule", label: "Schedule", href: "schedule.html", icon: "calendar", sub: "Deliverables and evaluation tables" },
    { id: "lab", label: "Lab", href: "lab.html", icon: "sliders", sub: "Theme presets, sandbox and registration" },
    { id: "contact", label: "Contact", href: "contact.html", icon: "mail", sub: "Validated intake and saved requests" },
    { id: "code", label: "Source Code", href: "code.html", icon: "code", sub: "Full source code viewer with syntax highlighting" }
  ];

  var SECTIONS = [
    { label: "Featured modules", sub: "Home · live project modules", href: "index.html#featured", icon: "layers", keywords: "featured modules home" },
    { label: "Quick demo actions", sub: "Home · jump into the live features", href: "index.html#quick-demo", icon: "zap", keywords: "demo quick actions home" },
    { label: "Project story", sub: "About · why Skill Proof 3D exists", href: "about.html#story", icon: "file-text", keywords: "story overview about" },
    { label: "Milestone timeline", sub: "About · 2021 to 2026", href: "about.html#timeline", icon: "clock", keywords: "timeline milestones history" },
    { label: "Architecture cards", sub: "About · how the system is layered", href: "about.html#architecture", icon: "cpu", keywords: "architecture system layers" },
    { label: "Capability matrix", sub: "Skills · filterable stack rings", href: "skills.html#matrix", icon: "sparkles", keywords: "skills stack matrix rings" },
    { label: "Comparison cards", sub: "Skills · today vs semester target", href: "skills.html#compare", icon: "chart", keywords: "compare comparison target skills" },
    { label: "Proficiency simulator", sub: "Skills · estimate your current level", href: "skills.html#simulator", icon: "sliders", keywords: "simulator proficiency estimate skills" },
    { label: "Project gallery", sub: "Projects · filter, search and open cases", href: "projects.html#gallery", icon: "layers", keywords: "projects gallery showcase" },
    { label: "Deliverables table", sub: "Schedule · search, sort and export CSV", href: "schedule.html#deliverables", icon: "calendar", keywords: "schedule deliverables table csv" },
    { label: "Evaluation matrix", sub: "Schedule · weighted benchmarks", href: "schedule.html#benchmarks", icon: "chart", keywords: "benchmarks evaluation matrix scores" },
    { label: "Lab playground", sub: "Lab · theme presets and 3D controls", href: "lab.html#playground", icon: "palette", keywords: "lab playground theme presets 3d" },
    { label: "Self-assessment", sub: "Lab · check your defense readiness", href: "lab.html#assessment", icon: "shield", keywords: "assessment self check readiness lab" },
    { label: "Workshop registration", sub: "Lab · reserve a seat and save locally", href: "lab.html#register", icon: "calendar", keywords: "register workshop session lab" },
    { label: "Intake form", sub: "Contact · three-step validated request", href: "contact.html#intake", icon: "send", keywords: "contact intake form request" },
    { label: "Saved submissions", sub: "Contact · view, filter, delete, export JSON", href: "contact.html#submissions", icon: "database", keywords: "submissions saved manager json contact" }
  ];

  var ACTIONS = [
    { label: "Cycle performance mode", sub: "High 3D → Balanced → Low-RAM Eco", action: "perf", icon: "zap", keywords: "performance eco low ram balanced high" },
    { label: "Cycle accent theme", sub: "Crimson-Obsidian → Cyber-Cyan → Amber-Gold", action: "theme", icon: "palette", keywords: "theme accent crimson cyan gold color" },
    { label: "Toggle UI sound", sub: "Synthesised click and confirmation tones", action: "sound", icon: "volume", keywords: "sound audio mute toggle" }
  ];

  function currentFile() {
    var path = window.location.pathname.split("/").pop();
    return path || "index.html";
  }

  function brandMarkup(compact) {
    return (
      '<a class="brand" href="index.html" data-nav aria-label="Skill Proof 3D — home">' +
      '<span class="brand-mark" aria-hidden="true">' + SP.ui.icon("cube") + "</span>" +
      '<span class="brand-text"><strong>Skill Proof <em>3D</em></strong>' +
      (compact ? "<small>Ahmad Joudeh · Amman</small>" : "<small>Ahmad Joudeh · Amman, Jordan</small>") +
      "</span></a>"
    );
  }

  function headerMarkup(active) {
    var navLinks = ROUTES.map(function (route) {
      var on = route.id === active;
      return '<a class="nav-link' + (on ? " is-active" : "") + '" href="' + route.href + '" data-nav' + (on ? ' aria-current="page"' : "") + ">" + route.label + "</a>";
    }).join("");
    var themeDots = '<span class="theme-dots" role="group" aria-label="Accent theme">' +
      ["crimson", "cyan", "gold"].map(function (theme) {
        return '<button type="button" class="theme-dot" data-theme-btn="' + theme + '" aria-label="' + theme + ' accent" aria-pressed="false" title="' + theme + ' accent"></button>';
      }).join("") + "</span>";
    var langCode = typeof window.I18N !== "undefined" && window.I18N.getLanguage ? window.I18N.getLanguage() : 'en';
    var langText = (langCode === 'ar') ? 'English' : 'العربية';
    var langToggle = '<button type="button" class="icon-btn" id="lang-toggle" aria-label="Switch language">' + langText + '</button>';
    return (
      '<header class="site-header" id="site-header-el">' +
      '<div class="nav-shell container">' + brandMarkup(false) +
      '<nav class="primary-nav" aria-label="Primary navigation">' + navLinks + "</nav>" +
      '<div class="nav-actions">' +
      '<button type="button" class="cmd-trigger" data-cmd-open aria-label="Open command palette">' + SP.ui.icon("search") +
      '<span class="cmd-trigger__label">Jump to…</span><span class="kbd" aria-hidden="true">Ctrl K</span></button>' +
      '<a class="sub-badge" href="contact.html#submissions" data-nav aria-label="Saved requests">' + SP.ui.icon("file-text") +
      '<span class="sub-badge__label">Requests</span><b data-sub-count>0</b></a>' +
      themeDots +
      '<button type="button" class="icon-btn" data-sound-toggle aria-pressed="false" aria-label="Enable UI sounds">' + SP.ui.icon("volume-x") + "</button>" +
      '<button type="button" class="perf-btn" data-perf-toggle aria-label="Performance mode"><span data-perf-icon>' + SP.ui.icon("zap") + '</span><span class="perf-btn__label">High 3D</span></button>' +
      langToggle +
      '<button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-controls="mobile-drawer" aria-expanded="false" aria-label="Open navigation menu">' + SP.ui.icon("menu") + "</button>" +
      "</div></div></header>"
    );
  }

  function drawerMarkup(active) {
    var links = ROUTES.map(function (route) {
      var on = route.id === active;
      return '<a class="drawer-link' + (on ? " is-active" : "") + '" href="' + route.href + '" data-nav' + (on ? ' aria-current="page"' : "") + ">" +
        SP.ui.icon(route.icon) + "<span>" + route.label + "</span><small>" + String(ROUTES.indexOf(route) + 1).padStart(2, "0") + "</small></a>";
    }).join("");
    return (
      '<div class="drawer-backdrop" id="drawer-backdrop" hidden></div>' +
      '<aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation" aria-hidden="true">' +
      '<div class="drawer-head">' + brandMarkup(true) +
      '<button type="button" class="icon-btn" id="drawer-close" aria-label="Close navigation menu">' + SP.ui.icon("close") + "</button></div>" +
      '<nav class="drawer-nav" aria-label="Mobile pages">' + links + "</nav>" +
      '<div class="drawer-foot">' +
      '<div><p class="eyebrow" style="margin-bottom:.6rem">Accent theme</p><div class="filter-chips">' +
      ["crimson", "cyan", "gold"].map(function (theme) {
        return '<button type="button" class="filter-chip" data-theme-btn="' + theme + '" aria-pressed="false">' + SP.ui.themeLabels[theme] + "</button>";
      }).join("") + "</div></div>" +
      '<a class="btn btn--primary btn--block" href="contact.html#intake" data-nav>' + SP.ui.icon("send") + "Start a request</a>" +
      "<p>Al-Isra University · IEEE Student Branch<br>Amman, Jordan · 2026</p>" +
      "</div></aside>"
    );
  }

  function footerMarkup() {
    var pageLinks = ROUTES.map(function (route) {
      return '<li><a href="' + route.href + '" data-nav>' + route.label + "</a></li>";
    }).join("");
    return (
      '<footer class="site-footer">' +
      '<div class="container footer__grid">' +
      '<div class="footer__brand">' + brandMarkup(false) +
      "<p>A self-contained academic showcase for Ahmad Joudeh. Every table, form, filter and export runs in the browser with vanilla JavaScript.</p>" +
      '<div class="tag-row" style="margin-top:1rem"><span class="tag">HTML5</span><span class="tag">CSS3</span><span class="tag">Vanilla JS</span><span class="tag">Three.js</span><span class="tag">localStorage</span></div></div>' +
      '<div class="footer__col"><h3>Explore</h3><ul>' + pageLinks + "</ul></div>" +
      '<div class="footer__col"><h3>Academic context</h3><ul>' +
      '<li><span style="color:var(--text-2);font-size:var(--fs-sm)">Al-Isra University — Web Design & Development coursework</span></li>' +
      '<li><span style="color:var(--text-2);font-size:var(--fs-sm)">IEEE Student Branch — design and workshop activities</span></li>' +
      '<li><span style="color:var(--text-2);font-size:var(--fs-sm)">Amman, Jordan · 2026</span></li>' +
      "</ul></div></div>" +
      '<div class="container footer__bottom"><span>© 2026 Skill Proof 3D · Ahmad Joudeh. Built for the course project and viva.</span>' +
      '<span>No backend · No build step · Data stays on this device</span></div>' +
      "</footer>"
    );
  }

  function paletteMarkup() {
    return (
      '<dialog class="cmd-palette" id="command-palette" aria-label="Command palette">' +
      '<div class="cmd-panel">' +
      '<div class="cmd-search">' + SP.ui.icon("search") +
      '<input class="cmd-input" id="cmd-input" type="text" placeholder="Search pages, sections and actions…" aria-label="Search pages and sections" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="cmd-results" aria-autocomplete="list">' +
      '<kbd class="kbd cmd-esc" aria-hidden="true">Esc</kbd></div>' +
      '<div class="cmd-results" id="cmd-results" role="listbox" aria-label="Command results"></div>' +
      '<div class="cmd-footer"><span><span class="kbd">↑</span><span class="kbd">↓</span> Navigate</span><span><span class="kbd">Enter</span> Open</span><span><span class="kbd">Esc</span> Close</span></div>' +
      "</div></dialog>"
    );
  }

  var drawer = null, backdrop = null, menuToggle = null, lastFocus = null;
  var cmdDialog = null, cmdInput = null, cmdResults = null, cmdRendered = [], cmdActive = 0;
  var curtain = null, progressBar = null, headerEl = null, scrollTicking = false;

  function allCommands() {
    var out = [];
    ROUTES.forEach(function (route) {
      out.push({ group: "Pages", label: route.label, sub: route.sub, href: route.href + "#top", icon: route.icon, keywords: route.label + " page " + route.sub });
    });
    SECTIONS.forEach(function (section) {
      out.push({ group: "Sections", label: section.label, sub: section.sub, href: section.href, icon: section.icon, keywords: section.label + " " + section.sub + " " + (section.keywords || "") });
    });
    ACTIONS.forEach(function (action) {
      out.push({ group: "Actions", label: action.label, sub: action.sub, action: action.action, icon: action.icon, keywords: action.label + " " + action.sub + " " + (action.keywords || "") });
    });
    return out;
  }

  function updateSubCount(bump) {
    var count = 0;
    try { count = SP.store.getSubmissions().length; } catch (error) { count = 0; }
    doc.querySelectorAll("[data-sub-count]").forEach(function (el) { el.textContent = String(count); });
    if (bump) {
      doc.querySelectorAll(".sub-badge").forEach(function (badge) {
        badge.classList.remove("is-bumped");
        void badge.offsetWidth;
        badge.classList.add("is-bumped");
      });
    }
  }

  function updateScrollUI() {
    scrollTicking = false;
    var y = window.scrollY || doc.documentElement.scrollTop || 0;
    var max = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
    var progress = Math.min(1, Math.max(0, y / max));
    if (progressBar) progressBar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    if (headerEl) headerEl.classList.toggle("is-scrolled", y > 8);
  }

  function requestScrollUI() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  function openDrawer() {
    if (!drawer || drawer.classList.contains("is-open")) return;
    lastFocus = doc.activeElement;
    if (backdrop) { backdrop.hidden = false; }
    window.requestAnimationFrame(function () {
      if (backdrop) backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
    });
    drawer.setAttribute("aria-hidden", "false");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    doc.body.style.overflow = "hidden";
    var closeBtn = doc.getElementById("drawer-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer(restoreFocus) {
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (backdrop) backdrop.classList.remove("is-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    doc.body.style.overflow = "";
    window.setTimeout(function () { if (backdrop && !backdrop.classList.contains("is-open")) backdrop.hidden = true; }, 260);
    if (restoreFocus !== false) {
      var target = lastFocus && doc.contains(lastFocus) ? lastFocus : menuToggle;
      if (target) target.focus();
    }
  }

  function isSameFile(url) {
    try {
      var parsed = new URL(url, window.location.href);
      var file = parsed.pathname.split("/").pop() || "index.html";
      return file === currentFile() && parsed.search === window.location.search;
    } catch (error) { return false; }
  }

  function transitionNavigate(url) {
    if (!curtain) { window.location.href = url; return; }
    var delay = SP.ui.prefersReducedMotion() ? 0 : 240;
    curtain.classList.add("is-active");
    window.setTimeout(function () { window.location.href = url; }, delay);
  }

  function navigateTo(url) {
    if (!url) return;
    if (url.charAt(0) === "#") {
      var local = doc.getElementById(url.slice(1));
      if (local) local.scrollIntoView({ behavior: SP.ui.prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", url);
      return;
    }
    if (isSameFile(url)) {
      var parsed = new URL(url, window.location.href);
      if (parsed.hash) {
        var target = doc.getElementById(parsed.hash.slice(1));
        if (target) target.scrollIntoView({ behavior: SP.ui.prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", parsed.hash);
      } else {
        window.scrollTo({ top: 0, behavior: SP.ui.prefersReducedMotion() ? "auto" : "smooth" });
      }
      return;
    }
    transitionNavigate(url);
  }

  function updatePaletteHighlight() {
    var buttons = cmdResults ? Array.prototype.slice.call(cmdResults.querySelectorAll(".cmd-item")) : [];
    buttons.forEach(function (button, index) {
      var on = index === cmdActive;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-selected", String(on));
      if (on) {
        cmdInput.setAttribute("aria-activedescendant", button.id);
        if (button.scrollIntoView) button.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function renderPalette(query) {
    if (!cmdResults) return;
    var tokens = String(query || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
    var commands = allCommands().filter(function (item) {
      if (!tokens.length) return true;
      var haystack = (item.label + " " + item.sub + " " + item.keywords).toLowerCase();
      return tokens.every(function (token) { return haystack.indexOf(token) !== -1; });
    });
    cmdRendered = commands;
    cmdActive = 0;
    if (!commands.length) {
      cmdResults.innerHTML = '<div class="cmd-empty">No pages, sections or actions match "' + SP.ui.escapeHtml(query) + '".<br><span style="color:var(--text-3);font-size:.78rem">Try "table", "theme", "timeline" or "form".</span></div>';
      cmdInput.setAttribute("aria-expanded", "false");
      return;
    }
    cmdInput.setAttribute("aria-expanded", "true");
    var groups = ["Pages", "Sections", "Actions"];
    var html = "";
    groups.forEach(function (group) {
      var items = commands.map(function (item, index) { return { item: item, index: index }; }).filter(function (entry) { return entry.item.group === group; });
      if (!items.length) return;
      var groupId = "cmd-group-" + group.toLowerCase();
      html += '<div class="cmd-group" role="group" aria-labelledby="' + groupId + '">';
      html += '<div class="cmd-group__label" id="' + groupId + '">' + group + " · " + items.length + "</div>";
      items.forEach(function (entry) {
        var item = entry.item;
        html += '<button type="button" class="cmd-item" role="option" id="cmd-item-' + entry.index + '" data-cmd-index="' + entry.index + '" aria-selected="false">' +
          SP.ui.icon(item.icon) + '<span class="cmd-item__text">' + SP.ui.escapeHtml(item.label) + "<small>" + SP.ui.escapeHtml(item.sub) + "</small></span>" +
          '<span class="cmd-item__hint">' + (item.action ? "Action" : item.group === "Pages" ? "Page" : "Jump") + "</span></button>";
      });
      html += "</div>";
    });
    cmdResults.innerHTML = html;
    updatePaletteHighlight();
  }

  function runCommand(item) {
    if (!item) return;
    if (cmdDialog && cmdDialog.open) cmdDialog.close();
    if (item.action === "perf") { SP.ui.cyclePerf(); return; }
    if (item.action === "theme") { SP.ui.cycleTheme(); return; }
    if (item.action === "sound") {
      SP.sound.setEnabled(!SP.sound.enabled);
      if (!SP.sound.enabled) SP.ui.toast("UI sounds are muted.", { type: "info", title: "Sound off" });
      return;
    }
    if (item.href) navigateTo(item.href);
  }

  function openPalette() {
    if (!cmdDialog) return;
    if (cmdDialog.open) { cmdDialog.close(); return; }
    cmdInput.value = "";
    renderPalette("");
    cmdDialog.showModal();
    window.setTimeout(function () { cmdInput.focus(); }, 20);
  }

  function bindPalette() {
    cmdDialog = doc.getElementById("command-palette");
    if (!cmdDialog) return;
    cmdInput = doc.getElementById("cmd-input");
    cmdResults = doc.getElementById("cmd-results");
    cmdInput.addEventListener("input", function () { renderPalette(cmdInput.value); });
    cmdDialog.addEventListener("click", function (event) {
      if (event.target === cmdDialog) { cmdDialog.close(); return; }
      var item = event.target.closest ? event.target.closest("[data-cmd-index]") : null;
      if (item) runCommand(cmdRendered[parseInt(item.getAttribute("data-cmd-index"), 10)]);
    });
    cmdDialog.addEventListener("keydown", function (event) {
      if (!cmdRendered.length) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        cmdActive = (cmdActive + 1) % cmdRendered.length;
        updatePaletteHighlight();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        cmdActive = (cmdActive - 1 + cmdRendered.length) % cmdRendered.length;
        updatePaletteHighlight();
      } else if (event.key === "Enter") {
        event.preventDefault();
        runCommand(cmdRendered[cmdActive]);
      }
    });
    doc.querySelectorAll("[data-cmd-open]").forEach(function (button) {
      button.addEventListener("click", openPalette);
    });
  }

  function bindDrawer() {
    drawer = doc.getElementById("mobile-drawer");
    backdrop = doc.getElementById("drawer-backdrop");
    menuToggle = doc.getElementById("menu-toggle");
    if (!drawer || !menuToggle) return;
    menuToggle.addEventListener("click", function () {
      if (drawer.classList.contains("is-open")) closeDrawer(); else openDrawer();
    });
    var closeBtn = doc.getElementById("drawer-close");
    if (closeBtn) closeBtn.addEventListener("click", function () { closeDrawer(); });
    if (backdrop) backdrop.addEventListener("click", function () { closeDrawer(); });
    drawer.querySelectorAll("[data-nav]").forEach(function (link) {
      link.addEventListener("click", function () { closeDrawer(false); });
    });
    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) { closeDrawer(); return; }
      if (event.key !== "Tab" || !drawer.classList.contains("is-open")) return;
      var focusable = Array.prototype.slice.call(drawer.querySelectorAll('a[href], button:not([disabled]), input, select, textarea')).filter(function (el) { return el.offsetParent !== null; });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && doc.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && doc.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    if (window.matchMedia) {
      var desktop = window.matchMedia("(min-width: 1120px)");
      var onChange = function (event) { if (event.matches) closeDrawer(false); };
      if (desktop.addEventListener) desktop.addEventListener("change", onChange);
    }
  }

  function bindNavigation() {
    doc.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var anchor = event.target.closest ? event.target.closest("a[href]") : null;
      if (!anchor) return;
      var raw = anchor.getAttribute("href");
      if (!raw || raw.charAt(0) === "#" || anchor.hasAttribute("download") || anchor.getAttribute("target") === "_blank" || anchor.hasAttribute("data-no-transition")) return;
      if (/^(https?:|mailto:|tel:|javascript:)/i.test(raw)) return;
      var parsed;
      try { parsed = new URL(raw, window.location.href); } catch (error) { return; }
      var file = parsed.pathname.split("/").pop() || "index.html";
      if (file === currentFile() && parsed.search === window.location.search) {
        if (!parsed.hash) { event.preventDefault(); window.scrollTo({ top: 0, behavior: SP.ui.prefersReducedMotion() ? "auto" : "smooth" }); }
        return;
      }
      event.preventDefault();
      SP.sound.play("click");
      transitionNavigate(raw);
    });
  }

  function bindShortcuts() {
    doc.addEventListener("keydown", function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
      }
    });
    window.addEventListener("pageshow", function () { if (curtain) curtain.classList.remove("is-active"); });
  }

  SP.shell = {
    routes: ROUTES,
    mount: function () {
      var active = doc.body.getAttribute("data-page") || "home";
      var headerHost = doc.getElementById("site-header");
      if (headerHost) headerHost.outerHTML = headerMarkup(active);
      else doc.body.insertAdjacentHTML("afterbegin", headerMarkup(active));
      var footerHost = doc.getElementById("site-footer");
      if (footerHost) footerHost.outerHTML = footerMarkup();
      else doc.body.insertAdjacentHTML("beforeend", footerMarkup());
      doc.body.insertAdjacentHTML("beforeend",
        drawerMarkup(active) + paletteMarkup() +
        '<div class="scroll-progress" aria-hidden="true"><span id="scroll-progress-bar"></span></div>' +
        '<div class="page-curtain" id="page-curtain" aria-hidden="true"><div class="page-curtain__brand">' +
        '<span class="brand-mark" style="width:54px;height:54px;border-radius:16px">' + SP.ui.icon("cube") + "</span>" +
        "<span>Skill Proof <em style='color:var(--accent)'>3D</em></span><small>Loading experience</small></div></div>" +
        '<div class="toast-region" id="toast-region" aria-live="polite" aria-atomic="false"></div>'
      );
      headerEl = doc.getElementById("site-header-el");
      curtain = doc.getElementById("page-curtain");
      progressBar = doc.getElementById("scroll-progress-bar");
      bindDrawer();
      bindPalette();
      bindNavigation();
      bindShortcuts();
      updateSubCount(false);
      updateScrollUI();
      window.addEventListener("scroll", requestScrollUI, { passive: true });
      window.addEventListener("resize", requestScrollUI, { passive: true });
      window.addEventListener("sp:submissions", function (event) { updateSubCount(event.detail && typeof event.detail.bump === "boolean" ? event.detail.bump : true); });
      window.addEventListener("sp:data-reset", function () { updateSubCount(false); });
      window.addEventListener("load", requestScrollUI);
    }
  };

})();
