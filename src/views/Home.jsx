import React from 'react';
import { ArrowRight, Briefcase, Check, ChevronRight, Code, Copy, FileText, Globe, GraduationCap, Server } from 'lucide-react';
export default function Home({ lang, linkProps, projects, copiedEmail, handleCopyEmail }) {
  return (
  <div>
  {/* Hero Section */}
  <section className="relative py-16 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
  
    {/* Profile Avatar Frame */}
    <a className="relative mb-8 group cursor-pointer block" {...linkProps('/about')}>
      <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600 blur-lg opacity-75 group-hover:opacity-100 transition duration-500 group-hover:scale-105 animate-pulse" />
      <div className={`relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1.5 border-2 border-cyan-400/50 shadow-2xl shadow-blue-500/30 avatar-ring`}>
        <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-blue-900/40 to-gray-900">
          <picture>
            <source srcSet="/amged-sayed-opt.webp" type="image/webp" />
            <img
              src="/amged-sayed-opt.webp"
              alt="Amged Sayed - Full-Stack Developer & Digital Marketing Expert in Egypt"
              width="176"
              height="176"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-top transform group-hover:scale-105 transition duration-500 drop-shadow-md"
            />
          </picture>
        </div>
      </div>
      <span className="absolute bottom-2 right-3 flex h-5 w-5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-5 w-5 bg-emerald-500 border-2 border-gray-950" title="Available for remote work worldwide"></span>
      </span>
    </a>

    {/* Status Badge */}
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8 border backdrop-blur-md badge-blue`}>
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      <span>{lang === 'en' ? 'Available for remote projects' : 'متاح لمشاريع عن بُعد'}</span>
    </div>

    {/* Core Positioning Headline */}
    <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl leading-tight">
      {lang === 'en' ? (
        <>
          I build the web products your business{' '}
          <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            runs on.
          </span>
        </>
      ) : (
        <>
          ببني المنتجات اللي{' '}
          <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            شغلك بيعتمد عليها.
          </span>
        </>
      )}
    </h1>

    {/* Subtitle */}
    <p className={`text-lg sm:text-xl max-w-3xl mb-10 leading-relaxed text-body`}>
      {lang === 'en'
        ? 'I build booking platforms, client portals and WhatsApp workflows: React and Next.js on the front, Node and PostgreSQL behind, deployed on Linux servers. The work runs in Arabic, English and German, including a real-estate marketplace live on that stack.'
        : 'أبني منصات حجز وبوابات عملاء ومسارات عمل على الواتساب: React وNext.js في الواجهة، وNode وPostgreSQL في الخلف، ومنشورة على خوادم Linux. أعمالي تعمل بالعربية والإنجليزية والألمانية، من بينها منصة عقارات مباشرة على نفس التقنيات.'}
    </p>

    {/* CTAs */}
    <div className="flex flex-wrap justify-center gap-4 mb-16">
      <a
        {...linkProps('/projects')}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-7 py-3.5 rounded-xl font-bold transition shadow-xl shadow-blue-600/30 hover:scale-105"
      >
        <Briefcase className="w-5 h-5" />
        {lang === 'en' ? 'Explore Portfolio Projects' : 'استكشف المشاريع والأعمال'}
      </a>
      <a
        href="/CV.pdf"
        download="Amged_Sayed_CV.pdf"
        onClick={() => track('cv-download', { language: lang })}
        className={`flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold border transition shadow-sm hover:scale-105 btn-soft`}
      >
        <FileText className="w-5 h-5 text-blue-500" />
        {lang === 'en' ? 'Download Resume' : 'تحميل السيرة الذاتية'}
      </a>
      <button
        onClick={handleCopyEmail}
        className={`flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold border transition btn-soft`}
      >
        {copiedEmail ? <Check className="w-5 h-5 c-emerald" /> : <Copy className="w-5 h-5 text-muted" />}
        <span>{copiedEmail ? (lang === 'en' ? 'Copied!' : 'تم النسخ!') : (lang === 'en' ? 'Copy Email' : 'نسخ البريد')}</span>
      </button>
    </div>

    {/* Quick Highlights Grid */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl text-left rtl:text-right">
      <a {...linkProps('/web-development')} className={`block p-5 rounded-2xl border transition-all cursor-pointer card card-hover`}>
        <Code className="w-7 h-7 text-blue-500 mb-3" />
        <div className="font-bold text-base mb-1">{lang === 'en' ? 'Full-Stack Dev' : 'تطوير الفول ستاك'}</div>
        <p className={`text-xs text-body`}>React, Node.js, PostgreSQL</p>
      </a>

      <a {...linkProps('/web-development')} className={`block p-5 rounded-2xl border transition-all cursor-pointer card card-hover`}>
        <Server className="w-7 h-7 text-indigo-500 mb-3" />
        <div className="font-bold text-base mb-1">{lang === 'en' ? 'Cloud & Infrastructure' : 'السيرفرات والسحابية'}</div>
        <p className={`text-xs text-body`}>GCP, Docker, Linux Sysadmin</p>
      </a>

      <a {...linkProps('/digital-marketing')} className={`block p-5 rounded-2xl border transition-all cursor-pointer card card-hover`}>
        <Globe className="w-7 h-7 text-cyan-500 mb-3" />
        <div className="font-bold text-base mb-1">{lang === 'en' ? 'Digital Marketing' : 'التسويق الرقمي'}</div>
        <p className={`text-xs text-body`}>SEO, Meta Ads, Growth Strategy</p>
      </a>

      <a {...linkProps('/about')} className={`block p-5 rounded-2xl border transition-all cursor-pointer card card-hover`}>
        <GraduationCap className="w-7 h-7 text-emerald-500 mb-3" />
        <div className="font-bold text-base mb-1">{lang === 'en' ? 'Psychology B.A.' : 'بكالوريوس علم النفس'}</div>
        <p className={`text-xs text-body`}>User Behavior & CRO</p>
      </a>
    </div>

  </section>

  {/* Featured Projects Grid */}
  <section className="py-16 px-6 max-w-7xl mx-auto">
    <div className="flex justify-between items-end mb-12">
      <div>
        <h2 className="text-3xl font-extrabold">{lang === 'en' ? 'Featured Case Studies & Software' : 'أبرز المشاريع والتطبيقات المنفذة'}</h2>
        <p className={`text-sm mt-2 text-muted`}>{lang === 'en' ? 'Real-world digital systems engineered by Amged Sayed.' : 'أنظمة برمجية وتطبيقات حقيقية تم بناؤها وتطويرها بواسطة أمجد سيد.'}</p>
      </div>
      <a {...linkProps('/projects')} className="hidden sm:flex items-center gap-2 c-blue hover:brightness-125 font-bold text-sm">
        <span>{lang === 'en' ? 'View All Projects' : 'جميع المشاريع'}</span>
        <ChevronRight className="w-4 h-4 rtl:rotate-180" />
      </a>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {projects.slice(0, 3).map(project => (
        <div
          key={project.id}
          className="p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 card card-hover"
        >
          <div>
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 rounded-2xl bg-blue-600/10 shrink-0">
                {project.icon}
              </div>
              {project.slug && (
                <a {...linkProps(project.slug)} className="text-xs font-bold c-blue hover:brightness-125 flex items-center gap-1">
                  <span>{lang === 'en' ? 'Read Case Study' : 'اقرأ الدراسة'}</span>
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </a>
              )}
            </div>

            <h3 className="text-xl font-bold mb-3">{project.title}</h3>
            <p className={`text-sm leading-relaxed mb-6 text-body`}>
              {project.description}
            </p>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 pt-4 border-t divider mb-4">
              {project.tags.map(tag => (
                <span key={tag} className={`px-2.5 py-1 rounded-lg text-xs font-semibold chip chip-blue`}>
                  {tag}
                </span>
              ))}
            </div>
            {project.slug && (
              <a {...linkProps(project.slug)} className="w-full py-2.5 rounded-xl bg-blue-600/10 hover:bg-blue-600 hover:text-white c-blue font-bold text-xs transition flex items-center justify-center gap-1.5">
                <span>{lang === 'en' ? 'Explore Full Architecture' : 'استعرض المعمارية التفصيلية'}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  </section>
  </div>
  );
}
