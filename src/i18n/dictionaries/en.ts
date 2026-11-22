import type { Dictionary } from "./az";

/**
 * English UI dictionary.
 * Words wrapped in *asterisks* are rendered as the italic serif accent.
 *
 * Copy rule: no figures, client names, reviews, ratings, prices, timeframes or
 * contact details that Envo has not confirmed.
 */
const en: Dictionary = {
  meta: {
    siteTitle: "Envo — Websites, Mobile Apps, AI & CRM/ERP Solutions",
    titleTemplate: "%s | Envo",
    siteDescription:
      "Envo is a digital agency. We build websites, mobile apps, AI solutions and CRM/ERP systems.",
    keywords: [
      "website development",
      "custom website",
      "demo website",
      "mobile app development",
      "AI solutions for business",
      "AI chatbot",
      "CRM system",
      "ERP system",
      "digital agency",
    ],
    home: {
      title: "Envo — Websites, Mobile Apps, AI & CRM/ERP Solutions",
      description:
        "Envo is a digital agency that builds websites, iOS and Android apps, AI solutions and custom CRM/ERP systems. Browse demo websites for your industry.",
    },
    services: {
      title: "Services — Web, Mobile, AI & CRM/ERP Development",
      description:
        "Website development, mobile apps, AI solutions and CRM/ERP systems. Digital services from strategy through to support.",
    },
    demos: {
      title: "Demo Websites — Café, Beauty Salon, Auto Service & Dental Clinic",
      description:
        "Demo websites Envo has created for different industries. See what your website could look like and request a demo for your business.",
    },
    blog: {
      title: "Blog — Technology, Design & Business",
      description:
        "Practical articles and guides on web development, mobile apps, artificial intelligence and digital transformation.",
    },
    about: {
      title: "About Us — Envo Digital Agency",
      description:
        "Envo is a digital agency that builds websites, mobile apps, AI solutions and CRM/ERP systems. Our services and how we work.",
    },
    contact: {
      title: "Contact — Let’s Discuss Your Project",
      description: "Contact Envo: send a project inquiry or request a demo website for your business.",
    },
  },

  nav: {
    home: "Home",
    services: "Services",
    demos: "Demos",
    about: "About",
    blog: "Blog",
    contact: "Contact",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    skipToContent: "Skip to main content",
    allServices: "All services",
    megaTitle: "Have a project in mind?",
    megaText: "Tell us about it in a few sentences — and let’s turn your idea into a clear plan together.",
    megaCta: "Send an inquiry",
    getInTouch: "Get in touch",
  },

  cta: {
    startProject: "Start a project",
    discussProject: "Let’s discuss your project",
    viewAll: "View all",
    learnMore: "Learn more",
    readArticle: "Read article",
    getQuote: "Get a quote",
    contactUs: "Contact us",
    allPosts: "All articles",
    allServices: "All services",
    view: "View",
    viewDemo: "View demo",
    viewDemos: "View demo websites",
    requestDemo: "Request a demo for my business",
  },

  common: {
    minRead: "min read",
    breadcrumb: "Breadcrumb",
    all: "All",
  },

  form: {
    budgetOptions: [
      { value: "b1", label: "Up to AZN 5,000" },
      { value: "b2", label: "AZN 5,000–15,000" },
      { value: "b3", label: "AZN 15,000–50,000" },
      { value: "b4", label: "AZN 50,000+" },
    ],
    timelineOptions: [
      { value: "t1", label: "Right away" },
      { value: "t2", label: "Within a month" },
      { value: "t3", label: "1–3 months" },
      { value: "t4", label: "Just exploring" },
    ],
    otherService: "Other",
  },

  home: {
    hero: {
      badge: "Now booking projects for 2026",
      titleLine1: "Your digital future,",
      titleLine2: "*masterfully* built.",
      subtitle:
        "Envo is a digital agency. We take businesses to the next level with websites, mobile apps, AI solutions and CRM/ERP systems.",
      demosLink: "See demo websites for your industry",
    },
    starter: {
      aria: "Project planner",
      service: "Service",
      servicePlaceholder: "What do you want to build?",
      budget: "Budget",
      budgetPlaceholder: "Estimated budget",
      timeline: "Timeline",
      timelinePlaceholder: "When should we start?",
      submit: "Get a quote",
    },
    stage: {
      url: "yourbrand.com",
      shopBrand: "Your Brand",
      shopTitle: "Autumn collection",
      shopCta: "Add to cart",
      chatTitle: "AI assistant",
      chatOnline: "Online",
      chatUser: "When will my order arrive?",
      chatBot: "Your order is on its way. Shall I send you the tracking link?",
      chatInput: "Type a message…",
      crmTitle: "Sales pipeline",
      crmRevenue: "Monthly revenue",
      appGreeting: "Good morning",
      appHeading: "My appointments",
      appNext: "Next appointment",
      appDoctor: "Dental check-up",
      chipLead: "New inquiry",
      chipLeadValue: "From the website · just now",
      chipDemo: "Initial demo ready",
      chipAi: "AI assistant active",
    },
    services: {
      eyebrow: "Services",
      title: "*End-to-end* digital solutions for your business",
      subtitle:
        "From strategy to design, engineering to support — the entire product cycle with one partner.",
    },
    demos: {
      eyebrow: "Demo websites",
      title: "What could your website *look like*?",
      subtitle:
        "Sample websites Envo has created for different industries. They aren’t client work — they’re demos to help you choose a direction.",
      moreTitle: "Don’t see your industry here?",
      moreText: "Tell us about your business — and together we’ll shape the direction of an initial demo for your industry.",
    },
    process: {
      eyebrow: "Process",
      title: "How *we work*",
      subtitle:
        "On website projects, we work with an initial demo so you can see the direction before you make a decision.",
      serviceLink: "Website development",
      steps: [
        {
          title: "Discovery",
          text: "We clarify your business, the purpose of the site and your key needs.",
        },
        {
          title: "Initial demo",
          text: "We present a first look at the site, based on the agreed direction.",
        },
        {
          title: "Feedback & revisions",
          text: "We gather your feedback on the demo and refine the content and layout.",
        },
        {
          title: "Launch preparation",
          text: "We complete the agreed work, test it and get it ready to go live.",
        },
      ],
    },
    why: {
      eyebrow: "Why Envo",
      title: "Not a contractor — a *technology partner*",
      subtitle:
        "We start every project with your business goal, keep the process transparent and shape the result together with you.",
      items: [
        {
          title: "Focused on business goals",
          text: "We start every project with a clear goal: inquiries, sales or time saved. Beautiful design isn’t the goal — it’s the means of reaching it.",
        },
        {
          title: "A transparent process",
          text: "You see the outcome of every stage: from the initial demo to launch, we move forward with your feedback.",
        },
        {
          title: "One partner, four disciplines",
          text: "We build web, mobile, AI and CRM/ERP solutions under a single plan — with no context lost between separate contractors.",
        },
        {
          title: "Modern standards",
          text: "We follow modern best practices for code quality, security and accessibility.",
        },
        {
          title: "Support & development",
          text: "We agree together on the scope and terms of post-launch support and development.",
        },
      ],
      goalsLabel: "Project goal",
      goals: ["Inquiries", "Online sales", "Time saved"],
      flow: ["Demo", "Feedback", "Launch"],
    },
    blog: {
      eyebrow: "Blog",
      title: "*Thoughts* on technology and business",
      subtitle: "Practical articles and guides on web, mobile, AI and business systems.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked *questions*",
      subtitle: "Can’t find the answer you need? Write to us through the inquiry form.",
      ask: "Ask a question",
      items: [
        {
          q: "How is the cost of a project determined?",
          a: "Pricing depends on the project’s scope, functionality and timeline. After the discovery stage, we set out the scope of work, phases and price in a written proposal.",
        },
        {
          q: "How long does a project take?",
          a: "The timeline depends on the scope of work, integrations and how ready your content is. After the discovery stage, we agree on a phased plan and timeline together.",
        },
        {
          q: "What is an initial demo?",
          a: "An initial demo is a first look at your website, based on the agreed direction. It helps you see the site’s structure, style and key sections before you make a final decision. The terms of the demo are agreed separately once you get in touch.",
        },
        {
          q: "Do you provide support after launch?",
          a: "Yes. We offer support and development services after launch. The scope and terms of support are agreed separately in the project proposal.",
        },
        {
          q: "Can you upgrade our existing system?",
          a: "Yes. We start with a technical and UX audit, then give you a well-reasoned recommendation for either phased improvements or a rebuild.",
        },
        {
          q: "Do you sign non-disclosure agreements (NDAs)?",
          a: "Yes. When needed, we can sign an NDA before discussing the details of your project. Terms covering code and intellectual property rights are set out in the contract.",
        },
      ],
    },
  },

  ctaBlock: {
    eyebrow: "Next step",
    title: "Let’s build your next *big project* together",
    text: "Tell us about your project — we’ll listen to your idea and put together a proposal covering the solution, phases and next steps.",
    primary: "Start a project",
    secondary: "View demo websites",
    whatsapp: "Message us on WhatsApp",
  },

  servicesPage: {
    eyebrow: "Services",
    title: "*Four disciplines* that grow your business",
    subtitle:
      "Each service is strong on its own; together they form a single digital ecosystem. Your website brings customers in, your app keeps them, AI speeds up your processes — and CRM runs it all.",
    stackEyebrow: "Technologies",
    stackTitle: "A reliable, *modern* tech stack",
    demoEyebrow: "Demo websites",
    demoTitle: "Thinking about a website? *Start with a demo*",
    demoText:
      "Our sample websites for a café, a beauty salon, an auto service and a dental clinic show what your website could look like.",
  },

  serviceDetail: {
    featuresEyebrow: "Capabilities",
    featuresTitle: "What we *offer*",
    processEyebrow: "Process",
    processTitle: "How we work, *step by step*",
    deliverablesTitle: "What the project can include",
    stackTitle: "Technologies",
    faqTitle: "Frequently asked *questions*",
    otherServices: "Other services",
    asideTitle: "Let’s discuss your project",
    pricingNote: "Price and timeline depend on the project’s scope and are agreed in writing after the discovery stage.",
    demoEyebrow: "Initial demo",
    demoTitle: "*See your website* before you decide",
    demoText:
      "On website projects, we prepare an initial demo based on the agreed direction. Browse our sample websites by industry, or request a demo for your business.",
  },

  demosPage: {
    eyebrow: "Demos",
    title: "*Demo websites* by industry",
    subtitle:
      "Sample websites Envo has created for different industries. Open any demo to explore its sections, features and mobile layout.",
    note: "All websites on this page are Envo demo samples. They aren’t client work; names, copy and visuals are for illustration only.",
    ctaTitle: "Want a demo for your business?",
    ctaText:
      "In your inquiry, briefly describe your business and what you expect from your website — and we’ll shape the direction of the demo together.",
  },

  demo: {
    badge: "Demo",
    label: "Sample website",
    allDemos: "All demos",
    envoHome: "Envo home page",
    cta: "Request a demo for my business",
    ctaShort: "Request a demo",
    disclaimer:
      "This is a demo website created by Envo. The business name, copy and visuals are for illustration only and don’t belong to a real company.",
    bookingNotice:
      "Demo mode: this form doesn’t send any requests. We can build a feature like this into a real website for your business.",
    placeholders: {
      addressLabel: "Address",
      address: "Your business address",
      phoneLabel: "Phone",
      phone: "Your phone number",
      hoursLabel: "Opening hours",
      hours: "Your opening hours",
    },
    outroEyebrow: "Envo demo",
    outroTitle: "A website like this can be built *for your business* too",
    outroText: "Briefly describe your business in your inquiry — and we’ll define the direction of an initial demo together.",
    otherDemos: "Other demos",
  },

  blogPage: {
    eyebrow: "Blog",
    title: "Knowledge, experience and *inspiration*",
    subtitle: "Practical writing on web, mobile, AI and digital strategy.",
    featured: "Featured article",
    latest: "Latest articles",
    filterLabel: "Filter by category",
  },

  blogPost: {
    toc: "Contents",
    share: "Share",
    copyLink: "Copy link",
    copied: "Copied!",
    relatedTitle: "Related *articles*",
    back: "All articles",
    ctaTitle: "Have a project in this area?",
    ctaText: "Tell us about your project — and let’s work out the next steps together.",
  },

  about: {
    hero: {
      eyebrow: "About us",
      title: "We build *digital solutions* for businesses",
      subtitle:
        "Envo is a digital agency that builds websites, mobile apps, AI solutions and CRM/ERP systems.",
    },
    intro: {
      eyebrow: "Who we are",
      title: "We connect technology to *business goals*",
      paragraphs: [
        "Envo covers a business’s digital needs in one place: from a website that attracts customers and a mobile app people use every day, to AI that speeds up processes and a CRM/ERP that brings all your work into a single system.",
        "We don’t start a project by choosing technology — we start by understanding the business goal. Then we build the solution in phases, together with your feedback.",
        "On website projects, we prepare an initial demo so you can see the direction before you make a decision — that way, expectations are clear from the start.",
      ],
    },
    directions: {
      eyebrow: "Disciplines",
      title: "We serve businesses across *four disciplines*",
      subtitle: "Each discipline works on its own; together, they form a single digital system.",
    },
    approach: {
      eyebrow: "Approach",
      title: "How we *approach* a project",
      items: [
        {
          title: "We start with the goal",
          text: "The first question isn’t “which technology?” but “what does the business need to achieve?” We choose the solution to fit that goal.",
        },
        {
          title: "We show first",
          text: "Whenever possible, we share a first look or a prototype early on, so decisions are made based on a real example.",
        },
        {
          title: "Clear communication",
          text: "We explain the goal, outcome and next step of every stage in plain language.",
        },
        {
          title: "Lasting solutions",
          text: "We build solutions on modern technology that are easy to manage and can be extended later.",
        },
      ],
    },
    demo: {
      title: "On website projects, we start with an initial demo",
      text: "Browse our sample websites for a café, a beauty salon, an auto service and a dental clinic, or request a demo for your business.",
    },
  },

  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Let’s *talk*",
      subtitle:
        "Tell us about your project in a few sentences — we’ll review your inquiry and get in touch for an introductory conversation.",
    },
    channels: {
      title: "Reach us directly",
      email: "Email",
      phone: "Phone",
      whatsapp: "WhatsApp",
      whatsappText: "Send a message",
      office: "Office",
      map: "Open in Maps",
    },
    form: {
      title: "Project inquiry",
      subtitle: "You don’t have to fill in every field — what matters most is that you share your idea with us.",
      name: "Your name",
      namePlaceholder: "Full name",
      email: "Email",
      emailPlaceholder: "name@company.com",
      phone: "Phone",
      phonePlaceholder: "+994 50 000 00 00",
      company: "Company",
      companyPlaceholder: "Company name",
      topic: "Type of inquiry",
      topicOptions: [
        { value: "project", label: "Project inquiry" },
        { value: "demo", label: "A demo for my business" },
      ],
      industry: "Your industry",
      industryOther: "Other industry",
      service: "Service you’re interested in",
      budget: "Estimated budget",
      timeline: "When would you like to start?",
      message: "About the project",
      messagePlaceholder: "Tell us briefly about your goals, audience and expectations…",
      consent: "I agree to the processing of my data for the purpose of responding to my inquiry.",
      submit: "Send inquiry",
      sending: "Sending…",
      successTitle: "Thank you!",
      successText: "We’ve received your inquiry and will be in touch soon.",
      again: "Send another inquiry",
      disabled: "Online inquiries are currently unavailable.",
      errors: {
        required: "Please fill in this field",
        email: "Please enter a valid email address",
        phone: "Please enter a valid phone number",
        consent: "Please give your consent to continue",
        generic: "We couldn’t send your inquiry. Please try again a little later.",
      },
      privacy: "Your data is used only to respond to your inquiry.",
    },
    next: {
      title: "What happens after you reach out?",
      steps: [
        "We review your inquiry",
        "We get in touch for an introductory conversation",
        "We agree on the next steps together",
      ],
    },
    demoCard: {
      title: "Thinking about a website?",
      text: "Before you get in touch, browse demo websites for your industry.",
    },
  },

  footer: {
    tagline: "A digital agency building websites, mobile apps, AI solutions and CRM/ERP systems.",
    services: "Services",
    company: "Company",
    contact: "Contact",
    contactText: "Use the inquiry form for your project or demo request.",
    briefLink: "Inquiry form",
    follow: "Follow us",
    rights: "All rights reserved.",
    disciplines: "Web · Mobile · AI · CRM/ERP",
    backToTop: "Back to top",
  },

  notFound: {
    eyebrow: "Error 404",
    title: "This page *couldn’t be found*",
    text: "The page you’re looking for has been moved, deleted or never existed.",
    home: "Back to home",
    contact: "Contact us",
  },
};

export default en;
