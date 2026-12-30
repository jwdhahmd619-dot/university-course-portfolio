/* ==========================================================================
   Skill Proof 3D — UI Helpers
   Icons, toasts, modals, theming, performance mode, reveal/counters, tilt.
   ========================================================================== */
(function () {
  "use strict";

  var SP = (window.SP = window.SP || {});
  var doc = document;

  var ICONS = {
    cube: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3 7 9 5 9-5M12 12v10"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".6" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".6" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".6" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".6" fill="currentColor"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.3A4.7 4.7 0 0 0 22 10.8 10 10 0 0 0 12 2Z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
    sparkles: '<path d="m12 3-1.9 5.1L5 10l5.1 1.9L12 17l1.9-5.1L19 10l-5.1-1.9Z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
    wave: '<path d="M2 12h3l2-7 4 14 3-10 2 3h6"/>',
    server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01"/>',
    git: '<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="9" r="2.5"/><path d="M6 7.5v9M18 11.5c0 3-12 1.5-12 5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    "arrow-right": '<path d="M5 12h14M12 5l7 7-7 7"/>',
    "arrow-left": '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    "arrow-up": '<path d="M12 19V5M5 12l7-7 7 7"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    "map-pin": '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
    "volume-x": '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m22 9-6 6M16 9l6 6"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5L22 3Z"/>',
    "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
    "check-circle": '<circle cx="12" cy="12" r="10"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2l-5-4.9 6.9-1L12 2Z"/>'
  };

  function icon(name, extraClass) {
    var body = ICONS[name] || ICONS.sparkles;
    return '<svg class="icon ' + (extraClass || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + body + "</svg>";
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function csrfSafe(value) {
    return escapeHtml(value).replace(/`/g, "&#96;");
  }

  function $(selector, root) { return (root || doc).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(selector)); }

  function debounce(fn, wait) {
    var timer;
    return function () {
      var context = this;
      var args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(context, args); }, wait || 120);
    };
  }

  function cssVar(name) {
    return getComputedStyle(doc.documentElement).getPropertyValue(name).trim();
  }

  function formatDate(value, withTime) {
    if (!value) return "—";
    var date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value + "T00:00:00") : new Date(value);
    if (isNaN(date.getTime())) return String(value);
    var options = { day: "2-digit", month: "short", year: "numeric" };
    if (withTime) { options.hour = "2-digit"; options.minute = "2-digit"; }
    try { return new Intl.DateTimeFormat("en-US", options).format(date); }
    catch (error) { return date.toISOString().slice(0, 10); }
  }

  function formatBytes(bytes) {
    if (!bytes && bytes !== 0) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function download(filename, content, mime) {
    var blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = doc.createElement("a");
    link.href = url;
    link.download = filename;
    link.style.display = "none";
    doc.body.appendChild(link);
    link.click();
    setTimeout(function () {
      URL.revokeObjectURL(url);
      if (link.parentNode) link.parentNode.removeChild(link);
    }, 800);
  }

  function hydrateIcons(root) {
    $$("[data-icon]", root || doc).forEach(function (el) {
      if (el.dataset.iconDone === "1") return;
      var name = el.getAttribute("data-icon");
      var label = el.getAttribute("data-icon-label");
      if (label) {
        el.innerHTML = icon(name);
        el.setAttribute("role", "img");
        el.setAttribute("aria-label", label);
      } else {
        el.innerHTML = icon(name);
      }
      el.dataset.iconDone = "1";
    });
  }

  /* ---------- Toasts ---------- */
  var toastTimers = [];
  function toast(message, opts) {
    if (typeof opts === "string") opts = { type: opts };
    opts = opts || {};
    var region = doc.getElementById("toast-region");
    if (!region) {
      region = doc.createElement("div");
      region.id = "toast-region";
      region.className = "toast-region";
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-atomic", "false");
      doc.body.appendChild(region);
    }
    var type = opts.type || "info";
    var iconName = type === "success" ? "check-circle" : type === "error" ? "alert" : "info";
    var el = doc.createElement("div");
    el.className = "toast toast--" + type;
    el.setAttribute("role", "status");
    el.innerHTML =
      '<span class="toast__icon">' + icon(iconName) + "</span>" +
      '<span class="toast__body">' +
      (opts.title ? '<strong class="toast__title">' + escapeHtml(opts.title) + "</strong>" : "") +
      '<span class="toast__msg">' + escapeHtml(message) + "</span></span>" +
      '<button type="button" class="toast__close" aria-label="Dismiss notification">' + icon("close") + "</button>";
    var remove = function () {
      if (!el.parentNode) return;
      el.classList.add("is-leaving");
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
    };
    el.querySelector(".toast__close").addEventListener("click", remove);
    region.appendChild(el);
    var timer = setTimeout(remove, opts.duration || 4200);
    toastTimers.push(timer);
    return el;
  }
  window.addEventListener("sp:clear-toasts", function () {
    toastTimers.forEach(clearTimeout);
    toastTimers = [];
  });

  /* ---------- Native dialogs: confirm + generic modal ---------- */
  function confirmDialog(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var dialog = doc.createElement("dialog");
      dialog.className = "modal modal--confirm";
      dialog.setAttribute("aria-labelledby", "confirm-title");
      dialog.innerHTML =
        '<div class="confirm-panel">' +
        "<h3 id=\"confirm-title\">" + escapeHtml(opts.title || "Are you sure?") + "</h3>" +
        "<p>" + escapeHtml(opts.message || "This action cannot be undone.") + "</p>" +
        '<div class="confirm-actions">' +
        '<button type="button" class="btn btn--ghost btn--sm" data-confirm="cancel">' + escapeHtml(opts.cancelText || "Cancel") + "</button>" +
        '<button type="button" class="btn ' + (opts.danger ? "btn--danger" : "btn--primary") + ' btn--sm" data-confirm="ok">' + escapeHtml(opts.confirmText || "Confirm") + "</button>" +
        "</div></div>";
      doc.body.appendChild(dialog);
      var settled = false;
      var finish = function (value) {
        if (settled) return;
        settled = true;
        resolve(value);
        if (dialog.open) dialog.close();
        setTimeout(function () { if (dialog.parentNode) dialog.parentNode.removeChild(dialog); }, 10);
      };
      dialog.addEventListener("click", function (event) {
        var button = event.target.closest("[data-confirm]");
        if (button) finish(button.getAttribute("data-confirm") === "ok");
        else if (event.target === dialog) finish(false);
      });
      dialog.addEventListener("cancel", function (event) { event.preventDefault(); finish(false); });
      dialog.showModal();
      var focusBtn = dialog.querySelector('[data-confirm="cancel"]');
      if (focusBtn) focusBtn.focus();
    });
  }

  function openModal(opts) {
    opts = opts || {};
    var dialog = doc.createElement("dialog");
    dialog.className = "modal " + (opts.className || "");
    if (opts.id) dialog.id = opts.id;
    dialog.setAttribute("aria-labelledby", "modal-title-" + Date.now());
    var titleId = dialog.getAttribute("aria-labelledby");
    dialog.innerHTML =
      '<div class="modal__panel">' +
      '<header class="modal__head">' +
      '<span class="modal__eyebrow">' + (opts.eyebrow || "Skill Proof 3D") + "</span>" +
      '<h2 class="modal__title" id="' + titleId + '">' + (opts.title || "") + "</h2>" +
      '<button type="button" class="modal__close" data-modal-close aria-label="Close dialog">' + icon("close") + "</button>" +
      "</header>" +
      '<div class="modal__body">' + (opts.body || "") + "</div>" +
      (opts.footer ? '<footer class="modal__foot">' + opts.footer + "</footer>" : "") +
      "</div>";
    doc.body.appendChild(dialog);
    var close = function () {
      if (dialog.open) dialog.close();
      setTimeout(function () { if (dialog.parentNode) dialog.parentNode.removeChild(dialog); }, 10);
    };
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog || event.target.closest("[data-modal-close]")) close();
      else if (event.target.closest("[data-modal-action]")) {
        var action = event.target.closest("[data-modal-action]").getAttribute("data-modal-action");
        if (typeof opts.onAction === "function") opts.onAction(action, close, dialog);
      }
    });
    dialog.addEventListener("cancel", function (event) { event.preventDefault(); close(); });
    dialog.showModal();
    if (typeof opts.onMount === "function") opts.onMount(dialog);
    var focusable = dialog.querySelector("[data-autofocus]") || dialog.querySelector("[data-modal-close]");
    if (focusable) focusable.focus();
    return dialog;
  }

  /* ---------- Sound (off by default) ---------- */
  var audioCtx = null;
  var SP_sound = {
    enabled: false,
    setEnabled: function (value) {
      this.enabled = !!value;
      SP.store.updatePrefs({ sound: this.enabled });
      this.sync();
      if (this.enabled) this.play("confirm");
    },
    sync: function () {
      $$("[data-sound-toggle]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(SP_sound.enabled));
        button.setAttribute("aria-label", SP_sound.enabled ? "Sound is on. Click to mute UI sounds." : "Sound is off. Click to enable UI sounds.");
        button.innerHTML = icon(SP_sound.enabled ? "volume" : "volume-x");
      });
    },
    play: function (kind) {
      if (!this.enabled) return;
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === "suspended") audioCtx.resume();
        var now = audioCtx.currentTime;
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        var map = { click: [520, 0.035, "triangle", 0.035], confirm: [660, 0.09, "sine", 0.06], error: [180, 0.14, "sawtooth", 0.045] };
        var tone = map[kind] || map.click;
        osc.type = tone[2];
        osc.frequency.setValueAtTime(tone[0], now);
        if (kind === "confirm") osc.frequency.exponentialRampToValueAtTime(tone[0] * 1.5, now + tone[1]);
        if (kind === "error") osc.frequency.exponentialRampToValueAtTime(tone[0] * 0.65, now + tone[1]);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(tone[3], now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + tone[1]);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + tone[1] + 0.03);
      } catch (error) { /* audio is optional */ }
    }
  };

  /* ---------- Theme ---------- */
  var THEMES = ["crimson", "cyan", "gold"];
  var THEME_LABELS = { crimson: "Crimson-Obsidian", cyan: "Cyber-Cyan", gold: "Amber-Gold" };

  function syncThemeButtons() {
    var active = doc.documentElement.getAttribute("data-theme") || "crimson";
    $$("[data-theme-btn], [data-preset]").forEach(function (button) {
      var value = button.getAttribute("data-theme-btn") || button.getAttribute("data-preset");
      var on = value === active;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", String(on));
    });
  }

  function applyTheme(theme, opts) {
    opts = opts || {};
    if (THEMES.indexOf(theme) === -1) theme = "crimson";
    doc.documentElement.setAttribute("data-theme", theme);
    try { SP.store.updatePrefs({ theme: theme }); } catch (error) { /* storage optional */ }
    syncThemeButtons();
    var meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "cyan" ? "#07141b" : theme === "gold" ? "#151006" : "#0b0710");
    window.dispatchEvent(new CustomEvent("sp:theme", { detail: { theme: theme } }));
    if (opts.announce) {
      toast("Accent preset is now " + THEME_LABELS[theme] + ".", { type: "success", title: "Theme updated" });
      SP.sound.play("confirm");
    }
  }

  function cycleTheme() {
    var current = doc.documentElement.getAttribute("data-theme") || "crimson";
    var next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
    applyTheme(next, { announce: true });
  }

  /* ---------- Performance mode ---------- */
  var PERF_LABELS = { high: "High 3D", balanced: "Balanced", eco: "Low-RAM Eco" };
  var PERF_ICONS = { high: "zap", balanced: "sliders", eco: "shield" };
  var PERF_ORDER = ["high", "balanced", "eco"];
  var SP_scenes = (SP.scenes = SP.scenes || []);

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function resolvePerf(pref) {
    if (pref !== "auto" && PERF_ORDER.indexOf(pref) !== -1) return pref;
    var cores = navigator.hardwareConcurrency || 8;
    var memory = navigator.deviceMemory || 8;
    if (prefersReducedMotion() || cores <= 2 || memory <= 2) return "eco";
    if (cores <= 4 || memory <= 4) return "balanced";
    return "high";
  }

  function applyPerf(mode, opts) {
    opts = opts || {};
    if (PERF_ORDER.indexOf(mode) === -1) mode = "high";
    doc.body.setAttribute("data-perf", mode);
    try { SP.store.updatePrefs({ perf: mode }); } catch (error) { /* storage optional */ }
    $$("[data-perf-toggle]").forEach(function (button) {
      var label = PERF_LABELS[mode];
      var mark = button.querySelector(".perf-btn__label");
      var ico = button.querySelector("[data-perf-icon]");
      button.setAttribute("aria-label", "Performance mode: " + label + ". Click to switch mode.");
      button.setAttribute("title", "Performance mode: " + label);
      if (mark) mark.textContent = label;
      if (ico) ico.innerHTML = icon(PERF_ICONS[mode]);
    });
    SP_scenes.forEach(function (scene) {
      if (scene && typeof scene.setPerformance === "function") scene.setPerformance(mode);
    });
    window.dispatchEvent(new CustomEvent("sp:perf", { detail: { mode: mode } }));
    if (opts.announce) {
      var messages = { high: "High 3D enabled. Full particle count and sharper rendering.", balanced: "Balanced enabled. Lower pixel ratio and a lighter particle shell.", eco: "Low-RAM Eco enabled. The 3D loop is paused and a CSS ambient mesh is shown." };
      toast(messages[mode], { type: mode === "eco" ? "success" : "info", title: "Performance: " + PERF_LABELS[mode] });
      SP.sound.play("click");
    }
  }

  function cyclePerf() {
    var current = doc.body.getAttribute("data-perf") || "high";
    applyPerf(PERF_ORDER[(PERF_ORDER.indexOf(current) + 1) % PERF_ORDER.length], { announce: true });
  }

  /* ---------- Reveals & counters ---------- */
  function eased(t) { return 1 - Math.pow(1 - Math.min(1, t), 4); }

  function animateCounter(el) {
    if (!el || el.dataset.countDone === "1") return;
    el.dataset.countDone = "1";
    var target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;
    if (prefersReducedMotion()) { el.textContent = target.toLocaleString("en-US"); return; }
    var start = performance.now();
    var duration = parseInt(el.getAttribute("data-count-duration") || "1200", 10);
    function step(now) {
      var progress = Math.min(1, (now - start) / duration);
      var value = Math.round(target * eased(progress));
      el.textContent = value.toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString("en-US");
    }
    requestAnimationFrame(step);
  }

  function runCounters(scope) {
    if (!scope) return;
    if (scope.matches && scope.matches("[data-count]")) animateCounter(scope);
    if (scope.querySelectorAll) $$("[data-count]", scope).forEach(animateCounter);
  }

  var revealObserver = null;
  function initReveal(root) {
    root = root || doc;
    var items = $$("[data-reveal]:not([data-reveal-bound])", root);
    if (!items.length) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      items.forEach(function (el) {
        el.dataset.revealBound = "1";
        el.classList.add("is-visible");
        runCounters(el);
      });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          runCounters(entry.target);
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    items.forEach(function (el) {
      el.dataset.revealBound = "1";
      revealObserver.observe(el);
    });
  }

  /* ---------- 3D tilt + cursor glare ---------- */
  var activeTilt = null;
  var TILT_SELECTOR = ".tilt-card, .tilt-demo__card";

  function resetTilt(card) {
    var target = card || activeTilt;
    if (!target) return;
    target.classList.remove("is-tilting");
    target.style.removeProperty("--rx");
    target.style.removeProperty("--ry");
    target.style.removeProperty("--mx");
    target.style.removeProperty("--my");
    if (target === activeTilt) activeTilt = null;
  }

  function handleTiltMove(event) {
    if (event.pointerType === "touch") return;
    if (doc.body.getAttribute("data-perf") === "eco" || prefersReducedMotion()) { resetTilt(); return; }
    var card = event.target.closest ? event.target.closest(TILT_SELECTOR) : null;
    if (!card) { resetTilt(); return; }
    if (activeTilt && activeTilt !== card) resetTilt(activeTilt);
    activeTilt = card;
    var rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    var py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    var x = px * 2 - 1;
    var y = py * 2 - 1;
    var max = parseFloat(cssVar("--tilt-max")) || 9;
    card.style.setProperty("--rx", (-y * max).toFixed(2) + "deg");
    card.style.setProperty("--ry", (x * max).toFixed(2) + "deg");
    card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
    card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    card.classList.add("is-tilting");
  }

  function initTilt() {
    doc.addEventListener("pointermove", handleTiltMove, { passive: true });
    doc.addEventListener("pointerout", function (event) {
      var card = event.target.closest ? event.target.closest(TILT_SELECTOR) : null;
      if (card && (!event.relatedTarget || !card.contains(event.relatedTarget))) resetTilt(card);
    });
    window.addEventListener("blur", function () { resetTilt(); });
    window.addEventListener("scroll", function () { resetTilt(); }, { passive: true });
  }

  /* ---------- Button ripple ---------- */
  function initRipple() {
    doc.addEventListener("pointerdown", function (event) {
      var button = event.target.closest ? event.target.closest(".btn") : null;
      if (!button || button.disabled || prefersReducedMotion()) return;
      var rect = button.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height) * 1.15;
      var ripple = doc.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = size + "px";
      ripple.style.height = size + "px";
      ripple.style.left = (event.clientX - rect.left - size / 2) + "px";
      ripple.style.top = (event.clientY - rect.top - size / 2) + "px";
      button.appendChild(ripple);
      setTimeout(function () { if (ripple.parentNode) ripple.parentNode.removeChild(ripple); }, 650);
    });
  }

  /* ---------- Bindings & public init ---------- */
  var eventsBound = false;
  function bindGlobalControls() {
    if (eventsBound) return;
    eventsBound = true;
    doc.addEventListener("click", function (event) {
      var themeBtn = event.target.closest ? event.target.closest("[data-theme-btn], [data-preset]") : null;
      if (themeBtn) {
        var value = themeBtn.getAttribute("data-theme-btn") || themeBtn.getAttribute("data-preset");
        if (doc.documentElement.getAttribute("data-theme") !== value) applyTheme(value, { announce: true });
        return;
      }
      var perfBtn = event.target.closest ? event.target.closest("[data-perf-toggle]") : null;
      if (perfBtn) { cyclePerf(); return; }
      var soundBtn = event.target.closest ? event.target.closest("[data-sound-toggle]") : null;
      if (soundBtn) {
        SP_sound.setEnabled(!SP_sound.enabled);
        if (!SP_sound.enabled) toast("UI sounds are muted.", { type: "info", title: "Sound off" });
        return;
      }
      var plainButton = event.target.closest ? event.target.closest(".btn") : null;
      if (plainButton) SP_sound.play("click");
    });
    doc.addEventListener("keydown", function (event) {
      if (event.key === "t" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        var tag = (event.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select" || event.target.isContentEditable) return;
        cycleTheme();
      }
    });
  }

  SP.sound = SP_sound;
  SP.ui = {
    icon: icon,
    escapeHtml: escapeHtml,
    safe: csrfSafe,
    $: $,
    $$: $$,
    debounce: debounce,
    cssVar: cssVar,
    formatDate: formatDate,
    formatBytes: formatBytes,
    download: download,
    hydrateIcons: hydrateIcons,
    toast: toast,
    confirm: confirmDialog,
    openModal: openModal,
    themeLabels: THEME_LABELS,
    perfLabels: PERF_LABELS,
    applyTheme: applyTheme,
    cycleTheme: cycleTheme,
    syncThemeButtons: syncThemeButtons,
    applyPerf: applyPerf,
    cyclePerf: cyclePerf,
    resolvePerf: resolvePerf,
    prefersReducedMotion: prefersReducedMotion,
    initReveal: initReveal,
    runCounters: runCounters,
    init: function () {
      var prefs = SP.store.getPrefs();
      SP_sound.enabled = !!prefs.sound;
      SP_sound.sync();
      bindGlobalControls();
      applyTheme(prefs.theme, { announce: false });
      applyPerf(resolvePerf(prefs.perf), { announce: false });
      hydrateIcons(doc);
      initReveal(doc);
      initTilt();
      initRipple();
      var viewport = doc.querySelector('meta[name="viewport"]');
      if (!viewport) {
        viewport = doc.createElement("meta");
        viewport.name = "viewport";
        viewport.content = "width=device-width, initial-scale=1";
        doc.head.appendChild(viewport);
      }
    }
  };

})();
