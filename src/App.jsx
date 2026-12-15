import React, { useState, useEffect } from 'react';
import { FAQ, CASE_FAQ, metaFor, ROUTES } from './seo.js';
import {
  Sun,
  Moon,
  Mail,
  FileText,
  Server,
  Code,
  Globe,
  Check,
  Copy,
  ChevronRight,
  Menu,
  X,
  Briefcase,
  GraduationCap,
  Sparkles,
  ArrowUp,
  Database,
  MessageSquare,
  Search,
  Send,
  Brain,
  Languages,
  ArrowRight
} from 'lucide-react';

// Client inquiries go to this inbox. The page never sends anything itself:
// it opens a mail draft the visitor sends from their own mail app.
const CONTACT_EMAIL = 'amgd.sayed@gmail.com';
// Set VITE_FORMSPREE_ENDPOINT (e.g. https://formspree.io/f/xxxxxxxx) in the
// Vercel project env; without it the form degrades to a mail-app draft.
const FORM_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xeakkdgk';

// Umami is loaded deferred in index.html; every call is optional so a blocked
// or slow analytics script can never break an interaction.
const track = (name, data) => {
  if (typeof window === 'undefined') return;
  try {
    window.umami?.track(name, data);
  } catch {
    /* analytics must never throw into the UI */
  }
};
const WHATSAPP_NUMBER = '201102033165';
const WHATSAPP_TEXT = {
  en: 'Hi Amged, I want to build a web product and would like to know the steps and the cost.',
  ar: 'مهتم أعمل موقع أو منصة، عايز أعرف الخطوات والتكلفة'
};
const whatsappLink = (lang) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lang === 'ar' ? WHATSAPP_TEXT.ar : WHATSAPP_TEXT.en)}`;

const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const GithubIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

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

function App({ initialPath, initialLang } = {}) {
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
    // Announce the new page instead of leaving focus on the old link.
    requestAnimationFrame(() => document.getElementById('main-content')?.focus({ preventScroll: true }));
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

  // Visible Q&A and related links on each case study: the answers answer engines
  // can lift, and the internal links that tie the case studies to the rest of the site.
  const caseStudyExtras = (path) => {
    const faq = CASE_FAQ[path] || [];
    const related = [
      { path: '/projects/3atlan', en: '3atlan roadside assistance', ar: 'عطلان للمساعدة على الطريق' },
      { path: '/projects/wa-sender', en: 'WA-Sender WhatsApp automation', ar: 'WA-Sender لأتمتة الواتساب' },
      { path: '/projects/shamtours', en: 'Sham Tours booking platform', ar: 'شام تورز لمنصات الحجز' }
    ].filter((r) => r.path !== path);
    return (
      <div className="space-y-8">
        {faq.length > 0 && (
          <section className={`p-8 rounded-3xl border space-y-6 panel`}>
            <h2 className="text-2xl font-bold">{lang === 'en' ? 'Common questions' : 'أسئلة شائعة'}</h2>
            <dl className="space-y-5">
              {faq.map((item) => (
                <div key={item.q.en} className="space-y-2">
                  <dt className="font-bold text-sm">{item.q[lang] || item.q.en}</dt>
                  <dd className={`text-sm leading-relaxed text-body`}>{item.a[lang] || item.a.en}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="text-lg font-bold">{lang === 'en' ? 'Related work and services' : 'أعمال وخدمات مرتبطة'}</h2>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            {related.map((r) => (
              <a key={r.path} {...linkProps(r.path)} className="px-4 py-2 rounded-xl chip chip-blue font-semibold">
                {lang === 'en' ? r.en : r.ar}
              </a>
            ))}
            <a {...linkProps('/services')} className="px-4 py-2 rounded-xl chip chip-blue font-semibold">
              {lang === 'en' ? 'Services' : 'الخدمات'}
            </a>
            <a {...linkProps('/projects')} className="px-4 py-2 rounded-xl chip chip-blue font-semibold">
              {lang === 'en' ? 'All projects' : 'كل المشاريع'}
            </a>
            <a {...linkProps('/contact')} className="px-4 py-2 rounded-xl chip chip-blue font-semibold">
              {lang === 'en' ? 'Start a project' : 'ابدأ مشروعاً'}
            </a>
          </div>
        </section>
      </div>
    );
  };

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

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', company: '' });
  const [formError, setFormError] = useState('');
  const [formStatus, setFormStatus] = useState('idle'); // idle | sending | sent | error
  const [draftLink, setDraftLink] = useState('');

  const buildMailto = (d) => {
    const subject = d.subject || 'Project inquiry from am8ed.site';
    const body = `${d.message}\n\n—\n${d.name}\n${d.email}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('amgd.sayed@gmail.com').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
    track('email-copy');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.name || !formData.email || !formData.message) {
      setFormError(lang === 'en' ? 'Add your name, your email and a line about the project first.' : 'اكتب اسمك وبريدك وسطر عن المشروع الأول.');
      setFormStatus('error');
      return;
    }

    // Honeypot: bots fill every field, people never see this one.
    if (formData.company) return;

    // No endpoint configured (local dev, or before Formspree is wired up):
    // fall back to the mail-app draft so the button never dead-ends.
    if (!FORM_ENDPOINT) {
      const link = buildMailto(formData);
      setDraftLink(link);
      setFormStatus('idle');
      window.location.href = link;
      return;
    }

    setFormStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Project inquiry from am8ed.site',
          message: formData.message,
          _subject: `am8ed.site — ${formData.subject || 'project inquiry'}`
        })
      });

      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);

      setFormStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '', company: '' });
      track('contact-submit', { language: lang });
    } catch {
      setFormStatus('error');
      setDraftLink(buildMailto(formData));
      setFormError(lang === 'en'
        ? 'The form could not send. Use the email draft or WhatsApp below — both reach me directly.'
        : 'الفورم ماقدرش يبعت. استخدم مسودة البريد أو الواتساب تحت — الاتنين بيوصلوني على طول.');
    }
  };

  const projects = [
    {
      id: 'dealers-state',
      title: lang === 'en' ? 'Dealers State — Real Estate Marketplace' : 'ديلرز ستيت — منصة عقارية',
      category: 'web',
      description: lang === 'en'
        ? 'Real-estate marketplace for Egypt in Arabic, English and German: developer and project pages with live prices, consultation requests, and a public API.'
        : 'منصة عقارات لمصر بثلاث لغات: عربي وإنجليزي وألماني. صفحات المطورين والمشاريع بأسعار محدثة، وطلبات استشارة، وواجهة API عامة.',
      tags: ['AR / EN / DE', 'PostgreSQL', 'Public API', 'Live Pricing'],
      icon: <Globe className="w-6 h-6 c-blue" />,
      featured: true,
      link: 'https://dealersstate.com'
    },
    {
      id: 'shamtours',
      slug: '/projects/shamtours',
      title: lang === 'en' ? 'Sham Tours Travel & Umrah Platform' : 'منصة شام تورز للسياحة ورحلات العمرة',
      category: 'web',
      description: lang === 'en'
        ? 'Modern React 19 & TailwindCSS travel booking web application. Features custom trip planning, interactive Umrah package schedules, visa application forms, and floating WhatsApp client desk.'
        : 'منصة ويب حديثة بـ React 19 و TailwindCSS لحجز الرحلات السياحية وبرامج العمرة، وتخصيص الجولات وحجز التأشيرات والتواصل المباشر عبر الواتساب.',
      tags: ['React 19', 'TailwindCSS v4', 'Framer Motion', 'Trip Planner', 'Responsive UI'],
      icon: <Globe className="w-6 h-6 c-cyan" />,
      featured: true,
      github: 'https://github.com/am8ed/shamtours',
      link: 'https://shamtours.am8ed.site'
    },
    {
      id: '3atlan',
      slug: '/projects/3atlan',
      title: lang === 'en' ? '3atlan Roadside Assistance Platform' : 'منصة عطلان لخدمات الإنقاذ والمساعدة على الطريق',
      category: 'web',
      description: lang === 'en'
        ? 'Comprehensive React & Firebase web application for real-time roadside assistance, geolocation mapping, and emergency driver support.'
        : 'منصة ويب متكاملة بـ React و Firebase لتقديم خدمات المساعدة والإنقاذ على الطريق، مع الخرائط التفاعلية وتتبع الموقع.',
      tags: ['React.js', 'Firebase', 'Leaflet Maps', 'Real-time API', 'PWA'],
      icon: <Globe className="w-6 h-6 c-amber" />,
      featured: true,
      link: 'https://3atlan.am8ed.site'
    },
    {
      id: 'wa-sender',
      slug: '/projects/wa-sender',
      title: lang === 'en' ? 'WhatsApp Automation & Bulk Sender' : 'أداة الإرسال التلقائي للواتساب',
      category: 'web',
      description: lang === 'en'
        ? 'Automated WhatsApp messaging & dispatch tool engineered in TypeScript. Features batch message dispatching, media attachments, and automated client notification workflows.'
        : 'أداة أتمتة إرسال رسائل الواتساب الجماعية مبنية بـ TypeScript. تتميز بمعالجة الدفعات المباشرة وإرفاق الوسائط وإرسال الإشعارات التلقائية للعملاء.',
      tags: ['TypeScript', 'Node.js', 'WhatsApp API', 'Automation', 'Prisma'],
      icon: <MessageSquare className="w-6 h-6 c-emerald" />,
      featured: true,
      github: 'https://github.com/am8ed/wa-sender',
      link: 'https://wa-sender.am8ed.site'
    },
    {
      id: 'phonescanner',
      title: lang === 'en' ? 'Phone Scanner & OSINT Intelligence' : 'أداة فحص الأرقام والاستخبارات المفتوحة OSINT',
      category: 'marketing',
      description: lang === 'en'
        ? 'Automated Python intelligence tool for phone number validation, carrier lookup, and OSINT reconnaissance across open-source databases.'
        : 'أداة استخبارات رقمية بلغة Python للتحقق من أرقام الهواتف وفحص مزودي الخدمة وتتبع البيانات المفتوحة عبر قواعد البيانات العامة.',
      tags: ['Python', 'OSINT', 'Security Audit', 'Automation'],
      icon: <Search className="w-6 h-6 c-amber" />,
      featured: true,
      github: 'https://github.com/am8ed/phonescanner'
    },
    {
      id: 'fursatsafar',
      title: lang === 'en' ? 'Fursat Safar Travel Platform' : 'منصة فرصة سفر للسياحة والرحلات',
      category: 'web',
      description: lang === 'en'
        ? 'Architected and built the official web platform (www.fursatsafar.com) from scratch. Engineered React frontend interfaces connected to a Node.js REST API with integrated lead generation flow.'
        : 'تصميم وبناء المنصة الرسمية لفرصة سفر (www.fursatsafar.com). واجهات React متكاملة مع REST API بـ Node.js ونظام تحويل العملاء وحجز الرحلات.',
      tags: ['React.js', 'Node.js', 'Tailwind CSS', 'Lead Gen API'],
      icon: <Globe className="w-6 h-6 c-cyan" />,
      featured: true,
      link: 'https://www.fursatsafar.com'
    },
    {
      id: 'erp',
      title: lang === 'en' ? 'ERP System Architecture' : 'معمارية نظام إدارة المؤسسات ERP',
      category: 'infra',
      description: lang === 'en'
        ? 'Designed a multi-tiered backend architecture for an enterprise ERP system. Configured high-performance database schemas and containerized the end-to-end environment.'
        : 'تصميم معمارية برمجية خلفية متعددة الطبقات لنظام ERP مؤسسي، مع تهيئة قواعد بيانات PostgreSQL وحزم Docker الحاوية.',
      tags: ['Python', 'PostgreSQL', 'Docker', 'REST API'],
      icon: <Database className="w-6 h-6 c-blue" />,
      featured: true,
    },
    {
      id: 'cloudvps',
      title: lang === 'en' ? 'Cloud VPS & Remote ADB Streaming' : 'إدارة الخوادم السحابية وبث أجهزة أندرويد',
      category: 'infra',
      description: lang === 'en'
        ? 'Provisioned and hardened Linux virtual private servers on GCP Compute Engine. Established encrypted SSH tunnels to stream and control Android environments using ADB and scrcpy.'
        : 'تهيئة وحماية خوادم Linux VPS على GCP Compute Engine، وإنشاء أنفاق SSH مشفرة للتحكم في أجهزة الأندرويد عن بُعد عبر ADB و scrcpy.',
      tags: ['GCP Compute Engine', 'Linux/Ubuntu', 'SSH Tunnels', 'ADB', 'scrcpy'],
      icon: <Server className="w-6 h-6 c-indigo" />,
      featured: true,
    }
  ];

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
        
        {/* ROUTE 1: HOME PAGE (/) */}
        {currentPath === '/' && (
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
        )}

        {/* ROUTE 2: ABOUT PAGE (/about) */}
        {currentPath === '/about' && (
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
        )}

        {/* ROUTE 3: PROJECTS PAGE (/projects) */}
        {currentPath === '/projects' && (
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
        )}

        {/* ROUTE 4: 3ATLAN DEEP CASE STUDY (/projects/3atlan) */}
        {currentPath === '/projects/3atlan' && (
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
        )}

        {/* ROUTE 5: WA-SENDER DEEP CASE STUDY (/projects/wa-sender) */}
        {currentPath === '/projects/wa-sender' && (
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
        )}

        {/* ROUTE 6: SHAM TOURS DEEP CASE STUDY (/projects/shamtours) */}
        {currentPath === '/projects/shamtours' && (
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
        )}

        {/* ROUTE 7: SERVICES & WEB-DEVELOPMENT (/services, /web-development, /digital-marketing) */}
        {(currentPath === '/services' || currentPath === '/web-development' || currentPath === '/digital-marketing') && (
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
        )}

        {/* ROUTE 8: INSIGHTS (/insights) */}
        {currentPath === '/insights' && (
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
        )}

        {/* ROUTE 9: CONTACT (/contact) */}
        {currentPath === '/contact' && (
          <div className="max-w-4xl mx-auto px-6 py-8 space-y-10">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-extrabold">{lang === 'en' ? 'Get In Touch' : 'تواصل مع أمجد سيد'}</h1>
              <p className="text-base text-body">
                {lang === 'en'
                  ? 'Have a web development, cloud infrastructure, or digital marketing project? Reach out directly.'
                  : 'هل لديك مشروع برمجي، استشارة خوادم سحابية، أو تسويق رقمي؟ تواصل معي مباشرة.'}
              </p>
            </div>

            <div className={`p-8 sm:p-12 rounded-3xl border space-y-6 panel`}>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1.5">{lang === 'en' ? 'Full Name' : 'الاسم الكامل'}</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Amged Sayed"
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1.5">{lang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted mb-1.5">{lang === 'en' ? 'Subject' : 'الموضوع'}</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Web Development Project Inquiry"
                    className="field"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted mb-1.5">{lang === 'en' ? 'Message' : 'الرسالة'}</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project goals..."
                    className="field"
                  />
                </div>

                {/* Honeypot: invisible to people, filled in by bots */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Company
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-xl shadow-blue-600/30 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {formStatus === 'sending'
                      ? (lang === 'en' ? 'Sending…' : 'بيتبعت…')
                      : FORM_ENDPOINT
                        ? (lang === 'en' ? 'Send message' : 'ابعت الرسالة')
                        : (lang === 'en' ? 'Open email draft' : 'افتح مسودة البريد')}
                  </span>
                </button>
              </form>

              <div role="status" aria-live="polite">
                {formStatus === 'sent' && (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-sm space-y-1">
                    <p className="font-bold text-strong">{lang === 'en' ? 'Message sent.' : 'رسالتك اتبعتت.'}</p>
                    <p className="text-body">
                      {lang === 'en'
                        ? 'I reply from amgd.sayed@gmail.com — check that inbox (and spam, the first time).'
                        : 'هرد عليك من amgd.sayed@gmail.com — بص في الإنبوكس (وفي السبام أول مرة).'}
                    </p>
                  </div>
                )}

                {formStatus === 'error' && formError && (
                  <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-sm space-y-2">
                    <p className="font-bold c-red">{formError}</p>
                    {draftLink && (
                      <a href={draftLink} className="link font-bold">{CONTACT_EMAIL}</a>
                    )}
                  </div>
                )}
              </div>

              <p className="text-xs text-muted">
                {lang === 'en'
                  ? 'Your name, email and message go to my inbox (via Formspree) and nowhere else: no newsletter, no sharing.'
                  : 'اسمك وبريدك ورسالتك بيروحوا لإنبوكسي (عن طريق Formspree) وبس: مفيش قوائم بريدية ولا مشاركة.'}
              </p>
            </div>

            <div className={`p-6 sm:p-8 rounded-3xl border text-center space-y-4 panel-emerald`}>
              <h2 className={`text-lg font-bold text-strong`}>
                {lang === 'en' ? 'Faster: message me on WhatsApp' : 'أسرع: كلمني على واتساب'}
              </h2>
              <p className={`text-sm text-body`}>
                {lang === 'en'
                  ? 'WhatsApp reaches me directly and gets the fastest reply. The form above also lands in my inbox.'
                  : 'الواتساب بيوصلني على طول وردّه أسرع. الفورم اللي فوق كمان بيوصل لإنبوكسي.'}
              </p>
              <a
                href={whatsappLink(lang)}
                target="_blank"
                rel="noreferrer"
                onClick={() => track('whatsapp-click', { placement: 'contact', language: lang })}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl btn-whatsapp font-bold transition shadow-xl shadow-emerald-900/20"
              >
                <MessageSquare className="w-5 h-5" />
                <span>{lang === 'en' ? 'WhatsApp +20 11 02033165' : 'واتساب +20 11 02033165'}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
              <a href="mailto:amgd.sayed@gmail.com" className={`p-6 rounded-2xl border transition mini-card`}>
                <Mail className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <span className="text-xs font-bold block text-muted">Email</span>
                <span className={`text-sm font-bold text-strong`}>amgd.sayed@gmail.com</span>
              </a>

              <a href="https://github.com/am8ed" target="_blank" rel="noreferrer" className={`p-6 rounded-2xl border transition mini-card`}>
                <GithubIcon className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <span className="text-xs font-bold block text-muted">GitHub</span>
                <span className={`text-sm font-bold text-strong`}>github.com/am8ed</span>
              </a>
            </div>
          </div>
        )}


        {/* ROUTE 10: 404 — every path the site does not actually serve */}
        {!KNOWN_PATHS.has(currentPath) && (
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
        )}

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