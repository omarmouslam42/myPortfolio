/**
 * All the words on the site, in English and Arabic.
 *
 * The data in `data/profile.ts` (projects, styles, tools) stays in English and
 * is the source of truth. The Arabic dictionary overlays it by id, so a project
 * with no Arabic entry simply shows its English text.
 */

export type Lang = "en" | "ar";

export const langs: Lang[] = ["en", "ar"];
export const isLang = (v: string): v is Lang => (langs as string[]).includes(v);

type ProjectText = { name: string; tagline: string; summary: string; features: string[] };
type StyleText = { name: string; goodFor: string; description: string };

export type Dict = {
  dir: "ltr" | "rtl";
  meta: { title: string; description: string };
  person: { name: string; firstName: string; role: string; location: string };
  nav: {
    label: string;
    links: { work: string; styles: string; tools: string; about: string; contact: string };
    hire: string;
    backToTop: string;
    theme: string;
    switchTo: { label: string; aria: string };
  };
  wa: {
    generic: string;
    work: string;
    project: (name: string) => string;
    style: (name: string) => string;
  };
  hero: {
    before: string[];
    after: string[];
    words: string[];
    srTitle: (words: string) => string;
    intro: (firstName: string) => string;
    label: string;
    send: string;
    examples: string[];
    picks: { label: string; text: string }[];
    compose: (value: string) => string;
  };
  work: {
    title: string;
    intro: string;
    categories: Record<string, string>;
    open: string;
    openAria: (name: string) => string;
    next: string;
    nextHint: string;
    techLabel: string;
    cta: string;
    live: string;
    liveSite: string;
    noteReal: string;
    noteSite: string;
    noteDrawn: string;
    projects: Record<string, ProjectText>;
    screens: Record<string, string>;
  };
  styles: {
    title: string;
    goodFor: (v: string) => string;
    openAria: (name: string) => string;
    techLabel: string;
    cta: string;
    note: string;
    items: Record<string, StyleText>;
  };
  tools: {
    title: string;
    hint: string;
    all: string;
    kinds: Record<string, string>;
    uses: Record<string, string>;
  };
  about: { title: string; p1: (firstName: string, place: string) => string; p2: string; p3: string };
  contact: {
    title: string;
    text: string;
    whatsapp: string;
    email: string;
    emailSubject: string;
    copy: string;
    copied: string;
    chatLabel: string;
    chatTitle: string;
    chat: { from: "client" | "omar"; text: string }[];
  };
  modal: { close: string; prev: string; next: string; screens: string };
};

