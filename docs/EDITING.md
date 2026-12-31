# Updating the website

All text lives in two files. You never need to touch the HTML, CSS or JavaScript to change content.

| What you want to change | Where |
|---|---|
| Name, title, introduction, photo, CV file | `content/site.js` → `person` |
| Email, phone, university page | `content/site.js` → `contact` |
| Google Scholar, ORCID, LinkedIn, X, … | `content/site.js` → `profiles` |
| Biography and key facts | `content/site.js` → `about` |
| Education and leadership timeline | `content/site.js` → `timeline` |
| Research themes and projects | `content/site.js` → `research` |
| Teaching, courses, supervision | `content/site.js` → `teaching` |
| Research team | `content/site.js` → `team` (photos in `assets/img/team/`) |
| Supervised students | `content/site.js` → `students` (photos in `assets/img/students/`) |
| Committees, societies, conferences | `content/site.js` → `activities` |
| Interactive tools and digital projects | `content/site.js` → `tools` |
| Publications | `content/publications.js` |
| Photo / CV / images | files in `assets/img/` and `assets/files/` |

## Rules for editing safely

1. Open the file in any text editor (Notepad, VS Code, or directly on GitHub with the pencil icon).
2. Every text has two versions: `{ en: "English text", ar: "النص العربي" }`. Change the words **inside the quotes** only.
3. Keep the commas between items and the brackets `[ ]` and braces `{ }` exactly as they are.
4. If your text contains a double quote `"`, write it as `\"` or use curly quotes “ ”.
5. Save, preview, publish.

If the page appears blank after an edit, a comma or quote is usually missing near the last change.

## Common tasks

### Replace the profile photo
Save a square portrait (ideally 800 × 800 px or larger, JPG under 200 KB) as `assets/img/profile.jpg`, replacing the old one. A higher-resolution photo than the current one (476 px, taken from the CV) is recommended.

### Replace the business-card QR code
The QR on the digital business card is the image `assets/img/contact-qr.png` (your own contact-card QR). Replace that file with a new square PNG of the same name. To show a QR of the website address instead, set `qrImage: ""` in `content/site.js` → `contact`.

### Replace the CV
Save the new PDF as `assets/files/Hatshan-CV-2026.pdf`, or use a new name and update `cvFile` in `content/site.js`.

### Add a publication
Open `content/publications.js`, copy one block from `{` to `},` and paste it at the top of the list:

```js
  {
    year: 2027,
    title: "Title of the article",
    authors: "First Author, Mohammad Rafe Hatshan, Last Author",
    journal: "Journal Name",
    volume: "12", issue: "3", pages: "101-110",
    doi: "10.xxxx/xxxxx",
    topics: ['environment', 'nanomaterials']
  },
```

`topics` can contain: `environment`, `analytical`, `biomedical`, `energy`, `computational`, `nanomaterials`. The counts, filters and hero statistics update automatically.

### Add ResearchGate (or any profile)
In `profiles`, add a line:
```js
    { id: "researchgate", label: "ResearchGate", url: "https://www.researchgate.net/profile/YOUR-PROFILE" },
```

### Add courses
In `teaching.courses`:
```js
    courses: [
      { code: "CHEM 321", name: { en: "Instrumental Analysis", ar: "التحليل الآلي" } }
    ]
```
The Courses panel appears automatically once the list is not empty. The same applies to `research.projects` and `activities.conferences`.

### Add a team member
1. Save a square photo (400 × 400 px or larger, JPG) in `assets/img/team/`, e.g. `assets/img/team/sara-alqahtani.jpg`.
2. In `content/site.js` → `team.members`, add:
```js
    members: [
      {
        name:  { en: "Dr. Full Name", ar: "د. الاسم الكامل" },
        role:  { en: "Postdoctoral Researcher", ar: "باحث ما بعد الدكتوراه" },
        focus: { en: "Nanomaterials for water treatment", ar: "المواد النانوية لمعالجة المياه" },
        photo: "assets/img/team/sara-alqahtani.jpg",
        url:   ""
      }
    ]
```
`focus` and `url` are optional. With `photo: ""` the card shows the person's initials. The section and its menu link appear as soon as the list has one person.

