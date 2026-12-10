// Single source of truth for search / answer-engine metadata.
// Used twice: by the prerender script (static HTML for crawlers) and by App.jsx
// (updates the same tags when the visitor navigates client-side).

export const SITE = {
  url: 'https://am8ed.site',
  name: 'Amged Sayed',
  email: 'amgd.sayed@gmail.com',
  github: 'https://github.com/am8ed',
  linkedin: 'https://linkedin.com/in/amged-sayed',
  image: 'https://am8ed.site/og-amged-sayed.png',
  imageWidth: 1200,
  imageHeight: 630
};

export const PROJECTS = [
  {
    name: 'Dealers State — Real Estate Marketplace',
    url: 'https://dealersstate.com',
    description:
      'Real-estate marketplace for Egypt in Arabic, English and German: developer and project pages with live prices, consultation requests and a public API.'
  },
  {
    name: 'Sham Tours Travel & Umrah Platform',
    url: 'https://shamtours.am8ed.site',
    description:
      'React 19 and TailwindCSS travel booking platform with trip planning, Umrah package schedules, visa application forms and a WhatsApp contact desk.'
  },
  {
    name: '3atlan Roadside Assistance Platform',
    url: 'https://3atlan.am8ed.site',
    description:
      'React and Firebase web app for real-time roadside assistance, geolocation mapping and driver support.'
  },
  {
    name: 'WA-Sender WhatsApp Automation',
    url: 'https://wa-sender.am8ed.site',
    description:
      'React 19 and TypeScript tool for WhatsApp message automation and delivery tracking.'
  }
];

export const FAQ = [
  {
    q: {
      en: 'What does Amged Sayed do?',
      ar: 'ما الذي يعمله أمجد سيد؟'
    },
    a: {
      en: 'He builds web products: booking platforms, client portals and WhatsApp workflows, together with the Linux and cloud servers they run on. He also does technical SEO and Meta ads.',
      ar: 'يبني منتجات ويب: منصات حجز وبوابات عملاء ومسارات عمل على الواتساب، مع خوادم Linux والسحابة التي تعمل عليها، بالإضافة إلى تحسين محركات البحث التقني وإعلانات ميتا.'
    }
  },
  {
    q: {
      en: 'Which technologies does he work with?',
      ar: 'بأي تقنيات يعمل؟'
    },
    a: {
      en: 'React and Next.js on the front end, Node.js and PostgreSQL on the back end, deployed on Linux servers and Google Cloud with Docker and Nginx.',
      ar: 'React وNext.js في الواجهة، وNode.js وPostgreSQL في الخلف، ومنشورة على خوادم Linux وGoogle Cloud باستخدام Docker وNginx.'
    }
  },
  {
    q: {
      en: 'Does he work with clients outside Egypt?',
      ar: 'هل يعمل مع عملاء خارج مصر؟'
    },
    a: {
      en: 'Yes. The site lists him as available for remote projects, and the work runs in Arabic, English and German.',
      ar: 'نعم. الموقع يذكر أنه متاح لمشاريع عن بُعد، والعمل يجري بالعربية والإنجليزية والألمانية.'
    }
  },
  {
    q: {
      en: 'Which languages can he work in?',
      ar: 'بأي لغات يستطيع العمل؟'
    },
    a: {
      en: 'Arabic, English and German. Dealers State, a real-estate marketplace for Egypt, runs in all three.',
      ar: 'العربية والإنجليزية والألمانية. منصة ديلرز ستيت العقارية لمصر تعمل بالثلاث لغات.'
    }
  },
  {
    q: {
      en: 'How do you start a project with him?',
      ar: 'كيف تبدأ مشروعاً معه؟'
    },
    a: {
      en: 'Send a short brief to amgd.sayed@gmail.com. The contact page form opens a draft in your mail app addressed to that inbox.',
      ar: 'أرسل وصفاً قصيراً للمشروع إلى amgd.sayed@gmail.com. نموذج صفحة التواصل يفتح مسودة في تطبيق البريد موجّهة إلى هذا العنوان.'
    }
  },
  {
    q: {
      en: 'What is Dealers State?',
      ar: 'ما هي منصة ديلرز ستيت؟'
    },
    a: {
      en: 'A real-estate marketplace for Egypt in Arabic, English and German, with developer and project pages, live prices, consultation requests and a public API.',
      ar: 'منصة عقارات لمصر بالعربية والإنجليزية والألمانية، بصفحات للمطورين والمشاريع وأسعار محدثة وطلبات استشارة وواجهة API عامة.'
    }
  }
];

