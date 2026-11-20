import type { PostCategory, TeamText } from "../types";

export const team: TeamText[] = [
  {
    id: "rauf",
    name: "Rauf Aliyev",
    role: "Founder & CEO",
    bio: "A product strategist with 15 years of experience. Before Naxis, he led international fintech projects.",
  },
  {
    id: "leyla",
    name: "Leyla Huseynova",
    role: "Design Director",
    bio: "A brand and product design specialist whose core focus is design systems and accessible interfaces.",
  },
  {
    id: "tural",
    name: "Tural Mammadov",
    role: "Chief Technology Officer (CTO)",
    bio: "12 years of engineering experience in high-load web platforms and cloud architecture.",
  },
  {
    id: "nigar",
    name: "Nigar Guliyeva",
    role: "Product Manager",
    bio: "Specializes in business analysis and phased rollouts for CRM/ERP projects.",
  },
  {
    id: "elvin",
    name: "Elvin Rzayev",
    role: "Head of AI Engineering",
    bio: "A researcher and engineer focused on natural language processing and Azerbaijani-language AI solutions.",
  },
  {
    id: "aysel",
    name: "Aysel Karimova",
    role: "Head of Mobile Development",
    bio: "The engineer behind iOS and Android apps used by millions.",
  },
];

export const postCategories: Record<PostCategory, string> = {
  web: "Web development",
  mobile: "Mobile",
  ai: "Artificial intelligence",
  crm: "CRM/ERP",
  strategy: "Strategy",
};
