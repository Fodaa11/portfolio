export type Language = "en" | "ar";

export interface Bilingual {
  en: string;
  ar: string;
}

export const personal = {
  name: { en: "Ahmed Mohammed Fouda", ar: "أحمد محمد فودة" },
  title: {
    en: "AI & ML Engineer | UI/UX Designer",
    ar: "مهندس ذكاء اصطناعي وتعلّم آلي | مصمم واجهات مستخدم",
  },
  email: "amfoda11@gmail.com",
  phone: "+20 103 037 3416",
  linkedin: "https://linkedin.com/in/ahmedfouda11",
  github: "https://github.com/Fodaa11",
  location: { en: "Mansoura, Egypt", ar: "المنصورة، مصر" },
  avatar: "https://avatars.githubusercontent.com/u/220623021?v=4",
};

export const summary: Bilingual = {
  en: "AI Engineering graduate specializing in Machine Learning, Computer Vision, and Generative AI. Skilled in Python, LLM integration, Retrieval-Augmented Generation (RAG), AI agents, and developing intelligent applications using modern AI frameworks. Experienced in building practical AI solutions across education, healthcare, and accessibility, with additional expertise in UI/UX design and web development. Passionate about developing scalable, impactful AI-powered solutions.",
  ar: "خريج هندسة الذكاء الاصطناعي، متخصص في تعلّم الآلة والرؤية الحاسوبية والذكاء الاصطناعي التوليدي. بارع في بايثون ودمج النماذج اللغوية الكبيرة (LLM) وأنظمة الاسترجاع المعزز (RAG) ووكلاء الذكاء الاصطناعي، وتطوير تطبيقات ذكية باستخدام أطر العمل الحديثة. ذو خبرة في بناء حلول ذكاء اصطناعي عملية في مجالات التعليم والرعاية الصحية وإتاحة الوصول، مع خبرة إضافية في تصميم واجهات المستخدم وتطوير الويب. شغوف بتطوير حلول ذكاء اصطناعي قابلة للتوسع وذات تأثير حقيقي.",
};

export interface SkillCategory {
  title: Bilingual;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" },
    icon: "Brain",
    skills: [
      "LLM Tool Calling",
      "RAG",
      "pgvector",
      "Prompt Engineering",
      "OpenAI API",
      "Gemini API",
      "Claude API",
      "Pydantic-AI",
      "Voice Agents (Gemini Live)",
      "OpenCV",
      "MediaPipe",
    ],
  },
  {
    title: { en: "Data Analysis", ar: "تحليل البيانات" },
    icon: "BarChart3",
    skills: [
      "Python",
      "SQL",
      "Data Cleansing",
      "NumPy",
      "Pandas",
      "Jupyter Notebooks",
      "Validation",
      "EDA",
    ],
  },
  {
    title: { en: "Data Visualization", ar: "تصور البيانات" },
    icon: "LineChart",
    skills: [
      "Seaborn",
      "Microsoft Power BI",
      "Tableau",
      "Power Query / DAX",
      "Web Scraping",
    ],
  },
  {
    title: { en: "Tools & Platforms", ar: "الأدوات والمنصات" },
    icon: "Wrench",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Notion",
      "Obsidian",
      "Claude Code",
      "Codex",
    ],
  },
  {
    title: { en: "Design & E-Commerce", ar: "التصميم والتجارة الإلكترونية" },
    icon: "Palette",
    skills: [
      "Figma",
      "Adobe XD",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "WordPress",
      "Salla",
      "Zid",
      "Shopify",
    ],
  },
];

export interface Experience {
  role: Bilingual;
  company: string;
  period: string;
  type: Bilingual;
  description: Bilingual[];
  tags: string[];
  gradient: string;
}

