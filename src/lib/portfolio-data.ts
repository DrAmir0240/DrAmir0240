export const initialProfile = {
  avatarUrl: "https://github.com/DrAmir0240.png",
  fullNameEn: "Amirhossein Omidi",
  fullNameFa: "امیرحسین امیدی",
  titleEn: "Senior Backend Engineer & Systems Architect (Python · Rust · AI Systems)",
  titleFa: "توسعه‌دهنده‌ی ارشد بک‌اند و معمار سیستم (Python · Rust · AI Systems)",
  bioEn:
    "Senior Backend Engineer & Systems Architect with 6.5+ years of experience specializing in Python (Django, FastAPI) and backend service development & migration to Rust. Extensive experience designing financial, logistics, e-commerce, BPMS, and multi-tenant ERP platforms with microservices, async concurrency, Redis, PostgreSQL optimization, and Docker. Active in AI Engineering & Agentic AI including LLMs, MCP enterprise assistants, STT/TTS services, and multi-agent orchestration, alongside React, Next.js, and TypeScript.",
  bioFa:
    "توسعه‌دهنده‌ی ارشد بک‌اند و معمار سیستم با بیش از ۶/۵ سال سابقه، متخصص در Python (Django, FastAPI) و توانمند در توسعه و مهاجرت سرویس‌های بک‌اند به Rust؛ با تجربه‌ی گسترده در طراحی سامانه‌های مالی، لجستیک، تجارت الکترونیک، BPMS و ERPهای چندمستأجره. مسلط به معماری مایکروسرویس، پردازش‌های ناهمگام و هم‌زمان، Redis، بهینه‌سازی PostgreSQL و Docker. فعال در مهندسی هوش مصنوعی و سیستم‌های عامل‌محور (Agentic AI)، دستیارهای سازمانی مبتنی بر MCP و سرویس‌های STT/TTS، همراه با آشنایی با React، Next.js و TypeScript.",
  locationEn: "Karaj, Iran",
  locationFa: "ایران، کرج",
  phone: "+989012437401",
  phoneDisplay: "09012437401",
  email: "amirhosseinomidi1383@gmail.com",
  githubUrl: "https://github.com/DrAmir0240",
  linkedinUrl: "https://linkedin.com",
  telegramUrl: "https://t.me",
  yearsExperience: 6.5,
};

