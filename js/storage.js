/* ==========================================================================
   Skill Proof 3D — Data & Persistence Layer
   Seeds realistic demo content on first visit and exposes one storage API.
   All data lives in localStorage under the "sp3d:v1:" namespace.
   ========================================================================== */
(function () {
  "use strict";

  var NS = "sp3d:v1:";
  var memory = {}; // fallback when localStorage is blocked (private mode / file://)
  var SP = (window.SP = window.SP || {});

  var data = {};

  data.projects = [
    {
      id: "p1", code: "P-01", title: "Neon Core — 3D Hero Engine", category: "webgl",
      categoryLabel: "WebGL", icon: "cube", tone: "crimson", year: "2026",
      course: "Web Project · Al-Isra University", role: "Front-end & Graphics",
      duration: "4 weeks", team: "Solo", status: "Shipped",
      summary: "An interactive Three.js centerpiece with damped parallax, additive neon tubes and a CSS ambient fallback for low-power devices.",
      description: "Neon Core is the visual anchor of Skill Proof 3D. A torus-knot ribbon, a wireframe icosahedron and a particle shell react to pointer and touch input. The scene caps devicePixelRatio, pauses when off-screen and swaps to a pure-CSS ambient mesh when Low-RAM Eco mode is enabled.",
      tech: ["Three.js", "WebGL", "JavaScript", "CSS 3D"],
      metrics: [{ label: "Performance", value: 96 }, { label: "Accessibility", value: 92 }, { label: "Visual craft", value: 94 }],
      features: ["Cursor and touch parallax with smooth damping", "Adaptive DPR capped at 1.75 on High mode", "Clean pause/resume when the hero leaves the viewport", "CSS ambient mesh fallback with zero WebGL cost"],
      architecture: "three-scene.js wraps the renderer in a small class. Geometry is built once, materials update from CSS custom properties on theme change, and a single requestAnimationFrame loop renders only when the scene is visible and Eco mode is off.",
      demo: { label: "Open 3D Lab", href: "lab.html#playground" }
    },
    {
      id: "p2", code: "P-02", title: "Campus Analytics Dashboard", category: "data",
      categoryLabel: "Data Viz", icon: "chart", tone: "cyan", year: "2025",
      course: "Data Structures · Course Project", role: "Developer & Analyst",
      duration: "3 weeks", team: "Pair project", status: "Shipped",
      summary: "A dependency-free dashboard that turns CSV grade data into animated SVG charts, filters and a ranked course overview.",
      description: "Built for a data structures course, this dashboard parses CSV files in the browser, keeps state in memory and renders animated SVG bars and sparklines. It was later reused to visualise IEEE workshop attendance.",
      tech: ["JavaScript", "SVG", "CSS Grid", "CSV parsing"],
      metrics: [{ label: "Performance", value: 93 }, { label: "Accessibility", value: 88 }, { label: "Data clarity", value: 91 }],
      features: ["Client-side CSV parser with quoted-field support", "Animated SVG charts drawn from a single render function", "Filter chips and instant search with empty states", "Keyboard-accessible data table fallback"],
      architecture: "A tiny store object holds raw rows, derived filters and sort state. render() is idempotent: every interaction updates the store, then re-renders the chart and table from that state.",
      demo: { label: "See data tables", href: "schedule.html#deliverables" }
    },
    {
      id: "p3", code: "P-03", title: "Skill Proof 3D — Portfolio OS", category: "web",
      categoryLabel: "Web App", icon: "layers", tone: "gold", year: "2026",
      course: "Web Design & Development · Al-Isra University", role: "Architect & Developer",
      duration: "7 weeks", team: "Solo capstone", status: "Live",
      summary: "A seven-page academic showcase with a shared shell, command palette, validated intake forms and localStorage persistence.",
      description: "The project you are browsing. Seven linked pages share one glassmorphic navigation shell, a command palette, motion tokens and a local data layer. Every table, form, filter and export runs entirely in the browser with zero backend.",
      tech: ["HTML5", "CSS3", "Vanilla JS", "localStorage"],
      metrics: [{ label: "Performance", value: 94 }, { label: "Accessibility", value: 91 }, { label: "Code quality", value: 92 }],
      features: ["Shared nav shell with active indicators and mobile drawer", "Command palette with Ctrl/Cmd + K and keyboard navigation", "Multi-sort semantic tables with CSV export", "Three-step validated intake form with edit and JSON export"],
      architecture: "No framework and no build step. storage.js owns seed data and persistence; ui.js owns icons, toasts, modals, reveals and theming; navbar.js renders the shared shell; app.js wires each page to those services.",
      demo: { label: "View deliverables", href: "schedule.html" }
    },
    {
      id: "p4", code: "P-04", title: "Smart Grid Telemetry Simulator", category: "iot",
      categoryLabel: "IoT", icon: "cpu", tone: "violet", year: "2025",
      course: "Embedded Systems · Lab Project", role: "Firmware & Dashboard",
      duration: "5 weeks", team: "3 students", status: "Shipped",
      summary: "An ESP32 simulator that streams voltage, current and temperature readings to a browser dashboard over WebSocket.",
      description: "The simulator models a small solar micro-grid. ESP32 nodes publish JSON readings over MQTT; a lightweight bridge forwards them to the browser, where gauges show load, battery state and alerts.",
      tech: ["ESP32", "MQTT", "WebSocket", "C++"],
      metrics: [{ label: "Reliability", value: 89 }, { label: "Latency", value: 86 }, { label: "Usability", value: 84 }],
      features: ["Publish/subscribe telemetry with retained state", "Threshold alerts for voltage and temperature", "Reconnect logic with exponential back-off", "Live charts with pause and snapshot controls"],
      architecture: "Firmware tasks sample sensors every 500 ms and publish to three MQTT topics. The bridge replays messages as WebSocket frames; the dashboard keeps a rolling window of 120 samples.",
      demo: { label: "Build your own session", href: "lab.html#register" }
    },
    {
      id: "p5", code: "P-05", title: "Library Semantic Search", category: "ai",
      categoryLabel: "Applied AI", icon: "database", tone: "emerald", year: "2025",
      course: "AI Fundamentals · Research Track", role: "Backend & Evaluation",
      duration: "4 weeks", team: "Pair project", status: "Prototype",
      summary: "A small semantic search prototype that ranks Arabic and English book abstracts by meaning instead of exact keywords.",
      description: "Abstracts are embedded, normalised and stored in SQLite. A FastAPI endpoint accepts a query, returns the closest passages with cosine similarity scores and highlights matched concepts for the evaluator.",
      tech: ["Python", "FastAPI", "SQLite", "Embeddings"],
      metrics: [{ label: "Relevance", value: 87 }, { label: "Speed", value: 90 }, { label: "Evaluation", value: 82 }],
      features: ["Bilingual Arabic/English abstract ingest", "Cosine-similarity ranking with top-k control", "Small labelled evaluation set with precision@5", "Simple HTML client with keyboard-friendly results"],
      architecture: "An offline script builds the embedding table. FastAPI loads the matrix at start-up and answers each query with one dot-product pass, returning JSON to any static front-end.",
      demo: { label: "See evaluation matrix", href: "schedule.html#benchmarks" }
    },
    {
      id: "p6", code: "P-06", title: "IEEE Chapter Identity Kit", category: "design",
      categoryLabel: "Design", icon: "palette", tone: "rose", year: "2025",
      course: "IEEE Student Branch · Al-Isra University", role: "Design Volunteer",
      duration: "Ongoing", team: "Chapter media team", status: "Shipped",
      summary: "A reusable visual kit of templates, colour tokens and motion rules for IEEE student chapter announcements and event slides.",
      description: "Created for the Al-Isra University IEEE Student Branch, the kit standardises event posters, social cards and slide covers. A small CSS token set keeps colours and spacing consistent across volunteers.",
      tech: ["Design Tokens", "CSS", "SVG", "Motion"],
      metrics: [{ label: "Consistency", value: 92 }, { label: "Reuse", value: 90 }, { label: "Clarity", value: 87 }],
      features: ["Token-based colour, type and spacing system", "Reusable event poster and slide templates", "Accessible contrast pairs checked for AA", "Hand-off sheet for new volunteers"],
      architecture: "Everything is stored as editable SVG and CSS. Text stays live, colours are variables, and each template exports cleanly for both print and social formats.",
      demo: { label: "About the journey", href: "about.html#timeline" }
    }
  ];

  data.skills = [
    { id: "s1", name: "HTML5 & Semantics", category: "frontend", icon: "layout", level: 92, years: 4, desc: "Landmarks, forms, tables, metadata and accessible document structure." },
    { id: "s2", name: "Modern CSS", category: "frontend", icon: "palette", level: 91, years: 4, desc: "Custom properties, Grid, Flexbox, clamp() typography and container queries." },
    { id: "s3", name: "JavaScript (ES6+)", category: "frontend", icon: "code", level: 88, years: 4, desc: "Modules, DOM APIs, events, state, validation and clean vanilla architecture." },
    { id: "s4", name: "TypeScript", category: "frontend", icon: "terminal", level: 74, years: 2, desc: "Typed interfaces, generics and safer refactors for larger front-ends." },
    { id: "s5", name: "Three.js", category: "threed", icon: "cube", level: 83, years: 2, desc: "Scene graphs, materials, geometry, raycasting and render-loop control." },
    { id: "s6", name: "WebGL & Shaders", category: "threed", icon: "sparkles", level: 72, years: 2, desc: "GPU pipeline basics, GLSL uniforms and lightweight visual effects." },
    { id: "s7", name: "CSS 3D & Motion", category: "threed", icon: "layers", level: 86, years: 3, desc: "Perspective, preserve-3d tilt cards, reveal choreography and micro-interactions." },
    { id: "s8", name: "Web Audio API", category: "threed", icon: "wave", level: 68, years: 2, desc: "Synthesised UI clicks, confirmation tones and audio gating behind user intent." },
    { id: "s9", name: "Python", category: "data", icon: "terminal", level: 80, years: 3, desc: "Scripts, data cleaning, FastAPI services and academic assignments." },
    { id: "s10", name: "SQL & SQLite", category: "data", icon: "database", level: 76, years: 3, desc: "Relational design, joins, indexes and embedded storage for prototypes." },
    { id: "s11", name: "Node.js & REST", category: "data", icon: "server", level: 73, years: 2, desc: "Small APIs, JSON contracts, fetch and environment-based configuration." },
    { id: "s12", name: "Accessibility & Performance", category: "engineering", icon: "shield", level: 88, years: 3, desc: "WCAG AA contrast, focus order, ARIA, reduced motion and Core Web Vitals." },
    { id: "s13", name: "Git & Collaboration", category: "engineering", icon: "git", level: 84, years: 4, desc: "Branching, meaningful commits, issues, code review and team hand-offs." }
  ];

  data.skillCategories = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend" },
    { id: "threed", label: "3D & Motion" },
    { id: "data", label: "Data & Backend" },
    { id: "engineering", label: "Engineering" }
  ];

  data.comparisons = [
    {
      id: "c1", title: "Frontend Craft", subtitle: "Semantic, responsive, fast interfaces", icon: "layout",
      rows: [{ label: "Today", value: 89 }, { label: "Semester target", value: 95 }],
      note: "HTML5 · Modern CSS · JavaScript · Accessibility"
    },
    {
      id: "c2", title: "Real-time Graphics", subtitle: "3D scenes and purposeful motion", icon: "cube",
      rows: [{ label: "Today", value: 81 }, { label: "Semester target", value: 92 }],
      note: "Three.js · WebGL · CSS 3D · Motion"
    },
    {
      id: "c3", title: "Engineering Quality", subtitle: "Modular code, testing and documentation", icon: "shield",
      rows: [{ label: "Today", value: 84 }, { label: "Semester target", value: 93 }],
      note: "Modules · Git · Performance · Technical writing"
    }
  ];

  data.modules = [
    { icon: "cube", title: "Three.js Hero Engine", desc: "A neon torus-knot centerpiece with damped parallax, adaptive DPR and a clean Eco-mode fallback.", metric: "60 fps target", status: "Live", link: "lab.html#playground" },
    { icon: "database", title: "Data Command Center", desc: "14 deliverables and 10 evaluation benchmarks with multi-sort, expandable drawers and CSV export.", metric: "24 data rows", status: "Live", link: "schedule.html#deliverables" },
    { icon: "shield", title: "Validated Intake", desc: "A three-step form with inline errors, live counters, edit mode, saved submissions and JSON export.", metric: "100% local", status: "Live", link: "contact.html#intake" }
  ];

  data.timeline = [
    { year: "2021", tag: "Origin", title: "First line of code", text: "Started with HTML and CSS in the school computer club, rebuilding pages until layout finally made sense." },
    { year: "2022", tag: "University", title: "Al-Isra University, Amman", text: "Began the Computer Science track and discovered that I learn fastest by shipping small, complete projects." },
    { year: "2023", tag: "IEEE", title: "IEEE Student Branch volunteer", text: "Joined chapter activities, helped run workshops and learned to turn technical ideas into clear visuals." },
    { year: "2024", tag: "Graphics", title: "First WebGL laboratory", text: "Built a small Three.js scene for a class demo. Learned scene graphs, cameras, materials and frame budgets." },
    { year: "2025", tag: "Leadership", title: "IEEE media & design support", text: "Coordinated a reusable identity kit for chapter events and mentored first-year students during onboarding." },
    { year: "2026", tag: "Capstone", title: "Skill Proof 3D", text: "Combined seven pages, a 3D engine, validated forms, data tables and local persistence into this course project." }
  ];

  data.architecture = [
    { icon: "layout", title: "Presentation", files: "index.html → contact.html", desc: "Seven semantic HTML documents share one navigation shell and one visual language.", points: ["Landmarks and skip link on every page", "No inline styles or scripts", "Progressive enhancement friendly"] },
    { icon: "palette", title: "Design System", files: "css/tokens.css · layout.css · components.css · motion.css", desc: "Tokens feed every component; layout handles responsive structure; motion is isolated so it can be reduced.", points: ["Three accent themes via data-theme", "Fluid clamp() typography", "prefers-reduced-motion and Eco overrides"] },
    { icon: "layers", title: "Page Controllers", files: "js/app.js · components/navbar.js", desc: "app.js routes on body[data-page] and hydrates each page; navbar.js renders the shared header, footer, drawer and palette.", points: ["One entry point per page", "Dynamic content escaped before insertion", "Command palette jumps across pages and sections"] },
    { icon: "cpu", title: "Services", files: "ui.js · tables.js · forms.js · three-scene.js", desc: "Small single-purpose modules: UI helpers, the DataTable class, form logic and the WebGL scene.", points: ["DataTable is reused for both tables", "Validators are pure functions", "Scene exposes setPerformance and setTheme"] },
    { icon: "database", title: "Persistence", files: "js/storage.js → localStorage", desc: "Seed data is written on first visit. Every change is saved under the sp3d:v1: namespace.", points: ["Keys: deliverables, benchmarks, submissions, registrations, prefs", "Reset Demo Data restores seed rows", "Graceful in-memory fallback if storage is blocked"] }
  ];

  data.seedDeliverables = [
    { id: "d01", code: "D-01", title: "Requirements & project charter", course: "Web Project", type: "Academic", status: "Completed", progress: 100, due: "2026-11-06", priority: "High", owner: "Ahmad Joudeh", summary: "Defined the seven-page scope, audience, academic constraints and success criteria for Skill Proof 3D.", details: ["Audience and competitor review", "Page map and content inventory", "Signed scope and milestone plan"] },
    { id: "d02", code: "D-02", title: "Wireframes & user flows", course: "Web Project", type: "Academic", status: "Completed", progress: 100, due: "2026-11-13", priority: "High", owner: "Ahmad Joudeh", summary: "Low-fidelity wireframes for desktop and mobile, plus flows for navigation, forms and tables.", details: ["Home, about, skills and projects layouts", "Three-step intake flow", "Table toolbar and row drawer states"] },
    { id: "d03", code: "D-03", title: "Design tokens & obsidian theme", course: "Web Project", type: "Design", status: "Completed", progress: 100, due: "2026-11-20", priority: "High", owner: "Ahmad Joudeh", summary: "Built css/tokens.css with surfaces, text scale, radii, shadows and three accent presets.", details: ["Crimson-Obsidian, Cyber-Cyan and Amber-Gold", "Fluid clamp() type scale", "Focus ring and semantic colors"] },
    { id: "d04", code: "D-04", title: "Seven-page shell & shared navigation", course: "Web Project", type: "Academic", status: "Completed", progress: 100, due: "2026-11-27", priority: "High", owner: "Ahmad Joudeh", summary: "Shared header, mobile drawer, transition curtain, scroll progress bar and command palette.", details: ["Keyboard operable drawer and palette", "Active route indicator", "Live submissions badge"] },
    { id: "d05", code: "D-05", title: "IEEE chapter design sprint", course: "IEEE Student Branch", type: "Activity", status: "Completed", progress: 100, due: "2026-11-28", priority: "Medium", owner: "IEEE Media Team", summary: "Facilitated a weekend sprint to refresh chapter slides and social templates.", details: ["12 reusable templates delivered", "Contrast checks for AA", "Volunteer hand-off session"] },
    { id: "d06", code: "D-06", title: "Three.js hero scene", course: "Web Project", type: "Academic", status: "Completed", progress: 100, due: "2026-12-04", priority: "High", owner: "Ahmad Joudeh", summary: "Interactive neon torus-knot, wireframe core and particle shell with pointer parallax.", details: ["DPR capped at 1.75", "Pause when off-screen", "CSS ambient fallback in Eco mode"] },
    { id: "d07", code: "D-07", title: "Data tables & CSV export", course: "Web Project", type: "Academic", status: "In Progress", progress: 82, due: "2027-01-08", priority: "High", owner: "Ahmad Joudeh", summary: "Reusable DataTable with multi-column sorting, filters, pagination, row drawers and CSV export.", details: ["aria-sort on active column", "Shift-click secondary sort", "Mobile stacked row layout"] },
    { id: "d08", code: "D-08", title: "Validated intake forms", course: "Web Project", type: "Academic", status: "In Progress", progress: 68, due: "2027-01-12", priority: "High", owner: "Ahmad Joudeh", summary: "Three-step contact form with inline errors, live counters, conditional fields and edit mode.", details: ["Email and Jordan phone validation", "Dynamic interest checkboxes", "Saved submissions manager"] },
    { id: "d09", code: "D-09", title: "Lab sandbox & theme presets", course: "Web Project", type: "Academic", status: "In Progress", progress: 55, due: "2027-01-15", priority: "Medium", owner: "Ahmad Joudeh", summary: "Live controls for accent preset, particle density, tilt strength and glow strength.", details: ["Presets saved to localStorage", "Instant 3D density update", "Self-assessment score"] },
    { id: "d10", code: "D-10", title: "Submissions manager & JSON export", course: "Web Project", type: "Academic", status: "Overdue", progress: 74, due: "2026-12-28", priority: "High", owner: "Ahmad Joudeh", summary: "Manager for saved intake requests with search, track filter, viewing, editing, deletion and JSON export.", details: ["View modal with full request", "Delete with confirmation", "Filtered JSON download"] },
    { id: "d11", code: "D-11", title: "Accessibility audit (WCAG AA)", course: "Web Project", type: "Quality", status: "Scheduled", progress: 20, due: "2027-01-22", priority: "High", owner: "Ahmad Joudeh", summary: "Keyboard, contrast, focus order, labels, ARIA live regions and reduced-motion review.", details: ["Tab order on all seven pages", "Dialog focus containment", "Reduced-motion spot checks"] },
    { id: "d12", code: "D-12", title: "Cross-browser QA & mobile pass", course: "Web Project", type: "Quality", status: "Scheduled", progress: 10, due: "2027-01-26", priority: "Medium", owner: "Ahmad Joudeh", summary: "Test Chrome, Edge, Firefox and Safari at 360px, 768px, 1024px and 1440px.", details: ["Table overflow and mobile cards", "Drawer and modal scrolling", "Touch targets at least 40px"] },
    { id: "d13", code: "D-13", title: "Low-RAM Eco & performance tuning", course: "Web Project", type: "Quality", status: "Scheduled", progress: 0, due: "2027-01-29", priority: "Medium", owner: "Ahmad Joudeh", summary: "Verify the Eco toggle pauses the WebGL loop and reduces particle work.", details: ["Confirm no rAF while Eco is on", "Lower particle count in Balanced mode", "Lighthouse performance pass"] },
    { id: "d14", code: "D-14", title: "Final report & viva demonstration", course: "Web Project", type: "Academic", status: "In Progress", progress: 45, due: "2027-02-05", priority: "High", owner: "Ahmad Joudeh", summary: "Write the project report and prepare a live defense walkthrough of every requirement.", details: ["Architecture and data-flow diagrams", "Requirement-to-file mapping", "Five-minute live demo script"] }
  ];

  data.seedBenchmarks = [
    { id: "b01", axis: "Performance", indicator: "Lighthouse performance score", weight: 20, score: 94, target: 90, status: "Above Target", note: "Measured on the home page with the Three.js CDN cached. LCP stays under 2.2s on a simulated 4G profile.", action: "Keep fonts to two families and defer the Three.js CDN script." },
    { id: "b02", axis: "Accessibility", indicator: "WCAG AA contrast, focus and ARIA", weight: 15, score: 91, target: 90, status: "Above Target", note: "Text contrast, visible focus rings, aria-sort, aria-invalid and dialog labels are implemented across all pages.", action: "Re-test the mobile drawer focus trap after final styling changes." },
    { id: "b03", axis: "User Experience", indicator: "Navigation clarity and micro-interactions", weight: 15, score: 88, target: 90, status: "Near Target", note: "Active underline, command palette and transition curtain make movement predictable. First-time users still miss the command shortcut on touch devices.", action: "Add a visible command palette button label on tablet widths." },
    { id: "b04", axis: "Code Quality", indicator: "Modular vanilla JavaScript architecture", weight: 15, score: 92, target: 85, status: "Above Target", note: "Storage, UI helpers, scene engine, tables and forms live in separate files with no global leaks beyond the SP namespace.", action: "Keep functions small and escape all user-provided strings before rendering." },
    { id: "b05", axis: "Responsiveness", indicator: "360px to 1440px layout integrity", weight: 10, score: 86, target: 90, status: "Near Target", note: "Mobile-first grids and stacked table rows work well. Wide schedule toolbars are tight around 720px.", action: "Let table toolbar controls wrap onto two rows below 880px." },
    { id: "b06", axis: "3D Graphics", indicator: "Scene framerate and devicePixelRatio cap", weight: 10, score: 83, target: 85, status: "Near Target", note: "DPR is capped at 1.75 on High and 1.5 on Balanced. The particle shell is reduced in Balanced mode.", action: "Measure frame time on integrated graphics and lower particle count if above 16ms." },
    { id: "b07", axis: "Low-RAM Mode", indicator: "Eco fallback on constrained devices", weight: 5, score: 96, target: 85, status: "Above Target", note: "Eco mode cancels requestAnimationFrame and swaps to a CSS ambient mesh while keeping layout and HUD content stable.", action: "Confirm that toggling Eco back to High resumes the scene without a full reload." },
    { id: "b08", axis: "Content", indicator: "Technical writing and data realism", weight: 5, score: 85, target: 80, status: "Above Target", note: "Seed projects, deliverables and evaluation rows use specific, self-contained academic content.", action: "Proofread every page once more before the final submission." },
    { id: "b09", axis: "Testing", indicator: "Cross-browser scenario coverage", weight: 3, score: 68, target: 80, status: "Needs Work", note: "Chrome and Edge are verified. Firefox and Safari checks are still partial, especially dialog backdrops.", action: "Run the manual checklist on Firefox and Safari before the defense." },
    { id: "b10", axis: "Documentation", indicator: "README and viva defense guide", weight: 2, score: 76, target: 80, status: "Needs Work", note: "The README explains setup, structure and requirement mapping. Screenshot placeholders are intentionally avoided until the final build is frozen.", action: "Add final screenshots and line references to README before submission." }
  ];

  data.tracks = {
    web: { label: "Web & Interface Engineering", icon: "layout", interests: [ { id: "frontend", label: "Frontend architecture" }, { id: "three", label: "3D & motion" }, { id: "a11y", label: "Accessibility & performance" } ] },
    data: { label: "Data & Applied AI", icon: "database", interests: [ { id: "analytics", label: "Analytics dashboards" }, { id: "python", label: "Python & APIs" }, { id: "ml", label: "Applied machine learning" } ] },
    embedded: { label: "Embedded & IoT", icon: "cpu", interests: [ { id: "firmware", label: "ESP32 firmware" }, { id: "sensors", label: "Sensors & protocols" }, { id: "edge", label: "Edge dashboards" } ] },
    research: { label: "Academic & IEEE", icon: "file", interests: [ { id: "paper", label: "IEEE paper writing" }, { id: "design", label: "Chapter design" }, { id: "talks", label: "Technical talks" } ] }
  };

  data.priorities = {
    academic: { label: "Academic review", desc: "Course project feedback or demo session", icon: "file" },
    technical: { label: "Technical support", desc: "Code, performance or deployment question", icon: "terminal" },
    collab: { label: "Collaboration", desc: "IEEE activity, hackathon or team project", icon: "user" },
    review: { label: "Portfolio review", desc: "UX, accessibility or visual feedback", icon: "eye" }
  };

  data.sessions = [
    { id: "s1", title: "Three.js Kickstart Workshop", date: "2027-01-10", time: "5:00 PM", seats: "18 / 24 seats", mode: "Online" },
    { id: "s2", title: "Accessible UI Lab", date: "2027-01-17", time: "4:00 PM", seats: "12 / 20 seats", mode: "Al-Isra University" },
    { id: "s3", title: "IEEE Portfolio Clinic", date: "2027-01-24", time: "1:00 PM", seats: "9 / 16 seats", mode: "IEEE Student Branch" }
  ];

  data.assessment = [
    "I can build a responsive multi-page site with semantic HTML and modern CSS.",
    "I can write modular vanilla JavaScript and manage state in localStorage.",
    "I understand form validation, tables, sorting, filtering and CSV or JSON export.",
    "I can explain how a Three.js scene renders and how to keep it performant.",
    "I can audit a page for accessibility, keyboard use and reduced-motion support."
  ];

  data.seedSubmissions = [
    { id: "sub-seed-1", name: "Layan Haddad", email: "layan.haddad@example.com", phone: "0791234567", track: "web", priority: "academic", interests: ["frontend", "three"], message: "I would like to see the Three.js hero and the data tables walkthrough during the course demo session next week.", attachment: "project-brief.pdf", createdAt: "2026-12-27T10:30:00.000Z", updatedAt: "2026-12-27T10:30:00.000Z" },
    { id: "sub-seed-2", name: "Omar Khatib", email: "omar.khatib@example.com", phone: "0787654321", track: "data", priority: "collab", interests: ["analytics", "python"], message: "Our IEEE chapter is planning a dashboard workshop. Could we adapt the analytics project and the CSV parser for a student session?", attachment: "", createdAt: "2026-12-28T13:10:00.000Z", updatedAt: "2026-12-28T13:10:00.000Z" },
    { id: "sub-seed-3", name: "Sara Obeidat", email: "sara.obeidat@example.com", phone: "+962795551234", track: "web", priority: "review", interests: ["three", "a11y"], message: "I reviewed the portfolio on my phone. The presentation is strong and the mobile drawer works well. I have a few notes about the color contrast in the footer.", attachment: "portfolio-notes.pdf", createdAt: "2026-12-29T16:45:00.000Z", updatedAt: "2026-12-29T16:45:00.000Z" }
  ];

  data.seedRegistrations = [
    { id: "reg-seed-1", name: "Layan Haddad", email: "layan.haddad@example.com", sessionId: "s1", createdAt: "2026-12-28T09:15:00.000Z" },
    { id: "reg-seed-2", name: "Omar Khatib", email: "omar.khatib@example.com", sessionId: "s3", createdAt: "2026-12-29T14:40:00.000Z" }
  ];

  data.defaultPrefs = {
    theme: "crimson",
    perf: "auto",
    sound: false,
    lab: { density: 65, tilt: 9, glow: 70 },
    sim: { hours: 8, projects: 3, reviews: 4, level: "mid" },
    assessment: { score: 0, answers: {}, updatedAt: null }
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(NS + key);
      if (raw !== null) return JSON.parse(raw);
    } catch (error) {
      if (Object.prototype.hasOwnProperty.call(memory, key)) return clone(memory[key]);
    }
    return fallback;
  }

  function write(key, value) {
    memory[key] = clone(value);
    try {
      window.localStorage.setItem(NS + key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function remove(key) {
    delete memory[key];
    try { window.localStorage.removeItem(NS + key); } catch (error) { /* storage blocked */ }
  }

  function emit(name, detail) {
    window.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  }

  function mergePrefs(base, patch) {
    var next = clone(base);
    Object.keys(patch || {}).forEach(function (key) {
      var value = patch[key];
      if (value && typeof value === "object" && !Array.isArray(value) && next[key] && typeof next[key] === "object") {
        next[key] = Object.assign({}, next[key], value);
      } else {
        next[key] = value;
      }
    });
    return next;
  }

  function seedIfNeeded() {
    var seeded = false;
    if (read("deliverables", null) === null) { write("deliverables", data.seedDeliverables); seeded = true; }
    if (read("benchmarks", null) === null) { write("benchmarks", data.seedBenchmarks); seeded = true; }
    if (read("submissions", null) === null) { write("submissions", data.seedSubmissions); seeded = true; }
    if (read("registrations", null) === null) { write("registrations", data.seedRegistrations); seeded = true; }
    if (read("prefs", null) === null) { write("prefs", data.defaultPrefs); seeded = true; }
    return seeded;
  }

  SP.data = data;
  SP.NS = NS;

  SP.store = {
    init: function () {
      return seedIfNeeded();
    },

    read: read,
    write: write,

    /* Preferences ------------------------------------------------------- */
    getPrefs: function () {
      return mergePrefs(data.defaultPrefs, read("prefs", {}));
    },
    updatePrefs: function (patch) {
      var next = mergePrefs(this.getPrefs(), patch);
      write("prefs", next);
      emit("sp:prefs", next);
      return next;
    },

    /* Core tables ------------------------------------------------------- */
    getDeliverables: function () { return clone(read("deliverables", data.seedDeliverables)); },
    saveDeliverables: function (rows) { write("deliverables", rows); emit("sp:data"); },
    getBenchmarks: function () { return clone(read("benchmarks", data.seedBenchmarks)); },
    saveBenchmarks: function (rows) { write("benchmarks", rows); emit("sp:data"); },

    /* Submissions ------------------------------------------------------- */
    getSubmissions: function () { return clone(read("submissions", data.seedSubmissions)); },
    saveSubmissions: function (rows) {
      var ok = write("submissions", rows);
      if (ok) emit("sp:submissions", { count: rows.length });
      return ok;
    },
    addSubmission: function (payload) {
      var rows = this.getSubmissions();
      var now = new Date().toISOString();
      var record = Object.assign({}, payload, {
        id: "sub-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
        createdAt: now,
        updatedAt: now
      });
      rows.unshift(record);
      if (!this.saveSubmissions(rows)) return null;
      return record;
    },
    updateSubmission: function (id, payload) {
      var rows = this.getSubmissions();
      var index = rows.findIndex(function (row) { return row.id === id; });
      if (index === -1) return null;
      rows[index] = Object.assign({}, rows[index], payload, { id: id, updatedAt: new Date().toISOString() });
      if (!this.saveSubmissions(rows)) return null;
      return rows[index];
    },
    deleteSubmission: function (id) {
      var rows = this.getSubmissions().filter(function (row) { return row.id !== id; });
      return this.saveSubmissions(rows);
    },

    /* Lab registrations ------------------------------------------------- */
    getRegistrations: function () { return clone(read("registrations", data.seedRegistrations)); },
    saveRegistrations: function (rows) {
      var ok = write("registrations", rows);
      if (ok) emit("sp:registrations", { count: rows.length });
      return ok;
    },
    addRegistration: function (payload) {
      var rows = this.getRegistrations();
      var record = Object.assign({}, payload, {
        id: "reg-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
        createdAt: new Date().toISOString()
      });
      rows.unshift(record);
      if (!this.saveRegistrations(rows)) return null;
      return record;
    },
    deleteRegistration: function (id) {
      var rows = this.getRegistrations().filter(function (row) { return row.id !== id; });
      return this.saveRegistrations(rows);
    },

    /* Reset ------------------------------------------------------------- */
    resetDemoData: function () {
      write("deliverables", data.seedDeliverables);
      write("benchmarks", data.seedBenchmarks);
      write("submissions", data.seedSubmissions);
      write("registrations", data.seedRegistrations);
      emit("sp:submissions", { count: data.seedSubmissions.length });
      emit("sp:registrations", { count: data.seedRegistrations.length });
      emit("sp:data-reset");
      emit("sp:data");
      return true;
    },

    clearAll: function () {
      ["deliverables", "benchmarks", "submissions", "registrations", "prefs"].forEach(remove);
      seedIfNeeded();
    }
  };
})();

})();
