/* ==========================================================================
   Skill Proof 3D — Forms
   ContactForm: three-step validated intake with inline errors, live counters,
   conditional interests, attachment preview, localStorage edit and delete.
   SubmissionsManager: search, filter, view, edit, delete and JSON export.
   ========================================================================== */
(function () {
  "use strict";

  var SP = (window.SP = window.SP || {});
  var doc = document;

  function normalizePhone(value) {
    return String(value || "").replace(/[\s\-()]/g, "");
  }

  function getTrack(trackId) {
    return SP.data.tracks[trackId] || null;
  }

  function interestLabels(trackId, ids) {
    var track = getTrack(trackId);
    if (!track) return [];
    return (ids || []).map(function (id) {
      var found = track.interests.filter(function (item) { return item.id === id; })[0];
      return found ? found.label : null;
    }).filter(Boolean);
  }

  var validators = {
    name: function (value) {
      var text = String(value || "").trim();
      if (!text) return "Full name is required.";
      if (text.length < 3) return "Use at least 3 characters for your name.";
      if (text.length > 60) return "Keep your name under 60 characters.";
      return "";
    },
    email: function (value) {
      var text = String(value || "").trim();
      if (!text) return "Email address is required.";
      if (text.length > 120) return "Email address is too long.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) return "Enter a valid email, for example name@example.com.";
      return "";
    },
    phone: function (value) {
      var raw = String(value || "").trim();
      if (!raw) return "Phone number is required.";
      var clean = normalizePhone(raw);
      if (!/^(?:\+962|00962|962|0)7[789]\d{7}$/.test(clean)) return "Use a Jordan mobile number: 0791234567 or +962791234567.";
      return "";
    },
    track: function (value) {
      if (!value || !getTrack(value)) return "Choose the track that fits your request.";
      return "";
    },
    priority: function (value) {
      if (!value || !SP.data.priorities[value]) return "Select a request priority.";
      return "";
    },
    interests: function (values) {
      if (!values || !values.length) return "Select at least one interest for your track.";
      return "";
    },
    message: function (value) {
      var text = String(value || "").trim();
      if (!text) return "Message is required.";
      if (text.length < 20) return "Tell me a little more: at least 20 characters.";
      if (text.length > 500) return "Keep the message at 500 characters or fewer.";
      return "";
    },
    consent: function (checked) {
      if (!checked) return "Please confirm that this request may be stored on this device.";
      return "";
    },
    file: function (file) {
      if (!file) return "";
      if (!/\.(pdf|png|jpe?g)$/i.test(file.name)) return "Attachment must be a PDF, PNG or JPG file.";
      if (file.size > 5 * 1024 * 1024) return "Attachment is larger than 5 MB. Choose a smaller file.";
      return "";
    }
  };

  /* ======================================================================
     ContactForm
     ====================================================================== */
  function ContactForm(form) {
    this.form = form;
    this.card = form.closest(".form-card") || form;
    this.state = { step: 1, editingId: null, existingAttachment: "", attachmentFile: null, attachmentError: "" };
    this.fields = {
      name: form.querySelector("#full-name"),
      email: form.querySelector("#email"),
      phone: form.querySelector("#phone"),
      track: form.querySelector("#track"),
      message: form.querySelector("#message"),
      attachment: form.querySelector("#attachment"),
      consent: form.querySelector("#consent")
    };
    this.interestsBox = form.querySelector("#interest-options");
    this.charCounter = form.querySelector("#message-counter");
    this.filePreview = form.querySelector("#file-preview");
    this.editBanner = form.querySelector("#edit-banner");
    this.editName = form.querySelector("#edit-name");
    this.submitBtn = form.querySelector("#submit-btn");
    this.progressFill = form.querySelector("[data-form-progress]");
    this.steps = Array.prototype.slice.call(form.querySelectorAll(".form-step"));
    this.stepIndicators = Array.prototype.slice.call(form.querySelectorAll("[data-step-indicator]"));
    this.errorMap = {
      "full-name": ["full-name"],
      "email": ["email"],
      "phone": ["phone"],
      "track": ["track"],
      "priority": ["priority"],
      "interests": ["interests"],
      "message": ["message"],
      "attachment": ["attachment"],
      "consent": ["consent"]
    };
    this.bind();
    this.renderInterests("", []);
    this.showStep(1, false);
    this.updateCounter();
    this.updateSummary();
  }

  ContactForm.prototype.controlsFor = function (key) {
    if (key === "priority") return Array.prototype.slice.call(this.form.querySelectorAll('input[name="priority"]'));
    if (key === "interests") return Array.prototype.slice.call(this.form.querySelectorAll('input[name="interests"]'));
    var ids = this.errorMap[key] || [key];
    var self = this;
    return ids.map(function (id) { return self.form.querySelector("#" + id); }).filter(Boolean);
  };

  ContactForm.prototype.showError = function (key, message) {
    var box = this.form.querySelector("#err-" + key);
    if (box) {
      box.innerHTML = SP.ui.icon("alert") + "<span>" + SP.ui.escapeHtml(message) + "</span>";
      box.classList.add("is-visible");
      box.hidden = false;
    }
    this.controlsFor(key).forEach(function (el) { el.setAttribute("aria-invalid", "true"); });
  };

  ContactForm.prototype.clearError = function (key) {
    var box = this.form.querySelector("#err-" + key);
    if (box) {
      box.classList.remove("is-visible");
      box.innerHTML = "";
    }
    this.controlsFor(key).forEach(function (el) { el.removeAttribute("aria-invalid"); });
  };

  ContactForm.prototype.checkedInterests = function () {
    return Array.prototype.slice.call(this.form.querySelectorAll('input[name="interests"]:checked')).map(function (input) { return input.value; });
  };

  ContactForm.prototype.validateField = function (key, silent) {
    var value, message = "";
    if (key === "full-name") message = validators.name(this.fields.name.value);
    else if (key === "email") message = validators.email(this.fields.email.value);
    else if (key === "phone") message = validators.phone(this.fields.phone.value);
    else if (key === "track") message = validators.track(this.fields.track.value);
    else if (key === "priority") {
      var checked = this.form.querySelector('input[name="priority"]:checked');
      message = validators.priority(checked ? checked.value : "");
    } else if (key === "interests") message = validators.interests(this.checkedInterests());
    else if (key === "message") message = validators.message(this.fields.message.value);
    else if (key === "consent") message = validators.consent(this.fields.consent.checked);
    else if (key === "attachment") {
      message = this.state.attachmentError || (this.state.attachmentFile ? validators.file(this.state.attachmentFile) : "");
    }
    if (message) this.showError(key, message);
    else this.clearError(key);
    if (!silent && message) SP.sound.play("error");
    return !message;
  };

  ContactForm.prototype.validateStep = function (step) {
    var keys = step === 1 ? ["full-name", "email", "phone"] : step === 2 ? ["track", "priority", "interests"] : ["message", "attachment", "consent"];
    var firstInvalid = null;
    var self = this;
    keys.forEach(function (key) {
      var ok = self.validateField(key);
      if (!ok && !firstInvalid) firstInvalid = key;
    });
    if (firstInvalid) {
      var controls = this.controlsFor(firstInvalid).filter(function (el) { return el.offsetParent !== null; });
      var focusTarget = controls[0];
      if (firstInvalid === "priority" || firstInvalid === "interests") focusTarget = controls[0];
      if (focusTarget) {
        try { focusTarget.focus({ preventScroll: false }); } catch (error) { focusTarget.focus(); }
      }
      return false;
    }
    return true;
  };

  ContactForm.prototype.showStep = function (step, shouldFocus) {
    step = Math.max(1, Math.min(3, step));
    this.state.step = step;
    this.steps.forEach(function (fieldset) {
      var on = parseInt(fieldset.getAttribute("data-step"), 10) === step;
      fieldset.hidden = !on;
      fieldset.classList.toggle("is-active", on);
    });
    this.stepIndicators.forEach(function (item) {
      var n = parseInt(item.getAttribute("data-step-indicator"), 10);
      item.classList.toggle("is-active", n === step);
      item.classList.toggle("is-done", n < step);
      if (n === step) item.setAttribute("aria-current", "step"); else item.removeAttribute("aria-current");
    });
    if (this.progressFill) this.progressFill.style.width = (step / 3 * 100) + "%";
    if (shouldFocus) {
      var active = this.form.querySelector('.form-step[data-step="' + step + '"]');
      var target = active ? active.querySelector("input:not([type=hidden]):not([type=radio]):not([type=checkbox]), select, textarea") : null;
      var rect = this.form.getBoundingClientRect();
      if (rect.top < 0 || rect.top > window.innerHeight * 0.55) {
        this.form.scrollIntoView({ behavior: SP.ui.prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      }
      if (target) {
        window.setTimeout(function () { try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); } }, 30);
      }
    }
  };

  ContactForm.prototype.renderInterests = function (trackId, selected) {
    selected = selected || [];
    var track = getTrack(trackId);
    if (!track) {
      this.interestsBox.innerHTML = '<p class="field-help">Choose a track above to load relevant interests.</p>';
      return;
    }
    this.interestsBox.innerHTML = track.interests.map(function (item) {
      var checked = selected.indexOf(item.id) !== -1 ? " checked" : "";
      return '<label class="check-card" for="interest-' + SP.ui.escapeHtml(item.id) + '"><input type="checkbox" id="interest-' + SP.ui.escapeHtml(item.id) + '" name="interests" value="' + SP.ui.escapeHtml(item.id) + '"' + checked + '><span>' + SP.ui.escapeHtml(item.label) + "</span></label>";
    }).join("");
  };

  ContactForm.prototype.updateCounter = function () {
    if (!this.charCounter) return;
    var len = this.fields.message.value.length;
    this.charCounter.textContent = len + " / 500";
    this.charCounter.classList.toggle("is-near", len >= 440 && len <= 500);
    this.charCounter.classList.toggle("is-over", len > 500);
    this.charCounter.setAttribute("aria-live", "polite");
  };

  ContactForm.prototype.renderFilePreview = function () {
    if (!this.filePreview) return;
    var file = this.state.attachmentFile;
    var existing = this.state.existingAttachment;
    if (file) {
      this.filePreview.hidden = false;
      this.filePreview.innerHTML = SP.ui.icon("file") + "<strong>" + SP.ui.escapeHtml(file.name) + "</strong><small>" + SP.ui.formatBytes(file.size) + "</small>" +
        '<button type="button" class="file-remove" data-clear-file aria-label="Remove attachment">' + SP.ui.icon("close") + "</button>";
    } else if (existing) {
      this.filePreview.hidden = false;
      this.filePreview.innerHTML = SP.ui.icon("file") + "<strong>" + SP.ui.escapeHtml(existing) + "</strong><small>saved file</small>" +
        '<button type="button" class="file-remove" data-clear-file aria-label="Remove saved attachment">' + SP.ui.icon("close") + "</button>";
    } else {
      this.filePreview.hidden = true;
      this.filePreview.innerHTML = "";
    }
  };

  ContactForm.prototype.updateSummary = function () {
    var track = getTrack(this.fields.track.value);
    var priority = SP.data.priorities[this.radiosValue()] || null;
    var file = this.state.attachmentFile;
    var values = {
      name: this.fields.name.value.trim(),
      track: track ? track.label : "",
      priority: priority ? priority.label : "",
      interests: interestLabels(this.fields.track.value, this.checkedInterests()).join(", "),
      message: this.fields.message.value.trim() ? this.fields.message.value.trim().length + " characters" : "",
      attachment: file ? file.name : this.state.existingAttachment || ""
    };
    Object.keys(values).forEach(function (key) {
      doc.querySelectorAll('[data-summary="' + key + '"]').forEach(function (el) {
        var hasValue = !!values[key];
        el.textContent = hasValue ? values[key] : "Not provided yet";
        el.classList.toggle("is-empty", !hasValue);
      });
    });
  };

  ContactForm.prototype.radiosValue = function () {
    var checked = this.form.querySelector('input[name="priority"]:checked');
    return checked ? checked.value : "";
  };

  ContactForm.prototype.keyForTarget = function (target) {
    if (!target) return "";
    if (target.id === "full-name") return "full-name";
    if (target.id === "email") return "email";
    if (target.id === "phone") return "phone";
    if (target.id === "track") return "track";
    if (target.id === "message") return "message";
    if (target.id === "attachment") return "attachment";
    if (target.id === "consent") return "consent";
    if (target.name === "priority") return "priority";
    if (target.name === "interests") return "interests";
    return "";
  };

  ContactForm.prototype.handleAttachment = function () {
    var file = this.fields.attachment.files && this.fields.attachment.files[0] ? this.fields.attachment.files[0] : null;
    this.state.attachmentError = "";
    if (!file) {
      this.state.attachmentFile = null;
      this.renderFilePreview();
      this.validateField("attachment", true);
      this.updateSummary();
      return;
    }
    var error = validators.file(file);
    if (error) {
      this.state.attachmentFile = null;
      this.state.attachmentError = error;
      this.fields.attachment.value = "";
      this.renderFilePreview();
      this.validateField("attachment");
      this.updateSummary();
      return;
    }
    this.state.attachmentFile = file;
    this.renderFilePreview();
    this.validateField("attachment", true);
    this.updateSummary();
  };

  ContactForm.prototype.bind = function () {
    var self = this;
    this.form.addEventListener("submit", function (event) { self.handleSubmit(event); });

    this.form.addEventListener("click", function (event) {
      var next = event.target.closest("[data-form-next]");
      var prev = event.target.closest("[data-form-prev]");
      var cancelEdit = event.target.closest("#cancel-edit");
      var reset = event.target.closest("[data-form-reset]");
      var clearFile = event.target.closest("[data-clear-file]");
      if (next) {
        if (self.validateStep(self.state.step)) self.showStep(self.state.step + 1, true);
      } else if (prev) {
        self.showStep(self.state.step - 1, true);
      } else if (cancelEdit) {
        self.resetForm(false);
        SP.ui.toast("Edit cancelled. The saved request was not changed.", { type: "info", title: "Back to new request" });
      } else if (reset) {
        self.resetForm(false);
        SP.ui.toast("Form cleared.", { type: "info" });
      } else if (clearFile) {
        self.fields.attachment.value = "";
        self.state.attachmentFile = null;
        self.state.attachmentError = "";
        self.state.existingAttachment = "";
        self.renderFilePreview();
        self.clearError("attachment");
        self.updateSummary();
      }
    });

    this.fields.track.addEventListener("change", function () {
      self.renderInterests(self.fields.track.value, []);
      self.validateField("track");
      self.clearError("interests");
      self.updateSummary();
    });

    this.form.addEventListener("input", function (event) {
      var target = event.target;
      if (target.id === "attachment" || target.id === "track") return;
      if (target.type === "checkbox" || target.type === "radio") return;
      if (target.id === "message") self.updateCounter();
      self.updateSummary();
      if (target.getAttribute("aria-invalid") === "true") {
        var key = self.keyForTarget(target);
        if (key) self.validateField(key, true);
      }
    });

    this.form.addEventListener("change", function (event) {
      var target = event.target;
      if (target.id === "attachment") { self.handleAttachment(); return; }
      if (target.type === "checkbox" || target.type === "radio") {
        var key = self.keyForTarget(target);
        if (key) self.validateField(key);
        self.updateSummary();
      }
    });

    this.form.addEventListener("focusout", function (event) {
      var target = event.target;
      var key = self.keyForTarget(target);
      if (!key || key === "attachment" || target.type === "checkbox" || target.type === "radio" || target.id === "track" || target.id === "consent") return;
      self.validateField(key, true);
    });
  };

  ContactForm.prototype.resetForm = function (focus) {
    var self = this;
    this.form.reset();
    this.state.editingId = null;
    this.state.existingAttachment = "";
    this.state.attachmentFile = null;
    this.state.attachmentError = "";
    Object.keys(this.errorMap).forEach(function (key) { self.clearError(key); });
    this.renderInterests("", []);
    if (this.editBanner) this.editBanner.hidden = true;
    if (this.editName) this.editName.textContent = "";
    if (this.submitBtn) this.submitBtn.innerHTML = SP.ui.icon("send") + " Send request";
    this.updateCounter();
    this.renderFilePreview();
    this.updateSummary();
    this.showStep(1, !!focus);
  };

  ContactForm.prototype.loadSubmission = function (id) {
    var rows = SP.store.getSubmissions();
    var row = rows.filter(function (item) { return item.id === id; })[0];
    if (!row) return false;
    var self = this;
    this.state.editingId = row.id;
    this.state.existingAttachment = row.attachment || "";
    this.state.attachmentFile = null;
    this.state.attachmentError = "";
    this.fields.name.value = row.name || "";
    this.fields.email.value = row.email || "";
    this.fields.phone.value = row.phone || "";
    this.fields.track.value = getTrack(row.track) ? row.track : "";
    this.renderInterests(this.fields.track.value, row.interests || []);
    this.form.querySelectorAll('input[name="priority"]').forEach(function (radio) {
      radio.checked = radio.value === row.priority;
    });
    this.fields.message.value = row.message || "";
    this.fields.consent.checked = true;
    this.fields.attachment.value = "";
    Object.keys(this.errorMap).forEach(function (key) { self.clearError(key); });
    if (this.editBanner) this.editBanner.hidden = false;
    if (this.editName) this.editName.textContent = row.name || "saved request";
    if (this.submitBtn) this.submitBtn.innerHTML = SP.ui.icon("check") + " Save changes";
    this.updateCounter();
    this.renderFilePreview();
    this.updateSummary();
    this.showStep(1, true);
    SP.ui.toast("Editing the request from " + (row.name || "saved request") + ". Saving will overwrite that record.", { type: "info", title: "Edit mode" });
    return true;
  };

  ContactForm.prototype.handleSubmit = function (event) {
    event.preventDefault();
    var self = this;
    for (var step = 1; step <= 3; step++) {
      if (!this.validateStep(step)) {
        this.showStep(step, true);
        SP.ui.toast("Please fix the highlighted fields before sending.", { type: "error", title: "Check the form" });
        SP.sound.play("error");
        return;
      }
    }
    var payload = {
      name: this.fields.name.value.trim(),
      email: this.fields.email.value.trim(),
      phone: this.fields.phone.value.trim(),
      track: this.fields.track.value,
      priority: this.radiosValue(),
      interests: this.checkedInterests(),
      message: this.fields.message.value.trim(),
      attachment: this.state.attachmentFile ? this.state.attachmentFile.name : this.state.existingAttachment || ""
    };
    if (this.state.editingId) {
      var updated = SP.store.updateSubmission(this.state.editingId, payload);
      if (!updated) {
        SP.ui.toast("Storage is full or unavailable. The request was not updated.", { type: "error", title: "Could not save" });
        return;
      }
      SP.ui.toast("The saved request was updated successfully.", { type: "success", title: "Request updated" });
      this.resetForm(true);
    } else {
      var added = SP.store.addSubmission(payload);
      if (!added) {
        SP.ui.toast("Storage is full or unavailable. The request was not saved.", { type: "error", title: "Could not save" });
        return;
      }
      SP.ui.toast("Request saved on this device. It is ready in Saved submissions below.", { type: "success", title: "Request saved" });
      this.resetForm(true);
    }
    SP.sound.play("confirm");
  };

  /* ======================================================================
     SubmissionsManager
     ====================================================================== */
  function SubmissionsManager(root, options) {
    this.root = root;
    this.options = options || {};
    this.el = {
      search: root.querySelector("[data-sub-search]"),
      filter: root.querySelector("[data-sub-filter]"),
      exportBtn: root.querySelector("[data-sub-export]"),
      count: root.querySelector("[data-sub-count-text]"),
      list: root.querySelector("[data-sub-list]"),
      empty: root.querySelector("[data-sub-empty]")
    };
    this.state = { search: "", track: "all" };
    this.fillFilter();
    this.bind();
    this.render();
  }

  SubmissionsManager.prototype.fillFilter = function () {
    if (!this.el.filter) return;
    var html = '<option value="all">All tracks</option>';
    Object.keys(SP.data.tracks).forEach(function (id) {
      html += '<option value="' + SP.ui.escapeHtml(id) + '">' + SP.ui.escapeHtml(SP.data.tracks[id].label) + "</option>";
    });
    this.el.filter.innerHTML = html;
  };

  SubmissionsManager.prototype.bind = function () {
    var self = this;
    if (this.el.search) this.el.search.addEventListener("input", function () {
      self.state.search = self.el.search.value;
      self.render();
    });
    if (this.el.filter) this.el.filter.addEventListener("change", function () {
      self.state.track = self.el.filter.value;
      self.render();
    });
    if (this.el.exportBtn) this.el.exportBtn.addEventListener("click", function () { self.exportJSON(); });
    if (this.el.list) this.el.list.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("[data-sub-action]") : null;
      if (!button) return;
      var id = button.getAttribute("data-id");
      var action = button.getAttribute("data-sub-action");
      if (action === "view") self.view(id);
      else if (action === "edit") { if (self.options.onEdit) self.options.onEdit(id); }
      else if (action === "delete") self.remove(id);
    });
    window.addEventListener("sp:submissions", function () { self.render(); });
    window.addEventListener("sp:data-reset", function () {
      self.state.search = "";
      self.state.track = "all";
      if (self.el.search) self.el.search.value = "";
      if (self.el.filter) self.el.filter.value = "all";
      self.render();
    });
  };

  SubmissionsManager.prototype.trackFor = function (row) {
    return SP.data.tracks[row.track] || { label: row.track || "General request", icon: "file", interests: [] };
  };

  SubmissionsManager.prototype.priorityFor = function (row) {
    return SP.data.priorities[row.priority] || { label: row.priority || "General", icon: "file", desc: "" };
  };

  SubmissionsManager.prototype.filtered = function () {
    var self = this;
    var tokens = String(this.state.search || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
    var rows = SP.store.getSubmissions().filter(function (row) {
      var track = self.trackFor(row);
      var priority = self.priorityFor(row);
      if (self.state.track !== "all" && row.track !== self.state.track) return false;
      if (!tokens.length) return true;
      var haystack = [row.name, row.email, row.phone, row.message, track.label, priority.label, interestLabels(row.track, row.interests).join(" "), row.attachment || ""].join(" ").toLowerCase();
      return tokens.every(function (token) { return haystack.indexOf(token) !== -1; });
    });
    rows.sort(function (a, b) { return new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime(); });
    return rows;
  };

  SubmissionsManager.prototype.cardHTML = function (row) {
    var e = SP.ui.escapeHtml;
    var track = this.trackFor(row);
    var priority = this.priorityFor(row);
    var labels = interestLabels(row.track, row.interests);
    var initials = String(row.name || "?").trim().split(/\s+/).slice(0, 2).map(function (part) { return part.charAt(0).toUpperCase(); }).join("") || "?";
    var id = e(row.id);
    var attachment = row.attachment ? '<span class="sub-attach">' + SP.ui.icon("file") + " " + e(row.attachment) + "</span>" : "";
    return '<article class="sub-card" data-id="' + id + '">' +
      '<div class="sub-card__head"><span class="sub-avatar" aria-hidden="true">' + e(initials) + '</span>' +
      '<div class="sub-card__who"><h3>' + e(row.name) + '</h3><p>' + e(row.email) + " · " + e(row.phone) + "</p></div>" +
      '<span class="pill pill--accent">' + e(track.label) + "</span></div>" +
      '<div class="sub-card__tags"><span class="tag">' + e(priority.label) + "</span>" + labels.map(function (label) { return '<span class="tag">' + e(label) + "</span>"; }).join("") + "</div>" +
      '<p class="sub-card__msg">' + e(row.message) + "</p>" +
      '<div class="sub-card__foot"><span class="sub-card__date">' + e(SP.ui.formatDate(row.updatedAt || row.createdAt, true)) + attachment + "</span>" +
      '<div class="sub-card__actions">' +
      '<button type="button" class="btn btn--ghost btn--sm" data-sub-action="view" data-id="' + id + '">' + SP.ui.icon("eye") + "View</button>" +
      '<button type="button" class="btn btn--soft btn--sm" data-sub-action="edit" data-id="' + id + '">' + SP.ui.icon("edit") + "Edit</button>" +
      '<button type="button" class="btn btn--danger btn--sm" data-sub-action="delete" data-id="' + id + '">' + SP.ui.icon("trash") + "Delete</button>" +
      "</div></div></article>";
  };

  SubmissionsManager.prototype.render = function () {
    if (!this.el.list) return;
    var total = SP.store.getSubmissions().length;
    var rows = this.filtered();
    this.el.list.innerHTML = rows.map(this.cardHTML.bind(this)).join("");
    if (this.el.empty) this.el.empty.hidden = rows.length > 0;
    if (this.el.count) {
      var text = "<strong>" + rows.length + "</strong> " + (rows.length === 1 ? "request" : "requests");
      if (rows.length !== total) text += " shown · " + total + " saved in total";
      this.el.count.innerHTML = text;
    }
  };

  SubmissionsManager.prototype.view = function (id) {
    var e = SP.ui.escapeHtml;
    var row = SP.store.getSubmissions().filter(function (item) { return item.id === id; })[0];
    if (!row) return;
    var track = this.trackFor(row);
    var priority = this.priorityFor(row);
    var labels = interestLabels(row.track, row.interests);
    var specs = [
      ["Track", track.label],
      ["Priority", priority.label],
      ["Submitted", SP.ui.formatDate(row.createdAt, true)],
      ["Last updated", SP.ui.formatDate(row.updatedAt || row.createdAt, true)]
    ].map(function (pair) {
      return '<div class="spec"><span class="spec__k">' + e(pair[0]) + '</span><span class="spec__v">' + e(pair[1]) + "</span></div>";
    }).join("");
    var body =
      '<p class="modal__lead">' + e(row.message) + "</p>" +
      '<div class="modal__section"><h4>Request details</h4><div class="modal__specs">' + specs + "</div></div>" +
      '<div class="modal__section"><h4>Contact</h4><p class="modal__lead" style="margin:0">' + SP.ui.icon("mail") + " " + e(row.email) + "<br>" + SP.ui.icon("phone") + " " + e(row.phone) + "</p></div>" +
      '<div class="modal__section"><h4>Interests</h4><div class="tag-row">' +
      '<span class="tag">' + e(priority.label) + "</span>" + labels.map(function (label) { return '<span class="tag">' + e(label) + "</span>"; }).join("") + "</div></div>" +
      '<div class="modal__section"><h4>Attachment</h4><p class="modal__lead" style="margin:0">' + (row.attachment ? SP.ui.icon("file") + " " + e(row.attachment) + " (file name only; no upload is sent)" : "No attachment provided.") + "</p></div>";
    var footer = '<button type="button" class="btn btn--ghost btn--sm" data-modal-close>Close</button>' +
      '<button type="button" class="btn btn--primary btn--sm" data-modal-action="edit">' + SP.ui.icon("edit") + "Edit request</button>";
    SP.ui.openModal({
      eyebrow: "Saved request · " + e(track.label),
      title: e(row.name),
      body: body,
      footer: footer,
      onAction: function (action, close) {
        if (action === "edit") {
          close();
          if (this.options.onEdit) this.options.onEdit(id);
        }
      }.bind(this)
    });
  };

  SubmissionsManager.prototype.remove = function (id) {
    var rows = SP.store.getSubmissions();
    var row = rows.filter(function (item) { return item.id === id; })[0];
    if (!row) return;
    SP.ui.confirm({
      title: "Delete this request?",
      message: "The request from " + row.name + " will be removed from this device. This cannot be undone.",
      confirmText: "Delete request",
      danger: true
    }).then(function (ok) {
      if (!ok) return;
      SP.store.deleteSubmission(id);
      if (SP.forms.contactForm && SP.forms.contactForm.state.editingId === id) SP.forms.contactForm.resetForm(false);
      SP.ui.toast("The request from " + row.name + " was deleted.", { type: "success", title: "Request deleted" });
      SP.sound.play("confirm");
    });
  };

  SubmissionsManager.prototype.exportJSON = function () {
    var rows = this.filtered();
    if (!rows.length) {
      SP.ui.toast("There are no filtered requests to export.", { type: "info", title: "Nothing to export" });
      return;
    }
    var filename = "skill-proof-submissions-" + new Date().toISOString().slice(0, 10) + ".json";
    SP.ui.download(filename, JSON.stringify(rows, null, 2), "application/json;charset=utf-8");
    SP.ui.toast("Exported " + rows.length + " filtered " + (rows.length === 1 ? "request" : "requests") + " to " + filename + ".", { type: "success", title: "JSON ready" });
    SP.sound.play("confirm");
  };

  SP.forms = {
    ContactForm: ContactForm,
    SubmissionsManager: SubmissionsManager,
    validators: validators,
    normalizePhone: normalizePhone,
    interestLabels: interestLabels,
    contactForm: null,
    submissionsManager: null
  };
})();

})();