export const initialSkillCategories = [
  {
    nameEn: "Languages & Backend",
    nameFa: "زبان‌ها و بک‌اند",
    order: 1,
    skills: [
      { name: "Python (Django, FastAPI)", level: "Advanced", proficiency: 98, iconKey: "python" },
      { name: "Rust (Service Dev & Migration)", level: "Applied", proficiency: 82, iconKey: "cpu" },
      { name: "TypeScript & JavaScript", level: "Mid-Level", proficiency: 84, iconKey: "file-code" },
      { name: "Go", level: "Intermediate", proficiency: 76, iconKey: "code" },
      { name: "C++", level: "Familiar", proficiency: 72, iconKey: "cpu" },
    ],
  },
  {
    nameEn: "Architecture & APIs",
    nameFa: "معماری و API",
    order: 2,
    skills: [
      { name: "Microservices & Async Concurrency", level: "Advanced", proficiency: 95, iconKey: "network" },
      { name: "REST API & GraphQL", level: "Advanced", proficiency: 96, iconKey: "fastapi" },
      { name: "WebSockets & Real-Time Systems", level: "Advanced", proficiency: 92, iconKey: "server" },
      { name: "Odoo ERP Customization", level: "Advanced", proficiency: 88, iconKey: "layers" },
      { name: "Unit Testing & Clean Architecture", level: "Advanced", proficiency: 90, iconKey: "shield" },
    ],
  },
  {
    nameEn: "Databases, Caching & Brokers",
    nameFa: "دیتابیس، کش و بروکر",
    order: 3,
    skills: [
      { name: "PostgreSQL Optimization", level: "Advanced", proficiency: 96, iconKey: "postgresql" },
      { name: "Redis (Caching & Pub/Sub)", level: "Advanced", proficiency: 95, iconKey: "redis" },
      { name: "Apache Kafka", level: "Advanced", proficiency: 88, iconKey: "kafka" },
      { name: "RabbitMQ", level: "Advanced", proficiency: 92, iconKey: "rabbitmq" },
      { name: "MongoDB & Ceph", level: "Intermediate", proficiency: 84, iconKey: "mongodb" },
    ],
  },
  {
    nameEn: "AI Engineering & Data",
    nameFa: "هوش مصنوعی و داده",
    order: 4,
    skills: [
      { name: "LLM & Foundation Models", level: "Advanced", proficiency: 94, iconKey: "sparkles" },
      { name: "Agentic AI & Multi-Agent Orchestration", level: "Advanced", proficiency: 93, iconKey: "bot" },
      { name: "Model Context Protocol (MCP)", level: "Advanced", proficiency: 94, iconKey: "terminal" },
      { name: "Vector Search, Retrieval & STT/TTS", level: "Advanced", proficiency: 88, iconKey: "brain" },
      { name: "NumPy, pandas & scikit-learn", level: "Advanced", proficiency: 86, iconKey: "table" },
    ],
  },
  {
    nameEn: "Infrastructure & Frontend",
    nameFa: "زیرساخت و فرانت‌اند",
    order: 5,
    skills: [
      { name: "Docker & Docker Swarm", level: "Advanced", proficiency: 95, iconKey: "docker" },
      { name: "Kubernetes & Linux", level: "Intermediate", proficiency: 85, iconKey: "server" },
      { name: "Git, GitLab CI & Prometheus", level: "Advanced", proficiency: 91, iconKey: "git" },
      { name: "React & Next.js", level: "Mid-Level", proficiency: 82, iconKey: "react" },
      { name: "HTML / CSS & Postman", level: "Advanced", proficiency: 88, iconKey: "globe" },
    ],
  },
];

