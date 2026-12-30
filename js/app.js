/* ==========================================================================
   Skill Proof 3D — Page Controllers
   One small controller per page, selected by <body data-page="...">.
   Depends on: storage.js, ui.js, three-scene.js, navbar.js, tables.js, forms.js
   ========================================================================== */
(function () {
  "use strict";

  var SP = (window.SP = window.SP || {});
  var doc = document;

  function byId(id) { return doc.getElementById(id); }
  function e(value) { return SP.ui.escapeHtml(value); }
  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }

  function pill(text, tone) {
    return '<span class="pill pill--' + tone + '">' + e(text) + "</span>";
  }

  /* ---------- Shared project UI ---------- */
  function projectCardHTML(project, index, mode) {
    var detail = mode === "home"
      ? '<a class="btn btn--ghost btn--sm" href="projects.html?project=' + encodeURIComponent(project.id) + '">Details ' + SP.ui.icon("arrow-right") + "</a>"
      : '<button type="button" class="btn btn--ghost btn--sm" data-project-open="' + e(project.id) + '">Details ' + SP.ui.icon("arrow-right") + "</button>";
    return '<article class="project-card tilt-card" data-tilt data-category="' + e(project.category) + '" data-project-id="' + e(project.id) + '" data-reveal style="--reveal-delay:' + (index * 70) + 'ms">' +
      '<div class="project-visual tone-' + e(project.tone) + '" aria-hidden="true">' +
      '<span class="visual-mesh"></span><span class="visual-orb"></span>' +
      '<span class="visual-code">' + e(project.code) + " / " + e(project.year) + "</span>" +
      '<span class="visual-glyph">' + SP.ui.icon(project.icon) + "</span>" +
      '<span class="visual-cat">' + e(project.categoryLabel) + "</span></div>" +
      '<div class="project-body">' +
      '<div class="project-kicker"><span>' + e(project.course) + '</span><span class="dot"></span><span>' + e(project.status) + "</span></div>" +
      "<h3>" + e(project.title) + "</h3>" +
      "<p>" + e(project.summary) + "</p>" +
      '<div class="tag-row">' + project.tech.map(function (tech) { return '<span class="tag">' + e(tech) + "</span>"; }).join("") + "</div>" +
      '<div class="project-foot"><span class="project-score"><strong>' + e(project.metrics[0].value) + "</strong>/100 " + e(project.metrics[0].label) + "</span>" + detail + "</div>" +
      "</div>" +
      '<span class="glare" aria-hidden="true"></span>' +
      "</article>";
  }

  function projectModalBody(project) {
    var specs = [
      ["Course / unit", project.course], ["Role", project.role], ["Timeline", project.duration],
      ["Team", project.team], ["Status", project.status], ["Year", project.year]
    ].map(function (pair) {
      return '<div class="spec"><span class="spec__k">' + e(pair[0]) + '</span><span class="spec__v">' + e(pair[1]) + "</span></div>";
    }).join("");
    var metrics = project.metrics.map(function (metric) {
      return '<div class="metric-row"><div class="metric-row__top"><span>' + e(metric.label) + "</span><strong>" + e(metric.value) + "/100</strong></div>" +
        '<div class="metric-track"><span style="--w:' + clamp(metric.value, 0, 100) + '%"></span></div></div>';
    }).join("");
    var features = project.features.map(function (feature) {
      return '<li>' + SP.ui.icon("check-circle") + "<span>" + e(feature) + "</span></li>";
    }).join("");
    return '<p class="modal__lead">' + e(project.description) + "</p>" +
      '<div class="modal__section"><h4>Specifications</h4><div class="modal__specs">' + specs + "</div></div>" +
      '<div class="modal__section"><h4>Live preview metrics</h4><div class="metric-list">' + metrics + "</div></div>" +
      '<div class="modal__section"><h4>Architecture notes</h4><p class="modal__lead" style="margin:0">' + e(project.architecture) + "</p></div>" +
      '<div class="modal__section"><h4>Key features</h4><ul class="feature-list">' + features + "</ul></div>" +
      '<div class="modal__section"><h4>Stack</h4><div class="tag-row">' + project.tech.map(function (tech) { return '<span class="tag">' + e(tech) + "</span>"; }).join("") + "</div></div>";
  }

  function openProject(id) {
    var project = SP.data.projects.filter(function (item) { return item.id === id; })[0];
    if (!project) return;
    SP.ui.openModal({
      eyebrow: e(project.code) + " · " + e(project.categoryLabel),
      title: e(project.title),
      body: projectModalBody(project),
      footer: '<button type="button" class="btn btn--ghost btn--sm" data-modal-close>Close</button>' +
        '<a class="btn btn--primary btn--sm" href="' + e(project.demo.href) + '" data-nav data-modal-close>' + e(project.demo.label) + " " + SP.ui.icon("arrow-right") + "</a>"
    });
  }

  /* ======================================================================
     HOME
     ====================================================================== */
  function initHome() {
    var canvas = byId("hero-canvas");
    var stage = byId("hero-stage");
    if (canvas && stage) {
      var scene = new SP.ThreeScene(canvas, { stage: stage, variant: "hero", density: SP.store.getPrefs().lab.density });
      SP.scenes.push(scene);
    }

    var featured = byId("featured-projects");
    if (featured) {
      featured.innerHTML = SP.data.projects.slice(0, 3).map(function (project, index) {
        return projectCardHTML(project, index, "home");
      }).join("");
      SP.ui.initReveal(featured);
    }

    var skillsHost = byId("home-skills");
    if (skillsHost) {
      var top = SP.data.skills.slice().sort(function (a, b) { return b.level - a.level; }).slice(0, 5);
      skillsHost.innerHTML = top.map(function (skill, index) {
        return '<div class="home-skill" data-reveal style="--reveal-delay:' + (index * 70) + 'ms">' +
          '<div class="home-skill__top"><span>' + e(skill.name) + "</span><strong>" + skill.level + "%</strong></div>" +
          '<div class="skill-bar" role="presentation"><span style="--w:' + skill.level + '%"></span></div></div>';
      }).join("");
      SP.ui.initReveal(skillsHost);
    }
  }

  /* ======================================================================
     ABOUT
     ====================================================================== */
  function initAbout() {
    var track = byId("timeline-track");
    if (track) {
      track.innerHTML = SP.data.timeline.map(function (item, index) {
        return '<article class="timeline-item" data-reveal style="--reveal-delay:' + (index * 70) + 'ms">' +
          '<div class="timeline-axis"><span class="timeline-dot" aria-hidden="true"></span></div>' +
          '<div class="timeline-card"><div class="timeline-top"><span class="timeline-year">' + e(item.year) + '</span><span class="timeline-tag">' + e(item.tag) + "</span></div>" +
          "<h3>" + e(item.title) + "</h3><p>" + e(item.text) + "</p></div></article>";
      }).join("");
      SP.ui.initReveal(track);
    }

    var grid = byId("architecture-grid");
    if (grid) {
      grid.innerHTML = SP.data.architecture.map(function (layer, index) {
        var panelId = "arch-panel-" + index;
        return '<article class="arch-card" data-reveal style="--reveal-delay:' + (index * 55) + 'ms">' +
          '<button type="button" class="arch-btn" aria-expanded="false" aria-controls="' + panelId + '">' +
          '<span class="arch-icon">' + SP.ui.icon(layer.icon) + "</span>" +
          '<span class="arch-card__head"><span class="arch-card__title">' + e(layer.title) + '</span><span class="arch-card__sub">' + e(layer.files) + "</span></span>" +
          SP.ui.icon("chevron-down", "arch-chevron") + "</button>" +
          '<div class="arch-detail" id="' + panelId + '" hidden><p>' + e(layer.desc) + "</p><ul>" +
          layer.points.map(function (point) { return "<li>" + e(point) + "</li>"; }).join("") + "</ul></div></article>";
      }).join("");
      grid.addEventListener("click", function (event) {
        var button = event.target.closest ? event.target.closest(".arch-btn") : null;
        if (!button) return;
        var card = button.closest(".arch-card");
        var panel = doc.getElementById(button.getAttribute("aria-controls"));
        var open = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!open));
        card.classList.toggle("is-open", !open);
        if (panel) panel.hidden = open;
        SP.sound.play("click");
      });
      SP.ui.initReveal(grid);
    }
  }

  /* ======================================================================
     SKILLS
     ====================================================================== */
  function skillTone(level) { return level >= 85 ? "success" : level >= 75 ? "accent" : "warn"; }
  function skillLabel(level) { return level >= 85 ? "Expert" : level >= 75 ? "Advanced" : level >= 60 ? "Proficient" : "Developing"; }
  function categoryLabel(id) {
    var found = SP.data.skillCategories.filter(function (cat) { return cat.id === id; })[0];
    return found ? found.label : id;
  }

  function initSkills() {
    var grid = byId("skills-grid");
    var chips = Array.prototype.slice.call(doc.querySelectorAll("[data-skill-cat]"));
    var active = "all";
    if (!grid) return;

    SP.data.skillCategories.forEach(function (cat) {
      var count = cat.id === "all" ? SP.data.skills.length : SP.data.skills.filter(function (skill) { return skill.category === cat.id; }).length;
      doc.querySelectorAll('[data-skill-count="' + cat.id + '"]').forEach(function (el) { el.textContent = String(count); });
    });

    function renderSkills() {
      var rows = SP.data.skills.filter(function (skill) { return active === "all" || skill.category === active; });
      grid.innerHTML = rows.map(function (skill, index) {
        return '<article class="skill-card" data-reveal="scale" style="--reveal-delay:' + (index * 55) + 'ms">' +
          '<div class="skill-card__head"><span class="skill-icon">' + SP.ui.icon(skill.icon) + "</span>" +
          '<div><h3 class="skill-card__title">' + e(skill.name) + '</h3><span class="skill-card__cat">' + e(categoryLabel(skill.category)) + "</span></div></div>" +
          '<div class="skill-ring" role="img" aria-label="' + e(skill.name) + ": " + skill.level + ' percent proficiency">' +
          '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="ring-track" cx="50" cy="50" r="42" pathLength="100"></circle>' +
          '<circle class="ring-value" cx="50" cy="50" r="42" pathLength="100" style="--val:' + skill.level + '"></circle></svg>' +
          '<span class="skill-ring__num">' + skill.level + "<small>%</small></span></div>" +
          "<p>" + e(skill.desc) + "</p>" +
          '<div class="skill-card__foot"><span>' + skill.years + " yrs practice</span>" + pill(skillLabel(skill.level), skillTone(skill.level)) + "</div></article>";
      }).join("");
      SP.ui.initReveal(grid);
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        active = chip.getAttribute("data-skill-cat");
        chips.forEach(function (other) {
          var on = other === chip;
          other.classList.toggle("is-active", on);
          other.setAttribute("aria-pressed", String(on));
        });
        renderSkills();
        SP.sound.play("click");
      });
    });
    renderSkills();

    /* Comparison cards */
    var compare = byId("compare-grid");
    if (compare) {
      compare.innerHTML = SP.data.comparisons.map(function (card, index) {
        var current = card.rows[0];
        var target = card.rows[1];
        return '<article class="compare-card" data-reveal style="--reveal-delay:' + (index * 80) + 'ms">' +
          '<div class="compare-head"><span class="compare-icon">' + SP.ui.icon(card.icon) + "</span><div><h3>" + e(card.title) + "</h3><p>" + e(card.subtitle) + "</p></div></div>" +
          '<div class="compare-list">' +
          '<div class="compare-row"><div class="compare-row__top"><span>' + e(current.label) + '</span><strong>' + current.value + '%</strong></div><div class="compare-bars"><div class="compare-bar compare-bar--current"><span style="--w:' + current.value + '%"></span></div></div></div>' +
          '<div class="compare-row"><div class="compare-row__top"><span>' + e(target.label) + '</span><strong>' + target.value + '%</strong></div><div class="compare-bars"><div class="compare-bar compare-bar--target"><span style="--w:' + target.value + '%"></span></div></div></div>' +
          "</div>" +
          '<div class="compare-legend"><span><i></i>Today</span><span><i></i>Target</span></div>' +
          '<p class="field-help" style="margin-top:.8rem">' + e(card.note) + "</p></article>";
      }).join("");
      SP.ui.initReveal(compare);
    }

    /* Proficiency simulator */
    var sim = {
      hours: byId("sim-hours"), projects: byId("sim-projects"), reviews: byId("sim-reviews"), level: byId("sim-level")
    };
    if (sim.hours && sim.projects && sim.reviews && sim.level) {
      var saved = SP.store.getPrefs().sim;
      var setRangeFill = function (input) {
        var min = parseFloat(input.min), max = parseFloat(input.max);
        var pct = ((parseFloat(input.value) - min) / (max - min)) * 100;
        input.style.setProperty("--fill", pct + "%");
      };
      var outMap = {
        hours: doc.querySelector('[data-sim-out="hours"]'), projects: doc.querySelector('[data-sim-out="projects"]'), reviews: doc.querySelector('[data-sim-out="reviews"]')
      };
      var updateSim = function (persist) {
        var hours = clamp(parseInt(sim.hours.value, 10) || 1, 1, 25);
        var projects = clamp(parseInt(sim.projects.value, 10) || 0, 0, 10);
        var reviews = clamp(parseInt(sim.reviews.value, 10) || 0, 0, 10);
        var level = ["basic", "mid", "advanced"].indexOf(sim.level.value) !== -1 ? sim.level.value : "mid";
        var bump = level === "advanced" ? 16 : level === "mid" ? 8 : 0;
        var score = clamp(Math.round(22 + hours * 1.5 + projects * 3.2 + reviews * 1.4 + bump), 0, 100);
        var ui = clamp(Math.round(30 + hours * 2.2 + projects * 1.5 + (level === "advanced" ? 8 : level === "mid" ? 4 : 0)), 0, 100);
        var projectSkills = clamp(Math.round(15 + projects * 7 + reviews * 1.6 + (level === "advanced" ? 10 : level === "mid" ? 5 : 0)), 0, 100);
        var teamwork = clamp(Math.round(25 + reviews * 6 + hours * 0.8 + (level === "advanced" ? 6 : level === "mid" ? 3 : 0)), 0, 100);
        var label = score >= 90 ? "Expert" : score >= 78 ? "Advanced" : score >= 62 ? "Confident" : score >= 45 ? "Developing" : "Foundation";
        var text = score >= 90 ? "You can lead a full project and defend every engineering choice."
          : score >= 78 ? "Strong profile. Rehearse the live demo and document your trade-offs."
          : score >= 62 ? "Solid base. Add one complete project and a few peer reviews to move up."
          : score >= 45 ? "You are building momentum. Finish the core pages, then revisit tables and forms."
          : "Start small: complete the HTML/CSS shell, then add one interactive feature per week.";
        if (outMap.hours) outMap.hours.textContent = hours + (hours === 1 ? " hr / week" : " hrs / week");
        if (outMap.projects) outMap.projects.textContent = String(projects);
        if (outMap.reviews) outMap.reviews.textContent = String(reviews);
        [sim.hours, sim.projects, sim.reviews].forEach(setRangeFill);
        var scoreEl = byId("sim-score"); if (scoreEl) scoreEl.textContent = String(score);
        var ringEl = byId("sim-ring"); if (ringEl) ringEl.style.strokeDasharray = score + " 100";
        var levelEl = byId("sim-level-label"); if (levelEl) levelEl.textContent = label;
        var textEl = byId("sim-text"); if (textEl) textEl.textContent = text;
        [["ui", ui], ["projects", projectSkills], ["team", teamwork]].forEach(function (pair) {
          var valEl = byId("sim-b-" + pair[0]); if (valEl) valEl.textContent = pair[1] + "%";
          var barEl = doc.querySelector('[data-sim-bar="' + pair[0] + '"]'); if (barEl) barEl.style.setProperty("--w", pair[1] + "%");
        });
        if (persist) SP.store.updatePrefs({ sim: { hours: hours, projects: projects, reviews: reviews, level: level } });
      };
      sim.hours.value = String(saved.hours);
      sim.projects.value = String(saved.projects);
      sim.reviews.value = String(saved.reviews);
      sim.level.value = ["basic", "mid", "advanced"].indexOf(saved.level) !== -1 ? saved.level : "mid";
      [sim.hours, sim.projects, sim.reviews].forEach(function (input) { input.addEventListener("input", function () { updateSim(true); }); });
      sim.level.addEventListener("change", function () { updateSim(true); });
      var resetBtn = byId("sim-reset");
      if (resetBtn) resetBtn.addEventListener("click", function () {
        sim.hours.value = "8"; sim.projects.value = "3"; sim.reviews.value = "4"; sim.level.value = "mid";
        updateSim(true);
        SP.ui.toast("Simulator reset to the starting profile.", { type: "info", title: "Simulator reset" });
      });
      updateSim(false);
    }
  }

  /* ======================================================================
     PROJECTS
     ====================================================================== */
  function initProjects() {
    var grid = byId("projects-grid");
    if (!grid) return;
    var search = byId("project-search");
    var techSelect = byId("project-tech");
    var chips = Array.prototype.slice.call(doc.querySelectorAll("[data-project-cat]"));
    var result = byId("project-result");
    var state = { category: "all", tech: "all", query: "" };

    var techSet = {};
    SP.data.projects.forEach(function (p) { p.tech.forEach(function (t) { techSet[t] = true; }); });
    var techs = Object.keys(techSet).sort(function (a, b) { return a.localeCompare(b); });
    if (techSelect) {
      techSelect.innerHTML = '<option value="all">All technologies</option>' + techs.map(function (t) {
        return '<option value="' + e(t) + '">' + e(t) + "</option>";
      }).join("");
      techSelect.addEventListener("change", function () {
        state.tech = techSelect.value;
        renderProjects();
      });
    }

    chips.forEach(function (chip) {
      var cat = chip.getAttribute("data-project-cat");
      var count = cat === "all" ? SP.data.projects.length : SP.data.projects.filter(function (p) { return p.category === cat; }).length;
      var badge = chip.querySelector("[data-project-count]");
      if (badge) badge.textContent = String(count);
      chip.addEventListener("click", function () {
        state.category = cat;
        chips.forEach(function (other) {
          var on = other === chip;
          other.classList.toggle("is-active", on);
          other.setAttribute("aria-pressed", String(on));
        });
        renderProjects();
        SP.sound.play("click");
      });
    });

    if (search) search.addEventListener("input", function () {
      state.query = search.value;
      renderProjects();
    });

    function resetFilters() {
      state.category = "all"; state.tech = "all"; state.query = "";
      if (search) search.value = "";
      if (techSelect) techSelect.value = "all";
      chips.forEach(function (chip) {
        var on = chip.getAttribute("data-project-cat") === "all";
        chip.classList.toggle("is-active", on);
        chip.setAttribute("aria-pressed", String(on));
      });
      renderProjects();
    }

    function renderProjects() {
      var tokens = state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
      var rows = SP.data.projects.filter(function (p) {
        if (state.category !== "all" && p.category !== state.category) return false;
        if (state.tech !== "all" && p.tech.indexOf(state.tech) === -1) return false;
        if (!tokens.length) return true;
        var haystack = [p.title, p.summary, p.description, p.categoryLabel, p.course, p.role, p.tech.join(" ")].join(" ").toLowerCase();
        return tokens.every(function (token) { return haystack.indexOf(token) !== -1; });
      });
      if (result) result.innerHTML = "Showing <strong>" + rows.length + "</strong> of <strong>" + SP.data.projects.length + "</strong> projects" +
        (state.category !== "all" ? " · " + e(categoryNameForProject(state.category)) : "") +
        (state.tech !== "all" ? " · stack: " + e(state.tech) : "");
      if (!rows.length) {
        grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1" data-reveal><span data-icon="search"></span><strong>No projects match these filters</strong>' +
          '<p>Try a shorter search, another category or a different technology.</p>' +
          '<button type="button" class="btn btn--soft btn--sm" data-project-reset style="margin-top:1rem">' + SP.ui.icon("rotate") + "Reset filters</button></div>";
      } else {
        grid.innerHTML = rows.map(function (p, index) { return projectCardHTML(p, index, "modal"); }).join("");
      }
      SP.ui.initReveal(grid);
    }

    function categoryNameForProject(id) {
      var found = SP.data.projects.filter(function (p) { return p.category === id; })[0];
      return found ? found.categoryLabel : id;
    }

    grid.addEventListener("click", function (event) {
      var openBtn = event.target.closest ? event.target.closest("[data-project-open]") : null;
      if (openBtn) { openProject(openBtn.getAttribute("data-project-open")); return; }
      var resetBtn = event.target.closest ? event.target.closest("[data-project-reset]") : null;
      if (resetBtn) resetFilters();
    });

    renderProjects();

    var wanted = null;
    try { wanted = new URLSearchParams(window.location.search).get("project"); } catch (error) { wanted = null; }
    if (wanted && SP.data.projects.some(function (p) { return p.id === wanted; })) {
      window.setTimeout(function () { openProject(wanted); }, 220);
    }
  }

  /* ======================================================================
     SCHEDULE — Data Command Center
     ====================================================================== */
  function deliverableTone(status) {
    return status === "Completed" ? "success" : status === "In Progress" ? "info" : status === "Overdue" ? "danger" : "muted";
  }
  function priorityTone(priority) {
    return priority === "High" ? "danger" : priority === "Medium" ? "warn" : "muted";
  }
  function benchmarkTone(status) {
    return status === "Above Target" ? "success" : status === "Near Target" ? "warn" : "danger";
  }

  function initSchedule() {
    var deliverablesHost = byId("deliverables-table");
    var benchmarksHost = byId("benchmarks-table");
    if (!deliverablesHost || !benchmarksHost) return;

    var deliverableTable = new SP.DataTable(deliverablesHost, {
      name: "deliverables",
      caption: "Course deliverables and milestones with status, progress and due dates",
      searchPlaceholder: "Search milestones, courses, owners…",
      searchKeys: ["code", "title", "course", "type", "status", "priority", "owner", "summary", "due"],
      filterLabel: "Filter deliverables by status",
      filterAllLabel: "All statuses",
      filterKey: "status",
      filterOptions: [
        { value: "Completed", label: "Completed" }, { value: "In Progress", label: "In Progress" },
        { value: "Scheduled", label: "Scheduled" }, { value: "Overdue", label: "Overdue" }
      ],
      initialSort: [{ key: "due", dir: "asc" }],
      pageSize: 5,
      pageSizes: [5, 10, 20],
      paginationLabel: "Deliverables pagination",
      exportName: "skill-proof-deliverables",
      getRows: function () { return SP.store.getDeliverables(); },
      rowId: function (row) { return row.id; },
      rowTitle: function (row) { return row.code + " " + row.title; },
      columns: [
        {
          key: "code", label: "ID", sortable: true,
          render: function (row) { return '<span class="dt-code">' + e(row.code) + "</span>"; },
          csv: function (row) { return row.code; }
        },
        {
          key: "title", label: "Milestone", sortable: true,
          render: function (row) { return '<div class="dt-cell-title"><strong>' + e(row.title) + "</strong><small>" + e(row.type) + " · " + e(row.owner) + "</small></div>"; },
          csv: function (row) { return row.title; }
        },
        {
          key: "course", label: "Course / Unit", sortable: true,
          render: function (row) { return e(row.course); },
          csv: function (row) { return row.course; }
        },
        {
          key: "status", label: "Status", sortable: true,
          render: function (row) { return pill(row.status, deliverableTone(row.status)); },
          csv: function (row) { return row.status; }
        },
        {
          key: "progress", label: "Progress", sortable: true, type: "number",
          render: function (row) {
            var value = clamp(Number(row.progress) || 0, 0, 100);
            return '<div class="progress-cell"><strong>' + value + '%</strong><span class="progress-track" role="presentation"><span style="--w:" + value + "%"></span></span></div>';
          },
          csv: function (row) { return row.progress + "%"; }
        },
        {
          key: "due", label: "Due date", sortable: true, type: "date",
          render: function (row) { return '<span class="num">' + e(SP.ui.formatDate(row.due)) + "</span>"; },
          csv: function (row) { return row.due; }
        },
        {
          key: "priority", label: "Priority", sortable: true,
          render: function (row) { return pill(row.priority, priorityTone(row.priority)); },
          csv: function (row) { return row.priority; }
        }
      ],
      renderDrawer: function (row) {
        return '<div class="dt-drawer__grid"><div><div class="dt-drawer__title">Scope</div><p>' + e(row.summary) + "</p>" +
          '<div class="dt-drawer__meta" style="margin-top:.7rem"><span class="tag">Owner: ' + e(row.owner) + '</span><span class="tag">Type: ' + e(row.type) + '</span><span class="tag">Due: ' + e(SP.ui.formatDate(row.due)) + "</span></div></div>" +
          '<div><div class="dt-drawer__title">Checklist</div><ul class="dt-drawer__list">' +
          (row.details || []).map(function (item) { return "<li>" + SP.ui.icon("check") + "<span>" + e(item) + "</span></li>"; }).join("") + "</ul></div></div>";
      }
    });

    var benchmarkTable = new SP.DataTable(benchmarksHost, {
      name: "benchmarks",
      caption: "Weighted evaluation matrix with scores, targets, gaps and action notes",
      searchPlaceholder: "Search benchmarks, notes or actions…",
      searchKeys: ["axis", "indicator", "status", "note", "action"],
      filterLabel: "Filter benchmarks by status",
      filterAllLabel: "All statuses",
      filterKey: "status",
      filterOptions: [
        { value: "Above Target", label: "Above Target" }, { value: "Near Target", label: "Near Target" }, { value: "Needs Work", label: "Needs Work" }
      ],
      initialSort: [{ key: "weight", dir: "desc" }],
      pageSize: 5,
      pageSizes: [5, 10, 20],
      paginationLabel: "Evaluation matrix pagination",
      exportName: "skill-proof-evaluation",
      getRows: function () { return SP.store.getBenchmarks(); },
      rowId: function (row) { return row.id; },
      rowTitle: function (row) { return row.axis + " — " + row.indicator; },
      columns: [
        {
          key: "axis", label: "Area", sortable: true,
          render: function (row) { return '<div class="dt-cell-title"><strong>' + e(row.axis) + "</strong><small>weight " + row.weight + "%</small></div>"; },
          csv: function (row) { return row.axis; }
        },
        {
          key: "indicator", label: "Indicator", sortable: true,
          render: function (row) { return e(row.indicator); },
          csv: function (row) { return row.indicator; }
        },
        {
          key: "weight", label: "Weight", sortable: true, type: "number",
          render: function (row) { return '<span class="num">' + row.weight + "%</span>"; },
          csv: function (row) { return row.weight; }
        },
        {
          key: "score", label: "Score", sortable: true, type: "number",
          render: function (row) { return '<strong class="num" style="color:var(--text)">' + row.score + "</strong><span class="muted"> / 100</span>"; },
          csv: function (row) { return row.score; }
        },
        {
          key: "target", label: "Target", sortable: true, type: "number",
          render: function (row) { return '<span class="num">' + row.target + "</span>"; },
          csv: function (row) { return row.target; }
        },
        {
          key: "gap", label: "Gap", sortable: true, type: "number",
          sortValue: function (row) { return Number(row.score) - Number(row.target); },
          render: function (row) {
            var gap = Number(row.score) - Number(row.target);
            var cls = gap > 0 ? "gap--pos" : gap < 0 ? "gap--neg" : "gap--zero";
            return '<span class="num ' + cls + '">' + (gap > 0 ? "+" : "") + gap + "</span>";
          },
          csv: function (row) { return Number(row.score) - Number(row.target); }
        },
        {
          key: "status", label: "Status", sortable: true,
          render: function (row) { return pill(row.status, benchmarkTone(row.status)); },
          csv: function (row) { return row.status; }
        }
      ],
      renderDrawer: function (row) {
        return '<div class="dt-drawer__grid"><div><div class="dt-drawer__title">Evidence &amp; notes</div><p>' + e(row.note) + "</p></div>" +
          '<div><div class="dt-drawer__title">Next action</div><p>' + e(row.action) + "</p>" +
          '<div class="dt-drawer__meta" style="margin-top:.7rem"><span class="tag">Weight: ' + row.weight + '%</span><span class="tag">Score: ' + row.score + '</span><span class="tag">Target: ' + row.target + "</span></div></div></div>";
      }
    });

    function updateKpis() {
      var rows = SP.store.getDeliverables();
      var benchmarks = SP.store.getBenchmarks();
      var done = rows.filter(function (r) { return r.status === "Completed"; }).length;
      var active = rows.filter(function (r) { return r.status === "In Progress" || r.status === "Overdue"; }).length;
      var weightTotal = benchmarks.reduce(function (sum, r) { return sum + (Number(r.weight) || 0); }, 0);
      var weighted = weightTotal ? benchmarks.reduce(function (sum, r) { return sum + (Number(r.score) || 0) * (Number(r.weight) || 0); }, 0) / weightTotal : 0;
      var set = function (id, value) { var el = byId(id); if (el) el.textContent = value; };
      set("kpi-total", String(rows.length));
      set("kpi-done", String(done));
      set("kpi-active", String(active));
      set("kpi-weighted", weighted.toFixed(1));
    }

    var resetBtn = byId("reset-demo");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        SP.ui.confirm({
          title: "Reset all demo data?",
          message: "Deliverables, benchmarks, saved requests and lab registrations will return to the original seed rows. Theme and simulator settings stay unchanged.",
          confirmText: "Reset demo data",
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          SP.store.resetDemoData();
          deliverableTable.refresh();
          benchmarkTable.refresh();
          updateKpis();
          SP.ui.toast("Tables, requests and registrations were restored to the seed data.", { type: "success", title: "Demo data reset" });
          SP.sound.play("confirm");
        });
      });
    }
    updateKpis();
  }

  /* ======================================================================
     LAB — Interactive Sandbox
     ====================================================================== */
  function initLab() {
    var canvas = byId("lab-canvas");
    var stage = byId("lab-stage");
    var scene = null;
    if (canvas && stage) {
      scene = new SP.ThreeScene(canvas, { stage: stage, variant: "lab", density: SP.store.getPrefs().lab.density });
      SP.scenes.push(scene);
    }

    /* ---------- Playground controls ---------- */
    var inputs = { density: byId("lab-density"), tilt: byId("lab-tilt"), glow: byId("lab-glow") };
    var setRangeFill = function (input) {
      if (!input) return;
      var min = parseFloat(input.min), max = parseFloat(input.max);
      input.style.setProperty("--fill", (((parseFloat(input.value) - min) / (max - min)) * 100).toFixed(1) + "%");
    };
    function readLabControls() {
      return {
        density: clamp(parseInt(inputs.density.value, 10) || 65, 20, 100),
        tilt: clamp(parseInt(inputs.tilt.value, 10) || 0, 0, 18),
        glow: clamp(parseInt(inputs.glow.value, 10) || 70, 20, 120)
      };
    }
    function applyLabControls(values) {
      if (inputs.density) { inputs.density.value = String(values.density); setRangeFill(inputs.density); }
      if (inputs.tilt) { inputs.tilt.value = String(values.tilt); setRangeFill(inputs.tilt); }
      if (inputs.glow) { inputs.glow.value = String(values.glow); setRangeFill(inputs.glow); }
      doc.documentElement.style.setProperty("--tilt-max", values.tilt + "deg");
      doc.documentElement.style.setProperty("--glow-strength", (values.glow / 100).toFixed(2));
      var setText = function (selector, text) { doc.querySelectorAll(selector).forEach(function (el) { el.textContent = text; }); };
      setText('[data-lab-out="density"]', values.density + "%");
      setText('[data-lab-out="tilt"]', values.tilt + "°");
      setText('[data-lab-out="glow"]', values.glow + "%");
      setText('[data-readout="density"]', values.density + "%");
      setText('[data-readout="tilt"]', values.tilt + "°");
      setText('[data-readout="glow"]', (values.glow / 100).toFixed(2) + "×");
      if (scene) scene.setDensity(values.density);
    }
    applyLabControls(SP.store.getPrefs().lab);
    [inputs.density, inputs.tilt, inputs.glow].forEach(function (input) {
      if (!input) return;
      input.addEventListener("input", function () {
        var values = readLabControls();
        applyLabControls(values);
        SP.store.updatePrefs({ lab: values });
      });
    });
    var resetLab = byId("lab-reset");
    if (resetLab) {
      resetLab.addEventListener("click", function () {
        var defaults = { density: 65, tilt: 9, glow: 70 };
        applyLabControls(defaults);
        SP.store.updatePrefs({ lab: defaults });
        SP.ui.applyTheme("crimson", { announce: false });
        SP.ui.toast("Theme preset and 3D controls are back to the defaults.", { type: "info", title: "Lab reset" });
      });
    }

    /* ---------- Self-assessment ---------- */
    var assessList = byId("assess-list");
    if (assessList) {
      assessList.innerHTML = SP.data.assessment.map(function (statement, index) {
        return '<label class="assess-item" for="assess-' + index + '"><input type="checkbox" id="assess-' + index + '" data-assess-index="' + index + '" value="' + index + '"><span>' + e(statement) + "</span></label>";
      }).join("");
      var boxes = Array.prototype.slice.call(assessList.querySelectorAll("input[data-assess-index]"));
      var savedNote = byId("assess-saved");
      var assessInfo = function (score) {
        if (score === 0) return { label: "Not started", text: "Tick each statement you can already do. The score updates as you go." };
        if (score >= 80) return { label: "Defense Ready", text: "You can defend every requirement. Rehearse the live demo and the Low-RAM Eco toggle once more." };
        if (score >= 60) return { label: "Confident", text: "You are close. Rehearse explaining the 3D loop, validation rules and multi-column sorting." };
        if (score >= 40) return { label: "Developing", text: "You can build pages. Practice forms, tables and state until each part feels automatic." };
        return { label: "Foundation", text: "Start with HTML, CSS and JavaScript fundamentals, then revisit this checklist." };
      };
      var currentScore = 0;
      var updateAssessment = function (markDirty) {
        var answers = {};
        var checked = 0;
        boxes.forEach(function (box) {
          if (box.checked) { checked++; answers[box.getAttribute("data-assess-index")] = true; }
        });
        currentScore = checked * 20;
        var info = assessInfo(currentScore);
        var scoreEl = byId("assess-score"); if (scoreEl) scoreEl.innerHTML = currentScore + "<small>/100</small>";
        var labelEl = byId("assess-label"); if (labelEl) labelEl.textContent = info.label;
        var textEl = byId("assess-text"); if (textEl) textEl.textContent = info.text;
        var barEl = byId("assess-meter-bar"); if (barEl) barEl.style.setProperty("--w", currentScore + "%");
        if (markDirty && savedNote) {
          savedNote.textContent = "Unsaved changes · click Save result";
          savedNote.classList.remove("is-saved");
        }
        return { score: currentScore, answers: answers };
      };
      var prefs = SP.store.getPrefs().assessment || {};
      boxes.forEach(function (box) {
        if (prefs.answers && prefs.answers[box.getAttribute("data-assess-index")]) box.checked = true;
        box.addEventListener("change", function () { updateAssessment(true); SP.sound.play("click"); });
      });
      updateAssessment(false);
      if (savedNote) {
        if (prefs.updatedAt) {
          savedNote.textContent = "Saved locally · " + SP.ui.formatDate(prefs.updatedAt, true);
          savedNote.classList.add("is-saved");
        } else {
          savedNote.textContent = "Not saved yet";
        }
      }
      var saveAssess = byId("assess-save");
      if (saveAssess) {
        saveAssess.addEventListener("click", function () {
          var result = updateAssessment(false);
          result.updatedAt = new Date().toISOString();
          SP.store.updatePrefs({ assessment: result });
          if (savedNote) {
            savedNote.textContent = "Saved locally · " + SP.ui.formatDate(result.updatedAt, true);
            savedNote.classList.add("is-saved");
          }
          SP.ui.toast("Assessment saved with a score of " + result.score + "/100.", { type: "success", title: "Result saved" });
          SP.sound.play("confirm");
        });
      }
    }

    /* ---------- Workshop registration builder ---------- */
    var regForm = byId("lab-register-form");
    if (regForm) {
      var reg = { name: byId("reg-name"), email: byId("reg-email"), session: byId("reg-session") };
      var regErrorIds = { name: "err-reg-name", email: "err-reg-email", session: "err-reg-session" };
      reg.session.innerHTML = '<option value="">Choose a session…</option>' + SP.data.sessions.map(function (session) {
        return '<option value="' + e(session.id) + '">' + e(session.title) + " — " + e(SP.ui.formatDate(session.date)) + " · " + e(session.time) + "</option>";
      }).join("");
      var setRegError = function (key, message) {
        var box = byId(regErrorIds[key]);
        if (message) {
          if (box) { box.innerHTML = SP.ui.icon("alert") + "<span>" + e(message) + "</span>"; box.classList.add("is-visible"); }
          reg[key].setAttribute("aria-invalid", "true");
        } else {
          if (box) { box.classList.remove("is-visible"); box.innerHTML = ""; }
          reg[key].removeAttribute("aria-invalid");
        }
      };
      var validateReg = function (key, silent) {
        var message = "";
        if (key === "name") message = SP.forms.validators.name(reg.name.value);
        else if (key === "email") message = SP.forms.validators.email(reg.email.value);
        else if (key === "session") {
          var exists = SP.data.sessions.some(function (s) { return s.id === reg.session.value; });
          if (!exists) message = "Choose a workshop session from the list.";
        }
        setRegError(key, message);
        if (message && !silent) SP.sound.play("error");
        return !message;
      };
      Object.keys(reg).forEach(function (key) {
        reg[key].addEventListener("blur", function () { validateReg(key, true); });
        reg[key].addEventListener("input", function () { if (reg[key].getAttribute("aria-invalid") === "true") validateReg(key, true); });
        reg[key].addEventListener("change", function () { if (key === "session" && reg[key].getAttribute("aria-invalid") === "true") validateReg(key, true); });
      });
      regForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var firstBad = null;
        ["name", "email", "session"].forEach(function (key) {
          var ok = validateReg(key, false);
          if (!ok && !firstBad) firstBad = key;
        });
        if (firstBad) {
          reg[firstBad].focus();
          return;
        }
        var session = SP.data.sessions.filter(function (s) { return s.id === reg.session.value; })[0];
        var record = SP.store.addRegistration({ name: reg.name.value.trim(), email: reg.email.value.trim(), sessionId: session.id });
        if (!record) {
          SP.ui.toast("Storage is full or unavailable. The registration was not saved.", { type: "error", title: "Could not save" });
          return;
        }
        regForm.reset();
        Object.keys(reg).forEach(function (key) { setRegError(key, ""); });
        SP.ui.toast("Seat reserved for " + session.title + " on " + SP.ui.formatDate(session.date) + ". Saved on this device.", { type: "success", title: "Registration saved" });
        SP.sound.play("confirm");
        reg.name.focus();
      });

      var regList = byId("registrations-list");
      var regCount = byId("registrations-count");
      var renderRegistrations = function () {
        if (!regList) return;
        var rows = SP.store.getRegistrations().slice().sort(function (a, b) { return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(); });
        if (regCount) regCount.innerHTML = "<strong>" + rows.length + "</strong> " + (rows.length === 1 ? "reserved seat" : "reserved seats") + " on this device";
        if (!rows.length) {
          regList.innerHTML = '<div class="empty-state sub-empty">' + SP.ui.icon("calendar") + "<strong>No registrations yet</strong><p>Your first reserved workshop will appear here.</p></div>";
          return;
        }
        regList.innerHTML = rows.map(function (row) {
          var session = SP.data.sessions.filter(function (s) { return s.id === row.sessionId; })[0] || { title: "Workshop session", date: "", time: "", mode: "" };
          var initials = String(row.name || "?").trim().split(/\s+/).slice(0, 2).map(function (part) { return part.charAt(0).toUpperCase(); }).join("") || "?";
          return '<article class="reg-item" data-reg-id="' + e(row.id) + '">' +
            '<div class="sub-card__head"><span class="sub-avatar" aria-hidden="true">' + e(initials) + '</span><div class="sub-card__who"><h3>' + e(row.name) + "</h3><p>" + e(row.email) + '</p></div><span class="pill pill--success">Confirmed</span></div>' +
            '<div class="reg-session"><strong>' + e(session.title) + '</strong><span>' + SP.ui.icon("calendar") + " " + e(SP.ui.formatDate(session.date)) + " · " + e(session.time) + " · " + e(session.mode) + "</span></div>" +
            '<div class="sub-card__foot"><span class="sub-card__date">Registered ' + e(SP.ui.formatDate(row.createdAt, true)) + '</span>' +
            '<div class="sub-card__actions"><button type="button" class="btn btn--danger btn--sm" data-reg-delete="' + e(row.id) + '">' + SP.ui.icon("trash") + "Remove</button></div></div></article>";
        }).join("");
      };
      regList.addEventListener("click", function (event) {
        var button = event.target.closest ? event.target.closest("[data-reg-delete]") : null;
        if (!button) return;
        var id = button.getAttribute("data-reg-delete");
        var row = SP.store.getRegistrations().filter(function (item) { return item.id === id; })[0];
        if (!row) return;
        SP.ui.confirm({
          title: "Remove this registration?",
          message: "The reserved seat for " + row.name + " will be removed from this device.",
          confirmText: "Remove registration",
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          SP.store.deleteRegistration(id);
          SP.ui.toast("The registration for " + row.name + " was removed.", { type: "success", title: "Registration removed" });
          SP.sound.play("confirm");
        });
      });
      window.addEventListener("sp:registrations", renderRegistrations);
      window.addEventListener("sp:data-reset", renderRegistrations);
      renderRegistrations();
    }
  }

  /* ======================================================================
     CONTACT — Intake + Saved Submissions Manager
     ====================================================================== */
  function initContact() {
    var formEl = byId("intake-form");
    if (!formEl) return;
    var form = new SP.forms.ContactForm(formEl);
    SP.forms.contactForm = form;
    var managerEl = byId("submissions-manager");
    if (managerEl) {
      SP.forms.submissionsManager = new SP.forms.SubmissionsManager(managerEl, {
        onEdit: function (id) { form.loadSubmission(id); }
      });
    }
  }

  /* ======================================================================
     Boot
     ====================================================================== */
  var PAGES = {
    home: initHome,
    about: initAbout,
    skills: initSkills,
    projects: initProjects,
    schedule: initSchedule,
    lab: initLab,
    contact: initContact
  };

  function boot() {
    SP.store.init();
    SP.shell.mount();
    SP.ui.init();
    var page = doc.body.getAttribute("data-page") || "home";
    if (PAGES[page]) {
      try { PAGES[page](); }
      catch (error) {
        if (window.console && console.error) console.error("[Skill Proof 3D] Page init failed:", error);
      }
    }
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

})();
