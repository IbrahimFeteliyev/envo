import type { ProjectText } from "../types";

export const projects: ProjectText[] = [
  {
    id: "kehreba",
    slug: "kehreba-omnichannel-ecommerce",
    client: "Kəhrəba",
    title: "An omnichannel e-commerce platform for Kəhrəba",
    industry: "Retail",
    location: "Baku, Azerbaijan",
    duration: "14 weeks",
    excerpt:
      "A sub-second e-commerce platform that unites online and in-store sales for a jewelry chain with 22 stores.",
    metaDescription:
      "A Next.js omnichannel e-commerce platform for the Kəhrəba jewelry chain: 64% growth in online sales and 1.2-second load times.",
    highlight: "+64% online sales",
    challenge:
      "Kəhrəba’s old website took more than 6 seconds to load on mobile, product stock wasn’t synced with the stores, and a third of online orders were abandoned at checkout. The company wanted to turn online sales into its main growth channel.",
    solution:
      "We built a new platform on a headless architecture: a Next.js storefront, real-time inventory sync, one-step checkout and in-store pickup. We added 3D product views and smart search, and optimized the entire site for top-tier Core Web Vitals scores.",
    approach: [
      "Customer journey research and 18 in-depth interviews",
      "One-step checkout integrated with local cards",
      "Real-time inventory sync across all 22 stores",
      "Smart search and personalized recommendations",
    ],
    results: [
      { value: "+64%", label: "Growth in online sales" },
      { value: "1.2s", label: "Load time on mobile" },
      { value: "+38%", label: "Conversion rate" },
    ],
    testimonial: {
      quote:
        "Naxis didn’t just build us a website — they built a sales engine that works. Within six months, online became the fastest-growing channel across all our stores.",
      author: "Farid Samadov",
      role: "Digital Director, Kəhrəba",
    },
  },
  {
    id: "bulud-bank",
    slug: "bulud-bank-ai-assistant",
    client: "Bulud Bank",
    title: "An Azerbaijani-speaking AI customer assistant for Bulud Bank",
    industry: "Banking & fintech",
    location: "Baku, Azerbaijan",
    duration: "10 weeks",
    excerpt:
      "A multilingual AI assistant that resolves 68% of customer requests automatically and connects securely to the bank’s internal systems.",
    metaDescription:
      "An AI customer assistant for Bulud Bank in Azerbaijani, Russian and English: 68% of requests resolved automatically and wait times cut by 52%.",
    highlight: "68% of requests resolved automatically",
    challenge:
      "The bank’s call center handled more than 9,000 requests a day, and wait times at peak hours exceeded 7 minutes. Most requests were repetitive questions about card limits, transfers and branch information.",
    solution:
      "We built a RAG-based AI assistant that runs on the bank’s knowledge base and product catalog. It works in the mobile app, on the website and in WhatsApp in Azerbaijani, Russian and English, and hands complex cases to a human agent with full context. All data stays within the bank’s own infrastructure.",
    approach: [
      "Analysis of 12,000 real conversations and an intent map",
      "A RAG knowledge base built on the bank’s internal documents",
      "Context-rich handoff to agents and quality monitoring",
      "On-premise deployment with a full audit log",
    ],
    results: [
      { value: "68%", label: "Requests resolved automatically" },
      { value: "−52%", label: "Average wait time" },
      { value: "4.7/5", label: "Customer satisfaction" },
    ],
    testimonial: {
      quote:
        "In its first three months, the AI assistant cut our call center’s workload in half. Most importantly, customers genuinely enjoy talking to it.",
      author: "Kamran Nasirov",
      role: "Head of Digital Banking, Bulud Bank",
    },
  },
  {
    id: "xezer-logistics",
    slug: "xezer-logistics-erp-system",
    client: "Xəzər Logistics",
    title: "A unified freight ERP system for Xəzər Logistics",
    industry: "Logistics",
    location: "Baku, Azerbaijan",
    duration: "18 weeks",
    excerpt:
      "A custom ERP that brings every process from order to delivery — fleet, warehouses and finance — onto a single platform.",
    metaDescription:
      "A custom ERP system for Xəzər Logistics: orders, fleet, warehousing and finance on one platform. Manual operations reduced by 45%.",
    highlight: "−45% manual operations",
    challenge:
      "The company ran 140 trucks, 3 warehouses and hundreds of customer orders through Excel spreadsheets, WhatsApp groups and an outdated 1C database. Leadership only learned which trips were profitable at the end of the month.",
    solution:
      "We developed an ERP system that combines order intake, route planning, a mobile app for drivers, warehouse accounting and a finance module. It’s integrated with 1C, bank accounts and GPS tracking, and leadership sees the profitability of every trip in real time.",
    approach: [
      "Process mapping with 5 departments",
      "Route optimization and GPS integration",
      "An offline-capable mobile app for drivers",
      "Automated financial accounting via 1C and bank integrations",
    ],
    results: [
      { value: "−45%", label: "Fewer manual operations" },
      { value: "3×", label: "Faster order processing" },
      { value: "120+", label: "Daily active users" },
    ],
    testimonial: {
      quote:
        "For the first time, we can see all our branches and every single trip in real time. We now make decisions based on numbers, not guesswork.",
      author: "Sabina Abbasova",
      role: "Operations Director, Xəzər Logistics",
    },
  },
  {
    id: "mercan-clinics",
    slug: "mercan-clinics-patient-app",
    client: "Mərcan Clinics",
    title: "A patient mobile app for Mərcan Clinics",
    industry: "Healthcare",
    location: "Baku and Ganja",
    duration: "16 weeks",
    excerpt:
      "An app that more than 50,000 patients use to book appointments, view test results and get online consultations.",
    metaDescription:
      "An iOS and Android patient app for Mərcan Clinics: online booking, test results and telemedicine. 50,000+ downloads and a 4.8 rating.",
    highlight: "50K+ downloads, 4.8★",
    challenge:
      "The clinic network’s call center couldn’t keep up with the flow of patients trying to book appointments, and test results arrived late — on paper or by email.",
    solution:
      "Using React Native, we built an app where patients can choose a doctor, book an appointment, see test results instantly, get reminders and join video consultations. The app integrates with the clinic’s medical information system and is built to meet medical data privacy requirements.",
    approach: [
      "24 user tests with patients and doctors",
      "Two-way integration with the clinic’s information system",
      "Video consultations and secure chat",
      "Accessibility mode for older users",
    ],
    results: [
      { value: "50K+", label: "Downloads" },
      { value: "4.8★", label: "App Store rating" },
      { value: "−30%", label: "Call center workload" },
    ],
    testimonial: {
      quote:
        "Our patients loved the app so much that within the first two months, online bookings accounted for more than half of all appointments.",
      author: "Dr. Gunay Ahmadova",
      role: "Chief Physician, Mərcan Clinics",
    },
  },
  {
    id: "sahil-residence",
    slug: "sahil-residence-real-estate-portal",
    client: "Sahil Residence",
    title: "An interactive real estate portal for Sahil Residence",
    industry: "Real estate",
    location: "Baku, Azerbaijan",
    duration: "9 weeks",
    excerpt:
      "A website for a premium residential complex where buyers pick an apartment on a 3D tour, compare prices and reach the sales team directly.",
    metaDescription:
      "A real estate portal for Sahil Residence with a 3D tour, interactive floor plans and CRM integration: 120% more sales inquiries.",
    highlight: "+120% inquiries",
    challenge:
      "The premium residential complex’s sales team could only show apartments to prospective buyers at the sales office. Ads were driving traffic to the website, but visitors couldn’t find enough information to choose an apartment.",
    solution:
      "We built a portal with floor and apartment selection on an interactive 3D model of the building, real-time availability, a mortgage calculator and a virtual tour. Every inquiry lands automatically in the sales team’s CRM.",
    approach: [
      "An interactive 3D model of the building",
      "Apartment finder with live availability",
      "Mortgage calculator and side-by-side comparison",
      "CRM integration and automatic lead routing",
    ],
    results: [
      { value: "+120%", label: "Sales inquiries" },
      { value: "4:10", label: "Average session duration (min)" },
      { value: "−40%", label: "Cost per lead" },
    ],
  },
  {
    id: "terlan-fit",
    slug: "terlan-fit-ai-fitness-app",
    client: "Tərlan Fit",
    title: "Tərlan Fit: an AI-powered personal training app",
    industry: "Sports & wellness",
    location: "Baku, Azerbaijan",
    duration: "12 weeks",
    excerpt:
      "A subscription fitness app that uses AI to build workout programs around each user’s goals and progress.",
    metaDescription:
      "An AI fitness app built with Flutter for Tərlan Fit: personalized workout plans, movement analysis and a subscription model. 35,000 active users.",
    highlight: "35K active users",
    challenge:
      "The fitness club chain wanted to keep members engaged outside the gym and open up new subscription revenue, but the off-the-shelf apps on the market offered no real personalization.",
    solution:
      "Using Flutter, we built an app that automatically adapts each user’s workout program to their goals, experience and results. The phone’s camera analyzes movement technique, and subscriptions are handled through in-app purchases.",
    approach: [
      "AI-driven adaptive workout plans",
      "On-device movement analysis model",
      "Subscriptions and in-app purchases",
      "Sync with club memberships",
    ],
    results: [
      { value: "35K", label: "Monthly active users" },
      { value: "72%", label: "30-day retention" },
      { value: "+28%", label: "Club membership renewals" },
    ],
  },
];