export const initialProjects = [
  {
    slug: "tida-tiva-erp",
    titleEn: "Tida & Tiva Enterprise ERP Platforms",
    titleFa: "پلتفرم‌های سازمانی تیدا و تیوا",
    subtitleEn: "Modular multi-tenant ERP suite with Double-Entry Accounting, HR, BPMS & BI (2024–2026)",
    subtitleFa: "سامانه‌های ERP ماژولار و چندمستأجره با حسابداری دوبل، منابع انسانی، BPMS و هوش تجاری (۱۴۰۳–۱۴۰۵)",
    descriptionEn:
      "Architected modular multi-tenant enterprise ERP platforms spanning double-entry accounting, human resources, BPMS workflow engines, and business intelligence, equipped with MCP-compatible schemas for agentic AI automation and fine-grained RBAC.",
    descriptionFa:
      "معماری و توسعه سامانه‌های ERP ماژولار و چندمستأجره با ماژول‌های حسابداری دوبل، منابع انسانی، موتور فرآیندساز BPMS و هوش تجاری، همراه با شماهای سازگار با MCP برای اتوماسیون عامل‌محور و کنترل دسترسی دقیق (RBAC).",
    status: "ACTIVE" as const,
    techStack: ["Python", "FastAPI", "Django", "PostgreSQL", "Redis", "MCP", "Rust", "Docker"],
    architectureEn:
      "Multi-tenant modular architecture with async PostgreSQL, Redis caching & queues, MCP JSON-RPC agent interfaces, and Rust prototypes for latency-critical paths.",
    architectureFa:
      "معماری ماژولار چندمستأجره با PostgreSQL ناهمگام، کش و صف Redis، رابط‌های عامل‌محور MCP و نمونه‌های اولیه Rust برای سرویس‌های حساس به تأخیر.",
    liveUrl: "",
    galleryImages: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200",
    ],
    featured: true,
    order: 1,
  },
  {
    slug: "drgame-erp",
    titleEn: "DrGame Enterprise & E-Commerce Platform",
    titleFa: "پلتفرم سازمانی و فروشگاهی دکترگیم",
    subtitleEn: "Full ERP and e-commerce ecosystem built with Python, PostgreSQL, Redis & Next.js (2025)",
    subtitleFa: "اکوسیستم کامل ERP و تجارت الکترونیک با پایتون، PostgreSQL، Redis و Next.js (۱۴۰۴)",
    descriptionEn:
      "Designed and built a comprehensive enterprise ERP and e-commerce ecosystem covering multi-branch inventory, accounting, CRM, order fulfillment, and storefront operations powered by Python, PostgreSQL, Redis, and Next.js.",
    descriptionFa:
      "طراحی و پیاده‌سازی اکوسیستم کامل ERP و تجارت الکترونیک شامل انبارداری، حسابداری، مدیریت سفارش‌ها و فروشگاه آنلاین با پایتون، PostgreSQL، Redis و Next.js.",
    status: "PRODUCTION" as const,
    techStack: ["Python", "Django", "PostgreSQL", "Redis", "Next.js", "Docker"],
    architectureEn:
      "Modular backend services paired with Redis caching & queues, relational integrity locks in PostgreSQL, and a modern Next.js frontend.",
    architectureFa:
      "سرویس‌های بک‌اند ماژولار با کش و صف Redis، مدیریت هم‌زمانی تراکنش‌ها در PostgreSQL و فرانت‌اند مدرن Next.js.",
    liveUrl: "https://gamedr.ir",
    galleryImages: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=1200",
    ],
    featured: true,
    order: 2,
  },
  {
    slug: "fitno-varzev",
    titleEn: "Fitno & Varzev Sports Platforms",
    titleFa: "پلتفرم‌های فیتنو و ورزو",
    subtitleEn: "High-traffic sports booking & management systems with concurrent scheduling (2024–2025)",
    subtitleFa: "سامانه‌های رزرواسیون و مدیریت ورزشی پرترافیک با زمان‌بندی هم‌زمان و گروه‌بندی کاربران (۱۴۰۳–۱۴۰۴)",
    descriptionEn:
      "Engineered high-traffic online sports facility reservation and management platforms featuring concurrent slot scheduling, user grouping, team formation, and automated subscription workflows.",
    descriptionFa:
      "طراحی و توسعه سامانه‌های رزرواسیون آنلاین سانس‌ها و مدیریت مجموعه‌های ورزشی پرترافیک با قابلیت زمان‌بندی هم‌زمان، گروه‌بندی و تیم‌سازی کاربران.",
    status: "PRODUCTION" as const,
    techStack: ["Python", "Django", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    architectureEn:
      "Concurrency-safe booking engine with PostgreSQL row-level locking, Redis caching, and containerized deployments.",
    architectureFa:
      "موتور رزرواسیون ایمن در برابر هم‌زمانی با قفل‌های سطح رکورد PostgreSQL، کش Redis و استقرار کانتینری.",
    liveUrl: "https://myfitno.com",
    galleryImages: [
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1200",
    ],
    featured: true,
    order: 3,
  },
  {
    slug: "hiddify-opensource",
    titleEn: "Hiddify Open-Source Contribution",
    titleFa: "مشارکت در پروژه متن‌باز Hiddify",
    subtitleEn: "Technical advisory & volunteer open-source contribution in networking tools (2024)",
    subtitleFa: "مشاوره فنی و مشارکت داوطلبانه در توسعه و بهبود معماری ابزارهای شبکه (۱۴۰۳)",
    descriptionEn:
      "Contributed technical advisory and volunteer open-source engineering toward improving the architecture and reliability of Hiddify networking tools.",
    descriptionFa:
      "مشاوره فنی و مشارکت داوطلبانه در توسعه و بهبود معماری ابزارهای متن‌باز شبکه در اکوسیستم Hiddify.",
    status: "OPEN_SOURCE" as const,
    techStack: ["Networking", "Systems Architecture", "Open Source", "Python", "Go"],
    architectureEn: "Community-driven open-source collaboration focusing on architecture reviews and protocol tooling.",
    architectureFa: "همکاری متن‌باز جامعه‌محور با تمرکز بر بازبینی معماری و بهبود ابزارهای شبکه.",
    liveUrl: "https://github.com/hiddify",
    galleryImages: [],
    featured: false,
    order: 4,
  },
];

