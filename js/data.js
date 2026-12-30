/* ==========================================================================
   SHARED DATA — Stationary data for the university course project
   ========================================================================== */

window.__data = {
  scheduleData: [
    { id: 1, course: "Advanced Algorithms", professor: "Dr. Sarah Chen", room: "B-204", day: "Mon/Wed", time: "10:00 AM - 11:30 AM", status: "in-progress" },
    { id: 2, course: "Data Science Foundations", professor: "Prof. Marcus Webb", room: "A-102", day: "Tue/Thu", time: "2:00 PM - 3:30 PM", status: "completed" },
    { id: 3, course: "Computer Graphics", professor: "Dr. Elena Rodriguez", room: "C-310", day: "Mon/Fri", time: "9:00 AM - 10:30 AM", status: "upcoming" },
    { id: 4, course: "Operating Systems", professor: "Prof. James Wilson", room: "B-108", day: "Tue/Thu", time: "11:00 AM - 12:30 PM", status: "in-progress" },
    { id: 5, course: "Machine Learning", professor: "Dr. Sofia Patel", room: "A-205", day: "Wed/Fri", time: "2:30 PM - 4:00 PM", status: "upcoming" },
    { id: 6, course: "Web Technologies", professor: "Prof. Kevin Liu", room: "D-115", day: "Mon/Wed", time: "3:00 PM - 4:30 PM", status: "completed" },
  ],

  skillsData: [
    { category: "Programming", items: [
      { name: "JavaScript", level: 92, color: "#ff2e55" },
      { name: "TypeScript", level: 88, color: "#00e5ff" },
      { name: "Python", level: 85, color: "#00ff88" },
      { name: "Go", level: 78, color: "#00e5ff" },
      { name: "Rust", level: 72, color: "#ffb800" },
    ]},
    { category: "Frontend", items: [
      { name: "React", level: 90, color: "#00e5ff" },
      { name: "Vue.js", level: 75, color: "#ffb800" },
      { name: "Svelte", level: 70, color: "#00ff88" },
      { name: "HTML/CSS", level: 95, color: "#ff2e55" },
      { name: "SCSS", level: 83, color: "#00e5ff" },
    ]},
    { category: "Tools & DevOps", items: [
      { name: "Docker", level: 80, color: "#ffb800" },
      { name: "Kubernetes", level: 70, color: "#00ff88" },
      { name: "Git", level: 92, color: "#ff2e55" },
      { name: "CI/CD", level: 78, color: "#00e5ff" },
      { name: "Figma", level: 85, color: "#ff2e55" },
    ]},
    { category: "Databases", items: [
      { name: "PostgreSQL", level: 82, color: "#00e5ff" },
      { name: "MongoDB", level: 78, color: "#ffb800" },
      { name: "Redis", level: 72, color: "#ff2e55" },
      { name: "Elasticsearch", level: 68, color: "#00ff88" },
      { name: "Neo4j", level: 65, color: "#ffb800" },
    ]},
  ],

  timelineData: [
    { id: 1, year: 2020, title: "University Enrollment", description: "Enrolled in Computer Science program with focus on interactive media and human-computer interaction." },
    { id: 2, year: 2021, title: "First Internship", description: "Interned at TechFlow Labs, contributing to a real-time collaboration platform used by 10k+ daily users." },
    { id: 3, year: 2022, title: "Debut Project", description: "Launched 'CodeCanvas', a digital whiteboard tool featured on Product Hunt with 5k+ early adopters." },
    { id: 4, year: 2023, title: "Research Assistantship", description: "Served as Research Assistant for AI-driven code review system, published paper at ACM CHI Conference." },
    { id: 5, year: 2024, title: "Graduate Studies", description: "Started M.S. in Human-Computer Interaction, focusing on inclusive design and accessibility." },
    { id: 6, year: 2025, title: "Course Project", description: "Building an interactive 3D-enhanced university portfolio showcasing academic and technical growth." },
  ],

  projectsData: [
    { id: 1, title: "CourseFlow", tags: ["React", "TypeScript", "Node.js"], description: "A collaborative course planning platform helping students optimize their semester schedules with AI-assisted recommendations.", previewUrl: "#" },
    { id: 2, title: "Echo", tags: ["Vue.js", "Go", "Docker"], description: "Real-time messaging app with end-to-end encryption, built for a university privacy research project.", previewUrl: "#" },
    { id: 3, title: "FormSpec", tags: ["Svelte", "PostgreSQL", "Figma"], description: "Design-to-code workflow tool that converts Figma designs into responsive HTML/CSS components instantly.", previewUrl: "#" },
    { id: 4, title: "Lumina", tags: ["Three.js", "Python", "React"], description: "Interactive data visualization dashboard for research analytics, featuring 3D particle networks and filtering.", previewUrl: "#" },
    { id: 5, title: "Gridlock", tags: ["JavaScript", "Python", "Kubernetes"], description: "Distributed task scheduler for academic research clusters, optimizing resource allocation across 50+ nodes.", previewUrl: "#" },
    { id: 6, title: "MetaNote", tags: ["React", "TensorFlow", "Docker"], description: "AI-powered note-taking app that auto-generates summaries and highlights key concepts from lecture transcripts.", previewUrl: "#" },
  ],

  featuredModules: [
    { id: 1, title: "Course Catalog", description: "Browse available courses with filters, search, and instructor information.", icon: "📚", link: "#schedule" },
    { id: 2, title: "Skills Dashboard", description: "Visualize your technical skill progression with animated progress rings.", icon: "📊", link: "#skills" },
    { id: 3, title: "Project Showcase", description: "Explore featured projects with interactive 3D card previews.", icon: "🚀", link: "#projects" },
    { id: 4, title: "Schedule Builder", description: "Plan your academic term with intelligent scheduling and conflict detection.", icon: "🗓️", link: "#schedule" },
  ],
};