export const ROUTES = [
  {
    path: '/',
    en: {
      title: 'Amged Sayed | Full-Stack Developer in Egypt (React, Node, PostgreSQL)',
      description:
        'Amged Sayed builds booking platforms, client portals and WhatsApp workflows with React, Next.js, Node.js and PostgreSQL on Linux servers, in Arabic, English and German.'
    },
    ar: {
      title: 'أمجد سيد | مطور ويب متكامل في مصر (React وNode وPostgreSQL)',
      description:
        'أمجد سيد يبني منصات حجز وبوابات عملاء ومسارات عمل على الواتساب باستخدام React وNext.js وNode.js وPostgreSQL على خوادم Linux، بالعربية والإنجليزية والألمانية.'
    }
  },
  {
    path: '/about',
    en: {
      title: 'About Amged Sayed | Full-Stack Developer in Egypt',
      description:
        'Background, skills and working style of Amged Sayed: React and Next.js front ends, Node and PostgreSQL back ends, Linux and Google Cloud infrastructure, plus technical SEO and Meta ads.'
    },
    ar: {
      title: 'عن أمجد سيد | مطور ويب متكامل في مصر',
      description:
        'خبرات أمجد سيد وأسلوب عمله: واجهات React وNext.js، وخلفيات Node وPostgreSQL، وبنية Linux وGoogle Cloud، مع تحسين محركات البحث التقني وإعلانات ميتا.'
    }
  },
  {
    path: '/projects',
    en: {
      title: 'Projects | Dealers State, Sham Tours, 3atlan and WA-Sender',
      description:
        'Software built by Amged Sayed: the Dealers State real-estate marketplace, the Sham Tours travel and Umrah platform, the 3atlan roadside assistance app and the WA-Sender WhatsApp automation tool.'
    },
    ar: {
      title: 'المشاريع | ديلرز ستيت وشام تورز وعطلان وWA-Sender',
      description:
        'أعمال برمجية بناها أمجد سيد: منصة ديلرز ستيت العقارية، ومنصة شام تورز للسياحة والعمرة، وتطبيق عطلان للمساعدة على الطريق، وأداة WA-Sender لأتمتة الواتساب.'
    }
  },
  {
    path: '/projects/3atlan',
    en: {
      title: '3atlan Case Study | Roadside Assistance Platform by Amged Sayed',
      description:
        'Case study of 3atlan, a React and Firebase roadside assistance web app with live geolocation, Leaflet maps and driver support, built by Amged Sayed.'
    },
    ar: {
      title: 'دراسة حالة عطلان | منصة المساعدة على الطريق',
      description:
        'دراسة حالة تطبيق عطلان: تطبيق ويب بـ React وFirebase للمساعدة على الطريق مع تتبع مباشر للموقع وخرائط Leaflet ودعم للسائقين، من بناء أمجد سيد.'
    }
  },
  {
    path: '/projects/wa-sender',
    en: {
      title: 'WA-Sender Case Study | WhatsApp Automation by Amged Sayed',
      description:
        'Case study of WA-Sender, a React 19 and TypeScript tool for WhatsApp message automation and delivery tracking, built by Amged Sayed.'
    },
    ar: {
      title: 'دراسة حالة WA-Sender | أتمتة رسائل الواتساب',
      description:
        'دراسة حالة أداة WA-Sender المبنية بـ React 19 وTypeScript لأتمتة رسائل الواتساب ومتابعة التسليم، من بناء أمجد سيد.'
    }
  },
  {
    path: '/projects/shamtours',
    en: {
      title: 'Sham Tours Case Study | Travel and Umrah Booking Platform',
      description:
        'Case study of Sham Tours, a React 19 travel and Umrah booking platform with trip planning, package schedules and visa forms, built by Amged Sayed.'
    },
    ar: {
      title: 'دراسة حالة شام تورز | منصة حجز الرحلات والعمرة',
      description:
        'دراسة حالة منصة شام تورز: منصة حجز رحلات وعمرة بـ React 19 مع تخطيط الرحلات وجداول البرامج ونماذج التأشيرات، من بناء أمجد سيد.'
    }
  },
  {
    path: '/services',
    en: {
      title: 'Services | Web Development, Cloud and Marketing by Amged Sayed',
      description:
        'Services from Amged Sayed: full-stack web development, Linux and Google Cloud infrastructure, technical SEO and conversion work, and Meta ads with WhatsApp workflows.'
    },
    ar: {
      title: 'الخدمات | تطوير الويب والسحابة والتسويق مع أمجد سيد',
      description:
        'خدمات أمجد سيد: تطوير ويب متكامل، وبنية Linux وGoogle Cloud، وتحسين محركات البحث والتحويل، وإعلانات ميتا مع مسارات عمل الواتساب.'
    }
  },
  {
    path: '/web-development',
    en: {
      title: 'Full-Stack Web Development in Egypt | React, Node.js, PostgreSQL',
      description:
        'Full-stack web development by Amged Sayed: React and Next.js front ends, Node.js APIs and PostgreSQL, deployed on Linux servers for clients in Egypt and abroad.'
    },
    ar: {
      title: 'تطوير ويب متكامل في مصر | React وNode.js وPostgreSQL',
      description:
        'تطوير ويب متكامل مع أمجد سيد: واجهات React وNext.js، وواجهات Node.js البرمجية، وقواعد PostgreSQL، منشورة على خوادم Linux لعملاء في مصر وخارجها.'
    }
  },
  {
    path: '/digital-marketing',
    en: {
      title: 'Digital Marketing in Egypt | SEO, Meta Ads and Conversion',
      description:
        'Technical SEO, Meta ads and conversion work by Amged Sayed, aimed at turning web traffic into enquiries for businesses in Egypt and abroad.'
    },
    ar: {
      title: 'التسويق الرقمي في مصر | SEO وإعلانات ميتا والتحويل',
      description:
        'تحسين محركات البحث التقني وإعلانات ميتا وتحسين التحويل مع أمجد سيد، بهدف تحويل زيارات الموقع إلى استفسارات للشركات في مصر وخارجها.'
    }
  },
  {
    path: '/insights',
    en: {
      title: 'Insights | Web Development, Infrastructure and Psychology',
      description:
        'Notes by Amged Sayed on building web products: engineering, Linux and cloud infrastructure, and how consumer psychology shapes conversion.'
    },
    ar: {
      title: 'المقالات | تطوير الويب والبنية التحتية وعلم النفس',
      description:
        'ملاحظات أمجد سيد عن بناء منتجات الويب: الهندسة والبنية التحتية على Linux والسحابة، وكيف يشكّل علم نفس المستهلك معدل التحويل.'
    }
  },
  {
    path: '/contact',
    en: {
      title: 'Contact Amged Sayed | Full-Stack Developer in Egypt',
      description:
        'Contact Amged Sayed about a web project: email amgd.sayed@gmail.com, or use the form that opens a draft in your mail app.'
    },
    ar: {
      title: 'تواصل مع أمجد سيد | مطور ويب متكامل في مصر',
      description:
        'تواصل مع أمجد سيد بخصوص مشروع ويب: البريد amgd.sayed@gmail.com، أو استخدم النموذج الذي يفتح مسودة في تطبيق البريد.'
    }
  }
];

