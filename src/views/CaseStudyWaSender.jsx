import React from 'react';
import { ChevronRight } from 'lucide-react';
import CaseStudyExtras from '../components/CaseStudyExtras.jsx';

export default function CaseStudyWaSender({ lang, linkProps }) {
  const caseStudyExtras = (path) => <CaseStudyExtras path={path} lang={lang} linkProps={linkProps} />;

  return (
  <div className="max-w-4xl mx-auto px-6 py-8 space-y-10">
  <a {...linkProps('/projects')} className="text-xs font-bold c-blue hover:brightness-125 flex items-center gap-1">
    <ChevronRight className="w-4 h-4 rotate-180 rtl:rotate-0" />
    <span>{lang === 'en' ? 'Back to Projects' : 'العودة للمشاريع'}</span>
  </a>

  <div className="space-y-4">
    <span className="text-xs font-extrabold c-emerald uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
      {lang === 'en' ? 'Case Study & Automation' : 'دراسة حالة وأتمتة'}
    </span>
    <h1 className="text-3xl sm:text-5xl font-extrabold">{lang === 'en' ? 'WhatsApp Automation & Bulk Dispatcher Engine' : 'أداة أتمتة رسائل WhatsApp'}</h1>
    <p className="text-lg text-body">https://wa-sender.am8ed.site</p>
  </div>

  <div className={`p-8 rounded-3xl border space-y-6 panel`}>
    <h2 className="text-2xl font-bold c-emerald">{lang === 'en' ? '1. Problem Statement' : '١. المشكلة'}</h2>
    <p className="text-sm leading-relaxed text-body">
      {lang === 'en'
        ? 'Businesses sending customer notifications, booking confirmations, and reminders via WhatsApp face manual labor bottlenecks or risk account bans when sending batch messages without queue throttling.'
        : 'تواجه الأعمال التي ترسل إشعارات العملاء وتأكيدات الحجز والتذكيرات عبر WhatsApp عبئاً يدوياً كبيراً عند الإرسال بأعداد كبيرة.'}
    </p>

    <h2 className="text-2xl font-bold c-emerald">{lang === 'en' ? '2. Engineered Solution' : '٢. الحل التقني'}</h2>
    <p className="text-sm leading-relaxed text-body">
      {lang === 'en'
        ? 'Engineered an automated WhatsApp messaging dispatcher in TypeScript with a queued send engine that paces batches, exponential backoff on failed sends, media attachment processing, and CSV customer file imports.'
        : 'أداة أتمتة رسائل مبنية بـ TypeScript، تدعم الإرسال بأعداد كبيرة، وإرفاق الوسائط، واستيراد ملفات العملاء بصيغة CSV، ومسارات إشعار العملاء.'}
    </p>

    <h2 className="text-2xl font-bold c-emerald">{lang === 'en' ? '3. Technical Architecture & Tech Stack' : '٣. المعمارية التقنية والتقنيات المستخدمة'}</h2>
    <div className="flex flex-wrap gap-2">
      {['TypeScript', 'Node.js', 'WhatsApp Web API', 'Queue Engine', 'Prisma ORM', 'Tailwind CSS'].map(t => (
        <span key={t} className="px-3 py-1.5 chip chip-emerald rounded-xl text-xs font-bold">{t}</span>
      ))}
    </div>

    <h2 className="text-2xl font-bold c-emerald">{lang === 'en' ? '4. Live Results & Deployment' : '٤. التشغيل والنشر'}</h2>
    <p className="text-sm leading-relaxed text-body">
      {lang === 'en' ? (
        <>
          Built to carry high-volume notification dispatches without manual sending. Live application hosted at <a href="https://wa-sender.am8ed.site" target="_blank" rel="noreferrer" className="link c-emerald">https://wa-sender.am8ed.site</a>. GitHub code at <a href="https://github.com/am8ed/wa-sender" target="_blank" rel="noreferrer" className="link c-emerald">github.com/am8ed/wa-sender</a>.
        </>
      ) : (
        <>
          التطبيق متاح على <a href="https://wa-sender.am8ed.site" target="_blank" rel="noreferrer" className="link c-emerald">wa-sender.am8ed.site</a>، والكود على <a href="https://github.com/am8ed/wa-sender" target="_blank" rel="noreferrer" className="link c-emerald">github.com/am8ed/wa-sender</a>.
        </>
      )}
    </p>
  </div>

  {caseStudyExtras('/projects/wa-sender')}
  </div>
  );
}