export const experiences: Experience[] = [
  {
    role: {
      en: "UI/UX Designer & E-Commerce Developer",
      ar: "مصمم واجهات مستخدم ومطوّر متاجر إلكترونية",
    },
    company: "Masar Agency",
    period: "Jul 2025 – Nov 2026",
    type: { en: "Work", ar: "عمل" },
    description: [
      {
        en: "Designed end-to-end user interfaces and experiences for web and mobile applications using Figma, user research, and usability insights.",
        ar: "تصميم واجهات وتجارب مستخدم شاملة لتطبيقات الويب والموبايل باستخدام Figma وأبحاث المستخدم ورؤى قابلية الاستخدام.",
      },
      {
        en: "Developed and launched 200+ e-commerce stores using Salla, tailoring storefronts to client requirements and business objectives.",
        ar: "تطوير وإطلاق أكثر من 200 متجر إلكتروني باستخدام سلة، مع تخصيص المتاجر لمتطلبات العملاء وأهداف الأعمال.",
      },
      {
        en: "Improved client conversion rates by up to 40% through optimized user journeys, responsive layouts, and mobile-first design.",
        ar: "تحسين معدلات التحويل للعملاء بنسبة تصل إلى 40% من خلال تحسين رحلات المستخدم والتصاميم المتجاوبة والتصميم المُحسّن للموبايل.",
      },
      {
        en: "Conducted usability testing to identify friction points and enhance navigation, accessibility, and overall user experience.",
        ar: "إجراء اختبارات قابلية الاستخدام لتحديد نقاط الاحتكاك وتحسين التنقل وإتاحة الوصول وتجربة المستخدم العامة.",
      },
      {
        en: "Collaborated with developers and cross-functional teams to ensure design feasibility, consistent implementation, and successful project delivery.",
        ar: "التعاون مع المطورين والفرق متعددة الوظائف لضمان قابلية تنفيذ التصميم والتنفيذ المتسق والتسليم الناجح للمشاريع.",
      },
    ],
    tags: ["Figma", "Salla", "E-Commerce", "UI/UX", "Mobile-First"],
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    role: {
      en: "AI & Machine Learning Diploma",
      ar: "دبلوم الذكاء الاصطناعي وتعلّم الآلة",
    },
    company: "Route Academy",
    period: "Jul 2025 – Nov 2025",
    type: { en: "Education", ar: "تعليم" },
    description: [
      {
        en: "Completed comprehensive training in Python, Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, and Natural Language Processing (NLP).",
        ar: "إتمام تدريب شامل في بايثون والذكاء الاصطناعي وتعلّم الآلة والتعلّم العميق والرؤية الحاسوبية ومعالجة اللغات الطبيعية (NLP).",
      },
      {
        en: "Performed exploratory data analysis (EDA), data cleaning, preprocessing, and visualization using Pandas, NumPy, Matplotlib, and Seaborn.",
        ar: "تنفيذ التحليل الاستكشافي للبيانات (EDA) وتنظيف البيانات والمعالجة المسبقة والتصور باستخدام Pandas وNumPy وMatplotlib وSeaborn.",
      },
      {
        en: "Applied supervised learning algorithms for regression and classification, including Linear Regression, Logistic Regression, KNN, Decision Trees, SVM, and Random Forest.",
        ar: "تطبيق خوارزميات التعلّم الخاضع للإشراف للانحدار والتصنيف، بما في ذلك الانحدار الخطي والانحدار اللوجستي وKNN وأشجار القرار وSVM والغابات العشوائية.",
      },
      {
        en: "Explored unsupervised learning techniques, including K-Means clustering and Principal Component Analysis (PCA).",
        ar: "استكشاف تقنيات التعلّم غير الخاضع للإشراف، بما في ذلك تجميع K-Means وتحليل المكونات الرئيسية (PCA).",
      },
      {
        en: "Practiced model evaluation, cross-validation, hyperparameter tuning, and techniques for handling imbalanced datasets.",
        ar: "التدريب على تقييم النماذج والتحقق المتقاطع وضبط المعاملات الفائقة وتقنيات التعامل مع مجموعات البيانات غير المتوازنة.",
      },
      {
        en: "Studied Artificial Neural Networks (ANNs), deep learning fundamentals, and neural network training techniques.",
        ar: "دراسة الشبكات العصبية الاصطناعية (ANNs) وأساسيات التعلّم العميق وتقنيات تدريب الشبكات العصبية.",
      },
    ],
    tags: ["Python", "Deep Learning", "NLP", "Scikit-learn", "EDA"],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    role: {
      en: "Machine Learning – Summer Internship",
      ar: "تعلّم الآلة – تدريب صيفي",
    },
    company: "National Telecom Institute (NTI)",
    period: "Jun 2025 – Jul 2025",
    type: { en: "Internship", ar: "تدريب" },
    description: [
      {
        en: "Completed a 120-hour training program, including 90 hours of technical training in AI and 30 hours of professional development.",
        ar: "إتمام برنامج تدريبي مدته 120 ساعة، شامل 90 ساعة تدريب فني في الذكاء الاصطناعي و30 ساعة تطوير مهني.",
      },
      {
        en: "Gained practical experience in Python programming for AI applications, deep learning fundamentals, and mathematical foundations of machine learning.",
        ar: "اكتساب خبرة عملية في برمجة بايثون لتطبيقات الذكاء الاصطناعي وأساسيات التعلّم العميق والأسس الرياضية لتعلّم الآلة.",
      },
      {
        en: "Explored neural network development using TensorFlow, with applications in image and speech recognition.",
        ar: "استكشاف تطوير الشبكات العصبية باستخدام TensorFlow، مع تطبيقات في التعرف على الصور والكلام.",
      },
      {
        en: "Gained introductory exposure to Huawei Cloud Enterprise Intelligence (EI) services and cloud-based AI technologies.",
        ar: "اكتساب تعريف مبدئي بخدمات Huawei Cloud Enterprise Intelligence (EI) وتقنيات الذكاء الاصطناعي السحابية.",
      },
    ],
    tags: ["TensorFlow", "Python", "Deep Learning", "Huawei Cloud"],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    role: {
      en: "Business Intelligence – Summer Internship",
      ar: "ذكاء الأعمال – تدريب صيفي",
    },
    company: "Information Technology Institute (ITI)",
    period: "Jul 2024 – Sep 2024",
    type: { en: "Internship", ar: "تدريب" },
    description: [
      {
        en: "Completed a 150-hour training program, including 90 hours of technical training and 60 hours of professional skills development.",
        ar: "إتمام برنامج تدريبي مدته 150 ساعة، شامل 90 ساعة تدريب فني و60 ساعة تطوير مهارات مهنية.",
      },
      {
        en: "Developed foundational knowledge of Business Intelligence, data analysis, data preparation, and data-driven decision-making.",
        ar: "تطوير معرفة أساسية بذكاء الأعمال وتحليل البيانات وإعداد البيانات واتخاذ القرارات المبنية على البيانات.",
      },
      {
        en: "Practiced data transformation, analysis, and visualization techniques to extract meaningful business insights.",
        ar: "التدرب على تقنيات تحويل البيانات وتحليلها وتصورها لاستخراج رؤى أعمال هادفة.",
      },
      {
        en: "Explored Business Intelligence workflows, reporting concepts, and analytical problem-solving.",
        ar: "استكشاف سير عمل ذكاء الأعمال ومفاهيم التقارير وحل المشكلات التحليلية.",
      },
    ],
    tags: ["BI", "Data Analysis", "Power BI", "Reporting"],
    gradient: "from-amber-500 to-orange-500",
  },
];

