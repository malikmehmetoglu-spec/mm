/**
 * ============================================================================
 * MALIK MEHMETOĞLU — PORTFOLIO & CV CONTENT CONFIGURATION
 * ============================================================================
 * Populated directly from Malik Mehmetoğlu's official CV (EN & AR).
 * Edit this single file to update bio, experiences, education, skills,
 * software proficiency, courses, awards, portfolio case studies, and links.
 * ============================================================================
 */

export type Language = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface HeroLayerAsset {
  id: string;
  src: string;
  alt: BilingualText;
}

export interface JourneyCardData {
  id: 'design' | 'dev' | 'projects' | 'awards';
  title: BilingualText;
  targetSection: string;
}

export interface StatItem {
  value: string;
  label: BilingualText;
  detail: BilingualText;
}

export interface LanguageProficiency {
  name: BilingualText;
  level: BilingualText;
  percent: number;
}

export interface ServiceItem {
  id: string;
  number: string;
  accentColor: string;
  title: BilingualText;
  summary: BilingualText;
  deliverables: {
    en: string[];
    ar: string[];
  };
}

export type ProjectCategory = 'graphic-design' | 'web-apps';

export type ProjectArtworkStyle =
  | 'editorial-identity'
  | 'commerce-web'
  | 'operations-dashboard'
  | 'botanical-packaging'
  | 'mobile-field-app'
  | 'exhibition-poster';

export interface ProjectGallerySlide {
  label: BilingualText;
  caption: BilingualText;
  variant: 'primary' | 'detail' | 'system';
  imageUrl?: string;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  year: string;
  featured?: boolean;
  accentColor: string;
  surfaceTint: string;
  artworkStyle: ProjectArtworkStyle;
  imageUrl?: string;
  title: BilingualText;
  subtitle: BilingualText;
  client: BilingualText;
  overview: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  keyResult: BilingualText;
  tools: string[];
  gallery: ProjectGallerySlide[];
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: BilingualText;
  brandColor: string;
  emblem: 'arch' | 'waves' | 'compass' | 'prism' | 'leaf' | 'grid' | 'sun' | 'bridge';
  logoUrl?: string;
}

export type ExperienceTrack = 'media' | 'training' | 'remote';

export interface TimelineItem {
  id: string;
  track: ExperienceTrack;
  dateRange: BilingualText;
  role: BilingualText;
  organization: BilingualText;
  location: BilingualText;
  summary: BilingualText;
  achievements: {
    en: string[];
    ar: string[];
  };
}

export interface EducationItem {
  id: string;
  year: string;
  degree: BilingualText;
  institution: BilingualText;
  location: BilingualText;
  summary: BilingualText;
  accentColor: string;
}

export interface SoftwareSkill {
  name: string;
  category: BilingualText;
  level: number; // 0 - 100
}

export interface CoreSkillItem {
  id: string;
  title: BilingualText;
  detail: BilingualText;
}

export type RecognitionType = 'award' | 'course';

export interface AwardItem {
  id: string;
  year: string;
  type: RecognitionType;
  title: BilingualText;
  issuer: BilingualText;
  credentialCode: string;
  summary: BilingualText;
  accentColor: string;
  previewImageUrl?: string;
}

export interface SocialLinkItem {
  id: 'linkedin' | 'behance' | 'freepik';
  label: string;
  handle: string;
  url: string;
}

export const HERO_LAYERS = {
  sky: {
    id: 'sky',
    src: '/assets/aistudio/0_690fe09b.jpeg',
    alt: { en: 'Warm sunlit morning coastal sky', ar: 'سماء صباحية ساحلية دافئة ومشرقة' },
  },
  clouds: {
    id: 'clouds',
    src: '/assets/aistudio/2_e6c7f88b.png',
    alt: { en: 'Volumetric golden morning clouds', ar: 'غيوم صباحية ذهبية' },
  },
  birds: {
    id: 'birds',
    src: '/assets/aistudio/1_6b0c2992.png',
    alt: { en: 'Soaring coastal seagulls and wispy clouds', ar: 'طيور النورس المحلقة في السماء' },
  },
  bayVillage: {
    id: 'bay-village',
    src: '/assets/aistudio/3_674e083a.png',
    alt: { en: 'Distant coastal mountains, sea bay, and hillside village', ar: 'جبال بعيدة وخليج بحري وقرية ساحلية' },
  },
  midHills: {
    id: 'mid-hills',
    src: '/assets/aistudio/4_94dd79c8.png',
    alt: { en: 'Midground rolling olive and cypress hills with stone wall path', ar: 'تلال متوسطة بأشجار الزيتون والسرو وممر حجري' },
  },
  mainPath: {
    id: 'main-path',
    src: '/assets/aistudio/5_582d47ae.png',
    alt: { en: 'Foreground grassy hillside, winding stone trail, and wildflowers', ar: 'التلة الأمامية العشبية والممر الحجري والزهور البرية' },
  },
  character: {
    id: 'character',
    src: '/assets/aistudio/6_ade271f8.png',
    alt: { en: 'Illustrated portrait of Malik Mehmetoğlu on the hillside path', ar: 'رسم توضيحي لمالك محمد أوغلو على ممر التلة' },
  },
} as const;

export const SITE_INFO = {
  logos: {
    primary: '/assets/aistudio/Asset_2_2x_a6769f9c.png',
    light: '/assets/aistudio/Asset_1_2x_74f68505.png',
  },
  cvPdfUrl: '/assets/aistudio/Malik_Mehmetoglu_CV-C__1__08260c61.pdf',
  wordmark: {
    en: 'Malik M.',
    ar: 'مالك م.',
  },
  fullName: {
    en: 'Malik Mehmetoğlu',
    ar: 'مالك محمد أوغلو',
  },
  roleSubtitle: {
    en: 'Art Director, Architect & Visual Data Specialist',
    ar: 'مدير فني، مهندس معماري ومختص عرض البيانات البصرية',
  },
  email: 'Malik.mehmetoglu@gmail.com',
  phone: '+90 538 373 32 63',
  phoneHref: 'tel:+905383733263',
  nationality: {
    en: 'Syrian — Turkish',
    ar: 'سوري — تركي',
  },
  location: {
    en: 'Turkey & Remote Worldwide',
    ar: 'تركيا والعمل عن بُعد عالمياً',
  },
  copyright: {
    en: '© 2026 Malik Mehmetoğlu. Crafted with care.',
    ar: '© 2026 مالك محمد أوغلو. صُمم وبُني بعناية.',
  },
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/malik-mehmetoglu',
      url: 'https://www.linkedin.com/in/malik-mehmetoglu/',
    },
    {
      id: 'behance',
      label: 'Behance',
      handle: 'behance.net/malik_mehmetoglu',
      url: 'https://www.behance.net/malik_mehmetoglu',
    },
    {
      id: 'freepik',
      label: 'Freepik',
      handle: 'freepik.com/author/malekomega',
      url: 'https://www.freepik.com/author/malekomega',
    },
  ] as SocialLinkItem[],
};

export const LANGUAGES: LanguageProficiency[] = [
  {
    name: { en: 'Arabic', ar: 'العربية' },
    level: { en: 'Mother Tongue', ar: 'اللغة الأم' },
    percent: 100,
  },
  {
    name: { en: 'Turkish', ar: 'التركية' },
    level: { en: 'Advanced', ar: 'متقدم' },
    percent: 88,
  },
  {
    name: { en: 'English', ar: 'الإنجليزية' },
    level: { en: 'Intermediate', ar: 'متوسط' },
    percent: 68,
  },
];

