import React from 'react';
import { CASE_FAQ } from '../seo.js';

// Visible Q&A and related links on each case study: the answers answer engines
  // can lift, and the internal links that tie the case studies to the rest of the site.
export default function CaseStudyExtras({ path, lang, linkProps }) {
    const faq = CASE_FAQ[path] || [];
    const related = [
      { path: '/projects/3atlan', en: '3atlan roadside assistance', ar: 'عطلان للمساعدة على الطريق' },
      { path: '/projects/wa-sender', en: 'WA-Sender WhatsApp automation', ar: 'WA-Sender لأتمتة الواتساب' },
      { path: '/projects/shamtours', en: 'Sham Tours booking platform', ar: 'شام تورز لمنصات الحجز' }
    ].filter((r) => r.path !== path);
    return (
      <div className="space-y-8">
        {faq.length > 0 && (
          <section className={`p-8 rounded-3xl border space-y-6 panel`}>
            <h2 className="text-2xl font-bold">{lang === 'en' ? 'Common questions' : 'أسئلة شائعة'}</h2>
            <dl className="space-y-5">
              {faq.map((item) => (
                <div key={item.q.en} className="space-y-2">
                  <dt className="font-bold text-sm">{item.q[lang] || item.q.en}</dt>
                  <dd className={`text-sm leading-relaxed text-body`}>{item.a[lang] || item.a.en}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="text-lg font-bold">{lang === 'en' ? 'Related work and services' : 'أعمال وخدمات مرتبطة'}</h2>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            {related.map((r) => (
              <a key={r.path} {...linkProps(r.path)} className="px-4 py-2 rounded-xl chip chip-blue font-semibold">
                {lang === 'en' ? r.en : r.ar}
              </a>
            ))}
            <a {...linkProps('/services')} className="px-4 py-2 rounded-xl chip chip-blue font-semibold">
              {lang === 'en' ? 'Services' : 'الخدمات'}
            </a>
            <a {...linkProps('/projects')} className="px-4 py-2 rounded-xl chip chip-blue font-semibold">
              {lang === 'en' ? 'All projects' : 'كل المشاريع'}
            </a>
            <a {...linkProps('/contact')} className="px-4 py-2 rounded-xl chip chip-blue font-semibold">
              {lang === 'en' ? 'Start a project' : 'ابدأ مشروعاً'}
            </a>
          </div>
        </section>
      </div>
    );
  }
