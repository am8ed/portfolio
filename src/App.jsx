import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Languages, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { metaFor, ROUTES } from './seo.js';
import { projectsFor } from './data/projects.jsx';
import { GithubIcon, LinkedinIcon } from './components/icons.jsx';
import { CONTACT_EMAIL, track } from './lib/site.js';

// One lazily-loaded module per route: the first paint ships the chrome plus the
// view the visitor asked for, not all ten.
const Home = lazy(() => import('./views/Home.jsx'));
const About = lazy(() => import('./views/About.jsx'));
const ProjectsIndex = lazy(() => import('./views/ProjectsIndex.jsx'));
const CaseStudy3atlan = lazy(() => import('./views/CaseStudy3atlan.jsx'));
const CaseStudyWaSender = lazy(() => import('./views/CaseStudyWaSender.jsx'));
const CaseStudyShamtours = lazy(() => import('./views/CaseStudyShamtours.jsx'));
const Services = lazy(() => import('./views/Services.jsx'));
const Insights = lazy(() => import('./views/Insights.jsx'));
const Contact = lazy(() => import('./views/Contact.jsx'));
const NotFound = lazy(() => import('./views/NotFound.jsx'));

const VIEWS = {
  '/': Home,
  '/about': About,
  '/projects': ProjectsIndex,
  '/projects/3atlan': CaseStudy3atlan,
  '/projects/wa-sender': CaseStudyWaSender,
  '/projects/shamtours': CaseStudyShamtours,
  '/services': Services,
  '/web-development': Services,
  '/digital-marketing': Services,
  '/insights': Insights,
  '/contact': Contact
};

// Shown for the moment a route chunk is in flight. Deliberately quiet: the
// prerendered HTML is already on screen when this appears.
function RouteFallback() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16" aria-busy="true" aria-live="polite">
      <div className="h-8 w-64 rounded-lg bg-current opacity-10 mb-6" />
      <div className="space-y-3">
        <div className="h-4 w-full rounded bg-current opacity-10" />
        <div className="h-4 w-5/6 rounded bg-current opacity-10" />
        <div className="h-4 w-2/3 rounded bg-current opacity-10" />
      </div>
    </div>
  );
}

// Arabic pages live under /ar so each language has its own crawlable URL.
const stripLocale = (p) => {
  if (!p) return '/';
  if (p === '/ar' || p === '/ar/') return '/';
  if (p.startsWith('/ar/')) return p.slice(3);
  return p;
};
const localeOf = (p) => (p === '/ar' || p === '/ar/' || (p || '').startsWith('/ar/') ? 'ar' : 'en');

// Every path the site actually serves. Anything else renders the 404 view.
const KNOWN_PATHS = new Set(ROUTES.map((r) => r.path));

