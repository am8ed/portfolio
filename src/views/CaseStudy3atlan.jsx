import React from 'react';
import { ChevronRight } from 'lucide-react';
import CaseStudyExtras from '../components/CaseStudyExtras.jsx';

export default function CaseStudy3atlan({ lang, linkProps }) {
  const caseStudyExtras = (path) => <CaseStudyExtras path={path} lang={lang} linkProps={linkProps} />;

  return (
  <div className="max-w-4xl mx-auto px-6 py-8 space-y-10">
  <a {...linkProps('/projects')} className="text-xs font-bold c-blue hover:brightness-125 flex items-center gap-1">
    <ChevronRight className="w-4 h-4 rotate-180 rtl:rotate-0" />
    <span>{lang === 'en' ? 'Back to Projects' : 'العودة للمشاريع'}</span>
  </a>

  <div className="space-y-4">
    <span className="text-xs font-extrabold c-amber uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
      {lang === 'en' ? 'Case Study & Architecture' : 'دراسة حالة ومعمارية'}
    </span>
    <h1 className="text-3xl sm:text-5xl font-extrabold">{lang === 'en' ? '3atlan Roadside Assistance Platform' : 'منصة عطلان للمساعدة على الطريق'}</h1>
    <p className="text-lg text-body">https://3atlan.am8ed.site</p>
  </div>

  <div className={`p-8 rounded-3xl border space-y-6 panel`}>
    <h2 className="text-2xl font-bold c-amber">{lang === 'en' ? '1. Problem Statement' : '١. المشكلة'}</h2>
    <p className="text-sm leading-relaxed text-body">
      {lang === 'en'
        ? 'Drivers in Egypt experiencing unexpected car breakdowns face severe friction finding immediate roadside assistance, towing trucks, or fuel dispatch without clear transparent pricing or real-time location tracking.'
        : 'يواجه السائقون في مصر عند تعطل السيارة صعوبة كبيرة في الوصول السريع إلى خدمة مساعدة على الطريق أو سيارة إنقاذ أو توصيل وقود، دون أسعار واضحة أو تتبع مباشر للموقع.'}
    </p>

    <h2 className="text-2xl font-bold c-amber">{lang === 'en' ? '2. Engineered Solution' : '٢. الحل التقني'}</h2>
    <p className="text-sm leading-relaxed text-body">
      {lang === 'en'
        ? 'Built a progressive React web application integrated with Leaflet OpenStreetMap geolocation APIs and Firebase Realtime Database. Drivers can broadcast their precise location and emergency needs with a single tap.'
        : 'تم بناء تطبيق ويب بـ React متكامل مع واجهات تحديد المواقع Leaflet وOpenStreetMap وقاعدة بيانات Firebase Realtime، بحيث يستطيع السائق إرسال موقعه الدقيق واحتياجه الطارئ بضغطة واحدة.'}
    </p>

    <h2 className="text-2xl font-bold c-amber">{lang === 'en' ? '3. Technical Architecture & Tech Stack' : '٣. المعمارية التقنية والتقنيات المستخدمة'}</h2>
    <div className="flex flex-wrap gap-2">
      {['React.js', 'Firebase Realtime DB', 'Leaflet Geolocation Maps API', 'PWA Manifest', 'Tailwind CSS', 'Vite'].map(t => (
        <span key={t} className="px-3 py-1.5 chip chip-amber rounded-xl text-xs font-bold">{t}</span>
      ))}
    </div>

    <h2 className="text-2xl font-bold c-amber">{lang === 'en' ? '4. Live Results & Deployment' : '٤. التشغيل والنشر'}</h2>
    <p className="text-sm leading-relaxed text-body">
      {lang === 'en' ? 'Live at ' : 'متاح على '}<a href="https://3atlan.am8ed.site" target="_blank" rel="noreferrer" className="link c-amber">3atlan.am8ed.site</a>.
    </p>
  </div>

  {caseStudyExtras('/projects/3atlan')}
  </div>
  );
}
