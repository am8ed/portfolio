import React from 'react';
import { Brain, Code, Server } from 'lucide-react';

export default function About({ lang, linkProps }) {
  return (
  <div className="max-w-5xl mx-auto px-6 py-8 space-y-12">
  <div className="space-y-4 text-center max-w-3xl mx-auto">
    <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
      {lang === 'en' ? 'About Amged Sayed' : 'عن أمجد سيد'}
    </span>
    <h1 className="text-4xl sm:text-5xl font-extrabold">
      {lang === 'en' ? 'Merging Software Engineering with Consumer Psychology' : 'دمج الهندسة البرمجية مع سيكولوجية المستخدم'}
    </h1>
    <p className={`text-base leading-relaxed text-body`}>
      {lang === 'en'
        ? 'Based in Cairo, Egypt. Amged Sayed is a Senior Full-Stack Web Developer, Cloud Infrastructure Specialist, and Digital Marketer.'
        : 'مقيم في القاهرة، مصر. أمجد سيد هو مطور فول ستاك متقدم، خبير سيرفرات وبنية تحتية سحابية، ومسوق رقمي خبير.'}
    </p>
  </div>

  <div className={`p-8 sm:p-12 rounded-3xl border space-y-8 panel`}>
    <h2 className="text-2xl font-bold flex items-center gap-3">
      <Brain className="w-7 h-7 text-blue-500" />
      <span>{lang === 'en' ? 'Academic Foundation in Psychology' : 'الخلفية الأكاديمية في علم النفس'}</span>
    </h2>
    <p className={`text-base leading-relaxed text-body`}>
      {lang === 'en'
        ? 'Graduating with a degree in Psychology from Ain Shams University in Cairo, Amged Sayed approaches digital system design through human-centric cognitive frameworks. Code is not just technical instructions; it is the infrastructure that shapes how human users interact, form trust, and make purchasing decisions.'
        : 'خريج بكالوريوس علم النفس من جامعة عين شمس بالقاهرة. يتعامل أمجد سيد مع تصميم الأنظمة البرمجية عبر أطر المعرفة الإنسانية وسلوك المستخدم. الكود ليس مجرد أوامر برمجية، بل هو البنية التحتية التي توجه اتخاذ القرار والتفاعل البشري.'}
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    <div className={`p-8 rounded-3xl border card`}>
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 c-blue">
        <Code className="w-5 h-5" />
        <span>{lang === 'en' ? 'Full-Stack Development Stack' : 'تقنيات الفول ستاك'}</span>
      </h3>
      <ul className="space-y-2 text-sm text-body">
        <li>• React 19 · Vite · Tailwind CSS v4</li>
        <li>• Node.js · Express.js · TypeScript · Python</li>
        <li>• PostgreSQL · MongoDB · Redis · Prisma ORM</li>
        <li>• {lang === 'en' ? 'REST API Design, GraphQL, WebSockets' : 'تصميم REST API وGraphQL وWebSockets'}</li>
      </ul>
    </div>

    <div className={`p-8 rounded-3xl border card`}>
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 c-indigo">
        <Server className="w-5 h-5" />
        <span>{lang === 'en' ? 'Cloud & Sysadmin Engineering' : 'السيرفرات والبنية السحابية'}</span>
      </h3>
      <ul className="space-y-2 text-sm text-body">
        <li>• Google Cloud Platform (GCP Compute Engine)</li>
        <li>• {lang === 'en' ? 'Linux/Ubuntu/Debian Sysadmin & SSH Hardening' : 'إدارة خوادم Linux/Ubuntu/Debian وتأمين SSH'}</li>
        <li>• {lang === 'en' ? 'Docker Containers, Nginx Reverse Proxy' : 'حاويات Docker ووكيل Nginx العكسي'}</li>
        <li>• {lang === 'en' ? 'ADB Remote Streaming & Bash Automation' : 'بث ADB عن بُعد وأتمتة Bash'}</li>
      </ul>
    </div>
  </div>

  <div className="text-center pt-6">
    <a {...linkProps('/contact')} className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-xl shadow-blue-600/30">
      {lang === 'en' ? 'Work With Amged Sayed' : 'ابدأ مشروعك مع أمجد سيد'}
    </a>
  </div>
  </div>
  );
}
