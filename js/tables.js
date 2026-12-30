/* ==========================================================================
   Skill Proof 3D — DataTable
   A reusable semantic table: instant search, status filter, multi-column
   sorting (Shift + click), expandable drawers, pagination and CSV export.
   ========================================================================== */
(function () {
  "use strict";

  var SP = (window.SP = window.SP || {});

  function csvCell(value) {
    var text = value == null ? "" : String(value);
    return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
  }

  function compareValues(a, b, type) {
    if (type === "number") return (Number(a) || 0) - (Number(b) || 0);
    if (type === "date") {
      var da = new Date(a).getTime();
      var db = new Date(b).getTime();
      if (!isNaN(da) && !isNaN(db)) return da - db;
    }
    return String(a == null ? "" : a).localeCompare(String(b == null ? "" : b), "en", { numeric: true, sensitivity: "base" });
  }

  function DataTable(root, options) {
    this.root = root;
    this.options = options || {};
    this.columns = this.options.columns || [];
    this.hasDrawer = typeof this.options.renderDrawer === "function";
    this.colMap = {};
    var self = this;
    this.columns.forEach(function (col) { self.colMap[col.key] = col; });
    this.uid = (this.options.name || "dt").replace(/[^a-z0-9_-]/gi, "");
    this.state = {
      search: "",
      filter: "all",
      sort: (this.options.initialSort || []).map(function (item) { return { key: item.key, dir: item.dir === "desc" ? "desc" : "asc" }; }),
      page: 1,
      pageSize: parseInt(this.options.pageSize || 5, 10),
      expanded: {}
    };
    this.mount();
  }

  DataTable.prototype.mount = function () {
    var o = this.options;
    var e = SP.ui.escapeHtml;
    var filterOptions = (o.filterOptions || []).map(function (opt) {
      return '<option value="' + e(opt.value) + '">' + e(opt.label) + "</option>";
    }).join("");
    var sizes = (o.pageSizes || [5, 10, 20]).map(function (size) {
      return '<option value="' + size + '"' + (size === this.state.pageSize ? " selected" : "") + ">" + size + " rows</option>";
    }, this).join("");
    this.root.innerHTML =
      '<div class="dt">' +
      '<div class="dt__toolbar">' +
      '<div class="search-field">' + SP.ui.icon("search") +
      '<input type="search" data-dt-search placeholder="' + e(o.searchPlaceholder || "Search rows…") + '" aria-label="' + e(o.searchPlaceholder || "Search rows") + '" autocomplete="off"></div>' +
      '<div class="dt-controls">' +
      '<select class="dt-select" data-dt-filter aria-label="' + e(o.filterLabel || "Filter") + '"><option value="all">' + e(o.filterAllLabel || "All statuses") + "</option>" + filterOptions + "</select>" +
      '<select class="dt-select" data-dt-pagesize aria-label="Rows per page">' + sizes + "</select>" +
      '<button type="button" class="btn btn--ghost btn--sm" data-dt-export>' + SP.ui.icon("download") + "Export CSV</button>" +
      "</div></div>" +
      '<div class="dt-summary"><span data-dt-summary aria-live="polite"></span><span class="dt-hint"><span class="kbd">Shift</span> + click a column for multi-sort</span></div>' +
      '<div class="table-scroll" data-dt-scroll>' +
      '<table class="data-table"><caption class="sr-only">' + e(o.caption || "Data table") + "</caption>" +
      "<thead data-dt-head></thead><tbody data-dt-body></tbody></table></div>" +
      '<div class="dt-empty" data-dt-empty hidden>' + SP.ui.icon("search") + "<strong>No matching rows</strong><span>Clear the search or choose another status filter.</span></div>" +
      '<div class="dt__footer"><div class="dt-info" data-dt-info aria-live="polite"></div><nav class="pagination" data-dt-pagination aria-label="' + e(o.paginationLabel || "Table pagination") + '"></nav></div>' +
      "</div>";
    this.el = {
      search: this.root.querySelector("[data-dt-search]"),
      filter: this.root.querySelector("[data-dt-filter]"),
      pageSize: this.root.querySelector("[data-dt-pagesize]"),
      exportBtn: this.root.querySelector("[data-dt-export]"),
      summary: this.root.querySelector("[data-dt-summary]"),
      head: this.root.querySelector("[data-dt-head]"),
      body: this.root.querySelector("[data-dt-body]"),
      scroll: this.root.querySelector("[data-dt-scroll]"),
      empty: this.root.querySelector("[data-dt-empty]"),
      info: this.root.querySelector("[data-dt-info]"),
      pagination: this.root.querySelector("[data-dt-pagination]"),
      footer: this.root.querySelector(".dt__footer")
    };
    this.bind();
    this.renderBody();
  };

  DataTable.prototype.bind = function () {
    var self = this;
    this.el.search.addEventListener("input", function () {
      self.state.search = self.el.search.value;
      self.state.page = 1;
      self.renderBody();
    });
    this.el.filter.addEventListener("change", function () {
      self.state.filter = self.el.filter.value;
      self.state.page = 1;
      self.renderBody();
    });
    this.el.pageSize.addEventListener("change", function () {
      self.state.pageSize = parseInt(self.el.pageSize.value, 10) || 5;
      self.state.page = 1;
      self.renderBody();
    });
    this.el.exportBtn.addEventListener("click", function () { self.exportCSV(); });
    this.el.head.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("[data-sort-key]") : null;
      if (!button) return;
      var key = button.getAttribute("data-sort-key");
      self.applySort(key, event.shiftKey);
      self.renderBody();
      var again = self.el.head.querySelector('[data-sort-key="' + key + '"]');
      if (again) again.focus();
    });
    this.el.body.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("[data-dt-toggle]") : null;
      if (!button) return;
      var id = button.getAttribute("data-dt-toggle");
      if (self.state.expanded[id]) delete self.state.expanded[id];
      else self.state.expanded[id] = true;
      self.renderBody();
      var again = self.el.body.querySelector('[data-dt-toggle="' + id + '"]');
      if (again) again.focus();
    });
    this.el.pagination.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("[data-page]") : null;
      if (!button || button.disabled) return;
      var value = button.getAttribute("data-page");
      var totalPages = self.totalPages();
      var next = self.state.page;
      if (value === "prev") next = self.state.page - 1;
      else if (value === "next") next = self.state.page + 1;
      else next = parseInt(value, 10);
      next = Math.max(1, Math.min(totalPages, next));
      if (next === self.state.page) return;
      self.state.page = next;
      self.renderBody();
      var current = self.el.pagination.querySelector(".page-btn.is-current") || self.el.pagination.querySelector("[data-page]");
      if (current) current.focus();
    });
  };

  DataTable.prototype.applySort = function (key, additive) {
    var sort = this.state.sort;
    var existing = null;
    sort.forEach(function (item) { if (item.key === key) existing = item; });
    if (additive) {
      if (existing) {
        existing.dir = existing.dir === "asc" ? "desc" : "asc";
      } else {
        if (sort.length >= 3) sort.shift();
        sort.push({ key: key, dir: "asc" });
      }
    } else {
      var dir = sort.length === 1 && existing ? (existing.dir === "asc" ? "desc" : "asc") : "asc";
      this.state.sort = [{ key: key, dir: dir }];
    }
    this.state.page = 1;
  };

  DataTable.prototype.totalPages = function () {
    return Math.max(1, Math.ceil(this.getView().length / this.state.pageSize));
  };

  /** Rows after search, filter and multi-column sort. */
  DataTable.prototype.getView = function () {
    var self = this;
    var o = this.options;
    var rows = (o.getRows ? o.getRows() : []).slice();
    var tokens = String(this.state.search || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (tokens.length) {
      rows = rows.filter(function (row) {
        var haystack = (o.searchKeys || Object.keys(row)).map(function (key) { return row[key] == null ? "" : String(row[key]); }).join(" ").toLowerCase();
        return tokens.every(function (token) { return haystack.indexOf(token) !== -1; });
      });
    }
    if (o.filterKey && this.state.filter !== "all") {
      rows = rows.filter(function (row) { return String(row[o.filterKey]) === self.state.filter; });
    }
    if (this.state.sort.length) {
      rows.sort(function (a, b) {
        for (var i = 0; i < self.state.sort.length; i++) {
          var item = self.state.sort[i];
          var col = self.colMap[item.key];
          if (!col) continue;
          var av = col.sortValue ? col.sortValue(a) : a[item.key];
          var bv = col.sortValue ? col.sortValue(b) : b[item.key];
          var diff = compareValues(av, bv, col.type || "string");
          if (diff !== 0) return item.dir === "desc" ? -diff : diff;
        }
        return 0;
      });
    }
    return rows;
  };

  DataTable.prototype.rowId = function (row) {
    return this.options.rowId ? String(this.options.rowId(row)) : String(row.id);
  };

  DataTable.prototype.renderHead = function () {
    var self = this;
    var html = "<tr>";
    if (this.hasDrawer) html += '<th scope="col"><span class="sr-only">Details</span></th>';
    this.columns.forEach(function (col) {
      if (!col.sortable) {
        html += '<th scope="col">' + SP.ui.escapeHtml(col.label) + "</th>";
        return;
      }
      var sortIndex = -1;
      self.state.sort.forEach(function (item, index) { if (item.key === col.key) sortIndex = index; });
      var ariaSort = sortIndex === 0 ? (self.state.sort[0].dir === "asc" ? "ascending" : "descending") : "none";
      var indicator = '<span class="sort-ind" aria-hidden="true">';
      if (sortIndex === -1) indicator += "↕";
      else indicator += (self.state.sort[sortIndex].dir === "asc" ? "↑" : "↓") + (self.state.sort.length > 1 ? "<sup>" + (sortIndex + 1) + "</sup>" : "");
      indicator += "</span>";
      html += '<th scope="col" aria-sort="' + ariaSort + '"><button type="button" class="th-sort" data-sort-key="' + SP.ui.escapeHtml(col.key) + '" title="Sort by ' + SP.ui.escapeHtml(col.label) + '">' +
        SP.ui.escapeHtml(col.label) + indicator + "</button></th>";
    });
    html += "</tr>";
    this.el.head.innerHTML = html;
  };

  DataTable.prototype.renderRow = function (row) {
    var self = this;
    var id = this.rowId(row);
    var expanded = !!this.state.expanded[id];
    var colCount = this.columns.length + (this.hasDrawer ? 1 : 0);
    var html = '<tr class="dt-row' + (expanded ? " is-expanded" : "") + '" data-row-id="' + SP.ui.escapeHtml(id) + '">';
    if (this.hasDrawer) {
      var title = this.options.rowTitle ? this.options.rowTitle(row) : id;
      html += '<td class="dt-cell-expand" data-label=""><button type="button" class="dt-expand" data-dt-toggle="' + SP.ui.escapeHtml(id) + '" aria-expanded="' + expanded + '" aria-controls="dt-drawer-' + SP.ui.escapeHtml(id) + '" aria-label="' + (expanded ? "Collapse" : "Expand") + ' details for ' + SP.ui.escapeHtml(title) + '">' + SP.ui.icon("chevron-down") + "</button></td>";
    }
    this.columns.forEach(function (col) {
      var content = col.render ? col.render(row) : SP.ui.escapeHtml(row[col.key]);
      html += '<td data-label="' + SP.ui.escapeHtml(col.label) + '"' + (col.className ? ' class="' + col.className + '"' : "") + ">" + content + "</td>";
    });
    html += "</tr>";
    if (this.hasDrawer && expanded) {
      html += '<tr class="dt-drawer" id="dt-drawer-' + SP.ui.escapeHtml(id) + '"><td colspan="' + colCount + '"><div class="dt-drawer__inner">' + this.options.renderDrawer(row) + "</div></td></tr>";
    }
    return html;
  };

  DataTable.prototype.renderPagination = function (totalPages) {
    var page = this.state.page;
    var html = '<button type="button" class="page-btn" data-page="prev" aria-label="Previous page"' + (page <= 1 ? " disabled" : "") + ">" + SP.ui.icon("chevron-left") + "</button>";
    var pages = [];
    if (totalPages <= 7) {
      for (var i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push("…");
      for (var p = Math.max(2, page - 1); p <= Math.min(totalPages - 1, page + 1); p++) pages.push(p);
      if (page < totalPages - 2) pages.push("…");
      pages.push(totalPages);
    }
    pages.forEach(function (item) {
      if (item === "…") { html += '<span class="dt-info" aria-hidden="true">…</span>'; return; }
      html += '<button type="button" class="page-btn' + (item === page ? " is-current" : "") + '" data-page="' + item + '"' + (item === page ? ' aria-current="page"' : "") + ' aria-label="Page ' + item + '">' + item + "</button>";
    });
    html += '<button type="button" class="page-btn" data-page="next" aria-label="Next page"' + (page >= totalPages ? " disabled" : "") + ">" + SP.ui.icon("chevron-right") + "</button>";
    this.el.pagination.innerHTML = html;
  };

  DataTable.prototype.renderBody = function () {
    var self = this;
    var e = SP.ui.escapeHtml;
    var view = this.getView();
    var totalRows = (this.options.getRows ? this.options.getRows() : []).length;
    var totalPages = Math.max(1, Math.ceil(view.length / this.state.pageSize));
    if (this.state.page > totalPages) this.state.page = totalPages;
    var start = (this.state.page - 1) * this.state.pageSize;
    var pageRows = view.slice(start, start + this.state.pageSize);
    this.renderHead();
    this.el.body.innerHTML = pageRows.map(function (row) { return self.renderRow(row); }).join("");
    var empty = view.length === 0;
    this.el.scroll.hidden = empty;
    this.el.empty.hidden = !empty;
    this.el.pagination.hidden = empty;
    this.el.footer.hidden = empty;
    this.el.summary.innerHTML = "<strong>" + view.length + "</strong> of <strong>" + totalRows + "</strong> rows shown" +
      (this.state.filter !== "all" ? " · status: <strong>" + e(this.state.filter) + "</strong>" : "") +
      (this.state.sort.length ? " · sorted by <strong>" + this.state.sort.length + "</strong> column" + (this.state.sort.length > 1 ? "s" : "") : "");
    if (!empty) {
      this.el.info.textContent = "Showing " + (start + 1) + "–" + Math.min(start + this.state.pageSize, view.length) + " of " + view.length + " rows · page " + this.state.page + " of " + totalPages;
      this.renderPagination(totalPages);
    }
    if (typeof this.options.onRender === "function") this.options.onRender(view, totalRows);
  };

  /** Re-read rows from storage and redraw while keeping toolbar state. */
  DataTable.prototype.refresh = function () {
    this.renderBody();
  };

  DataTable.prototype.exportCSV = function () {
    var view = this.getView();
    if (!view.length) {
      SP.ui.toast("There are no filtered rows to export.", { type: "info", title: "Nothing to export" });
      return;
    }
    var rows = [];
    rows.push(this.columns.map(function (col) { return csvCell(col.label); }).join(","));
    view.forEach(function (row) {
      rows.push(this.columns.map(function (col) {
        var value = col.csv ? col.csv(row) : col.sortValue ? col.sortValue(row) : row[col.key];
        return csvCell(value);
      }).join(","));
    }, this);
    var filename = (this.options.exportName || this.uid) + "-" + new Date().toISOString().slice(0, 10) + ".csv";
    SP.ui.download(filename, "\uFEFF" + rows.join("\r\n"), "text/csv;charset=utf-8");
    SP.ui.toast("Exported " + view.length + " filtered rows to " + filename + ".", { type: "success", title: "CSV ready" });
    SP.sound.play("confirm");
  };

  SP.DataTable = DataTable;
})();
