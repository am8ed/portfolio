import React from 'react';

export default function Insights({ lang }) {
  return (
  <div className="max-w-4xl mx-auto px-6 py-8 space-y-10">
  <div className="text-center space-y-4">
    <h1 className="text-4xl sm:text-5xl font-extrabold">{lang === 'en' ? 'Insights & Technical Articles' : 'المقالات والرؤى البرمجية'}</h1>
    <p className="text-base text-body">
      {lang === 'en'
        ? 'Crafting Digital Systems Driven by Code & Consumer Psychology.'
        : 'بناء أنظمة رقمية يقودها الكود وسلوك المستخدم.'}
    </p>
  </div>

  <div className="space-y-6">
    <article className={`p-8 rounded-3xl border space-y-3 card`}>
      <span className="text-xs font-bold c-blue">{lang === 'en' ? 'Technical Article • Web Development & Psychology' : 'مقال تقني • تطوير الويب وعلم النفس'}</span>
      <h2 className="text-2xl font-bold">{lang === 'en' ? 'Why Technical Code Must Bridge With Consumer Psychology in Modern Web Apps' : 'لماذا يجب أن يلتقي الكود التقني بسلوك المستخدم في تطبيقات الويب الحديثة'}</h2>
      <p className="text-sm text-body leading-relaxed">
        {lang === 'en'
          ? "Building software isn't just about passing unit tests or choosing database indexes. It's about designing decision-making architecture. Reducing cognitive friction at key conversion touchpoints determines whether a user abandons a form or completes a booking."
          : 'بناء البرمجيات لا يقتصر على اجتياز الاختبارات أو اختيار فهارس قاعدة البيانات، بل يتعلق بتصميم بنية اتخاذ القرار. تقليل الجهد الذهني عند نقاط التحويل الأساسية هو ما يحدد إن كان المستخدم سيترك النموذج أو يكمل الحجز.'}
      </p>
    </article>

    <article className={`p-8 rounded-3xl border space-y-3 card`}>
      <span className="text-xs font-bold c-indigo">{lang === 'en' ? 'Infrastructure • Cloud Sysadmin' : 'البنية التحتية • إدارة الخوادم السحابية'}</span>
      <h2 className="text-2xl font-bold">{lang === 'en' ? 'Hardening Linux VPS Compute Nodes on GCP for High Uptime' : 'تأمين خوادم Linux الافتراضية على GCP لضمان استمرارية عالية'}</h2>
      <p className="text-sm text-body leading-relaxed">
        {lang === 'en'
          ? 'How the servers are kept up: key-only SSH authentication, Docker containerization, custom firewall rules and shell-based monitoring on the cloud virtual machines that host the work.'
          : 'كيف تُدار الخوادم: مصادقة SSH بالمفتاح فقط، وحاويات Docker، وقواعد جدار حماية مخصصة، ومراقبة بالسكربتات على الخوادم السحابية الافتراضية التي تستضيف الشغل.'}
      </p>
    </article>
  </div>
  </div>
  );
}
