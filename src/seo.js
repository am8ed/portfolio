// Single source of truth for search / answer-engine metadata.
// Used twice: by the prerender script (static HTML for crawlers) and by App.jsx
// (updates the same tags when the visitor navigates client-side).

export const SITE = {
  url: 'https://am8ed.site',
  name: 'Amged Sayed',
  email: 'amgd.sayed@gmail.com',
  github: 'https://github.com/am8ed',
  linkedin: 'https://linkedin.com/in/amged-sayed',
  facebook: 'https://www.facebook.com/am8ed.dev',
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

// Case-study Q&A. Every answer restates a fact already on the case-study page:
// no client counts, no delivery rates, no invented numbers.
export const CASE_HOWTO = {
  '/projects/3atlan': {
    name: { en: 'How a roadside assistance app is built', ar: 'كيف يُبنى تطبيق مساعدة على الطريق' },
    description: {
      en: 'The build steps behind 3atlan, a React and Firebase roadside assistance app.',
      ar: 'خطوات بناء عطلان، تطبيق مساعدة على الطريق بـ React وFirebase.'
    },
    steps: [
      { name: { en: 'Define the failure point', ar: 'تحديد نقطة التعثر' },
        text: { en: 'A driver stranded on the road needs help without filling a long form, so the request is reduced to location plus the problem.',
                ar: 'السائق المتعطل على الطريق يحتاج مساعدة دون نموذج طويل، لذلك اختُصر الطلب إلى الموقع والمشكلة.' } },
      { name: { en: 'Send the request in one tap', ar: 'إرسال الطلب بضغطة' },
        text: { en: 'Leaflet and OpenStreetMap capture the precise location; Firebase Realtime Database carries the request to dispatch instantly.',
                ar: 'تحدد Leaflet وOpenStreetMap الموقع بدقة، وتنقل قاعدة Firebase Realtime الطلب إلى الإرسال فوراً.' } },
      { name: { en: 'Ship it as an installable app', ar: 'تسليمه كتطبيق قابل للتثبيت' },
        text: { en: 'The web app ships as a PWA with a manifest, so it installs to the home screen without an app store.',
                ar: 'يُسلَّم التطبيق كـ PWA بملف manifest، فيُثبَّت على الشاشة الرئيسية دون متجر تطبيقات.' } },
      { name: { en: 'Deploy and monitor', ar: 'النشر والمتابعة' },
        text: { en: 'The build runs on Vite and is live at 3atlan.am8ed.site.',
                ar: 'البناء يعمل بـ Vite ومتاح على 3atlan.am8ed.site.' } }
    ]
  },
  '/projects/shamtours': {
    name: { en: 'How a travel and Umrah booking platform is built', ar: 'كيف تُبنى منصة حجز للسياحة والعمرة' },
    description: {
      en: 'The build steps behind Sham Tours, a React 19 booking platform.',
      ar: 'خطوات بناء شام تورز، منصة حجز بـ React 19.'
    },
    steps: [
      { name: { en: 'Find where bookings are lost', ar: 'تحديد موضع فقدان الحجوزات' },
        text: { en: 'Two steps lose most bookings: reading the package schedule on a phone, and finishing the visa form.',
                ar: 'خطوتان تفقدان معظم الحجوزات: قراءة جدول الباكدج على الموبايل، وإكمال نموذج التأشيرة.' } },
      { name: { en: 'Rebuild those two steps', ar: 'إعادة بناء الخطوتين' },
        text: { en: 'Interactive Umrah package schedules and a trip planner replace the static tables; visa requirements become a guided form.',
                ar: 'تحل جداول الباكدجات التفاعلية ومخطط الرحلة محل الجداول الثابتة، ويصبح نموذج التأشيرة موجهاً خطوة بخطوة.' } },
      { name: { en: 'Keep a human channel open', ar: 'إبقاء قناة بشرية مفتوحة' },
        text: { en: 'A WhatsApp line takes the questions that do not fit a form, so no enquiry is lost.',
                ar: 'يستقبل خط واتساب الأسئلة التي لا يتسع لها النموذج، حتى لا يضيع أي استفسار.' } },
      { name: { en: 'Build and deploy', ar: 'البناء والنشر' },
        text: { en: 'React 19, Vite and Tailwind CSS, deployed and live at shamtours.am8ed.site.',
                ar: 'React 19 وVite وTailwind CSS، منشورة ومتاحة على shamtours.am8ed.site.' } }
    ]
  },
  '/projects/wa-sender': {
    name: { en: 'How a WhatsApp automation tool is built', ar: 'كيف تُبنى أداة أتمتة للواتساب' },
    description: {
      en: 'The build steps behind WA-Sender, a React 19 and TypeScript messaging tool.',
      ar: 'خطوات بناء WA-Sender، أداة رسائل بـ React 19 وTypeScript.'
    },
    steps: [
      { name: { en: 'Map the repetitive messages', ar: 'حصر الرسائل المتكررة' },
        text: { en: 'The tool starts from the messages a business sends every day, not from the sending technology.',
                ar: 'تبدأ الأداة من الرسائل التي يرسلها العمل كل يوم، لا من تقنية الإرسال.' } },
      { name: { en: 'Build the sending interface', ar: 'بناء واجهة الإرسال' },
        text: { en: 'React 19 and TypeScript manage lists, sending and delivery state in one screen.',
                ar: 'تدير React 19 وTypeScript القوائم والإرسال وحالة التسليم في شاشة واحدة.' } },
      { name: { en: 'Track what happened', ar: 'متابعة ما حدث' },
        text: { en: 'Delivery state is shown per message so the follow-up is based on what was actually sent.',
                ar: 'تظهر حالة التسليم لكل رسالة، فتكون المتابعة مبنية على ما أُرسل فعلاً.' } }
    ]
  }
};

export const CASE_FAQ = {
  '/projects/3atlan': [
    {
      q: {
        en: 'What is 3atlan?',
        ar: 'ما هو عطلان؟'
      },
      a: {
        en: '3atlan is a roadside assistance web app for drivers in Egypt. A driver sends their location and the problem with one tap, and the request reaches a towing or fuel dispatch partner.',
        ar: 'عطلان تطبيق ويب للمساعدة على الطريق للسائقين في مصر: يرسل السائق موقعه والمشكلة بضغطة واحدة، ويصل الطلب إلى شريك إنقاذ أو توصيل وقود.'
      }
    },
    {
      q: {
        en: 'How was 3atlan built?',
        ar: 'كيف بُني عطلان؟'
      },
      a: {
        en: 'With React, Firebase Realtime Database for live requests, Leaflet and OpenStreetMap for geolocation, Tailwind CSS and Vite, packaged as an installable PWA.',
        ar: 'بـ React، وقاعدة Firebase Realtime للطلبات المباشرة، وLeaflet وOpenStreetMap لتحديد المواقع، وTailwind CSS وVite، مع تغليفه كتطبيق PWA قابل للتثبيت.'
      }
    },
    {
      q: {
        en: 'Can a similar app be built for another city or service?',
        ar: 'هل يمكن بناء تطبيق مشابه لمدينة أو خدمة أخرى؟'
      },
      a: {
        en: 'Yes. The app is a React front end over a realtime database and a maps API, so the same structure carries over to towing, fuel delivery, home repair or any dispatch service that needs a live location.',
        ar: 'نعم. التطبيق واجهة React فوق قاعدة بيانات مباشرة وواجهة خرائط، ويمكن استخدام نفس البنية لخدمات الإنقاذ أو توصيل الوقود أو الصيانة المنزلية أو أي خدمة إرسال تحتاج موقعاً مباشراً.'
      }
    }
  ],
  '/projects/wa-sender': [
    {
      q: {
        en: 'What is WA-Sender?',
        ar: 'ما هي أداة WA-Sender؟'
      },
      a: {
        en: 'WA-Sender is a web tool built with React 19 and TypeScript for automating WhatsApp messages, with delivery tracking in the interface.',
        ar: 'WA-Sender أداة ويب مبنية بـ React 19 وTypeScript لأتمتة رسائل الواتساب، مع متابعة حالة التسليم داخل الواجهة.'
      }
    },
    {
      q: {
        en: 'Which technologies does WA-Sender use?',
        ar: 'ما التقنيات المستخدمة في WA-Sender؟'
      },
      a: {
        en: 'React 19 and TypeScript on the front end, with Tailwind CSS and Vite. The interface manages message lists, sending and delivery state.',
        ar: 'React 19 وTypeScript في الواجهة، مع Tailwind CSS وVite. تدير الواجهة قوائم الرسائل والإرسال وحالة التسليم.'
      }
    },
    {
      q: {
        en: 'Can a WhatsApp workflow be built into an existing website?',
        ar: 'هل يمكن دمج مسار واتساب داخل موقع موجود؟'
      },
      a: {
        en: 'Yes. WhatsApp workflows can sit next to a booking form, a client portal or an order page, so the follow-up happens on the channel the customer already uses.',
        ar: 'نعم. يمكن ربط مسار الواتساب بنموذج حجز أو بوابة عملاء أو صفحة طلب، بحيث تتم المتابعة على القناة التي يستخدمها العميل بالفعل.'
      }
    }
  ],
  '/projects/shamtours': [
    {
      q: {
        en: 'What is Sham Tours?',
        ar: 'ما هي شام تورز؟'
      },
      a: {
        en: 'Sham Tours is a travel and Umrah booking platform: interactive package schedules, a trip planner, visa application forms and a WhatsApp line for questions that do not fit a form.',
        ar: 'شام تورز منصة حجز للسياحة والعمرة: جداول باكدجات تفاعلية، ومخطط رحلة، ونماذج تأشيرة، وخط واتساب للأسئلة التي لا يتسع لها النموذج.'
      }
    },
    {
      q: {
        en: 'How was the Sham Tours booking flow built?',
        ar: 'كيف بُني مسار الحجز في شام تورز؟'
      },
      a: {
        en: 'As a React 19 single page application with Vite and Tailwind CSS, built around the two steps where bookings are usually lost: reading the Umrah package schedule on a phone, and finishing the visa form.',
        ar: 'كتطبيق صفحة واحدة بـ React 19 مع Vite وTailwind CSS، ومبني حول الخطوتين اللتين تُفقد فيهما الحجوزات عادة: قراءة جدول باكدج العمرة على الموبايل، وإكمال نموذج التأشيرة.'
      }
    },
    {
      q: {
        en: 'Does Sham Tours take bookings itself?',
        ar: 'هل تستقبل شام تورز الحجوزات بنفسها؟'
      },
      a: {
        en: 'The platform presents packages and collects the request; the agency confirms it. Questions that need a person go to the WhatsApp line.',
        ar: 'تعرض المنصة الباكدجات وتستقبل الطلب، وتؤكده الوكالة. أما الأسئلة التي تحتاج شخصاً فتُحوَّل إلى خط الواتساب.'
      }
    }
  ]
};

export const ROUTES = [
  {
    path: '/',
    en: {
      title: 'Amged Sayed | Full-Stack Developer in Egypt (React, Node)',
      description:
        'Amged Sayed builds booking platforms, client portals and WhatsApp workflows with React, Node.js and PostgreSQL on Linux, in Arabic, English and German.'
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
        'Background, skills and working style of Amged Sayed: React and Node.js builds, Linux and Google Cloud infrastructure, technical SEO and Meta ads.'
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
      title: 'Projects | Dealers State, Sham Tours, 3atlan, WA-Sender',
      description:
        'Four products by Amged Sayed: Dealers State real-estate marketplace, Sham Tours Umrah booking, 3atlan roadside assistance and WA-Sender.'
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
      title: '3atlan Case Study | Roadside Assistance App in Egypt',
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
      title: 'WA-Sender Case Study | WhatsApp Automation Tool',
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
      title: 'Sham Tours Case Study | Umrah Booking Platform',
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
      title: 'Services | Web Development, Cloud and Marketing',
      description:
        'Services from Amged Sayed: full-stack web development, Linux and Google Cloud infrastructure, technical SEO and Meta ads.'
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
      title: 'Full-Stack Web Development in Egypt | React, Node.js',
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
      title: 'Digital Marketing in Egypt | SEO and Meta Ads',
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

// Per-service nodes. One Service per service page: name, provider, areaServed,
// availableLanguage. Facts only, all of them already stated on the pages.
export const SERVICES = {
  '/services': {
    en: {
      name: 'Web development, cloud infrastructure and digital marketing',
      description:
        'Full-stack web development, Linux and Google Cloud infrastructure, technical SEO and digital marketing, for businesses in Egypt and abroad.'
    },
    ar: {
      name: 'تطوير الويب وبنية السحابة والتسويق الرقمي',
      description:
        'تطوير ويب متكامل، وبنية Linux وGoogle Cloud، وتحسين محركات البحث التقني والتسويق الرقمي، لأعمال في مصر وخارجها.'
    },
    serviceType: ['Full-stack web development', 'Cloud and Linux infrastructure', 'Technical SEO', 'Digital marketing']
  },
  '/web-development': {
    en: {
      name: 'Full-stack web development',
      description:
        'Booking platforms, client portals and WhatsApp workflows built with React, Next.js, Node.js and PostgreSQL, deployed on Linux and Google Cloud.'
    },
    ar: {
      name: 'تطوير ويب متكامل',
      description:
        'منصات حجز وبوابات عملاء ومسارات عمل على الواتساب، مبنية بـ React وNext.js وNode.js وPostgreSQL، ومنشورة على Linux وGoogle Cloud.'
    },
    serviceType: ['Full-stack web development']
  },
  '/digital-marketing': {
    en: {
      name: 'Technical SEO and digital marketing',
      description:
        'Technical SEO, Meta ads and conversion work for sites that need to be found by search engines and answer engines alike.'
    },
    ar: {
      name: 'تحسين محركات البحث التقني والتسويق الرقمي',
      description:
        'تحسين محركات البحث التقني وإعلانات ميتا وتحسين التحويل للمواقع التي تحتاج أن تجدها محركات البحث ومحركات الإجابة.'
    },
    serviceType: ['Technical SEO', 'Digital marketing']
  }
};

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
      sameAs: [SITE.github, SITE.linkedin, SITE.facebook],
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
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: 'Amged Sayed — Web Development Studio',
      alternateName: 'am8ed.site',
      url: SITE.url,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/amged-sayed.png`,
        width: 512,
        height: 512
      },
      image: SITE.image,
      email: `mailto:${SITE.email}`,
      founder: { '@id': `${SITE.url}/#person` },
      employee: { '@id': `${SITE.url}/#person` },
      sameAs: [SITE.github, SITE.linkedin, SITE.facebook],
      areaServed: ['Egypt', 'Worldwide'],
      knowsLanguage: ['ar', 'en', 'de'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE.email,
        availableLanguage: ['Arabic', 'English', 'German']
      }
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

  const caseFaq = CASE_FAQ[path];
  if (caseFaq) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faq`,
      mainEntity: caseFaq.map((item) => ({
        '@type': 'Question',
        name: item.q[lang] || item.q.en,
        acceptedAnswer: { '@type': 'Answer', text: item.a[lang] || item.a.en }
      }))
    });
    const caseMeta = CASE_HOWTO[path];
    if (caseMeta) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        '@id': `${meta.canonical}#howto`,
        name: caseMeta.name[lang] || caseMeta.name.en,
        description: caseMeta.description[lang] || caseMeta.description.en,
        totalTime: 'P4W',
        step: caseMeta.steps.map((step, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: step.name[lang] || step.name.en,
          text: step.text[lang] || step.text.en,
          url: `${meta.canonical}#step-${i + 1}`
        }))
      });
    }
  }

  const serviceMeta = SERVICES[path];
  if (serviceMeta) {
    const svc = serviceMeta[lang] || serviceMeta.en;
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${meta.canonical}#service`,
      name: svc.name,
      description: svc.description,
      serviceType: serviceMeta.serviceType,
      url: meta.canonical,
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: ['Egypt', 'Worldwide'],
      availableLanguage: ['Arabic', 'English', 'German']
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
