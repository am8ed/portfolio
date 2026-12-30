import React from 'react';
import { Database, Globe, MessageSquare, Search, Server } from 'lucide-react';

// One list, used by the home page, the projects page and the WebMCP tools.
export function projectsFor(lang) {
  return [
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
}
