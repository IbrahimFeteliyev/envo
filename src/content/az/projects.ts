import type { ProjectText } from "../types";

export const projects: ProjectText[] = [
  {
    id: "kehreba",
    slug: "kehreba-omnikanal-e-ticaret",
    client: "Kəhrəba",
    title: "Kəhrəba üçün omnikanal e-ticarət platforması",
    industry: "Pərakəndə",
    location: "Bakı, Azərbaycan",
    duration: "14 həftə",
    excerpt:
      "22 mağazalı zərgərlik şəbəkəsi üçün onlayn və oflayn satışı birləşdirən, saniyədən tez açılan e-ticarət platforması.",
    metaDescription:
      "Kəhrəba zərgərlik şəbəkəsi üçün Next.js əsaslı omnikanal e-ticarət platforması: onlayn satışlarda 64% artım və 1.2 saniyəlik yüklənmə.",
    highlight: "+64% onlayn satış",
    challenge:
      "Kəhrəbanın köhnə saytı mobil cihazlarda 6 saniyədən gec açılırdı, məhsul qalıqları mağazalarla sinxron deyildi və onlayn sifarişlərin üçdə biri ödəniş mərhələsində yarımçıq qalırdı. Şirkət onlayn satışı əsas böyümə kanalına çevirmək istəyirdi.",
    solution:
      "Biz headless arxitektura üzərində yeni platforma qurduq: Next.js vitrin, real vaxt rejimində anbar sinxronizasiyası, bir addımlı ödəniş və mağazadan götürmə funksiyası. Məhsul səhifələri üçün 3D baxış və ağıllı axtarış əlavə etdik, bütün sayt isə Core Web Vitals üzrə ən yüksək göstəricilərə optimallaşdırıldı.",
    approach: [
      "Müştəri səyahətinin araşdırılması və 18 dərin müsahibə",
      "Bir addımlı ödəniş və yerli kartlarla inteqrasiya",
      "22 mağazanın anbar qalıqları ilə real vaxt sinxronizasiyası",
      "Ağıllı axtarış və fərdiləşdirilmiş tövsiyələr",
    ],
    results: [
      { value: "+64%", label: "Onlayn satışlarda artım" },
      { value: "1.2s", label: "Mobil cihazlarda yüklənmə" },
      { value: "+38%", label: "Konversiya əmsalı" },
    ],
    testimonial: {
      quote:
        "Naxis bizə sadəcə sayt deyil, işləyən satış maşını qurdu. Altı ayda onlayn satışlarımız bütün mağazalarımızın ən sürətlə böyüyən kanalına çevrildi.",
      author: "Fərid Səmədov",
      role: "Rəqəmsal direktor, Kəhrəba",
    },
  },
  {
    id: "bulud-bank",
    slug: "bulud-bank-ai-asistent",
    client: "Bulud Bank",
    title: "Bulud Bank üçün Azərbaycan dilində AI müştəri asistenti",
    industry: "Bank və fintex",
    location: "Bakı, Azərbaycan",
    duration: "10 həftə",
    excerpt:
      "Müştəri sorğularının 68%-ni avtomatik həll edən, bankın daxili sistemlərinə təhlükəsiz qoşulan çoxdilli AI asistent.",
    metaDescription:
      "Bulud Bank üçün Azərbaycan, rus və ingilis dillərində işləyən AI müştəri asistenti: sorğuların 68%-i avtomatik həll olunur, gözləmə müddəti 52% azalıb.",
    highlight: "68% sorğu avtomatik həll olunur",
    challenge:
      "Bankın zəng mərkəzi gündə 9 000-dən çox sorğu qəbul edirdi və pik saatlarda gözləmə müddəti 7 dəqiqəni keçirdi. Sorğuların böyük hissəsi kart limitləri, köçürmələr və filial məlumatları kimi təkrarlanan suallardan ibarət idi.",
    solution:
      "Biz bankın bilik bazası və məhsul kataloqu üzərində işləyən RAG əsaslı AI asistent qurduq. Asistent mobil tətbiqdə, saytda və WhatsApp-da Azərbaycan, rus və ingilis dillərində işləyir, mürəkkəb halları isə bütün kontekstlə birlikdə operatora ötürür. Bütün məlumatlar bankın öz infrastrukturunda qalır.",
    approach: [
      "12 000 real dialoqun təhlili və niyyət xəritəsi",
      "Bankın daxili sənədləri üzərində RAG bilik bazası",
      "Operatora kontekstlə ötürmə və keyfiyyət monitorinqi",
      "Lokal yerləşdirmə və tam audit jurnalı",
    ],
    results: [
      { value: "68%", label: "Avtomatik həll olunan sorğular" },
      { value: "−52%", label: "Orta gözləmə müddəti" },
      { value: "4.7/5", label: "Müştəri məmnuniyyəti" },
    ],
    testimonial: {
      quote:
        "AI asistent ilk üç ayda zəng mərkəzimizin yükünü yarıya endirdi. Ən vacibi isə — müştərilər onunla danışmağı həqiqətən sevirlər.",
      author: "Kamran Nəsirov",
      role: "Rəqəmsal bankçılıq rəhbəri, Bulud Bank",
    },
  },
  {
    id: "xezer-logistics",
    slug: "xezer-logistics-erp-sistemi",
    client: "Xəzər Logistics",
    title: "Xəzər Logistics üçün yükdaşımanın vahid ERP sistemi",
    industry: "Logistika",
    location: "Bakı, Azərbaycan",
    duration: "18 həftə",
    excerpt:
      "Sifarişdən çatdırılmaya qədər bütün prosesləri — nəqliyyat parkını, anbarları və maliyyəni — bir platformada birləşdirən fərdi ERP.",
    metaDescription:
      "Xəzər Logistics üçün fərdi ERP sistemi: sifariş, nəqliyyat parkı, anbar və maliyyə vahid platformada. Manual əməliyyatlar 45% azalıb.",
    highlight: "−45% manual əməliyyat",
    challenge:
      "Şirkət 140 yük maşınını, 3 anbarı və yüzlərlə müştəri sifarişini Excel cədvəlləri, WhatsApp qrupları və köhnə 1C bazası vasitəsilə idarə edirdi. Rəhbərlik hansı reysin gəlirli olduğunu yalnız ay sonunda öyrənirdi.",
    solution:
      "Biz sifarişlərin qəbulu, marşrutların planlaşdırılması, sürücülər üçün mobil tətbiq, anbar uçotu və maliyyə modulunu birləşdirən ERP sistemi hazırladıq. Sistem 1C, bank hesabları və GPS izləmə ilə inteqrasiya olunub, rəhbərlik isə hər reysin gəlirliliyini real vaxt rejimində görür.",
    approach: [
      "5 şöbə ilə proses xəritəsinin qurulması",
      "Marşrut optimallaşdırması və GPS inteqrasiyası",
      "Sürücülər üçün oflayn işləyən mobil tətbiq",
      "1C və bank inteqrasiyası ilə avtomatik maliyyə uçotu",
    ],
    results: [
      { value: "−45%", label: "Manual əməliyyatlarda azalma" },
      { value: "3×", label: "Sifarişlərin sürətli emalı" },
      { value: "120+", label: "Gündəlik aktiv istifadəçi" },
    ],
    testimonial: {
      quote:
        "İlk dəfədir ki, bütün filiallarımızı və hər bir reysi real vaxt rejimində görürük. Qərarlarımızı artıq təxminlərlə yox, rəqəmlərlə veririk.",
      author: "Səbinə Abbasova",
      role: "Əməliyyatlar direktoru, Xəzər Logistics",
    },
  },
  {
    id: "mercan-clinics",
    slug: "mercan-clinics-tibbi-mobil-tetbiq",
    client: "Mərcan Clinics",
    title: "Mərcan Clinics üçün pasiyent mobil tətbiqi",
    industry: "Səhiyyə",
    location: "Bakı və Gəncə",
    duration: "16 həftə",
    excerpt:
      "Həkim qəbuluna yazılmaq, analiz nəticələrini görmək və onlayn konsultasiya almaq üçün 50 000-dən çox pasiyentin istifadə etdiyi tətbiq.",
    metaDescription:
      "Mərcan Clinics üçün iOS və Android pasiyent tətbiqi: onlayn qeydiyyat, analiz nəticələri və telemedisina. 50 000+ yükləmə, 4.8 reytinq.",
    highlight: "50K+ yükləmə, 4.8★",
    challenge:
      "Klinika şəbəkəsinin zəng mərkəzi qəbula yazılmaq istəyən pasiyentlərin axınına çatmırdı, analiz nəticələri isə kağız formada və ya e-poçtla gecikmə ilə çatdırılırdı.",
    solution:
      "Biz React Native ilə pasiyentlərin həkim seçib qəbula yazıla, analiz nəticələrini dərhal görə, xatırlatmalar ala və video konsultasiya keçirə biləcəyi tətbiq hazırladıq. Tətbiq klinikanın tibbi informasiya sistemi ilə inteqrasiya olunub və tibbi məlumatların məxfiliyi tələblərinə uyğun qurulub.",
    approach: [
      "Pasiyentlər və həkimlərlə 24 istifadəçi testi",
      "Klinika informasiya sistemi ilə ikitərəfli inteqrasiya",
      "Video konsultasiya və təhlükəsiz çat",
      "Yaşlı istifadəçilər üçün əlçatanlıq rejimi",
    ],
    results: [
      { value: "50K+", label: "Yükləmə" },
      { value: "4.8★", label: "App Store reytinqi" },
      { value: "−30%", label: "Zəng mərkəzinin yükü" },
    ],
    testimonial: {
      quote:
        "Pasiyentlərimiz tətbiqi o qədər sevdi ki, onlayn qeydiyyat ilk iki ayda bütün qəbulların yarısını keçdi.",
      author: "Dr. Günay Əhmədova",
      role: "Baş həkim, Mərcan Clinics",
    },
  },
  {
    id: "sahil-residence",
    slug: "sahil-residence-dasinmaz-emlak-portali",
    client: "Sahil Residence",
    title: "Sahil Residence üçün interaktiv daşınmaz əmlak portalı",
    industry: "Daşınmaz əmlak",
    location: "Bakı, Azərbaycan",
    duration: "9 həftə",
    excerpt:
      "Alıcıların mənzili 3D turla seçib, qiymətləri müqayisə edib birbaşa satış şöbəsinə müraciət etdiyi premium yaşayış kompleksi saytı.",
    metaDescription:
      "Sahil Residence üçün 3D tur, interaktiv mərtəbə planları və CRM inteqrasiyası olan daşınmaz əmlak portalı: müraciətlərdə 120% artım.",
    highlight: "+120% müraciət",
    challenge:
      "Premium yaşayış kompleksinin satış komandası potensial alıcılara mənzilləri yalnız ofisdə göstərə bilirdi. Reklam trafiki sayta gəlsə də, ziyarətçilər mənzil seçimi üçün kifayət qədər məlumat tapmırdı.",
    solution:
      "Biz binanın interaktiv 3D modeli üzərindən mərtəbə və mənzil seçimi, real vaxt rejimində mövcudluq statusu, ipoteka kalkulyatoru və virtual tur olan portal hazırladıq. Hər müraciət avtomatik olaraq satış şöbəsinin CRM-inə düşür.",
    approach: [
      "Binanın interaktiv 3D modeli",
      "Mövcudluq statusu ilə mənzil seçicisi",
      "İpoteka kalkulyatoru və müqayisə funksiyası",
      "CRM inteqrasiyası və müraciətlərin avtomatik paylanması",
    ],
    results: [
      { value: "+120%", label: "Satış müraciətləri" },
      { value: "4:10", label: "Orta sessiya müddəti (dəq)" },
      { value: "−40%", label: "Müraciət başına xərc" },
    ],
  },
  {
    id: "terlan-fit",
    slug: "terlan-fit-ai-fitnes-tetbiqi",
    client: "Tərlan Fit",
    title: "Tərlan Fit: AI ilə fərdi məşq tətbiqi",
    industry: "İdman və sağlamlıq",
    location: "Bakı, Azərbaycan",
    duration: "12 həftə",
    excerpt:
      "İstifadəçinin hədəflərinə və irəliləyişinə uyğun məşq proqramlarını AI ilə quran, abunəlik modeli ilə işləyən fitnes tətbiqi.",
    metaDescription:
      "Tərlan Fit üçün Flutter əsaslı AI fitnes tətbiqi: fərdi məşq planları, hərəkət analizi və abunəlik modeli. 35 000 aktiv istifadəçi.",
    highlight: "35K aktiv istifadəçi",
    challenge:
      "Fitnes klublar şəbəkəsi üzvlərini zaldan kənarda da cəlb etmək və yeni abunəlik gəlirləri yaratmaq istəyirdi, lakin mövcud hazır tətbiqlər fərdi yanaşma təklif etmirdi.",
    solution:
      "Biz Flutter ilə hər istifadəçinin hədəfi, təcrübəsi və nəticələrinə əsasən məşq proqramını avtomatik uyğunlaşdıran tətbiq hazırladıq. Kamera vasitəsilə hərəkət texnikası analiz olunur, abunəliklər isə tətbiqdaxili ödənişlərlə idarə edilir.",
    approach: [
      "AI əsaslı adaptiv məşq planları",
      "Cihazda işləyən hərəkət analizi modeli",
      "Abunəlik və tətbiqdaxili ödənişlər",
      "Klub üzvlüyü ilə sinxronizasiya",
    ],
    results: [
      { value: "35K", label: "Aylıq aktiv istifadəçi" },
      { value: "72%", label: "30 günlük qalma əmsalı" },
      { value: "+28%", label: "Klub üzvlüyünün yenilənməsi" },
    ],
  },
];
