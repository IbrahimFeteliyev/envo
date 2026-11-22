import type { PostCategory, PostText } from "../types";

export const postCategories: Record<PostCategory, string> = {
  web: "Web development",
  mobile: "Mobile",
  ai: "Artificial intelligence",
  crm: "CRM/ERP",
  strategy: "Strategy",
};

export const posts: PostText[] = [
  {
    id: "website-cost-2026",
    slug: "website-cost-2026",
    title: "What drives the cost of a website in 2026 — and what to watch out for",
    excerpt:
      "You can receive quotes for the same brief that differ several times over. Where does the difference come from, and how should you plan your budget?",
    metaDescription:
      "What drives website development costs in 2026? The factors that shape the budget for corporate websites, e-commerce stores and landing pages — and the hidden costs.",
    tags: ["Websites", "Budget", "E-commerce"],
    body: [
      {
        type: "p",
        text: "Every company that decides to commission a website runs into the same question: how much will it cost? Quotes on the market range from a few hundred manats to tens of thousands, and at first glance the gap is hard to explain. In reality, the price depends less on the site itself than on the job it has to do for your business.",
      },
      { type: "h2", text: "What drives the price" },
      {
        type: "p",
        text: "Four core components determine what a website costs: strategy and research, custom design, development and integrations, and post-launch support. A template-based site is cheap, but it won’t set your brand apart — and it usually falls short on speed and SEO.",
      },
      {
        type: "ul",
        items: [
          "The number of pages and unique templates",
          "Custom design vs. an off-the-shelf template",
          "Integrations such as payments, CRM and 1C",
          "Multiple languages and content management",
          "Speed, security and SEO requirements",
        ],
      },
      { type: "h2", text: "Types of websites and budget" },
      {
        type: "p",
        text: "A landing page is usually the simplest format. A corporate website needs more pages and content management, while an e-commerce platform is more complex still, with payment, inventory and delivery integrations. Custom web platforms and SaaS products call for even larger budgets, depending on their functionality. An exact price can only be set once the brief is clear.",
      },
      {
        type: "callout",
        title: "Tip",
        text: "When comparing quotes, look past the bottom line to what’s actually included: how many design concepts you’ll get, whether there’s an admin panel, whether SEO and analytics are set up, and how long support lasts.",
      },
      { type: "h2", text: "Don’t forget the hidden costs" },
      {
        type: "p",
        text: "Hosting, a domain, an SSL certificate, paid plugins and licenses, and content creation are often left out of the initial quote. But the biggest hidden cost is the customers a slow or poorly built site drives away: the longer a page takes to load, the more likely visitors are to leave it.",
      },
      { type: "h2", text: "Treat your website as an investment, not an expense" },
      {
        type: "p",
        text: "A well-built website can pay for itself over time. So the real question isn’t “how much?” but “how much will this site earn me?” Before the project kicks off, set measurable goals — number of inquiries, online sales, brand awareness — and ask your partner exactly how they plan to hit them.",
      },
      {
        type: "quote",
        text: "You pay for a cheap website twice: once when it’s built, and again when it’s rebuilt.",
      },
    ],
  },
  {
    id: "azerbaijani-ai-chatbot",
    slug: "ai-chatbot-in-azerbaijani",
    title: "AI chatbots in Azerbaijani: a practical guide for business",
    excerpt:
      "Modern language models now speak Azerbaijani naturally. So what does it take to set up a chatbot properly, run it on your own data and measure the results?",
    metaDescription:
      "How to build an AI chatbot that speaks Azerbaijani: a practical business guide to RAG, knowledge bases, security and calculating ROI.",
    tags: ["AI", "Chatbots", "Automation"],
    body: [
      {
        type: "p",
        text: "Just a few years ago, Azerbaijani-language chatbots were little more than pre-written scripts, and customers quickly grew tired of them. Today, thanks to large language models, AI assistants understand the question, remember the context and phrase their answers the way a person would.",
      },
      { type: "h2", text: "What can a chatbot actually do?" },
      {
        type: "ul",
        items: [
          "Answer frequently asked questions 24/7",
          "Check order status and account details",
          "Book appointments and log requests",
          "Pre-qualify leads for the sales team",
          "Search the internal knowledge base for employees",
        ],
      },
      { type: "h2", text: "RAG: running a chatbot on your own data" },
      {
        type: "p",
        text: "A language model has broad general knowledge, but it doesn’t know your prices, policies or products. With RAG (Retrieval-Augmented Generation), the assistant first finds the relevant information in your company’s documents and then builds its answer on that alone. This prevents “made-up” answers and keeps information current.",
      },
      {
        type: "callout",
        title: "Important",
        text: "A chatbot’s quality depends more on its knowledge base than on the model. Update your documents, FAQs and policies before the project starts.",
      },
      { type: "h2", text: "Security and privacy" },
      {
        type: "p",
        text: "In banking, healthcare and the public sector, where data is stored is a critical question. In these cases, the solution is deployed on the company’s own infrastructure, personal data is masked before it reaches the model, and every conversation is recorded in an audit log.",
      },
      { type: "h2", text: "How should you measure the results?" },
      {
        type: "ol",
        items: [
          "The share of requests resolved automatically",
          "How many conversations are handed off to an agent, and why",
          "Average response and wait times",
          "Customer satisfaction (CSAT)",
        ],
      },
      {
        type: "p",
        text: "The best strategy is to start small: a short pilot on a single channel, covering the most frequently asked questions. Once the results are measured, expanding the assistant’s capabilities and channels is both fast and low-risk.",
      },
    ],
  },
  {
    id: "crm-vs-erp",
    slug: "crm-vs-erp",
    title: "CRM or ERP? How to choose the right system for your company",
    excerpt:
      "The two terms are often confused, but they solve different problems. Which system should you start with, when do you need both, and when does a custom solution pay off?",
    metaDescription:
      "What’s the difference between CRM and ERP? Learn which system your company needs, where to start and the advantages of a custom-built solution.",
    tags: ["CRM", "ERP", "Automation"],
    body: [
      {
        type: "p",
        text: "As a company grows, Excel spreadsheets and messaging groups stop being enough to run it. That’s usually when two acronyms enter the conversation: CRM and ERP. Both automate the business, but they answer different questions.",
      },
      { type: "h2", text: "CRM: everything about the customer" },
      {
        type: "p",
        text: "CRM (Customer Relationship Management) focuses on sales and marketing: capturing inquiries, the sales pipeline, customer communication history, tasks and sales reports. The goal: sell more and never lose a customer.",
      },
      { type: "h2", text: "ERP: the company’s inner workings" },
      {
        type: "p",
        text: "ERP (Enterprise Resource Planning) manages the company’s resources: inventory, procurement, production, finance and HR. The goal: cut costs, make processes transparent and create a single source of truth.",
      },
      {
        type: "ul",
        items: [
          "If your main problem is sales — start with CRM",
          "If your main problem is inventory, costs and reporting — start with ERP",
          "If both are critical — build a unified platform in phases",
        ],
      },
      { type: "h2", text: "Off-the-shelf or custom?" },
      {
        type: "p",
        text: "Off-the-shelf systems get you up and running fast, but subscription costs climb as your user count grows, and you end up bending your processes to fit the system. A custom solution takes more investment up front, but it belongs entirely to you and becomes a competitive advantage.",
      },
      {
        type: "callout",
        title: "Rule of thumb",
        text: "If your processes are standard and your team is small, start with an off-the-shelf solution. If you have unique workflows, lots of integrations and more than 30 users, a custom system pays off in the long run.",
      },
      { type: "h2", text: "Three steps to a successful rollout" },
      {
        type: "ol",
        items: [
          "Document your current processes and prioritize the key problems",
          "Start with the module that delivers the most value and see first results early",
          "Bring your team in early and make time for training",
        ],
      },
    ],
  },
  {
    id: "react-native-vs-flutter",
    slug: "react-native-vs-flutter-2026",
    title: "React Native or Flutter: which should you choose in 2026?",
    excerpt:
      "Both technologies have matured and can power outstanding apps. The right choice depends on your team, your product and your long-term plans.",
    metaDescription:
      "React Native vs. Flutter in 2026: performance, development speed, ecosystem and cost compared. Choose the right technology for your mobile app.",
    tags: ["Mobile", "React Native", "Flutter"],
    body: [
      {
        type: "p",
        text: "Cross-platform development is no longer a compromise. Many of the world’s most popular apps today are built with React Native or Flutter. But which one is the better fit for your project?",
      },
      { type: "h2", text: "React Native: the power of the web ecosystem" },
      {
        type: "p",
        text: "React Native is built on JavaScript and TypeScript, which makes it the natural choice for teams that already work with React. Thanks to the New Architecture, its performance now comes very close to native, while Expo greatly simplifies development, testing and publishing. If you already have a React-based website, you can reuse part of the code and know-how.",
      },
      { type: "h2", text: "Flutter: pixel-perfect interfaces" },
      {
        type: "p",
        text: "Flutter apps are written in Dart, and the framework draws the interface with its own rendering engine. That gives you full control over complex animations and custom design, and ensures a consistent look on every device. Flutter is also a strong choice if you plan to expand to web and desktop.",
      },
      {
        type: "ul",
        items: [
          "Your team knows React — React Native",
          "Your interface is highly custom and animation-heavy — Flutter",
          "Sharing code with the web matters — React Native",
          "You need one UI across mobile, web and desktop — Flutter",
        ],
      },
      {
        type: "callout",
        title: "Our approach",
        text: "At Envo, we don’t pick the technology in advance: we base the decision on the product’s requirements, your team’s experience and your plans for the future.",
      },
      { type: "h2", text: "When do you need native?" },
      {
        type: "p",
        text: "For apps that demand heavy 3D graphics, AR, complex audio processing or day-one access to the latest platform features, Swift and Kotlin are still the best choice. In practice, teams often go hybrid: the core app is cross-platform, while critical modules are written natively.",
      },
    ],
  },
  {
    id: "core-web-vitals",
    slug: "core-web-vitals-site-speed",
    title: "Core Web Vitals: why faster websites sell more",
    excerpt:
      "Google treats site speed as a ranking factor, and users abandon slow sites within seconds. So how do you improve LCP, INP and CLS?",
    metaDescription:
      "What are Core Web Vitals, and how does site speed affect sales? Practical steps to improve your LCP, INP and CLS scores.",
    tags: ["SEO", "Performance", "Websites"],
    body: [
      {
        type: "p",
        text: "A significant share of visitors leave a slow mobile site without waiting for it to load. Meanwhile, Google considers Core Web Vitals as one of the ranking factors in search results. In other words, a slow site loses both customers and visibility.",
      },
      { type: "h2", text: "The three core metrics" },
      {
        type: "ul",
        items: [
          "LCP (Largest Contentful Paint) — how fast the main content appears. Target: under 2.5 seconds",
          "INP (Interaction to Next Paint) — how quickly the page responds to clicks and taps. Target: under 200 ms",
          "CLS (Cumulative Layout Shift) — unexpected movement of page elements. Target: under 0.1",
        ],
      },
      { type: "h2", text: "How to improve LCP" },
      {
        type: "p",
        text: "Serve key images in modern formats (AVIF, WebP) at the right size, load the above-the-fold image with priority, optimize your fonts and use server-rendered HTML. Modern frameworks like Next.js handle most of this automatically.",
      },
      { type: "h2", text: "INP: the new measure of interactivity" },
      {
        type: "p",
        text: "Heavy JavaScript bundles and third-party scripts are INP’s worst enemies. Remove code you don’t need, load components on demand, and defer scripts like analytics and chat widgets until after the main content.",
      },
      {
        type: "callout",
        title: "Practical tip",
        text: "Start optimizing by measuring: compare real user data (Chrome UX Report, analytics) before and after your changes, so you see the impact in numbers rather than guesswork.",
      },
      { type: "h2", text: "CLS: a stable page, a happy user" },
      {
        type: "p",
        text: "Reserve dimensions for images and ad slots in advance, keep text from jumping while fonts load, and never inject content dynamically above existing elements. Details that look minor like these fundamentally change the user experience.",
      },
      {
        type: "quote",
        text: "Performance is part of design. Even the most beautiful interface goes unseen if it takes too long to load.",
      },
    ],
  },
  {
    id: "digital-transformation-roadmap",
    slug: "digital-transformation-roadmap-smes",
    title: "Digital transformation: a 5-step roadmap for SMEs",
    excerpt:
      "Digital transformation isn’t just for big corporations. Small and medium-sized businesses can achieve big results on a limited budget — as long as they take the right steps in the right order.",
    metaDescription:
      "A digital transformation roadmap for small and medium-sized businesses: audit, priorities, quick wins, automation and data-driven management.",
    tags: ["Strategy", "SMEs", "Digitalization"],
    body: [
      {
        type: "p",
        text: "For many people, digital transformation conjures up expensive systems and lengthy projects. In reality, it’s less about technology and more about mindset: looking at your business processes through the lens of customers and data. The good news for small and medium-sized businesses is that they’re more agile and can put change into practice faster.",
      },
      { type: "h2", text: "1. Audit where you stand today" },
      {
        type: "p",
        text: "Find out which channels your customers use to reach you, which processes eat up the most time and where your data lives. The places where you lose the most time are where your transformation should begin.",
      },
      { type: "h2", text: "2. Set your priorities" },
      {
        type: "p",
        text: "Don’t try to change everything at once. Use an impact/effort matrix to pick the 2–3 initiatives that deliver the most value for the least effort.",
      },
      { type: "h2", text: "3. Go for quick wins" },
      {
        type: "ul",
        items: [
          "An online booking or order form",
          "All inquiries collected in a single CRM",
          "An AI assistant for frequently asked questions",
          "Automated invoices and reminders",
        ],
      },
      { type: "h2", text: "4. Automate your processes" },
      {
        type: "p",
        text: "Once the first results are in, move on to deeper automation: inventory accounting, financial reporting and integrations between systems. The aim is to free your people from repetitive work and refocus them on customers and growth.",
      },
      { type: "h2", text: "5. Manage by data" },
      {
        type: "p",
        text: "Once all your systems are connected, build real-time KPI dashboards for leadership. When decisions rest on numbers rather than intuition, the business becomes more predictable and more sustainable.",
      },
      {
        type: "callout",
        title: "Getting started",
        text: "In an initial conversation with Envo, we can map out the first priority steps for your business together. Write to us through the inquiry form.",
      },
    ],
  },
];
