import type { DemoText } from "../types";

/**
 * Envo demoları. Nümunə bizneslər ümumidir: real şirkət, şəxs adı, loqo və
 * əlaqə məlumatı yoxdur. Demoları heç vaxt müştəri işi kimi təqdim etməyin,
 * nəticə, rəy və ya real əlaqə məlumatı əlavə etməyin.
 */
export const demos: DemoText[] = [
  {
    id: "language-school",
    slug: "dil-kursu",
    name: "Dil kursu demosu",
    industry: "Dil kursu",
    cardText:
      "Kurs kataloqu, səviyyə testi və sınaq dərsinə yazılış — dil kursunun əsas axınlarını göstərən birsəhifəli sayt.",
    features: ["Kurs kataloqu", "Səviyyə testi", "Sınaq dərsinə yazılış"],
    metaDescription:
      "Dil kursu demosu: kurs kataloqu, interaktiv səviyyə testi və sınaq dərsinə yazılış axını olan nümunə sayt. Envo demo.",
  },
  {
    id: "course-platform",
    slug: "kurs-idareetme-sistemi",
    name: "Kurs idarəetmə sistemi demosu",
    industry: "Tədris mərkəzi",
    cardText:
      "Tələbə, müəllim və menecer üçün ayrıca iş sahələri: dərs cədvəli, davamiyyət, onlayn imtahan və nəticələr bir paneldə.",
    features: ["Rollar üzrə panel", "Cədvəl və davamiyyət", "Onlayn imtahan"],
    metaDescription:
      "Kurs idarəetmə sistemi demosu: tələbə, müəllim və menecer panelləri, davamiyyət, onlayn imtahan və nəticələr. Envo demo.",
  },
  {
    id: "lift-rental",
    slug: "texnika-icaresi",
    name: "Texnika icarəsi demosu",
    industry: "Texnika icarəsi",
    cardText:
      "Texnika parkı, hündürlüyə görə seçim və sifariş sorğusu — icarə xidmətinin əsas axınlarını göstərən sayt.",
    features: ["Texnika kataloqu", "Hündürlüyə görə seçim", "Sifariş sorğusu"],
    metaDescription:
      "Texnika icarəsi demosu: qaldırıcı platformalar kataloqu, hündürlüyə görə seçim və sifariş sorğusu axını. Envo demo.",
  },
];
