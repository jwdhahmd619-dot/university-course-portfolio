/* ==========================================================================
   SOURCE CODE VIEWER — fetches and displays every project file with
   lightweight syntax highlighting, copy and download.
   ========================================================================== */
(function () {
  "use strict";

  var FILES = [
    { path: "index.html", label: "index.html", lang: "html" },
    { path: "about.html", label: "about.html", lang: "html" },
    { path: "skills.html", label: "skills.html", lang: "html" },
    { path: "projects.html", label: "projects.html", lang: "html" },
    { path: "schedule.html", label: "schedule.html", lang: "html" },
    { path: "lab.html", label: "lab.html", lang: "html" },
    { path: "contact.html", label: "contact.html", lang: "html" },
    { path: "code.html", label: "code.html", lang: "html" },
    { path: "css/tokens.css", label: "tokens.css", lang: "css" },
    { path: "css/layout.css", label: "layout.css", lang: "css" },
    { path: "css/components.css", label: "components.css", lang: "css" },
    { path: "css/motion.css", label: "motion.css", lang: "css" },
    { path: "js/storage.js", label: "storage.js", lang: "js" },
    { path: "js/ui.js", label: "ui.js", lang: "js" },
    { path: "js/three-scene.js", label: "three-scene.js", lang: "js" },
    { path: "js/tables.js", label: "tables.js", lang: "js" },
    { path: "js/forms.js", label: "forms.js", lang: "js" },
    { path: "js/app.js", label: "app.js", lang: "js" },
    { path: "js/i18n.js", label: "i18n.js", lang: "js" },
    { path: "js/code-viewer.js", label: "code-viewer.js", lang: "js" },
    { path: "components/navbar.js", label: "navbar.js", lang: "js" }
  ];

  var KEYWORDS = /\b(function|var|let|const|return|if|else|for|while|do|switch|case|break|continue|new|this|typeof|instanceof|true|false|null|undefined|try|catch|finally|throw|class|extends|super|typeof|void|delete|in|of|async|await|yield|window|document|localStorage|Math|Date|JSON|Array|Object|String|Number|Boolean)\b/g;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlight(code, lang) {
    var text = escapeHtml(code);
    var tokens = [];
    var re = lang === "html" ? HTML_RE : lang === "css" ? CSS_RE : JS_RE;
    var out = "";
    var last = 0;
    var match;
    while ((match = re.exec(text)) !== null) {
      out += text.slice(last, match.index);
      var cls = match[0].indexOf("//") === 0 || match[0].indexOf("/*") === 0 || match[0].indexOf("<!--") === 0 ? "tok-c" :
        /^["'`]/.test(match[0]) ? "tok-s" :
        /^\d/.test(match[0]) ? "tok-n" :
        /^<\/?[a-zA-Z]/.test(match[0]) ? "tok-t" :
        /^[a-zA-Z-]+=/.test(match[0]) ? "tok-a" : "tok-k";
      out += '<span class="' + cls + '">' + match[0] + "</span>";
      last = re.lastIndex;
      if (match[0] === "") re.lastIndex++;
    }
    out += text.slice(last);
    return out;
  }

  var JS_RE = /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b\d+(?:\.\d+)?\b|\b(?:function|var|let|const|return|if|else|for|while|do|switch|case|break|continue|new|this|typeof|instanceof|true|false|null|undefined|try|catch|finally|throw|class|extends|super|void|delete|in|of|async|await|yield)\b/g;
  var CSS_RE = /\/\*[\s\S]*?\*\/|[.#][a-zA-Z_-][\w-]*|@[a-zA-Z-]+|--[a-zA-Z-]+|[a-z-]+(?=\s*:)|"[^"]*"|'[^']*'|\b\d+(?:\.\d+)?(?:px|rem|em|%|s|ms|deg|vh|vw|fr)?\b|#[0-9a-fA-F]{3,8}\b/g;
  var HTML_RE = /<!--[\s\S]*?-->|<\/?[a-zA-Z][a-zA-Z0-9-]*|\/?>|"[^"]*"|'[^']*'|[a-zA-Z-]+(?==)|&[a-z]+;/g;

  var current = null;
  var cache = {};
  var listEl, searchEl, nameEl, infoEl, preEl, bodyEl, copyBtn, downloadBtn;

  function setActive(path) {
    current = path;
    if (listEl) {
      Array.prototype.forEach.call(listEl.querySelectorAll(".code-file"), function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-path") === path);
        btn.setAttribute("aria-selected", String(btn.getAttribute("data-path") === path));
      });
    }
    load(path);
  }

  function load(path) {
    if (nameEl) nameEl.textContent = path.split("/").pop();
    if (infoEl) infoEl.textContent = "Loading…";
    if (bodyEl) bodyEl.textContent = "Loading…";
    if (cache[path]) {
      render(path, cache[path]);
      return;
    }
    fetch(path, { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.text();
      })
      .then(function (text) {
        cache[path] = text;
        render(path, text);
      })
      .catch(function (error) {
        if (infoEl) infoEl.textContent = "Unavailable";
        if (bodyEl) bodyEl.textContent = "Could not load " + path + " (" + error.message + "). This viewer needs the site served over HTTP — open it from the public URL or a local server.";
      });
  }

  function render(path, text) {
    var file = FILES.filter(function (f) { return f.path === path; })[0] || { lang: "js" };
    if (infoEl) infoEl.textContent = text.split("\n").length + " lines · " + (text.length / 1024).toFixed(1) + " KB · " + file.lang.toUpperCase();
    if (bodyEl) bodyEl.innerHTML = highlight(text, file.lang);
  }

  function renderList(filter) {
    if (!listEl) return;
    var query = String(filter || "").toLowerCase().trim();
    var visible = FILES.filter(function (file) {
      return !query || file.path.toLowerCase().indexOf(query) !== -1;
    });
    listEl.innerHTML = visible.map(function (file) {
      var active = file.path === current;
      return '<button type="button" class="code-file' + (active ? " is-active" : "") + '" role="option" data-path="' + escapeHtml(file.path) + '" aria-selected="' + active + '">' +
        '<span data-icon="' + (file.lang === "html" ? "file-text" : file.lang === "css" ? "palette" : "code") + '"></span>' +
        '<span>' + escapeHtml(file.label) + "</span><small>" + escapeHtml(file.lang) + "</small></button>";
    }).join("");
    if (window.SP && SP.ui && SP.ui.hydrateIcons) SP.ui.hydrateIcons(listEl);
    Array.prototype.forEach.call(listEl.querySelectorAll(".code-file"), function (btn) {
      btn.addEventListener("click", function () { setActive(btn.getAttribute("data-path")); });
    });
  }

  function boot() {
    if (!document.getElementById("code-viewer")) return;
    listEl = document.getElementById("code-file-list");
    searchEl = document.getElementById("code-file-search");
    nameEl = document.getElementById("code-file-name");
    infoEl = document.getElementById("code-file-info");
    bodyEl = document.getElementById("code-body");
    preEl = document.getElementById("code-pre");
    copyBtn = document.getElementById("code-copy");
    downloadBtn = document.getElementById("code-download");

    renderList("");
    if (searchEl) searchEl.addEventListener("input", function () { renderList(searchEl.value); });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = cache[current] || "";
        var done = function () {
          copyBtn.innerHTML = "Copied!";
          window.setTimeout(function () { copyBtn.innerHTML = '<span data-icon="check-circle"></span> Copied!'; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done);
        } else {
          var ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
          done();
        }
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener("click", function () {
        var text = cache[current] || "";
        var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = (current || "file.txt").split("/").pop();
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }

    setActive(FILES[0].path);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
