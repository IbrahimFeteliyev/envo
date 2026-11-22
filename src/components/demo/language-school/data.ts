/** Non-copy data for the language school demo: ids, card themes, photos and the level-check quiz. */

export const IMG = "/demos/language-school";

export const courseIds = ["general", "speaking", "ielts", "business", "kids", "individual"] as const;
export type CourseId = (typeof courseIds)[number];

/** Program ids offered in the sign-up form: every course plus three services. */
export type ProgramId = CourseId | "club" | "abroad" | "level";
export const extraProgramIds = ["club", "abroad", "level"] as const;

export type CourseTheme = {
  accent: string;
  accentSoft: string;
  bg: string;
  border: string;
  glow: string;
  price: string;
  image: string;
};

export const courseThemes: Record<CourseId, CourseTheme> = {
  general: {
    accent: "#00157A",
    accentSoft: "rgba(0, 21, 122, 0.09)",
    bg: "linear-gradient(180deg, #dbdeec, #edeff6)",
    border: "rgba(0, 21, 122, 0.22)",
    glow: "rgba(0, 21, 122, 0.18)",
    price: "109",
    image: `${IMG}/general.jpg`,
  },
  speaking: {
    accent: "#0F6E64",
    accentSoft: "rgba(15, 110, 100, 0.09)",
    bg: "linear-gradient(180deg, #ddebe9, #eef5f4)",
    border: "rgba(15, 110, 100, 0.22)",
    glow: "rgba(15, 110, 100, 0.18)",
    price: "119",
    image: `${IMG}/speaking.jpg`,
  },
  ielts: {
    accent: "#B3352F",
    accentSoft: "rgba(179, 53, 47, 0.09)",
    bg: "linear-gradient(180deg, #f4e3e2, #faf1f0)",
    border: "rgba(179, 53, 47, 0.22)",
    glow: "rgba(179, 53, 47, 0.18)",
    price: "140",
    image: `${IMG}/ielts.jpg`,
  },
  business: {
    accent: "#6D3BAF",
    accentSoft: "rgba(109, 59, 175, 0.09)",
    bg: "linear-gradient(180deg, #ebe4f4, #f5f1f9)",
    border: "rgba(109, 59, 175, 0.22)",
    glow: "rgba(109, 59, 175, 0.18)",
    price: "135",
    image: `${IMG}/business.jpg`,
  },
  kids: {
    accent: "#8F4E00",
    accentSoft: "rgba(143, 78, 0, 0.09)",
    bg: "linear-gradient(180deg, #efe6db, #f7f3ed)",
    border: "rgba(143, 78, 0, 0.22)",
    glow: "rgba(143, 78, 0, 0.18)",
    price: "95",
    image: `${IMG}/kids.jpg`,
  },
  individual: {
    accent: "#0B63A8",
    accentSoft: "rgba(11, 99, 168, 0.09)",
    bg: "linear-gradient(180deg, #dde9f3, #eef4f9)",
    border: "rgba(11, 99, 168, 0.22)",
    glow: "rgba(11, 99, 168, 0.18)",
    price: "190",
    image: `${IMG}/individual.jpg`,
  },
};

/** Benefit card colours, in the order of `copy.benefits.items`. */
export const benefitColors = [
  { color: "#00157A", bg: "#f0f3fd", border: "rgba(0, 21, 122, 0.16)", glow: "rgba(0, 21, 122, 0.14)" },
  { color: "#0F6E64", bg: "#effbf8", border: "rgba(15, 110, 100, 0.16)", glow: "rgba(15, 110, 100, 0.14)" },
  { color: "#B3352F", bg: "#fdf2f2", border: "rgba(179, 53, 47, 0.16)", glow: "rgba(179, 53, 47, 0.14)" },
  { color: "#6D3BAF", bg: "#f7f2fd", border: "rgba(109, 59, 175, 0.16)", glow: "rgba(109, 59, 175, 0.14)" },
  { color: "#D97706", bg: "#fef8ee", border: "rgba(217, 119, 6, 0.16)", glow: "rgba(217, 119, 6, 0.14)" },
  { color: "#0284C7", bg: "#f0f9ff", border: "rgba(2, 132, 199, 0.16)", glow: "rgba(2, 132, 199, 0.14)" },
];

/** Destination photos, in the order of `copy.abroad.destinations`. */
export const destinationImages = [`${IMG}/london.jpg`, `${IMG}/new-york.jpg`, `${IMG}/toronto.jpg`, `${IMG}/europe.jpg`];

/** Star colours cycling through the marquee items. */
export const marqueeStars = ["#EF4B55", "#0284C7", "#10B981", "#A855F7", "#F59E0B", "#06B6D4", "#EC4899", "#10B981"];

/** Decorative greeting chips around the hero photo (same in every locale). */
export const heroChips = ["Speaking", "Привет", "Hallo", "Bonjour"];

/** Five-question grammar check. The English sentences stay English in every locale. */
export const levelQuestions = [
  { question: "She ___ a student.", options: ["am", "is", "are", "be"], answer: 1 },
  { question: "We ___ to the cinema last Saturday.", options: ["go", "gone", "went", "going"], answer: 2 },
  { question: "I have lived here ___ 2020.", options: ["for", "since", "during", "from"], answer: 1 },
  { question: "If I had more time, I ___ a new language.", options: ["learn", "will learn", "learned", "would learn"], answer: 3 },
  { question: "By the time we arrived, the film ___.", options: ["had started", "starts", "has started", "is starting"], answer: 0 },
];