export interface Project {
  title: string;
  subtitle: Bilingual;
  description: Bilingual;
  features: Bilingual[];
  tech: string[];
  badge: Bilingual;
  gradient: string;
  emoji: string;
}

export const projects: Project[] = [
  {
    title: "Spinta",
    subtitle: {
      en: "AI Assistant for Football Coaching Staff",
      ar: "مساعد ذكاء اصطناعي لطاقم تدريب كرة القدم",
    },
    description: {
      en: "A football analytics and team management platform to support coaching staff in managing players, teams, match data, and training plans.",
      ar: "منصة تحليلات كرة قدم وإدارة فرق لدعم طاقم التدريب في إدارة اللاعبين والفرق وبيانات المباريات وخطط التدريب.",
    },
    features: [
      {
        en: "Final graduation project",
        ar: "مشروع تخرج نهائي",
      },
      {
        en: "Football analytics & team management",
        ar: "تحليلات كرة قدم وإدارة الفرق",
      },
      {
        en: "Training plan management",
        ar: "إدارة خطط التدريب",
      },
    ],
    tech: ["Python", "AI", "Analytics", "LLM"],
    badge: { en: "Final Graduation Project", ar: "مشروع تخرج نهائي" },
    gradient: "from-green-400 via-emerald-500 to-teal-600",
    emoji: "⚽",
  },
  {
    title: "SIR",
    subtitle: {
      en: "AI Quiz Generation & Grading Platform",
      ar: "منصة توليد وتصحيح الاختبارات بالذكاء الاصطناعي",
    },
    description: {
      en: "An AI-powered educational platform that automatically generates quizzes from uploaded PDF learning materials, with AI agents for question generation and real-time essay grading.",
      ar: "منصة تعليمية مدعومة بالذكاء الاصطناعي تولّد الاختبارات تلقائيًا من مواد التعلم المرفوعة بصيغة PDF، مع وكلاء ذكاء اصطناعي لتوليد الأسئلة وتصحيح المقالات في الوقت الفعلي.",
    },
    features: [
      {
        en: "2nd graduation project",
        ar: "مشروع تخرج الثاني",
      },
      {
        en: "AI agents for question generation",
        ar: "وكلاء ذكاء اصطناعي لتوليد الأسئلة",
      },
      {
        en: "Real-time essay grading",
        ar: "تصحيح المقالات في الوقت الفعلي",
      },
    ],
    tech: ["Python", "LLM", "AI Agents", "RAG", "Education"],
    badge: { en: "2nd Graduation Project", ar: "مشروع تخرج ثاني" },
    gradient: "from-violet-400 via-purple-500 to-fuchsia-600",
    emoji: "📝",
  },
  {
    title: "SAHLA",
    subtitle: {
      en: "Arabic Sign Language & Speech Translator",
      ar: "مترجم لغة الإشارة العربية والكلام",
    },
    description: {
      en: "An AI-powered mobile application designed to bridge communication gaps between Arabic Sign Language (ArSL) users and non-signers, with real-time translation between ArSL, text, and speech.",
      ar: "تطبيق موبايل مدعوم بالذكاء الاصطناعي مصمم لردم الفجوات في التواصل بين مستخدمي لغة الإشارة العربية (ArSL) وغيرهم، مع ترجمة فورية بين لغة الإشارة العربية والنص والكلام.",
    },
    features: [
      {
        en: "1st graduation project",
        ar: "مشروع تخرج الأول",
      },
      {
        en: "Real-time ArSL translation",
        ar: "ترجمة فورية للغة الإشارة العربية",
      },
      {
        en: "Accessibility-focused",
        ar: "يركز على إتاحة الوصول",
      },
    ],
    tech: ["OpenCV", "MediaPipe", "Computer Vision", "Mobile", "Accessibility"],
    badge: { en: "1st Graduation Project", ar: "مشروع تخرج أول" },
    gradient: "from-cyan-400 via-sky-500 to-blue-600",
    emoji: "🤟",
  },
  {
    title: "Bone Fracture Detection",
    subtitle: {
      en: "Medical Image Analysis with YOLO",
      ar: "تحليل الصور الطبية باستخدام YOLO",
    },
    description: {
      en: "A bone fracture detection system using Ultralytics YOLO to identify and classify fracture types from medical images, including comminuted, greenstick, and spiral fractures.",
      ar: "نظام كشف كسور العظام باستخدام Ultralytics YOLO لتحديد وتصنيف أنواع الكسور من الصور الطبية، بما في ذلك الكسور المفتتة والخضراء واللولبية.",
    },
    features: [
      {
        en: "YOLO-based detection",
        ar: "كشف باستخدام YOLO",
      },
      {
        en: "Multiple fracture classification",
        ar: "تصنيف أنواع متعددة من الكسور",
      },
      {
        en: "Streamlit interface",
        ar: "واجهة Streamlit",
      },
    ],
    tech: ["Python", "YOLO", "OpenCV", "Ultralytics", "Streamlit", "Healthcare"],
    badge: { en: "Computer Vision", ar: "رؤية حاسوبية" },
    gradient: "from-rose-400 via-red-500 to-orange-600",
    emoji: "🦴",
  },
  {
    title: "Heart Disease Classification",
    subtitle: {
      en: "ML-based Health Prediction",
      ar: "التنبؤ الصحي باستخدام تعلّم الآلة",
    },
    description: {
      en: "A machine learning classification project to predict the likelihood of heart disease using patient health and clinical data, applying data preprocessing, EDA, and classification model evaluation.",
      ar: "مشروع تصنيف بتعلّم الآلة للتنبؤ باحتمالية الإصابة بأمراض القلب باستخدام بيانات صحة المريض والبيانات السريرية، مع تطبيق المعالجة المسبقة للبيانات والتحليل الاستكشافي وتقييم نماذج التصنيف.",
    },
    features: [
      {
        en: "Classification model",
        ar: "نموذج تصنيف",
      },
      {
        en: "EDA & preprocessing",
        ar: "تحليل استكشافي ومعالجة مسبقة",
      },
      {
        en: "Healthcare application",
        ar: "تطبيق في الرعاية الصحية",
      },
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "EDA", "Healthcare"],
    badge: { en: "Machine Learning", ar: "تعلّم آلة" },
    gradient: "from-pink-400 via-rose-500 to-red-600",
    emoji: "❤️",
  },
];

