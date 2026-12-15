import React from 'react';
import { ChevronRight } from 'lucide-react';
import { GithubIcon } from '../components/icons.jsx';

export default function ProjectsIndex({ lang, linkProps, projects }) {
  return (
  <div className="max-w-7xl mx-auto px-6 py-8 space-y-12">
  <div className="text-center max-w-3xl mx-auto space-y-4">
    <h1 className="text-4xl sm:text-5xl font-extrabold">{lang === 'en' ? 'Featured Software Projects & Repositories' : 'جميع المشاريع البرمجية والتطبيقات'}</h1>
    <p className={`text-base text-body`}>
      {lang === 'en'
        ? 'Explore detailed case studies and repositories built by Amged Sayed.'
        : 'استكشف الدراسات التفصيلية والأكواد البرمجية التي طورها أمجد سيد.'}
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {projects.map(project => (
      <div key={project.id} className={`p-8 rounded-3xl border flex flex-col justify-between card`}>
        <div>
          <div className="p-3 rounded-2xl bg-blue-600/10 shrink-0 w-fit mb-6">
            {project.icon}
          </div>
          <h3 className="text-xl font-bold mb-3">{project.title}</h3>
          <p className={`text-sm leading-relaxed mb-6 text-body`}>
            {project.description}
          </p>
        </div>
        <div>
          <div className="flex flex-wrap gap-2 pt-4 border-t divider mb-4">
            {project.tags.map(t => (
              <span key={t} className={`px-2.5 py-1 rounded-lg text-xs font-semibold chip chip-blue`}>
                {t}
              </span>
            ))}
          </div>
          {project.slug ? (
            <a {...linkProps(project.slug)} className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center gap-1">
              <span>{lang === 'en' ? 'View Full Case Study Page' : 'استعرض دراسة الحالة كاملة'}</span>
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </a>
          ) : (
            project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="w-full py-2.5 rounded-xl btn-soft font-bold text-xs flex items-center justify-center gap-1">
                <GithubIcon className="w-4 h-4" />
                <span>{lang === 'en' ? 'View Source Repository' : 'عرض السورس كود'}</span>
              </a>
            )
          )}
        </div>
      </div>
    ))}
  </div>
  </div>
  );
}