export const initialExperiences = [
  {
    companyEn: "Hooshmand Mobtakeran Novin Alborz",
    companyFa: "هوشمند مبتکران نوین البرز",
    roleEn: "Senior Back-End Developer (Python)",
    roleFa: "برنامه‌نویس ارشد Back-End (Python)",
    periodEn: "Karaj | Dec 2025 – Present",
    periodFa: "کرج | دی ۱۴۰۴ تا کنون",
    summaryEn:
      "Architecting modular multi-tenant ERP, accounting, and BPMS services with FastAPI/Django, async PostgreSQL, Redis, MCP/LLM agentic workflows, and Rust migration prototypes.",
    summaryFa:
      "معماری سرویس‌های ماژولار و چندمستأجره در حوزه‌های ERP، حسابداری و BPMS با FastAPI/Django، پایگاه‌داده ناهمگام PostgreSQL و Redis، جریان‌های کاری هوشمند MCP و نمونه‌های اولیه مهاجرت به Rust.",
    achievements: [
      "Architected modular multi-tenant ERP, accounting, and BPMS services using FastAPI/Django, async PostgreSQL, and Redis.",
      "Designed intelligent AI workflows integrating LLMs, MCP-compatible schemas, and agentic automation with fine-grained RBAC.",
      "Evaluated and built Rust migration prototypes for latency-critical services to improve memory safety and throughput.",
    ],
    isCurrent: true,
    order: 1,
  },
  {
    companyEn: "DBL Group",
    companyFa: "مجموعه DBL",
    roleEn: "Technical Team Lead (DBL)",
    roleFa: "مدیر تیم فنی (DBL)",
    periodEn: "Fardis, Karaj | Feb 2025 – Mar 2026",
    periodFa: "فردیس، کرج | بهمن ۱۴۰۳ تا اسفند ۱۴۰۴",
    summaryEn:
      "Led the engineering team in building reliable business management and e-commerce platforms backed by independent microservices.",
    summaryFa:
      "راهبری تیم توسعه در ساخت سیستم‌های کارآمد و پایدار برای مدیریت یکپارچه کسب‌وکارها و پلتفرم‌های فروشگاهی بر پایه معماری مایکروسرویس.",
    achievements: [
      "Directed development of unified business management and e-commerce platforms.",
      "Designed independent microservices (auth, notifications, file storage, WebSocket) with RabbitMQ, Kafka, Redis, and Docker.",
    ],
    isCurrent: false,
    order: 2,
  },
  {
    companyEn: "Chabok Fanavaran Arka Afzar Digital Complex",
    companyFa: "مجتمع دیجیتال چابک فناوران آرکا افزار",
    roleEn: "Chief Technology Officer (CTO)",
    roleFa: "مدیر فنی (CTO)",
    periodEn: "Tehran | Sep 2024 – May 2025",
    periodFa: "تهران | شهریور ۱۴۰۳ تا اردیبهشت ۱۴۰۴",
    summaryEn:
      "Directed technical architecture, engineering standards, GitLab CI/CD pipelines, and containerized infrastructure across backend and React/Next.js teams.",
    summaryFa:
      "هدایت معماری فنی، استانداردهای مهندسی، پایپ‌لاین‌های GitLab CI/CD و زیرساخت کانتینری پروژه‌های متعدد؛ برگزیده به‌عنوان مدیر میانی برتر در همایش معیار (۱۴۰۳).",
    achievements: [
      "Led technical architecture, engineering standards, GitLab CI/CD pipelines, and containerized deployments across multiple projects.",
      "Coordinated backend and frontend (React / Next.js) teams; honored as Top Mid-Level Manager at Meyar Conference (2024).",
    ],
    isCurrent: false,
    order: 3,
  },
  {
    companyEn: "Chabok Fanavaran Arka Afzar Digital Complex",
    companyFa: "مجتمع دیجیتال چابک فناوران آرکا افزار",
    roleEn: "Back-End Developer (Django)",
    roleFa: "برنامه‌نویس Back-End (Django)",
    periodEn: "Ahvaz | Jun 2024 – Sep 2024",
    periodFa: "اهواز | خرداد ۱۴۰۳ تا شهریور ۱۴۰۳",
    summaryEn:
      "Designed and developed an online sports facility session booking platform with user grouping, team formation, and concurrent scheduling.",
    summaryFa:
      "طراحی و توسعه پلتفرم رزرو آنلاین سانس‌های مجموعه‌های ورزشی با قابلیت گروه‌بندی، تیم‌سازی کاربران و زمان‌بندی هم‌زمان.",
    achievements: [
      "Built concurrent sports facility booking and user team-formation workflows with Django.",
    ],
    isCurrent: false,
    order: 4,
  },
  {
    companyEn: "Upwork Freelancing Platform",
    companyFa: "پلتفرم آپ‌ورک (Upwork)",
    roleEn: "Freelance Backend & Full-Stack Developer",
    roleFa: "برنامه‌نویس فریلنسر بک‌اند و فول‌استک",
    periodEn: "Remote | Mar 2020 – Sep 2024",
    periodFa: "دورکاری | فروردین ۱۳۹۹ تا شهریور ۱۴۰۳",
    summaryEn:
      "Delivered 4+ years of international Python backend projects, REST/GraphQL APIs, Odoo ERP customization, and database performance optimization.",
    summaryFa:
      "اجرای بیش از ۴ سال پروژه بین‌المللی در حوزه‌ی بک‌اند پایتون، طراحی REST/GraphQL API، سفارشی‌سازی Odoo ERP و بهینه‌سازی دیتابیس.",
    achievements: [
      "Completed 4+ years of international backend & full-stack contracts in Python, REST/GraphQL APIs, Odoo ERP, and PostgreSQL optimization.",
    ],
    isCurrent: false,
    order: 5,
  },
];

