import type { ServiceText } from "../types";

export const services: ServiceText[] = [
  {
    id: "web",
    slug: "website-development",
    title: "Website development",
    shortTitle: "Websites",
    navText: "Corporate websites, e-commerce and web platforms",
    tagline: "Fast, beautiful websites that sell.",
    excerpt:
      "From corporate websites to e-commerce platforms — web products built on Next.js, optimized for search and engineered to convert.",
    intro:
      "Your website is your best salesperson, working around the clock. We build sites that present your brand the right way, rank high on Google and turn visitors into customers. Strategy, UX design, engineering and analytics are run by one team — so the result is as measurable as it is beautiful.",
    metaTitle: "Website Development in Baku — Corporate & E-commerce",
    metaDescription:
      "Website development in Baku: corporate websites, e-commerce, landing pages and web platforms. Next.js, SEO and top speed. Get a free consultation.",
    highlights: ["Corporate websites", "E-commerce platforms", "Landing pages", "Web platforms & SaaS"],
    features: [
      {
        icon: "layout",
        title: "Corporate websites",
        text: "Multilingual, easy-to-manage corporate sites that reflect what your brand stands for.",
      },
      {
        icon: "cart",
        title: "E-commerce platforms",
        text: "Online stores with local and international payments, plus inventory and delivery integrations.",
      },
      {
        icon: "rocket",
        title: "Landing pages",
        text: "High-converting campaign pages, continuously refined through A/B testing.",
      },
      {
        icon: "layers",
        title: "Web platforms & SaaS",
        text: "Scalable web applications and customer portals built around complex business logic.",
      },
      {
        icon: "gauge",
        title: "SEO & performance",
        text: "Sites that get found, powered by strong Core Web Vitals, technical SEO and structured data.",
      },
      {
        icon: "edit",
        title: "Easy-to-use admin panel",
        text: "An intuitive CMS — and training — so your team can update content without writing code.",
      },
    ],
    benefits: [
      { value: "<1.5s", label: "Average load time" },
      { value: "95+", label: "Lighthouse performance score" },
      { value: "+40%", label: "Average conversion lift" },
    ],
    process: [
      { title: "Discovery & analysis", text: "We study your business goals, audience and competitors, then map out the site structure.", duration: "1 week" },
      { title: "UX/UI design", text: "We create prototypes, a visual concept and a design system that covers every screen.", duration: "2–3 weeks" },
      { title: "Development", text: "We build the front end, admin panel and integrations in two-week sprints.", duration: "3–6 weeks" },
      { title: "Testing & launch", text: "We go live once speed, security and SEO checks are complete.", duration: "1 week" },
      { title: "Growth", text: "We run analytics-driven A/B tests and keep pushing conversion higher.", duration: "Ongoing" },
    ],
    deliverables: [
      "UX research and sitemap",
      "Custom UI design and design system",
      "Responsive front end and admin panel",
      "Technical SEO and analytics setup",
      "Hosting, domain and SSL setup",
      "Team training and documentation",
    ],
    pricing: { from: "AZN 2,500", timeline: "4–10 weeks" },
    faqs: [
      {
        q: "How long does it take to build a website?",
        a: "A landing page takes 2–3 weeks, a corporate website 4–6 weeks and an e-commerce platform 8–12 weeks. We confirm the exact timeline in writing after the discovery phase.",
      },
      {
        q: "Will we be able to manage the content ourselves?",
        a: "Yes. Every project comes with an easy-to-use admin panel and training for your team. You can update copy, images, products and blog posts without a developer.",
      },
      {
        q: "Is SEO included in the price?",
        a: "Technical SEO — speed optimization, meta tags, sitemap, structured data and analytics — is included in every project. Content strategy and link building are available as a separate package.",
      },
      {
        q: "Do you provide support after launch?",
        a: "Yes. You get 3 months of free technical support after launch, followed by monthly support and development plans tailored to your needs.",
      },
    ],
  },
  {
    id: "mobile",
    slug: "mobile-app-development",
    title: "Mobile app development",
    shortTitle: "Mobile apps",
    navText: "Native and cross-platform apps for iOS and Android",
    tagline: "Mobile apps people open every day.",
    excerpt:
      "High-performance, intuitive iOS and Android apps built with React Native and Flutter — App Store–ready and taken from idea to launch.",
    intro:
      "Your customers spend much of their day on their phones. We build apps that become the most useful thing your brand puts in their pocket. We start with user research, design interfaces people love, and write stable, secure code. Publishing to the App Store and Google Play, analytics and ongoing updates are on us, too.",
    metaTitle: "Mobile App Development in Baku — iOS & Android Apps",
    metaDescription:
      "Mobile app development for iOS and Android: React Native, Flutter, UX design, backend and App Store publishing. An experienced mobile team based in Baku.",
    highlights: ["iOS & Android", "React Native & Flutter", "UX/UI design", "Launch & support"],
    features: [
      {
        icon: "smartphone",
        title: "iOS & Android",
        text: "Cross-platform apps that perform equally well on both platforms from a single codebase.",
      },
      {
        icon: "zap",
        title: "Native performance",
        text: "Maximum speed, with Swift and Kotlin modules for camera, payments, maps and sensors.",
      },
      {
        icon: "palette",
        title: "Mobile-first design",
        text: "Accessible, intuitive interfaces that follow each platform’s design guidelines.",
      },
      {
        icon: "server",
        title: "Backend & APIs",
        text: "Reliable servers, admin panels and real-time APIs to power your app.",
      },
      {
        icon: "bell",
        title: "Push notifications & analytics",
        text: "Segmented notifications and deep insight into how people use your app.",
      },
      {
        icon: "store",
        title: "App Store & Google Play",
        text: "Store publishing, App Store optimization (ASO) and release management.",
      },
    ],
    benefits: [
      { value: "4.8★", label: "Average rating of our apps" },
      { value: "−35%", label: "Cost savings with cross-platform" },
      { value: "99.9%", label: "Crash-free sessions" },
    ],
    process: [
      { title: "Product strategy", text: "We define user scenarios, MVP features and success metrics.", duration: "1–2 weeks" },
      { title: "Prototype & design", text: "We test a clickable prototype with real users, then finalize the design.", duration: "2–4 weeks" },
      { title: "Development", text: "We build the app, backend and admin panel in sprints, sharing a test build every week.", duration: "6–10 weeks" },
      { title: "QA & launch", text: "We test on dozens of real devices and publish to the App Store and Google Play.", duration: "1–2 weeks" },
      { title: "Growth", text: "We evolve the app with analytics, A/B tests and new features.", duration: "Ongoing" },
    ],
    deliverables: [
      "Product strategy and MVP plan",
      "Clickable prototype and UI design",
      "iOS and Android apps",
      "Backend, API and admin panel",
      "Analytics and push notification system",
      "Store publishing and ASO",
    ],
    pricing: { from: "AZN 6,000", timeline: "8–16 weeks" },
    faqs: [
      {
        q: "Should I go native or cross-platform?",
        a: "For most projects, React Native or Flutter is the ideal choice: it cuts costs by 30–40% and delivers the same experience on both platforms. We recommend native when the app needs heavy graphics or specialized device features.",
      },
      {
        q: "Do you handle publishing the app to the App Store?",
        a: "Yes. We take care of setting up developer accounts, preparing store listings, the review process and every update that follows.",
      },
      {
        q: "Can we start with an MVP?",
        a: "Absolutely. We often recommend launching an MVP with the core features in 8–10 weeks, then growing the app in stages based on real user feedback.",
      },
      {
        q: "Can you improve our existing app?",
        a: "Yes. We start with a code and UX audit, then present a prioritized plan for improving performance, design and functionality.",
      },
    ],
  },
  {
    id: "ai",
    slug: "ai-solutions",
    title: "AI solutions",
    shortTitle: "Artificial intelligence",
    navText: "AI agents, chatbots and intelligent automation",
    tagline: "Speed up your business with intelligent automation.",
    excerpt:
      "AI agents that understand Azerbaijani, document processing, knowledge-base search and predictive analytics — AI integrations that drive real revenue.",
    intro:
      "AI is no longer the technology of tomorrow — it’s a tool your competitors are using today. We build secure, measurable AI solutions that run on your company’s data and processes. Every project starts with an ROI estimate, and then we prove the value with a small, fast pilot.",
    metaTitle: "AI Solutions for Business — AI Agents & Chatbots",
    metaDescription:
      "AI solutions for business: AI chatbots that speak Azerbaijani, document processing, RAG knowledge bases and process automation. Start with a pilot project.",
    highlights: ["AI agents & chatbots", "Document processing", "Knowledge base (RAG)", "Predictive analytics"],
    features: [
      {
        icon: "bot",
        title: "AI agents & chatbots",
        text: "Smart assistants that answer customers 24/7 in Azerbaijani, Russian and English.",
      },
      {
        icon: "scan",
        title: "Document processing",
        text: "Automatic extraction and validation of data from invoices, contracts and forms.",
      },
      {
        icon: "search",
        title: "Knowledge base (RAG)",
        text: "Enterprise search that delivers precise answers from your company’s internal documents.",
      },
      {
        icon: "chart",
        title: "Predictive analytics",
        text: "Machine learning models that forecast sales, demand and customer churn.",
      },
      {
        icon: "workflow",
        title: "Process automation",
        text: "AI-powered workflows that connect your CRM, email and internal systems.",
      },
      {
        icon: "eye",
        title: "Computer vision",
        text: "Quality control, object recognition and video analytics.",
      },
    ],
    benefits: [
      { value: "−60%", label: "Lower customer support costs" },
      { value: "24/7", label: "Always-on AI agents" },
      { value: "10×", label: "Faster document processing" },
    ],
    process: [
      { title: "AI audit", text: "We pinpoint the processes and data sources that offer the highest ROI from automation.", duration: "1 week" },
      { title: "Pilot", text: "We build a 3–4 week pilot on real data and measure its accuracy and value.", duration: "3–4 weeks" },
      { title: "Integration", text: "We integrate the solution securely into your existing systems.", duration: "3–6 weeks" },
      { title: "Monitoring", text: "We set up a dashboard that tracks quality, cost and user feedback.", duration: "1 week" },
      { title: "Optimization", text: "We keep improving the models as new data comes in.", duration: "Ongoing" },
    ],
    deliverables: [
      "AI opportunity audit and ROI estimate",
      "Pilot solution and accuracy report",
      "Production-ready AI service",
      "Integration with your existing systems",
      "Monitoring and quality dashboard",
      "Data security policy",
    ],
    pricing: { from: "AZN 4,000", timeline: "4–12 weeks" },
    faqs: [
      {
        q: "Does the AI chatbot understand Azerbaijani well?",
        a: "Yes. Modern language models handle Azerbaijani with high quality. On top of that, we tune the system to your terminology and frequently asked questions, and test its answers against real conversations.",
      },
      {
        q: "Will our company data stay secure?",
        a: "Your data is never used to train models. When needed, we deploy the solution on your own servers or on local cloud infrastructure and manage access with role-based permissions.",
      },
      {
        q: "Which AI models do you use?",
        a: "Depending on the task, we choose between OpenAI, Anthropic Claude and open-source models. We make the call by measuring the balance of quality, speed and cost during the pilot.",
      },
      {
        q: "How do you measure the ROI of an AI project?",
        a: "Before every project, we define the key metrics — response time, the share of requests resolved automatically, operating costs — and report the real results after the pilot.",
      },
    ],
  },
  {
    id: "crm",
    slug: "crm-erp-systems",
    title: "CRM/ERP system development",
    shortTitle: "CRM/ERP systems",
    navText: "One system for sales, inventory, finance and HR",
    tagline: "Run your entire business from one transparent system.",
    excerpt:
      "Custom CRM and ERP systems that bring sales, inventory, finance and HR together — a platform shaped around your workflows instead of a pile of Excel spreadsheets.",
    intro:
      "Off-the-shelf software forces your business to fit its templates. We do the opposite — we build the system around your processes. From sales to inventory, finance to reporting, all your data lives in one place, and leadership decisions rest on real-time numbers instead of guesswork.",
    metaTitle: "Custom CRM & ERP Development — Tailored Business Systems",
    metaDescription:
      "Custom CRM and ERP development: sales pipeline, inventory, finance, HR, 1C and banking integrations, BI reporting. Run your whole business from one system.",
    highlights: ["Custom CRM", "ERP modules", "Integrations", "BI reporting"],
    features: [
      {
        icon: "users",
        title: "Custom CRM",
        text: "Sales pipeline, lead routing, tasks and customer history — all on a single screen.",
      },
      {
        icon: "boxes",
        title: "ERP modules",
        text: "Integrated modules for inventory, procurement, production, finance and HR.",
      },
      {
        icon: "plug",
        title: "Integrations",
        text: "Automatic data exchange with 1C, banking systems, e-invoicing, telephony, WhatsApp and email.",
      },
      {
        icon: "pie",
        title: "BI reporting",
        text: "Real-time KPI dashboards and automated reports for leadership.",
      },
      {
        icon: "shield",
        title: "Roles & security",
        text: "Full control with role-based access, audit logs and data encryption.",
      },
      {
        icon: "cloud",
        title: "Cloud & mobile access",
        text: "Secure access from any device — at the office, at home or on the road.",
      },
    ],
    benefits: [
      { value: "+30%", label: "Sales team productivity" },
      { value: "−45%", label: "Fewer manual operations" },
      { value: "100%", label: "Real-time reporting" },
    ],
    process: [
      { title: "Process mapping", text: "We meet with each department to document current workflows and pain points.", duration: "2 weeks" },
      { title: "Architecture", text: "We design the modules, data structure and integrations.", duration: "1–2 weeks" },
      { title: "Phased development", text: "We roll the system out in stages, starting with the most critical module.", duration: "8–16 weeks" },
      { title: "Migration & training", text: "We migrate your legacy data and run hands-on training for every department.", duration: "2 weeks" },
      { title: "Support", text: "We provide SLA-backed technical support and keep building new modules.", duration: "Ongoing" },
    ],
    deliverables: [
      "Process map and technical specification",
      "Custom CRM/ERP modules",
      "1C, banking and other integrations",
      "BI dashboards and automated reports",
      "Data migration",
      "Training, documentation and SLA support",
    ],
    pricing: { from: "AZN 8,000", timeline: "10–20 weeks" },
    faqs: [
      {
        q: "Why is a custom system better than an off-the-shelf CRM?",
        a: "Off-the-shelf systems are built on generic templates and charge a monthly fee for every user. A custom system is built precisely around your processes, belongs to you and scales with your business at no extra cost.",
      },
      {
        q: "Can you integrate with 1C and banking systems?",
        a: "Yes. We have hands-on experience integrating with 1C, local bank APIs, the e-invoicing system, IP telephony and messaging platforms.",
      },
      {
        q: "Can the system be rolled out in phases?",
        a: "Yes — and that’s exactly what we recommend. We start with the module that delivers the most value, usually CRM or inventory, and you see the first results within 6–8 weeks.",
      },
      {
        q: "Will we lose our existing data?",
        a: "No. We validate and migrate all your data from Excel, 1C or legacy systems, then confirm its accuracy together with each department after the migration.",
      },
    ],
  },
];
