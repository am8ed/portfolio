import React from 'react';
import { Brain, Code, Globe, Server } from 'lucide-react';
import { FAQ } from '../seo.js';

export default function Services({ lang, linkProps, path }) {
  // Same component, three routes; the copy switches on the path.
  const currentPath = path;

  return (
  <div className="max-w-5xl mx-auto px-6 py-8 space-y-12">
  <div className="text-center max-w-3xl mx-auto space-y-4">
    <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
      {lang === 'en' ? 'Services & Engineering Expertise' : 'الخدمات والخبرة الهندسية'}
    </span>
    <h1 className="text-4xl sm:text-5xl font-extrabold">
      {currentPath === '/web-development'
        ? (lang === 'en' ? 'Full-Stack Web Development Services' : 'خدمات تطوير الويب المتكامل')
        : currentPath === '/digital-marketing'
        ? (lang === 'en' ? 'Digital Marketing & Growth Strategy' : 'التسويق الرقمي واستراتيجية النمو')
        : (lang === 'en' ? 'Technical & Marketing Engineering Services' : 'خدمات هندسية وتسويقية')}
    </h1>
    <p className={`text-base text-body`}>
      {lang === 'en'
        ? 'End-to-end web software, GCP cloud infrastructure and psychology-driven marketing campaigns, built in Cairo for clients in Egypt and abroad.'
        : 'برمجيات ويب متكاملة، وبنية سحابية على GCP، وحملات تسويق مبنية على سلوك المستخدم، من القاهرة لعملاء في مصر وخارجها.'}
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    <div className={`p-8 rounded-3xl border space-y-4 card`}>
      <Code className="w-8 h-8 text-blue-500" />
      <h2 className="text-2xl font-bold">{lang === 'en' ? '1. Full-Stack Web Development' : '١. تطوير ويب متكامل'}</h2>
      <p className="text-sm text-body leading-relaxed">
        {lang === 'en'
          ? 'Building custom single page applications, enterprise dashboards, and REST API services using React, Node.js, and PostgreSQL. Focused on ultra-fast loading, responsive UI, and clean modular code.'
          : 'بناء تطبيقات صفحة واحدة مخصصة، ولوحات تحكم للشركات، وخدمات REST API باستخدام React وNode.js وPostgreSQL، مع تركيز على سرعة التحميل وتجاوب الواجهة ونظافة الكود وتنظيمه.'}
      </p>
    </div>

    <div className={`p-8 rounded-3xl border space-y-4 card`}>
      <Server className="w-8 h-8 text-indigo-500" />
      <h2 className="text-2xl font-bold">{lang === 'en' ? '2. Cloud Sysadmin & DevOps' : '٢. إدارة الخوادم و DevOps'}</h2>
      <p className="text-sm text-body leading-relaxed">
        {lang === 'en'
          ? 'Provisioning and hardening Linux virtual private servers on Google Cloud Platform (GCP). Configuring Docker containers, SSH port forwarding, Nginx reverse proxies, and automated deployment pipelines.'
          : 'تجهيز وتأمين خوادم Linux الافتراضية على Google Cloud Platform (GCP)، وإعداد حاويات Docker وتحويل منافذ SSH ووكلاء Nginx العكسيين ومسارات النشر الآلي.'}
      </p>
    </div>

    <div className={`p-8 rounded-3xl border space-y-4 card`}>
      <Globe className="w-8 h-8 text-cyan-500" />
      <h2 className="text-2xl font-bold">{lang === 'en' ? '3. Technical SEO & Conversion Optimization' : '٣. تحسين محركات البحث التقني وتحسين التحويل'}</h2>
      <p className="text-sm text-body leading-relaxed">
        {lang === 'en'
          ? 'Implementing Schema.org JSON-LD structured data, Google Tag Manager event tracking, Open Graph cards, and performance optimization to turn web traffic into active customers.'
          : 'تطبيق البيانات المنظمة Schema.org JSON-LD، وتتبع الأحداث عبر Google Tag Manager، وبطاقات Open Graph، وتحسين الأداء لتحويل زيارات الموقع إلى عملاء فعليين.'}
      </p>
    </div>

    <div className={`p-8 rounded-3xl border space-y-4 card`}>
      <Brain className="w-8 h-8 text-emerald-500" />
      <h2 className="text-2xl font-bold">{lang === 'en' ? '4. Consumer Psychology & Marketing' : '٤. سلوك المستهلك والتسويق'}</h2>
      <p className="text-sm text-body leading-relaxed">
        {lang === 'en'
          ? 'Applying behavioral psychology principles to user onboarding, decision-making funnels, Meta ad creative design, and automated WhatsApp communication workflows.'
          : 'تطبيق مبادئ علم النفس السلوكي على تهيئة المستخدم الجديد، ومسارات اتخاذ القرار، وتصميم إعلانات Meta، ومسارات التواصل الآلي على WhatsApp.'}
      </p>
    </div>
  </div>

  <section className="space-y-6" aria-labelledby="faq-heading">
    <h2 id="faq-heading" className="text-3xl font-extrabold text-center">
      {lang === 'en' ? 'Questions clients ask before starting' : 'أسئلة يسألها العملاء قبل البدء'}
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {FAQ.map((item) => (
        <div
          key={item.q.en}
          className={`p-6 rounded-2xl border card`}
        >
          <h3 className="text-lg font-bold mb-2">{lang === 'ar' ? item.q.ar : item.q.en}</h3>
          <p className={`text-sm leading-relaxed text-body`}>
            {lang === 'ar' ? item.a.ar : item.a.en}
          </p>
        </div>
      ))}
    </div>
  </section>

  <div className="text-center pt-4">
    <a {...linkProps('/contact')} className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-xl shadow-blue-600/30">
      {lang === 'en' ? 'Request Service Consultation' : 'اطلب استشارة فنية لمشروعك'}
    </a>
  </div>
  </div>
  );
}