export const en: Dict = {
  dir: "ltr",
  meta: {
    title: "Omar Abo Mouslam — Websites and systems for your business",
    description:
      "Software developer in 6th of October, Giza. ERP and Odoo systems, online stores, booking systems and business websites.",
  },
  person: {
    name: "Omar Abo Mouslam",
    firstName: "Omar",
    role: "software developer",
    location: "6th of October, Giza",
  },
  nav: {
    label: "Main",
    links: { work: "Work", styles: "Styles", tools: "Tools", about: "About", contact: "Contact" },
    hire: "Hire me",
    backToTop: "Back to top",
    theme: "Switch between light and dark mode",
    switchTo: { label: "العربية", aria: "التبديل إلى العربية" },
  },
  wa: {
    generic: "Hi Omar, I'd like to talk about a project.",
    work: "Hi Omar, I have a project for you.",
    project: (n) => `Hi Omar, I saw your ${n} and I want something similar.`,
    style: (n) => `Hi Omar, I like the "${n}" style for my business.`,
  },
  hero: {
    before: ["I", "build"],
    after: ["for", "your", "business."],
    words: ["ERP systems", "online stores", "booking systems", "business websites"],
    srTitle: (w) => `I build ${w} for your business.`,
    intro: (n) =>
      `I’m ${n}, a software developer. Tell me what your business needs and I’ll build it, from the database to the screen your customers tap.`,
    label: "Describe the project you need",
    send: "Send on WhatsApp",
    examples: [
      "An ERP system for accounting and stock",
      "Odoo setup for my company",
      "An online store with an admin dashboard",
      "A website for my company",
    ],
    picks: [
      { label: "Online store", text: "Hi Omar, I want an online store with an admin dashboard." },
      { label: "Company website", text: "Hi Omar, I need a website for my company." },
      { label: "ERP or Odoo setup", text: "Hi Omar, I need an ERP / Odoo setup for my company." },
      { label: "Fix or redesign my site", text: "Hi Omar, I want to redesign / improve my current website." },
    ],
    compose: (v) => (v.toLowerCase().startsWith("hi") ? v : `Hi Omar, I need: ${v}`),
  },
  work: {
    title: "Things I’ve built",
    intro: "Systems, stores, websites and apps. Open any project to walk through its screens.",
    categories: {},
    open: "See the screens",
    openAria: (n) => `Open ${n} screens`,
    next: "Your project next",
    nextHint: "Tell me what you need on WhatsApp",
    techLabel: "Tech used",
    cta: "I want something like this",
    live: "Open the live system",
    liveSite: "Open the live site",
    noteReal: "Real screenshots from the live system.",
    noteSite: "Real screenshots from the live site.",
    noteDrawn: "These screens are drawn illustrations, not screenshots.",
    projects: {},
    screens: {},
  },
  styles: {
    title: "Styles I can build for you",
    goodFor: (v) => `Good for: ${v.toLowerCase()}`,
    openAria: (n) => `Open the ${n} style`,
    techLabel: "Tech I’d build it with",
    cta: "I want this style",
    note: "A style sample drawn in code, inspired by the Refero Styles library. It is not a client project.",
    items: {},
  },
  tools: {
    title: "Tools I use every day",
    hint: "Sorted by what each one is for. Drag the cards to move them around.",
    all: "All",
    kinds: {},
    uses: {},
  },
  about: {
    title: "I studied business, so I build software the way businesses actually run.",
    p1: (n, place) =>
      `I’m ${n}, a software developer from ${place}. I work with React, Next.js and Node.js, and I care most about software that is fast, stable and easy for your staff to use.`,
    p2: "I hold a Business degree from Ain Shams University and also work as an accountant, so bookings, stock, invoices and reports are things I understand from the inside.",
    p3: "I speak English and Arabic.",
  },
  contact: {
    title: "Have a project in mind?",
    text: "Tell me what your business does and what you need. I’ll reply with a plan and a timeline.",
    whatsapp: "Message me on WhatsApp",
    email: "Email me",
    emailSubject: "Project for Omar",
    copy: "Copy",
    copied: "Copied",
    chatLabel: "Example conversation",
    chatTitle: "Example chat",
    chat: [
      { from: "client", text: "Hi Omar, I need a booking system for my resort." },
      { from: "omar", text: "Happy to help. How many units, and do guests pay online?" },
      { from: "client", text: "40 chalets. Yes, online payment please." },
      { from: "omar", text: "Got it. I'll send you a plan and a timeline today." },
    ],
  },
  modal: { close: "Close", prev: "Previous screen", next: "Next screen", screens: "Screens" },
};

