import React from 'react';
import { ChevronRight } from 'lucide-react';
import CaseStudyExtras from '../components/CaseStudyExtras.jsx';

export default function CaseStudyShamtours({ lang, linkProps }) {
  const caseStudyExtras = (path) => <CaseStudyExtras path={path} lang={lang} linkProps={linkProps} />;

  return (
  <div className="max-w-4xl mx-auto px-6 py-8 space-y-10">
  <a {...linkProps('/projects')} className="text-xs font-bold c-blue hover:brightness-125 flex items-center gap-1">
    <ChevronRight className="w-4 h-4 rotate-180 rtl:rotate-0" />
    <span>{lang === 'en' ? 'Back to Projects' : 'العودة للمشاريع'}</span>
  </a>

  <div className="space-y-4">
    <span className="text-xs font-extrabold c-cyan uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
      {lang === 'en' ? 'Case Study & Full-Stack Platform' : 'دراسة حالة ومنصة متكاملة'}
    </span>
    <h1 className="text-3xl sm:text-5xl font-extrabold">{lang === 'en' ? 'Sham Tours Travel & Umrah Booking Platform' : 'منصة شام تورز للسياحة والعمرة'}</h1>
    <p className="text-lg text-body">https://shamtours.am8ed.site</p>
  </div>

  <div className={`p-8 rounded-3xl border space-y-6 panel`}>
    <h2 className="text-2xl font-bold c-cyan">{lang === 'en' ? '1. Problem Statement' : '١. المشكلة'}</h2>
    <p className="text-sm leading-relaxed text-body">
      {lang === 'en'
        ? 'Travel agencies in the Middle East struggle to present complex Umrah flight schedules, custom itinerary builders, and visa applications on mobile devices without cognitive friction.'
        : 'تواجه وكالات السفر في الشرق الأوسط صعوبة في عرض جداول رحلات العمرة المتشعبة، وبناء البرامج المخصصة، وطلبات التأشيرات على الهاتف، دون تعقيد على المستخدم.'}
    </p>

    <h2 className="text-2xl font-bold c-cyan">{lang === 'en' ? '2. Engineered Solution' : '٢. الحل التقني'}</h2>
    <p className="text-sm leading-relaxed text-body">
      {lang === 'en'
        ? 'Built an ultra-fast React 19 single page application featuring custom trip planning calculators, interactive Umrah package accordions, visa requirements lookup, preloaded LCP images, Google Tag Manager tracking, and direct WhatsApp lead conversion.'
        : 'تم بناء تطبيق صفحة واحدة سريع بـ React 19 يتضمن حاسبة لتخطيط الرحلات، وقوائم تفاعلية لبرامج العمرة، والاطلاع على متطلبات التأشيرة، وتحميلاً مسبقاً لصورة العنصر الأكبر في الصفحة، وتتبعاً عبر Google Tag Manager، وتحويلاً مباشراً للعملاء عبر WhatsApp.'}
    </p>

    <h2 className="text-2xl font-bold c-cyan">{lang === 'en' ? '3. Technical Architecture & Tech Stack' : '٣. المعمارية التقنية والتقنيات المستخدمة'}</h2>
    <div className="flex flex-wrap gap-2">
      {['React 19', 'Vite 8', 'TailwindCSS v4', 'Framer Motion', 'Google Tag Manager (GTM)', 'Google Ads Conversion Tracking'].map(t => (
        <span key={t} className="px-3 py-1.5 chip chip-cyan rounded-xl text-xs font-bold">{t}</span>
      ))}
    </div>

    <h2 className="text-2xl font-bold c-cyan">{lang === 'en' ? '4. Live Results & Deployment' : '٤. التشغيل والنشر'}</h2>
    <p className="text-sm leading-relaxed text-body">
      {lang === 'en' ? (
        <>
          Shipped with accessibility and search basics built in: semantic markup, labelled controls, and a fast first load. Live application hosted at <a href="https://shamtours.am8ed.site" target="_blank" rel="noreferrer" className="link c-cyan">https://shamtours.am8ed.site</a>. Repository at <a href="https://github.com/am8ed/shamtours" target="_blank" rel="noreferrer" className="link c-cyan">github.com/am8ed/shamtours</a>.
        </>
      ) : (
        <>
          التطبيق متاح على <a href="https://shamtours.am8ed.site" target="_blank" rel="noreferrer" className="link c-cyan">shamtours.am8ed.site</a>، والكود على <a href="https://github.com/am8ed/shamtours" target="_blank" rel="noreferrer" className="link c-cyan">github.com/am8ed/shamtours</a>.
        </>
      )}
    </p>
  </div>

  {caseStudyExtras('/projects/shamtours')}
  </div>
  );
}
