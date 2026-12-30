/* ==========================================================================
   I18N MODULE — Arabic/English translation with RTL support
   ========================================================================== */

(function() {
  'use strict';

  var translations = {
    en: {
      // Navigation
      nav_home: 'Home',
      nav_about: 'About',
      nav_skills: 'Skills',
      nav_projects: 'Projects',
      nav_schedule: 'Schedule',
      nav_contact: 'Contact',
      nav_code: 'Source Code',

      // Hero
      hero_badge: 'Interactive 3D Course Project',
      hero_title: 'Learn. Build.<br>Showcase.',
      hero_subtitle: 'A production-grade multi-page website combining modern CSS, semantic HTML, interactive tables, validated forms, and a real-time Three.js scene.',
      hero_projects: 'Explore Projects',
      hero_contact: 'Get in Touch',
      hero_stat_pages: 'Linked Pages',
      hero_stat_client: 'Client-Side',
      hero_stat_fps: '3D Scene',

      // Homepage specific
      home_eyebrow: 'Course project · Al-Isra University · Amman',
      home_lead: "I'm <strong>Ahmad Joudeh</strong>, a computer science student in Amman. <strong>Skill Proof 3D</strong> turns coursework, IEEE Student Branch activities and late-night experiments into one interactive engineering showcase.",
      hero_btn_projects: 'Explore Projects',
      hero_btn_lab: 'Open the 3D Lab',
      hero_proof_1: '7 linked pages',
      hero_proof_2: 'Vanilla JS + Three.js',
      hero_proof_3: 'Zero backend',
      hero_hud_tilt: 'Move pointer · Tilt scene',

      // Featured modules
      modules_badge: 'FEATURED MODULES',
      modules_title: "What's Inside",
      modules_desc: 'Each module demonstrates a core web technology from the course syllabus.',
      module1_title: 'Course Catalog',
      module1_desc: 'Browse available courses with filters, search, and instructor information.',
      module2_title: 'Skills Dashboard',
      module2_desc: 'Visualize your technical skill progression with animated progress rings.',
      module3_title: 'Project Showcase',
      module3_desc: 'Explore featured projects with interactive 3D card previews.',
      module4_title: 'Schedule Builder',
      module4_desc: 'Plan your academic term with intelligent scheduling and conflict detection.',

      // Metrics/KPI
      metrics_eyebrow: '01 — Proof in numbers',
      metrics_title: 'A small site with measurable depth.',
      metrics_aside: 'Every number below is produced by the site itself. No mock analytics, no external services.',
      kpi_1_label: 'Linked pages, one shared shell',
      kpi_1_note: 'Home, About, Skills, Projects, Schedule, Lab and Contact. Each page loads the same header, footer, command palette and theme engine.',
      kpi_2_label: 'Case-study projects',
      kpi_2_note: 'WebGL, data, IoT, applied AI and design.',
      kpi_3_label: 'Documented skills',
      kpi_3_note: 'Grouped into four stacks with animated rings.',
      kpi_4_label: 'Stored in your browser',
      kpi_4_note: 'Tables, requests, registrations and preferences use localStorage.',
      kpi_5_label: 'Accent themes',
      kpi_5_note: 'Crimson-Obsidian, Cyber-Cyan and Amber-Gold.',
      kpi_6_label: 'Seed rows in the data tables',
      kpi_6_note: '14 deliverables and 10 evaluation benchmarks.',

      // Featured modules section
      featured_eyebrow: '02 — Featured modules',
      featured_title: 'Three systems doing the heavy lifting.',
      featured_desc: 'Each module is a separate, readable JavaScript file. They talk through a tiny SP namespace instead of a framework.',
      featured_btn: 'See the architecture',

      // Quick demo
      demo_eyebrow: '03 — Quick demo actions',
      demo_title: 'Open a live feature in one click.',
      demo_desc: 'These are the four places to start a five-minute viva demo. Every action opens a working, seeded feature.',
      demo_1_title: 'Project gallery',
      demo_1_desc: 'Filter, search, 3D tilt and detail modals',
      demo_2_title: 'Data command center',
      demo_2_desc: 'Sort, filter, expand rows and export CSV',
      demo_3_title: 'Interactive lab',
      demo_3_desc: 'Themes, density, tilt, assessment and sign-up',
      demo_4_title: 'Validated intake',
      demo_4_desc: 'Three steps, inline errors and JSON export',

      // Stack
      stack_eyebrow: '04 — Core stack',
      stack_title: 'Five strongest tools, updated from the skills page data.',
      home_skills: 'Core skills',

      // CTA
      cta_eyebrow: 'Ready for the defense?',
      cta_title: 'See the whole system, not just a screenshot.',
      cta_desc: 'Start with the milestone story, then test a table, a form and the Low-RAM Eco toggle live.',
      cta_btn_1: 'Meet the journey',
      cta_btn_2: 'Saved requests',

      // About
      about_badge: 'ABOUT THE PROJECT',
      about_title: 'Academic Profile & Methodology',
      about_desc: 'A university course project demonstrating modern front-end engineering — CSS design systems, semantic tables, accessible forms, and interactive 3D.',
      about_eyebrow: '01 — Project story',
      about_title_1: 'From a first <em>index.html</em> to a seven-page product.',
      about_desc: 'Skill Proof 3D is my answer to a simple question: how do you show what you can build without asking anyone to imagine it? You put a working, measurable system in front of them.',
      about_quote: '"If I cannot explain how a feature works, I am not finished building it." That rule shaped every file in this project.',
      about_facts: 'Student profile',
      about_fact_1: 'Based in Amman, Jordan',
      about_fact_2: 'University Al-Isra University',
      about_fact_3: 'Community IEEE Student Branch volunteer',
      about_fact_4: 'Focus Vanilla JS · CSS systems · Three.js',
      about_btn: 'See the work',

      // Timeline
      timeline_badge: 'MILESTONES',
      timeline_title: 'Development Timeline',
      timeline_desc: 'Key milestones from enrollment to course project completion.',
      timeline_eyebrow: '02 — Milestones',
      timeline_title_1: 'Six years, six turns in the road.',

      // Roles
      methodology_badge: 'METHODOLOGY',
      methodology_title: 'How We Built It',
      methodology_desc: 'Core principles guiding the architecture and design.',
      roles_eyebrow: '03 — Role &amp; methodology matrix',
      roles_title_1: 'Four roles, one delivery loop.',
      method1_title: 'Design System First',
      method1_desc: 'CSS custom properties, glassmorphism, consistent spacing scale, and responsive grid layout. Dark obsidian theme with vibrant accents.',
      method2_title: 'Modular JavaScript',
      method2_desc: 'ES6 modular pattern converted to window-namespace globals for direct browser loading. Each module handles one concern: data, forms, tables, 3D scene.',
      method3_title: 'Accessibility & Performance',
      method3_desc: 'prefers-reduced-motion fallback, focus-visible indicators, WCAG AA contrast, 3D scene pauses when off-screen, and Eco mode for low-power devices.',

      // Architecture
      architecture_eyebrow: '04 — Architecture',
      architecture_title_1: 'Five layers. No framework. No build step.',
      architecture_grid: 'Architecture layers',

      // Skills
      skills_badge: 'TECHNICAL STACK',
      skills_title: 'Skills & Tech',
      skills_desc: 'Categorized technical stack with animated progress rings and interactive filter tabs.',
      filter_all: 'All Skills',
      filter_prog: 'Programming',
      filter_front: 'Frontend',
      filter_tools: 'Tools & DevOps',
      filter_db: 'Databases',

      // Projects
      projects_badge: 'PROJECT SHOWCASE',
      projects_title: 'Featured Projects',
      projects_desc: 'Interactive 3D tilt cards with modal previews and detailed project information.',
      project_view: 'View Details',

      // Schedule
      schedule_badge: 'ACADEMIC SCHEDULE',
      schedule_title: 'Course Schedule',
      schedule_desc: 'Interactive data table with live search, column sorting, status filtering, and mobile card view.',

      // Lab
      playground_eyebrow: '01 — Playground',
      playground_title_1: 'Theme, density, tilt and glow.',
      lab_grid: 'Lab controls',

      assess_eyebrow: '02 — Self-assessment',
      assess_title_1: 'Could you defend this project today?',
      assess_list: 'Assessment items',
      assess_result: 'Assessment result',

      register_eyebrow: '03 — Registration builder',
      register_title_1: 'Reserve a seat in an upcoming session.',
      register_panel: 'Workshop registration',

      // Contact
      contact_badge: 'GET IN TOUCH',
      contact_title: 'Contact Form',
      contact_desc: 'Validated multi-field form with live error messages, character counters, and localStorage persistence.',
      intake_eyebrow: '01 — Intake form',
      intake_title_1: 'Tell me what you need. Be specific.',
      contact_info: 'Contact details',
      contact_summary: 'Live request summary',
      contact_summary_list: 'Summary items',
      submissions_manager: 'Submissions manager',
      field_name: 'Full Name',
      field_email: 'Email',
      field_phone: 'Phone (optional)',
      field_subject: 'Subject',
      field_message: 'Message',
      field_subscribe: 'Subscribe to project updates (optional)',
      subject_academic: 'Academic Inquiry',
      subject_technical: 'Technical Support',
      subject_collab: 'Collaboration',
      subject_feedback: 'Feedback',
      btn_submit: 'Send Message',
      btn_clear: 'Clear Form',
      required: '*',
      placeholder_name: 'Your full name',
      placeholder_email: 'you@example.com',
      placeholder_phone: '+962 79 000 0000',
      placeholder_message: 'Write your message here...',
      validation_required: 'This field is required.',
      validation_email: 'Please enter a valid email address.',
      validation_phone: 'Please enter a valid phone number (7-15 digits).',
      validation_min: 'Minimum {0} characters.',
      validation_max: 'Maximum {0} characters.',
      success_title: 'Submission Successful!',
      success_desc: 'Your submission has been saved. Here is a summary:',
      success_hint: 'Saved to localStorage.',
      btn_resubmit: 'Submit Another',

      // Footer
      footer_desc: 'A university course project demonstrating modern front-end engineering: CSS design systems, semantic tables, accessible forms, and interactive 3D.',
      footer_pages: 'Pages',
      footer_tech: 'Technologies',
      footer_features: 'Features',
      footer_copyright: '© 2026 CoursePortfolio — University Course Project. All rights reserved.',

      // Motion toggle
      motion_pause: '⏸ Pause 3D',
      motion_resume: '▶ Resume 3D',

      // Code page
      code_badge: 'SOURCE CODE',
      code_title: 'Website Source Code',
      code_desc: 'View the complete source code of this project. All files are displayed below with syntax highlighting.',
      code_files: 'Files',
      code_copy: 'Copy',
      code_copied: 'Copied!',
      code_download: 'Download All',

      // Language toggle
      lang_en: 'English',
      lang_ar: 'العربية',
    },
    ar: {
      // Navigation
      nav_home: 'الرئيسية',
      nav_about: 'من نحن',
      nav_skills: 'المهارات',
      nav_projects: 'المشاريع',
      nav_schedule: 'الجدول',
      nav_contact: 'تواصل',
      nav_code: 'الكود المصدري',

      // Hero
      hero_badge: 'مشروع دورة تفاعلي بتقنية 3D',
      hero_title: 'تعلّم. ابني.<br>اعرض.',
      hero_subtitle: 'موقع متعدد الصفحات بجودة إنتاجية يجمع بين CSS الحديثة، HTML الدلالي، الجداول التفاعلية، النماذج المعتمدة، ومشهد Three.js في الوقت الفعلي.',
      hero_projects: 'استكشف المشاريع',
      hero_contact: 'تواصل معنا',
      hero_stat_pages: 'صفحات مرتبطة',
      hero_stat_client: 'من جانب العميل',
      hero_stat_fps: 'مشهد 3D',

      // Homepage specific
      home_eyebrow: 'مشروع دورة · جامعة الإسراء · عمان',
      home_lead: 'أنا <strong>أحمد جودة</strong>، طالب علوم حاسوب في عمان. <strong>Skill Proof 3D</strong> يحول المقررات، أنشطة فرع IEEE الطلابي والتجارب الليلية إلى عرض هندسي تفاعلي واحد.',
      hero_btn_projects: 'استكشاف المشاريع',
      hero_btn_lab: 'فتح مختبر 3D',
      hero_proof_1: '7 صفحات مرتبطة',
      hero_proof_2: 'Vanilla JS + Three.js',
      hero_proof_3: 'بدون backend',
      hero_hud_tilt: 'حرك المؤشر · أمِل المشهد',

      // Featured modules
      modules_badge: 'الوحدات المميزة',
      modules_title: 'ماذا في الداخل',
      modules_desc: 'كل وحدة تعرض تقنية ويب أساسية من منهج الدورة.',
      module1_title: 'فهرس المقررات',
      module1_desc: 'تصفح المقررات المتاحة مع التصفية والبحث ومعلومات المدرسين.',
      module2_title: 'لوحة المهارات',
      module2_desc: 'تصوّر تقدم مهاراتك التقنية بحلقات تقدم متحركة.',
      module3_title: 'عرض المشاريع',
      module3_desc: 'استكشف المشاريع المميزة بمعاينات بطاقات 3D تفاعلية.',
      module4_title: 'بناء الجدول',
      module4_desc: 'خطط لفصلك الدراسي مع جدولة ذكية وكشف التعارضات.',

      // Metrics/KPI
      metrics_eyebrow: '01 — البراهين بالأرقام',
      metrics_title: 'موقع صغير بعمق قابل للقياس.',
      metrics_aside: 'كل رقم أدناه يُنتج بواسطة الموقع نفسه. لا تحليلات وهمية، لا خدمات خارجية.',
      kpi_1_label: 'صفحات مرتبطة، غلاف مشترك واحد',
      kpi_1_note: 'الرئيسية، من نحن، المهارات، المشاريع، الجدول، المختبر، تواصل. كل صفحة تحمل نفس الهيدر، الفوتر، لوحة الأوامر ومحرك السمات.',
      kpi_2_label: 'مشاريع دراسات حالة',
      kpi_2_note: 'WebGL، البيانات، إنترنت الأشياء، الذكاء الاصطناعي التطبيقي والتصميم.',
      kpi_3_label: 'مهارات موثقة',
      kpi_3_note: 'مجمعة في أربع مجموعات مع حلقات متحركة.',
      kpi_4_label: 'مخزنة في متصفحك',
      kpi_4_note: 'الجداول، الطلبات، التسجيلات والتفضيلات تستخدم localStorage.',
      kpi_5_label: 'سمات ألوان',
      kpi_5_note: 'قرمزي-أوبسيديان، سيبر-سيان، وعصفر-ذهبي.',
      kpi_6_label: 'صفوف أولية في جداول البيانات',
      kpi_6_note: '14 تسليماً و 10 معايير تقييم.',

      // Featured modules section
      featured_eyebrow: '02 — الوحدات المميزة',
      featured_title: 'ثلاث أنظمة تقوم بالعمل الثقيل.',
      featured_desc: 'كل وحدة ملف جافاسكريبت مستقل وقابل للقراءة. تتواصل عبر فضاء أسماء SP صغير بدلاً من إطار عمل.',
      featured_btn: 'عرض المعمارية',

      // Quick demo
      demo_eyebrow: '03 — إجراءات العرض السريع',
      demo_title: 'افتح ميزة مباشرة بنقرة واحدة.',
      demo_desc: 'هذه هي الأماكن الأربع لبدء عرض فيفا مدته خمس دقائق. كل إجراء يفتح ميزة عاملة ومعدة مسبقاً.',
      demo_1_title: 'معرض المشاريع',
      demo_1_desc: 'تصفية، بحث، إمالة 3D ونوافذ تفصيلية',
      demo_2_title: 'مركز قيادة البيانات',
      demo_2_desc: 'ترتيب، تصفية، توسيع الصفوف وتصدير CSV',
      demo_3_title: 'المختبر التفاعلي',
      demo_3_desc: 'سمات، كثافة، إمالة، تقييم وتسجيل',
      demo_4_title: 'الاستقبال المعتمد',
      demo_4_desc: 'ثلاث خطوات، أخطاء مدمجة وتصدير JSON',

      // Stack
      stack_eyebrow: '04 — المجموعة الأساسية',
      stack_title: 'خمس أدوات أقوى، محدثة من بيانات صفحة المهارات.',
      home_skills: 'المهارات الأساسية',

      // CTA
      cta_eyebrow: 'مستعد للدفاع؟',
      cta_title: 'انظر النظام كاملاً، لا مجرد لقطة شاشة.',
      cta_desc: 'ابدأ بقصة المحطات، ثم اختبر جدولاً، نموذجاً ووضع Eco منخفض الذاكرة مباشرة.',
      cta_btn_1: 'تعرف على الرحلة',
      cta_btn_2: 'الطلبات المحفوظة',

      // About
      about_badge: 'حول المشروع',
      about_title: 'الملف الأكاديمي والمنهجية',
      about_desc: 'مشروع دورة جامعية يُظهر هندسة الواجهة الأمامية الحديثة — أنظمة التصميم بـ CSS، الجداول الدلالية، النماذج المُيسّرة، وتقنية 3D التفاعلية.',
      about_eyebrow: '01 — قصة المشروع',
      about_title_1: 'من <em>index.html</em> الأول إلى منتج بسبع صفحات.',
      about_desc: 'Skill Proof 3D هو إجابتي على سؤال بسيط: كيف تُظهر ما تستطيع بناءه دون طلب التخيل؟ تضع نظاماً عاملاً وقابلاً للقياس أمامهم.',
      about_quote: '"إذا لم أستطع شرح كيف تعمل ميزة، فإني لم أنتهِ من بنائها." هذه القاعدة شكلت كل ملف في هذا المشروع.',
      about_facts: 'الملف الطلابي',
      about_fact_1: 'مقيم في عمان، الأردن',
      about_fact_2: 'جامعة الإسراء',
      about_fact_3: 'مجتمع متطوع فرع IEEE الطلابي',
      about_fact_4: 'تركيز Vanilla JS · أنظمة CSS · Three.js',
      about_btn: 'عرض العمل',

      // Timeline
      timeline_badge: 'المراحل',
      timeline_title: 'الجدول الزمني للتطوير',
      timeline_desc: 'محطات رئيسية من التسجيل إلى إكمال مشروع الدورة.',
      timeline_eyebrow: '02 — المحطات',
      timeline_title_1: 'ست سنوات، ست منعطفات في الطريق.',

      // Roles
      methodology_badge: 'المنهجية',
      methodology_title: 'كيف بنيناه',
      methodology_desc: 'مبادئ أساسية ترشد المعمارية والتصميم.',
      roles_eyebrow: '03 — مصفوفة الدور والمنهجية',
      roles_title_1: 'أربعة أدوار، حلقة تسليم واحدة.',
      method1_title: 'نظام التصميم أولاً',
      method1_desc: 'خصائص CSS المخصصة، التأثير الزجاجي، مقياس مسافات موحد، وتخطيط شبكة متجاوب. سمة داكنة بألوان زاهية.',
      method2_title: 'جافاسكريبت وحدات',
      method2_desc: 'نمط وحدات ES6 محول إلى متغيرات عامة (window-namespace) للتحميل المباشر في المتصفح. كل وحدة تتعامل مع اهتمام واحد: البيانات، النماذج، الجداول، مشهد 3D.',
      method3_title: 'إمكانية الوصول والأداء',
      method3_desc: 'بديل prefers-reduced-motion، مؤشرات التركيز المرئية، تباين WCAG AA، مشهد 3D يتوقف عند الخروج عن الشاشة، ووضع Eco للأجهزة منخفضة الطاقة.',

      // Architecture
      architecture_eyebrow: '04 — المعمارية',
      architecture_title_1: 'خمس طبقات. لا إطار عمل. لا خطوة بناء.',
      architecture_grid: 'طبقات المعمارية',

      // Skills
      skills_badge: 'مجموعة التقنيات',
      skills_title: 'المهارات والتقنيات',
      skills_desc: 'مجموعة تقنية مصنفة مع حلقات تقدم متحركة وألسنة تصفية تفاعلية.',
      filter_all: 'جميع المهارات',
      filter_prog: 'البرمجة',
      filter_front: 'الواجهة الأمامية',
      filter_tools: 'أدوات و DevOps',
      filter_db: 'قواعد البيانات',

      // Projects
      projects_badge: 'عرض المشاريع',
      projects_title: 'المشاريع المميزة',
      projects_desc: 'بطاقات إمالة 3D تفاعلية مع معاينات نوافذ منبثقة ومعلومات تفصيلية.',
      project_view: 'عرض التفاصيل',

      // Schedule
      schedule_badge: 'الجدول الأكاديمي',
      schedule_title: 'جدول المقررات',
      schedule_desc: 'جدول بيانات تفاعلي مع بحث فوري، ترتيب أعمدة، تصفية الحالة، وعرض بطاقات للجوال.',

      // Lab
      playground_eyebrow: '01 — الملعب',
      playground_title_1: 'السمة، الكثافة، الإمالة والتوهج.',
      lab_grid: 'أدوات المختبر',

      assess_eyebrow: '02 — التقييم الذاتي',
      assess_title_1: 'هل تستطيع الدفاع عن هذا المشروع اليوم؟',
      assess_list: 'عناصر التقييم',
      assess_result: 'نتيجة التقييم',

      register_eyebrow: '03 — منشئ التسجيل',
      register_title_1: 'احجز مقعداً في جلسة قادمة.',
      register_panel: 'تسجيل ورشة العمل',

      // Contact
      contact_badge: 'تواصل معنا',
      contact_title: 'نموذج التواصل',
      contact_desc: 'نموذج متعدد الحقول معتمد مع رسائل خطأ فورية، عدادات أحرف، وحفظ في localStorage.',
      intake_eyebrow: '01 — نموذج الاستقبال',
      intake_title_1: 'أخبرني بما تحتاجه. كن محدداً.',
      contact_info: 'معلومات التواصل',
      contact_summary: 'ملخص الطلب المباشر',
      contact_summary_list: 'عناصر الملخص',
      submissions_manager: 'مدير الطلبات المحفوظة',
      field_name: 'الاسم الكامل',
      field_email: 'البريد الإلكتروني',
      field_phone: 'الهاتف (اختياري)',
      field_subject: 'الموضوع',
      field_message: 'الرسالة',
      field_subscribe: 'الاشتراك في تحديثات المشروع (اختياري)',
      subject_academic: 'استفسار أكاديمي',
      subject_technical: 'دعم تقني',
      subject_collab: 'تعاون',
      subject_feedback: 'ملاحظات',
      btn_submit: 'إرسال الرسالة',
      btn_clear: 'مسح النموذج',
      required: '*',
      placeholder_name: 'اسمك الكامل',
      placeholder_email: 'you@example.com',
      placeholder_phone: '+962 79 000 0000',
      placeholder_message: 'اكتب رسالتك هنا...',
      validation_required: 'هذا الحقل مطلوب.',
      validation_email: 'الرجاء إدخال بريد إلكتروني صحيح.',
      validation_phone: 'الرجاء إدخال رقم هاتف صحيح (7-15 رقم).',
      validation_min: 'الحد الأدنى {0} أحرف.',
      validation_max: 'الحد الأقصى {0} أحرف.',
      success_title: 'تم الإرسال بنجاح!',
      success_desc: 'تم حفظ إرسالك. إليك الملخص:',
      success_hint: 'محفوظ في localStorage.',
      btn_resubmit: 'إرسال آخر',

      // Footer
      footer_desc: 'مشروع دورة جامعية يُظهر هندسة الواجهة الأمامية الحديثة: أنظمة التصميم بـ CSS، الجداول الدلالية، النماذج المُيسّرة، وتقنية 3D التفاعلية.',
      footer_pages: 'الصفحات',
      footer_tech: 'التقنيات',
      footer_features: 'المميزات',
      footer_copyright: '© 2026 CoursePortfolio — مشروع دورة جامعية. جميع الحقوق محفوظة.',

      // Motion toggle
      motion_pause: '⏸ إيقاف 3D',
      motion_resume: '▶ استئناف 3D',

      // Code page
      code_badge: 'الكود المصدري',
      code_title: 'كود الموقع المصدري',
      code_desc: 'اعرض الكود المصدري الكامل لهذا المشروع. جميع الملفات معروضة أدناه مع تلوين بناء الجملة.',
      code_files: 'الملفات',
      code_copy: 'نسخ',
      code_copied: 'تم النسخ!',
      code_download: 'تحميل الكل',

      // Language toggle
      lang_en: 'English',
      lang_ar: 'العربية',
    }
  };

  var currentLang = 'en';
  var langListeners = [];

  function getTranslation(key) {
    return translations[currentLang][key] || key;
  }

  function setLanguage(lang) {
    if (!translations[lang]) return false;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('rtl', lang === 'ar');
    langListeners.forEach(function(cb) { cb(lang); });
    localStorage.setItem('site-lang', lang);
    updatePageContent();
    return true;
  }

  function initI18n() {
    var saved = localStorage.getItem('site-lang');
    if (saved && translations[saved]) {
      setLanguage(saved);
    }
    bindLanguageToggle();
  }

  function bindLanguageToggle() {
    var toggle = document.getElementById('lang-toggle');
    if (!toggle) {
      // Retry later in case navbar.js renders the button after this module loads.
      window.setTimeout(bindLanguageToggle, 80);
      return;
    }
    toggle.addEventListener('click', function() {
      var newLang = currentLang === 'en' ? 'ar' : 'en';
      setLanguage(newLang);
      updateToggleButton();
    });
    updateToggleButton();
  }

  function updateToggleButton() {
    var toggle = document.getElementById('lang-toggle');
    if (!toggle) return;
    toggle.textContent = currentLang === 'en' ? 'العربية' : 'English';
    toggle.setAttribute('aria-label', currentLang === 'en' ? 'Switch to Arabic' : 'Switch to English');
  }

  function updatePageContent() {
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var key = el.getAttribute('data-i18n');
      var translation = getTranslation(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.hasAttribute('placeholder')) {
          el.placeholder = translation;
        } else {
          el.value = translation;
        }
      } else if (el.tagName === 'OPTION') {
        el.textContent = translation;
      } else {
        el.innerHTML = translation;
      }
    });
  }

  function onLanguageChange(cb) {
    langListeners.push(cb);
  }

  window.I18N = {
    t: getTranslation,
    setLanguage: setLanguage,
    getLanguage: function() { return currentLang; },
    init: initI18n,
    onChange: onLanguageChange,
    updatePageContent: updatePageContent
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n);
  } else {
    initI18n();
  }
})();