export interface Education {
  degree: Bilingual;
  institution: string;
  period: string;
  detail: Bilingual;
  gpa: string;
}

export const education: Education[] = [
  {
    degree: {
      en: "Bachelor of Engineering – Artificial Intelligence Engineering",
      ar: "بكالوريوس هندسة – هندسة الذكاء الاصطناعي",
    },
    institution: "Faculty of Engineering, Mansoura University",
    period: "Sep 2021 – Jan 2026",
    detail: {
      en: "Specialized in Artificial Intelligence Engineering with focus on Machine Learning, Computer Vision, and Generative AI.",
      ar: "تخصص في هندسة الذكاء الاصطناعي مع التركيز على تعلّم الآلة والرؤية الحاسوبية والذكاء الاصطناعي التوليدي.",
    },
    gpa: "3.5",
  },
];

export interface Course {
  name: Bilingual;
  provider: string;
  date: string;
}

export const courses: Course[] = [
  {
    name: { en: "Getting Started with Deep Learning", ar: "مقدمة في التعلّم العميق" },
    provider: "NVIDIA",
    date: "Aug 2025",
  },
  {
    name: { en: "Applied Deep Learning", ar: "التعلّم العميق التطبيقي" },
    provider: "Mahara-Tech",
    date: "Sep 2024",
  },
  {
    name: { en: "Introduction to Python", ar: "مقدمة في بايثون" },
    provider: "DataCamp",
    date: "Nov 2023",
  },
];

