/* Dr. Mohammad Rafe Hatshan · academic website
   Rendering and interactions. Content lives in content/site.js and content/publications.js. */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var PUBS = (window.PUBLICATIONS || []).slice();
  var NEWS = [];   /* filled from the published Google Sheet (see refreshNews) */
  var MEDIA = [];  /* events & media rows, from the sheet's second tab (see refreshMedia) */
  var root = document.documentElement;
  root.classList.add("js");

  /* ------------------------------------------------------------------ */
  /* Interface text                                                      */
  /* ------------------------------------------------------------------ */
  var UI = {
    en: {
      skip: "Skip to main content",
      news: { more: "Read more", showAll: function (n) { return "Show all " + n + " updates"; }, showLess: "Show fewer" },
      media: { play: function (t) { return "Play video: " + t; }, watchOn: function (h) { return "Watch on " + h; }, showAll: function (n) { return "Show all " + n + " items"; }, clip: function (k) { return "Clip " + k; }, clips: "Clips", unmute: "🔊 Sound on" },
      nav: { home: "Home", about: "About", news: "News", media: "Events & Media", education: "Education & Career", research: "Research", publications: "Publications", team: "Team", teaching: "Teaching", students: "Students", activities: "Activities", tools: "Digital Tools", contact: "Contact" },
      title: { play: "Fun with Science", team: "Research Team", students: "Supervised Students" },
      degreeFilter: "Filter by degree", statusFilter: "Filter by status", allDegrees: "All degrees", allStatus: "All",
      degree: { phd: "PhD", msc: "MSc", bsc: "BSc" }, degreeLong: { phd: "Doctoral", msc: "Master’s", bsc: "Undergraduate" },
      status: { current: "Current", graduated: "Graduated" },
      studentCount: function (n, total) { return n === total ? (total === 1 ? "1 student" : total + " students") : "Showing " + n + " of " + total + " students"; },
      graduatedIn: "Graduated", currentStudent: "Current student", thesis: "Thesis", now: "Now",
      expected: function (y) { return "expected " + y; },
      noStudents: "No students match these filters.", profileLink: "Profile",
      lede: {
        team: "Researchers and staff working with Dr. Hatshan.",
        students: "Students supervised by Dr. Hatshan, current and graduated.",
        about: "An academic profile in brief.",
        news: "Latest news and updates.",
        media: "Events, talks and media interviews.",
        education: "Academic qualifications and leadership roles.",
        publications: "Peer-reviewed journal articles, searchable and filterable. Each entry links to its DOI.",
        teaching: "Teaching across all degree levels in chemistry, executive programmes and research supervision.",
        activities: "Committee work, administrative responsibilities and professional society service.",
        play: "Chemistry you can play and read.",
        tools: "Interactive learning resources and digital projects for chemistry education.",
        contact: "Verified contact details, academic profiles and a digital contact card."
      },
      downloadCv: "Download CV", getInTouch: "Get in touch", scrollDown: "Scroll to About",
      statPubs: "Peer-reviewed articles", statSince: "Publishing since", statLevels: "Teaching levels",
      degreesTitle: "Academic Qualifications", rolesTitle: "Leadership & Service", all: "All", education: "Education", leadership: "Leadership & Service",      viewPubs: "View publications", papers: "articles", paper: "article",
      searchLabel: "Search publications", searchPh: "Search by title, author, journal or DOI",
      yearLabel: "Filter by year", allYears: "All years", sortLabel: "Sort order",
      sortNew: "Newest first", sortOld: "Oldest first", sortJournal: "Journal A–Z",
      topicFilter: "Filter by research theme", allTopics: "All themes",
      showing: function (n, total) { return "Showing " + n + " of " + total + " articles"; },
      noResults: "No publications match your search.", clear: "Clear filters",
      showAll: function (n) { return "Show all " + n + " articles"; },
      cite: "Copy citation", cited: "Citation copied",
      pubSource: "Source: ORCID 0000-0003-3100-5747 and Crossref metadata. Retraction and correction notices are not listed. For the complete and current record see ",
      and: " and ",
      topics: { environment: "Environment", nanomaterials: "Nanomaterials", analytical: "Sensing & Analysis", biomedical: "Biomedical", energy: "Energy & Catalysis", computational: "Computational" },
      executiveTitle: "Executive Master’s Programmes", supervisionTitle: "Research Supervision", coursesTitle: "Courses",
      conferencesTitle: "Conferences & Workshops", projectsTitle: "Research Projects",
      play: { games: "Games", comics: "Comics", go: "Play", read: "Read", soon: "Coming soon", soonComics: "The first chemistry comic is on its way.", soonGames: "The first chemistry game is on its way.", zoom: "Enlarge the page", prev: "Previous page", next: "Next page", page: function (n, t) { return "Page " + n + " of " + t; } },
      openTool: "Open the tool", aboutTool: "About this tool", closeInfo: "Close", language: "Language",
      email: "Email", phone: "Office telephone", office: "Office", facultyPage: "University profile",
      profilesTitle: "Academic profiles",
      qrHint: "Scan to open this profile", qrHintContact: "Scan to save my contact details",saveContact: "Save contact (vCard)", downloadQr: "Download QR", shareProfile: "Share profile",
      linkCopied: "Profile link copied", qrSaved: "QR code downloaded", vcfSaved: "Contact card downloaded", copyFail: "Copy not available in this browser",
      disclaimer: "Personal academic website. Not an official King Saud University website; its colours reflect the author’s affiliation with the university.",
      updated: "Last updated", backToTop: "Back to top", rights: "All rights reserved.",
      themeToLight: "Switch to light theme", themeToDark: "Switch to dark theme", langSwitch: "التبديل إلى العربية",
      menuOpen: "Open menu", menuClose: "Close menu", newTab: "(opens in a new tab)",
      msg: {
        title: "Send a message", lede: "Write to Dr. Hatshan directly. Your email address is used only to reply to you.",
        name: "Full name", email: "Email address", subject: "Subject", body: "Message", send: "Send message", sending: "Sending…",
        words: function (n, max) { return n + " / " + max + " words"; },
        tooLong: function (max) { return "Please shorten the message to " + max + " words or fewer."; },
        required: "Please fill in all fields.", badEmail: "Please enter a valid email address.",
        sent: "Thank you. Your message has been sent.", failed: "The message could not be sent. Please try again, or email directly at ",
        mailOpened: "Your email app has opened with the message. Press Send there to deliver it."
      },
      tp: {
        title: "Team research output", total: "Journal articles by the team", shared: "Co-authored by two or more team members", span: "Publishing years",
        chart: "Journal articles per year, each article counted once", legShared: "Co-authored by 2+ team members", legSolo: "Other team articles",
        tip: function (y, t, s) { return "<strong>" + y + "</strong>" + t + (t === 1 ? " article" : " articles") + "<br>" + s + " co-authored by 2+ members"; },
        table: "Show as table", year: "Year", articles: "Articles", coauthored: "Co-authored",
        source: function (d) { return "Source: the team’s public ORCID records, updated automatically (last updated " + d + ")."; }
      },
      cit: {
        title: "Citation impact", total: "Citations", h: "h-index", i10: "i10-index", chart: "Citations per year", sortCited: "Most cited",
        citedBy: function (n) { return "Cited by " + n; },
        tip: function (y, n, cur) { return "<strong>" + y + (cur ? " (so far)" : "") + "</strong>" + n + (n === 1 ? " citation" : " citations"); }
      }
    },
    ar: {
      skip: "انتقل إلى المحتوى الرئيسي",
      news: { more: "التفاصيل", showAll: function (n) { return "عرض كل المستجدات (" + n + ")"; }, showLess: "عرض أقل" },
      media: { play: function (t) { return "تشغيل الفيديو: " + t; }, watchOn: function (h) { return "شاهد على " + h; }, showAll: function (n) { return "عرض الكل (" + n + ")"; }, clip: function (k) { return "مقطع " + k; }, clips: "المقاطع", unmute: "🔊 تشغيل الصوت" },
      nav: { home: "الرئيسية", about: "نبذة", news: "المستجدات", media: "فعاليات ولقاءات إعلامية", education: "المؤهلات والمسيرة", research: "البحث العلمي", publications: "المنشورات", team: "فريق العمل", teaching: "التدريس", students: "الطلاب", activities: "الأنشطة الأكاديمية", tools: "الأدوات الرقمية", contact: "التواصل" },
      title: { play: "الترفيه العلمي", team: "فريق العمل", students: "الطلاب المُشرَف عليهم" },
      degreeFilter: "التصفية حسب الدرجة", statusFilter: "التصفية حسب الحالة", allDegrees: "كل الدرجات", allStatus: "الكل",
      degree: { phd: "دكتوراه", msc: "ماجستير", bsc: "بكالوريوس" }, degreeLong: { phd: "دكتوراه", msc: "ماجستير", bsc: "بكالوريوس" },
      status: { current: "حاليون", graduated: "متخرجون" },
      studentCount: function (n, total) {
        function w(k) { return k === 1 ? "طالب واحد" : k === 2 ? "طالبان" : (k >= 3 && k <= 10) ? k + " طلاب" : k + " طالبًا"; }
        return n === total ? w(total) : "عرض " + n + " من أصل " + total;
      },
      graduatedIn: "تخرّج", currentStudent: "طالب حالي", thesis: "الرسالة", now: "حاليًا",
      expected: function (y) { return "التخرج المتوقع " + y; },
      noStudents: "لا يوجد طلاب مطابقون لهذه التصفية.", profileLink: "الملف الشخصي",
      lede: {
        team: "الباحثون والفريق العامل مع د. محمد بن هتشان.",
        students: "الطلاب الذين أشرف عليهم د. محمد بن هتشان، الحاليون والمتخرجون.",
        about: "تعريف أكاديمي موجز.",
        news: "آخر الأخبار والمستجدات.",
        media: "الفعاليات والمحاضرات واللقاءات الإعلامية.",
        education: "المؤهلات العلمية والمناصب القيادية.",
        publications: "أبحاث محكّمة في مجلات علمية، مع إمكانية البحث والتصفية، وكل بحث مرتبط بمعرّفه الرقمي DOI.",
        teaching: "التدريس في جميع المراحل الجامعية في الكيمياء، والبرامج التنفيذية، والإشراف البحثي.",
        activities: "العمل في اللجان، والمسؤوليات الإدارية، والخدمة في الجمعيات المهنية.",
        play: "كيمياء تلعبها وتقرؤها.",
        tools: "موارد تعليمية تفاعلية ومشاريع رقمية لتعليم الكيمياء.",
        contact: "بيانات تواصل موثقة، وروابط الملفات الأكاديمية، وبطاقة تواصل رقمية."
      },
      downloadCv: "تحميل السيرة الذاتية", getInTouch: "تواصل معي", scrollDown: "الانتقال إلى النبذة",
      statPubs: function (n) { return n === 1 ? "بحث محكّم" : n === 2 ? "بحثان محكّمان" : arForm(n, "أبحاث محكّمة", "بحثًا محكّمًا", "بحث محكّم"); }, statSince: "النشر منذ", statLevels: "مراحل التدريس",
      degreesTitle: "المؤهلات العلمية", rolesTitle: "المناصب القيادية والخدمة", all: "الكل", education: "المؤهلات", leadership: "القيادة والخدمة",      viewPubs: "عرض الأبحاث", papers: "أبحاث", paper: "بحث",
      searchLabel: "البحث في المنشورات", searchPh: "ابحث بالعنوان أو المؤلف أو المجلة أو DOI",
      yearLabel: "التصفية حسب السنة", allYears: "كل السنوات", sortLabel: "الترتيب",
      sortNew: "الأحدث أولًا", sortOld: "الأقدم أولًا", sortJournal: "المجلة أبجديًا",
      topicFilter: "التصفية حسب المحور البحثي", allTopics: "كل المحاور",
      showing: function (n, total) { return "عرض " + n + " من أصل " + total; },
      noResults: "لا توجد منشورات مطابقة للبحث.", clear: "مسح عوامل التصفية",
      showAll: function (n) { return "عرض جميع الأبحاث (" + n + ")"; },
      cite: "نسخ الاقتباس", cited: "تم نسخ الاقتباس",
      pubSource: "المصدر: سجل ORCID 0000-0003-3100-5747 وبيانات Crossref. لا تُدرج إشعارات السحب والتصحيح. للاطلاع على السجل الكامل والمحدّث راجع ",
      and: " و",
      topics: { environment: "البيئة", nanomaterials: "المواد النانوية", analytical: "الاستشعار والتحليل", biomedical: "التطبيقات الحيوية", energy: "الطاقة والحفز", computational: "الكيمياء الحاسوبية" },
      executiveTitle: "برامج الماجستير التنفيذية", supervisionTitle: "الإشراف الأكاديمي والبحثي", coursesTitle: "المقررات",
      conferencesTitle: "المؤتمرات وورش العمل", projectsTitle: "المشاريع البحثية",
      play: { games: "الألعاب", comics: "الكوميكس", go: "العب", read: "اقرأ", soon: "قريبًا", soonComics: "أول كوميكس كيميائي في الطريق.", soonGames: "أول لعبة كيميائية في الطريق.", zoom: "تكبير الصفحة", prev: "الصفحة السابقة", next: "الصفحة التالية", page: function (n, t) { return "صفحة " + n + " من " + t; } },
      openTool: "فتح الأداة", aboutTool: "نبذة عن الأداة", closeInfo: "إغلاق", language: "اللغة",
      email: "البريد الإلكتروني", phone: "هاتف المكتب", office: "المكتب", facultyPage: "الصفحة الجامعية",
      profilesTitle: "الملفات الأكاديمية",
      qrHint: "امسح الرمز لفتح هذه الصفحة", qrHintContact: "امسح الرمز لحفظ بيانات التواصل",saveContact: "حفظ جهة الاتصال (vCard)", downloadQr: "تحميل رمز QR", shareProfile: "مشاركة الصفحة",
      linkCopied: "تم نسخ رابط الصفحة", qrSaved: "تم تحميل رمز QR", vcfSaved: "تم تحميل بطاقة التواصل", copyFail: "النسخ غير متاح في هذا المتصفح",
      disclaimer: "موقع أكاديمي شخصي، وليس موقعًا رسميًا لجامعة الملك سعود؛ وتتبع ألوانه هوية الجامعة انتماءً إليها.",
      updated: "آخر تحديث", backToTop: "العودة إلى الأعلى", rights: "جميع الحقوق محفوظة.",
      themeToLight: "التبديل إلى الوضع الفاتح", themeToDark: "التبديل إلى الوضع الداكن", langSwitch: "Switch to English",
      menuOpen: "فتح القائمة", menuClose: "إغلاق القائمة", newTab: "(يفتح في نافذة جديدة)",
      msg: {
        title: "أرسل رسالة", lede: "راسل د. محمد بن هتشان مباشرة. يُستخدم بريدك الإلكتروني للرد عليك فقط.",
        name: "الاسم الكامل", email: "البريد الإلكتروني", subject: "عنوان الموضوع", body: "نص الرسالة", send: "إرسال الرسالة", sending: "جارٍ الإرسال…",
        words: function (n, max) { return n + " / " + max + " كلمة"; },
        tooLong: function (max) { return "يُرجى اختصار الرسالة إلى " + max + " كلمة أو أقل."; },
        required: "يُرجى تعبئة جميع الحقول.", badEmail: "يُرجى كتابة بريد إلكتروني صحيح.",
        sent: "شكرًا لك، تم إرسال رسالتك.", failed: "تعذّر إرسال الرسالة. حاول مرة أخرى، أو راسل مباشرة على ",
        mailOpened: "فُتح تطبيق البريد لديك وفيه الرسالة، اضغط «إرسال» هناك لإيصالها."
      },
      tp: {
        title: "الإنتاج البحثي للفريق", total: function (n) { return n === 1 ? "بحث منشور للفريق" : n === 2 ? "بحثان منشوران للفريق" : arForm(n, "أبحاث منشورة للفريق", "بحثًا منشورًا للفريق", "بحث منشور للفريق"); }, shared: "بمشاركة عضوين أو أكثر من الفريق", span: "سنوات النشر",
        chart: "الأبحاث المنشورة في كل سنة، ويُحسب كل بحث مرة واحدة", legShared: "بمشاركة عضوين أو أكثر", legSolo: "أبحاث أخرى للفريق",
        tip: function (y, t, s) { return "<strong>" + y + "</strong>" + arPhrase(t, "بحث واحد", "بحثان", "أبحاث", "بحثًا", "بحث") + "<br>" + (s === 0 ? "لا يوجد منها بحث" : s === 1 ? "واحد منها" : s === 2 ? "اثنان منها" : s + " منها") + " بمشاركة عضوين أو أكثر"; },
        table: "عرض كجدول", year: "السنة", articles: "الأبحاث", coauthored: "مشتركة",
        source: function (d) { return "المصدر: سجلات ORCID العامة للفريق، وتتحدّث تلقائيًا (آخر تحديث " + d + ")."; }
      },
      cit: {
        title: "أثر الاستشهادات", total: function (n) { return n === 1 ? "استشهاد" : n === 2 ? "استشهادان" : arForm(n, "استشهادات", "استشهادًا", "استشهاد"); }, h: "مؤشر h", i10: "مؤشر i10", chart: "الاستشهادات في كل سنة", sortCited: "الأكثر استشهادًا",
        citedBy: function (n) { return "الاستشهادات: " + n; },
        tip: function (y, n, cur) { return "<strong>" + y + (cur ? " (حتى الآن)" : "") + "</strong>" + arPhrase(n, "استشهاد واحد", "استشهادان", "استشهادات", "استشهادًا", "استشهاد"); }
      }
    }
  };

  var SECTIONS = ["home", "about", "tools", "play", "news", "media", "education", "research", "publications", "team", "teaching", "students", "activities", "contact"];
  /* Optional sections are shown only when they have content */
  function hasContent(s) {
    if (s === "team") return !!(SITE.team && SITE.team.members && SITE.team.members.length);
    if (s === "students") return !!(SITE.students && SITE.students.list && SITE.students.list.length);
    if (s === "news") return NEWS.length > 0;
    if (s === "media") return MEDIA.length > 0;
    if (s === "play") return !!SITE.play;
    return true;
  }
  function visibleSections() { return SECTIONS.filter(hasContent); }

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  var lang = "en";
  function $(id) { return document.getElementById(id); }
  function tr(v) { if (v == null) return ""; if (typeof v === "string" || typeof v === "number") return String(v); return v[lang] != null ? v[lang] : (v.en || ""); }
  function ui(key) {
    var parts = key.split("."), v = UI[lang];
    for (var i = 0; i < parts.length; i++) { v = v == null ? null : v[parts[i]]; }
    return v == null ? key : v;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function get(obj, path) { return path.split(".").reduce(function (o, k) { return o == null ? null : o[k]; }, obj); }
  /* Arabic number–noun agreement (العدد والمعدود), judged on the last two digits:
     3–10 → plural (أبحاث), 11–99 → accusative singular (بحثًا), otherwise singular (بحث: 100, 101, 1000…). */
  function arForm(n, few, many, single) {
    var r = n % 100;
    return (r >= 3 && r <= 10) ? few : (r >= 11 && r <= 99) ? many : single;
  }
  /* Full phrase with the number: 1 and 2 are said without the digit (بحث واحد، بحثان). */
  function arPhrase(n, one, two, few, many, single) { return n === 1 ? one : n === 2 ? two : n + " " + arForm(n, few, many, single); }
  /* A label shown under a number: a string, or a function of the number for Arabic agreement. */
  function lbl(v, n) { return typeof v === "function" ? v(n) : v; }
  function countWord(n) {
    if (lang === "ar") return n === 1 ? "بحث واحد" : n === 2 ? "بحثان" : arForm(n, "أبحاث", "بحثًا", "بحث");
    return n === 1 ? "article" : "articles";
  }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var toastTimer;
  function toast(msg) {
    var el = $("toast"); el.textContent = msg; el.classList.add("is-visible");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("is-visible"); }, 2400);
  }
  function copyText(text, okMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, function () { fallbackCopy(text, okMsg); });
    } else { fallbackCopy(text, okMsg); }
  }
  function fallbackCopy(text, okMsg) {
    var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta); toast(ok ? okMsg : ui("copyFail"));
  }
  function download(filename, blob) {
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function profileUrl() {
    var base = (SITE.site && SITE.site.url) || (location.origin + location.pathname);
    return base.replace(/index\.html$/, "");
  }

  /* ------------------------------------------------------------------ */
  /* Icons (line icons drawn for this site)                              */
  /* ------------------------------------------------------------------ */
  var ICONS = {
    leaf: '<path d="M5 19c8 0 14-6 14-14-8 0-14 5-14 13v1z"/><path d="M5 19 13 11"/>',
    lattice: '<path d="M12 3l4.3 2.5v5L12 13l-4.3-2.5v-5zM16.3 10.5l4.3 2.5v5L16.3 20.5 12 18v-5M7.7 10.5 3.4 13v5l4.3 2.5L12 18"/>',
    peak: '<path d="M3 19h18M3 18c3 0 3.5-1 5-6s1.6-8 2.5-8S12 9 13 13s1.8 5 4 5 2.5-2 3.4-2"/>',
    cell: '<circle cx="12" cy="12" r="8.5"/><circle cx="13" cy="11" r="3"/><circle cx="7.8" cy="15.3" r=".9"/><circle cx="16.5" cy="16.5" r=".9"/><circle cx="8.5" cy="8" r=".9"/>',
    bolt: '<path d="M13 2 5 13.5h6L10 22l9-12.5h-6z"/>',
    orbital: '<ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-60 12 12)"/><circle cx="12" cy="12" r="1.2"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.3-4.6"/>',
    lens: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.3 15.3 5.2 5.2"/><path d="M9 8.6a1.9 1.9 0 1 1 2.6 1.8c-.7.3-1.1.8-1.1 1.6M10.5 13.6v.1"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/><circle cx="18.5" cy="5.5" r="1.5"/>',
    ptable: '<rect x="3" y="3.5" width="4" height="4" rx=".6"/><rect x="17" y="3.5" width="4" height="4" rx=".6"/><rect x="3" y="9.5" width="4" height="4" rx=".6"/><rect x="10" y="9.5" width="4" height="4" rx=".6"/><rect x="17" y="9.5" width="4" height="4" rx=".6"/><path d="M5 17.5h14M7 20.5h10"/>',
    flask: '<path d="M9.5 3h5M10.2 3v6L5 18.4A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.6L13.8 9V3M7.6 14.5h8.8"/>',
    benzene: '<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><circle cx="12" cy="12" r="4.4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    building: '<path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M12 11h.01M15 11h.01"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    chev: '<path d="m6 9 6 6 6-6"/>'
  };
  function icon(name, cls) { return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>"; }
  /* Profile marks: neutral monograms rather than third-party logos */
  var MONO = { scholar: "GS", orcid: "iD", scopus: "Sc", wos: "WoS", ksu: "KSU", linkedin: "in", x: "X", researchgate: "RG" };
  function monogram(id) {
    var t = MONO[id] || "•", fs = t.length > 2 ? 7.5 : 9.5;
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="12" y="' + (12 + fs * 0.36) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="' + fs + '" font-weight="500" fill="currentColor">' + t + "</text></svg>";
  }

  /* ------------------------------------------------------------------ */
  /* Static bindings                                                     */
  /* ------------------------------------------------------------------ */
  function applyBindings() {
    var P = SITE.person || {};
    var virtual = {
      hero: { eyebrow: { en: tr2(P.department, "en") + " · " + tr2(P.university, "en"), ar: tr2(P.department, "ar") + " · " + tr2(P.university, "ar") } }
    };
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      var path = el.getAttribute("data-bind");
      var v = get(SITE, path); if (v == null) v = get(virtual, path);
      el.textContent = tr(v);
    });
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = ui(el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", ui(el.getAttribute("data-i18n-aria"))); });

    var photo = $("profilePhoto");
    if (P.photo) photo.src = P.photo;
    photo.alt = tr(P.photoAlt);
    var cv = $("cvBtn"); cv.href = P.cvFile || "#"; cv.setAttribute("aria-label", ui("downloadCv") + ": " + tr(P.cvLabel));
    $("pubSearch").placeholder = ui("searchPh");
    $("lastUpdated").textContent = SITE.site && SITE.site.lastUpdated ? formatDate(SITE.site.lastUpdated) : "";
    if (SITE.site && SITE.site.lastUpdated) $("lastUpdated").setAttribute("datetime", SITE.site.lastUpdated);

    document.title = tr(P.name) + " · " + tr(P.title) + " · " + tr(P.university);
    var md = document.querySelector('meta[name="description"]');
    var sep = lang === "ar" ? "، " : ", ";
    if (md) md.setAttribute("content", tr(P.name) + " (" + (lang === "ar" ? "محمد هتشان، Mohammad Hatshan" : "Mohammad Hatshan, محمد هتشان") + "): " + tr(P.title) + sep + tr(P.department) + sep + tr(P.university) + ". " +
      (lang === "ar" ? "الأبحاث والمنشورات والتدريس وأدوات تفاعلية لتعلّم الكيمياء." : "Research, publications, teaching and interactive chemistry learning tools."));
    /* Canonical address of the language shown, so search engines index the English (/) and
       Arabic (/?lang=ar) versions as two pages instead of treating one as a copy of the other. */
    var home = (document.querySelector('meta[property="og:url"]') || {}).content || "https://mhatshan-ksu.github.io/";
    var canon = document.querySelector('link[rel="canonical"]');
    if (!canon) { canon = document.createElement("link"); canon.rel = "canonical"; document.head.appendChild(canon); }
    canon.href = lang === "ar" ? home + "?lang=ar" : home;
  }
  function tr2(v, l) { return v ? (v[l] || v.en || "") : ""; }
  function formatDate(iso) {
    try { return new Date(iso + "T00:00:00").toLocaleDateString(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", { year: "numeric", month: "long", day: "numeric" }); }
    catch (e) { return iso; }
  }

  /* Dates typed in the Google Sheet. Accepted forms, single days or ranges:
     2026-11-21 · 2026/11/21 · 21/11/2026 · 21 Nov 2026 · 21 نوفمبر 2026 · Nov 21, 2026
     21-27 Nov 2026 · 28 Nov - 2 Dec 2026 · 2026-11-21 - 2026-11-27
     Anything else is shown as typed and listed after the dated items. */
  var MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
    "يناير": 1, "فبراير": 2, "مارس": 3, "أبريل": 4, "ابريل": 4, "إبريل": 4, "مايو": 5, "يونيو": 6, "يوليو": 7,
    "أغسطس": 8, "اغسطس": 8, "سبتمبر": 9, "أكتوبر": 10, "اكتوبر": 10, "نوفمبر": 11, "ديسمبر": 12 };
  function monthNum(w) { w = String(w).toLowerCase(); return MONTHS[w] || (/^[a-z]{3}/.test(w) && MONTHS[w.slice(0, 3)]) || 0; }
  function isoOf(y, m, d) {
    y = +y; m = +m; d = +d; if (!m || !d || y < 1900) return "";
    var t = new Date(y, m - 1, d); if (t.getMonth() !== m - 1 || t.getDate() !== d) return "";
    return y + "-" + ("0" + m).slice(-2) + "-" + ("0" + d).slice(-2);
  }
  function parseSheetDate(raw) {
    var out = { raw: String(raw || "").trim(), from: "", to: "" }, m;
    var s = out.raw.replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 1632); })
      .replace(/[–—]/g, "-").replace(/\s*-\s*/g, "-").replace(/[,،]/g, " ").replace(/\s+/g, " ").trim();
    if ((m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})(?:-(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2}))?$/))) {
      out.from = isoOf(m[1], m[2], m[3]); if (m[4]) out.to = isoOf(m[4], m[5], m[6]);
    } else if ((m = s.match(/^(\d{1,2})(?:-(\d{1,2}))? ([^\d\s-]+)(?:-(\d{1,2}) ([^\d\s-]+))? (\d{4})$/))) {
      var m1 = monthNum(m[3]);
      out.from = isoOf(m[6], m1, m[1]);
      if (m[2]) out.to = isoOf(m[6], m1, m[2]);
      else if (m[4]) out.to = isoOf(m[6], monthNum(m[5]), m[4]);
    } else if ((m = s.match(/^([^\d\s-]+) (\d{1,2})(?:-(\d{1,2}))? (\d{4})$/))) {
      out.from = isoOf(m[4], monthNum(m[1]), m[2]); if (m[3]) out.to = isoOf(m[4], monthNum(m[1]), m[3]);
    } else if ((m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/))) {
      out.from = isoOf(m[3], m[2], m[1]);   /* day first, as written in Saudi Arabia */
    }
    if (!out.from || out.to <= out.from) out.to = "";
    return out;
  }
  function formatDateRange(d) {
    if (!d.from) return d.raw;
    if (!d.to) return formatDate(d.from);
    try {
      var f = new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
      if (f.formatRange) return f.formatRange(new Date(d.from + "T00:00:00"), new Date(d.to + "T00:00:00"));
    } catch (e) { /* fall through */ }
    return formatDate(d.from) + " – " + formatDate(d.to);
  }
  function dateTag(cls, d) {
    if (!d.raw) return "";
    return '<time class="' + cls + '"' + (d.from ? ' datetime="' + esc(d.from) + '"' : "") + ">" + esc(formatDateRange(d)) + "</time>";
  }
  function newestFirst(a, b) { return (b.date.from || "").localeCompare(a.date.from || ""); }

  /* ------------------------------------------------------------------ */
  /* Navigation                                                          */
  /* ------------------------------------------------------------------ */
  function renderNav() {
    var vis = visibleSections();
    $("navList").innerHTML = vis.filter(function (s) { return s !== "home" && s !== "play"; }).map(function (s) {
      return '<li><a href="#' + s + '" data-sec="' + s + '">' + esc(ui("nav." + s)) + "</a></li>";
    }).join("");
    /* Show/hide optional sections, number the visible ones (01, 02 …) and alternate their backgrounds */
    SECTIONS.forEach(function (s) { var el = $(s); if (el) el.hidden = !hasContent(s); });
    var n = 0;
    vis.forEach(function (s) {
      if (s === "home") return;
      var el = $(s); if (!el) return;
      var idx = el.querySelector(".section-head__index"); if (idx) idx.textContent = (++n < 10 ? "0" : "") + n;
      if (s !== "contact") el.classList.toggle("section--tint", n % 2 === 0);
    });
    document.body.classList.toggle("nav-long", vis.length > 9);
  }
  function setupNav() {
    var nav = $("nav"), btn = $("menuToggle");
    function close() { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", ui("menuOpen")); }
    btn.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", ui(open ? "menuClose" : "menuOpen"));
      if (open) { var first = nav.querySelector("a"); if (first) first.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) { close(); btn.focus(); } });
    document.addEventListener("click", function (e) { if (nav.classList.contains("is-open") && !e.target.closest("#nav") && !e.target.closest("#menuToggle")) close(); });

    /* Active section highlighting */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            document.querySelectorAll("#navList a").forEach(function (a) {
              if (a.getAttribute("data-sec") === en.target.id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
            });
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      SECTIONS.forEach(function (s) { var el = $(s); if (el) io.observe(el); });
    }

    /* Header state + scroll progress */
    var header = document.querySelector(".site-header"), bar = $("scrollProgress"), ticking = false;
    function onScroll() {
      ticking = false;
      var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("is-scrolled", y > 8);
      bar.style.setProperty("--p", h > 0 ? (y / h).toFixed(4) : 0);
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------ */
  /* Hero                                                                */
  /* ------------------------------------------------------------------ */
  function renderHeroStats() {
    var years = PUBS.map(function (p) { return +p.year; }).filter(Boolean);
    var first = years.length ? Math.min.apply(null, years) : "";
    var levels = (SITE.teaching && SITE.teaching.levels || []).map(function (l) { return l.code; }).join(" · ");
    var stats = [
      { v: PUBS.length, k: lbl(ui("statPubs"), PUBS.length) },
      { v: first, k: ui("statSince") },
      { v: levels, k: ui("statLevels") }
    ];
    $("heroStats").innerHTML = stats.map(function (s) {
      return "<div><dt>" + esc(s.k) + "</dt><dd" + (typeof s.v === "string" ? ' class="is-text" dir="ltr"' : "") + ">" + esc(s.v) + "</dd></div>";
    }).join("");
  }
  function setupSpotlight() {
    var hero = $("home"), lat = hero.querySelector(".hero__lattice");
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    var raf = 0, mx = 0, my = 0;
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; lat.style.setProperty("--mx", mx + "px"); lat.style.setProperty("--my", my + "px"); });
    });
  }

  /* ------------------------------------------------------------------ */
  /* About                                                               */
  /* ------------------------------------------------------------------ */
  function renderAbout() {
    var A = SITE.about || {};
    $("aboutText").innerHTML = (A.paragraphs || []).map(function (p) { return "<p>" + esc(tr(p)) + "</p>"; }).join("");
    $("aboutFacts").innerHTML = (A.facts || []).map(function (f) { return "<div><dt>" + esc(tr(f.label)) + "</dt><dd>" + esc(tr(f.value)) + "</dd></div>"; }).join("");
  }

  /* ------------------------------------------------------------------ */
  /* Timeline                                                            */
  /* ------------------------------------------------------------------ */
  /* Education & career: degrees as a row of cards, leadership roles as a compact timeline.
     Data stays in SITE.timeline (kind "education" / "leadership"); "detail" is kept in the data but not shown. */
  var CAP = '<svg class="degree__cap" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9.5 12 5l10 4.5-10 4.5z"/><path d="M6.5 11.6v4.2c0 1.3 2.5 2.7 5.5 2.7s5.5-1.4 5.5-2.7v-4.2"/><path d="M21 10v5"/></svg>';
  var HEX = '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,3 90.7,26.5 90.7,73.5 50,97 9.3,73.5 9.3,26.5"/></svg>';
  function splitPlace(s) {
    var i = Math.max(s.lastIndexOf(","), s.lastIndexOf("،"));
    return i > 0 ? [s.slice(0, i).trim(), s.slice(i + 1).trim()] : [s, ""];
  }
  function renderTimeline() {
    var items = SITE.timeline || [];
    var degrees = items.filter(function (it) { return it.kind === "education"; });
    var roles = items.filter(function (it) { return it.kind !== "education"; });
    $("degrees").innerHTML = degrees.map(function (it, i) {
      var pl = splitPlace(tr(it.place)), period = tr(it.period);
      return '<li class="degree reveal" data-d="' + (i * 0.08) + '">' +
        '<span class="degree__badge">' + HEX + CAP + "</span>" +
        '<h4 class="degree__title">' + esc(tr(it.title)) + "</h4>" +
        '<p class="degree__uni">' + esc(pl[0]) + "</p>" +
        (pl[1] ? '<p class="degree__country">' + esc(pl[1]) + "</p>" : "") +
        (period ? '<p class="degree__period">' + esc(period) + "</p>" : "") +
      "</li>";
    }).join("");
    $("roles").innerHTML = roles.map(function (it, i) {
      var period = tr(it.period);
      return '<li class="role reveal" data-d="' + ((i % 2) * 0.07) + '">' +
        (period ? '<span class="role__period">' + esc(period) + "</span>" : "") +
        '<h4 class="role__title">' + esc(tr(it.title)) + "</h4>" +
        '<p class="role__place">' + esc(tr(it.place)) + "</p>" +
      "</li>";
    }).join("");
  }

  /* ------------------------------------------------------------------ */
  /* Research                                                            */
  /* ------------------------------------------------------------------ */
  function topicCount(t) { return PUBS.filter(function (p) { return (p.topics || []).indexOf(t) > -1; }).length; }
  function renderResearch() {
    var R = SITE.research || {};
    $("themes").innerHTML = (R.themes || []).map(function (th, i) {
      var n = topicCount(th.topic);
      return '<button type="button" class="theme reveal" data-d="' + (i % 3) * 0.08 + '" data-topic="' + esc(th.topic) + '">' +
        '<span class="theme__icon">' + icon(th.icon) + "</span>" +
        "<h3>" + esc(tr(th.title)) + "</h3><p>" + esc(tr(th.text)) + "</p>" +
        '<span class="theme__foot"><span class="theme__count">' + (lang === "ar" && n <= 2 ? "" : n + " ") + esc(countWord(n)) + '</span><span class="theme__go">' + esc(ui("viewPubs")) + icon("arrow") + "</span></span>" +
      "</button>";
    }).join("");

    var proj = R.projects || [];
    $("projects").innerHTML = proj.length ? "<h3>" + esc(ui("projectsTitle")) + "</h3>" + proj.map(function (p) {
      return '<div class="panel reveal"><h3>' + esc(tr(p.title)) + "</h3><p>" + esc(tr(p.text)) + "</p>" + (p.status ? '<span class="pub__tag">' + esc(tr(p.status)) + "</span>" : "") + "</div>";
    }).join("") : "";
  }
  function setupResearch() {
    $("themes").addEventListener("click", function (e) {
      var b = e.target.closest(".theme"); if (!b) return;
      pubState.topic = b.getAttribute("data-topic"); pubState.limit = 10; renderPubTools(); renderPubs();
      $("publications").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      setTimeout(function () { var c = document.querySelector('.chip[aria-pressed="true"]'); if (c) c.focus({ preventScroll: true }); }, reduceMotion ? 0 : 700);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Publications                                                        */
  /* ------------------------------------------------------------------ */
  var pubState = { q: "", year: "all", topic: "all", sort: "new", limit: 10 };
  var TOPICS = ["environment", "nanomaterials", "analytical", "biomedical", "energy", "computational"];
  function renderPubTools() {
    var years = PUBS.map(function (p) { return p.year; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return b - a; });
    $("pubYear").innerHTML = '<option value="all">' + esc(ui("allYears")) + "</option>" + years.map(function (y) {
      return '<option value="' + y + '"' + (String(pubState.year) === String(y) ? " selected" : "") + ">" + y + "</option>";
    }).join("");
    var sorts = [["new", ui("sortNew")], ["old", ui("sortOld")], ["journal", ui("sortJournal")]];
    if (CITES) sorts.splice(1, 0, ["cited", ui("cit.sortCited")]);
    if (!CITES && pubState.sort === "cited") pubState.sort = "new";
    $("pubSort").innerHTML = sorts.map(function (o) {
      return '<option value="' + o[0] + '"' + (pubState.sort === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>";
    }).join("");
    $("pubTopics").innerHTML = ['<button type="button" class="chip" data-topic="all" aria-pressed="' + (pubState.topic === "all") + '">' + esc(ui("allTopics")) + " <span>" + PUBS.length + "</span></button>"]
      .concat(TOPICS.map(function (t) {
        return '<button type="button" class="chip" data-topic="' + t + '" aria-pressed="' + (pubState.topic === t) + '">' + esc(ui("topics." + t)) + " <span>" + topicCount(t) + "</span></button>";
      })).join("");
    var links = (SITE.profiles || []).filter(function (p) { return p.id === "orcid" || p.id === "scholar"; });
    $("pubSource").innerHTML = esc(ui("pubSource")) + links.map(function (l) {
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(tr(l.label)) + "</a>";
    }).join(esc(ui("and"))) + ".";
  }
  function normalize(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function highlight(text, q) {
    var safe = esc(text); if (!q) return safe;
    var terms = q.split(/\s+/).filter(function (t) { return t.length > 1; }).map(function (t) { return esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    if (!terms.length) return safe;
    return safe.replace(new RegExp("(" + terms.join("|") + ")", "gi"), "<mark>$1</mark>");
  }
  function filteredPubs() {
    var terms = normalize(pubState.q).split(/\s+/).filter(Boolean);
    var list = PUBS.filter(function (p) {
      if (pubState.year !== "all" && String(p.year) !== String(pubState.year)) return false;
      if (pubState.topic !== "all" && (p.topics || []).indexOf(pubState.topic) < 0) return false;
      if (!terms.length) return true;
      var hay = normalize([p.title, p.authors, p.journal, p.year, p.doi].join(" "));
      return terms.every(function (t) { return hay.indexOf(t) > -1; });
    });
    list.sort(function (a, b) {
      if (pubState.sort === "cited" && CITES) return (citesOf(b) - citesOf(a)) || b.year - a.year;
      if (pubState.sort === "old") return a.year - b.year || a.journal.localeCompare(b.journal);
      if (pubState.sort === "journal") return a.journal.localeCompare(b.journal) || b.year - a.year;
      return b.year - a.year || a.journal.localeCompare(b.journal);
    });
    return list;
  }
  function citation(p) {
    var vol = p.volume ? ", " + p.volume + (p.issue ? "(" + p.issue + ")" : "") : "";
    return p.authors + " (" + p.year + "). " + p.title + ". " + p.journal + vol + (p.pages ? ", " + p.pages : "") + ". https://doi.org/" + p.doi;
  }
  function renderPubs() {
    var list = filteredPubs(), shown = list.slice(0, pubState.limit), q = pubState.q.trim();
    $("pubCount").textContent = ui("showing")(shown.length, list.length);
    if (!list.length) {
      $("pubList").innerHTML = '<li class="pub-empty"><p>' + esc(ui("noResults")) + '</p><button type="button" class="btn btn--ghost" id="pubClear">' + esc(ui("clear")) + "</button></li>";
      return;
    }
    $("pubList").innerHTML = shown.map(function (p, i) {
      var idx = PUBS.indexOf(p);
      var authors = highlight(p.authors, q).replace(/([^,]*Hatshan[^,]*)/, "<strong>$1</strong>");
      var vol = p.volume ? " <span>" + esc(p.volume) + (p.issue ? "(" + esc(p.issue) + ")" : "") + "</span>" : "";
      return '<li class="pub" data-delay="' + Math.min(i, 10) * 0.03 + '">' +
        '<div class="pub__year">' + esc(p.year) + "</div>" +
        '<div class="pub__body">' +
          '<h3 class="pub__title" lang="en"><a href="https://doi.org/' + esc(p.doi) + '" target="_blank" rel="noopener noreferrer">' + highlight(p.title, q) + "</a></h3>" +
          '<p class="pub__authors" lang="en">' + authors + "</p>" +
          '<p class="pub__venue" lang="en"><em>' + highlight(p.journal, q) + "</em>" + vol + (p.pages ? ", " + esc(p.pages) : "") + "</p>" +
          '<div class="pub__meta">' +
            (p.topics || []).map(function (t) { return '<span class="pub__tag">' + esc(ui("topics." + t)) + "</span>"; }).join("") +
            (CITES && citesOf(p) ? '<span class="pub__cites">' + esc(ui("cit.citedBy")(citesOf(p))) + "</span>" : "") +
            '<a class="pub__doi" href="https://doi.org/' + esc(p.doi) + '" target="_blank" rel="noopener noreferrer" aria-label="DOI ' + esc(p.doi) + " " + esc(ui("newTab")) + '">doi:' + highlight(p.doi, q) + "</a>" +
            '<button type="button" class="pub__cite" data-idx="' + idx + '">' + esc(ui("cite")) + "</button>" +
          "</div>" +
        "</div></li>";
    }).join("") + (list.length > shown.length ? '<li class="pub-more"><button type="button" class="btn btn--ghost" id="pubMore">' + esc(ui("showAll")(list.length)) + "</button></li>" : "");
    applyDelays($("pubList"));
  }
  function setupPubs() {
    var t;
    $("pubSearch").addEventListener("input", function () { var v = this.value; clearTimeout(t); t = setTimeout(function () { pubState.q = v; pubState.limit = 10; renderPubs(); }, 140); });
    $("pubYear").addEventListener("change", function () { pubState.year = this.value; pubState.limit = 10; renderPubs(); });
    $("pubSort").addEventListener("change", function () { pubState.sort = this.value; renderPubs(); });
    $("pubTopics").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      pubState.topic = b.getAttribute("data-topic"); pubState.limit = 10;
      this.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      renderPubs();
    });
    $("pubList").addEventListener("click", function (e) {
      var c = e.target.closest(".pub__cite"); if (c) { copyText(citation(PUBS[+c.getAttribute("data-idx")]), ui("cited")); return; }
      if (e.target.closest("#pubMore")) {
        var firstNew = pubState.limit; pubState.limit = 1e6; renderPubs();
        var nxt = $("pubList").children[firstNew]; if (nxt) { var a = nxt.querySelector("a"); if (a) a.focus({ preventScroll: true }); }
        return;
      }
      if (e.target.closest("#pubClear")) {
        pubState = { q: "", year: "all", topic: "all", sort: pubState.sort, limit: 10 }; $("pubSearch").value = "";
        renderPubTools(); renderPubs(); $("pubSearch").focus();
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Live publication list (ORCID + Crossref) and citations (OpenAlex)    */
  /* ------------------------------------------------------------------ */
  /* content/publications.js is the curated list and shows at once. After the page loads, Dr. Hatshan's
     public ORCID record is read: any journal article not yet in the list is added with its details from
     Crossref (research themes are suggested from title keywords). Citation counts for every listed
     article come from OpenAlex; the h-index and i10-index are computed from those counts only.
     Results are kept in the browser for 12 hours. Nothing here needs a key or a sign-in. */
  var CITES = null, CITE_YEARS = null, CITE_AT = "";
  function doiKey(d) { return String(d || "").toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//, ""); }
  function citesOf(p) { return CITES ? (CITES[doiKey(p.doi)] || 0) : 0; }
  var TOPIC_WORDS = {
    environment: /water|wastewater|sewage|pollut|remediat|adsor|dye|environment|soil|heavy metal|contamin|degradation/i,
    nanomaterials: /nano|graphene|quantum dot|metal.organic framework|\bmof|composite/i,
    analytical: /sensor|sensing|detect|determination|chromatograph|spectro|electrochemical|assay|extraction|quantif/i,
    biomedical: /antibacterial|antimicrobial|anticancer|cancer|cytotox|toxicity|antioxidant|drug|cell|wound|biolog|pharma|medic/i,
    energy: /battery|supercapacit|energy|hydrogen|catal|fuel|solar|electrode|biodiesel|oxidation/i,
    computational: /\bdft\b|density functional|docking|molecular dynamics|simulation|computational|in silico|cosmo/i
  };
  function guessTopics(title) { return TOPICS.filter(function (t) { return TOPIC_WORDS[t].test(title); }); }
  function stripTags(s) {   /* inert parse: nothing in the markup can run or load */
    var t = new DOMParser().parseFromString(String(s || ""), "text/html").body.textContent || "";
    return t.replace(/\s+/g, " ").trim();
  }
  function getJSON(url, headers) { return fetch(url, { headers: headers || {} }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }

  function orcidNewArticles() {
    var orcid = ((SITE.profiles || []).filter(function (p) { return p.id === "orcid"; })[0] || {}).url || "";
    var m = orcid.match(/(\d{4}-\d{4}-\d{4}-\d{3}[\dX])/); if (!m) return Promise.resolve([]);
    var have = {}; PUBS.forEach(function (p) { have[doiKey(p.doi)] = 1; });
    var notice = /^\s*(correction|corrigendum|erratum|retraction|retracted|expression of concern|withdrawn|withdrawal)\b/i;
    return getJSON("https://pub.orcid.org/v3.0/" + m[1] + "/works", { Accept: "application/json" }).then(function (j) {
      var fresh = [];
      (j.group || []).forEach(function (g) {
        var s = (g["work-summary"] || [])[0]; if (!s || s.type !== "journal-article") return;
        var title = s.title && s.title.title ? s.title.title.value : ""; if (notice.test(title)) return;
        var doi = ""; ((g["external-ids"] && g["external-ids"]["external-id"]) || []).some(function (e) { if (e["external-id-type"] === "doi") { doi = doiKey(e["external-id-value"]); return true; } });
        if (!doi || have[doi]) return; have[doi] = 1;
        fresh.push({ doi: doi, year: s["publication-date"] && s["publication-date"].year ? +s["publication-date"].year.value : 0, title: title });
      });
      return Promise.all(fresh.slice(0, 20).map(function (f) {
        return getJSON("https://api.crossref.org/works/" + encodeURIComponent(f.doi)).then(function (c) {
          var x = c.message || {}, dp = (x.issued && x.issued["date-parts"] && x.issued["date-parts"][0]) || [];
          var title = stripTags((x.title || [])[0] || f.title);
          if (notice.test(title)) return null;
          return {
            year: f.year || dp[0] || 0, title: title,
            authors: (x.author || []).map(function (a) { return [a.given, a.family].filter(Boolean).join(" ") || a.name || ""; }).filter(Boolean).join(", "),
            journal: stripTags((x["container-title"] || [])[0] || ""), volume: x.volume || "", issue: x.issue || "", pages: x.page || x["article-number"] || "",
            doi: f.doi, topics: guessTopics(title), auto: true
          };
        }).catch(function () { return null; });
      })).then(function (list) { return list.filter(function (p) { return p && p.year && p.title && p.journal; }); });
    }).catch(function () { return []; });
  }
  function openAlexCites(dois) {
    var chunks = []; for (var i = 0; i < dois.length; i += 50) chunks.push(dois.slice(i, i + 50));
    return Promise.all(chunks.map(function (c) {
      var f = c.map(function (d) { return "https://doi.org/" + d; }).join("|");
      return getJSON("https://api.openalex.org/works?filter=doi:" + encodeURIComponent(f) + "&per-page=50&select=doi,cited_by_count,counts_by_year").then(function (j) { return j.results || []; });
    })).then(function (parts) {
      var cites = {}, years = {};
      parts.forEach(function (rs) { rs.forEach(function (w) {
        cites[doiKey(w.doi)] = w.cited_by_count || 0;
        (w.counts_by_year || []).forEach(function (cy) { years[cy.year] = (years[cy.year] || 0) + (cy.cited_by_count || 0); });
      }); });
      return { cites: cites, years: years };
    });
  }
  function applyLive(d) {
    (d.added || []).forEach(function (p) { if (!PUBS.some(function (q) { return doiKey(q.doi) === doiKey(p.doi); })) PUBS.push(p); });
    if (d.cites) { CITES = d.cites; CITE_YEARS = d.years || {}; CITE_AT = d.date || ""; }
    renderHeroStats(); renderResearch(); renderPubTools(); renderPubs(); renderCites();
  }
  function refreshPublications() {
    if (!window.fetch) return;
    var key = "pubsLive:v1", cached = null;
    try { cached = JSON.parse(store(key) || "null"); } catch (e) {}
    if (cached && cached.at && Date.now() - cached.at < 12 * 3600e3) { applyLive(cached); return; }
    orcidNewArticles().then(function (added) {
      var all = PUBS.map(function (p) { return doiKey(p.doi); }).concat(added.map(function (p) { return p.doi; }));
      return openAlexCites(all).catch(function () { return null; }).then(function (oa) {
        var dt = new Date(), d = { at: Date.now(), date: dt.getFullYear() + "-" + ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2), added: added };
        if (oa && Object.keys(oa.cites).length) { d.cites = oa.cites; d.years = oa.years; }
        if (d.cites || added.length) store(key, JSON.stringify(d));
        applyLive(d);
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* News & updates (published Google Sheet, CSV)                        */
  /* ------------------------------------------------------------------ */
  /* The last good copy is kept in the browser so the section shows at once on the next visit;
     a fresh copy is read on every visit. Every cell is shown as plain text (escaped). */
  var newsAll = false;
  function parseCSV(s) {
    var rows = [], row = [], f = "", q = false;
    s = String(s || "").replace(/^﻿/, "");
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (q) { if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && s[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
      else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows;
  }
  function newsFromCSV(text) {
    var rows = parseCSV(text); if (!rows.length) return [];
    var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
    function col(r, name) { var i = head.indexOf(name); return i < 0 ? "" : String(r[i] || "").trim(); }
    return rows.slice(1).map(function (r) {
      var link = col(r, "link");
      return {
        date: parseSheetDate(col(r, "date")),
        title: { ar: col(r, "title_ar"), en: col(r, "title_en") },
        text: { ar: col(r, "text_ar"), en: col(r, "text_en") },
        link: /^https?:\/\/\S+$/i.test(link) ? link : ""
      };
    }).filter(function (n) { return n.title.ar || n.title.en; })
      .sort(newestFirst);
  }
  function pick(v) {   /* the page language, else the other one */
    var other = lang === "ar" ? "en" : "ar";
    return v[lang] ? { t: v[lang], l: lang } : { t: v[other] || "", l: other };
  }
  function renderNews() {
    var list = $("newsList"); if (!list) return;
    var max = (SITE.news && SITE.news.show) || 3, shown = newsAll ? NEWS : NEWS.slice(0, max);
    list.innerHTML = shown.map(function (n, i) {
      var t = pick(n.title), x = pick(n.text);
      return '<li class="news__item reveal" data-d="' + (Math.min(i, 5) * 0.06) + '">' +
        dateTag("news__date", n.date) +
        '<div class="news__body">' +
          '<h3 class="news__title" lang="' + t.l + '" dir="auto">' + esc(t.t) + "</h3>" +
          (x.t ? '<p class="news__text" lang="' + x.l + '" dir="auto">' + esc(x.t) + "</p>" : "") +
          (n.link ? '<a class="news__link" href="' + esc(n.link) + '" target="_blank" rel="noopener noreferrer">' + esc(ui("news.more")) + icon("arrow") + "</a>" : "") +
        "</div></li>";
    }).join("");
    $("newsFoot").innerHTML = NEWS.length > max
      ? '<button type="button" class="btn btn--ghost" id="newsMore" aria-expanded="' + newsAll + '">' + esc(newsAll ? ui("news.showLess") : ui("news.showAll")(NEWS.length)) + "</button>" : "";
    applyDelays(list);
    if (typeof observeReveals === "function") observeReveals();
  }
  function setNews(list) {
    var had = NEWS.length > 0; NEWS = list;
    renderNews();
    if (had !== (NEWS.length > 0)) { renderNav(); if (window.location.hash === "#news" && NEWS.length) $("news").scrollIntoView(); }
  }
  function refreshNews() {
    var url = SITE.news && SITE.news.sheet; if (!url || !window.fetch) return;
    var key = "news:v1";
    var cached = store(key); if (cached) setNews(newsFromCSV(cached));
    fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { if (!/^﻿?\s*date\s*,/i.test(t)) throw new Error("format"); store(key, t); setNews(newsFromCSV(t)); })
      .catch(function () { /* keep the stored copy */ });
  }
  function setupNews() {
    var foot = $("newsFoot"); if (!foot) return;
    foot.addEventListener("click", function (e) {
      if (!e.target.closest("#newsMore")) return;
      var max = (SITE.news && SITE.news.show) || 3, opening = !newsAll; newsAll = opening; renderNews();
      if (opening) { var it = $("newsList").children[max]; if (it) { it.setAttribute("tabindex", "-1"); it.focus({ preventScroll: true }); } }
      else { $("news").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
    });
  }

  /* Events & media: same sheet, own tab. YouTube plays in the page (privacy-enhanced
     player, loaded only on click); any other video link opens at its source. */
  var mediaAll = false;
  function ytId(u) {
    var m = String(u || "").match(/^https?:\/\/(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([\w-]{11})(?![\w-])/i);
    return m ? m[1] : "";
  }
  function hostOf(u) { try { return new URL(u).hostname.replace(/^(www|m|mobile)\./, ""); } catch (e) { return ""; } }
  /* The video cell may hold several links (one per clip), separated by spaces or new lines.
     Each is a YouTube link, a clip stored on this site (assets/video/…mp4), or any other web link. */
  function parseClip(s) {
    if (ytId(s)) return { kind: "yt", id: ytId(s), url: s };
    if (/^assets\/video\/[\w.-]+\.(?:mp4|webm)$/i.test(s)) return { kind: "file", url: s };
    if (/^https?:\/\/\S+$/i.test(s)) return { kind: "ext", url: s };
    return null;
  }
  function mediaFromCSV(text) {
    var rows = parseCSV(text); if (!rows.length) return [];
    var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
    function col(r, name) { var i = head.indexOf(name); return i < 0 ? "" : String(r[i] || "").trim(); }
    return rows.slice(1).map(function (r) {
      return {
        date: parseSheetDate(col(r, "date")),
        title: { ar: col(r, "title_ar"), en: col(r, "title_en") },
        text: { ar: col(r, "text_ar"), en: col(r, "text_en") },
        clips: col(r, "video").split(/[\s,،]+/).map(parseClip).filter(Boolean)
      };
    }).filter(function (n) { return n.title.ar || n.title.en; })
      .sort(newestFirst);
  }
  var PLAY = '<span class="media__btn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';
  function clipFrame(c, title) {
    if (c.kind === "yt") return '<div class="media__frame"><button type="button" class="media__play" data-yt="' + esc(c.id) + '" data-title="' + esc(title) + '" aria-label="' + esc(ui("media.play")(title)) + '">' +
      '<img src="https://i.ytimg.com/vi/' + esc(c.id) + '/hqdefault.jpg" alt="" loading="lazy" decoding="async">' + PLAY + "</button></div>";
    /* A cover image with the same name as the clip (assets/video/x.mp4 → x.jpg) shows before playback,
       and the video itself is then not fetched until it plays. Without one, the first frame is used. */
    if (c.kind === "file") return '<div class="media__frame"><video controls playsinline preload="none" data-poster="' + esc(c.url.replace(/\.\w+$/, ".jpg")) + '" src="' + esc(c.url) + '#t=0.5" title="' + esc(title) + '"></video></div>';
    var host = hostOf(c.url);
    return '<a class="media__frame media__frame--ext" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(ui("media.watchOn")(host)) + ": " + esc(title) + '">' + PLAY +
      '<span class="media__host">' + esc(host) + "</span></a>";
  }
  function clipTitle(t, n, k) { return n.clips.length > 1 ? t + " · " + ui("media.clip")(k + 1) : t; }
  function renderMedia() {
    var list = $("mediaList"); if (!list) return;
    var max = (SITE.media && SITE.media.show) || 3, shown = mediaAll ? MEDIA : MEDIA.slice(0, max);
    list.innerHTML = shown.map(function (n, i) {
      var t = pick(n.title), x = pick(n.text), one = n.clips.length === 1 ? n.clips[0] : null;
      var tabs = n.clips.length > 1 ? '<div class="media__clips" role="group" aria-label="' + esc(ui("media.clips")) + '">' + n.clips.map(function (c, k) {
        return '<button type="button" class="media__clip" data-k="' + k + '" aria-pressed="' + (k === 0) + '">' + esc(ui("media.clip")(k + 1)) + "</button>";
      }).join("") + "</div>" : "";
      return '<li class="media__item' + (n.clips.length > 1 ? " media__item--multi" : "") + ' reveal" data-n="' + i + '" data-d="' + (Math.min(i, 5) * 0.06) + '">' +
        (n.clips.length ? '<div class="media__stage">' + clipFrame(n.clips[0], clipTitle(t.t, n, 0)) + "</div>" : "") + tabs +
        '<div class="media__body">' +
          dateTag("media__date", n.date) +
          '<h3 class="media__title" lang="' + t.l + '" dir="auto">' + esc(t.t) + "</h3>" +
          (x.t ? '<p class="media__text" lang="' + x.l + '" dir="auto">' + esc(x.t) + "</p>" : "") +
          (one && one.kind === "ext" ? '<a class="news__link" href="' + esc(one.url) + '" target="_blank" rel="noopener noreferrer">' + esc(ui("media.watchOn")(hostOf(one.url))) + icon("arrow") + "</a>" : "") +
        "</div></li>";
    }).join("");
    $("mediaFoot").innerHTML = MEDIA.length > max
      ? '<button type="button" class="btn btn--ghost" id="mediaMore" aria-expanded="' + mediaAll + '">' + esc(mediaAll ? ui("news.showLess") : ui("media.showAll")(MEDIA.length)) + "</button>" : "";
    applyDelays(list);
    if (typeof observeReveals === "function") observeReveals();
    list.querySelectorAll(".media__stage video").forEach(function (v) { armVideo(v, false); });
  }

  /* Autoplay: a site clip starts by itself when most of it is on screen and pauses when it
     leaves. Browsers only allow this muted, so a "sound on" button sits over the player.
     Skipped for visitors who ask for reduced motion or for data saving, and on 2G connections;
     they still get the player and start it with a tap. (3G is not excluded: Chrome's estimate
     reports "3g" for many ordinary home and office connections.) */
  var soundOn = false, mediaIO = null, conn = navigator.connection;
  var autoplayOK = !reduceMotion && "IntersectionObserver" in window &&
    !(conn && (conn.saveData || /2g/.test(conn.effectiveType || "")));
  function armVideo(v, userStarted) {
    if (v.getAttribute("data-armed")) return;
    v.setAttribute("data-armed", "1");
    var cover = v.getAttribute("data-poster");
    if (cover) {
      var img = new Image();
      img.onload = function () { v.poster = cover; };
      img.onerror = function () { if (v.preload === "none") { v.preload = "metadata"; if (v.paused && !v.currentTime) v.load(); } };
      img.src = cover;
    }
    v.muted = userStarted ? false : !soundOn;
    if (userStarted) soundOn = true;
    showUnmute(v);
    if (!autoplayOK) return;
    if (!mediaIO) mediaIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var el = en.target;
        if (en.isIntersecting && en.intersectionRatio >= 0.6) { if (!el.getAttribute("data-user-paused") && el.paused) el.play().catch(function () {}); }
        else if (!el.paused) { el.setAttribute("data-auto-pause", "1"); el.pause(); }
      });
    }, { threshold: [0, 0.6] });
    mediaIO.observe(v);
  }
  function showUnmute(v) {
    var stage = v.closest(".media__stage"); if (!stage) return;
    var b = stage.querySelector(".media__unmute");
    if (v.muted && !b) stage.insertAdjacentHTML("beforeend", '<button type="button" class="media__unmute">' + esc(ui("media.unmute")) + "</button>");
    else if (!v.muted && b) b.remove();
  }
  function switchClip(li, k, userStarted) {
    var n = MEDIA[+li.getAttribute("data-n")]; if (!n || !n.clips[k]) return;
    var old = li.querySelector(".media__stage video"); if (old && mediaIO) mediaIO.unobserve(old);
    li.querySelector(".media__stage").innerHTML = clipFrame(n.clips[k], clipTitle(pick(n.title).t, n, k));
    li.querySelectorAll(".media__clip").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-k") === k)); });
    var v = li.querySelector(".media__stage video");
    if (v) { armVideo(v, userStarted); v.play().catch(function () { v.muted = true; showUnmute(v); v.play().catch(function () {}); }); }
  }
  function setMedia(list) {
    var had = MEDIA.length > 0; MEDIA = list;
    renderMedia();
    if (had !== (MEDIA.length > 0)) { renderNav(); if (window.location.hash === "#media" && MEDIA.length) $("media").scrollIntoView(); }
  }
  function refreshMedia() {
    var url = SITE.media && SITE.media.sheet; if (!url || !window.fetch) return;
    var key = "media:v1";
    var cached = store(key); if (cached) setMedia(mediaFromCSV(cached));
    fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { if (!/^﻿?\s*date\s*,/i.test(t)) throw new Error("format"); store(key, t); setMedia(mediaFromCSV(t)); })
      .catch(function () { /* keep the stored copy */ });
  }
  function setupMedia() {
    var list = $("mediaList"), foot = $("mediaFoot"); if (!list) return;
    list.addEventListener("click", function (e) {
      var tab = e.target.closest(".media__clip");
      if (tab) {   /* switch clip: the old player is removed, which also stops it */
        if (tab.getAttribute("aria-pressed") !== "true") switchClip(tab.closest(".media__item"), +tab.getAttribute("data-k"), true);
        return;
      }
      var un = e.target.closest(".media__unmute");
      if (un) {
        var uv = un.closest(".media__stage").querySelector("video");
        if (uv) { uv.muted = false; uv.removeAttribute("data-user-paused"); uv.play().catch(function () {}); }
        return;
      }
      var b = e.target.closest(".media__play"); if (!b) return;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(b.getAttribute("data-yt")) + "?autoplay=1&rel=0";
      f.title = b.getAttribute("data-title") || "Video";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
      b.replaceWith(f); f.focus();
    });
    /* only one clip plays at a time across the section */
    list.addEventListener("play", function (e) {
      e.target.removeAttribute("data-user-paused");
      list.querySelectorAll("video").forEach(function (v) { if (v !== e.target && !v.paused) { v.setAttribute("data-auto-pause", "1"); v.pause(); } });
    }, true);
    /* a pause the visitor makes is respected: that clip is not restarted when scrolled back to */
    list.addEventListener("pause", function (e) {
      var v = e.target;
      if (v.getAttribute("data-auto-pause")) v.removeAttribute("data-auto-pause");
      else if (!v.ended) v.setAttribute("data-user-paused", "1");
    }, true);
    list.addEventListener("volumechange", function (e) {
      if (!e.target.muted) soundOn = true;
      showUnmute(e.target);
    }, true);
    /* at the end of a clip, the card moves on to its next clip */
    list.addEventListener("ended", function (e) {
      var li = e.target.closest(".media__item"), n = li && MEDIA[+li.getAttribute("data-n")];
      var cur = li && li.querySelector('.media__clip[aria-pressed="true"]');
      if (n && cur && +cur.getAttribute("data-k") + 1 < n.clips.length) switchClip(li, +cur.getAttribute("data-k") + 1, false);
    }, true);
    foot.addEventListener("click", function (e) {
      if (!e.target.closest("#mediaMore")) return;
      var max = (SITE.media && SITE.media.show) || 3, opening = !mediaAll; mediaAll = opening; renderMedia();
      if (opening) { var it = list.children[max]; if (it) { it.setAttribute("tabindex", "-1"); it.focus({ preventScroll: true }); } }
      else { $("media").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
    });
  }

  /* Citation impact panel */
  function renderCites() {
    var box = $("citeBox"); if (!box) return;
    if (!CITES) { box.hidden = true; return; }
    var counted = PUBS.filter(function (p) { return CITES[doiKey(p.doi)] != null; });
    var c = counted.map(citesOf).sort(function (a, b) { return b - a; });
    var total = c.reduce(function (s, v) { return s + v; }, 0), h = 0;
    c.forEach(function (v, i) { if (v >= i + 1) h = i + 1; });
    var i10 = c.filter(function (v) { return v >= 10; }).length;
    var T = UI[lang].cit, nowY = new Date().getFullYear();
    var ys = Object.keys(CITE_YEARS || {}).map(Number).filter(function (y) { return y <= nowY && CITE_YEARS[y] > 0; });
    var years = [];   /* continuous range: a year with no citations shows as zero, not as a gap */
    if (ys.length) for (var yr = Math.min.apply(null, ys); yr <= Math.max.apply(null, ys); yr++) { years.push(yr); if (!CITE_YEARS[yr]) CITE_YEARS[yr] = 0; }
    box.hidden = false;
    box.innerHTML =
      '<div class="cites__head"><h3 class="cites__title">' + esc(T.title) + "</h3></div>" +
      '<div class="cites__grid"><dl class="cites__stats">' +
        '<div><dd>' + total.toLocaleString(lang === "ar" ? "ar-SA-u-nu-latn" : "en-GB") + "</dd><dt>" + esc(lbl(T.total, total)) + "</dt></div>" +
        "<div><dd>" + h + "</dd><dt>" + esc(T.h) + "</dt></div>" +
        "<div><dd>" + i10 + "</dd><dt>" + esc(T.i10) + "</dt></div>" +
      "</dl>" +
      '<figure class="cites__chart"><figcaption class="tp-cap">' + esc(T.chart) + '</figcaption><div class="tp-plot cites__plot"><div class="tp-svg"></div><div class="tp-tip" role="status" hidden></div></div></figure></div>';

    var plot = box.querySelector(".cites__plot"), tip = plot.querySelector(".tp-tip"), holder = plot.querySelector(".tp-svg");
    var max = 0; years.forEach(function (y) { max = Math.max(max, CITE_YEARS[y]); });
    var step = niceStep(max), top = Math.max(step, Math.ceil(max / step) * step);
    function svgFor(W) {
      var H = 190, padL = 38, padR = 4, padT = 20, padB = 24, n = years.length || 1, cw = (W - padL - padR) / n, bw = Math.max(4, Math.min(24, cw - 6));
      function yy(v) { return padT + (H - padT - padB) * (1 - v / top); }
      var s = "";
      for (var g = 0; g <= top; g += step) s += '<line class="tp-grid" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yy(g) + '" y2="' + yy(g) + '"/><text class="tp-axis" x="' + (padL - 8) + '" y="' + (yy(g) + 4) + '" text-anchor="end">' + g + "</text>";
      years.forEach(function (y, i) {
        var v = CITE_YEARS[y], x = padL + i * cw + (cw - bw) / 2, y1 = yy(v), y0 = yy(0), r = Math.min(4, y0 - y1, bw / 2), cx = x + bw / 2;
        s += '<g class="tp-col" data-y="' + y + '">';
        if (y0 - y1 > 0) s += '<path class="cites__bar' + (y === nowY ? " is-partial" : "") + '" d="M' + x + "," + y0 + "V" + (y1 + r) + "Q" + x + "," + y1 + " " + (x + r) + "," + y1 + "H" + (x + bw - r) + "Q" + (x + bw) + "," + y1 + " " + (x + bw) + "," + (y1 + r) + "V" + y0 + 'Z"/>';
        s += '<rect class="tp-hit" x="' + (padL + i * cw) + '" y="' + padT + '" width="' + cw + '" height="' + (H - padT - padB) + '"/></g>';
        if (n <= 12 || i % 2 === (n - 1) % 2) s += '<text class="tp-axis" x="' + cx + '" y="' + (H - 6) + '" text-anchor="middle">' + (n > 8 ? "’" + String(y).slice(2) : y) + "</text>";
      });
      s += '<line class="tp-base" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yy(0) + '" y2="' + yy(0) + '"/>';
      return '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(T.chart) + '">' + s + "</svg>";
    }
    function show(gEl) {
      plot.querySelectorAll(".tp-col.is-on").forEach(function (o) { o.classList.remove("is-on"); }); gEl.classList.add("is-on");
      var y = +gEl.getAttribute("data-y"); tip.innerHTML = T.tip(y, CITE_YEARS[y], y === nowY); tip.hidden = false;
      var pr = plot.getBoundingClientRect(), hr = gEl.querySelector(".tp-hit").getBoundingClientRect(), tw = tip.offsetWidth;
      tip.style.left = Math.max(0, Math.min(pr.width - tw, hr.left - pr.left + hr.width / 2 - tw / 2)) + "px";
    }
    function draw() {
      var w = Math.floor(plot.clientWidth); if (!w || w === draw.w) return; draw.w = w;
      holder.innerHTML = svgFor(w); tip.hidden = true;
      plot.querySelectorAll(".tp-col").forEach(function (gEl) { gEl.addEventListener("mouseenter", function () { show(gEl); }); gEl.addEventListener("click", function () { show(gEl); }); });
    }
    plot.addEventListener("mouseleave", function () { tip.hidden = true; plot.querySelectorAll(".tp-col.is-on").forEach(function (o) { o.classList.remove("is-on"); }); });
    draw();
    if (!renderCites.ro && "ResizeObserver" in window) renderCites.ro = new ResizeObserver(function () { if (renderCites.draw) renderCites.draw(); });
    renderCites.draw = draw;
    if (renderCites.ro) { renderCites.ro.disconnect(); renderCites.ro.observe(plot); }
  }
  function niceStep(max) {
    if (max <= 10) return 2;
    var raw = max / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / mag;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * mag;
  }

  /* ------------------------------------------------------------------ */
  /* Teaching, activities, tools                                         */
  /* ------------------------------------------------------------------ */
  function renderTeaching() {
    var T = SITE.teaching || {};
    var hex = '<svg class="level__bg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,4 89.8,27 89.8,73 50,96 10.2,73 10.2,27"/><circle cx="50" cy="50" r="27"/></svg>';
    $("levels").innerHTML = (T.levels || []).map(function (l, i) {
      return '<article class="level reveal" data-d="' + i * 0.08 + '">' + hex + '<div class="level__code">' + esc(l.code) + "</div><h3>" + esc(tr(l.title)) + "</h3><p>" + esc(tr(l.text)) + "</p></article>";
    }).join("");
    $("execList").innerHTML = (T.executive || []).map(function (x) {
      return "<li>" + esc(tr(x)) + (lang === "ar" ? '<span class="en-sub" lang="en">' + esc(x.en) + "</span>" : "") + "</li>";
    }).join("");
    $("supList").innerHTML = (T.supervision || []).map(function (x) { return "<li>" + esc(tr(x)) + "</li>"; }).join("");
    var C = T.courses || [];
    $("courses").innerHTML = C.length ? '<div class="panel reveal courses-panel"><h3>' + esc(ui("coursesTitle")) + '</h3><ul class="list-lines">' + C.map(function (c) {
      return "<li><strong dir=\"ltr\">" + esc(c.code || "") + "</strong> " + esc(tr(c.name)) + "</li>";
    }).join("") + "</ul></div>" : "";
  }
  function renderActivities() {
    var A = SITE.activities || {};
    $("activityGroups").innerHTML = (A.groups || []).map(function (g, i) {
      return '<article class="activity reveal" data-d="' + i * 0.08 + '"><h3>' + esc(tr(g.title)) + '</h3><ul class="list-lines">' + g.items.map(function (x) { return "<li>" + esc(tr(x)) + "</li>"; }).join("") + "</ul></article>";
    }).join("");
    var C = A.conferences || [];
    $("conferences").innerHTML = C.length ? '<div class="conf panel reveal"><h3>' + esc(ui("conferencesTitle")) + '</h3><ul class="list-lines">' + C.map(function (c) {
      return "<li><strong>" + esc(c.year || "") + "</strong> · " + esc(tr(c.title)) + (c.role ? " · " + esc(tr(c.role)) : "") + (c.place ? " · " + esc(tr(c.place)) : "") + "</li>";
    }).join("") + "</ul></div>" : "";
  }
  function toolTitle(t) { return esc(tr(t.title)).replace(/[–-]/g, "\u2060$&\u2060"); }   /* names such as GC-FID stay on one line */
  function toolLink(t) {
    return t.url ? '<a class="tool__link" href="' + esc(t.url) + '" target="_blank" rel="noopener noreferrer">' + esc(ui("openTool")) + ' <span class="sr-only">' + esc(tr(t.title)) + " " + esc(ui("newTab")) + "</span>" + icon("ext") + "</a>" : "";
  }
  function renderTools() {
    $("toolsList").innerHTML = (SITE.tools || []).map(function (t, i) {
      return '<article class="tool reveal" data-d="' + (i % 4) * 0.06 + '"><div class="tool__top"><div class="tool__icon">' + icon(t.icon || "chart") + "</div>" +
        '<button type="button" class="tool__info" data-tool="' + i + '" aria-haspopup="dialog" aria-label="' + esc(ui("aboutTool")) + ": " + esc(tr(t.title)) + '" title="' + esc(ui("aboutTool")) + '"><span aria-hidden="true">i</span></button></div>' +
        "<h3>" + toolTitle(t) + "</h3><p>" + esc(tr(t.short || t.text)) + "</p>" + toolLink(t) + "</article>";
    }).join("");
  }
  /* Full description of a tool, opened from the "i" button on its card */
  function showTool(i) {
    var t = SITE.tools[i], d = document.getElementById("toolDialog"); if (!t) return;
    if (!d) {
      d = document.createElement("dialog"); d.id = "toolDialog"; d.className = "tool-dialog"; d.setAttribute("aria-labelledby", "toolDialogTitle"); document.body.appendChild(d);
      d.addEventListener("click", function (e) { if (e.target === d || e.target.closest(".tool-dialog__close")) d.close(); });
    }
    d.innerHTML = '<div class="tool-dialog__body"><div class="tool__top"><div class="tool__icon">' + icon(t.icon || "chart") + '</div><button type="button" class="tool-dialog__close" aria-label="' + esc(ui("closeInfo")) + '"><span aria-hidden="true">×</span></button></div>' +
      '<h3 id="toolDialogTitle">' + toolTitle(t) + "</h3><p>" + esc(tr(t.text)) + '</p><div class="tool__tags">' +
      (t.tags || []).map(function (g) { return "<span>" + esc(tr(g)) + "</span>"; }).join("") + (t.language ? "<span>" + esc(ui("language")) + ": " + esc(tr(t.language)) + "</span>" : "") + "</div>" + toolLink(t) + "</div>";
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }
  $("toolsList").addEventListener("click", function (e) { var b = e.target.closest(".tool__info"); if (b) showTool(+b.getAttribute("data-tool")); });

  /* ------------------------------------------------------------------ */
  /* Games and comics                                                    */
  /* ------------------------------------------------------------------ */
  /* Placeholder strip shown until the first comic is added */
  var STRIP = '<svg viewBox="0 0 520 325" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<rect width="520" height="325" fill="#F3E9CF"/><g stroke="#0B2231" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M18 18H292L252 307H18Z" fill="#8FD3F0"/><path d="M310 18H502V150H292Z" fill="#F6C24A"/><path d="M289 168H502V307H270Z" fill="#F08A5D"/>' +
    '<path d="M60 300 112 198V150H168V198L222 300Z" fill="#fff"/><path d="M80 262H201L222 300H60Z" fill="#17A2B8"/><path d="M104 150H176" fill="none"/>' +
    '<circle cx="122" cy="238" r="8" fill="#17A2B8"/><circle cx="152" cy="216" r="6" fill="#17A2B8"/>' +
    '<path d="M54 44H232Q246 44 246 58V94Q246 108 232 108H176L152 134 150 108H54Q40 108 40 94V58Q40 44 54 44Z" fill="#fff"/>' +
    '<path d="M405 36C424 66 437 80 437 100A32 32 0 0 1 373 100C373 80 386 66 405 36Z" fill="#2C8FD6"/><path d="M394 112Q405 122 416 112" fill="none"/>' +
    '<path d="M385 180 398 212 430 192 424 224 462 226 432 246 456 274 420 268 414 298 392 274 362 294 366 262 328 258 358 238 336 210 372 216Z" fill="#FFE27A"/></g>' +
    '<g fill="#0B2231"><circle cx="394" cy="96" r="5"/><circle cx="416" cy="96" r="5"/><circle cx="118" cy="76" r="7"/><circle cx="143" cy="76" r="7"/><circle cx="168" cy="76" r="7"/></g></svg>';
  /* The same for games: a handheld console with a hexagon-lattice puzzle on its screen */
  var CONSOLE = '<svg viewBox="0 0 520 325" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<rect width="520" height="325" fill="#8FD3F0"/><g fill="#BFE6F7"><circle cx="58" cy="66" r="26"/><circle cx="470" cy="270" r="34"/><circle cx="452" cy="46" r="14"/><circle cx="70" cy="282" r="16"/></g>' +
    '<g stroke="#0B2231" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><rect x="46" y="68" width="428" height="190" rx="62" fill="#F08A5D"/><rect x="154" y="88" width="212" height="150" rx="14" fill="#0F3A52"/>' +
    '<path d="M88 146H104V130H122V146H138V164H122V180H104V164H88Z" fill="#F3E9CF"/><circle cx="414" cy="134" r="13" fill="#F6C24A"/><circle cx="414" cy="180" r="13" fill="#17A2B8"/><circle cx="391" cy="157" r="13" fill="#fff"/><circle cx="437" cy="157" r="13" fill="#2C8FD6"/>' +
    '<path d="M225 117 251 132V162L225 177 199 162V132Z" fill="#F6C24A"/><path d="M277 117 303 132V162L277 177 251 162V132Z" fill="#fff"/><path d="M251 162 277 177V207L251 222 225 207V177Z" fill="#17A2B8"/>' +
    '<path d="M303 162 329 177V207L303 222 277 207V177Z" fill="none" stroke="#8FD3F0" stroke-dasharray="7 9"/></g></svg>';
  function coverImg(x) { return x.cover ? '<img src="' + esc(x.cover) + '" alt="" loading="lazy" decoding="async">' : STRIP; }
  function playTags(x) { return (x.tags || []).length ? '<div class="tool__tags">' + x.tags.map(function (g) { return "<span>" + esc(tr(g)) + "</span>"; }).join("") + "</div>" : ""; }
  function playCard(x, i, kind) {
    var name = ' <span class="sr-only">' + esc(tr(x.title)) + (x.url ? " " + esc(ui("newTab")) : "") + "</span>", label = esc(ui(kind === "game" ? "play.go" : "play.read"));
    var act = x.url
      ? '<a class="play-card__go" href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + label + name + icon("ext") + "</a>"
      : '<button type="button" class="play-card__go" data-comic="' + i + '" aria-haspopup="dialog">' + label + name + "</button>";
    return '<article class="play-card play-card--' + kind + ' reveal"><div class="play-card__cover">' + coverImg(x) + '</div><div class="play-card__body"><h4>' + esc(tr(x.title)) + "</h4><p>" + esc(tr(x.short || x.text || "")) + "</p>" + playTags(x) + act + "</div></article>";
  }
  function renderPlay() {
    var P = SITE.play || {}, G = P.games || [], C = P.comics || [];
    function group(key, html) { return '<div class="play__group play__group--' + key + '"><h3 class="cv__label reveal">' + esc(ui("play." + key)) + '</h3><div class="play__grid">' + html + "</div></div>"; }
    $("playList").classList.toggle("play--pair", G.length < 2 && C.length < 2);   /* side by side while there is one of each */
    function soon(art, text) { return '<article class="play-card play-card--soon reveal"><div class="play-card__cover">' + art + '</div><div class="play-card__body"><h4>' + esc(ui("play.soon")) + "</h4><p>" + esc(ui(text)) + "</p></div></article>"; }
    $("playList").innerHTML = group("games", G.length ? G.map(function (g, i) { return playCard(g, i, "game"); }).join("") : soon(CONSOLE, "play.soonGames")) +
      group("comics", C.length ? C.map(function (c, i) { return playCard(c, i, "comic"); }).join("")
        : soon(STRIP, "play.soonComics"));
  }
  /* Comic reader: one page at a time; arrows, swipe or a tap on the page. Direction follows the comic, not the site language. */
  function openComic(i) {
    var c = SITE.play.comics[i], d = document.getElementById("comicDialog"), n = 0; if (!c || !(c.pages || []).length) return;
    if (d) d.remove();
    var rtl = (c.dir || "rtl") === "rtl", last = c.pages.length - 1, x0 = null;
    d = document.createElement("dialog"); d.id = "comicDialog"; d.className = "comic"; d.setAttribute("aria-label", tr(c.title));
    d.innerHTML = '<div class="comic__bar"><strong>' + esc(tr(c.title)) + '</strong><span class="comic__count" aria-live="polite"></span><button type="button" class="comic__x comic__zoom" aria-pressed="false" aria-label="' + esc(ui("play.zoom")) + '" title="' + esc(ui("play.zoom")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.3 15.3 5.2 5.2M10.5 7.8v5.4M7.8 10.5h5.4"/></svg></button><button type="button" class="comic__x" aria-label="' + esc(ui("closeInfo")) + '"><span aria-hidden="true">×</span></button></div>' +
      '<div class="comic__page" dir="' + (rtl ? "rtl" : "ltr") + '"><img alt=""></div><div class="comic__nav" dir="' + (rtl ? "rtl" : "ltr") + '"><button type="button" data-go="-1">' + icon("arrow") + "<span>" + esc(ui("play.prev")) + '</span></button><button type="button" data-go="1"><span>' + esc(ui("play.next")) + "</span>" + icon("arrow") + "</button></div>";
    document.body.appendChild(d);
    var img = d.querySelector("img"), btn = d.querySelectorAll("[data-go]"), box = d.querySelector(".comic__page");
    function zoomed() { return d.classList.contains("comic--zoom") || (window.visualViewport && window.visualViewport.scale > 1.05); }   /* then a drag moves around the page */
    function go(k) {
      n = Math.max(0, Math.min(last, n + k)); img.src = c.pages[n]; img.alt = tr(c.title) + ", " + ui("play.page")(n + 1, last + 1); box.scrollTop = 0; box.scrollLeft = 0;
      d.querySelector(".comic__count").textContent = ui("play.page")(n + 1, last + 1); btn[0].disabled = n === 0; btn[1].disabled = n === last;
      if (n < last) new Image().src = c.pages[n + 1];
    }
    d.addEventListener("click", function (e) {
      var b = e.target.closest("[data-go]"); if (b) go(+b.getAttribute("data-go"));
      else if ((b = e.target.closest(".comic__zoom"))) { b.setAttribute("aria-pressed", String(d.classList.toggle("comic--zoom"))); box.scrollTop = 0; box.scrollLeft = 0; }
      else if (e.target === d || e.target.closest(".comic__x")) d.close();
      else if (e.target === img && !zoomed()) go(1);
    });
    d.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); go((e.key === "ArrowLeft") === rtl ? 1 : -1); } });
    box.addEventListener("touchstart", function (e) { x0 = e.touches.length === 1 && !zoomed() ? e.touches[0].clientX : null; }, { passive: true });
    box.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) go((dx > 0) === rtl ? 1 : -1); });
    d.addEventListener("close", function () { d.remove(); });
    go(0); if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }
  $("playList").addEventListener("click", function (e) { var b = e.target.closest("[data-comic]"); if (b) openComic(+b.getAttribute("data-comic")); });

  /* ------------------------------------------------------------------ */
  /* Research team and supervised students                               */
  /* ------------------------------------------------------------------ */
  function initials(name) {
    var n = tr2(name, "en").replace(/^(Dr|Prof|Mr|Ms|Mrs|Eng)\.?\s+/i, "").trim().split(/\s+/);
    return ((n[0] || "").charAt(0) + (n.length > 1 ? n[n.length - 1].charAt(0) : "")).toUpperCase();
  }
  function avatar(p, cls) {
    var hex = '<svg class="avatar__hex" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,2 91.6,26 91.6,74 50,98 8.4,74 8.4,26"/></svg>';
    var inner = p.photo
      ? '<img src="' + esc(p.photo) + '" alt="" width="192" height="192" loading="lazy" decoding="async">'
      : '<span class="avatar__initials" aria-hidden="true">' + esc(initials(p.name)) + "</span>";
    return '<div class="avatar ' + (cls || "") + '">' + hex + '<div class="avatar__frame">' + inner + "</div></div>";
  }
  function personLink(p) {
    if (!p.url) return "";
    return '<a class="person__link" href="' + esc(tr(p.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(ui("profileLink")) +
      ' <span class="sr-only">' + esc(tr(p.name)) + " " + esc(ui("newTab")) + "</span>" + icon("ext") + "</a>";
  }
  function renderTeam() {
    var M = (SITE.team && SITE.team.members) || [];
    $("teamList").innerHTML = M.map(function (p, i) {
      return '<li class="person reveal" data-d="' + (i % 4) * 0.07 + '">' + avatar(p) +
        '<h3 class="person__name">' + esc(tr(p.name)) + "</h3>" +
        (p.role ? '<p class="person__role">' + esc(tr(p.role)) + "</p>" : "") +
        (p.focus ? '<p class="person__focus">' + esc(tr(p.focus)) + "</p>" : "") +
        personLink(p) + "</li>";
    }).join("");
    renderTeamPubs();
  }

  /* Team research output ------------------------------------------------
     Shows the stored figures (content/team-publications.js) at once, then refreshes them from the
     team's public ORCID records when the section comes into view. The refreshed figures are kept in
     the browser for 12 hours. Each article is counted once (merged by DOI, else by title). */
  function teamOrcids() {
    var urls = (SITE.profiles || []).map(function (p) { return p.url; });
    ((SITE.team && SITE.team.members) || []).forEach(function (m) { urls.push(typeof m.url === "string" ? m.url : JSON.stringify(m.url || "")); });
    var ids = [];
    urls.join(" ").replace(/orcid\.org\/(\d{4}-\d{4}-\d{4}-\d{3}[\dX])/g, function (_, id) { if (ids.indexOf(id) < 0) ids.push(id); });
    return ids;
  }
  function summariseOrcid(lists) {
    var notice = /^\s*(correction|corrigendum|erratum|retraction|retracted|expression of concern|withdrawn|withdrawal)\b/i;
    function norm(t) { return String(t || "").toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]/g, ""); }
    var works = [];
    lists.forEach(function (j, who) {
      ((j && j.group) || []).forEach(function (g) {
        var s = (g["work-summary"] || [])[0]; if (!s || s.type !== "journal-article") return;
        var title = s.title && s.title.title ? s.title.title.value : "";
        if (notice.test(title)) return;
        var y = s["publication-date"] && s["publication-date"].year ? +s["publication-date"].year.value : 0; if (!y) return;
        var doi = "";
        ((g["external-ids"] && g["external-ids"]["external-id"]) || []).some(function (e) { if (e["external-id-type"] === "doi") { doi = String(e["external-id-value"]).toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//, ""); return true; } });
        works.push({ who: who, y: y, doi: doi, t: norm(title) });
      });
    });
    var byTitle = {}; works.forEach(function (w) { if (w.doi) byTitle[w.t] = "d:" + w.doi; });
    var arts = {};
    works.forEach(function (w) {
      var k = w.doi ? "d:" + w.doi : (byTitle[w.t] || "t:" + w.t);
      var a = arts[k] || (arts[k] = { y: w.y, who: {} });
      a.y = Math.min(a.y, w.y); a.who[w.who] = 1;
    });
    var keys = Object.keys(arts); if (!keys.length) return null;
    var minY = 1e9, maxY = 0, shared = 0, years = {};
    keys.forEach(function (k) { minY = Math.min(minY, arts[k].y); maxY = Math.max(maxY, arts[k].y); });
    for (var y = minY; y <= maxY; y++) years[y] = [0, 0];
    keys.forEach(function (k) { var a = arts[k], sh = Object.keys(a.who).length > 1; years[a.y][0]++; if (sh) { years[a.y][1]++; shared++; } });
    var d = new Date();
    return { generated: d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2), total: keys.length, shared: shared, years: years, live: true };
  }
  function refreshTeamPubs() {
    var ids = teamOrcids(); if (!ids.length || !window.fetch) return;
    var key = "teamPubs:" + ids.join(","), cached = null;
    try { cached = JSON.parse(store(key) || "null"); } catch (e) {}
    if (cached && cached.at && Date.now() - cached.at < 12 * 3600e3 && cached.data) { window.TEAM_PUBS = cached.data; renderTeamPubs(); return; }
    Promise.all(ids.map(function (id) {
      return fetch("https://pub.orcid.org/v3.0/" + id + "/works", { headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw new Error("ORCID " + r.status); return r.json(); });
    })).then(function (lists) {
      var data = summariseOrcid(lists); if (!data) return;
      window.TEAM_PUBS = data; store(key, JSON.stringify({ at: Date.now(), data: data })); renderTeamPubs();
    }).catch(function () { /* keep the stored figures */ });
  }
  function setupTeamPubsLive() {
    var box = $("teamPubs"); if (!box) return;
    if (!("IntersectionObserver" in window)) { refreshTeamPubs(); return; }
    var io = new IntersectionObserver(function (en) { if (en.some(function (e) { return e.isIntersecting; })) { io.disconnect(); refreshTeamPubs(); } }, { rootMargin: "600px 0px" });
    io.observe($("team") || box);
  }

  function renderTeamPubs() {
    var box = $("teamPubs"), D = window.TEAM_PUBS;
    if (!box || !D || !D.total) { if (box) box.hidden = true; return; }
    box.hidden = false;
    var T = UI[lang].tp, years = Object.keys(D.years).sort(), n = years.length;
    var max = 0; years.forEach(function (y) { max = Math.max(max, D.years[y][0]); });
    var step = max > 40 ? 20 : max > 20 ? 10 : 5, top = Math.ceil(max / step) * step;
    var peak = years.reduce(function (a, y) { return D.years[y][0] > D.years[a][0] ? y : a; }, years[0]);
    /* Drawn at the plot's real pixel width, so text keeps its true size */
    function chartSvg(W) {
      var H = W < 480 ? 220 : 260, padL = 30, padR = 4, padT = 22, padB = 26, cw = (W - padL - padR) / n, bw = Math.max(3, Math.min(24, cw - 2));
      function yy(v) { return padT + (H - padT - padB) * (1 - v / top); }
      function col(x, y0, y1, r, cls) {   /* column segment, rounded on top when r > 0 */
        var h = y0 - y1; if (h <= 0) return "";
        r = Math.min(r, h, bw / 2);
        return '<path class="' + cls + '" d="M' + x + "," + y0 + "V" + (y1 + r) + "Q" + x + "," + y1 + " " + (x + r) + "," + y1 + "H" + (x + bw - r) + "Q" + (x + bw) + "," + y1 + " " + (x + bw) + "," + (y1 + r) + "V" + y0 + 'Z"/>';
      }
      var svg = "";
      for (var g = 0; g <= top; g += step) {
        svg += '<line class="tp-grid" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yy(g) + '" y2="' + yy(g) + '"/>' +
          '<text class="tp-axis" x="' + (padL - 8) + '" y="' + (yy(g) + 4) + '" text-anchor="end">' + g + "</text>";
      }
      var lastLab = -1e9, minGap = 40;
      years.forEach(function (y, i) {
        var t = D.years[y][0], s = D.years[y][1], x = padL + i * cw + (cw - bw) / 2, base = yy(0), ys = yy(s), yt = yy(t), cx = x + bw / 2;
        svg += '<g class="tp-col" data-y="' + y + '">';
        svg += col(x, base, ys, s === t ? 4 : 0, "tp-shared");
        if (t > s) svg += col(x, s ? ys - 2 : base, yt, 4, "tp-solo");    /* 2px surface gap between segments */
        svg += '<rect class="tp-hit" x="' + (padL + i * cw) + '" y="' + padT + '" width="' + cw + '" height="' + (H - padT - padB) + '"/></g>';
        var want = i === 0 || i === n - 1 || +y % 5 === 0;
        if (want && cx - lastLab >= minGap && (i === n - 1 || (padL + (n - 0.5) * cw) - cx >= minGap)) { svg += '<text class="tp-axis" x="' + cx + '" y="' + (H - 6) + '" text-anchor="middle">' + y + "</text>"; lastLab = cx; }
        if (y === peak) svg += '<text class="tp-val" x="' + cx + '" y="' + (yt - 7) + '" text-anchor="middle">' + t + "</text>";
      });
      svg += '<line class="tp-base" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yy(0) + '" y2="' + yy(0) + '"/>';
      return '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(T.chart) + '">' + svg + "</svg>";
    }

    var first = years[0], last = years[n - 1];
    var table = '<table class="tp-table"><thead><tr><th scope="col">' + T.year + '</th><th scope="col">' + T.articles + '</th><th scope="col">' + T.coauthored + "</th></tr></thead><tbody>" +
      years.slice().reverse().filter(function (y) { return D.years[y][0]; }).map(function (y) { return "<tr><th scope=\"row\">" + y + "</th><td>" + D.years[y][0] + "</td><td>" + D.years[y][1] + "</td></tr>"; }).join("") + "</tbody></table>";

    box.innerHTML =
      '<h3 class="tp-title">' + esc(T.title) + "</h3>" +
      '<dl class="tp-stats">' +
        "<div><dd>" + D.total + "</dd><dt>" + esc(lbl(T.total, D.total)) + "</dt></div>" +
        "<div><dd>" + D.shared + "</dd><dt>" + esc(T.shared) + "</dt></div>" +
        '<div><dd dir="ltr">' + first + "–" + last + "</dd><dt>" + esc(T.span) + "</dt></div>" +
      "</dl>" +
      '<div class="tp-grid2"><figure class="tp-chart">' +
        /* no visible caption (removed at Dr. Hatshan's request); the chart keeps it as its screen-reader label */
        '<ul class="tp-legend"><li><span class="tp-key tp-key--shared"></span>' + esc(T.legShared) + '</li><li><span class="tp-key tp-key--solo"></span>' + esc(T.legSolo) + "</li></ul>" +
        '<div class="tp-plot"><div class="tp-svg"></div><div class="tp-tip" role="status" hidden></div></div>' +
        '<details class="tp-details"><summary>' + esc(T.table) + "</summary>" + table + "</details>" +
      "</figure></div>" +
      '<p class="tp-source">' + esc(T.source(formatDate(D.generated))) + "</p>";

    var plot = box.querySelector(".tp-plot"), tip = box.querySelector(".tp-tip"), holder = box.querySelector(".tp-svg");
    function draw() {
      var w = Math.floor(plot.clientWidth); if (!w || w === draw.w) return; draw.w = w;
      holder.innerHTML = chartSvg(w); tip.hidden = true;
      box.querySelectorAll(".tp-col").forEach(function (gEl) {
        gEl.addEventListener("mouseenter", function () { show(gEl); });
        gEl.addEventListener("click", function () { show(gEl); });
      });
    }
    draw();
    if (!renderTeamPubs.ro && "ResizeObserver" in window) {
      renderTeamPubs.ro = new ResizeObserver(function () { if (renderTeamPubs.draw) renderTeamPubs.draw(); });
    }
    renderTeamPubs.draw = draw;
    if (renderTeamPubs.ro) { renderTeamPubs.ro.disconnect(); renderTeamPubs.ro.observe(plot); }
    function show(gEl) {
      box.querySelectorAll(".tp-col.is-on").forEach(function (o) { o.classList.remove("is-on"); });
      gEl.classList.add("is-on");
      var y = gEl.getAttribute("data-y"); tip.innerHTML = T.tip(y, D.years[y][0], D.years[y][1]); tip.hidden = false;
      var pr = plot.getBoundingClientRect(), hr = gEl.querySelector(".tp-hit").getBoundingClientRect();
      var cx = hr.left - pr.left + hr.width / 2, tw = tip.offsetWidth;
      tip.style.left = Math.max(0, Math.min(pr.width - tw, cx - tw / 2)) + "px";
    }
    function hide() { tip.hidden = true; box.querySelectorAll(".tp-col.is-on").forEach(function (o) { o.classList.remove("is-on"); }); }
    plot.addEventListener("mouseleave", hide);
  }

  var stuDegree = "all", stuStatus = "all";
  function renderStudents() {
    /* A current student whose expected year has ended is shown as graduated that year
       (Dr. Hatshan's choice, 2026-12-11). Set status: "current" with a later year to override. */
    var thisYear = new Date().getFullYear();
    var L = ((SITE.students && SITE.students.list) || []).map(function (s) {
      if (s.status === "current" && /^\d{4}$/.test(String(s.year || "")) && +s.year < thisYear) {
        var g = {}; for (var k in s) g[k] = s[k]; g.status = "graduated"; return g;
      }
      return s;
    });
    if (!L.length) { $("studentList").innerHTML = ""; return; }
    var degrees = ["phd", "msc", "bsc"].filter(function (d) { return L.some(function (s) { return s.degree === d; }); });
    var statuses = ["current", "graduated"].filter(function (d) { return L.some(function (s) { return s.status === d; }); });
    if (degrees.indexOf(stuDegree) < 0) stuDegree = "all";
    if (statuses.indexOf(stuStatus) < 0) stuStatus = "all";
    function seg(id, opts, cur, allLabel, labels) {
      var el = $(id);
      el.hidden = opts.length < 2;   /* no filter needed when there is only one kind */
      el.innerHTML = [["all", allLabel]].concat(opts.map(function (o) { return [o, labels[o]]; })).map(function (o) {
        return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (cur === o[0]) + '">' + esc(o[1]) + "</button>";
      }).join("");
    }
    seg("degreeFilter", degrees, stuDegree, ui("allDegrees"), UI[lang].degree);
    seg("statusFilter", statuses, stuStatus, ui("allStatus"), UI[lang].status);

    var order = { phd: 0, msc: 1, bsc: 2 };
    var shown = L.slice().sort(function (a, b) {
      if ((a.status === "current") !== (b.status === "current")) return a.status === "current" ? -1 : 1;
      if ((order[a.degree] || 0) !== (order[b.degree] || 0)) return (order[a.degree] || 0) - (order[b.degree] || 0);
      return String(b.year || "").localeCompare(String(a.year || ""));
    }).filter(function (s) {
      return (stuDegree === "all" || s.degree === stuDegree) && (stuStatus === "all" || s.status === stuStatus);
    });
    $("studentCount").textContent = ui("studentCount")(shown.length, L.length);
    $("studentList").innerHTML = shown.length ? shown.map(function (s) {
      var deg = UI[lang].degree[s.degree] || "";
      var fem = s.gender === "f" && lang === "ar";
      var when = s.status === "graduated" ? esc(fem ? "تخرّجت" : ui("graduatedIn")) + (s.year ? " " + esc(s.year) : "")
        : esc(fem ? "طالبة حالية" : ui("currentStudent")) + (s.year ? " · " + esc(ui("expected")(s.year)) : "");
      var thesis = tr(s.thesis);
      return '<li class="student">' + avatar(s, "avatar--sm") + '<div class="student__body">' +
        '<p class="student__meta"><span class="student__deg">' + esc(deg) + "</span><span>" + when + "</span></p>" +
        '<h3 class="person__name">' + esc(tr(s.name)) + "</h3>" +
        (thesis ? '<p class="student__thesis"><span class="sr-only">' + esc(ui("thesis")) + ': </span><bdi dir="auto">' + esc(thesis) + "</bdi></p>" : "") +
        (s.now && tr(s.now) ? '<p class="student__now"><span>' + esc(ui("now")) + ":</span> " + esc(tr(s.now)) + "</p>" : "") +
        personLink(s) + "</div></li>";
    }).join("") : '<li class="students__empty">' + esc(ui("noStudents")) + "</li>";
  }
  function setupStudents() {
    function bind(id, set) {
      $(id).addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        set(b.getAttribute("data-v")); renderStudents();
      });
    }
    bind("degreeFilter", function (v) { stuDegree = v; });
    bind("statusFilter", function (v) { stuStatus = v; });
  }

  /* ------------------------------------------------------------------ */
  /* Contact, vCard, QR, share                                           */
  /* ------------------------------------------------------------------ */
  function renderContact() {
    var C = SITE.contact || {}, P = SITE.person || {};
    var lines = [];
    if (C.email) lines.push('<li><a href="mailto:' + esc(C.email) + '"><span class="contact__icon">' + icon("mail") + '</span><span><span class="contact__label">' + esc(ui("email")) + '</span><span class="contact__value" dir="ltr">' + esc(C.email) + "</span></span></a></li>");
    if (C.phone) lines.push('<li><a href="tel:' + esc(C.phone) + '"><span class="contact__icon">' + icon("phone") + '</span><span><span class="contact__label">' + esc(ui("phone")) + '</span><span class="contact__value" dir="ltr">' + esc(C.phoneDisplay || C.phone) + "</span></span></a></li>");
    lines.push('<li><div><span class="contact__icon">' + icon("pin") + '</span><span><span class="contact__label">' + esc(ui("office")) + '</span><span class="contact__value">' + (C.office ? '<bdi dir="ltr">' + esc(C.office) + "</bdi>" + (lang === "ar" ? "، " : ", ") : "") + esc([tr(P.department), tr(P.college), tr(P.university)].join(lang === "ar" ? "، " : ", ")) +"</span></span></div></li>");
    if (C.facultyPage) lines.push('<li><a href="' + esc(C.facultyPage) + '" target="_blank" rel="noopener noreferrer"><span class="contact__icon">' + icon("building") + '</span><span><span class="contact__label">' + esc(ui("facultyPage")) + '</span><span class="contact__value" dir="ltr">' + esc(C.facultyPage.replace(/^https?:\/\//, "")) + "</span></span></a></li>");
    $("contactLines").innerHTML = lines.join("");
    $("profiles").innerHTML = (SITE.profiles || []).map(function (p) {
      return '<li><a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer me">' + monogram(p.id) + "<span>" + esc(tr(p.label)) + '</span><span class="sr-only"> ' + esc(ui("newTab")) + "</span>" + icon("ext", "ext") + "</a></li>";
    }).join("");
  }
  // A transition can be aborted (e.g. the window is resized mid-animation); the DOM update still applies.
  function viewTransition(fn) {
    var t = document.startViewTransition(fn), noop = function () {};
    if (t && t.ready) t.ready.catch(noop);
    if (t && t.finished) t.finished.catch(noop);
  }
  function renderQR() {
    var el = $("qr"), img = (SITE.contact || {}).qrImage;
    $("qrHint").textContent = ui(img ? "qrHintContact" : "qrHint");
    if (img) {
      el.setAttribute("aria-label", ui("qrHintContact"));
      el.innerHTML = '<img src="' + esc(img) + '" alt="" width="525" height="525" decoding="async">';
      el._qr = null; return;
    }
    el.setAttribute("aria-label", ui("qrHint") + ": " + profileUrl());
    if (typeof window.qrcode !== "function") { el.textContent = profileUrl(); return; }
    var qr = window.qrcode(0, "M"); qr.addData(profileUrl()); qr.make();
    el.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    var svg = el.querySelector("svg"); if (svg) { svg.setAttribute("aria-hidden", "true"); svg.removeAttribute("width"); svg.removeAttribute("height"); }
    el._qr = qr;
  }
  function vcard() {
    var P = SITE.person || {}, C = SITE.contact || {};
    var name = P.name ? P.name.en : "";
    var plain = name.replace(/^Dr\.?\s*/, "");
    var parts = plain.split(" "), family = parts.pop(), given = parts.join(" ");
    function e(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1"); }
    var L = [
      "BEGIN:VCARD", "VERSION:3.0",
      "N:" + e(family) + ";" + e(given) + ";;Dr.;",
      "FN:" + e(name),
      "ORG:" + e(tr2(P.university, "en")) + ";" + e(tr2(P.college, "en")) + ";" + e(tr2(P.department, "en")),
      "TITLE:" + e(tr2(P.title, "en")),
      C.email ? "EMAIL;TYPE=INTERNET,WORK:" + C.email : "",
      C.phone ? "TEL;TYPE=WORK,VOICE:" + C.phone : "",
      "ADR;TYPE=WORK:;" + e(C.office ? "Office " + C.office : "") + ";" + e(tr2(P.department, "en") + ", " + tr2(P.college, "en") + ", " + tr2(P.university, "en")) + ";Riyadh;;;Saudi Arabia",
      "URL:" + profileUrl()
    ];
    (SITE.profiles || []).forEach(function (p) { L.push("X-SOCIALPROFILE;TYPE=" + p.id + ":" + p.url); });
    L.push("NOTE:" + e(tr2(P.title, "en") + ", " + tr2(P.department, "en") + ", " + tr2(P.university, "en")), "END:VCARD");
    return L.filter(Boolean).join("\r\n") + "\r\n";
  }
  function setupContact() {
    $("vcfBtn").addEventListener("click", function () {
      download("Mohammad-Hatshan.vcf", new Blob([vcard()], { type: "text/vcard;charset=utf-8" })); toast(ui("vcfSaved"));
    });
    $("qrBtn").addEventListener("click", function () {
      var img = (SITE.contact || {}).qrImage;
      if (img) {
        var a = document.createElement("a"); a.href = img; a.download = "Mohammad-Hatshan-QR.png";
        document.body.appendChild(a); a.click(); a.remove(); toast(ui("qrSaved")); return;
      }
      var qr = $("qr")._qr; if (!qr) return;
      var n = qr.getModuleCount(), scale = 16, margin = 4, size = (n + margin * 2) * scale;
      var c = document.createElement("canvas"); c.width = c.height = size;
      var ctx = c.getContext("2d"); ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, size, size); ctx.fillStyle = "#071822";
      for (var r = 0; r < n; r++) for (var col = 0; col < n; col++) if (qr.isDark(r, col)) ctx.fillRect((col + margin) * scale, (r + margin) * scale, scale, scale);
      c.toBlob(function (b) { if (b) { download("Mohammad-Hatshan-QR.png", b); toast(ui("qrSaved")); } }, "image/png");
    });
    $("shareBtn").addEventListener("click", function () {
      var P = SITE.person || {}, data = { title: tr(P.name), text: tr(P.title) + " · " + tr(P.university), url: profileUrl() };
      if (navigator.share) { navigator.share(data).catch(function () {}); }
      else copyText(profileUrl(), ui("linkCopied"));
    });
    setupMessageForm();
  }

  /* Message form ------------------------------------------------------ */
  function maxWords() { return (SITE.contact && SITE.contact.messageWords) || 300; }
  function wordCount(s) { var t = String(s).trim(); return t ? t.split(/\s+/).length : 0; }
  function renderMsgCount() {
    var body = $("msgBody"), out = $("msgCount"); if (!body || !out) return;
    var n = wordCount(body.value), max = maxWords();
    out.textContent = ui("msg.words")(n, max);
    out.classList.toggle("is-over", n > max);
    body.setAttribute("aria-invalid", n > max ? "true" : "false");
  }
  function setMsgStatus(text, kind, mailLink) {
    var el = $("msgStatus"); el.textContent = text; el.className = "msg__status" + (kind ? " is-" + kind : "");
    if (mailLink) { var a = document.createElement("a"); a.href = "mailto:" + mailLink; a.textContent = mailLink; a.dir = "ltr"; el.appendChild(a); }
  }
  function setupMessageForm() {
    var form = $("msgForm"); if (!form) return;
    var C = SITE.contact || {};
    $("msgBody").addEventListener("input", function () { renderMsgCount(); if ($("msgStatus").classList.contains("is-error")) setMsgStatus(""); });
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = { name: $("msgName").value.trim(), email: $("msgEmail").value.trim(), subject: $("msgSubject").value.trim(), message: $("msgBody").value.trim() };
      if ($("msgGotcha").value) return; /* bot */
      if (!f.name || !f.email || !f.subject || !f.message) { setMsgStatus(ui("msg.required"), "error"); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) { setMsgStatus(ui("msg.badEmail"), "error"); $("msgEmail").focus(); return; }
      if (wordCount(f.message) > maxWords()) { setMsgStatus(ui("msg.tooLong")(maxWords()), "error"); $("msgBody").focus(); return; }

      if (!C.formId) { /* no form service configured: hand the message to the visitor's email app */
        var body = f.message + "\n\n— " + f.name + " <" + f.email + ">";
        location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(f.subject) + "&body=" + encodeURIComponent(body);
        setMsgStatus(ui("msg.mailOpened"), "ok"); return;
      }
      var btn = $("msgSend"), label = btn.querySelector("span");
      btn.disabled = true; label.textContent = ui("msg.sending"); setMsgStatus("");
      fetch("https://formspree.io/f/" + encodeURIComponent(C.formId), {
        method: "POST", headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name: f.name, email: f.email, _replyto: f.email, _subject: "[Website] " + f.subject, subject: f.subject, message: f.message, _language: lang })
      }).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        form.reset(); renderMsgCount(); setMsgStatus(ui("msg.sent"), "ok");
      }).catch(function () {
        setMsgStatus(ui("msg.failed"), "error", C.email);
      }).then(function () { btn.disabled = false; label.textContent = ui("msg.send"); });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Theme and language                                                  */
  /* ------------------------------------------------------------------ */
  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function setThemeLabel() { $("themeToggle").setAttribute("aria-label", ui(currentTheme() === "dark" ? "themeToLight" : "themeToDark")); }
  function setupTheme() {
    /* A shared link may ask for a theme (?theme=light or ?theme=dark); it applies to that visit only. */
    var q = null; try { q = new URL(location.href).searchParams.get("theme"); } catch (e) {}
    var saved = q === "light" || q === "dark" ? q : store("theme"); if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
    $("themeToggle").addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      function apply() { root.setAttribute("data-theme", next); store("theme", next); setThemeLabel(); }
      if (document.startViewTransition && !reduceMotion) viewTransition(apply); else apply();
    });
    setThemeLabel();
  }
  function setLang(l, animate) {
    function apply() {
      lang = l; root.lang = l; root.dir = l === "ar" ? "rtl" : "ltr";
      var btn = $("langToggle");
      btn.innerHTML = l === "ar" ? '<span lang="en">EN</span>' : '<span lang="ar">عربي</span>';
      btn.setAttribute("aria-label", ui("langSwitch"));
      renderAll();
      try { var u = new URL(location.href); if (l === "ar") u.searchParams.set("lang", "ar"); else u.searchParams.delete("lang"); history.replaceState(null, "", u); } catch (e) {}
    }
    if (!animate || reduceMotion) { apply(); return; }
    if (document.startViewTransition) { viewTransition(apply); return; }
    document.body.classList.add("is-switching");
    setTimeout(function () { apply(); requestAnimationFrame(function () { document.body.classList.remove("is-switching"); }); }, 250);
  }
  function setupLang() {
    $("langToggle").addEventListener("click", function () { var l = lang === "ar" ? "en" : "ar"; store("lang", l); setLang(l, true); });
  }
  function initialLang() {
    var q = null; try { q = new URL(location.href).searchParams.get("lang"); } catch (e) {}
    if (q === "ar" || q === "en") return q;
    var s = store("lang"); if (s === "ar" || s === "en") return s;
    return (navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  }

  /* ------------------------------------------------------------------ */
  /* Reveal on scroll                                                    */
  /* ------------------------------------------------------------------ */
  var revealIO = null;
  /* Stagger delays are applied through the CSSOM (allowed by the strict CSP, unlike style attributes) */
  function applyDelays(scope) {
    (scope || document).querySelectorAll("[data-d]").forEach(function (el) { el.style.setProperty("--d", el.getAttribute("data-d") + "s"); });
    (scope || document).querySelectorAll("[data-delay]").forEach(function (el) { el.style.animationDelay = el.getAttribute("data-delay") + "s"; });
  }
  function observeReveals() {
    applyDelays();
    var els = document.querySelectorAll(".reveal:not(.is-in)");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    if (!revealIO) revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach(function (el) { revealIO.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */
  var booted = false;
  function renderAll() {
    var wasIn = booted;
    applyBindings(); renderNav(); renderHeroStats(); renderAbout(); renderNews(); renderMedia(); renderTimeline(); renderResearch();
    renderPubTools(); renderPubs(); renderCites(); renderTeam(); renderTeaching(); renderStudents(); renderActivities(); renderTools(); renderPlay(); renderContact(); renderQR(); renderMsgCount(); setThemeLabel();
    $("menuToggle").setAttribute("aria-label", ui("menuOpen"));
    if (wasIn) document.querySelectorAll(".reveal").forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.top < window.innerHeight) el.classList.add("is-in");
    });
    observeReveals();
  }

  function boot() {
    lang = initialLang();
    setupTheme();
    setLang(lang, false);
    booted = true;
    setupNav(); setupSpotlight(); setupResearch(); setupPubs(); setupStudents(); setupNews(); setupMedia(); setupContact(); setupLang(); setupTeamPubsLive();
    refreshNews(); refreshMedia();
    var loader = $("loader");
    function done() { loader.classList.add("is-done"); setTimeout(function () { loader.remove(); }, 700); }
    if (document.readyState === "complete") setTimeout(done, reduceMotion ? 0 : 450);
    else window.addEventListener("load", function () { setTimeout(done, reduceMotion ? 0 : 300); });
    setTimeout(done, 2500); /* never block content on slow fonts */
    setTimeout(refreshPublications, 1200); /* after first paint: live list and citations */
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