export const ar: Dict = {
  dir: "rtl",
  meta: {
    title: "عمر أبو مسلم — مواقع وأنظمة لنشاطك التجاري",
    description:
      "مطوّر برمجيات في 6 أكتوبر، الجيزة. أنظمة ERP وOdoo ومتاجر إلكترونية وأنظمة حجز ومواقع للشركات.",
  },
  person: {
    name: "عمر أبو مسلم",
    firstName: "عمر",
    role: "مطوّر برمجيات",
    location: "6 أكتوبر، الجيزة",
  },
  nav: {
    label: "القائمة الرئيسية",
    links: { work: "أعمالي", styles: "الأساليب", tools: "الأدوات", about: "نبذة عني", contact: "تواصل" },
    hire: "اطلب مشروعك",
    backToTop: "العودة للأعلى",
    theme: "التبديل بين الوضع الفاتح والداكن",
    switchTo: { label: "English", aria: "Switch to English" },
  },
  wa: {
    generic: "مرحبًا عمر، أود التحدث عن مشروع.",
    work: "مرحبًا عمر، لدي مشروع لك.",
    project: (n) => `مرحبًا عمر، شاهدت ${n} وأريد شيئًا مشابهًا.`,
    style: (n) => `مرحبًا عمر، يعجبني أسلوب "${n}" لنشاطي.`,
  },
  hero: {
    before: ["أبني"],
    after: ["لنشاطك", "التجاري."],
    words: ["أنظمة ERP", "متاجر إلكترونية", "أنظمة حجز", "مواقع للشركات"],
    srTitle: (w) => `أبني ${w} لنشاطك التجاري.`,
    intro: (n) =>
      `أنا ${n}، مطوّر برمجيات. أخبرني بما يحتاجه نشاطك وسأبنيه لك، من قاعدة البيانات حتى الشاشة التي يلمسها عملاؤك.`,
    label: "صف المشروع الذي تحتاجه",
    send: "أرسل عبر واتساب",
    examples: [
      "نظام ERP للمحاسبة والمخزون",
      "تركيب Odoo لشركتي",
      "متجر إلكتروني بلوحة تحكم",
      "موقع لشركتي",
    ],
    picks: [
      { label: "متجر إلكتروني", text: "مرحبًا عمر، أريد متجرًا إلكترونيًا بلوحة تحكم." },
      { label: "موقع لشركتي", text: "مرحبًا عمر، أحتاج موقعًا لشركتي." },
      { label: "نظام ERP أو Odoo", text: "مرحبًا عمر، أحتاج نظام ERP / Odoo لشركتي." },
      { label: "تطوير موقعي أو إعادة تصميمه", text: "مرحبًا عمر، أريد إعادة تصميم موقعي الحالي أو تحسينه." },
    ],
    compose: (v) => (v.startsWith("مرحب") ? v : `مرحبًا عمر، أحتاج: ${v}`),
  },
  work: {
    title: "ما بنيتُه",
    intro: "أنظمة ومتاجر ومواقع وتطبيقات. افتح أي مشروع لتتصفح شاشاته.",
    categories: { Systems: "أنظمة", Stores: "متاجر", Websites: "مواقع", Apps: "تطبيقات" },
    open: "شاهد الشاشات",
    openAria: (n) => `افتح شاشات ${n}`,
    next: "مشروعك القادم",
    nextHint: "أخبرني بما تحتاجه على واتساب",
    techLabel: "التقنيات المستخدمة",
    cta: "أريد شيئًا مثل هذا",
    live: "افتح النظام المباشر",
    liveSite: "افتح الموقع المباشر",
    noteReal: "لقطات شاشة حقيقية من النظام المباشر.",
    noteSite: "لقطات شاشة حقيقية من الموقع المباشر.",
    noteDrawn: "هذه الشاشات رسومات توضيحية وليست لقطات شاشة.",
    projects: {
      roma: {
        name: "Roma Design House",
        tagline: "موقع لشركة تصميم داخلي وتشطيبات",
        summary:
          "موقع شركة Roma Design House للتصميم الداخلي والتشطيبات في 6 أكتوبر. شقة ثلاثية الأبعاد تُبنى أمام الزائر أثناء التمرير، وشريط يقارن بين الرسم ثنائي الأبعاد والتصميم ثلاثي الأبعاد، وطلب استشارة بنموذج أو عبر واتساب.",
        features: [
          "عربي وإنجليزي، فاتح وداكن",
          "شقة 3D تُبنى أثناء التمرير",
          "اسحب لتقارن بين الرسم والتصميم",
          "معارض تصاميم 3D للمنازل ولمكان تجاري",
          "طلب استشارة بنموذج أو عبر واتساب",
        ],
      },
      barber: {
        name: "First Man Barber Shop",
        tagline: "موقع لصالون حلاقة مع حجز عبر الإنترنت",
        summary: "موقع لصالون First Man للحلاقة يعرض الخدمات والأسعار ويتيح للعملاء حجز كرسي أونلاين.",
        features: ["الخدمات والأسعار", "حجز أونلاين", "اختيار الحلاق والموعد", "يعمل جيدًا على الهاتف"],
      },
      fmsystem: {
        name: "First Man Salon System",
        tagline: "نظام لإدارة صالونات الحلاقة، بالعربية",
        summary:
          "النظام الذي يستخدمه فريق First Man لإدارة الصالون. يسجّل الموظفون الدخول بحساباتهم، ويتحكم المالك في صلاحياتهم من الإعدادات.",
        features: [
          "حسابات للموظفين بتسجيل دخول",
          "المالك يتحكم في كلمات المرور من الإعدادات",
          "واجهة عربية من اليمين إلى اليسار",
          "يعمل على الهاتف والكمبيوتر",
        ],
      },
      mobile: {
        name: "تطبيق توصيل للهاتف",
        tagline: "تطبيق آيفون وأندرويد مبني بـ React Native",
        summary:
          "تطبيق لطلب الطعام والمستلزمات اليومية مع تتبّع مباشر للطلب. قاعدة كود واحدة بـ React Native تعمل على آيفون وأندرويد.",
        features: ["تصفّح المتاجر واطلب", "تتبّع مباشر للطلب", "السلة والدفع", "سجل الطلبات والملف الشخصي"],
      },
      erp: {
        name: "نظام ERP",
        tagline: "المحاسبة والمخزون والمبيعات والمشتريات في نظام واحد",
        summary:
          "نظام لإدارة الأعمال يجمع المحاسبة والمخزون والمبيعات والمشتريات في مكان واحد، فيعمل كل فريق على الأرقام نفسها.",
        features: ["المحاسبة والفواتير", "المخزون وحركة الأصناف", "أوامر البيع والشراء", "تقارير للمديرين"],
      },
      odoo: {
        name: "تنفيذ Odoo",
        tagline: "ضبط Odoo ليناسب طريقة عمل النشاط",
        summary:
          "تنفيذ Odoo لنشاط تجاري: اختيار التطبيقات المناسبة وضبطها، وإعداد المحاسبة، ونقل بيانات الشركة إليه.",
        features: [
          "إعداد المحاسبة",
          "تطبيقات المخزون والمبيعات والمشتريات",
          "استيراد البيانات",
          "ضبط الإعدادات بما يناسب سير العمل",
        ],
      },
      shop: {
        name: "متجر إلكتروني",
        tagline: "متجر إلكتروني كامل بحسابات ولوحة إدارة",
        summary:
          "متجر إلكتروني كامل بحسابات للعملاء وإدارة للمنتجات وجانب إداري، مبني من الواجهة حتى الخادم.",
        features: [
          "تسجيل دخول آمن بـ JWT",
          "صلاحيات مختلفة للمدير والعميل",
          "صور المنتجات ورفع الوسائط",
          "بيانات يجري التحقق منها في كل نموذج",
        ],
      },
    },
    screens: {
      "Sign in": "تسجيل الدخول",
      "Sign in on a phone": "تسجيل الدخول على الهاتف",
      Home: "الرئيسية",
      Booking: "الحجز",
      Services: "الخدمات",
      "Home and tracking": "الرئيسية والتتبّع",
      "Item and cart": "المنتج والسلة",
      "Orders and profile": "الطلبات والملف الشخصي",
      Dashboard: "لوحة التحكم",
      Inventory: "المخزون",
      Invoice: "فاتورة",
      Apps: "التطبيقات",
      "Sales pipeline": "مسار المبيعات",
      Accounting: "المحاسبة",
      Store: "المتجر",
      "Product page": "صفحة المنتج",
      "Admin dashboard": "لوحة الإدارة",
      Pricing: "الأسعار",
      Docs: "الوثائق",
      "Pick a time": "اختيار موعد",
      "Phone app": "تطبيق الهاتف",
      Menu: "القائمة",
      "Phone order": "طلب من الهاتف",
      Listings: "القوائم",
      "Property page": "صفحة العقار",
      "Phone shop": "متجر على الهاتف",
      Shop: "المتجر",
      "Our story": "قصتنا",
      "2D to 3D": "من 2D إلى 3D",
      "3D apartment": "شقة 3D",
      Designs: "التصاميم",
      "On a phone": "على الهاتف",
    },
  },
  styles: {
    title: "أساليب يمكنني بناؤها لك",
    goodFor: (v) => `يناسب: ${v}`,
    openAria: (n) => `افتح أسلوب ${n}`,
    techLabel: "التقنيات التي سأبنيه بها",
    cta: "أريد هذا الأسلوب",
    note: "عيّنة أسلوب مرسومة بالكود، مستوحاة من مكتبة Refero Styles. وهي ليست مشروع عميل.",
    items: {
      devtool: {
        name: "صفحة هبوط داكنة",
        goodFor: "الشركات التقنية الناشئة وبرامج SaaS",
        description:
          "صفحة هبوط داكنة وحادّة تجعل المنتج التقني يبدو سريعًا وجادًّا، مع صفحتي أسعار ووثائق تناسبها.",
      },
      calm: {
        name: "تطبيق حجز هادئ",
        goodFor: "العيادات والصالونات والنوادي الرياضية",
        description:
          "ألوان ناعمة ومسار حجز واضح، فيختار العميل الخدمة والموعد بنقرات قليلة، على الويب أو في تطبيق هاتف.",
      },
      loud: {
        name: "ألوان صاخبة جريئة",
        goodFor: "المطاعم وعلامات الأغذية",
        description:
          "خطوط كبيرة وألوان صاخبة لعلامة تريد أن تُلاحَظ، مع قائمة وطلب يعملان بأفضل شكل على الهاتف.",
      },
      glass: {
        name: "واجهة زجاجية",
        goodFor: "العقارات والفنادق",
        description: "ألواح زجاجية فوق ألوان غنية، مصمَّمة لعرض الأماكن: القوائم والصور وطلب المعاينة.",
      },
      lookbook: {
        name: "كتالوج أزياء",
        goodFor: "متاجر الملابس والأحذية",
        description: "تصميم هادئ بصور كبيرة وخط سيريف، فتتولى المنتجات البيع بنفسها.",
      },
      apothecary: {
        name: "طابع ترابي دافئ",
        goodFor: "المقاهي والمخابز ومستحضرات التجميل",
        description: "طابع دافئ ترابي بلمسة يدوية، للعلامات الصغيرة التي لديها قصة تحكيها.",
      },
    },
  },
  tools: {
    title: "الأدوات التي أستخدمها يوميًا",
    hint: "مرتبة حسب وظيفة كل أداة. اسحب البطاقات لتحريكها.",
    all: "الكل",
    kinds: {
      Frontend: "الواجهات",
      Mobile: "الموبايل",
      Backend: "الخادم",
      Database: "قواعد البيانات",
      Workflow: "سير العمل",
    },
    uses: {
      Interfaces: "واجهات المستخدم",
      "Fast websites": "مواقع سريعة",
      "Safer code": "كود أكثر أمانًا",
      "The web's language": "لغة الويب",
      "Page structure": "هيكل الصفحة",
      Styling: "التنسيق",
      "Ready components": "مكوّنات جاهزة",
      "Phone apps": "تطبيقات الهاتف",
      Servers: "الخوادم",
      APIs: "واجهات API",
      "Flexible data": "بيانات مرنة",
      "Business data": "بيانات الأعمال",
      "Auth and live data": "تسجيل الدخول والبيانات المباشرة",
      "API testing": "اختبار API",
      "Version control": "التحكم في الإصدارات",
    },
  },
  about: {
    title: "درست إدارة الأعمال، فأبني البرمجيات كما تعمل الشركات فعلًا.",
    p1: (n, place) =>
      `أنا ${n}، مطوّر برمجيات من ${place}. أعمل بـ React وNext.js وNode.js، وأهتم أكثر بالبرمجيات السريعة والمستقرة التي يسهل على فريقك استخدامها.`,
    p2: "حاصل على درجة في إدارة الأعمال من جامعة عين شمس وأعمل أيضًا محاسبًا، فالحجوزات والمخزون والفواتير والتقارير أمور أفهمها من الداخل.",
    p3: "أتحدث العربية والإنجليزية.",
  },
  contact: {
    title: "هل لديك مشروع في بالك؟",
    text: "أخبرني بما يفعله نشاطك وما تحتاجه، وسأردّ عليك بخطة وجدول زمني.",
    whatsapp: "راسلني على واتساب",
    email: "راسلني بالبريد",
    emailSubject: "مشروع لعمر",
    copy: "نسخ",
    copied: "تم النسخ",
    chatLabel: "محادثة نموذجية",
    chatTitle: "محادثة نموذجية",
    chat: [
      { from: "client", text: "مرحبًا عمر، أحتاج نظام حجز لمنتجعي." },
      { from: "omar", text: "بكل سرور. كم عدد الوحدات، وهل يدفع الضيوف أونلاين؟" },
      { from: "client", text: "40 شاليهًا. نعم، الدفع أونلاين من فضلك." },
      { from: "omar", text: "تمام. سأرسل لك خطة وجدولًا زمنيًا اليوم." },
    ],
  },
  modal: { close: "إغلاق", prev: "الشاشة السابقة", next: "الشاشة التالية", screens: "الشاشات" },
};

export const dictionaries: Record<Lang, Dict> = { en, ar };