### Add a supervised student
```js
    list: [
      {
        name:   { en: "Full Name", ar: "الاسم الكامل" },
        degree: "phd",            // "phd", "msc" or "bsc"
        status: "graduated",      // "current" or "graduated"
        year:   "2024",           // graduation year; "" for current students
        thesis: "Title of the thesis",   // or { en: "…", ar: "…" }
        now:    { en: "Assistant Professor, …", ar: "أستاذ مساعد، …" },   // optional
        photo:  "assets/img/students/full-name.jpg",                       // or ""
        url:    ""                                                         // optional
      }
    ]
```
Current students are listed first, then by degree (PhD, MSc, BSc) and newest graduation year. The degree and status filters appear automatically when there is more than one kind. Section numbers (01, 02 …) and the menu adjust by themselves.

Please make sure each person agrees to having their name and photo on the site.

### Add a digital tool
Copy the block inside `tools: [ … ]`, change the title, description, tags and `url`.

A tool can be hosted with the website itself: put it in its own folder (for example `lab/index.html`, which holds the Chemical Data Lab) and set `url: "lab/"`. To update the lab, replace `lab/index.html` with the new version and publish.

### Add a game or a comic
In `content/site.js` → `play`. A game needs `title`, `short`, `cover` and `url`. For a comic, put its page images in `assets/comics/<name>/` (1.jpg, 2.jpg …, about 1400 px wide), with a landscape `cover.jpg` for the card, and add to `comics`:

```js
{ title: { en: "…", ar: "…" }, short: { en: "…", ar: "…" }, cover: "assets/comics/name/1.jpg",
  pages: ["assets/comics/name/1.jpg", "assets/comics/name/2.jpg"], dir: "rtl" }
```

`dir` is the reading direction of the comic. The "coming soon" card of games or comics disappears when its first item is added.

### Timeline entry
`kind` is `"education"` or `"leadership"`. Leave `period` as `""` when the year should not be shown.

## Publishing changes

- **Windows, no Git:** `powershell -ExecutionPolicy Bypass -File .\tools\publish.ps1` (uploads only what changed).
- **On GitHub.com:** edit a file with the pencil icon and *Commit changes*, or *Add file → Upload files* for images and PDFs. The live site updates within 1–2 minutes.
- Change `site.lastUpdated` in `content/site.js` to show the new "Last updated" date in the footer.

---

## دليل التحديث المختصر (بالعربية)

- **كل النصوص** موجودة في الملف `content/site.js`، وكل نص له نسختان: `en` للإنجليزية و `ar` للعربية. عدّل الكلمات داخل علامات التنصيص فقط، واترك الفواصل والأقواس كما هي.
- **المنشورات** في الملف `content/publications.js`: انسخ أي بحث من `{` إلى `},` والصقه في أعلى القائمة ثم عدّل بياناته. تتحدث الأعداد والتصفية تلقائيًا.
- **الصورة الشخصية**: استبدل الملف `assets/img/profile.jpg` بصورة مربعة بالاسم نفسه (يُفضّل 800 × 800 بكسل أو أكبر).
- **فريق العمل**: ضع صورة كل عضو (مربعة، 400 × 400 بكسل أو أكبر) في المجلد `assets/img/team/`، ثم أضف بياناته في `team.members` داخل `content/site.js` (الاسم، الصفة، مجال العمل، مسار الصورة). يظهر القسم ورابطه في القائمة تلقائيًا عند إضافة أول عضو.
- **الطلاب المُشرَف عليهم**: ضع الصور في `assets/img/students/` وأضف كل طالب في `students.list`: الاسم، والدرجة (`phd` أو `msc` أو `bsc`)، والحالة (`current` حالي أو `graduated` متخرج)، وسنة التخرج، وعنوان الرسالة، ووظيفته الحالية (اختياري). إذا تُركت الصورة فارغة `""` تظهر الأحرف الأولى من الاسم.
- **رمز QR في البطاقة الرقمية**: استبدل الملف `assets/img/contact-qr.png` بصورة مربعة بالاسم نفسه.
- **السيرة الذاتية**: استبدل الملف `assets/files/Hatshan-CV-2026.pdf`.
- **إضافة مقررات أو مؤتمرات أو مشاريع بحثية**: أضف العناصر في `teaching.courses` أو `activities.conferences` أو `research.projects`، ويظهر القسم تلقائيًا.
- **النشر**: شغّل الأمر `powershell -ExecutionPolicy Bypass -File .\tools\publish.ps1` أو ارفع الملفات المعدلة من موقع GitHub عبر *Add file ← Upload files*. يظهر التحديث خلال دقيقة أو دقيقتين.
- إذا ظهرت الصفحة فارغة بعد التعديل، فغالبًا توجد فاصلة أو علامة تنصيص ناقصة قرب آخر تعديل.
