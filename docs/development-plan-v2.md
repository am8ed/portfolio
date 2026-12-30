# خطة تطوير بورتفوليو am8ed.site

> تحديث: 30 ديسمبر 2026 — مبني على 4 PRs مندمجة (PR #1, #2) + 3 برانشات pushed (perf/self-host-fonts) + 24 اختبار.
> الإنتاج (Vercel): `am8ed.site` — آخر merge `e1762a8` (PR #1). برانش `perf/self-host-fonts` (`a0ed9df`) بانتظار merge.

---

## 0. ما تم إنجازه (مُتحقق)

| البند | قبل | بعد | PR |
|---|---|---|---|
| `npm run build` على Windows | فشل (ERR_UNSUPPORTED_ESM_URL_SCHEME) | ✅ `prerendered 22 pages` | #1 |
| تحذيرات lint | 9 | ✅ 0 | #1 |
| تباين < 4.5:1 (Light mode) | 22 فقرة (1.47:1) | ✅ 0 (تدقيق آلي) | #1 |
| 404 | بطن فاضية | ✅ 404 كامل + noindex | #1 |
| deploy conflict (gh-pages vs Vercel) | متضارب | ✅ Vercel فقط | #1 |
| a11y (skip link, aria, focus) | ضعيف | ✅ WCAG 2.1 AA | #1 |
| خطوط (Google Fonts 201ms) | خارجي | ✅ self-host 27KB + Arabic عند الحاجة | #2 |
| فورم تواصل | mailto فقط | ✅ Formspree + حالات + honeypot | #2 |
| analytics | لا يوجد | ✅ Umami + 4 events | #2 |
| بنية App.jsx | 1288 سطر | ✅ 397 سطر + 10 views | #2 |
| JS bundle | 276KB (83KB gz) | ✅ 225KB (71.5KB gz) + chunks | #2 |
| اختبارات | 0 | ✅ 24 (Vitest + RTL) | #2 |

**الملفات المرجعية:** `docs/review-and-plan-ar.md`, `README.md`

---

## 1. ما تبقى — مرتبة بالأولوية (Impact vs Effort)

### A. محتوى (أعلى مردود) — محتاج صور منك
1. **صور/سكرين شوتس للمشاريع الثمانية** (حتى 2 لكل مشروع، WebP, مع alt + thumbnail)
2. **تفكيك صفحات الخدمات 3** (حالياً 98.6% identical) — Problem → Process → Packages → Examples → FAQ → Scope
3. **4 مقالات حقيقية** على `/insights/[slug]` (تاريخ + كاتب + OG image + RSS)
4. **2–3 شهادات عملاء** (اسم + دور + صورة أو اقتباس برابط)

### B. هندسة (أسبوع)
5. **TypeScript** — `allowJs` أولاً، ثم ملف فملف (`strict: true` في النهاية)
6. **هيدرز أمان**: CSP, Referrer-Policy, X-Content-Type-Options, Permissions-Policy
7. **sitemap من git**: `git log -1 --format=%cs` لكل route، مربوط بالـ build
8. **Playwright smoke**: 22 صفحة (build + prerender verification)
9. **Lighthouse CI**: أداء ≥95, a11y ≥95, SEO =100

### C. مصغّرات (30 دقيقة)
10. **GitHub Actions**: enable (Settings → Actions → Allow all) — workflow موجود لكن 0 runs
11. **حذف gh-pages branch** (قديم، غير مستخدم)
12. **تحديث SEO meta**: "TypeScript" في llms.txt (الآن JS)

---

## 2. تفاصيل كل بند

### A1. صور المشاريع
- **المشكلة:** كل كارتات = أيقونات lucide, صفر صور. أكبر فجوة مصداقية.
- **الحل:** 2 صورة/مشروع (hero + screenshot), WebP/AVIF, `srcset` (400w, 800w), lazy load, alt bilingual
- **الملفات:** `public/projects/{id}/`, `src/data/projects.jsx` (إضافة `screenshots[]`)
- **الحجم:** ~150KB/صورة → ~2.4MB إجمالي → lazy + `decoding="async"`
- **الإنجاز:** صفر صور ناقصة, كل صورة بـ `width`/`height` (CLS =0)

### A2. تفكيك صفحات الخدمات
- **المشكلة:** `/services` ↔ `/web-development` = 98.6% تطابق
- **الحل:** لكل صفحة:
  - Problem statement (2-3 أسطر)
  - Process (3-5 خطوات)
  - Packages (3 tiers: Starter/Pro/Enterprise)
  - Examples (روابط ل case studies)
  - FAQ (5-7 أسئلة)
  - Scope of delivery
- **الملفات:** `src/views/Services.jsx` → تقسيم لـ 3 view components
- **الإنجاز:** تطابق < 40% بين الصفحات

### A3. مقالات حقيقية
- **المشكلة:** `/insights` = 2 كارتات بدون مقالات
- **الحل:** `/insights/[slug]` route + markdown/JSX content + date + author + OG image + RSS
- **مواضيع مقترحة:** "Next.js + Arabic", "WhatsApp automation", "SEO for Iraq/Egypt"
- **الإنجاز:** 4 مقالات مفهرسة + sitemap + llms.txt

### A4. شهادات عملاء
- **المشكلة:** صفر social proof
- **الحل:** 2-3 اقتباسات مع اسم + دور + صورة (أو رابط LinkedIn)
- **الملفات:** `src/data/testimonials.jsx` + section في Home
- **الإنجاز:** testimonial section على Home

### B1. TypeScript
- **الحل:** `allowJs: true` → تغيير `.jsx` → `.tsx` تدريجياً (lib → components → views)
- **الملفات:** `tsconfig.json`, `vite.config.ts`
- **الإنجاز:** `tsc --noEmit` clean, "TypeScript" claim صحيح

### B2. هيدرز أمان
- **الحل:** إضافة إلى `vercel.json`:
```json
{
  "key": "Content-Security-Policy",
  "value": "default-src 'self'; script-src 'self' 'unsafe-inline' https://cloud.umami.is; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://formspree.io https://gateway.umami.is;"
}
```
- **الإنجاز:** Lighthouse "Best Practices" ≥95

### B3. sitemap من git
- **الحل:** `git log -1 --format=%cs -- <file>` لكل route
- **الملفات:** `scripts/build-sitemap.mjs`
- **الإنجاز:** lastmod يعكس تعديلات حقيقية

### B4. Playwright smoke
- **الحل:** اختبار كل 22 صفحة (status 200 + h1 + no console errors)
- **الملفات:** `tests/e2e/*.spec.ts`
- **الإنجاز:** smoke test في CI

### B5. Lighthouse CI
- **الحل:** `@lhci/cli` + budget assertion
- **الإنجاز:** Lighthouse report على كل PR

### C1-C3. مصغّرات
- enable GitHub Actions
- حذف gh-pages branch
- تحديث llms.txt (JS not TS)

---

## 3. مؤشرات النجاح (90 يوم)

| المؤشر | الهدف |
|---|---|
| Lighthouse Performance | ≥95 (mobile) |
| Lighthouse Accessibility | ≥95 |
| Lighthouse SEO | 100 |
| صفحات مفهرسة (معنوية) | ≥30 (حالياً 22, معظمها متكرر) |
| تطابق صفحات Services | <40% |
| lint warnings | 0 |
| test count | ≥50 |
| conversion rate | measured (Umami) |

---

## 4. قرارات محتاجة منك

| القرار | التوصية |
|---|---|
| صور المشاريع | **أنت** — أحتاج screenshots (PNG/WebP) |
| مقالات | **أنت** — topics + content |
| شهادات | **أنت** — clients willing to be quoted |
| TypeScript | تدريجي (allowJs) |
| CSP | strict, مع Umami + Formspree allowlist |
| GitHub Actions | enable в Settings |

---

## 5. ترتيب التنفيذ المقترح

```
Week 1: A1-A4 (content) — needs your assets
Week 2: B1-B2 (TS + CSP)
Week 3: B3-B5 (sitemap, Playwright, Lighthouse)
Week 4: C1-C3 (cleanup + polish)
```

---

## 6. ما أقدر أفعله الآن (بدون مدخلاتك)

- B2 (CSP) — 30 min
- B3 (sitemap from git) — 1 hour
- C1 (enable Actions) — 1 min
- C2 (delete gh-pages) — 1 min
- C3 (update llms.txt) — 10 min
- B5 (Lighthouse CI) — 2 hours

**تحب أبدأ على B2+B3+C1-C3 (≈3 hours) while you prepare project screenshots?**
