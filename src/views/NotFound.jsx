import React from 'react';

export default function NotFound({ lang, linkProps }) {
  return (
  <div className="max-w-3xl mx-auto px-6 py-16 text-center space-y-6">
  <p className="text-7xl font-extrabold c-blue">404</p>
  <h1 className="text-3xl sm:text-4xl font-extrabold">
    {lang === 'en' ? 'This page does not exist' : 'الصفحة غير موجودة'}
  </h1>
  <p className="text-base text-body max-w-xl mx-auto">
    {lang === 'en'
      ? 'The address may have changed, or the link was mistyped. These pages are the ones that exist:'
      : 'العنوان ممكن يكون اتغيّر، أو اللينك اتكتب غلط. الصفحات الموجودة هي:'}
  </p>
  <div className="flex flex-wrap justify-center gap-3 text-sm font-semibold">
    <a {...linkProps('/')} className="px-4 py-2 rounded-xl chip chip-blue">{lang === 'en' ? 'Home' : 'الرئيسية'}</a>
    <a {...linkProps('/projects')} className="px-4 py-2 rounded-xl chip chip-blue">{lang === 'en' ? 'Projects' : 'المشاريع'}</a>
    <a {...linkProps('/services')} className="px-4 py-2 rounded-xl chip chip-blue">{lang === 'en' ? 'Services' : 'الخدمات'}</a>
    <a {...linkProps('/insights')} className="px-4 py-2 rounded-xl chip chip-blue">{lang === 'en' ? 'Insights' : 'المقالات'}</a>
    <a {...linkProps('/contact')} className="px-4 py-2 rounded-xl chip chip-blue">{lang === 'en' ? 'Contact' : 'تواصل معي'}</a>
  </div>
  </div>
  );
}
