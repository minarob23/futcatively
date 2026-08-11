# 🏰 The Software Fortress (Futcatively)
> **منصة العمل الحر الثورية والمخصصة للمطورين العرب**
> A developer-first freelance platform designed for technical governance, fair earnings, and software quality assurance.

---

## 🚀 الرؤية العامة (Core Vision)
تأسست **The Software Fortress (Futcatively)** لإعادة صياغة سوق العمل الحر للمبرمجين في العالم العربي والشرق الأوسط. المنصة تفصل عملية تقييم المطورين عن الآراء الشخصية غير التقنية للعملاء عبر نظام **الحوكمة الفنية الكاملة (Technical Governance)**، وتضمن أعلى نسبة أرباح للمطورين في المجال.

---

## 🛠️ التقنيات المعتمدة (Tech Stack)
* **Frontend:** Next.js 15 (App Router), React 19, Tailwind CSS, TypeScript.
* **Backend & Database:** PostgreSQL Hosted on **Supabase** (بما يشمل Supabase Auth, Row Level Security - RLS, and Real-time subscriptions).
* **Code Sandbox / AI Engine:** معالج أكواد معزول (Sandboxed) بلغة Go/Python/Node.js لحساب الـ FQS وتشغيل بيئات الاختبار.

---

## 🌟 المميزات الثورية الخمس (Core Features)
1. **مؤشر جودة العمل (FQS Engine):** خوارزمية ذكية تقيس جودة ونظافة الكود الفعلي للمطور بالربط مع GitHub وتحديات Sandbox.
2. **البيئة التجريبية السحابية التلقائية (Automated Preview Environments):** توليد روابط معاينة مؤقتة للعميل تلقائياً فور كل Push/PR لاختبار التحديثات حياً.
3. **نظام استئجار الفرق (Squads Rental System):** تمكين الشركات من استئجار فرق متكاملة ومتناغمة تقنياً تم التحقق من تآلفها برمجياً بواسطة المنصة.
4. **بيئة التطوير السحابية (Cloud Dev Environment):** بيئة تطوير ويب مدمجة (Web IDE) للعمل في بيئة عمل موحدة ومؤمنة تمنع تسريب الكود.
5. **نظام الحوكمة والتحكيم الفني (Technical Arbitrator):** فض النزاعات برمجياً بمطابقة الـ Commits الفعلية مع مواصفات التاسك المطلوبة في الـ Issues لحماية حقوق المطور والعميل تقنياً.

---

## 🗺️ معمارية النظام وتوزيع الفرق (System Architecture & Teams)

تعتمد المنصة على ثلاثة فرق برمجية متكاملة تضمن سرعة الرفع والربط المباشر مع سحابة **Supabase**:

```mermaid
graph TD
    %% Teams
    Team1["1. تيم هندسة البيانات والمعمارية<br/>(.NET, Java, Laravel)"]
    Team2["2. تيم الخدمات الخلفية المستقلة<br/>(Node.js, Go, Python)"]
    Team3["3. تيم الواجهات والربط الكامل<br/>(Next.js & Supabase Client)"]

    %% Supabase Core
    Supa[("سحابة Supabase<br/>(PostgreSQL + Auth + RLS)")]

    %% Flow
    Team1 -->|تصميم الجداول والـ RLS والـ Migrations| Supa
    Team2 -->|حساب FQS وتشغيل الـ Sandbox| Supa
    Team3 -->|استعلام مباشر + تسجيل الدخول| Supa

    %% Sub-details
    subgraph CoreServices [الخدمات المستقلة للـ Sandbox]
        Team2 -->|بناء الـ Code Execution Engine| Sand["الـ Sandbox الآمن"]
        Team2 -->|تحليل الـ Commits والـ Webhooks| GitHub["GitHub Integrations"]
    end

    Sand & GitHub -->|تحديث البيانات وحالة المهام| Supa
```

### 👥 تفصيل مهام الفرق الحالية:
1. **🗄️ تيم هندسة البيانات والمعمارية (.NET, Java, Laravel):**
   * تحليل ملفات البيانات الضخمة (JSON).
   * بناء وتصميم هيكل الجداول والعلاقات (ERD) على قاعدة بيانات PostgreSQL الخاصة بـ **Supabase**.
   * وضع سياسات حماية البيانات الفائقة **(Row Level Security - RLS)** لضمان خصوصية كل عميل ومطور.
   * إدارة ملفات الـ SQL Migrations لتمريرها لبقية الفريق.

2. **⚙️ تيم الخدمات الخلفية المستقلة (Node.js, Go, Python):**
   * بناء محرك الـ Code Execution و Sandbox التحديات البرمجية المعزول.
   * برمجة محرك الـ FQS واستقبال الـ GitHub Webhooks.
   * ربط وتحديث النتائج والدرجات مباشرة في قاعدة بيانات Supabase.

3. **🎨 تيم الواجهات والربط الكامل (Next.js & TypeScript):**
   * بناء وتطوير لوحات التحكم الأربعة (المطور، العميل، المحكم، الإدارة).
   * ربط الواجهات مباشرة بـ **Supabase** لإتمام العمليات (CRUD) والتحقق من الهوية (Auth).
   * دمج الـ APIs الخاصة بالـ Sandbox والتحديات البرمجية باللوحة الخاصة بالمطور.

---

## 📊 ملفات البيانات للتحليل (JSON Data Sources)
على **تيم هندسة البيانات والمعمارية** البدء الفوري في تحميل وتحليل ملفات البيانات التالية لبناء تصميم قاعدة البيانات والـ ERD:

* 🧑‍💻 **بيانات المطورين والملفات الشخصية:** [developers.json](https://github.com/minarob23/futcatively/blob/main/src/data/developers.json)
* 🏢 **بيانات الشركات وأصحاب الأعمال:** [companies.json](https://github.com/minarob23/futcatively/blob/main/src/data/companies.json)
* 💼 **بيانات المشاريع والعروض:** [projects.json](https://github.com/minarob23/futcatively/blob/main/src/data/projects.json)
* 🏆 **بيانات التحديات البرمجية والاختبارات:** [challenges.json](https://github.com/minarob23/futcatively/blob/main/src/data/challenges.json)

---

## 💻 التشغيل المحلي للمشروع (Local Setup)

1. **تثبيت الحزم (Dependencies):**
   ```bash
   npm install
   ```

2. **تشغيل سيرفر التطوير المحلي:**
   ```bash
   npm run dev
   ```

3. **تصفح التطبيق:**
   افتح الرابط التالي في المتصفح: [http://localhost:4028](http://localhost:4028)

---

## 📦 أوامر الحفظ والرفع السريع (Quick Git Commands)

رفع التغييرات بسرعة إلى مستودع المشروع (GitHub):

```bash
git add .
git commit -m "m"
git push
```