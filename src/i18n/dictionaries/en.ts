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
    siteTitle: "Envo — Websites, Mobile Apps & CRM/ERP Solutions",
    titleTemplate: "%s | Envo",
    siteDescription:
      "Envo is a digital agency. We build websites, mobile apps and CRM/ERP systems.",
    keywords: [
      "website development",
      "custom website",
      "demo website",
      "mobile app development",
      "mobile apps for business",
      "CRM system",
      "ERP system",
      "digital agency",
    ],
    home: {
      title: "Envo — Websites, Mobile Apps & CRM/ERP Solutions",
      description:
        "Envo is a digital agency that builds websites, iOS and Android apps and custom CRM/ERP systems. Explore our working demos.",
    },
    services: {
      title: "Services — Web, Mobile & CRM/ERP Development",
      description:
        "Website development, mobile apps and CRM/ERP systems. Digital services from strategy through to support.",
    },
    demos: {
      title: "Demos — Language School Website, Course Management System, Equipment Rental Website",
      description:
        "Working demos built by Envo: a language school website, a course management system and an equipment rental website. Explore them and request a demo for your business.",
    },
    blog: {
      title: "Blog — Technology, Design & Business",
      description:
        "Practical articles and guides on web development, mobile apps, CRM/ERP systems and digital transformation.",
    },
    about: {
      title: "About Us — Envo Digital Agency",
      description:
        "Envo is a digital agency that builds websites, mobile apps and CRM/ERP systems. Our services and how we work.",
    },
    contact: {
      title: "Contact — Let’s Discuss Your Project",
      description: "Contact Envo: send a project inquiry or request a demo for your business.",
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
    viewDemos: "View demos",
    requestDemo: "Request a demo for my business",
  },

  common: {
    minRead: "min read",
    breadcrumb: "Breadcrumb",
    all: "All",
  },

  form: {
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
        "Envo is a digital agency. We take businesses to the next level with websites, mobile apps and CRM/ERP systems.",
      demosLink: "Explore our demos",
    },
    starter: {
      aria: "Project planner",
      service: "Service",
      servicePlaceholder: "What do you want to build?",
      timeline: "Timeline",
      timelinePlaceholder: "When should we start?",
      submit: "Get a quote",
    },
    stage: {
      url: "yourbrand.com",
      shopBrand: "Your Brand",
      shopTitle: "Autumn collection",
      shopCta: "Add to cart",
      leadsTitle: "Inquiries",
      leadsPeriod: "This week",
      leadsSources: ["Website", "Mobile app", "Website"],
      leadsStatuses: ["New", "Contacted", "Preparing offer"],
      crmTitle: "Sales pipeline",
      crmRevenue: "Monthly revenue",
      appGreeting: "Good morning",
      appHeading: "My appointments",
      appNext: "Next appointment",
      appDoctor: "Dental check-up",
      chipLead: "New inquiry",
      chipLeadValue: "From the website · just now",
      chipDemo: "Initial demo ready",
      chipCrm: "Added to CRM",
    },
    services: {
      eyebrow: "Services",
      title: "*End-to-end* digital solutions for your business",
      subtitle:
        "From strategy to design, engineering to support — the entire product cycle with one partner.",
    },
    demos: {
      eyebrow: "Demos",
      title: "How could your project *look and work*?",
      subtitle:
        "Working demos built by Envo: two websites and a management system. They aren’t client work — they’re examples to help you choose a direction.",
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
          title: "One partner, three disciplines",
          text: "We build websites, mobile apps and CRM/ERP solutions under a single plan — with no context lost between separate contractors.",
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
      board: {
        title: "Sales board",
        period: "This week",
        columns: ["Inquiry", "Offer", "Sale"],
        sources: ["Website", "App"],
      },
      goalsLabel: "Project goal",
      goals: ["Inquiries", "Online sales", "Time saved"],
      flow: ["Demo", "Feedback", "Launch"],
    },
    blog: {
      eyebrow: "Blog",
      title: "*Thoughts* on technology and business",
      subtitle: "Practical articles and guides on web, mobile and business systems.",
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
          q: "How can I request a demo for my business?",
          a: "Click “Request a demo for my business” anywhere on the site — the inquiry form opens with the demo request already selected. Choose your field and briefly describe your business and what you expect. Once we’ve reviewed your request, we’ll get in touch and agree on the direction and terms of the demo together. In the meantime, you can explore the ready-made examples in the Demos section.",
        },
        {
          q: "What information do you need to start a project?",
          a: "A short description is enough to begin: what your business does, which service you need (a website, a mobile app or a CRM/ERP system), the outcome you expect and when you’d like to start. If you have websites you like, an existing logo, copy or images, mention them too. We’ll clarify the remaining details together during the discovery stage.",
        },
      ],
    },
  },

  ctaBlock: {
    eyebrow: "Next step",
    title: "Let’s build your next *big project* together",
    text: "Tell us about your project — we’ll listen to your idea and put together a proposal covering the solution, phases and next steps.",
    primary: "Start a project",
    secondary: "View demos",
    whatsapp: "Message us on WhatsApp",
  },

  servicesPage: {
    eyebrow: "Services",
    title: "*Three disciplines* that grow your business",
    subtitle:
      "Each service is strong on its own; together they form a single digital ecosystem. Your website brings customers in, your mobile app keeps them, and CRM/ERP runs sales and internal processes in one place.",
    stackEyebrow: "Technologies",
    stackTitle: "A reliable, *modern* tech stack",
    demoEyebrow: "Demos",
    demoTitle: "Planning a project? *Start with a demo*",
    demoText:
      "Our language school website, course management system and equipment rental website demos show how your project could look and work.",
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
      "On website projects, we prepare an initial demo based on the agreed direction. Explore our ready-made demos, or request a demo for your business.",
  },

  demosPage: {
    eyebrow: "Demos",
    title: "Envo’s *working demos*",
    subtitle:
      "Two websites and a management system. Open any demo to explore its sections, features and mobile layout.",
    note: "Every project on this page is an Envo demo. None of them is client work: names, copy and visuals are for illustration only, and forms in the demos don’t send any data.",
    ctaTitle: "Want a demo for your business?",
    ctaText:
      "In your inquiry, briefly describe your business and what you expect — and we’ll shape the direction of the demo together.",
  },

  demo: {
    badge: "Demo",
    kinds: { site: "Website", app: "Web app · CRM" },
    allDemos: "All demos",
    envoHome: "Envo home page",
    cta: "Request a demo for my business",
    ctaShort: "Request a demo",
    disclaimer:
      "This is a demo created by Envo. Names, copy, people and visuals are for illustration only and don’t belong to a real company. Forms in the demo don’t send any data.",
    outroEyebrow: "Envo demo",
    outroTitle: "A solution like this can be built *for your business* too",
    outroText: "Briefly describe your business in your inquiry — and we’ll define the direction of an initial demo together.",
    otherDemos: "Other demos",
  },

  blogPage: {
    eyebrow: "Blog",
    title: "Knowledge, experience and *inspiration*",
    subtitle: "Practical writing on web, mobile, CRM/ERP and digital strategy.",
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
        "Envo is a digital agency that builds websites, mobile apps and CRM/ERP systems.",
    },
    intro: {
      eyebrow: "Who we are",
      title: "We connect technology to *business goals*",
      paragraphs: [
        "Envo covers a business’s digital needs in one place: from a website that attracts customers and a mobile app people use every day, to a CRM/ERP that brings sales, orders and internal processes into a single system.",
        "We don’t start a project by choosing technology — we start by understanding the business goal. Then we build the solution in phases, together with your feedback.",
        "On website projects, we prepare an initial demo so you can see the direction before you make a decision — that way, expectations are clear from the start.",
      ],
    },
    directions: {
      eyebrow: "Disciplines",
      title: "We serve businesses across *three disciplines*",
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
      text: "Explore our language school website, course management system and equipment rental website demos, or request a demo for your business.",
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
      title: "Start with our demos",
      text: "Before you get in touch, explore our ready-made demos.",
    },
  },

  footer: {
    tagline: "A digital agency building websites, mobile apps and CRM/ERP systems.",
    services: "Services",
    company: "Company",
    contact: "Contact",
    contactText: "Use the inquiry form for your project or demo request.",
    briefLink: "Inquiry form",
    follow: "Follow us",
    rights: "All rights reserved.",
    disciplines: "Web · Mobile · CRM/ERP",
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