// `views` is only passed by the prerender build (src/entry-server.jsx); the
// browser uses the lazy map above.
function App({ initialPath, initialLang, views } = {}) {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return true;
    // The inline script in index.html already resolved the theme before paint;
    // read the same source of truth so React and CSS never disagree.
    if (document.documentElement.classList.contains('light')) return false;
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return !window.matchMedia('(prefers-color-scheme: light)').matches;
  });
  const [lang, setLang] = useState(
    () => initialLang || (typeof window === 'undefined' ? 'en' : localeOf(window.location.pathname))
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Path-based Client Router State
  const [currentPath, setCurrentPath] = useState(() => {
    if (initialPath) return stripLocale(initialPath);
    if (typeof window === 'undefined') return '/';
    // Handle GitHub Pages SPA redirect
    const redirect = sessionStorage.getItem('redirect');
    if (redirect) {
      sessionStorage.removeItem('redirect');
      try {
        return stripLocale(new URL(redirect).pathname);
      } catch {
        return stripLocale(window.location.pathname);
      }
    }
    return stripLocale(window.location.pathname);
  });

  const hrefFor = (path, forLang = lang) =>
    (forLang === 'ar' ? '/ar' : '') + (path === '/' ? (forLang === 'ar' ? '' : '/') : path);

  const navigate = (path) => {
    window.history.pushState({}, '', hrefFor(path));
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  // Real anchors for internal routes: crawlers and answer engines follow href,
  // while the click handler keeps the client-side transition for people.
  const linkProps = (path, forLang = lang) => ({
    href: hrefFor(path, forLang),
    onClick: (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      navigate(path);
    }
  });


  const switchLang = (next) => {
    setLang(next);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', hrefFor(currentPath, next));
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(stripLocale(window.location.pathname));
      setLang(localeOf(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Move focus into the page on every client-side navigation (screen readers
  // would otherwise stay on the old link). Skipped on first paint so the
  // browser keeps the address bar focus.
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [currentPath]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', !darkMode);
    root.classList.toggle('dark', darkMode);
    root.dataset.theme = darkMode ? 'dark' : 'light';
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', darkMode ? '#030712' : '#f8fafc');
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep the document head in step with the route and language.
  // The same tags are written statically at build time by scripts/prerender.mjs.
  useEffect(() => {
    const known = KNOWN_PATHS.has(currentPath);
    const meta = metaFor(currentPath, lang);
    document.title = known
      ? meta.title
      : (lang === 'en' ? 'Page not found | Amged Sayed' : 'الصفحة غير موجودة | أمجد سيد');

    const setTag = (selector, attrs) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement(attrs.tag || 'meta');
        if (attrs.name) el.setAttribute('name', attrs.name);
        if (attrs.property) el.setAttribute('property', attrs.property);
        if (attrs.rel) el.setAttribute('rel', attrs.rel);
        document.head.appendChild(el);
      }
      if (attrs.content !== undefined) el.setAttribute('content', attrs.content);
      if (attrs.href !== undefined) el.setAttribute('href', attrs.href);
    };

    setTag('meta[name="description"]', { name: 'description', content: meta.description });
    setTag('link[rel="canonical"]', { tag: 'link', rel: 'canonical', href: meta.canonical });
    setTag('meta[property="og:url"]', { property: 'og:url', content: meta.canonical });
    setTag('meta[property="og:title"]', { property: 'og:title', content: meta.title });
    setTag('meta[property="og:description"]', { property: 'og:description', content: meta.description });
    setTag('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
    setTag('meta[name="twitter:description"]', { name: 'twitter:description', content: meta.description });
    setTag('meta[name="robots"]', {
      name: 'robots',
      content: known ? 'index, follow, max-image-preview:large' : 'noindex, follow'
    });

    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [currentPath, lang]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
    track('email-copy');
  };

  const projects = projectsFor(lang);

  const registry = views || VIEWS;
  const View = registry[currentPath] || (views ? registry.__notFound : NotFound);

  return (
    <div className="min-h-screen transition-colors duration-300 page" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      
      <a
        href="#main-content"
        className="skip-link"
        onClick={(e) => { e.preventDefault(); document.getElementById('main-content')?.focus(); }}
      >
        {lang === 'en' ? 'Skip to content' : 'تخطَّ إلى المحتوى'}
      </a>

      {/* Background Ambient Glow Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-float-orb glow-background" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl animate-float-orb-slow glow-background" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl animate-float-orb glow-background" />
      </div>

      {/* Floating Toast Notification */}
      {copiedEmail && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl shadow-2xl transition-all duration-300 animate-bounce">
          <Check className="w-5 h-5 text-emerald-300" />
          <span className="font-medium text-sm">
            {lang === 'en' ? 'Email copied to clipboard!' : 'تم نسخ البريد الإلكتروني للحافظة!'}
          </span>
        </div>
      )}

      {/* Navigation Header */}
      <nav className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 nav-bar`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          
          {/* Logo / Brand */}
          <a {...linkProps('/')} className="flex items-center gap-2 text-xl font-extrabold tracking-tight group text-left rtl:text-right">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform font-bold text-sm">
              AS
            </span>
            <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              {lang === 'en' ? 'Amged Sayed' : 'أمجد سيد'}
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6 rtl:space-x-reverse text-sm font-semibold">
            <a {...linkProps('/')} className={`hover:text-blue-500 transition-colors ${currentPath === '/' ? 'text-blue-500 font-bold' : ''}`}>{lang === 'en' ? 'Home' : 'الرئيسية'}</a>
            <a {...linkProps('/about')} className={`hover:text-blue-500 transition-colors ${currentPath === '/about' ? 'text-blue-500 font-bold' : ''}`}>{lang === 'en' ? 'About' : 'عن المطور'}</a>
            <a {...linkProps('/projects')} className={`hover:text-blue-500 transition-colors ${currentPath.startsWith('/projects') ? 'text-blue-500 font-bold' : ''}`}>{lang === 'en' ? 'Projects' : 'المشاريع'}</a>
            <a {...linkProps('/services')} className={`hover:text-blue-500 transition-colors ${currentPath === '/services' || currentPath === '/web-development' || currentPath === '/digital-marketing' ? 'text-blue-500 font-bold' : ''}`}>{lang === 'en' ? 'Services' : 'الخدمات'}</a>
            <a {...linkProps('/insights')} className={`hover:text-blue-500 transition-colors ${currentPath === '/insights' ? 'text-blue-500 font-bold' : ''}`}>{lang === 'en' ? 'Insights' : 'المقالات'}</a>
            <a {...linkProps('/contact')} className={`hover:text-blue-500 transition-colors ${currentPath === '/contact' ? 'text-blue-500 font-bold' : ''}`}>{lang === 'en' ? 'Contact' : 'تواصل معي'}</a>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <a
              href={hrefFor(currentPath, lang === 'en' ? 'ar' : 'en')}
              hrefLang={lang === 'en' ? 'ar' : 'en'}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                switchLang(lang === 'en' ? 'ar' : 'en');
              }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all duration-300 btn-soft`}
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              <Languages className="w-4 h-4 text-blue-500" />
              <span className="lang-switch">{lang === 'en' ? 'العربية' : 'English'}</span>
            </a>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl border transition-all duration-300 btn-soft c-amber"
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={darkMode}
              title={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              {...linkProps('/contact')}
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-blue-500/20 transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              {lang === 'en' ? "Let's Talk" : 'تحدث معي'}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-muted hover:brightness-125"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden px-6 pt-4 pb-6 border-b mobile-sheet">
            <div className="flex flex-col space-y-4 font-semibold text-base">
              <a {...linkProps('/')} className="text-left rtl:text-right hover:text-blue-500">{lang === 'en' ? 'Home' : 'الرئيسية'}</a>
              <a {...linkProps('/about')} className="text-left rtl:text-right hover:text-blue-500">{lang === 'en' ? 'About' : 'عن المطور'}</a>
              <a {...linkProps('/projects')} className="text-left rtl:text-right hover:text-blue-500">{lang === 'en' ? 'Projects' : 'المشاريع'}</a>
              <a {...linkProps('/web-development')} className="text-left rtl:text-right hover:text-blue-500">{lang === 'en' ? 'Web Development' : 'تطوير الويب'}</a>
              <a {...linkProps('/digital-marketing')} className="text-left rtl:text-right hover:text-blue-500">{lang === 'en' ? 'Digital Marketing' : 'التسويق الرقمي'}</a>
              <a {...linkProps('/insights')} className="text-left rtl:text-right hover:text-blue-500">{lang === 'en' ? 'Insights & Articles' : 'المقالات والتحليلات'}</a>
              <a {...linkProps('/contact')} className="text-left rtl:text-right hover:text-blue-500">{lang === 'en' ? 'Contact' : 'تواصل معي'}</a>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content Landmark */}
      <main id="main-content" tabIndex={-1} className="relative z-10 pt-28 pb-16 focus:outline-none">
        
        {/* Every route is its own lazily-loaded module: the first paint only
            ships the chrome plus the view the visitor asked for. */}
        <Suspense fallback={<RouteFallback />}>
          <View
            path={currentPath}
            lang={lang}
            linkProps={linkProps}
            projects={projects}
            copiedEmail={copiedEmail}
            handleCopyEmail={handleCopyEmail}
          />
        </Suspense>
      </main>

      {/* Footer Landmark */}
      <footer className={`py-12 px-6 border-t footer-bar`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-sm font-bold">
            <span>{lang === 'en' ? `© ${new Date().getFullYear()} Amged Sayed. All rights reserved.` : `© ${new Date().getFullYear()} أمجد سيد. جميع الحقوق محفوظة.`}</span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold">
            <a {...linkProps('/')} className="hover:text-blue-500">{lang === 'en' ? 'Home' : 'الرئيسية'}</a>
            <a {...linkProps('/about')} className="hover:text-blue-500">{lang === 'en' ? 'About' : 'عن المطور'}</a>
            <a {...linkProps('/projects')} className="hover:text-blue-500">{lang === 'en' ? 'Projects' : 'المشاريع'}</a>
            <a {...linkProps('/services')} className="hover:text-blue-500">{lang === 'en' ? 'Services' : 'الخدمات'}</a>
            <a {...linkProps('/web-development')} className="hover:text-blue-500">{lang === 'en' ? 'Web Development' : 'تطوير الويب'}</a>
            <a {...linkProps('/digital-marketing')} className="hover:text-blue-500">{lang === 'en' ? 'Digital Marketing' : 'التسويق الرقمي'}</a>
            <a {...linkProps('/insights')} className="hover:text-blue-500">{lang === 'en' ? 'Insights' : 'المقالات'}</a>
            <a {...linkProps('/contact')} className="hover:text-blue-500">{lang === 'en' ? 'Contact' : 'تواصل معي'}</a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/am8ed"
              target="_blank"
              rel="noreferrer"
              aria-label="Amged Sayed GitHub Profile"
              className="social-link transition"
            >
              <GithubIcon className="w-5 h-5" />
              <span className="sr-only">{lang === 'en' ? 'Amged Sayed GitHub Profile' : 'حساب أمجد سيد على GitHub'}</span>
            </a>
            <a
              href="https://linkedin.com/in/amged-sayed"
              target="_blank"
              rel="noreferrer"
              aria-label="Amged Sayed LinkedIn Profile"
              className="social-link transition"
            >
              <LinkedinIcon className="w-5 h-5" />
              <span className="sr-only">{lang === 'en' ? 'Amged Sayed LinkedIn Profile' : 'حساب أمجد سيد على LinkedIn'}</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Scroll To Top Button */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-40 p-3 bg-blue-600 text-white rounded-full shadow-2xl hover:bg-blue-500 transition hover:scale-110"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}

export default App;