const PAGE_LABELS = {
  '/': { en: 'Home', ar: 'الرئيسية' },
  '/about': { en: 'About', ar: 'عن المطور' },
  '/projects': { en: 'Projects', ar: 'المشاريع' },
  '/projects/3atlan': { en: '3atlan case study', ar: 'دراسة حالة عطلان' },
  '/projects/wa-sender': { en: 'WA-Sender case study', ar: 'دراسة حالة WA-Sender' },
  '/projects/shamtours': { en: 'Sham Tours case study', ar: 'دراسة حالة شام تورز' },
  '/services': { en: 'Services', ar: 'الخدمات' },
  '/web-development': { en: 'Web development', ar: 'تطوير الويب' },
  '/digital-marketing': { en: 'Digital marketing', ar: 'التسويق الرقمي' },
  '/insights': { en: 'Insights', ar: 'المقالات' },
  '/contact': { en: 'Contact', ar: 'تواصل' }
};

export function routeFor(path) {
  return ROUTES.find((r) => r.path === path) || ROUTES[0];
}

// English URL is the bare path, Arabic lives under /ar.
export function urlFor(path, lang) {
  if (lang === 'ar') return path === '/' ? `${SITE.url}/ar` : `${SITE.url}/ar${path}`;
  return path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`;
}

export function metaFor(path, lang) {
  const route = routeFor(path);
  const copy = route[lang] || route.en;
  return {
    title: copy.title,
    description: copy.description,
    canonical: urlFor(route.path, lang),
    enUrl: urlFor(route.path, 'en'),
    arUrl: urlFor(route.path, 'ar')
  };
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function siteJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: 'Amged Sayed',
      alternateName: ['أمجد سيد', 'Amged Sayed'],
      jobTitle: 'Full-Stack Web Developer',
      description:
        'Full-stack web developer in Egypt building booking platforms, client portals and WhatsApp workflows with React, Next.js, Node.js and PostgreSQL, in Arabic, English and German.',
      url: SITE.url,
      image: SITE.image,
      email: `mailto:${SITE.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Cairo',
        addressCountry: 'EG'
      },
      sameAs: [SITE.github, SITE.linkedin],
      knowsAbout: [
        'Full-stack web development',
        'React',
        'Next.js',
        'Node.js',
        'PostgreSQL',
        'Docker',
        'Linux server administration',
        'Google Cloud Platform',
        'Technical SEO',
        'Digital marketing'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      name: 'Amged Sayed',
      alternateName: 'Amged Sayed — am8ed.site',
      url: SITE.url,
      inLanguage: ['en', 'ar'],
      publisher: { '@id': `${SITE.url}/#person` }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE.url}/#service`,
      name: 'Amged Sayed — Web Development and Digital Marketing',
      url: SITE.url,
      image: SITE.image,
      email: `mailto:${SITE.email}`,
      description:
        'Full-stack web development, Linux and Google Cloud infrastructure, technical SEO and digital marketing services.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Cairo',
        addressCountry: 'EG'
      },
      areaServed: ['Egypt', 'Worldwide'],
      founder: { '@id': `${SITE.url}/#person` },
      serviceType: [
        'Full-stack web development',
        'Cloud and Linux infrastructure',
        'Technical SEO',
        'Digital marketing'
      ]
    }
  ];
}

