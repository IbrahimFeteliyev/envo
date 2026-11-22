import { Inter, Inter_Tight } from "next/font/google";

export const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--lr-font-inter",
  display: "swap",
});

export const interTight = Inter_Tight({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600"],
  variable: "--lr-font-inter-tight",
  display: "swap",
});