export const UI_COPY = {
  nav: {
    about: { en: 'About', ar: 'عني' },
    services: { en: 'Services', ar: 'الخدمات' },
    work: { en: 'Work', ar: 'الأعمال' },
    timeline: { en: 'Experience', ar: 'الخبرات' },
    education: { en: 'Education', ar: 'التعليم' },
    skills: { en: 'Skills', ar: 'المهارات' },
    awards: { en: 'Awards', ar: 'الجوائز' },
    contact: { en: 'Contact', ar: 'تواصل' },
    cta: { en: "Let's Talk", ar: 'لنتحدث' },
  },
  hero: {
    primaryCta: { en: 'Explore My Work', ar: 'استكشف أعمالي' },
    secondaryCta: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
    scrollCue: { en: 'Scroll along the path', ar: 'مرّر لمتابعة المسار' },
    loading: { en: 'Preparing the sunlit canvas…', ar: 'جارٍ تجهيز اللوحة…' },
  },
  about: {
    eyebrow: { en: 'Profile', ar: 'النبذة التعريفية' },
    heading: {
      en: 'Art Direction, Architectural Vision & Data-Driven Storytelling.',
      ar: 'إدارة فنية، رؤية معمارية، وسرد بصري قائم على البيانات.',
    },
    lead: {
      en: 'I am Malik Mehmetoğlu — an Art Director, Architect, and Graphic Designer with over a decade of experience leading visual communication, brand direction, and information design for humanitarian organizations, investment groups, and digital platforms.',
      ar: 'أنا مالك محمد أوغلو — مدير فني ومهندس معماري ومصمم جرافيك بخبرة تمتد لأكثر من عشر سنوات في قيادة الاتصال البصري والهوية الإبداعية وعرض البيانات للمنظمات الإنسانية والمجموعات الاستثمارية والمنصات الرقمية.',
    },
    body: {
      en: 'Holding Bachelor’s degrees in Architecture, Media & Communication, and Business Administration, I combine a strong eye for design and data analysis with strategic social media and campaign leadership. From clear humanitarian data presentations at The White Helmets to creative direction at Rahal Group Capital and ACU, I transform complex stories into visually compelling work that drives measurable impact.',
      ar: 'أجمع بين ثلاث درجات بكالوريوس في العمارة والإعلام والاتصال وإدارة الأعمال، مما يمنحني قدرة فريدة على دمج التصميم البصري وتحليل البيانات مع استراتيجيات الإعلام الرقمي وإدارة الحملات. من تصميم العروض البيانية الإنسانية في منظمة الخوذ البيضاء إلى الإخراج الفني في مجموعة رحال كابيتال ووحدة تنسيق الدعم، أحوّل الأفكار والبيانات المعقدة إلى محتوى بصري مؤثر يصنع فرقاً حقيقياً.',
    },
    nationalityLabel: { en: 'Nationality', ar: 'الجنسية' },
    languagesLabel: { en: 'Languages', ar: 'اللغات' },
    downloadCv: { en: 'Download Full CV (PDF)', ar: 'تحميل السيرة الذاتية (PDF)' },
  },
  services: {
    eyebrow: { en: 'Services', ar: 'مجالات العمل' },
    heading: {
      en: 'Visual leadership across design, data, and digital media.',
      ar: 'قيادة بصرية متكاملة عبر التصميم والبيانات والإعلام الرقمي.',
    },
    subtitle: {
      en: 'From brand identities and high-stakes stakeholder presentations to 3D visualization and digital campaigns, every deliverable is built for clarity and resonance.',
      ar: 'من بناء الهويات البصرية والعروض التنفيذية إلى النمذجة ثلاثية الأبعاد والحملات الرقمية، كل عمل يُصمّم ليحقق الوضوح والأثر.',
    },
  },
  work: {
    eyebrow: { en: 'Selected Works', ar: 'أعمال ومشاريع مختارة' },
    heading: {
      en: 'Case studies spanning visual direction, data design & digital platforms.',
      ar: 'نماذج أعمال في الإخراج الفني وتصميم البيانات والمنصات الرقمية.',
    },
    filters: {
      all: { en: 'All', ar: 'الكل' },
      graphicDesign: { en: 'Art Direction & Branding', ar: 'إخراج فني وهوية' },
      webApps: { en: 'Data, Media & Digital', ar: 'بيانات وإعلام رقمي' },
    },
    viewCaseStudy: { en: 'View Case Study', ar: 'عرض التفاصيل' },
    externalPrompt: {
      en: 'Explore full visual archives on',
      ar: 'استكشف كامل الأرشيف البصري على',
    },
    modal: {
      client: { en: 'Organization', ar: 'الجهة' },
      year: { en: 'Year', ar: 'السنة' },
      discipline: { en: 'Discipline', ar: 'المجال' },
      overview: { en: 'Overview', ar: 'نظرة عامة' },
      challenge: { en: 'The Challenge', ar: 'التحدي' },
      solution: { en: 'The Solution', ar: 'الحل' },
      keyResult: { en: 'Key Outcome', ar: 'الأثر والنتيجة' },
      tools: { en: 'Tools & Methods', ar: 'الأدوات والمهارات' },
      gallery: { en: 'Visual Excerpts', ar: 'مقتطفات بصرية' },
      close: { en: 'Close', ar: 'إغلاق' },
    },
  },
  clients: {
    eyebrow: { en: 'Organizations & Pages Managed', ar: 'المؤسسات والصفحات التي أدرتها' },
    heading: {
      en: 'Trusted across humanitarian, media, investment, and educational institutions.',
      ar: 'ثقة مؤسسات إنسانية وإعلامية واستثمارية وتعليمية بارزة.',
    },
  },
  timeline: {
    eyebrow: { en: 'Career Journey', ar: 'المسيرة المهنية' },
    heading: {
      en: 'Over a decade of media leadership, training, and remote consulting.',
      ar: 'أكثر من عقد من القيادة الإعلامية والتدريب والاستشارات عن بُعد.',
    },
    tabs: {
      media: { en: 'Media & Design (9)', ar: 'خبرات الإعلام والتصميم (9)' },
      training: { en: 'Training & Teaching (3)', ar: 'خبرات التدريب والتعليم (3)' },
      remote: { en: 'Remote & Consulting (6)', ar: 'العمل عن بُعد والاستشارات (6)' },
    },
    showAchievements: { en: 'Key responsibilities', ar: 'أبرز المسؤوليات' },
    hideAchievements: { en: 'Hide details', ar: 'إخفاء التفاصيل' },
  },
  education: {
    eyebrow: { en: 'Education & Credentials', ar: 'التعليم والمؤهلات الأكاديمية' },
    heading: {
      en: 'Three multidisciplinary degrees uniting space, media, and strategy.',
      ar: 'ثلاث شهادات جامعية تجمع بين العمارة والإعلام وإدارة الأعمال.',
    },
    subtitle: {
      en: 'An academic foundation bridging architectural design thinking, strategic communication, and organizational management.',
      ar: 'تأسيس أكاديمي يربط بين التفكير التصميمي المعماري والاتصال الإعلامي الاستراتيجي والإدارة المؤسسية.',
    },
  },
  skills: {
    eyebrow: { en: 'Capabilities & Toolkit', ar: 'المهارات والأدوات الاحترافية' },
    heading: {
      en: 'Software mastery paired with strategic creative execution.',
      ar: 'إتقان برمجيات التصميم والعمارة مع قدرات إبداعية وتحليلية شاملة.',
    },
    softwareHeading: { en: 'Computer & Design Software', ar: 'البرامج والتقنيات' },
    coreHeading: { en: 'Core Professional Skills', ar: 'المهارات التخصصية' },
    languagesHeading: { en: 'Spoken Languages', ar: 'اللغات' },
  },
  awards: {
    eyebrow: { en: 'Achievements & Courses', ar: 'الإنجازات والدورات التدريبية' },
    heading: {
      en: 'Awards & Professional Courses',
      ar: 'الجوائز والدورات التخصصية',
    },
    subtitle: {
      en: 'Hover over any row to inspect details, or tap on mobile.',
      ar: 'مرّر المؤشر فوق أي سطر لمعاينة البطاقة التفصيلية، أو انقر عليها في الجوال.',
    },
    filters: {
      all: { en: 'All (12)', ar: 'الكل (12)' },
      award: { en: 'Achievements (3)', ar: 'الجوائز (3)' },
      course: { en: 'Courses (9)', ar: 'الدورات (9)' },
    },
    columns: {
      year: { en: 'Year', ar: 'السنة' },
      title: { en: 'Title', ar: 'العنوان' },
      issuer: { en: 'Organization / Focus', ar: 'الجهة / التخصص' },
      type: { en: 'Type', ar: 'التصنيف' },
    },
    types: {
      award: { en: 'Achievement', ar: 'جائزة' },
      course: { en: 'Course', ar: 'دورة' },
    },
  },
  contact: {
    eyebrow: { en: 'Start a Conversation', ar: 'ابدأ محادثة' },
    heading: {
      en: "Have an idea in mind? Let's build it together.",
      ar: 'هل لديك فكرة أو مشروع؟ لنبنِه معاً.',
    },
    subtitle: {
      en: 'Available for Art Direction, Visual Data Presentations, Brand Identity, and Digital Media collaborations.',
      ar: 'متاح للتعاون في مشاريع الإخراج الفني، وعرض البيانات، والهويات البصرية، واستراتيجيات الإعلام الرقمي.',
    },
    directEmailLabel: { en: 'Direct Email', ar: 'البريد الإلكتروني' },
    phoneLabel: { en: 'Phone / WhatsApp', ar: 'الهاتف / واتساب' },
    locationLabel: { en: 'Based in', ar: 'المقر' },
    socialsLabel: { en: 'Portfolio & Profiles', ar: 'الحسابات والمعارض' },
    form: {
      name: { en: 'Your Name', ar: 'الاسم الكامل' },
      namePlaceholder: { en: 'Your full name', ar: 'الاسم الكامل' },
      email: { en: 'Email Address', ar: 'البريد الإلكتروني' },
      emailPlaceholder: { en: 'you@organization.org', ar: 'name@example.com' },
      projectType: { en: 'Project Type', ar: 'نوع المشروع' },
      projectTypes: [
        { value: 'art-direction', label: { en: 'Art Direction & Brand Identity', ar: 'إخراج فني وهوية بصرية' } },
        { value: 'data-viz', label: { en: 'Data Visualization & Stakeholder Presentations', ar: 'عرض بيانات وعروض تقديمية' } },
        { value: 'digital-media', label: { en: 'Digital Media & Social Strategy', ar: 'استراتيجية إعلام رقمي وسوشيال ميديا' } },
        { value: 'web-uiux', label: { en: 'Web / App UI/UX & Digital Platform', ar: 'تصميم واجهات وتطوير ويب وتطبيقات' } },
        { value: 'training', label: { en: 'Workshop / Training / Consultation', ar: 'تدريب أو استشارة إبداعية' } },
      ],
      message: { en: 'Project Details', ar: 'تفاصيل المشروع' },
      messagePlaceholder: {
        en: 'Share your goals, timeline, and how we can collaborate…',
        ar: 'شاركني تفاصيل مشروعك وأهدافك والجدول الزمني…',
      },
      submit: { en: 'Send Message', ar: 'إرسال الرسالة' },
      sending: { en: 'Sending…', ar: 'جارٍ الإرسال…' },
      successTitle: { en: 'Message received — thank you.', ar: 'تم استلام رسالتك — شكراً لك.' },
      successBody: {
        en: 'Thank you for reaching out. I will review your message and get back to you promptly.',
        ar: 'شكراً لتواصلك، سأراجع رسالتك وأرد عليك في أقرب وقت.',
      },
      sendAnother: { en: 'Send another message', ar: 'إرسال رسالة أخرى' },
    },
  },
};

export const JOURNEY_CARDS: JourneyCardData[] = [
  {
    id: 'design',
    title: { en: 'Art Direction & Brand', ar: 'الإخراج الفني والهوية' },
    targetSection: 'services',
  },
  {
    id: 'dev',
    title: { en: 'Data & Digital Media', ar: 'البيانات والإعلام الرقمي' },
    targetSection: 'skills',
  },
  {
    id: 'projects',
    title: { en: 'Experience & Work', ar: 'الخبرات والأعمال' },
    targetSection: 'timeline',
  },
  {
    id: 'awards',
    title: { en: 'Degrees & Awards', ar: 'الشهادات والجوائز' },
    targetSection: 'education',
  },
];

