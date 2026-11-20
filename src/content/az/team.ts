import type { PostCategory, TeamText } from "../types";

export const team: TeamText[] = [
  {
    id: "rauf",
    name: "Rauf Əliyev",
    role: "Təsisçi və CEO",
    bio: "15 illik təcrübəyə malik məhsul strateqi. Naxis-dən əvvəl beynəlxalq fintex layihələrinə rəhbərlik edib.",
  },
  {
    id: "leyla",
    name: "Leyla Hüseynova",
    role: "Dizayn direktoru",
    bio: "Brend və məhsul dizaynı üzrə mütəxəssis. Dizayn sistemləri və əlçatan interfeyslər onun əsas sahəsidir.",
  },
  {
    id: "tural",
    name: "Tural Məmmədov",
    role: "Texniki direktor (CTO)",
    bio: "Yüksək yüklü veb platformalar və bulud arxitekturası üzrə 12 illik mühəndislik təcrübəsi.",
  },
  {
    id: "nigar",
    name: "Nigar Quliyeva",
    role: "Məhsul meneceri",
    bio: "CRM/ERP layihələrində biznes analizi və mərhələli tətbiq üzrə ixtisaslaşıb.",
  },
  {
    id: "elvin",
    name: "Elvin Rzayev",
    role: "AI mühəndisliyi rəhbəri",
    bio: "Təbii dil emalı və Azərbaycan dilli AI həlləri üzrə tədqiqatçı və mühəndis.",
  },
  {
    id: "aysel",
    name: "Aysel Kərimova",
    role: "Mobil inkişaf rəhbəri",
    bio: "Milyonlarla istifadəçisi olan iOS və Android tətbiqlərinin arxasındakı mühəndis.",
  },
];

export const postCategories: Record<PostCategory, string> = {
  web: "Veb inkişaf",
  mobile: "Mobil",
  ai: "Süni intellekt",
  crm: "CRM/ERP",
  strategy: "Strategiya",
};