export const initialCertifications = [
  {
    titleEn: "B.Sc. in Computer Engineering – Software (GPA: 19.23 / 20)",
    titleFa: "کارشناسی مهندسی کامپیوتر – نرم‌افزار (معدل ۱۹/۲۳ از ۲۰)",
    issuerEn: "Islamic Azad University, Karaj Branch",
    issuerFa: "دانشگاه آزاد اسلامی واحد کرج",
    year: "۱۴۰۱ تا کنون",
    order: 1,
  },
  {
    titleEn: "CS50: Introduction to Computer Science",
    titleFa: "دوره CS50 (علوم کامپیوتر)",
    issuerEn: "Harvard University",
    issuerFa: "دانشگاه هاروارد",
    year: "۱۴۰۴",
    order: 2,
  },
  {
    titleEn: "Computer Science Course",
    titleFa: "دوره علوم کامپیوتر",
    issuerEn: "Sharif University of Technology",
    issuerFa: "دانشگاه صنعتی شریف",
    year: "۱۴۰۴",
    order: 3,
  },
  {
    titleEn: "Top Mid-Level Manager Award",
    titleFa: "افتخار مدیر میانی برتر",
    issuerEn: "Meyar Conference",
    issuerFa: "همایش معیار",
    year: "۱۴۰۳",
    order: 4,
  },
  {
    titleEn: "Python & Django Course (6 Months)",
    titleFa: "دوره پایتون و جنگو (۶ ماه)",
    issuerEn: "CodeLearn",
    issuerFa: "کدلرن",
    year: "۱۳۹۶",
    order: 5,
  },
];

