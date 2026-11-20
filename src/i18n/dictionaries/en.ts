import type { Dictionary } from "./az";

/**
 * English UI dictionary.
 * Words wrapped in *asterisks* are rendered as the italic serif accent.
 */
const en: Dictionary = {
  meta: {
    siteTitle: "Naxis — Web Development, Mobile Apps, AI & CRM | Baku",
    titleTemplate: "%s | Naxis",
    siteDescription:
      "Naxis is a technology studio in Baku: website development, mobile apps, AI solutions and CRM/ERP systems. We carry your business into its digital future.",
    keywords: [
      "website development",
      "web development Baku",
      "mobile app development",
      "AI solutions for business",
      "AI chatbot",
      "CRM system",
      "ERP system",
      "IT company Baku",
    ],
    home: {
      title: "Naxis — Web Development, Mobile Apps, AI & CRM | Baku",
      description:
        "A premium technology studio in Baku: website development, iOS and Android apps, AI agents and custom CRM/ERP systems. Book a free consultation.",
    },
    services: {
      title: "Services — Web, Mobile, AI & CRM/ERP Development",
      description:
        "Website development, mobile apps, AI solutions and CRM/ERP systems. End-to-end digital services, from strategy through to ongoing support.",
    },
    projects: {
      title: "Projects — Portfolio & Case Studies",
      description:
        "Selected work by Naxis: digital products delivering measurable results in e-commerce, banking, healthcare, logistics and real estate.",
    },
    blog: {
      title: "Blog — Technology, Design & Business",
      description:
        "Practical articles and guides on web development, mobile apps, artificial intelligence and digital transformation.",
    },
    about: {
      title: "About Us — A Technology Studio in Baku",
      description:
        "Since 2018, Naxis and its team of 40+ specialists have built digital products for clients in 12 countries. Meet our story, values and team.",
    },
    contact: {
      title: "Contact — Let’s Discuss Your Project",
      description:
        "Contact Naxis: tell us about your project and we’ll reply within 24 hours. 90A Nizami St, Baku. Phone, email and WhatsApp.",
    },
  },

  nav: {
    home: "Home",
    services: "Services",
    projects: "Projects",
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
    megaText: "Let’s turn your idea into a technical plan in a free 45-minute consultation.",
    megaCta: "Book a consultation",
    getInTouch: "Get in touch",
  },

  cta: {
    startProject: "Start a project",
    discussProject: "Let’s discuss your project",
    viewWork: "See our work",
    viewAll: "View all",
    learnMore: "Learn more",
    readArticle: "Read article",
    viewCase: "View case study",
    getQuote: "Get a quote",
    contactUs: "Contact us",
    allProjects: "All projects",
    allPosts: "All articles",
    allServices: "All services",
    view: "View",
  },

  common: {
    minRead: "min read",
    readingTime: "Reading time",
    published: "Published",
    author: "Author",
    client: "Client",
    industry: "Industry",
    service: "Service",
    year: "Year",
    duration: "Duration",
    location: "Location",
    all: "All",
    startingFrom: "Starting from",
    from: "",
    timeline: "Timeline",
    tech: "Tech stack",
    breadcrumb: "Breadcrumb",
    projectsCount: "projects",
    rating: "client satisfaction",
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
        "Naxis is a technology studio based in Baku. We take businesses to the next level with websites, mobile apps, AI solutions and CRM/ERP systems.",
      proof: "120+ projects",
      scroll: "Scroll down",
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
      note: "Average response time — 2 hours",
    },
    stage: {
      url: "kehreba.az",
      shopTitle: "Autumn collection",
      shopCta: "Add to cart",
      chatTitle: "Bulud AI",
      chatOnline: "Online",
      chatUser: "How can I raise my card limit?",
      chatBot: "In the mobile app, go to “Cards” and tap “Change limit”. Shall I open it for you?",
      chatInput: "Type a message…",
      crmTitle: "Sales pipeline",
      crmRevenue: "Monthly revenue",
      appGreeting: "Good morning",
      appNext: "Next appointment",
      appDoctor: "Dr. Gunay Ahmadova",
      chipConversion: "Conversion",
      chipSpeed: "Lighthouse",
      chipAi: "AI agent active",
    },
    clients: {
      title: "Companies that trust us",
    },
    services: {
      eyebrow: "Services",
      title: "*End-to-end* digital solutions for your business",
      subtitle:
        "From strategy to design, engineering to support — the entire product cycle under one team.",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects with *measurable* results",
      subtitle:
        "We start every project with a business goal and finish it with numbers. Here’s some of our latest work.",
    },
    stats: {
      eyebrow: "Naxis in numbers",
      title: "Eight years of turning *ideas* into products",
      items: [
        { value: 120, suffix: "+", label: "Projects delivered" },
        { value: 8, suffix: "", label: "Years of experience" },
        { value: 40, suffix: "+", label: "Specialists" },
        { value: 12, suffix: "", label: "Countries served" },
      ],
    },
    why: {
      eyebrow: "Why Naxis",
      title: "Not a contractor — a *technology partner*",
      subtitle: "80% of our clients come back to us for a second project. The reason is simple.",
      items: [
        {
          title: "Focused on business outcomes",
          text: "We start every project with a measurable goal: sales, leads, time saved. Beautiful design is the means, not the end.",
        },
        {
          title: "A fully transparent process",
          text: "Live demos every two weeks, an open task board and fixed pricing. The only surprises are pleasant ones.",
        },
        {
          title: "One team, full cycle",
          text: "Strategists, designers, engineers and AI specialists sit at the same table — no lost context, no delays.",
        },
        {
          title: "International standards",
          text: "We hold ourselves to the code quality, security and accessibility standards of global product companies.",
        },
        {
          title: "Long-term support",
          text: "Launch is only the beginning. We grow your product with SLA-backed support and continuous development.",
        },
      ],
      metricLabel: "Client return rate",
      demoLabel: "Sprint demo",
      uptimeLabel: "Uptime SLA",
    },
    process: {
      eyebrow: "Process",
      title: "From idea to *launch*",
      subtitle: "Clear phases, fixed timelines and your input at every step.",
      steps: [
        {
          title: "Discovery",
          text: "We research your business goals, users and market. The outcome is a clear product strategy and a technical plan.",
          duration: "1–2 weeks",
        },
        {
          title: "Design",
          text: "We create prototypes, a visual concept and a design system, and test them with real users.",
          duration: "2–4 weeks",
        },
        {
          title: "Development",
          text: "We build in two-week sprints and show you a working version at the end of each one.",
          duration: "4–12 weeks",
        },
        {
          title: "Launch",
          text: "After performance, security and quality checks, we put the product in your users’ hands.",
          duration: "1 week",
        },
        {
          title: "Growth",
          text: "We keep evolving your product with analytics, A/B tests and new features.",
          duration: "Ongoing",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "What our partners *say*",
    },
    blog: {
      eyebrow: "Blog",
      title: "*Thoughts* on technology and business",
      subtitle: "Articles and guides drawn from our team’s hands-on experience.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked *questions*",
      subtitle: "Can’t find the answer you need? Write to us — we reply within a few hours.",
      items: [
        {
          q: "How is the cost of a project calculated?",
          a: "Pricing depends on the project’s scope, functionality and timeline. After a discovery call, we send a written, fixed-price proposal broken down into phases — with no hidden costs.",
        },
        {
          q: "How long does a project take?",
          a: "A landing page takes 2–3 weeks, a corporate website 4–6 weeks, and a mobile app or CRM system 2–4 months. We split large projects into phases and deliver first results fast.",
        },
        {
          q: "Do you work with international clients?",
          a: "Yes. We have clients in 12 countries. We work in Azerbaijani, English and Russian and adapt our communication to your time zone.",
        },
        {
          q: "Do you provide support after launch?",
          a: "Yes. Every project includes 3 months of free technical support. After that, we offer SLA-based monthly support and development plans.",
        },
        {
          q: "Can you upgrade our existing system?",
          a: "Absolutely. We start with a technical and UX audit, then give you a well-reasoned recommendation: either phased improvements or a rebuild from scratch.",
        },
        {
          q: "Do you sign non-disclosure agreements (NDAs)?",
          a: "Yes. We can sign an NDA before our first meeting. All code and intellectual property rights are fully transferred to you at the end of the project.",
        },
      ],
    },
  },

  ctaBlock: {
    eyebrow: "Next step",
    title: "Let’s build your next *big project* together",
    text: "In a free 45-minute consultation, we’ll listen to your idea and give you an initial proposal covering the technical approach, timeline and budget.",
    primary: "Start a project",
    secondary: "Message us on WhatsApp",
    response: "Average response time — 2 hours",
  },

  servicesPage: {
    eyebrow: "Services",
    title: "*Four disciplines* that grow your business",
    subtitle:
      "Each service is strong on its own; together they form a single digital ecosystem. Your website brings customers in, your app keeps them, AI speeds up your processes — and CRM runs it all.",
    ecosystem: "One ecosystem",
    modelsEyebrow: "Engagement",
    modelsTitle: "Choose how we *work together*",
    models: [
      {
        title: "Fixed-price project",
        text: "A clear brief with a fixed budget and timeline. Ideal for a new website, app or MVP.",
        tag: "Most popular",
      },
      {
        title: "Dedicated team",
        text: "A team of designers, engineers and managers working full-time on your product.",
        tag: "Built for scale",
      },
      {
        title: "Support & development",
        text: "SLA-based technical support, monitoring and monthly development hours.",
        tag: "Long-term",
      },
    ],
    stackEyebrow: "Technologies",
    stackTitle: "A reliable, *modern* tech stack",
  },

  serviceDetail: {
    featuresEyebrow: "Capabilities",
    featuresTitle: "What we *offer*",
    benefitsEyebrow: "Results",
    benefitsTitle: "The results our clients *achieve* on average",
    processEyebrow: "Process",
    processTitle: "How we work, *step by step*",
    deliverablesTitle: "What you get at the end of the project",
    stackTitle: "Technologies",
    relatedEyebrow: "Case studies",
    relatedTitle: "Our *projects* in this area",
    faqTitle: "Frequently asked *questions*",
    otherServices: "Other services",
    pricingNote: "The exact price is confirmed after the discovery call.",
  },

  projectsPage: {
    eyebrow: "Portfolio",
    title: "*Projects* that speak in numbers",
    subtitle:
      "See how we’ve helped companies in banking, retail, healthcare, logistics and real estate grow digitally.",
    filterLabel: "Filter by service",
  },

  projectDetail: {
    overview: "Overview",
    challenge: "Challenge",
    solution: "Solution",
    approach: "Approach",
    results: "Results",
    resultsTitle: "The *results* in numbers",
    stack: "Tech stack",
    next: "Next project",
    gallery: "Screens",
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
    writtenBy: "Written by",
    relatedTitle: "Related *articles*",
    back: "All articles",
    ctaTitle: "Have a project in this area?",
    ctaText: "Book a free consultation with our experts.",
  },

  about: {
    hero: {
      eyebrow: "About us",
      title: "We weave digital products *like intricate patterns*",
      subtitle:
        "We’re a Baku studio of strategists, designers and engineers. Since 2018, we’ve been helping businesses grow through technology.",
    },
    word: {
      term: "naxış",
      phonetic: "[na·xış]",
      type: "noun",
      definition:
        "Azerbaijani for “pattern”: a whole, harmonious composition woven from thousands of precisely connected elements.",
    },
    story: {
      eyebrow: "Our story",
      title: "Our name comes from the Azerbaijani *carpet*",
      paragraphs: [
        "Master carpet weavers tie thousands of knots with great patience and precision, creating works that are passed down for generations. Each knot is small, but together they tell a complete story.",
        "We build digital products the same way. Every pixel, every line of code and every decision is part of the larger pattern. Strategy, design, engineering and AI aren’t separate disciplines — together, they create a harmonious experience for your customers.",
        "What began as a team of three now brings together more than 40 specialists and clients in 12 countries. But our principle hasn’t changed: do fewer things, and do them perfectly.",
      ],
    },
    values: {
      eyebrow: "Our values",
      title: "The principles that *set us apart*",
      items: [
        {
          title: "Human-centered design",
          text: "We test every decision against the needs of real users. Simplicity is the hardest work — and the most valuable.",
        },
        {
          title: "Engineering precision",
          text: "Clean code, automated tests and well-considered architecture. Fast today, scalable tomorrow.",
        },
        {
          title: "Full transparency",
          text: "Open processes, honest estimates and clear communication at every stage.",
        },
        {
          title: "Long-term partnership",
          text: "The relationship doesn’t end when the project does. Most of our clients have been with us for years.",
        },
      ],
    },
    timeline: {
      eyebrow: "Our journey",
      title: "From three people to *forty*",
      items: [
        { year: "2018", title: "The beginning", text: "Naxis was founded by a team of three in a small office in Baku." },
        { year: "2020", title: "Going mobile", text: "We launched our mobile team and started working with our first international client." },
        { year: "2022", title: "Business systems", text: "We opened our CRM/ERP department and successfully delivered our 50th project." },
        { year: "2024", title: "AI lab", text: "We set up an in-house lab dedicated to Azerbaijani-language AI solutions." },
        { year: "2026", title: "Today", text: "40+ specialists, 120+ projects and clients in 12 countries." },
      ],
    },
    team: {
      eyebrow: "Team",
      title: "The people *behind* Naxis",
      subtitle: "A leadership team that brings together product thinking, design sensibility and engineering expertise.",
    },
    careers: {
      title: "Join our team",
      text: "We’re always looking for talented designers and engineers. Send us your CV and portfolio.",
      cta: "Send your CV",
    },
  },

  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Let’s *talk*",
      subtitle:
        "Tell us about your project in a few sentences — we’ll get back to you within 24 hours and set up a free consultation.",
    },
    channels: {
      email: "Email",
      phone: "Phone",
      whatsapp: "WhatsApp",
      whatsappText: "Message us for a quick reply",
      office: "Office",
      hours: "Office hours",
      hoursValue: "Mon – Fri, 09:00 – 19:00",
      map: "Open in Maps",
    },
    address: "90A Nizami St, Baku AZ1010",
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
      service: "Service you’re interested in",
      budget: "Estimated budget",
      timeline: "When would you like to start?",
      message: "About the project",
      messagePlaceholder: "Tell us briefly about your goals, audience and expectations…",
      consent: "I agree to the processing of my data for the purpose of responding to my inquiry.",
      submit: "Send inquiry",
      sending: "Sending…",
      successTitle: "Thank you!",
      successText: "We’ve received your inquiry. One of our managers will be in touch within 24 hours.",
      again: "Send another inquiry",
      errors: {
        required: "Please fill in this field",
        email: "Please enter a valid email address",
        phone: "Please enter a valid phone number",
        consent: "Please give your consent to continue",
        generic: "Something went wrong. Please try again.",
      },
      privacy: "Your data is never shared with third parties.",
    },
    next: {
      title: "What happens after you reach out?",
      steps: [
        "Our manager gets in touch within 24 hours",
        "We hold a free 45-minute consultation",
        "Within a week, we present a technical and financial proposal",
      ],
    },
  },

  footer: {
    tagline: "A Baku technology studio crafting digital products with mastery.",
    newsletterTitle: "Monthly tech newsletter",
    newsletterText: "Once a month — no spam, only useful reads.",
    newsletterPlaceholder: "Your email address",
    newsletterCta: "Subscribe",
    newsletterSuccess: "Thanks! You’re subscribed.",
    services: "Services",
    company: "Company",
    contact: "Contact",
    follow: "Follow us",
    rights: "All rights reserved.",
    madeIn: "Made with love in Baku",
    backToTop: "Back to top",
  },

  notFound: {
    eyebrow: "Error 404",
    title: "This page has strayed from the *pattern*",
    text: "The page you’re looking for has been moved, deleted or never existed.",
    home: "Back to home",
    contact: "Contact us",
  },
};

export default en;