export interface LanguageSkill {
  name: Bilingual;
  level: Bilingual;
  percent: number;
}

export const languages: LanguageSkill[] = [
  {
    name: { en: "Arabic", ar: "العربية" },
    level: { en: "Native", ar: "اللغة الأم" },
    percent: 100,
  },
  {
    name: { en: "English", ar: "الإنجليزية" },
    level: { en: "Proficient", ar: "بارع" },
    percent: 85,
  },
];

export interface NavItem {
  id: string;
  label: Bilingual;
}

export const navItems: NavItem[] = [
  { id: "home", label: { en: "Home", ar: "الرئيسية" } },
  { id: "about", label: { en: "About", ar: "نبذة" } },
  { id: "skills", label: { en: "Skills", ar: "المهارات" } },
  { id: "experience", label: { en: "Experience", ar: "الخبرات" } },
  { id: "projects", label: { en: "AI Projects", ar: "مشاريع AI" } },
  { id: "uiux", label: { en: "UI/UX", ar: "تصميم" } },
  { id: "education", label: { en: "Education", ar: "التعليم" } },
  { id: "contact", label: { en: "Contact", ar: "تواصل" } },
];

export const stats = [
  {
    value: "5+",
    label: { en: "AI Projects", ar: "مشاريع ذكاء اصطناعي" },
    icon: "Rocket",
  },
  {
    value: "200+",
    label: { en: "E-Commerce Stores", ar: "متجر إلكتروني" },
    icon: "ShoppingBag",
  },
  {
    value: "30+",
    label: { en: "UI/UX Designs", ar: "تصميم واجهات" },
    icon: "Palette",
  },
  {
    value: "3",
    label: { en: "Mobile Apps", ar: "تطبيقات موبايل" },
    icon: "Smartphone",
  },
];

export interface UIUXProject {
  title: string;
  category: Bilingual;
  description: Bilingual;
  platform: string;
  image?: string;
  gradient: string;
  emoji: string;
  tags: string[];
}

