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
      "Your website is your company’s showcase, working around the clock. We build sites that present your brand the right way, get found in search and are designed to turn visitors into customers. Strategy, UX design, engineering and analytics follow a single plan. And we start with an initial demo, so you can see the direction before you make a decision.",
    metaTitle: "Website Development — Corporate Sites, E-commerce & Landing Pages",
    metaDescription:
      "Professional website development: corporate websites, e-commerce, landing pages and web platforms. Next.js, SEO and top speed. Start with an initial demo.",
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
        text: "Online stores with payment systems, plus inventory and delivery integrations.",
      },
      {
        icon: "rocket",
        title: "Landing pages",
        text: "Conversion-focused campaign pages, continuously refined through A/B testing.",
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
    process: [
      { title: "Discovery", text: "We clarify your business, the purpose of the site and your key needs." },
      { title: "Initial demo", text: "We present a first look at the site, based on the agreed direction." },
      { title: "Feedback & revisions", text: "We gather your feedback on the demo and refine the content and layout." },
      { title: "Launch preparation", text: "We complete the agreed work, test it and get it ready to go live." },
    ],
    deliverables: [
      "Sitemap and content structure",
      "Custom UI design and design system",
      "Responsive front end and admin panel",
      "Technical SEO and analytics setup",
      "Hosting, domain and SSL setup",
      "Team training and documentation",
    ],
    faqs: [
      {
        q: "What is an initial demo?",
        a: "An initial demo is a first look at your website, based on the agreed direction. It helps you see the site’s structure, style and key sections before you make a final decision. The terms of the demo are agreed separately once you get in touch.",
      },
      {
        q: "How long does it take to build a website?",
        a: "It depends on the number of pages, the functionality, integrations and how ready your content is. After the discovery stage, we agree on a phased plan and timeline in writing.",
      },
      {
        q: "Will we be able to manage the content ourselves?",
        a: "Yes. We set up an easy-to-use admin panel and show your team how to use it. You can update copy, images, products and blog posts without a developer.",
      },
      {
        q: "Is SEO part of the project?",
        a: "Technical SEO — speed optimization, meta tags, sitemap, structured data and analytics — is planned as an integral part of the website project. Content strategy and link building are agreed separately.",
      },
      {
        q: "Do you provide support after launch?",
        a: "Yes. We offer technical support and ongoing development after launch. The scope and terms of support are agreed separately, based on your needs.",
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
      "Your customers spend much of their day on their phones. We build apps that become a genuinely useful tool for your brand, right in their pocket. We start with user scenarios, design intuitive interfaces and write stable, secure code. Publishing to the App Store and Google Play, analytics and updates can be part of the work, too.",
    metaTitle: "Mobile App Development — iOS & Android Apps",
    metaDescription:
      "Mobile app development for iOS and Android: React Native, Flutter, UX design, backend and App Store publishing.",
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
        text: "Segmented notifications and analytics on how people use your app.",
      },
      {
        icon: "store",
        title: "App Store & Google Play",
        text: "Store publishing, App Store optimization (ASO) and release management.",
      },
    ],
    process: [
      { title: "Product strategy", text: "We define user scenarios, MVP features and success metrics." },
      { title: "Prototype & design", text: "We validate a clickable prototype with users, then finalize the design." },
      { title: "Development", text: "We build the app, backend and admin panel in stages and share test builds with you along the way." },
      { title: "QA & launch", text: "We test on real devices and publish to the App Store and Google Play." },
      { title: "Growth", text: "We evolve the app with analytics, A/B tests and new features." },
    ],
    deliverables: [
      "Product strategy and MVP plan",
      "Clickable prototype and UI design",
      "iOS and Android apps",
      "Backend, API and admin panel",
      "Analytics and push notification system",
      "Store publishing and ASO",
    ],
    faqs: [
      {
        q: "Should I go native or cross-platform?",
        a: "For many projects, React Native or Flutter is a good fit: a single codebase delivers the same experience on both platforms and can lower development costs. We recommend native when the app needs heavy graphics or specialized device features.",
      },
      {
        q: "Do you handle publishing the app to the App Store?",
        a: "Yes. Preparing store listings, the review process and later updates can all be included in the scope of work. Developer accounts are opened in your company’s name.",
      },
      {
        q: "Can we start with an MVP?",
        a: "Absolutely. We often recommend launching an MVP with the core features, then growing the app in stages based on real user feedback.",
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
      "AI agents that understand Azerbaijani, document processing, knowledge-base search and predictive analytics — AI integrations tied to your business goals.",
    intro:
      "AI is no longer the technology of tomorrow — it’s a tool used in everyday work today. We build secure, measurable AI solutions that run on your company’s data and processes. Every project starts by defining the expected benefit, and then we validate the value with a small pilot.",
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
    process: [
      { title: "AI audit", text: "We identify the processes and data sources where automation can deliver the most benefit." },
      { title: "Pilot", text: "We build a small pilot on real data and measure its accuracy and value." },
      { title: "Integration", text: "We integrate the solution securely into your existing systems." },
      { title: "Monitoring", text: "We set up a dashboard that tracks quality, cost and user feedback." },
      { title: "Optimization", text: "We keep improving the solution based on new data and feedback." },
    ],
    deliverables: [
      "AI opportunity audit and benefit estimate",
      "Pilot solution and accuracy report",
      "Production-ready AI service",
      "Integration with your existing systems",
      "Monitoring and quality dashboard",
      "Data security policy",
    ],
    faqs: [
      {
        q: "Does the AI chatbot understand Azerbaijani well?",
        a: "Modern language models can work in Azerbaijani. We tune the system to your terminology and frequently asked questions, and test its answers against real conversation examples.",
      },
      {
        q: "Will our company data stay secure?",
        a: "At the start of the project, we decide together where your data will be stored and how it will be processed. When needed, the solution can be deployed on your own servers, with access managed through role-based permissions.",
      },
      {
        q: "Which AI models do you use?",
        a: "Depending on the task, we choose between OpenAI, Anthropic Claude and open-source models. We make the call by measuring the balance of quality, speed and cost during the pilot.",
      },
      {
        q: "How do you measure the benefit of an AI project?",
        a: "Before the project starts, we agree on the key metrics together — response time, the share of requests resolved automatically, operating costs — and report the actual results after the pilot.",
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
      "Off-the-shelf software forces your business to fit its templates. We do the opposite — we build the system around your processes. From sales to inventory, finance to reporting, your data lives in one place, and leadership decisions rest on numbers that update in real time.",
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
    process: [
      { title: "Process mapping", text: "We meet with each department to document current workflows and pain points." },
      { title: "Architecture", text: "We design the modules, data structure and integrations." },
      { title: "Phased development", text: "We roll the system out in stages, starting with the most critical module." },
      { title: "Migration & training", text: "We migrate your legacy data and run hands-on training for every department." },
      { title: "Support", text: "We provide technical support on agreed terms and keep building new modules." },
    ],
    deliverables: [
      "Process map and technical specification",
      "Custom CRM/ERP modules",
      "1C, banking and other integrations",
      "BI dashboards and automated reports",
      "Data migration",
      "Training and documentation",
    ],
    faqs: [
      {
        q: "Why is a custom system better than an off-the-shelf CRM?",
        a: "Off-the-shelf systems are built on generic templates and often charge a monthly fee for every user. A custom system is built around your processes, belongs to you and can be extended as your business grows.",
      },
      {
        q: "Can you integrate with 1C and banking systems?",
        a: "Yes. Integrations with 1C, bank APIs, the e-invoicing system, IP telephony and messaging platforms are all possible. We check what your specific systems support during the discovery stage.",
      },
      {
        q: "Can the system be rolled out in phases?",
        a: "Yes — and that’s exactly what we recommend. We start with the module that delivers the most value, usually CRM or inventory, and expand the system step by step.",
      },
      {
        q: "Will we lose our existing data?",
        a: "We validate and migrate your data from Excel, 1C or legacy systems, then confirm its accuracy together with each department after the migration.",
      },
    ],
  },
];
