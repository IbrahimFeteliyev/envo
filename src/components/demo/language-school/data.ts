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

/** One accent per course, tuned to the indigo / ivory / apricot palette. */
export const courseThemes: Record<CourseId, CourseTheme> = {
  general: {
    accent: "#4338CA",
    accentSoft: "rgba(67, 56, 202, 0.09)",
    bg: "linear-gradient(160deg, #eeecff, #f8f7ff)",
    border: "rgba(67, 56, 202, 0.2)",
    glow: "rgba(67, 56, 202, 0.28)",
    price: "109",
    image: `${IMG}/course-general.jpg`,
  },
  speaking: {
    accent: "#0F766E",
    accentSoft: "rgba(15, 118, 110, 0.09)",
    bg: "linear-gradient(160deg, #e3f6f2, #f4fbf9)",
    border: "rgba(15, 118, 110, 0.2)",
    glow: "rgba(15, 118, 110, 0.28)",
    price: "119",
    image: `${IMG}/course-speaking.jpg`,
  },
  ielts: {
    accent: "#C2410C",
    accentSoft: "rgba(194, 65, 12, 0.09)",
    bg: "linear-gradient(160deg, #fff0e6, #fff8f3)",
    border: "rgba(194, 65, 12, 0.2)",
    glow: "rgba(194, 65, 12, 0.28)",
    price: "140",
    image: `${IMG}/course-ielts.jpg`,
  },
  business: {
    accent: "#7E22CE",
    accentSoft: "rgba(126, 34, 206, 0.09)",
    bg: "linear-gradient(160deg, #f4eaff, #faf6ff)",
    border: "rgba(126, 34, 206, 0.2)",
    glow: "rgba(126, 34, 206, 0.28)",
    price: "135",
    image: `${IMG}/course-business.jpg`,
  },
  kids: {
    accent: "#B45309",
    accentSoft: "rgba(180, 83, 9, 0.09)",
    bg: "linear-gradient(160deg, #fdf1dc, #fffaf0)",
    border: "rgba(180, 83, 9, 0.2)",
    glow: "rgba(180, 83, 9, 0.28)",
    price: "95",
    image: `${IMG}/course-kids.jpg`,
  },
  individual: {
    accent: "#1D4ED8",
    accentSoft: "rgba(29, 78, 216, 0.09)",
    bg: "linear-gradient(160deg, #e7efff, #f5f8ff)",
    border: "rgba(29, 78, 216, 0.2)",
    glow: "rgba(29, 78, 216, 0.28)",
    price: "190",
    image: `${IMG}/course-individual.jpg`,
  },
};

/** Destination photos, in the order of `copy.abroad.destinations`. */
export const destinationImages = [`${IMG}/city-london.jpg`, `${IMG}/city-new-york.jpg`, `${IMG}/city-toronto.jpg`, `${IMG}/city-paris.jpg`];

/** Speaking-club photo and the two student portraits used in the hero chat bubble. */
export const clubImage = `${IMG}/club.jpg`;
export const studentImages = [`${IMG}/student-2.jpg`, `${IMG}/student-1.jpg`];

/** Greetings orbiting the hero globe (same in every locale). */
export const greetings = [
  { code: "EN", word: "Hello", color: "#4338CA" },
  { code: "AZ", word: "Salam", color: "#0F766E" },
  { code: "RU", word: "Привет", color: "#C2410C" },
  { code: "FR", word: "Bonjour", color: "#7E22CE" },
  { code: "DE", word: "Hallo", color: "#B45309" },
  { code: "ES", word: "Hola", color: "#1D4ED8" },
  { code: "TR", word: "Merhaba", color: "#BE123C" },
];

/** City markers on the globe: [longitude, latitude] in degrees (decorative). */
export const globeCities: [number, number][] = [
  [50, 40], // Baku
  [0, 51], // London
  [-74, 41], // New York
  [-79, 44], // Toronto
  [2, 49], // Paris
];

/** Five-question grammar check. The English sentences stay English in every locale. */
export const levelQuestions = [
  { question: "She ___ a student.", options: ["am", "is", "are", "be"], answer: 1 },
  { question: "We ___ to the cinema last Saturday.", options: ["go", "gone", "went", "going"], answer: 2 },
  { question: "I have lived here ___ 2020.", options: ["for", "since", "during", "from"], answer: 1 },
  { question: "If I had more time, I ___ a new language.", options: ["learn", "will learn", "learned", "would learn"], answer: 3 },
  { question: "By the time we arrived, the film ___.", options: ["had started", "starts", "has started", "is starting"], answer: 0 },
];
