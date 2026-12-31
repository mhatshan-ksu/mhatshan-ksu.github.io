/* =====================================================================
   SITE CONTENT: edit this file to update the website.
   Every text field has an English (en) and Arabic (ar) version.
   Keep the quotes and commas as they are; change only the words inside.
   Full guide: docs/EDITING.md
   ===================================================================== */

window.SITE = {

  /* ---------- Basic identity ---------- */
  person: {
    name:      { en: "Dr. Mohammad Rafe Hatshan", ar: "د. محمد رافع بن هتشان" },
    shortName: { en: "Mohammad Hatshan",           ar: "محمد بن هتشان" },
    initials:  "MH",
    title:     { en: "Associate Professor of Chemistry", ar: "أستاذ الكيمياء المشارك" },
    department:{ en: "Department of Chemistry", ar: "قسم الكيمياء" },
    college:   { en: "College of Science", ar: "كلية العلوم" },
    university:{ en: "King Saud University", ar: "جامعة الملك سعود" },
    location:  { en: "Riyadh, Saudi Arabia", ar: "الرياض، المملكة العربية السعودية" },
    photo:     "assets/img/profile.jpg",
    photoAlt:  { en: "Portrait of Dr. Mohammad Rafe Hatshan", ar: "صورة د. محمد رافع بن هتشان" },
    cvFile:    "assets/files/Hatshan-CV-2026.pdf",
    cvLabel:   { en: "Academic CV (Arabic, PDF)", ar: "السيرة الذاتية (PDF)" },
    intro: {
      en: "Analytical chemist and academic leader at King Saud University, teaching across the bachelor’s, master’s and doctoral programmes and publishing on functional nanomaterials, environmental remediation and chemical sensing.",
      ar: "كيميائي تحليلي وقيادي أكاديمي في جامعة الملك سعود، يدرّس في برامج البكالوريوس والماجستير والدكتوراه، وتتناول أبحاثه المنشورة المواد النانوية الوظيفية ومعالجة الملوثات البيئية والاستشعار الكيميائي."
    }
  },

  /* ---------- Contact (shown in Contact section and the vCard) ---------- */
  contact: {
    email: "mhatshan@ksu.edu.sa",
    phone: "+966114675990",
    phoneDisplay: "+966 11 467 5990",
    office: "2A135",
    facultyPage: "https://faculty.ksu.edu.sa/ar/mhatshan",
    // QR code shown on the digital business card (Dr. Hatshan's own contact-card QR).
    // Leave "" to show a QR of the website address instead.
    qrImage: "assets/img/contact-qr.png",
    // Message form: the Formspree form id (the part after formspree.io/f/). It is a public form
    // address, not a secret. Leave "" to open the visitor's email app with the message instead.
    formId: "mvkrkgbn",
    // Longest message allowed, in words.
    messageWords: 300
  },

  /* ---------- Academic and social profiles (verified from the CV) ----------
     To add ResearchGate later, copy a line and set id: "researchgate". */
  profiles: [
    { id: "scholar",  label: "Google Scholar",  url: "https://scholar.google.com/citations?hl=en&user=NGbn-iwAAAAJ" },
    { id: "orcid",    label: "ORCID",           url: "https://orcid.org/0000-0003-3100-5747" },
    { id: "scopus",   label: "Scopus",          url: "https://www.scopus.com/authid/detail.uri?authorId=57203391301" },
    { id: "wos",      label: "Web of Science",  url: "https://www.webofscience.com/wos/author/record/ABG-4543-2020" },
    { id: "ksu",      label: { en: "KSU Faculty Page", ar: "صفحة عضو هيئة التدريس" }, url: "https://faculty.ksu.edu.sa/ar/mhatshan" },
    { id: "linkedin", label: "LinkedIn",        url: "https://www.linkedin.com/in/dr-mohammad-hatshan-867041238/" },
    { id: "x",        label: "X",               url: "https://x.com/mohammadhatshan" }
  ],

  /* ---------- About ---------- */
  about: {
    paragraphs: [
      {
        en: "Mohammad Rafe Hatshan is an Associate Professor of Chemistry in the Department of Chemistry, College of Science, King Saud University. His work brings together teaching, research supervision and academic leadership at department and college level. He served as Director of the Central Laboratory of the College of Science from 2021 to 2024, and as Head of the Department of Chemistry from 2024 to 2026.",
        ar: "أستاذ الكيمياء المشارك بقسم الكيمياء في كلية العلوم بجامعة الملك سعود، يجمع بين التدريس والإشراف البحثي والخبرة القيادية على مستوى القسم والكلية. تولّى إدارة المختبر المركزي بكلية العلوم من 2021 إلى 2024، ثم رئاسة قسم الكيمياء من 2024 إلى 2026."
      },
      {
        en: "He teaches in the bachelor’s, master’s and doctoral programmes in chemistry and in three executive master’s programmes, and supervises student projects, research and theses at all three levels. His university and professional service includes chairing the Strategic Partnerships Committee of the College of Science and serving on the Board of Directors of the Saudi Chemical Society since April 2022.",
        ar: "يدرّس في برامج البكالوريوس والماجستير والدكتوراه في الكيمياء وفي ثلاثة برامج ماجستير تنفيذية، ويشارك في الإشراف على مشاريع الطلاب وأبحاثهم ورسائلهم في المراحل الثلاث. تشمل خدمته الجامعية والمهنية رئاسة لجنة الشراكات الاستراتيجية بكلية العلوم، وعضوية مجلس إدارة الجمعية الكيميائية السعودية منذ أبريل 2022."
      },
      {
        en: "He received his PhD from Western Michigan University (USA), his master’s degree from the University of Wollongong (Australia) and his bachelor’s degree from King Saud University. His peer-reviewed work spans functional nanomaterials, photocatalytic and adsorptive treatment of pollutants, chemical sensing and the biomedical evaluation of nanoparticles.",
        ar: "حصل على الدكتوراه من جامعة ويسترن ميشيغان في الولايات المتحدة الأمريكية، والماجستير من جامعة ولونغونغ في أستراليا، والبكالوريوس من جامعة الملك سعود. وتشمل أبحاثه المحكّمة المواد النانوية الوظيفية، والمعالجة الضوئية التحفيزية والامتزازية للملوثات، والاستشعار الكيميائي، والتقييم الحيوي للجسيمات النانوية."
      }
    ],
    facts: [
      { label: { en: "Rank", ar: "الرتبة" }, value: { en: "Associate Professor", ar: "أستاذ مشارك" } },
      { label: { en: "Field", ar: "التخصص" }, value: { en: "Chemistry", ar: "الكيمياء" } },
      { label: { en: "Affiliation", ar: "جهة العمل" }, value: { en: "Department of Chemistry, College of Science, King Saud University", ar: "قسم الكيمياء، كلية العلوم، جامعة الملك سعود" } },
      { label: { en: "Societies", ar: "الجمعيات" }, value: { en: "Saudi Chemical Society (Board Member) · American Chemical Society", ar: "الجمعية الكيميائية السعودية (عضو مجلس الإدارة) · الجمعية الكيميائية الأمريكية" } }
    ]
  },

  /* ---------- Timeline: education + leadership ----------
     kind: "education" or "leadership". Leave "period" empty ("") if unknown. */
  timeline: [
    { kind: "leadership", period: { en: "2024 – 2026", ar: "2024 – 2026" },
      title: { en: "Head, Department of Chemistry", ar: "رئيس قسم الكيمياء" },
      place: { en: "College of Science, King Saud University", ar: "كلية العلوم، جامعة الملك سعود" },
      detail:{ en: "Academic and administrative leadership of the Department of Chemistry.", ar: "القيادة الأكاديمية والإدارية لقسم الكيمياء." } },
    { kind: "leadership", period: { en: "2023", ar: "2023" },
      title: { en: "Chair, Strategic Partnerships Committee", ar: "رئيس لجنة الشراكات الاستراتيجية" },
      place: { en: "College of Science, King Saud University", ar: "كلية العلوم، جامعة الملك سعود" },
      detail:{ en: "Chairing the college-level committee responsible for strategic partnerships.", ar: "رئاسة اللجنة المعنية بالشراكات الاستراتيجية على مستوى الكلية." } },
    { kind: "leadership", period: { en: "Since April 2022", ar: "منذ أبريل 2022" },
      title: { en: "Member, Board of Directors", ar: "عضو مجلس الإدارة" },
      place: { en: "Saudi Chemical Society", ar: "الجمعية الكيميائية السعودية" },
      detail:{ en: "Serving on the board of the national professional society for chemistry.", ar: "عضوية مجلس إدارة الجمعية الكيميائية السعودية." } },
    { kind: "leadership", period: { en: "2021 – 2024", ar: "2021 – 2024" },
      title: { en: "Director, Central Laboratory", ar: "مدير المختبر المركزي" },
      place: { en: "College of Science, King Saud University", ar: "كلية العلوم، جامعة الملك سعود" },
      detail:{ en: "Managing the Central Laboratory of the College of Science and overseeing its work.", ar: "إدارة المختبر المركزي بكلية العلوم والإشراف على أعماله." } },
    { kind: "leadership", period: { en: "2018 – 2024", ar: "2018 – 2024" },
      title: { en: "Coordinator, Analytical Chemistry Division", ar: "منسق شعبة الكيمياء التحليلية" },
      place: { en: "Department of Chemistry, King Saud University", ar: "قسم الكيمياء، جامعة الملك سعود" },
      detail:{ en: "Coordinating the affairs of the Analytical Chemistry Division within the department.", ar: "تنسيق شؤون شعبة الكيمياء التحليلية في القسم." } },
    { kind: "education", period: { en: "", ar: "" },
      title: { en: "Doctor of Philosophy (PhD)", ar: "الدكتوراه" },
      place: { en: "Western Michigan University, United States", ar: "جامعة ويسترن ميشيغان، الولايات المتحدة الأمريكية" },
      detail:{ en: "", ar: "" } },
    { kind: "education", period: { en: "", ar: "" },
      title: { en: "Master’s Degree", ar: "الماجستير" },
      place: { en: "University of Wollongong, Australia", ar: "جامعة ولونغونغ، أستراليا" },
      detail:{ en: "", ar: "" } },
    { kind: "education", period: { en: "", ar: "" },
      title: { en: "Bachelor’s Degree", ar: "البكالوريوس" },
      place: { en: "King Saud University, Saudi Arabia", ar: "جامعة الملك سعود، المملكة العربية السعودية" },
      detail:{ en: "", ar: "" } }
  ],

  /* ---------- Research themes ----------
     "topic" links each theme to the publication filter (see content/publications.js). */
  research: {
    intro: {
      en: "Themes drawn from the peer-reviewed record. Select a theme to see the related publications.",
      ar: "محاور مستخلصة من الأبحاث المحكّمة المنشورة. اختر محورًا لعرض الأبحاث المرتبطة به."
    },
    themes: [
      { topic: "environment", icon: "leaf",
        title: { en: "Environmental Remediation", ar: "المعالجة البيئية" },
        text:  { en: "Photocatalytic degradation of dyes and pharmaceuticals, adsorption of arsenic and phosphate, CO₂ capture and pollutant recovery.", ar: "التحلل الضوئي التحفيزي للأصباغ والمركبات الدوائية، وامتزاز الزرنيخ والفوسفات، واحتجاز ثاني أكسيد الكربون واسترجاع الملوثات." } },
      { topic: "nanomaterials", icon: "lattice",
        title: { en: "Functional Nanomaterials", ar: "المواد النانوية الوظيفية" },
        text:  { en: "Green and controlled synthesis of metal-oxide heterostructures, silver and gold nanostructures, graphene-based composites and MOFs.", ar: "التخليق الأخضر والمتحكَّم به للتراكيب غير المتجانسة من أكاسيد الفلزات، وتراكيب الفضة والذهب النانوية، والمركبات القائمة على الجرافين، والأطر الفلزية العضوية." } },
      { topic: "analytical", icon: "peak",
        title: { en: "Chemical Sensing & Analysis", ar: "الاستشعار والتحليل الكيميائي" },
        text:  { en: "Electrochemical and colorimetric sensing, chromogenic probes for toxic vapours, and validated GC–MS methods for genotoxic impurities.", ar: "الاستشعار الكهروكيميائي واللوني، والمجسات اللونية للأبخرة السامة، وطرق GC–MS مُتحقَّق من صلاحيتها لتقدير الشوائب ذات السمية الجينية." } },
      { topic: "biomedical", icon: "cell",
        title: { en: "Nanomedicine & Bio-evaluation", ar: "الطب النانوي والتقييم الحيوي" },
        text:  { en: "Anticancer, antimicrobial and toxicity assessment of engineered and plant-mediated nanoparticles.", ar: "تقييم النشاط المضاد للسرطان والمضاد للميكروبات والسمية للجسيمات النانوية المصنّعة والمخلَّقة بمستخلصات نباتية." } },
      { topic: "energy", icon: "bolt",
        title: { en: "Energy & Catalysis", ar: "الطاقة والحفز" },
        text:  { en: "Hydrogen and oxygen evolution electrocatalysis, hydrogen storage, biodiesel production and energy-storage materials.", ar: "الحفز الكهروكيميائي لتفاعلَي تصاعد الهيدروجين والأكسجين، وتخزين الهيدروجين، وإنتاج وقود الديزل الحيوي، ومواد تخزين الطاقة." } },
      { topic: "computational", icon: "orbital",
        title: { en: "Computational Chemistry", ar: "الكيمياء الحاسوبية" },
        text:  { en: "DFT and COSMO-RS modelling of adsorption and non-covalent interactions, and molecular docking.", ar: "نمذجة الامتزاز والتآثرات غير التساهمية بنظرية دالّيّة الكثافة (DFT) وطريقة COSMO-RS، والالتحام الجزيئي." } }
    ],
    /* Optional: ongoing research projects. Example:
       { title: {en:"...", ar:"..."}, text: {en:"...", ar:"..."}, status: {en:"Ongoing", ar:"جارٍ"} } */
    projects: []
  },

  /* ---------- Teaching ---------- */
  teaching: {
    levels: [
      { code: "BSc", title: { en: "Bachelor’s Programme", ar: "مرحلة البكالوريوس" },
        text: { en: "Teaching courses in the Bachelor of Science in Chemistry programme.", ar: "تدريس مقررات في برنامج البكالوريوس في الكيمياء." } },
      { code: "MSc", title: { en: "Master’s Programme", ar: "مرحلة الماجستير" },
        text: { en: "Teaching courses in the Master’s programme in Chemistry.", ar: "تدريس مقررات في برنامج الماجستير في الكيمياء." } },
      { code: "PhD", title: { en: "Doctoral Programme", ar: "مرحلة الدكتوراه" },
        text: { en: "Teaching courses in the doctoral programme in Chemistry.", ar: "تدريس مقررات في برنامج الدكتوراه في الكيمياء." } }
    ],
    executive: [
      { en: "Forensic Sciences", ar: "العلوم الجنائية" },
      { en: "Environmental Impact Assessment", ar: "تقييم الأثر البيئي" },
      { en: "Emergency, Crisis and Disaster Management", ar: "إدارة الأزمات والطوارئ والكوارث" }
    ],
    supervision: [
      { en: "Supervising undergraduate graduation projects.", ar: "الإشراف على مشاريع التخرج لطلاب البكالوريوس." },
      { en: "Supervising master’s research and theses.", ar: "الإشراف على أبحاث ورسائل طلاب الماجستير." },
      { en: "Supervising doctoral research.", ar: "الإشراف على أبحاث طلاب الدكتوراه." }
    ],
    /* Optional: specific courses. Example: { code: "CHEM 321", name: {en:"Instrumental Analysis", ar:"التحليل الآلي"} } */
    courses: []
  },

  /* ---------- Research team ----------
     The section and its menu link appear automatically once the list has at least one person.
     Photos: put a square image (400 × 400 px or larger) in assets/img/team/ and give its path in "photo".
     Leave "photo" as "" to show the person's initials instead. "url" (optional): ORCID, LinkedIn or a web page.
     Example:
       {
         name:  { en: "Dr. Full Name", ar: "د. الاسم الكامل" },
         role:  { en: "Postdoctoral Researcher", ar: "باحث ما بعد الدكتوراه" },
         focus: { en: "Nanomaterials for water treatment", ar: "المواد النانوية لمعالجة المياه" },
         photo: "assets/img/team/full-name.jpg",
         url:   ""
       },
  */
  team: {
    members: [
      {
        name:  { en: "Prof. Farooq Adil Syed", ar: "أ.د. فاروق عادل سيد" },
        role:  { en: "Professor / Research Scientist", ar: "أستاذ / باحث علمي" },
        focus: {
          en: "Synthesis of nanomaterials (graphene-based composites and metal or metal-oxide nanoparticles) for energy storage and catalysis",
          ar: "تخليق المواد النانوية (مركبات قائمة على الجرافين وجسيمات نانوية من الفلزات وأكاسيدها) لتخزين الطاقة والحفز"
        },
        photo: "assets/img/team/farooq-adil-syed.jpg?v=2",   /* provided by Dr. Hatshan; ?v= forces browsers to drop the old cached photo */
        url:   "https://orcid.org/0000-0002-2768-1235"
      },
      {
        name:  { en: "Prof. Mujeeb Khan", ar: "أ.د. مجيب خان" },
        role:  { en: "Professor", ar: "أستاذ" },
        focus: {
          en: "Nanomaterials synthesis and their advanced applications",
          ar: "تخليق المواد النانوية وتطبيقاتها المتقدمة"
        },
        photo: "assets/img/team/mujeeb-khan.jpg",   /* from his KSU faculty page */
        url:   "https://orcid.org/0000-0002-4088-6913"
      },
      {
        name:  { en: "Prof. Mohammed Rafi Shaik", ar: "أ.د. محمد رافي شيخ" },
        role:  { en: "Professor", ar: "أستاذ" },
        focus: {   /* provided by Dr. Hatshan (2026-12-11) */
          en: "Catalysis, materials science, nanotechnology, polymers and green chemistry",
          ar: "الحفز الكيميائي، وعلوم المواد، وتقنية النانو، والبوليمرات، والكيمياء الخضراء"
        },
        photo: "assets/img/team/mohammed-rafi-shaik.jpg",   /* provided by Dr. Hatshan */
        url:   "https://orcid.org/0000-0003-2937-317X"   /* provided by Dr. Hatshan; ORCID record checked: Prof. Mohammed Rafi Shaik, King Saud University */
      },
      {
        name:  { en: "Dr. Mufsir Kuniyil", ar: "د. مفسر كونييل" },   /* title "Dr." confirmed by Dr. Hatshan (2026-12-11) */
        role:  { en: "Lecturer", ar: "محاضر" },
        focus: {   /* provided by Dr. Hatshan (2026-12-11) */
          en: "Nanocomposites, heterogeneous catalysis, graphene and nanomaterials",
          ar: "المواد النانوية المركّبة، والحفز غير المتجانس، والجرافين، والمواد النانوية"
        },
        photo: "assets/img/team/mufsir-kuniyil.jpg",   /* from his KSU faculty page */
        url:   "https://orcid.org/0000-0001-8038-1381"
      },
      {
        name:  { en: "Naif Khalaf Almutairi", ar: "أ. نايف بن خلف المطيري" },
        role:  { en: "Lecturer", ar: "محاضر" },
        focus: {
          en: "Hydrogen-bonded organic frameworks (HOFs) and their applications",
          ar: "الأطر العضوية المترابطة بالروابط الهيدروجينية (HOFs) وتطبيقاتها"
        },
        photo: "assets/img/team/naif-almutairi.jpg",   /* provided by Dr. Hatshan */
        url:   { en: "https://faculty.ksu.edu.sa/en/nalmutairi3", ar: "https://faculty.ksu.edu.sa/ar/nalmutairi3" }
      },
      {   /* provided by Dr. Hatshan (2026-12-12) */
        name:  { en: "Feras Khalid Alwetaid", ar: "أ. فراس خالد الوتيد" },
        role:  { en: "Science Communicator", ar: "متخصص في التواصل العلمي" },
        focus: {
          en: "Energy science communication, with a research background in non-thermal plasma CO₂ conversion",
          ar: "التواصل العلمي في علوم الطاقة، بخلفية بحثية في تحويل ثاني أكسيد الكربون بالبلازما غير الحرارية"
        },
        photo: "assets/img/team/feras-alwetaid.jpg",   /* provided by Dr. Hatshan (2026-12-12) */
        url:   "https://www.linkedin.com/in/falwetaid"
      }
    ]
  },

  /* ---------- Supervised students ----------
     The section and its menu link appear automatically once the list has at least one student.
     degree: "phd", "msc" or "bsc"     status: "current" or "graduated"     year: graduation year (for current students: expected year, or "")
     A current student with an expected year moves to "graduated" automatically once that year has ended
     (e.g. year "2027" → shown as graduated 2027 from 1 January 2028). If graduation is delayed, change the year.
     Photos go in assets/img/students/ (square, 400 × 400 px or larger); "" shows initials.
     "thesis" may be English only: thesis: "Title of the thesis"
     "now" (optional): the graduate's current position.
     gender: "f" (optional) uses the feminine Arabic wording (طالبة حالية / تخرّجت).
     Example:
       {
         name:   { en: "Full Name", ar: "الاسم الكامل" },
         degree: "phd",
         status: "graduated",
         year:   "2024",
         thesis: { en: "Title of the thesis", ar: "عنوان الرسالة" },
         now:    { en: "Assistant Professor, …", ar: "أستاذ مساعد، …" },
         photo:  "assets/img/students/full-name.jpg",
         url:    ""
       },
  */

  /* ---------------- NEWS & UPDATES ----------------
     Written in Dr. Hatshan's Google Sheet ("Publish to web" as CSV); the page reads it on every visit.
     Columns: date (YYYY-MM-DD) | title_ar | title_en | text_ar | text_en | link
     Only date + one title are needed. The section stays hidden while the sheet has no rows. */
  news: {
    sheet: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSMG8-JTyhEY2G-mEw9MCrTErCktZQENdxViw-VYC_gbOvIltyYfkBWF395HhiHWzQE-X5fGjbG59zb/pub?gid=0&single=true&output=csv",
    show: 3
  },

  /* ---------------- EVENTS & MEDIA ----------------
     Same Google Sheet, tab "فعاليات ولقاءات" (published to web as CSV on its own).
     Columns: date (YYYY-MM-DD) | title_ar | title_en | text_ar | text_en | video
     video: a YouTube link plays inside the page; any other link (X, a news site) opens at its source.
            Clips stored on this site are written as assets/video/name.mp4. Several clips in one cell
            (separated by spaces or new lines) become one card with "Clip 1, Clip 2…" buttons.
     The section stays hidden while the tab has no rows. */
  media: {
    sheet: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSMG8-JTyhEY2G-mEw9MCrTErCktZQENdxViw-VYC_gbOvIltyYfkBWF395HhiHWzQE-X5fGjbG59zb/pub?gid=941036279&single=true&output=csv",
    show: 3
  },

  students: {
    list: [
      {
        /* provided by Dr. Hatshan (registrar spelling: ALSHAHRANI, FAHAD MOHAMMED S) */
        name:   { en: "Fahad Mohammed S. Alshahrani", ar: "فهد محمد سعيد الشهراني" },
        degree: "bsc",
        status: "current",
        year:   "",
        photo:  "assets/img/students/fahad-alshahrani.jpg",   /* provided by Dr. Hatshan */
        url:    "https://www.linkedin.com/in/fahad-alshahrani-406ab741b"
      },
      {
        /* provided by Dr. Hatshan (2026-12-11); expected graduation 2027 */
        name:   { en: "Rakan Nawaf Khayat", ar: "راكان نواف خياط" },
        degree: "bsc",
        status: "current",
        year:   "2027",
        thesis: "Fabrication and Characterization of Chitosan/PVP Composite Films for Enhanced Lead Ion Removal from Wastewater",
        photo:  "assets/img/students/rakan-khayat.jpg",   /* provided by Dr. Hatshan */
        url:    "https://www.linkedin.com/in/rakan-khayat-080423248"
      },
      {
        /* provided by Dr. Hatshan (2026-12-11); graduated 2023 (1445 AH) */
        name:   { en: "Fatimah Nasser Abdulaziz Aldhuwayhi", ar: "فاطمه ناصر عبدالعزيز الضويحي" },
        gender: "f",
        degree: "msc",
        status: "graduated",
        year:   "2023",
        thesis: "Spectroscopic Studies of Highly Reduced Graphene Oxide-Vanadium Oxide Nanocatalysts for Environmental Remediation",
        now:    { en: "Secondary-school chemistry teacher, public education", ar: "معلمة كيمياء للمرحلة الثانوية في التعليم العام" },
        photo:  "",
        url:    "https://www.linkedin.com/in/fatimah-aldhuwayhi-msc-987986172"
      },
      {
        /* provided by Dr. Hatshan (2026-12-12); graduated 2024 */
        name:   { en: "Amal Mohammed Alshehri", ar: "أمل محمد الشهري" },
        gender: "f",
        degree: "msc",
        status: "graduated",
        year:   "2024",
        thesis: "Spectroscopic Techniques for the Study of the Degradation of some Personal Care Products by Mixed Metal Oxides",
        now:    { en: "Faculty member", ar: "عضو هيئة تدريس" },
        photo:  "",
        url:    "https://scholar.google.com/citations?user=CWV515wAAAAJ"
      }
    ]
  },

  /* ---------- Academic activities ---------- */
  activities: {
    groups: [
      { title: { en: "College of Science", ar: "على مستوى كلية العلوم" }, items: [
        { en: "Chair, Strategic Partnerships Committee", ar: "رئيس لجنة الشراكات الاستراتيجية" },
        { en: "Member, Business Committee", ar: "عضو لجنة الأعمال" },
        { en: "Member, Interdisciplinary Graduate Programmes", ar: "عضو برامج الدراسات العليا البينية" }
      ]},
      { title: { en: "Department of Chemistry", ar: "على مستوى قسم الكيمياء" }, items: [
        { en: "Member, Graduate Studies Committee", ar: "عضو لجنة الدراسات العليا" },
        { en: "Member, Study Plans and Learning Resources Committee", ar: "عضو لجنة الخطط الدراسية ومصادر التعلم" },
        { en: "Member, Alumni and Human Resources Committee", ar: "عضو لجنة الخريجين والموارد البشرية" },
        { en: "Coordinator, Analytical Chemistry Division", ar: "منسق شعبة الكيمياء التحليلية" }
      ]},
      { title: { en: "Scientific & Professional Societies", ar: "الجمعيات العلمية والمهنية" }, items: [
        { en: "Member, Board of Directors, Saudi Chemical Society", ar: "عضو مجلس إدارة الجمعية الكيميائية السعودية" },
        { en: "Member, American Chemical Society", ar: "عضو الجمعية الكيميائية الأمريكية" }
      ]}
    ],
    /* Optional: conferences and workshops. The block appears automatically when you add items. Example:
       { year: "2025", title: {en:"...", ar:"..."}, role: {en:"Invited speaker", ar:"متحدث"}, place: {en:"Riyadh", ar:"الرياض"} } */
    conferences: []
  },

  /* ---------- Games and comics ----------
     Game:  { title, text, short, tags, cover, url }
     Comic: { title, short, cover, pages: ["assets/comics/name/1.jpg", …], dir: "rtl" or "ltr" }
            Pages open in the reader inside the site; use url instead of pages for a comic hosted elsewhere.
     While games or comics is empty, the site shows one "coming soon" card in its place. */
  play: {
    games: [],
    comics: [
      {
        title: { en: "The Lab Is Not a Cafeteria!", ar: "المختبر مو بوفيه!" },
        short: { en: "Three students bring breakfast to the chemistry lab. An Arabic comic on laboratory safety.", ar: "ثلاثة طلاب يدخلون مختبر الكيمياء ومعهم الفطور. كوميكس توعوي عن السلامة في المختبر." },
        tags: [ { en: "Episode 1", ar: "الحلقة الأولى" }, { en: "12 pages", ar: "12 صفحة" }, { en: "In Arabic", ar: "بالعربية" } ],
        cover: "assets/comics/lab-not-buffet/cover.jpg",
        pages: ["assets/comics/lab-not-buffet/1.jpg", "assets/comics/lab-not-buffet/2.jpg", "assets/comics/lab-not-buffet/3.jpg", "assets/comics/lab-not-buffet/4.jpg", "assets/comics/lab-not-buffet/5.jpg", "assets/comics/lab-not-buffet/6.jpg", "assets/comics/lab-not-buffet/7.jpg", "assets/comics/lab-not-buffet/8.jpg", "assets/comics/lab-not-buffet/9.jpg", "assets/comics/lab-not-buffet/10.jpg", "assets/comics/lab-not-buffet/11.jpg", "assets/comics/lab-not-buffet/12.jpg"],
        dir: "rtl"
      }
    ]
  },

  /* ---------- Digital academic tools ---------- */
  tools: [
    {
      icon: "chart",
      title: { en: "Chemical Data Lab", ar: "مختبر البيانات الكيميائية" },
      text: {
        en: "An interactive Arabic teaching lab built on open Saudi environmental data: air quality across the regions, desalinated-water production and Riyadh weather records, with gas-concentration, water-hardness and combustion-CO₂ calculators and guided analytical exercises.",
        ar: "مختبر تعليمي تفاعلي باللغة العربية مبني على بيانات بيئية سعودية مفتوحة: جودة الهواء في المناطق، وإنتاج المياه المحلاة، وأرصاد طقس الرياض، مع حاسبات لتركيز الغازات وعسر الماء وثاني أكسيد الكربون الناتج من الاحتراق، وتمارين تحليلية موجّهة."
      },
      tags: [ { en: "Open data", ar: "بيانات مفتوحة" }, { en: "Calculators", ar: "حاسبات" }, { en: "Analytical exercises", ar: "تمارين تحليلية" } ],
      short: { en: "Saudi air, water and weather data, with calculators", ar: "بيانات الهواء والماء والطقس السعودية مع حاسبات" },
      url: "lab/",          /* hosted with this website: lab/index.html */
      language: { en: "Arabic", ar: "عربي" }
    },
    {
      icon: "lattice",
      title: { en: "3D Lab Explorer", ar: "مستكشف المختبر ثلاثي الأبعاد" },
      text: {
        en: "An interactive 3D analytical chemistry laboratory covering twelve instrumental techniques: rotate each instrument, look inside its working parts, follow the sample and signal paths, and test your understanding, with a formula sheet and study notes for every technique.",
        ar: "مختبر تفاعلي ثلاثي الأبعاد للكيمياء التحليلية يضم اثنتي عشرة تقنية من تقنيات التحليل الآلي: أدِر كل جهاز، واطّلع على أجزائه من الداخل، وتتبّع مسار العينة والإشارة، واختبر فهمك، مع ورقة قوانين وملاحظات دراسية لكل تقنية."
      },
      tags: [ { en: "3D models", ar: "نماذج ثلاثية الأبعاد" }, { en: "Instrumental analysis", ar: "التحليل الآلي" }, { en: "Self-assessment", ar: "تقييم ذاتي" } ],
      short: { en: "Twelve instruments to rotate and look inside", ar: "اثنا عشر جهازًا تديرها وتستكشفها من الداخل" },
      url: "apps/3d-lab-explorer/",   /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "peak",
      title: { en: "The Thinner Case · GC-FID", ar: "دراسة حالة مخففات الدهانات (GC–FID)" },   /* Arabic title and text provided by Dr. Hatshan (2026-12-12) */
      text: {
        en: "A gas chromatography story in which you are the analyst: prepare the sample, run the GC-FID, read the chromatogram and decide whether each thinner shipment meets its benzene and toluene limits, through a library of cases from clear-cut to borderline results and quantitation with an internal standard.",
        ar: "تجربة تفاعلية في كروماتوغرافيا الغاز باستخدام كاشف التأين باللهب (GC–FID)، تؤدي فيها دور المحلل الكيميائي، بدءًا من تحضير العينة وتشغيل الجهاز، مرورًا بقراءة الكروماتوغرام وتحليل النتائج، وصولًا إلى اتخاذ القرار بشأن مدى مطابقة كل شحنة من مخففات الدهانات للحدود المسموح بها لتركيز البنزين والتولوين. تتضمن التجربة مجموعة متنوعة من الحالات التحليلية، تتدرج من النتائج الواضحة إلى النتائج القريبة من الحدود المسموح بها، بالإضافة إلى إجراء التحليل الكمي باستخدام المعيار الداخلي (Internal Standard)."
      },
      tags: [ { en: "Gas chromatography", ar: "كروماتوغرافيا الغاز" }, { en: "Case-based learning", ar: "تعلّم بالحالات" }, { en: "Quantitation", ar: "التحليل الكمي" } ],
      short: { en: "You are the analyst: does the shipment pass?", ar: "أنت المحلل: هل الشحنة مطابقة للحدود؟" },
      url: "apps/thinner-case/",      /* hosted with this website */
      language: { en: "English, with Arabic subtitles", ar: "إنجليزي مع ترجمة عربية" }
    },
    {
      icon: "orbital",
      title: { en: "UV-Vis Walk-in Lab", ar: "المختبر الافتراضي التفاعلي لجهاز UV–Vis" },   /* Arabic title and text provided by Dr. Hatshan (2026-12-12) */
      text: {
        en: "A walk-in UV-Vis spectrophotometer lab built around determining total iron in well water with 1,10-phenanthroline: meet the instrument, rebuild the light path, see why absorbance is a logarithm, prepare the solutions at the wet bench, then load the cuvettes, measure and work through the readings and calibration, using synthetic teaching data.",
        ar: "مختبر افتراضي تفاعلي لمطياف الأشعة فوق البنفسجية والمرئية (UV–Vis)، يتمحور حول تجربة التقدير الكمي للحديد الكلي في مياه الآبار باستخدام كاشف 1,10-فينانثرولين. يتيح المختبر التعرّف على مكونات الجهاز، وإعادة بناء المسار الضوئي، وفهم العلاقة اللوغاريتمية للامتصاصية، وتحضير المحاليل على طاولة المختبر، ثم وضع خلايا القياس في الجهاز، وإجراء القياسات، وتحليل القراءات وإعداد منحنى المعايرة، باستخدام بيانات تعليمية مُحاكاة."
      },
      tags: [ { en: "UV-Vis spectroscopy", ar: "مطيافية UV-Vis" }, { en: "Calibration", ar: "المعايرة" }, { en: "Virtual lab", ar: "مختبر افتراضي" } ],
      short: { en: "Measure iron in well water, step by step", ar: "قدّر الحديد في مياه الآبار خطوة بخطوة" },
      url: "apps/uv-vis-lab/",        /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "chart",
      title: { en: "Analytical Method Validation Lab", ar: "مختبر التحقق من صلاحية الطرق التحليلية" },
      text: {
        en: "Is the method fit for purpose? Work through six interactive stages covering four validation parameters following ICH Q2(R2): calculate, examine the results, then decide for yourself.",
        ar: "هل الطريقة صالحة للغرض؟ ست مراحل تفاعلية تغطي أربع خصائص للتحقق وفق دليل ICH Q2(R2): احسب، وافحص النتائج، ثم قرّر بنفسك."
      },
      tags: [ { en: "Method validation", ar: "التحقق من الطرق" }, { en: "ICH Q2(R2)", ar: "ICH Q2(R2)" }, { en: "Calculations", ar: "حسابات" } ],
      short: { en: "Six stages following ICH Q2(R2)", ar: "ست مراحل وفق دليل ICH Q2(R2)" },
      url: "apps/method-validation/",   /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "cell",
      title: { en: "Titration Simulator", ar: "محاكي المعايرة" },
      text: {
        en: "Drop by drop: watch the indicator colour and the pH change, and build the titration curve yourself, in five interactive stages with seven acid–base indicators and complexometric titration with EDTA.",
        ar: "قطرة بعد قطرة: راقب لون الكاشف وقراءة pH، وابنِ منحنى المعايرة بنفسك، في خمس مراحل تفاعلية تضم سبعة كواشف للحمض والقاعدة ومعايرة المعقدات بـ EDTA."
      },
      tags: [ { en: "Titration", ar: "المعايرة" }, { en: "Indicators", ar: "الكواشف" }, { en: "Titration curve", ar: "منحنى المعايرة" } ],
      short: { en: "Watch the colour and build the curve", ar: "راقب اللون وابنِ منحنى المعايرة بنفسك" },
      url: "apps/titration/",           /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "peak",
      title: { en: "HPLC Method Development Lab", ar: "مختبر تطوير طريقة HPLC" },
      text: {
        en: "From the first injection to a robust method: in five interactive stages, change the mobile phase and the column, separate a four-compound sample, and watch the separation improve within the instrument's pressure limit.",
        ar: "من أول حقنة إلى طريقة متينة: في خمس مراحل تفاعلية، غيّر الطور المتحرك والعمود، وافصل عينة من أربعة مركبات، وشاهد الفصل يتحسن ضمن حد ضغط الجهاز."
      },
      tags: [ { en: "HPLC", ar: "HPLC" }, { en: "Method development", ar: "تطوير الطرق" }, { en: "Separation", ar: "الفصل" } ],
      short: { en: "Separate four compounds within the pressure limit", ar: "افصل أربعة مركبات ضمن حد الضغط" },
      url: "apps/hplc-method-development/",   /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "leaf",
      title: { en: "Green Nanoparticle Synthesis Lab", ar: "مختبر التخليق الأخضر للجسيمات النانوية" },
      text: {
        en: "Make silver nanoparticles with a plant extract in seven animated preparation steps, watch them form from ion to particle, and follow their plasmon resonance peak.",
        ar: "حضّر جسيمات الفضة النانوية بمستخلص نباتي في سبع خطوات تحضير متحركة، وشاهد تكوّنها من الأيون حتى الجسيم، وتابع قمة الرنين البلازموني."
      },
      tags: [ { en: "Green chemistry", ar: "الكيمياء الخضراء" }, { en: "Nanoparticles", ar: "الجسيمات النانوية" }, { en: "Animated steps", ar: "خطوات متحركة" } ],
      short: { en: "Silver nanoparticles from a plant extract", ar: "جسيمات الفضة بمستخلص نباتي" },
      url: "apps/green-nanosynthesis/", /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "bolt",
      title: { en: "Electrochemistry Lab", ar: "مختبر الكيمياء الكهربائية" },
      text: {
        en: "From a polished electrode to a voltammogram, from a Tafel slope to hydrogen production: seven animated steps covering cyclic voltammetry, water splitting and its catalysts.",
        ar: "من تلميع القطب إلى الفولتاموجرام، ومن ميل تافل إلى إنتاج الهيدروجين: سبع خطوات متحركة تغطي الفولتامتري الحلقي وتحليل الماء ومحفزاته."
      },
      tags: [ { en: "Cyclic voltammetry", ar: "الفولتامتري الحلقي" }, { en: "Water splitting", ar: "تحليل الماء" }, { en: "Catalysis", ar: "التحفيز" } ],
      short: { en: "From a polished electrode to hydrogen", ar: "من تلميع القطب إلى إنتاج الهيدروجين" },
      url: "apps/electrochemistry/",    /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "lattice",
      title: { en: "Analytical Chemistry Question Bank", ar: "بنك أسئلة الكيمياء التحليلية" },
      text: {
        en: "A thousand questions in eight topics, and twenty fresh ones every round: practise with worked solutions or sit an exam, then review your result by topic.",
        ar: "ألف سؤال في ثمانية محاور، وعشرون سؤالًا جديدة في كل جولة: تدرّب مع الحلول المفصّلة أو ادخل وضع الاختبار، ثم راجع نتيجتك حسب المحور."
      },
      tags: [ { en: "1000 questions", ar: "1000 سؤال" }, { en: "Practice and exam", ar: "تدريب واختبار" }, { en: "Worked solutions", ar: "حلول مفصّلة" } ],
      short: { en: "A thousand questions with worked solutions", ar: "ألف سؤال مع حلول مفصّلة" },
      url: "apps/question-bank/",       /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "shield",
      title: { en: "Laboratory Safety", ar: "السلامة في المختبر" },
      text: {
        en: "Know the hazards, know where the emergency equipment is, and know what to do in the first seconds: six interactive stations, from the lab door to a readiness check.",
        ar: "اعرف المخاطر، واعرف مكان أدوات الطوارئ، واعرف ماذا تفعل في الثواني الأولى: ست محطات تفاعلية، من باب المعمل إلى اختبار الجاهزية."
      },
      tags: [ { en: "GHS pictograms", ar: "رموز GHS" }, { en: "Emergencies", ar: "الطوارئ" }, { en: "Readiness check", ar: "اختبار الجاهزية" } ],
      short: { en: "Six stations, from the lab door to readiness", ar: "ست محطات من باب المعمل إلى الجاهزية" },
      url: "apps/lab-safety/",          /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "lens",
      title: { en: "The Unknown Sample", ar: "لغز العينة المجهولة" },
      text: {
        en: "A sample with no name, a limited budget, and the call is yours: four cases at undergraduate and graduate level where you choose the analyses, read the evidence and close the case.",
        ar: "عينة بلا اسم، وميزانية محدودة، والقرار لك: أربع قضايا لمستوى البكالوريوس والدراسات العليا، تختار فيها التحاليل وتقرأ الأدلة وتغلق القضية."
      },
      tags: [ { en: "Case-based", ar: "قضايا تحليلية" }, { en: "Two levels", ar: "مستويان" }, { en: "Quality control", ar: "ضبط الجودة" } ],
      short: { en: "Four cases: read the evidence and decide", ar: "أربع قضايا: اقرأ الأدلة واتخذ القرار" },
      url: "apps/unknown-sample/",      /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "ptable",
      title: { en: "Interactive Periodic Table", ar: "الجدول الدوري التفاعلي" },
      text: {
        en: "Colour the table by any property and watch the trends appear, then ask it by properties instead of names: “light, conducts, high melting point”. Ends with mystery-element puzzles.",
        ar: "لوّن الجدول حسب أي خاصية وشاهد الاتجاهات تظهر، ثم اسأله بالمواصفات بدل الأسماء: «خفيف وموصل ودرجة انصهاره مرتفعة». وفي النهاية ألغاز العنصر المجهول."
      },
      tags: [ { en: "Property maps", ar: "خرائط الخواص" }, { en: "Search by properties", ar: "البحث بالمواصفات" }, { en: "Mystery element", ar: "العنصر المجهول" } ],
      short: { en: "Colour it by property and watch the trends", ar: "لوّنه حسب الخاصية وشاهد الاتجاهات" },
      url: "apps/periodic-explorer/",   /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "flask",
      title: { en: "Fundamentals of General Chemistry (Practical)", ar: "أساسيات الكيمياء العامة عملي" },
      text: {
        en: "Understand the experiment before the lab, then test yourself: ten general chemistry experiments, each with the idea, the steps and the reason for every step, a worked example, an animated virtual lab and a quiz.",
        ar: "افهم التجربة قبل دخول المختبر، ثم اختبر نفسك: عشر تجارب في الكيمياء العامة، لكل تجربة فكرتها وخطواتها وسبب كل خطوة، ومثال محلول، ومختبر افتراضي متحرك تنفّذ فيه التجربة بنفسك، واختبار."
      },
      tags: [ { en: "General chemistry", ar: "الكيمياء العامة" }, { en: "Virtual lab", ar: "مختبر افتراضي" }, { en: "Quizzes", ar: "اختبارات" } ],
      short: { en: "Ten experiments with a virtual lab and quizzes", ar: "عشر تجارب مع مختبر افتراضي واختبارات" },
      url: "apps/general-chemistry-lab/",   /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    },
    {
      icon: "benzene",
      title: { en: "Fundamentals of Organic Chemistry (Practical)", ar: "أساسيات الكيمياء العضوية عملي" },
      text: {
        en: "Eleven organic chemistry experiments, from solubility to naming an unknown by its functional groups: the idea, the steps and their reasons, the equations, an animated virtual lab whose unknown changes every time, and a quiz.",
        ar: "إحدى عشرة تجربة في الكيمياء العضوية، من الذوبانية إلى التعرف على مادة مجهولة من مجموعاتها الوظيفية: الفكرة والخطوات وأسبابها، والمعادلات، ومختبر افتراضي متحرك يتغير فيه المجهول كل مرة، واختبار لكل تجربة."
      },
      tags: [ { en: "Organic chemistry", ar: "الكيمياء العضوية" }, { en: "Virtual lab", ar: "مختبر افتراضي" }, { en: "Unknowns", ar: "مجاهيل" } ],
      short: { en: "Eleven experiments, up to naming an unknown", ar: "إحدى عشرة تجربة حتى كشف المجهول" },
      url: "apps/organic-chemistry-lab/",   /* hosted with this website */
      language: { en: "English and Arabic", ar: "إنجليزي وعربي" }
    }
  ],

  /* ---------- Site settings ---------- */
  site: {
    url: "https://mhatshan-ksu.github.io/",          /* set to the live address after deployment, e.g. https://username.github.io/ */
    lastUpdated: "2026-12-31",
    winterSnow: { from: "12-21", to: "01-31" },      /* ice crystals behind the hero, month-day, every year. Delete this line to turn them off */
    foundingDay: { from: "02-21", to: "02-23" }      /* Saudi Founding Day skyline, every year. Preview: ?season=founding */
  }
};