export const uiuxProjects: UIUXProject[] = [
  // === Salla / Zid E-Commerce Stores ===
  {
    title: "Orchid Gallery",
    category: { en: "Salla Store", ar: "متجر سلة" },
    description: {
      en: "Full e-commerce storefront design for a gallery on Salla platform with custom theme and optimized UX.",
      ar: "تصميم متجر إلكتروني متكامل لمعرض على منصة سلة مع ثيم مخصص وتجربة مستخدم محسّنة.",
    },
    platform: "Salla",
    image: "/projects/orchid-gallery.png",
    gradient: "from-violet-500 to-fuchsia-500",
    emoji: "🌸",
    tags: ["Salla", "E-Commerce", "Theme Design", "UX"],
  },
  {
    title: "Mutamayiz",
    category: { en: "Salla Store", ar: "متجر سلة" },
    description: {
      en: "Premium e-commerce store design with focus on conversion optimization and mobile-first approach.",
      ar: "تصميم متجر إلكتروني متميز مع التركيز على تحسين التحويل والتصميم المُحسّن للموبايل.",
    },
    platform: "Salla",
    image: "/projects/mutamayiz.png",
    gradient: "from-cyan-500 to-blue-600",
    emoji: "⭐",
    tags: ["Salla", "E-Commerce", "Conversion", "Mobile-First"],
  },
  {
    title: "Pure Aroma",
    category: { en: "Salla Store", ar: "متجر سلة" },
    description: {
      en: "Elegant fragrance e-commerce store with a warm, inviting design and seamless checkout flow.",
      ar: "متجر عطور أنيق بتصميم دافئ وجذاب وتدفق شراء سلس.",
    },
    platform: "Salla",
    gradient: "from-amber-500 to-orange-600",
    emoji: "🕯️",
    tags: ["Salla", "Fragrance", "E-Commerce"],
  },
  {
    title: "La Sens",
    category: { en: "Salla Store", ar: "متجر سلة" },
    description: {
      en: "Beauty and cosmetics storefront with modern layout and product showcase design.",
      ar: "متجر مستحضرات تجميل بتصميم عصري وعرض منتجات جذاب.",
    },
    platform: "Salla",
    gradient: "from-pink-500 to-rose-600",
    emoji: "💄",
    tags: ["Salla", "Beauty", "E-Commerce"],
  },
  {
    title: "SNS Roastery",
    category: { en: "Salla Store", ar: "متجر سلة" },
    description: {
      en: "Coffee roastery e-commerce store with rich product pages and brand storytelling design.",
      ar: "متجر محمصة قهوة إلكتروني بصفحات منتجات غنية وتصميم يحكي قصة العلامة التجارية.",
    },
    platform: "Salla",
    gradient: "from-amber-700 to-yellow-800",
    emoji: "☕",
    tags: ["Salla", "Coffee", "E-Commerce"],
  },
  {
    title: "Car Accessories",
    category: { en: "Salla Store", ar: "متجر سلة" },
    description: {
      en: "Automotive accessories e-commerce store with catalog-driven design and filter system.",
      ar: "متجر اكسسوارات سيارات بتصميم قائم على الكتالوج ونظام فلترة.",
    },
    platform: "Salla",
    gradient: "from-slate-600 to-gray-800",
    emoji: "🚗",
    tags: ["Salla", "Automotive", "E-Commerce"],
  },
  {
    title: "Wood Home",
    category: { en: "Salla Theme", ar: "ثيم سلة" },
    description: {
      en: "Custom Salla theme (Silia) for a furniture and home decor store with warm wood aesthetics.",
      ar: "ثيم سلة مخصص (سيليا) لمتجر أثاث وديكور منزلي بجماليات الخشب الدافئة.",
    },
    platform: "Salla Theme",
    gradient: "from-orange-700 to-amber-800",
    emoji: "🪑",
    tags: ["Salla", "Theme", "Furniture", "Custom"],
  },
  {
    title: "Al-Jawhara (Malak Theme)",
    category: { en: "Salla Theme", ar: "ثيم سلة" },
    description: {
      en: "Jewelry e-commerce store with a luxury custom Salla theme and elegant product showcase.",
      ar: "متجر مجوهرات بثيم سلة مخصص فاخر وعرض منتجات أنيق.",
    },
    platform: "Salla Theme",
    gradient: "from-yellow-500 to-amber-600",
    emoji: "💎",
    tags: ["Salla", "Theme", "Jewelry", "Luxury"],
  },

  // === WordPress Sites ===
  {
    title: "Motta Cafe",
    category: { en: "WordPress", ar: "ووردبريس" },
    description: {
      en: "Restaurant website built on WordPress with menu showcase, reservation flow, and brand identity.",
      ar: "موقع مطعم مبني على ووردبريس مع عرض القائمة ونظام الحجز وهوية العلامة التجارية.",
    },
    platform: "WordPress",
    gradient: "from-red-500 to-orange-600",
    emoji: "🍽️",
    tags: ["WordPress", "Restaurant", "Web Design"],
  },
  {
    title: "Hail Perfumes",
    category: { en: "WordPress", ar: "ووردبريس" },
    description: {
      en: "Bilingual (AR/EN) perfumes website with luxury branding and product catalog design.",
      ar: "موقع عطور ثنائي اللغة (عربي/إنجليزي) بهوية فاخرة وتصميم كتالوج منتجات.",
    },
    platform: "WordPress",
    gradient: "from-purple-600 to-indigo-700",
    emoji: "🧴",
    tags: ["WordPress", "Perfumes", "Bilingual", "Luxury"],
  },
  {
    title: "Octopus Goalkeeper",
    category: { en: "WordPress", ar: "ووردبريس" },
    description: {
      en: "Sports training website for goalkeeper academy with booking system and content design.",
      ar: "موقع تدريب رياضي لأكاديمية حراس المرمى مع نظام حجز وتصميم محتوى.",
    },
    platform: "WordPress",
    gradient: "from-green-500 to-emerald-700",
    emoji: "🥅",
    tags: ["WordPress", "Sports", "Academy"],
  },

  // === Mobile Apps ===
  {
    title: "Coffee App",
    category: { en: "Mobile App", ar: "تطبيق موبايل" },
    description: {
      en: "Complete coffee ordering mobile app with splash, onboarding, auth, cafe browsing, product details, cart, checkout, payment, and order tracking.",
      ar: "تطبيق موبايل متكامل لطلب القهوة مع شاشات البداية والتسجيل وتصفح الكافيهات وتفاصيل المنتجات والسلة والدفع وتتبع الطلب.",
    },
    platform: "iOS / Android",
    gradient: "from-amber-600 to-orange-700",
    emoji: "📱",
    tags: ["Mobile", "iOS", "Android", "Figma", "E-Commerce", "20+ Screens"],
  },
  {
    title: "Fashion App",
    category: { en: "Mobile App", ar: "تطبيق موبايل" },
    description: {
      en: "Full fashion e-commerce mobile app with cart, orders, checkout, product details, account, search, filters, favorites, and address management.",
      ar: "تطبيق موبايل متكامل للأزياء مع سلة وطلبات ودفع وتفاصيل المنتجات وحساب وبحث وفلاتر ومفضلة وإدارة العناوين.",
    },
    platform: "iOS / Android",
    gradient: "from-pink-500 to-purple-700",
    emoji: "👗",
    tags: ["Mobile", "iOS", "Android", "Figma", "Fashion", "30+ Screens"],
  },
  {
    title: "Car App",
    category: { en: "Mobile App", ar: "تطبيق موبايل" },
    description: {
      en: "Car accessories mobile app with product browsing, categories, and seamless shopping experience.",
      ar: "تطبيق موبايل لاكسسوارات السيارات مع تصفح المنتجات والفئات وتجربة شراء سلسة.",
    },
    platform: "iOS / Android",
    gradient: "from-blue-600 to-cyan-700",
    emoji: "🚙",
    tags: ["Mobile", "iOS", "Android", "Figma", "Automotive"],
  },
];

export const uiuxCategories = [
  {
    title: { en: "Salla & Zid Stores", ar: "متاجر سلة وزد" },
    count: "19+",
    gradient: "from-violet-500 to-fuchsia-500",
    icon: "ShoppingBag",
    description: {
      en: "Full e-commerce storefront designs on Salla & Zid platforms",
      ar: "تصميم متاجر إلكترونية متكاملة على منصتي سلة وزد",
    },
  },
  {
    title: { en: "WordPress Sites", ar: "مواقع ووردبريس" },
    count: "8+",
    gradient: "from-cyan-500 to-blue-600",
    icon: "Globe",
    description: {
      en: "Custom WordPress websites with unique themes",
      ar: "مواقع ووردبريس مخصصة بثيمات فريدة",
    },
  },
  {
    title: { en: "Mobile Apps", ar: "تطبيقات موبايل" },
    count: "3",
    gradient: "from-pink-500 to-rose-600",
    icon: "Smartphone",
    description: {
      en: "End-to-end mobile app design in Figma",
      ar: "تصميم تطبيقات موبايل متكامل في Figma",
    },
  },
];