function pageJsonLd(path, lang) {
  const meta = metaFor(path, lang);
  const label = PAGE_LABELS[path] || { en: 'Page', ar: 'صفحة' };
  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${meta.canonical}#webpage`,
      url: meta.canonical,
      name: meta.title,
      description: meta.description,
      inLanguage: lang === 'ar' ? 'ar' : 'en',
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': `${SITE.url}/#person` },
      primaryImageOfPage: SITE.image
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: lang === 'ar' ? 'الرئيسية' : 'Home',
          item: urlFor('/', lang)
        },
        ...(path === '/'
          ? []
          : [
              {
                '@type': 'ListItem',
                position: 2,
                name: label[lang] || label.en,
                item: meta.canonical
              }
            ])
      ]
    }
  ];

  if (path === '/projects') {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: lang === 'ar' ? 'مشاريع أمجد سيد' : 'Projects by Amged Sayed',
      itemListElement: PROJECTS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: p.name,
          url: p.url,
          description: p.description,
          applicationCategory: 'WebApplication',
          author: { '@id': `${SITE.url}/#person` }
        }
      }))
    });
  }

  if (path === '/services' || path === '/web-development' || path === '/digital-marketing') {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q[lang] || item.q.en,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a[lang] || item.a.en
        }
      }))
    });
  }

  return graph;
}

export function headFor(path, lang) {
  const meta = metaFor(path, lang);
  const ld = [...siteJsonLd(), ...pageJsonLd(path, lang)]
    .map((block) => `<script type="application/ld+json">${JSON.stringify(block)}</script>`)
    .join('\n    ');

  return `<title>${esc(meta.title)}</title>
    <meta name="description" content="${esc(meta.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${esc(meta.canonical)}" />
    <link rel="alternate" hreflang="en" href="${esc(meta.enUrl)}" />
    <link rel="alternate" hreflang="ar" href="${esc(meta.arUrl)}" />
    <link rel="alternate" hreflang="x-default" href="${esc(meta.enUrl)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Amged Sayed" />
    <meta property="og:url" content="${esc(meta.canonical)}" />
    <meta property="og:title" content="${esc(meta.title)}" />
    <meta property="og:description" content="${esc(meta.description)}" />
    <meta property="og:image" content="${esc(SITE.image)}" />
    <meta property="og:image:width" content="${SITE.imageWidth}" />
    <meta property="og:image:height" content="${SITE.imageHeight}" />
    <meta property="og:image:alt" content="Amged Sayed, full-stack web developer in Egypt" />
    <meta property="og:locale" content="${lang === 'ar' ? 'ar_EG' : 'en_US'}" />
    <meta property="og:locale:alternate" content="${lang === 'ar' ? 'en_US' : 'ar_EG'}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(meta.title)}" />
    <meta name="twitter:description" content="${esc(meta.description)}" />
    <meta name="twitter:image" content="${esc(SITE.image)}" />
    <link rel="alternate" type="text/markdown" title="LLM summary" href="${SITE.url}/llms.txt" />
    <link rel="alternate" type="text/markdown" title="Full LLM documentation" href="${SITE.url}/llms-full.txt" />
    ${ld}`;
}