export const initialArticles = [
  {
    slug: "architecting-high-throughput-microservices-fastapi",
    titleEn: "Architecting High-Throughput Event-Driven Microservices with FastAPI & Kafka",
    titleFa: "معماری میکروسرویس‌های رویدادمحور و با توان بالا با FastAPI و آپاچی کافکا",
    summaryEn:
      "A deep dive into asynchronous pipeline design, event sourcing, idempotent message consumers, and low-latency database connection pooling in Python.",
    summaryFa:
      "بررسی عمیق طراحی خط لوله داده ناهمگام، الگوهای ذخیره‌سازی رویداد، مصرف‌کنندگان داده شناسا و پولینگ ارتباط پایگاه‌داده کم‌تاخیر در پایتون.",
    contentEn: `### Introduction\nDistributed backend engineering requires decoupling compute from real-time events. In modern high-load systems, combining FastAPI with Apache Kafka delivers unprecedented throughput.\n\n### Key Principles\n1. **Zero-Block I/O**: Use async drivers such as \`asyncpg\` and \`aiokafka\`.\n2. **Idempotency**: Store idempotency keys in Redis with strict TTLs.\n3. **Dead Letter Queues**: Route faulty messages safely to prevent partition choking.`,
    contentFa: `### مقدمه\nمهندسی سیستم‌های توزیع‌شده نیازمند تفکیک بار پردازشی از رویدادهای آنی است. در سیستم‌های پرترافیک مدرن، ترکیب FastAPI با Apache Kafka توان گذردهی فوق‌العاده‌ای ارائه می‌دهد.\n\n### اصول کلیدی\n۱. **ورودی/خروجی بدون مسدودی**: استفاده از درایورهای ناهمگام مانند \`asyncpg\`.\n۲. **عملیات شناسا (Idempotency)**: ثبت کلیدهای تکرارناپذیر در Redis.\n۳. **صف پیام‌های ناموفق (DLQ)**: هدایت امن خطاهای پردازش پیام برای حفظ پایداری پارتیشن‌ها.`,
    coverImage: "",
    tags: ["Python", "FastAPI", "Kafka", "Distributed Systems", "Architecture"],
    published: true,
    readingTime: "6 min read",
  },
  {
    slug: "integrating-mcp-ai-agents-into-enterprise-erp",
    titleEn: "Integrating Model Context Protocol (MCP) into Enterprise ERP Backends",
    titleFa: "تلفیق پروتکل کانتکست مدل (MCP) در پلتفرم‌های سازمانی و سیستم‌های ERP",
    summaryEn:
      "How to safely expose relational schemas and accounting ledger RPC tools to autonomous AI agents using the Model Context Protocol standard.",
    summaryFa:
      "چگونگی ایمن‌سازی و فراهم‌سازی ابزارهای دسترسی اسناد مالی و جداول رابطه‌ای به ایجنت‌های هوش مصنوعی با استفاده از پروتکل استاندارد MCP.",
    contentEn: `### The MCP Revolution\nAutonomous AI agents represent the future of ERP workflow automation. With Model Context Protocol (MCP), your enterprise backend becomes an interactive tool registry that LLMs can query deterministically.\n\n### Security & Sandboxing\n- Read-only replicas for analytical queries.\n- Fine-grained RBAC and dual-signature authorization for financial state mutations.`,
    contentFa: `### تحول ناشی از پروتکل MCP\nایجنت‌های خودکار آینده اتوماسیون سیستم‌های مدیریت منابع سازمانی (ERP) را رقم می‌زنند. پروتکل کانتکست مدل (MCP) به عنوان استانداردی باز، امکان اتصال ایمن مدل‌های زبانی به ابزارهای سیستمی را مهیا می‌سازد.\n\n### امنیت و جداسازی\n- استفاده از پایگاه داده فقط-خواندنی برای کوئری‌های تحلیلی.\n- کنترل دسترسی دقیق (RBAC) و اعتبارسنجی دو مرحله‌ای برای تراکنش‌های مالی.`,
    coverImage: "",
    tags: ["AI", "MCP", "LLM", "ERP", "Python"],
    published: true,
    readingTime: "8 min read",
  },
];