export const ABOUT_STATS: StatItem[] = [
  {
    value: '11+',
    label: { en: 'Years of Experience', ar: 'سنوات من الخبرة' },
    detail: { en: 'Since 2013 across media, design & data', ar: 'منذ 2013 في الإعلام والتصميم والبيانات' },
  },
  {
    value: '18',
    label: { en: 'Roles & Organizations', ar: 'دوراً ومؤسسة' },
    detail: { en: 'Media leadership, teaching & consulting', ar: 'قيادة إعلامية، تدريب، واستشارات عن بُعد' },
  },
  {
    value: '3',
    label: { en: "Bachelor's Degrees", ar: 'درجات بكالوريوس' },
    detail: { en: 'Architecture, Media & Business Admin', ar: 'العمارة، الإعلام والاتصال، وإدارة الأعمال' },
  },
  {
    value: '12',
    label: { en: 'Awards & Courses', ar: 'جائزة ودورة تدريبية' },
    detail: { en: 'ACU, Kudra, Spark & specialized tracks', ar: 'جوائز تقديرية ودورات احترافية متخصصة' },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'art-direction-branding',
    number: '01',
    accentColor: '#C46243',
    title: {
      en: 'Art Direction & Brand Identity',
      ar: 'الإخراج الفني والهوية البصرية',
    },
    summary: {
      en: 'Guiding creative teams and shaping cohesive visual identities, advocacy campaigns, and packaging that communicate purpose with clarity and distinction.',
      ar: 'قيادة الفرق الإبداعية وبناء هويات بصرية متماسكة وحملات مناصرة وتغليف تعبّر عن رسالة المؤسسة بوضوح وتميّز.',
    },
    deliverables: {
      en: [
        'Complete Brand Identities, Slogans & Guidelines',
        'Campaign Art Direction & Visual Strategy',
        'Editorial Reports, Brochures & Packaging',
        'Creative Team Leadership & Quality Oversight',
      ],
      ar: [
        'تصميم الهويات البصرية والشعارات والأدلة الإرشادية',
        'الإخراج الفني للحملات الإعلامية والاستراتيجيات البصرية',
        'التقارير التحريرية والمطبوعات وتصميم العبوات',
        'قيادة فرق التصميم وضمان توحيد الهوية',
      ],
    },
  },
  {
    id: 'data-viz-presentations',
    number: '02',
    accentColor: '#2B7A9E',
    title: {
      en: 'Data Visualization & Information Design',
      ar: 'عرض البيانات وتصميم المعلومات',
    },
    summary: {
      en: 'Translating complex humanitarian, environmental, and business datasets into accurate, executive-ready presentations, infographics, and analytical maps.',
      ar: 'تحويل البيانات الإنسانية والبيئية والتجارية المعقدة إلى عروض تنفيذية دقيقة وإنفوجرافيك وخرائط تحليلية سهلة الفهم.',
    },
    deliverables: {
      en: [
        'Stakeholder & Humanitarian Impact Presentations',
        'Data Analysis via Excel, Power BI & Tableau',
        'Geographic Maps & Visual Research Reports',
        '3D Architectural & Product Modeling (Blender, Rhino, Lumion)',
      ],
      ar: [
        'العروض التقديمية الاستراتيجية وتقارير الأثر الإنساني',
        'تحليل وعرض البيانات عبر Excel وPower BI',
        'تصميم الخرائط الجغرافية والإنفوجرافيك البحثي',
        'النمذجة ثلاثية الأبعاد (Blender وRhino وLumion)',
      ],
    },
  },
  {
    id: 'digital-media-ui',
    number: '03',
    accentColor: '#E5A952',
    title: {
      en: 'Digital Media, Web UI/UX & Training',
      ar: 'الإعلام الرقمي، الواجهات والتدريب',
    },
    summary: {
      en: 'Building digital presence across web and social platforms alongside structured training programs in graphic design, branding, and 3D modeling.',
      ar: 'بناء الحضور الرقمي عبر المواقع ومنصات التواصل الاجتماعي، إلى جانب تقديم البرامج التدريبية في التصميم الجرافيكي والهوية والنمذجة ثلاثية الأبعاد.',
    },
    deliverables: {
      en: [
        'Social Media Strategy & Multi-Page Content Management',
        'Web & Mobile UI/UX Design & Digital Campaigns',
        'Motion Video Narratives (After Effects & Premiere)',
        'Graphic Design, Branding & 3D Modeling Workshops',
      ],
      ar: [
        'استراتيجيات الإعلام الرقمي وإدارة الصفحات والمحتوى',
        'تصميم واجهات الويب والتطبيقات والحملات الرقمية',
        'إنتاج الفيديو والموشن جرافيك (After Effects وPremiere)',
        'تطوير وتقديم المناهج والدورات التدريبية الإبداعية',
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'white-helmets-data',
    category: 'web-apps',
    year: '2024–2025',
    featured: true,
    accentColor: '#2B7A9E',
    surfaceTint: '#EAF2F6',
    artworkStyle: 'operations-dashboard',
    title: {
      en: 'The White Helmets — Visual Data & Presentations',
      ar: 'منظمة الخوذ البيضاء — العرض البصري ومعالجة البيانات',
    },
    subtitle: {
      en: 'Humanitarian Information Processing, Data Analysis & Stakeholder Presentations',
      ar: 'تصميم المحتوى البصري ومعالجة البيانات والعروض الاستراتيجية لأصحاب المصلحة',
    },
    client: {
      en: 'The White Helmets',
      ar: 'الدفاع المدني السوري (الخوذ البيضاء)',
    },
    overview: {
      en: 'Designing and managing visual content and analytical datasets to produce clear, accountable humanitarian presentations highlighting field operations for international stakeholders.',
      ar: 'تصميم وإدارة المحتوى البصري والبيانات التحليلية لإنتاج عروض تقديمية واضحة ومؤثرة تبرز الجهود الإنسانية الميدانية أمام الشركاء الدوليين.',
    },
    challenge: {
      en: 'Large volumes of operational humanitarian data required strict information accuracy while remaining immediately clear to non-technical institutional audiences.',
      ar: 'تطلّب الحجم الكبير من البيانات الميدانية دقة معلوماتية عالية مع صياغتها بصرياً بطريقة سلسة وواضحة للجهات والمانحين.',
    },
    solution: {
      en: 'Aligned visual strategy with structured data processing using Power BI, Excel, and Adobe Creative Suite to craft high-trust infographics and briefing decks.',
      ar: 'مواءمة الاستراتيجية البصرية مع تحليل البيانات عبر Power BI وExcel وحزمة Adobe لإنتاج تقارير وإنفوجرافيك وعروض موثوقة.',
    },
    keyResult: {
      en: 'Strengthened transparent, data-backed stakeholder communication across humanitarian initiatives.',
      ar: 'تعزيز الشفافية والتواصل المؤسسي المبني على البيانات عبر مختلف المبادرات الإنسانية.',
    },
    tools: ['Data Analysis', 'Power BI', 'Excel', 'Illustrator', 'InDesign'],
    gallery: [
      {
        label: { en: 'Stakeholder Impact Deck', ar: 'العرض التنفيذي للأثر' },
        caption: { en: 'Clear visual alignment of field metrics and operational summaries.', ar: 'تنظيم بصري دقيق لمؤشرات الأداء والملخصات الميدانية.' },
        variant: 'primary',
      },
      {
        label: { en: 'Infographic & Data System', ar: 'منظومة الإنفوجرافيك' },
        caption: { en: 'Modular charts and bilingual indicators built for fast comprehension.', ar: 'رسوم بيانية معيارية ومؤشرات ثنائية اللغة سريعة القراءة.' },
        variant: 'detail',
      },
      {
        label: { en: 'Visual Accuracy Standards', ar: 'معايير الدقة البصرية' },
        caption: { en: 'Repeatable templates safeguarding institutional visual consistency.', ar: 'قوالب موحدة تضمن اتساق الهوية ودقة المعلومة.' },
        variant: 'system',
      },
    ],
  },
  {
    id: 'rahal-group-capital',
    category: 'graphic-design',
    year: '2022–2024',
    featured: true,
    accentColor: '#C46243',
    surfaceTint: '#F5ECE4',
    artworkStyle: 'editorial-identity',
    title: {
      en: 'Rahal Group Capital — Art Direction',
      ar: 'مجموعة رحال كابيتال — الإخراج الفني والهوية',
    },
    subtitle: {
      en: 'Corporate Visual Direction, Brand Consistency & Cross-Media Campaigns',
      ar: 'قيادة التوجيه الفني، توحيد الهوية المؤسسية، وإنتاج المواد التسويقية المتكاملة',
    },
    client: {
      en: 'Rahal Group Capital',
      ar: 'مجموعة رحال كابيتال',
    },
    overview: {
      en: 'Directed the overall artistic and visual identity across group projects, leading a team of designers to produce cohesive marketing collateral, digital campaigns, and corporate presentations.',
      ar: 'الإشراف الكامل على التوجيه البصري والفني لمشاريع الشركة وقيادة فريق التصميم لإنتاج مواد تسويقية وحملات رقمية وعروض مؤسسية متناسقة.',
    },
    challenge: {
      en: 'Multiple subsidiary projects and departments needed a unified, elevated visual language that strengthened investor and client confidence.',
      ar: 'احتاجت المشاريع والأقسام المتعددة إلى لغة بصرية موحدة وراقية تعزز صورة المجموعة أمام المستثمرين والجمهور.',
    },
    solution: {
      en: 'Conceptualized comprehensive design strategies, instituted brand consistency guidelines, and mentored designers across print, digital, and motion outputs.',
      ar: 'وضع استراتيجيات تصميم متكاملة، وتأسيس ضوابط واضحة لتوحيد الهوية، والإشراف على التنفيذ عبر الوسائط المطبوعة والرقمية والمرئية.',
    },
    keyResult: {
      en: 'Elevated corporate brand perception and unified visual outputs across all group initiatives.',
      ar: 'الارتقاء بالصورة المؤسسية وتوحيد كافة المخرجات البصرية لمشاريع المجموعة.',
    },
    tools: ['Art Direction', 'Illustrator', 'Photoshop', 'InDesign', 'After Effects'],
    gallery: [
      {
        label: { en: 'Corporate Identity System', ar: 'نظام الهوية المؤسسية' },
        caption: { en: 'Unified typography, color hierarchy, and editorial brand rules.', ar: 'نظام طباعي ولوني موحد ومعايير إخراج مؤسسية متكاملة.' },
        variant: 'primary',
      },
      {
        label: { en: 'Cross-Department Campaigns', ar: 'الحملات التسويقية المتكاملة' },
        caption: { en: 'Cohesive digital and print visual suite across investment lines.', ar: 'مواد رقمية ومطبوعة متناسقة لقطاعات المجموعة.' },
        variant: 'detail',
      },
      {
        label: { en: 'Design Leadership Playbook', ar: 'دليل قيادة التصميم' },
        caption: { en: 'Scalable visual templates accelerating creative team delivery.', ar: 'قوالب مرنة سرّعت إنتاج فريق التصميم وحافظت على الجودة.' },
        variant: 'system',
      },
    ],
  },
  {
    id: 'acu-media-campaigns',
    category: 'web-apps',
    year: '2020–2022',
    accentColor: '#2B7A9E',
    surfaceTint: '#EDF3F0',
    artworkStyle: 'commerce-web',
    title: {
      en: 'Assistance Coordination Unit (ACU) — Media & Advocacy',
      ar: 'وحدة تنسيق الدعم (ACU) — الإعلام والمناصرة',
    },
    subtitle: {
      en: 'NGO Media Strategy, Public Relations & Multi-Platform Content Production',
      ar: 'استراتيجيات الإعلام، العلاقات العامة، وإنتاج المحتوى عبر المنصات المتعددة',
    },
    client: {
      en: 'Assistance Coordination Unit (ACU)',
      ar: 'وحدة تنسيق الدعم (ACU)',
    },
    overview: {
      en: 'Led media and communications initiatives articulating the NGO’s humanitarian achievements and field needs to regional and international audiences.',
      ar: 'قيادة جهود الإعلام والاتصال لإبراز إنجازات المنظمة واحتياجات البرامج الإنسانية للجمهور الإقليمي والدولي.',
    },
    challenge: {
      en: 'Coordinating cohesive storytelling across multiple technical departments while maintaining high advocacy visibility.',
      ar: 'توحيد الخطاب الإعلامي والسرد القصصي بين عدة إدارات تخصصية مع تعزيز الحضور والتأثير الإعلامي.',
    },
    solution: {
      en: 'Crafted integrated media strategies, visual storytelling videos, and multi-platform campaigns backed by close inter-departmental liaison.',
      ar: 'تصميم استراتيجيات إعلامية متكاملة وفيديوهات قصصية وحملات متعددة المنصات بالتنسيق الوثيق مع مختلف الأقسام.',
    },
    keyResult: {
      en: 'Awarded Best Trainer Award (ACU 2020) and significantly expanded global advocacy reach.',
      ar: 'الحصول على جائزة أفضل مدرب (ACU 2020) وتوسيع نطاق الوصول الإعلامي والمناصرة.',
    },
    tools: ['Media Strategy', 'Content Management', 'Premiere Pro', 'After Effects', 'PR'],
    gallery: [
      {
        label: { en: 'Advocacy Campaign Platform', ar: 'حملات المناصرة الرقمية' },
        caption: { en: 'Consistent messaging across social, web, and press kits.', ar: 'رسائل متماسكة عبر منصات التواصل والويب والملفات الصحفية.' },
        variant: 'primary',
      },
      {
        label: { en: 'Storytelling Video Narratives', ar: 'السرد المرئي والفيديو' },
        caption: { en: 'Human-centered motion explainers and field highlight reels.', ar: 'مقاطع مرئية إنسانية تبرز أثر المشاريع الميدانية.' },
        variant: 'detail',
      },
      {
        label: { en: 'Cross-Department Media Kit', ar: 'حقيبة الإعلام الموحدة' },
        caption: { en: 'Standardized reporting visuals used across programs.', ar: 'قوالب بصرية موحدة لتقارير ومخرجات البرامج.' },
        variant: 'system',
      },
    ],
  },
  {
    id: 'burency-crypto-media',
    category: 'web-apps',
    year: '2019–2022',
    accentColor: '#C46243',
    surfaceTint: '#F4EFEA',
    artworkStyle: 'mobile-field-app',
    title: {
      en: 'Burency — Digital Media & Fintech Presence',
      ar: 'بورينسي (Burency) — إدارة الإعلام الرقمي والتقنية المالية',
    },
    subtitle: {
      en: 'Cryptocurrency Brand Visibility, Digital Content & Stakeholder Media',
      ar: 'استراتيجيات الإعلام الرقمي، العلاقات العامة، وتعزيز حضور العلامة التجارية',
    },
    client: {
      en: 'Burency',
      ar: 'بورينسي (Burency)',
    },
    overview: {
      en: 'Directed digital media strategies and public relations campaigns to promote Burency’s fintech and cryptocurrency offerings across fast-moving digital channels.',
      ar: 'إعداد وتنفيذ استراتيجيات الإعلام الرقمي والعلاقات العامة للترويج لخدمات ومنتجات الشركة في مجال التقنية المالية والعملات الرقمية.',
    },
    challenge: {
      en: 'Communicating technical blockchain and financial concepts clearly while building audience trust in a competitive market.',
      ar: 'تبسيط المفاهيم التقنية والمالية للجمهور وبناء الثقة بالعلامة التجارية في سوق رقمي شديد التنافس.',
    },
    solution: {
      en: 'Combined sharp digital visual campaigns, educational content series, and proactive community communications aligned with commercial growth goals.',
      ar: 'الجمع بين الحملات البصرية الحديثة وسلاسل المحتوى التوعوي والتواصل الفعّال مع الجمهور لدعم أهداف النمو.',
    },
    keyResult: {
      en: 'Drove sustained brand visibility and community engagement across digital platforms over 3+ years.',
      ar: 'تحقيق نمو مستدام في حضور العلامة التجارية وتفاعل المجتمع الرقمي على مدار أكثر من ثلاث سنوات.',
    },
    tools: ['Digital Strategy', 'Social Media', 'Visual Campaigns', 'Google AdWords'],
    gallery: [
      {
        label: { en: 'Digital Product Campaigns', ar: 'حملات المنتج الرقمي' },
        caption: { en: 'High-clarity launch visuals tailored for mobile and social feeds.', ar: 'تصاميم إطلاق عالية الوضوح مخصصة للجوال والمنصات الرقمية.' },
        variant: 'primary',
      },
      {
        label: { en: 'Educational Fintech Series', ar: 'المحتوى التوعوي المالي' },
        caption: { en: 'Accessible visual breakdowns demystifying digital assets.', ar: 'تبسيط بصري للمفاهيم المالية وتقنيات الأصول الرقمية.' },
        variant: 'detail',
      },
      {
        label: { en: 'Brand Visibility Framework', ar: 'إطار الحضور الرقمي' },
        caption: { en: 'Consistent multi-channel visual voice for PR and announcements.', ar: 'لغة بصرية متسقة عبر البيانات الصحفية والإعلانات.' },
        variant: 'system',
      },
    ],
  },
  {
    id: 'rg-gold-brand',
    category: 'graphic-design',
    year: '2022–2023',
    accentColor: '#E5A952',
    surfaceTint: '#F6F2E7',
    artworkStyle: 'botanical-packaging',
    title: {
      en: 'RG Gold — Brand Identity Development',
      ar: 'RG Gold — تطوير وبناء الهوية التجارية',
    },
    subtitle: {
      en: 'Brand Refinement, Visual Elements & Multi-Channel Marketing Collateral',
      ar: 'تطوير الهوية التجارية، عناصر العلامة، وتوحيد المواد التسويقية',
    },
    client: {
      en: 'RG Gold',
      ar: 'RG Gold',
    },
    overview: {
      en: 'Spearheaded the development and refinement of RG Gold’s brand identity to create a resonant, refined image across packaging, print, and marketing touchpoints.',
      ar: 'قيادة تطوير وصقل الهوية التجارية لـ RG Gold لبناء صورة متماسكة وراقية تلامس الجمهور المستهدف عبر كافة القنوات.',
    },
    challenge: {
      en: 'Crafting a distinctive, trustworthy identity system that balanced prestige with modern clarity across channels.',
      ar: 'ابتكار نظام هوية يعكس الفخامة والثقة بروح عصرية واضحة عبر المطبوعات والمنصات الرقمية.',
    },
    solution: {
      en: 'Built cohesive brand elements, custom packaging & collateral, and collaborated directly with marketing teams for seamless brand consistency.',
      ar: 'تصميم عناصر الهوية والمواد التسويقية والتعاون المباشر مع فرق التسويق لضمان تطبيق الهوية بدقة.',
    },
    keyResult: {
      en: 'Established a cohesive cross-channel brand identity adopted across all customer touchpoints.',
      ar: 'إرساء هوية بصرية موحدة اعتُمدت في جميع نقاط التواصل مع العملاء.',
    },
    tools: ['Brand Development', 'Illustrator', 'Packaging Design', 'Photoshop'],
    gallery: [
      {
        label: { en: 'Identity & Packaging', ar: 'الهوية والتغليف' },
        caption: { en: 'Refined warm metallic accents and balanced typographic seals.', ar: 'توازن بصري فاخر بين اللمسات الدافئة والأختام الطباعية.' },
        variant: 'primary',
      },
      {
        label: { en: 'Marketing Collateral', ar: 'المواد التسويقية' },
        caption: { en: 'Unified brochure, stationery, and digital promotional kit.', ar: 'مجموعة متناسقة من المطبوعات والمنشورات الترويجية.' },
        variant: 'detail',
      },
      {
        label: { en: 'Brand Consistency Guide', ar: 'دليل اتساق الهوية' },
        caption: { en: 'Clear usage standards supporting marketing rollout.', ar: 'قواعد استخدام واضحة تدعم فرق التسويق.' },
        variant: 'system',
      },
    ],
  },
  {
    id: 'geo-syria-maps',
    category: 'graphic-design',
    year: '2013–2019',
    accentColor: '#2B7A9E',
    surfaceTint: '#ECEFF3',
    artworkStyle: 'exhibition-poster',
    title: {
      en: 'Editorial Infographics, Maps & Advocacy Visuals',
      ar: 'الإنفوجرافيك التحريري والخرائط وحملات المناصرة',
    },
    subtitle: {
      en: 'Selected Work for Child Guardians, Nedaa Post, Syria Inside & Geo Expertise',
      ar: 'أعمال مختارة لصالح Child Guardians ونداء بوست وسوريا من الداخل وGeo Expertise',
    },
    client: {
      en: 'Child Guardians · Nedaa Post · Geo Expertise · Syria Inside',
      ar: 'Child Guardians · نداء بوست · Geo Expertise · سوريا من الداخل',
    },
    overview: {
      en: 'A curated collection of journalistic infographics, environmental and geographic cartography, and sensitive advocacy campaign visuals crafted for media and research teams.',
      ar: 'مجموعة مختارة من الإنفوجرافيك الصحفي والخرائط الجغرافية والبيئية وحملات المناصرة المصممة للفرق الإعلامية والبحثية.',
    },
    challenge: {
      en: 'Translating sensitive human rights subjects and dense environmental datasets into scientifically accurate yet deeply engaging visual narratives.',
      ar: 'تحويل القضايا الإنسانية الحساسة والبيانات البيئية المعقدة إلى تصاميم دقيقة علمياً ومؤثرة بصرياً.',
    },
    solution: {
      en: 'Collaborated closely with journalists, environmental scientists, and educators to build purposeful editorial illustrations, maps, and visual stories.',
      ar: 'العمل المباشر مع الصحفيين والباحثين البيئيين لإنتاج رسوم تحريرية وخرائط ومواد توعوية متقنة.',
    },
    keyResult: {
      en: 'Strengthened public awareness and editorial clarity across regional media and environmental publications.',
      ar: 'رفع الوعي العام والوضوح التحريري عبر المنشورات الإعلامية والتقارير البيئية.',
    },
    tools: ['Editorial Illustration', 'Data Visualization', 'Cartography', 'InDesign'],
    gallery: [
      {
        label: { en: 'Advocacy Poster Series', ar: 'سلسلة ملصقات المناصرة' },
        caption: { en: 'Purpose-driven visual storytelling for Child Guardians & Global Justice.', ar: 'سرد بصري هادف لحملات حماية الطفولة والعدالة.' },
        variant: 'primary',
      },
      {
        label: { en: 'Newsroom Infographics', ar: 'إنفوجرافيك صحفي' },
        caption: { en: 'Rapid, high-accuracy visual journalism for Nedaa Post.', ar: 'صحافة بصرية دقيقة وسريعة الاستجابة لمنصة نداء بوست.' },
        variant: 'detail',
      },
      {
        label: { en: 'Geographic & Environmental Maps', ar: 'الخرائط الجغرافية والبيئية' },
        caption: { en: 'Scientific cartography and brochures for Geo Expertise & Syria Inside.', ar: 'خرائط علمية ومطويات بحثية دقيقة وسلسة القراءة.' },
        variant: 'system',
      },
    ],
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    id: 'white-helmets',
    name: 'The White Helmets',
    sector: { en: 'Humanitarian Defense', ar: 'منظمة إنسانية' },
    brandColor: '#C46243',
    emblem: 'sun',
  },
  {
    id: 'rahal-group',
    name: 'Rahal Group Capital',
    sector: { en: 'Investment Group', ar: 'مجموعة استثمارية' },
    brandColor: '#1A2433',
    emblem: 'arch',
  },
  {
    id: 'acu',
    name: 'ACU',
    sector: { en: 'Assistance Coordination Unit', ar: 'وحدة تنسيق الدعم' },
    brandColor: '#2B7A9E',
    emblem: 'compass',
  },
  {
    id: 'irc',
    name: 'IRC',
    sector: { en: 'International Rescue Committee', ar: 'لجنة الإنقاذ الدولية' },
    brandColor: '#E5A952',
    emblem: 'bridge',
  },
  {
    id: 'mandat',
    name: 'Mandat International',
    sector: { en: 'Global NGO', ar: 'منظمة دولية' },
    brandColor: '#2B7A9E',
    emblem: 'waves',
  },
  {
    id: 'child-guardians',
    name: 'Child Guardians',
    sector: { en: 'Child Rights NGO', ar: 'حماية الطفولة' },
    brandColor: '#C46243',
    emblem: 'leaf',
  },
  {
    id: 'burency',
    name: 'Burency',
    sector: { en: 'Fintech & Crypto', ar: 'تقنية مالية' },
    brandColor: '#B88435',
    emblem: 'prism',
  },
  {
    id: 'nedaa-post',
    name: 'Nedaa Post',
    sector: { en: 'Digital News Media', ar: 'إعلام رقمي' },
    brandColor: '#A83A44',
    emblem: 'grid',
  },
  {
    id: 'geo-expertise',
    name: 'Geo Expertise',
    sector: { en: 'Environmental Research', ar: 'أبحاث بيئية' },
    brandColor: '#3D7A5A',
    emblem: 'compass',
  },
  {
    id: 'onsur',
    name: 'Onsur',
    sector: { en: 'Relief & Education', ar: 'إغاثة وتعليم' },
    brandColor: '#2B7A9E',
    emblem: 'bridge',
  },
  {
    id: 'rg-gold',
    name: 'RG Gold',
    sector: { en: 'Precious Metals Brand', ar: 'علامة تجارية' },
    brandColor: '#C7922E',
    emblem: 'prism',
  },
  {
    id: 'global-justice',
    name: 'Global Justice',
    sector: { en: 'Advocacy Campaigns', ar: 'حملات مناصرة' },
    brandColor: '#2B7A9E',
    emblem: 'arch',
  },
];

export const TIMELINE: TimelineItem[] = [
  // ==================== MEDIA & DESIGN EXPERIENCES (9) ====================
  {
    id: 'exp-white-helmets',
    track: 'media',
    dateRange: { en: 'Oct 2024 — Present', ar: 'أكتوبر 2024 — حتى الآن' },
    role: {
      en: 'Visual Presentation & Information Processing Senior Officer',
      ar: 'مسؤول أول للعرض البصري ومعالجة المعلومات',
    },
    organization: { en: 'The White Helmets', ar: 'منظمة الخوذ البيضاء' },
    location: { en: 'Humanitarian Sector', ar: 'العمل الإنساني' },
    summary: {
      en: 'Designing and managing visual content and analytical data to craft clear, impactful presentations highlighting humanitarian efforts and promoting transparent, accountable aid.',
      ar: 'تصميم وإدارة المحتوى البصري والبيانات لإعداد عروض تقديمية واضحة ومؤثرة تبرز الجهود الإنسانية وتدعم الشفافية والمساءلة أمام الشركاء.',
    },
    achievements: {
      en: [
        'Lead data analysis and visual strategy alignment for executive stakeholder presentations.',
        'Ensure rigorous information accuracy across high-visibility humanitarian reports and briefings.',
        'Bridge graphic design craft with structured data handling to communicate field impact clearly.',
      ],
      ar: [
        'قيادة تحليل البيانات ومواءمة الاستراتيجية البصرية للعروض التنفيذية المقدمة للشركاء.',
        'ضمان دقة المعلومات وموثوقيتها في التقارير والإحاطات الإنسانية عالية الأهمية.',
        'الدمج بين التصميم الجرافيكي ومعالجة البيانات لتوضيح الأثر الميداني بفعالية.',
      ],
    },
  },
  {
    id: 'exp-rahal',
    track: 'media',
    dateRange: { en: 'Sep 2022 — Sep 2024', ar: 'سبتمبر 2022 — سبتمبر 2024' },
    role: { en: 'Art Director', ar: 'مدير فني (Art Director)' },
    organization: { en: 'Rahal Group Capital', ar: 'مجموعة رحال كابيتال' },
    location: { en: 'Corporate & Investment', ar: 'القطاع الاستثماري' },
    summary: {
      en: 'Oversaw the visual and artistic direction of company projects, guiding a team of designers to deliver compelling, brand-consistent outputs across print and digital media.',
      ar: 'الإشراف على التوجيه الفني والبصري لمشاريع المجموعة وقيادة فريق من المصممين لإنتاج أعمال إبداعية متناسقة عبر مختلف الوسائط.',
    },
    achievements: {
      en: [
        'Conceptualized and implemented unified design strategies across all corporate initiatives.',
        'Safeguarded brand consistency and visual quality standards across marketing materials.',
        'Collaborated with cross-functional departments to elevate company image and audience engagement.',
      ],
      ar: [
        'تطوير وتنفيذ استراتيجيات تصميم موحدة لجميع مبادرات ومشاريع المجموعة.',
        'ضمان اتساق الهوية البصرية وجودة المواد التسويقية والعروض المؤسسية.',
        'التعاون مع مختلف الأقسام لتعزيز صورة الشركة ورفع تفاعل الجمهور.',
      ],
    },
  },
  {
    id: 'exp-acu',
    track: 'media',
    dateRange: { en: 'Mar 2020 — Sep 2022', ar: 'مارس 2020 — سبتمبر 2022' },
    role: { en: 'Senior Media Officer', ar: 'مسؤول إعلام أول' },
    organization: { en: 'Assistance Coordination Unit (ACU)', ar: 'وحدة تنسيق الدعم (ACU)' },
    location: { en: 'Humanitarian NGO', ar: 'منظمة إنسانية' },
    summary: {
      en: 'Led media and communications efforts promoting NGO initiatives and achievements to global audiences through strategic storytelling, PR, and multi-platform content production.',
      ar: 'قيادة جهود الإعلام والاتصال للتعريف بمبادرات وإنجازات المنظمة أمام الجمهور العالمي عبر السرد القصصي والعلاقات العامة وإنتاج المحتوى.',
    },
    achievements: {
      en: [
        'Crafted media strategies, managed public relations activities, and directed multi-platform content.',
        'Collaborated across departments to ensure cohesive institutional messaging and advocacy visibility.',
        'Recognized with the Best Trainer Award by ACU in 2020.',
      ],
      ar: [
        'إعداد الاستراتيجيات الإعلامية وإدارة أنشطة العلاقات العامة والإشراف على الإنتاج عبر المنصات.',
        'التنسيق مع الإدارات المختلفة لتوحيد الرسالة الإعلامية وتعزيز جهود المناصرة.',
        'نال جائزة أفضل مدرب (Best Trainer Award) من وحدة تنسيق الدعم عام 2020.',
      ],
    },
  },
  {
    id: 'exp-burency',
    track: 'media',
    dateRange: { en: 'Mar 2019 — Sep 2022', ar: 'مارس 2019 — سبتمبر 2022' },
    role: { en: 'Media Manager', ar: 'مدير إعلامي (Media Manager)' },
    organization: { en: 'Burency', ar: 'بورينسي (Burency)' },
    location: { en: 'Fintech & Digital Assets', ar: 'التقنية المالية' },
    summary: {
      en: 'Crafted and executed media strategies promoting the company’s cryptocurrency offerings, managing public relations, digital platform content, and brand visibility.',
      ar: 'وضع وتنفيذ استراتيجيات الإعلام للترويج لخدمات الشركة في مجال العملات الرقمية، وإدارة العلاقات العامة ومحتوى المنصات الرقمية.',
    },
    achievements: {
      en: [
        'Aligned digital media trends and fintech messaging with commercial growth targets.',
        'Built engaging digital content and stakeholder communications across social platforms.',
      ],
      ar: [
        'مواءمة اتجاهات الإعلام الرقمي والخطاب المالي مع الأهداف التسويقية للشركة.',
        'إنتاج محتوى رقمي متكامل وتعزيز التفاعل مع أصحاب المصلحة والجمهور.',
      ],
    },
  },
  {
    id: 'exp-child-guardians',
    track: 'media',
    dateRange: { en: 'Jan 2019 — Jan 2020', ar: 'يناير 2019 — يناير 2020' },
    role: { en: 'Art Director', ar: 'مدير فني (Art Director)' },
    organization: { en: 'Child Guardians (NGO)', ar: 'منظمة Child Guardians' },
    location: { en: 'Child Rights Advocacy', ar: 'حماية ومناصرة الطفولة' },
    summary: {
      en: 'Led creative development and execution of visual communications advocating for children’s rights across campaigns, educational materials, and NGO outreach.',
      ar: 'قيادة التطوير الإبداعي والتنفيذ البصري للاتصال الداعم لحماية حقوق الطفل عبر الحملات والمواد التوعوية والتعليمية.',
    },
    achievements: {
      en: [
        'Guided a creative team to craft sensitive, powerful visuals aligned with child-protection values.',
        'Partnered with internal departments to deliver cohesive, purpose-driven graphical content.',
      ],
      ar: [
        'توجيه الفريق الإبداعي لإنتاج تصاميم حساسة ومؤثرة تنسجم مع قيم حماية الطفولة.',
        'التعاون مع مختلف الأقسام لتنفيذ محتوى بصري متماسك وهادف.',
      ],
    },
  },
  {
    id: 'exp-nedaa-post',
    track: 'media',
    dateRange: { en: 'Jan 2018 — Mar 2019', ar: 'يناير 2018 — مارس 2019' },
    role: { en: 'Graphic Designer', ar: 'مصمم جرافيك' },
    organization: { en: 'Nedaa Post', ar: 'نداء بوست (Nedaa Post)' },
    location: { en: 'Digital Journalism', ar: 'الإعلام الصحفي' },
    summary: {
      en: 'Created visual content enhancing news stories and digital campaigns, designing journalistic infographics, social media graphics, and editorial illustrations.',
      ar: 'تصميم المحتوى البصري الداعم للأخبار والحملات الرقمية بما يشمل الإنفوجرافيك الصحفي ورسومات التواصل الاجتماعي والرسوم التحريرية.',
    },
    achievements: {
      en: [
        'Collaborated daily with journalists and editors to visualize complex breaking information.',
        'Maintained consistent newsroom visual branding across high-volume digital outputs.',
      ],
      ar: [
        'التعاون اليومي مع الصحفيين والمحررين لتحويل المعلومات المعقدة إلى محتوى بصري واضح.',
        'الحفاظ على اتساق الهوية البصرية للمؤسسة الإعلامية عبر كافة المخرجات الرقمية.',
      ],
    },
  },
  {
    id: 'exp-mandat',
    track: 'media',
    dateRange: { en: 'Mar 2015 — Dec 2017', ar: 'مارس 2015 — ديسمبر 2017' },
    role: { en: 'Media Coordinator', ar: 'منسق إعلامي' },
    organization: { en: 'Mandat International', ar: 'ماندا إنترناشونال (Mandat International)' },
    location: { en: 'International NGO', ar: 'منظمة دولية' },
    summary: {
      en: 'Managed media strategies, public relations, content coordination, and social media outreach across global platforms to raise awareness of organizational initiatives.',
      ar: 'إدارة الاستراتيجيات الإعلامية والعلاقات العامة وتنسيق إنتاج المحتوى ومنصات التواصل لتعزيز حضور مبادرات المنظمة عالمياً.',
    },
    achievements: {
      en: [
        'Coordinated global content creation, media outreach, and mission-aligned communications.',
        'Expanded international visibility and audience engagement across digital platforms.',
      ],
      ar: [
        'تنسيق إنتاج المحتوى والتواصل الإعلامي بما يتوافق مع رسالة المنظمة وأهدافها.',
        'توسيع الانتشار الدولي والتفاعل مع الجمهور عبر المنصات الرقمية.',
      ],
    },
  },
  {
    id: 'exp-syria-inside',
    track: 'media',
    dateRange: { en: 'Jan 2014 — Feb 2015', ar: 'يناير 2014 — فبراير 2015' },
    role: { en: 'Data Visualizer', ar: 'مختص عرض البيانات البصرية' },
    organization: { en: 'Syria Inside', ar: 'سوريا من الداخل (Syria Inside)' },
    location: { en: 'Analytical Reporting', ar: 'التقارير والتحليل' },
    summary: {
      en: 'Transformed complex datasets into clear, impactful charts, maps, and infographics supporting analytical reporting and accessible public insights.',
      ar: 'تحويل مجموعات البيانات المعقدة إلى رسوم بيانية وخرائط وإنفوجرافيك واضحة ومؤثرة لدعم التقارير التحليلية.',
    },
    achievements: {
      en: [
        'Built intuitive charts, analytical maps, and visual trend summaries from raw datasets.',
        'Balanced rigorous data interpretation with clean graphic design clarity.',
      ],
      ar: [
        'إنتاج مخططات وخرائط تحليلية واضحة تعرض الاتجاهات والمؤشرات بدقة.',
        'الموازنة بين دقة قراءة البيانات وجماليات التصميم الجرافيكي.',
      ],
    },
  },
  {
    id: 'exp-geo-expertise',
    track: 'media',
    dateRange: { en: 'Jun 2013 — Jan 2014', ar: 'يونيو 2013 — يناير 2014' },
    role: { en: 'Graphic Designer', ar: 'مصمم جرافيك' },
    organization: { en: 'Geo Expertise', ar: 'جيو إكسبرتيز (Geo Expertise)' },
    location: { en: 'Environmental & Geographic', ar: 'الأبحاث الجغرافية والبيئية' },
    summary: {
      en: 'Specialized in geographical and environmental visual content, collaborating with environmental scientists to design maps, data visualizations, and informational brochures.',
      ar: 'التخصص في إنتاج المحتوى البصري الجغرافي والبيئي بالتعاون مع الباحثين لتصميم الخرائط وعروض البيانات والمطويات العلمية.',
    },
    achievements: {
      en: [
        'Produced scientifically accurate maps and visual research brochures for environmental advocacy.',
        'Translated technical environmental studies into accessible educational visuals.',
      ],
      ar: [
        'إنتاج خرائط دقيقة علمياً ومطويات بحثية لدعم المناصرة والتوعية البيئية.',
        'تبسيط الدراسات البيئية التقنية إلى مواد بصرية تعليمية جذابة.',
      ],
    },
  },

  // ==================== TRAINING & TEACHING EXPERIENCES (3) ====================
  {
    id: 'train-israr',
    track: 'training',
    dateRange: { en: 'Mar 2019 — Sep 2019', ar: 'مارس 2019 — سبتمبر 2019' },
    role: { en: '3D Modeling Trainer', ar: 'مدرب نمذجة ثلاثية الأبعاد (3D Modeling)' },
    organization: { en: 'ISRAR Project', ar: 'مشروع إصرار (ISRAR Project)' },
    location: { en: 'Training & Mentorship', ar: 'التدريب والإرشاد' },
    summary: {
      en: 'Developed and led practical 3D modeling training sessions, authoring comprehensive curricula and mentoring participants across diverse skill levels.',
      ar: 'إعداد وتقديم جلسات تدريبية عملية في النمذجة ثلاثية الأبعاد وتطوير مناهج شاملة وتوجيه المتدربين باختلاف مستوياتهم.',
    },
    achievements: {
      en: [
        'Created structured 3D modeling curricula blending software mastery with real design projects.',
        'Adapted mentorship and hands-on pedagogy to maximize participant outcomes.',
      ],
      ar: [
        'تأليف مناهج تدريبية عملية تجمع بين مهارات البرامج والتطبيق التصميمي الحقيقي.',
        'تكييف أساليب التدريب والإرشاد الفردي لضمان تطور مهارات جميع المشاركين.',
      ],
    },
  },
  {
    id: 'train-irc',
    track: 'training',
    dateRange: { en: 'Jun 2014 — Jan 2016', ar: 'يونيو 2014 — يناير 2016' },
    role: { en: 'Graphic Design Instructor', ar: 'مدرب تصميم جرافيكي' },
    organization: { en: 'International Rescue Committee (IRC)', ar: 'لجنة الإنقاذ الدولية (IRC)' },
    location: { en: 'Vocational Education', ar: 'التدريب المهني' },
    summary: {
      en: 'Taught graphic design fundamentals, software skills, typography, layout, and digital imaging through hands-on studio projects and structured critique.',
      ar: 'تدريس أساسيات التصميم الجرافيكي ومهارات البرامج والتيبوغرافيا وتنسيق الصفحات والمعالجة الرقمية عبر تطبيقات عملية وتقييم مستمر.',
    },
    achievements: {
      en: [
        'Designed full lesson plans progressing from typography & layout to advanced digital imaging.',
        'Evaluated student portfolios and mentored learners toward independent creative work.',
      ],
      ar: [
        'إعداد خطط دروس متكاملة تبدأ من التيبوغرافيا والتكوين وصولاً للمعالجة الرقمية المتقدمة.',
        'تقييم أعمال الطلاب وتوجيههم لبناء قدرات تصميمية ونقدية مستقلة.',
      ],
    },
  },
  {
    id: 'train-homs-league',
    track: 'training',
    dateRange: { en: 'Jan 2014 — Dec 2014', ar: 'يناير 2014 — ديسمبر 2014' },
    role: { en: 'Branding Instructor', ar: 'مدرب بناء الهويات البصرية (Branding)' },
    organization: { en: 'HOMS League', ar: 'رابطة حمص (HOMS League)' },
    location: { en: 'Branding & Identity', ar: 'الهوية البصرية' },
    summary: {
      en: 'Taught branding fundamentals and advanced identity strategies, guiding students through brand psychology, market trends, and end-to-end brand systems.',
      ar: 'تدريس أساسيات واستراتيجيات بناء الهوية التجارية المتقدمة، وتوجيه الطلاب في سيكولوجية العلامة التجارية واتجاهات السوق.',
    },
    achievements: {
      en: [
        'Authored branding curriculum covering brand strategy, psychology, and visual identity craft.',
        'Guided and reviewed student identity projects from concept to brand communication.',
      ],
      ar: [
        'تصميم منهج متكامل يغطي استراتيجية العلامة التجارية وسيكولوجية الهوية البصرية.',
        'الإشراف على مشاريع التخرج وتقييم فعالية التواصل البصري لدى الطلاب.',
      ],
    },
  },

  // ==================== REMOTE & CONSULTING EXPERIENCES (6) ====================
  {
    id: 'rem-babil-fx',
    track: 'remote',
    dateRange: { en: 'Remote Consulting', ar: 'استشارة عن بُعد' },
    role: { en: 'Professional Consultant', ar: 'مستشار إعلامي محترف' },
    organization: { en: 'Babil FX', ar: 'بابل إف إكس (Babil FX)' },
    location: { en: 'Remote', ar: 'عن بُعد' },
    summary: {
      en: 'Developed media strategies and content plans to strengthen digital presence, advising marketing teams on media best practices and cohesive brand messaging.',
      ar: 'تطوير استراتيجيات الإعلام وخطط المحتوى لتعزيز الحضور الرقمي وتقديم الاستشارات لفرق التسويق لتوحيد رسالة العلامة.',
    },
    achievements: {
      en: [
        'Aligned digital content planning directly with core commercial and branding objectives.',
        'Guided internal marketing teams on best-practice visual and media workflows.',
      ],
      ar: [
        'ربط خطط المحتوى الرقمي مباشرة بأهداف العمل والهوية التجارية.',
        'توجيه فرق التسويق نحو أفضل الممارسات الإعلامية والبصرية.',
      ],
    },
  },
  {
    id: 'rem-global-justice',
    track: 'remote',
    dateRange: { en: 'Remote Leadership', ar: 'قيادة عن بُعد' },
    role: { en: 'Art Director', ar: 'مدير فني (Art Director)' },
    organization: { en: 'Global Justice', ar: 'العدالة العالمية (Global Justice)' },
    location: { en: 'Remote', ar: 'عن بُعد' },
    summary: {
      en: 'Led creative strategy and design production for advocacy campaigns, directing a design team to communicate global justice issues with visual impact.',
      ar: 'قيادة الاستراتيجية الإبداعية والإنتاج البصري لحملات المناصرة وتوجيه فريق التصميم لتوصيل قضايا العدالة العالمية بفعالية.',
    },
    achievements: {
      en: [
        'Directed high-impact campaign visuals tailored for international advocacy outreach.',
        'Coordinated remote creative production ensuring strong narrative and visual alignment.',
      ],
      ar: [
        'إخراج حملات بصرية مؤثرة مخصصة للمناصرة والتوعية الدولية.',
        'تنسيق الإنتاج الإبداعي عن بُعد بانسجام بصري وسردي عالٍ.',
      ],
    },
  },
  {
    id: 'rem-rg-gold',
    track: 'remote',
    dateRange: { en: 'Remote Brand Project', ar: 'مشروع هوية عن بُعد' },
    role: { en: 'Brand Developer', ar: 'مطور هوية تجارية (Brand Developer)' },
    organization: { en: 'RG Gold', ar: 'RG Gold' },
    location: { en: 'Remote', ar: 'عن بُعد' },
    summary: {
      en: 'Spearheaded the development and refinement of the brand’s visual identity, crafting brand elements and marketing collateral with cross-channel consistency.',
      ar: 'قيادة تطوير وصقل الهوية التجارية للعلامة وتصميم عناصر الهوية والمواد التسويقية باتساق كامل عبر القنوات.',
    },
    achievements: {
      en: [
        'Built cohesive identity elements engineered to resonate with the target luxury market.',
        'Collaborated with marketing teams to ensure visual consistency across touchpoints.',
      ],
      ar: [
        'تطوير عناصر هوية متماسكة تخاطب السوق المستهدف بأناقة واحترافية.',
        'التعاون مع فرق التسويق لضمان توحيد الهوية في جميع المواد.',
      ],
    },
  },
  {
    id: 'rem-onsur',
    track: 'remote',
    dateRange: { en: 'Remote Design', ar: 'تصميم عن بُعد' },
    role: { en: 'Graphic Designer', ar: 'مصمم جرافيك' },
    organization: { en: 'Onsur', ar: 'منظمة عنصر (Onsur)' },
    location: { en: 'Remote', ar: 'عن بُعد' },
    summary: {
      en: 'Designed engaging educational visuals and promotional materials tailored for young learners, supporting community education and institutional outreach.',
      ar: 'تصميم مواد بصرية تعليمية وترويجية جذابة مخصصة للناشئة لدعم البرامج التعليمية ورسالة المؤسسة.',
    },
    achievements: {
      en: [
        'Crafted approachable, vibrant educational layouts supporting learning engagement.',
        'Delivered cohesive visual assets for digital pages and print initiatives.',
      ],
      ar: [
        'ابتكار تصاميم تعليمية مشوقة تعزز تفاعل المتعلمين الصغار.',
        'تزويد المنصات الرقمية والمطبوعات بمواد بصرية متناسقة.',
      ],
    },
  },
  {
    id: 'rem-smart-kids',
    track: 'remote',
    dateRange: { en: 'Remote Design', ar: 'تصميم عن بُعد' },
    role: { en: 'Graphic Designer', ar: 'مصمم جرافيك' },
    organization: { en: 'Smart Kids', ar: 'سمارت كيدز (Smart Kids)' },
    location: { en: 'Remote', ar: 'عن بُعد' },
    summary: {
      en: 'Created friendly educational visuals and promotional materials tailored for early learners, enhancing both classroom environments and parent outreach.',
      ar: 'تصميم مواد تعليمية وترويجية مبهجة مخصصة لمرحلة الطفولة المبكرة لتعزيز البيئة التعليمية وأهداف الروضة.',
    },
    achievements: {
      en: [
        'Developed playful, clear visual materials aligned with early-childhood educational goals.',
      ],
      ar: [
        'تطوير مواد بصرية واضحة وجذابة تنسجم مع الأهداف التربوية لرياض الأطفال.',
      ],
    },
  },
  {
    id: 'rem-syria-edu',
    track: 'remote',
    dateRange: { en: 'Documentation & Media', ar: 'توثيق وتصوير' },
    role: { en: 'Photographer', ar: 'مصور فوتوغرافي' },
    organization: { en: 'Syria Education Committee', ar: 'هيئة التعليم السورية' },
    location: { en: 'Field & Remote', ar: 'ميداني وعن بُعد' },
    summary: {
      en: 'Captured compelling documentary photography highlighting educational programs and events for institutional reporting, awareness campaigns, and community support.',
      ar: 'توثيق البرامج والفعاليات التعليمية فوتوغرافياً لإنتاج محتوى بصري مؤثر للتقارير وحملات التوعية ودعم المبادرات التعليمية.',
    },
    achievements: {
      en: [
        'Documented community education activities with authentic, report-ready visual storytelling.',
      ],
      ar: [
        'توثيق الأنشطة التعليمية بسرد فوتوغرافي أصيل ومؤثر للتقارير والحملات.',
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-bba',
    year: '2024',
    degree: {
      en: 'Bachelor in Business Administration',
      ar: 'بكالوريوس في إدارة الأعمال',
    },
    institution: {
      en: 'University of the People — Open Education',
      ar: 'جامعة الشعب (University of the People) — التعليم المفتوح',
    },
    location: { en: 'Online / International', ar: 'تعليم دولي مفتوح' },
    summary: {
      en: 'Focused on management, finance, marketing, and strategic planning, building a practical understanding of business operations adaptable across organizations.',
      ar: 'تركيز على مبادئ الإدارة والمالية والتسويق والتخطيط الاستراتيجي، مما عزز الفهم العملي والنظري لعمليات الأعمال وإدارة المؤسسات.',
    },
    accentColor: '#E5A952',
  },
  {
    id: 'edu-media',
    year: '2022',
    degree: {
      en: 'Bachelor in Media & Communication',
      ar: 'بكالوريوس في الإعلام والاتصال',
    },
    institution: {
      en: 'Anadolu University — Open Education',
      ar: 'جامعة الأناضول — التعليم المفتوح',
    },
    location: { en: 'Turkey', ar: 'تركيا' },
    summary: {
      en: 'Built comprehensive grounding in media theory, social media management, digital content creation, and strategic public communication.',
      ar: 'تأسيس أكاديمي متكامل في نظريات الإعلام وإدارة منصات التواصل الاجتماعي وصناعة المحتوى والاتصال الاستراتيجي.',
    },
    accentColor: '#2B7A9E',
  },
  {
    id: 'edu-architecture',
    year: '2020',
    degree: {
      en: 'Bachelor in Architecture',
      ar: 'بكالوريوس في الهندسة المعمارية',
    },
    institution: {
      en: 'Gaziantep University',
      ar: 'جامعة غازي عنتاب',
    },
    location: { en: 'Gaziantep, Turkey', ar: 'غازي عنتاب، تركيا' },
    summary: {
      en: 'Deep grounding in architectural design principles, sustainable spatial solutions, and CAD/3D software — creating aesthetically pleasing, functional designs that serve communities.',
      ar: 'فهم عميق لمبادئ التصميم المعماري والحلول المستدامة وإتقان البرمجيات الهندسية وثلاثية الأبعاد لابتكار تصاميم وظيفية وجمالية تخدم المجتمع.',
    },
    accentColor: '#C46243',
  },
];

export const SOFTWARE_SKILLS: SoftwareSkill[] = [
  { name: 'Adobe Illustrator', category: { en: 'Vector & Branding', ar: 'الهوية والفيكتور' }, level: 96 },
  { name: 'Adobe Photoshop', category: { en: 'Imaging & Art Direction', ar: 'المعالجة والإخراج' }, level: 92 },
  { name: 'Adobe InDesign', category: { en: 'Editorial & Print', ar: 'المطبوعات والتقارير' }, level: 88 },
  { name: 'Rhinoceros 7', category: { en: '3D & Architecture', ar: 'النمذجة المعمارية' }, level: 86 },
  { name: 'AutoCad', category: { en: 'Architectural CAD', ar: 'الرسم الهندسي' }, level: 84 },
  { name: 'Adobe After Effects', category: { en: 'Motion Graphics', ar: 'الموشن جرافيك' }, level: 80 },
  { name: 'Adobe Premiere', category: { en: 'Video Editing', ar: 'مونتاج الفيديو' }, level: 78 },
  { name: 'Blender 3D', category: { en: '3D Modeling & Render', ar: 'التصميم ثلاثي الأبعاد' }, level: 74 },
  { name: 'Lumion', category: { en: 'Architectural Visualization', ar: 'الإظهار المعماري' }, level: 72 },
];

export const CORE_SKILLS: CoreSkillItem[] = [
  {
    id: 'content-making',
    title: { en: 'Content Making', ar: 'صناعة المحتوى' },
    detail: { en: 'For Social Media and Websites', ar: 'لمنصات التواصل الاجتماعي والمواقع' },
  },
  {
    id: 'data-analysis',
    title: { en: 'Data Analysis', ar: 'تحليل البيانات' },
    detail: { en: 'Using Excel and Power BI', ar: 'باستخدام Excel وPower BI' },
  },
  {
    id: 'branding',
    title: { en: 'Branding', ar: 'بناء الهوية التجارية' },
    detail: { en: 'Slogans, Identity, and Coloring', ar: 'الشعارات، الهوية، والأنظمة اللونية' },
  },
  {
    id: 'photography',
    title: { en: 'Photography', ar: 'التصوير الفوتوغرافي' },
    detail: { en: 'Using Modern Photography Techniques', ar: 'باستخدام تقنيات التصوير الحديثة' },
  },
  {
    id: 'digital-marketing',
    title: { en: 'Digital Marketing', ar: 'التسويق الرقمي' },
    detail: { en: 'Using Google AdWords', ar: 'باستخدام إعلانات Google AdWords' },
  },
  {
    id: '3d-modeling',
    title: { en: '3D Modeling', ar: 'النمذجة ثلاثية الأبعاد' },
    detail: { en: 'For Social Media and Websites', ar: 'لمنصات التواصل الاجتماعي والمواقع' },
  },
  {
    id: 'social-management',
    title: { en: 'Social Media Management', ar: 'إدارة وسائل التواصل' },
    detail: { en: 'Creative Content and Post Design', ar: 'المحتوى الإبداعي وتصميم المنشورات' },
  },
  {
    id: 'survey-packaging',
    title: { en: 'Survey & Packaging Design', ar: 'تصميم الاستبيانات والعبوات' },
    detail: { en: 'Packaging Designing and Implementation', ar: 'تصميم العبوات والتنفيذ الميداني' },
  },
];

export const AWARDS: AwardItem[] = [
  // ==================== REAL ACHIEVEMENTS (3) ====================
  {
    id: 'ach-best-trainer',
    year: '2020',
    type: 'award',
    title: { en: 'Best Trainer Award', ar: 'جائزة أفضل مدرب (Best Trainer Award)' },
    issuer: { en: 'Assistance Coordination Unit (ACU)', ar: 'وحدة تنسيق الدعم (ACU)' },
    credentialCode: 'ACU · 2020',
    summary: {
      en: 'Awarded in recognition of excellence in curriculum delivery, mentorship, and practical capacity building.',
      ar: 'تقديراً للتميز في تقديم البرامج التدريبية والإرشاد وبناء القدرات العملية.',
    },
    accentColor: '#C46243',
  },
  {
    id: 'ach-kudra-funding',
    year: '2019',
    type: 'award',
    title: { en: 'Won Funding for My Project', ar: 'الفوز بتمويل لمشروعي الريادي' },
    issuer: { en: 'Kudra', ar: 'مؤسسة قدرة (Kudra)' },
    credentialCode: 'KUDRA · 2019',
    summary: {
      en: 'Selected to receive project funding following competitive evaluation of business viability, creativity, and community value.',
      ar: 'اختيار المشروع للحصول على التمويل بعد تقييم تنافسي للجدوى الإبداعية والأثر المجتمعي.',
    },
    accentColor: '#E5A952',
  },
  {
    id: 'ach-spark-entrepreneur',
    year: '2018',
    type: 'award',
    title: { en: 'Best Entrepreneurial Project', ar: 'أفضل مشروع ريادي (Best Entrepreneurial Project)' },
    issuer: { en: 'Spark', ar: 'مؤسسة سبارك (Spark)' },
    credentialCode: 'SPARK · 2018',
    summary: {
      en: 'Recognized as Best Entrepreneurial Project for innovative design thinking and practical execution.',
      ar: 'نال لقب أفضل مشروع ريادي تقديراً للابتكار التصميمي والتنفيذ العملي.',
    },
    accentColor: '#2B7A9E',
  },

  // ==================== REAL COURSES (9) ====================
  {
    id: 'course-adv-gd',
    year: 'Course',
    type: 'course',
    title: { en: 'Advanced Graphic Design Techniques', ar: 'تقنيات التصميم الجرافيكي المتقدمة' },
    issuer: { en: 'Typography, Layout & Color Theory', ar: 'التيبوغرافيا، التكوين، ونظرية الألوان' },
    credentialCode: 'DESIGN',
    summary: {
      en: 'Explored advanced graphic design concepts including typography, layout, and color theory using industry-standard software across media platforms.',
      ar: 'استكشاف المفاهيم المتقدمة في التصميم الجرافيكي بما في ذلك التيبوغرافيا وتنسيق الصفحات ونظرية الألوان.',
    },
    accentColor: '#C46243',
  },
  {
    id: 'course-digital-media',
    year: 'Course',
    type: 'course',
    title: { en: 'Digital Media Strategies', ar: 'استراتيجيات الإعلام الرقمي' },
    issuer: { en: 'Social Media, Web & Analytics', ar: 'التواصل الاجتماعي، الويب والتحليلات' },
    credentialCode: 'MEDIA',
    summary: {
      en: 'Covered development and implementation of digital media strategies across social media, websites, and email campaigns focused on measurable engagement.',
      ar: 'بناء وتنفيذ استراتيجيات الإعلام الرقمي عبر المنصات والمواقع وحملات البريد بالاعتماد على التحليلات.',
    },
    accentColor: '#2B7A9E',
  },
  {
    id: 'course-branding',
    year: 'Course',
    type: 'course',
    title: { en: 'Creative Branding Solutions', ar: 'حلول بناء الهوية الإبداعية' },
    issuer: { en: 'Brand Strategy & Guidelines', ar: 'استراتيجية العلامة وأدلة الهوية' },
    credentialCode: 'BRAND',
    summary: {
      en: 'Applied strategic thinking to design logos, develop brand guidelines, and create cohesive marketing materials that resonate with target audiences.',
      ar: 'تطبيق التفكير الاستراتيجي لتصميم الشعارات وتطوير أدلة الهوية والمواد التسويقية المتماسكة.',
    },
    accentColor: '#E5A952',
  },
  {
    id: 'course-adobe',
    year: 'Course',
    type: 'course',
    title: { en: 'Mastering Adobe Creative Suite', ar: 'إتقان حزمة Adobe الإبداعية' },
    issuer: { en: 'Photoshop, Illustrator & InDesign', ar: 'فوتوشوب، إليستريتور وإنديزاين' },
    credentialCode: 'ADOBE',
    summary: {
      en: 'Practical mastery of Photoshop, Illustrator, and InDesign covering photo editing, vector graphics, and professional layout production.',
      ar: 'إتقان عملي لتطبيقات Photoshop وIllustrator وInDesign في تعديل الصور والرسوم المتجهة وإخراج المطبوعات.',
    },
    accentColor: '#C46243',
  },
  {
    id: 'course-uxui',
    year: 'Course',
    type: 'course',
    title: { en: 'UX/UI Design Principles', ar: 'مبادئ تصميم تجربة وواجهة المستخدم UX/UI' },
    issuer: { en: 'User-Centered Web & Mobile Interfaces', ar: 'واجهات الويب والتطبيقات' },
    credentialCode: 'UX / UI',
    summary: {
      en: 'Fundamentals of user experience and interface design focused on effective, aesthetically pleasing web and mobile applications.',
      ar: 'أساسيات تجربة المستخدم وتصميم واجهات المواقع وتطبيقات الجوال وفق التصميم المتمحور حول الإنسان.',
    },
    accentColor: '#2B7A9E',
  },
  {
    id: 'course-data-viz',
    year: 'Course',
    type: 'course',
    title: { en: 'Data Visualization and Infographics', ar: 'تصوير البيانات وتصميم الإنفوجرافيك' },
    issuer: { en: 'Tableau & Adobe Illustrator', ar: 'Tableau وAdobe Illustrator' },
    credentialCode: 'DATA VIZ',
    summary: {
      en: 'Techniques for presenting complex datasets through clear, compelling visual stories using Tableau and Adobe Illustrator.',
      ar: 'أساليب عرض البيانات المعقدة بصرياً عبر Tableau وAdobe Illustrator لتبسيط المعلومات وسرد القصص الرقمية.',
    },
    accentColor: '#2B7A9E',
  },
  {
    id: 'course-content',
    year: 'Course',
    type: 'course',
    title: { en: 'Content Creation for Digital Marketing', ar: 'صناعة المحتوى للتسويق الرقمي' },
    issuer: { en: 'Video Production & Web Copy', ar: 'إنتاج الفيديو والكتابة للويب' },
    credentialCode: 'CONTENT',
    summary: {
      en: 'Digital content creation spanning video production to web storytelling aligned with marketing goals and audience engagement.',
      ar: 'صناعة المحتوى الرقمي من إنتاج الفيديو إلى الكتابة للويب بما يخدم الأهداف التسويقية.',
    },
    accentColor: '#E5A952',
  },
  {
    id: 'course-pm',
    year: 'Course',
    type: 'course',
    title: { en: 'Project Management for Creative Professionals', ar: 'إدارة المشاريع للمبدعين' },
    issuer: { en: 'Resource Planning & Team Delivery', ar: 'تخطيط الموارد وإدارة الفرق' },
    credentialCode: 'PM',
    summary: {
      en: 'Methodologies and tools for managing creative projects covering resource planning, time management, and team collaboration.',
      ar: 'منهجيات وأدوات إدارة المشاريع الإبداعية وتخطيط الموارد والوقت والتعاون الجماعي.',
    },
    accentColor: '#C46243',
  },
  {
    id: 'course-3d',
    year: 'Course',
    type: 'course',
    title: { en: '3D Modeling and Animation Fundamentals', ar: 'أساسيات النمذجة والتحريك ثلاثي الأبعاد' },
    issuer: { en: 'Autodesk Maya & Blender', ar: 'Autodesk Maya وBlender' },
    credentialCode: '3D',
    summary: {
      en: 'Core principles of 3D modeling and animation using Autodesk Maya and Blender for films, visualizations, and interactive media.',
      ar: 'أساسيات بناء وتحريك المجسمات ثلاثية الأبعاد باستخدام Maya وBlender للعروض المرئية والأفلام.',
    },
    accentColor: '#2B7A9E',
  },
];
