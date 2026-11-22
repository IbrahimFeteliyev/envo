import type { Locale } from "@/i18n/config";

/**
 * Copy for the equipment-rental demo. Generic on purpose: no brand, no real
 * contacts, no claims about a real company. Azerbaijani defines the shape.
 * `{h}` in a string is replaced with a height in metres (see `fill`).
 */

/** Fleet specs (locale independent). Generic equipment figures for the demo. */
export const PLATFORMS = [
  { height: 15, outreach: 8, load: 200 },
  { height: 30, outreach: 16, load: 250 },
  { height: 35, outreach: 18, load: 250 },
  { height: 45, outreach: 22, load: 300 },
  { height: 55, outreach: 26, load: 300 },
  { height: 65, outreach: 30, load: 300 },
] as const;

export const MAX_HEIGHT = 65;

/** Recommended working-height range (m) per service, same order as `services.items`. */
export const SERVICE_RANGES: readonly (readonly [number, number])[] = [
  [30, 65],
  [15, 65],
  [15, 45],
  [15, 45],
  [15, 65],
];

/** ~3 m per storey. */
export const floorsFor = (height: number) => Math.floor(height / 3);

export const fill = (template: string, h: number | string) => template.replaceAll("{h}", String(h));

const az = {
  brand: "Texnika icarəsi",
  unit: "m",
  kg: "kq",
  header: {
    nav: [
      { href: "#picker", label: "Hündürlük" },
      { href: "#fleet", label: "Texnika parkı" },
      { href: "#services", label: "Xidmətlər" },
      { href: "#process", label: "Necə işləyir" },
      { href: "#faq", label: "Suallar" },
    ],
    cta: "Sifariş sorğusu",
    menu: "Menyu",
    close: "Bağla",
    navLabel: "Bölmələr",
    home: "Səhifənin əvvəlinə",
  },
  hero: {
    eyebrow: "15–65 metr · Operatorla",
    titleA: "Hər layihənin",
    titleB: "yüksəkliyinə",
    titleC: "doğru həll.",
    lead: "15–65 metrlik qaldırıcı platformaların icarəsi. Fasad, şüşə təmizliyi, reklam montajı və hündürlükdə istənilən iş üçün — təcrübəli operatorla.",
    primary: "Sifariş sorğusu",
    secondary: "Hündürlüyü seçin",
    facts: [
      { value: "65", unit: "m", label: "maksimum iş hündürlüyü" },
      { value: "6", unit: "", label: "hündürlük sinfi" },
      { value: "30", unit: "m", label: "maksimum yana çatma" },
      { value: "300", unit: "kq", label: "səbətin maksimal yükü" },
    ],
    factsLabel: "Texnika parkı rəqəmlərlə",
  },
  picker: {
    eyebrow: "Hündürlük seçimi",
    title: "Sizə neçə metr lazımdır?",
    lead: "Hündürlüyü seçin — platformanın hansı mərtəbəyə çatdığını görün. Təxmini hesab: hər mərtəbə ≈ 3 metr.",
    group: "İş hündürlüyü",
    reachBefore: "Təxminən",
    reachUnit: "mərtəbəyə",
    reachAfter: "çatır",
    idealFor: "Uyğundur",
    order: "{h} metr sifariş et",
    fleetLink: "Texnika parkına bax",
    sceneLabel: "{h} metrlik platforma təxminən {n} mərtəbəyə çatır",
  },
  fleet: {
    eyebrow: "Texnika parkı",
    title: "15-dən 65 metrə qədər",
    lead: "Layihənizin hündürlüyünə uyğun platformanı seçin. Hər biri təcrübəli operatorla verilir.",
    name: "{h} metr qaldırıcı platforma",
    floors: "mərtəbə",
    outreach: "Yana çatma",
    load: "Səbət yükü",
    order: "Sifariş et",
    orderAria: "{h} metrlik platformanı sifariş et",
    howToChoose: "Necə seçmək olar?",
    howToChooseText:
      "Hər mərtəbəni təxminən 3 metr hesablayın və üzərinə 2–3 metr ehtiyat əlavə edin. Bina ilə platforma arasında məsafə böyükdürsə (səki, ağac, hasar), bir sinif yuxarı seçin.",
    included: "İcarəyə daxildir",
    includedItems: ["Təcrübəli operator", "Obyektə çatdırılma", "Qoruyucu avadanlıq", "Əvvəlcədən dəqiq qiymət"],
    items: [
      {
        tagline: "Kompakt — dar küçələr və alçaq binalar üçün",
        uses: ["Mağaza lövhələri və vitrin reklamı", "Küçə və həyət işıqlandırması", "Kamera və kondisioner montajı", "Ağacların budanması"],
      },
      {
        tagline: "Universal seçim — orta hündürlüklü binalar üçün",
        uses: ["Yaşayış binalarının fasad təmiri", "Ofis binalarında şüşə təmizliyi", "Bilbord və fasad reklamı", "Kondisioner bloklarının montajı"],
      },
      {
        tagline: "Əlavə ehtiyat — 11–12 mərtəbəli binalar üçün",
        uses: ["11–12 mərtəbəli binaların fasadı", "Otel və ofislərdə şüşə təmizliyi", "Yüksək fasad reklamı", "Maneələr üzərindən iş"],
      },
      {
        tagline: "Hündürmərtəbəli binalar üçün",
        uses: ["Yaşayış komplekslərinin fasadı", "Biznes mərkəzlərində şüşə fasad", "İri formatlı reklam və mesh", "Tikintidə yüksək montaj"],
      },
      {
        tagline: "Otellər və qüllələr üçün",
        uses: ["Otel fasadları və şüşə səthlər", "Qüllə tipli binalar", "Yüksəkdə brend reklamı", "Fasad baxışı və təmiri"],
      },
      {
        tagline: "Parkın zirvəsi — ən hündür obyektlər üçün",
        uses: ["Göydələn fasadları", "Ən yüksək şüşə səthlər", "İri layihələrdə montaj", "İskələsiz yüksək iş"],
      },
    ],
  },
  services: {
    eyebrow: "Xidmətlər",
    title: "Hündürlükdə hər iş üçün",
    lead: "Fasaddan reklam montajına qədər — hər iş üçün uyğun hündürlük, texnika və təcrübəli operator.",
    recommended: "Tövsiyə olunan hündürlük",
    ctaTitle: "Qiymət öyrənin",
    ctaText: "Sorğu göndərin — qiyməti hesablayaq",
    items: [
      { title: "Fasad işləri", short: "Üzlük, təmir, rəngləmə və fasad montajı — istənilən hündürlükdə." },
      { title: "Şüşə təmizliyi", short: "Vitraj, şüşə fasad və pəncərələrin hündürlükdə yuyulması." },
      { title: "Reklam montajı", short: "Lövhə, bilbord, banner və işıqlı reklamların quraşdırılması." },
      { title: "Texniki xidmət", short: "İşıqlandırma, kondisioner, kamera və mühəndis sistemlərinə xidmət." },
      { title: "Hündürlükdə işlər", short: "Tikinti, montaj və hündürlükdə istənilən digər iş üçün platforma." },
    ],
  },
  process: {
    eyebrow: "Necə işləyir",
    title: "Üç addımda obyektinizdəyik",
    steps: [
      { title: "Sorğu göndərin", text: "Formada hündürlüyü, tarixi və işin növünü qeyd edin. Qısa təsvir kifayətdir." },
      { title: "Texnikanı seçirik", text: "Layihəyə uyğun platformanı müəyyən edir, qiyməti əvvəlcədən bildiririk." },
      { title: "Vaxtında gəlirik", text: "Platforma və təcrübəli operator obyektdə — iş təhlükəsiz başlayır." },
    ],
    whyEyebrow: "Niyə biz",
    whyTitle: "Hündürlükdə etibar təcrübədən gəlir",
    why: [
      { title: "Təcrübəli operatorlar", text: "Hər platforma öz operatoru ilə gəlir — həm təhlükəsizlik, həm sürət üçün." },
      { title: "Təhlükəsizlik birinci", text: "Texniki baxışdan keçmiş texnika, qoruyucu avadanlıq, dəqiq iş planı." },
      { title: "15-dən 65 metrə qədər", text: "Kiçik reklam lövhəsindən göydələn fasadına qədər — düzgün hündürlük." },
      { title: "Şəffaf qiymət", text: "Qiyməti işə başlamazdan əvvəl, dəqiq bildiririk." },
    ],
  },
  faq: {
    eyebrow: "Suallar",
    title: "Tez-tez verilən suallar",
    more: "Sualınız qaldı? Onu sorğuda yazın.",
    cta: "Sorğu göndərin",
    items: [
      {
        q: "Platforma icarəsinin qiyməti nədən asılıdır?",
        a: "Qiymət platformanın hündürlüyündən, işin müddətindən və obyektin yerləşdiyi yerdən asılıdır. Sorğu formasında işi qısaca təsvir edin — dəqiq qiyməti hesablayaq.",
      },
      {
        q: "Platforma operatorla verilir?",
        a: "Bəli. Bütün platformalar təcrübəli operatorla birlikdə icarəyə verilir. Bu, həm təhlükəsizlik, həm də işin sürəti üçün vacibdir.",
      },
      {
        q: "Mənə neçə metrlik platforma lazımdır?",
        a: "Sadə qayda: hər mərtəbə təxminən 3 metrdir, üzərinə 2–3 metr ehtiyat əlavə edin. Məsələn, 10 mərtəbəli bina üçün 30–35 metr. Əmin deyilsinizsə, yuxarıdakı hündürlük seçimindən istifadə edin və ya formada “Bilmirəm” variantını qeyd edin.",
      },
      {
        q: "Səbətdə neçə nəfər işləyə bilər?",
        a: "Adətən operatorla birlikdə iki nəfər. Maksimal yük texnikadan asılıdır və hər platformanın kartında göstərilib.",
      },
      {
        q: "İskələ, yoxsa qaldırıcı platforma?",
        a: "Qısa və orta müddətli nöqtəvi işlər üçün platforma daha sürətli və sərfəlidir: quraşdırma tələb etmir, bir gündə bir neçə zonada işləmək olur.",
      },
    ],
  },
  order: {
    eyebrow: "Sifariş sorğusu",
    title: "Hündürlükdə işiniz var?",
    lead: "Platformanı və tarixi seçin, işi qısaca təsvir edin — qiyməti hesablayıb sizinlə əlaqə saxlayaq.",
    tipsTitle: "Sürətli qiymət üçün qeyd edin",
    tips: ["Obyektin ünvanı və ya ərazisi", "İşin növü (fasad, şüşə, reklam…)", "Mərtəbə sayı və ya təxmini hündürlük", "İşin təxmini müddəti"],
    contactTitle: "Əlaqə",
    contacts: [
      { label: "Telefon", value: "demo nömrə" },
      { label: "Ünvan", value: "demo ünvan" },
      { label: "İş saatları", value: "demo qrafik" },
    ],
  },
  form: {
    title: "Sorğu forması",
    height: "Platforma / iş hündürlüyü",
    unsure: "Bilmirəm — seçməyə kömək edin",
    date: "İşin tarixi",
    duration: "Müddət",
    durations: ["Bir neçə saat", "1 gün", "2–3 gün", "Bir həftə və ya daha çox"],
    description: "İşin qısa təsviri",
    descriptionHint: "Məs.: 9 mərtəbəli binanın fasadında panel montajı, 2 gün.",
    name: "Adınız",
    phone: "Telefon",
    phonePlaceholder: "0XX XXX XX XX",
    submit: "Sorğunu göndər",
    demoNote: "Demo forma — məlumatlar heç yerə göndərilmir.",
    errors: {
      height: "Platformanı seçin və ya “Bilmirəm” variantını qeyd edin.",
      date: "Tarixi seçin.",
      datePast: "Keçmiş tarixi seçmək olmaz.",
      description: "İşi bir neçə sözlə təsvir edin (ən azı 10 simvol).",
      name: "Adınızı yazın.",
      phone: "Düzgün telefon nömrəsi yazın (ən azı 7 rəqəm).",
      summary: "Qeyd olunan sahələri düzəldin.",
    },
    success: {
      title: "Sorğunuz qəbul olundu",
      text: "Bu, demo saytdır: sorğu heç yerə göndərilmədi və məlumatlarınız saxlanmadı. Real saytda menecer texnikanı və qiyməti təsdiqləmək üçün sizinlə əlaqə saxlayardı.",
      platform: "Platforma",
      date: "Tarix",
      duration: "Müddət",
      name: "Ad",
      unsure: "Seçimdə kömək",
      again: "Yeni sorğu",
      requestLead: "Biznesiniz üçün belə sayt istəyirsiniz?",
      months: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"],
    },
  },
  footer: {
    tagline: "Qaldırıcı platformaların icarəsi — 15–65 metr, təcrübəli operatorla.",
    navTitle: "Naviqasiya",
    fleetTitle: "Texnika parkı",
    contactTitle: "Əlaqə",
    siteNote: "Texnika icarəsi — demo sayt",
  },
};

export type Copy = typeof az;

const en: Copy = {
  brand: "Equipment Rental",
  unit: "m",
  kg: "kg",
  header: {
    nav: [
      { href: "#picker", label: "Height" },
      { href: "#fleet", label: "Fleet" },
      { href: "#services", label: "Services" },
      { href: "#process", label: "How it works" },
      { href: "#faq", label: "FAQ" },
    ],
    cta: "Request a booking",
    menu: "Menu",
    close: "Close",
    navLabel: "Sections",
    home: "Back to top",
  },
  hero: {
    eyebrow: "15–65 m · Operator included",
    titleA: "The right",
    titleB: "reach for",
    titleC: "every project.",
    lead: "Truck-mounted aerial platforms from 15 to 65 metres. Facades, window cleaning, signage and any work at height — with an experienced operator.",
    primary: "Request a booking",
    secondary: "Find your height",
    facts: [
      { value: "65", unit: "m", label: "maximum working height" },
      { value: "6", unit: "", label: "height classes" },
      { value: "30", unit: "m", label: "maximum outreach" },
      { value: "300", unit: "kg", label: "maximum basket load" },
    ],
    factsLabel: "The fleet in numbers",
  },
  picker: {
    eyebrow: "Height finder",
    title: "How high do you need to go?",
    lead: "Pick a height and see which floor the platform reaches. Rule of thumb: one floor ≈ 3 metres.",
    group: "Working height",
    reachBefore: "Reaches about",
    reachUnit: "floors",
    reachAfter: "",
    idealFor: "Ideal for",
    order: "Book {h} m",
    fleetLink: "See the fleet",
    sceneLabel: "A {h} m platform reaches about floor {n} of the building",
  },
  fleet: {
    eyebrow: "Our fleet",
    title: "From 15 to 65 metres",
    lead: "Choose the platform that matches your project's height. Every one comes with an experienced operator.",
    name: "{h} m aerial platform",
    floors: "floors",
    outreach: "Outreach",
    load: "Basket load",
    order: "Book",
    orderAria: "Book the {h} m platform",
    howToChoose: "How to choose?",
    howToChooseText:
      "Count about 3 metres per floor and add 2–3 metres of margin. If there's a gap between the building and the platform (pavement, trees, a fence), go one class up.",
    included: "Included in the rental",
    includedItems: ["Experienced operator", "Delivery to your site", "Safety equipment", "A clear price upfront"],
    items: [
      {
        tagline: "Compact — for narrow streets and low-rise buildings",
        uses: ["Shop signs and storefront advertising", "Street and courtyard lighting", "CCTV and AC installation", "Tree pruning"],
      },
      {
        tagline: "Versatile — for mid-rise buildings",
        uses: ["Residential facade repairs", "Office window cleaning", "Billboards and facade signage", "AC outdoor unit installation"],
      },
      {
        tagline: "Extra margin — for 11–12-storey buildings",
        uses: ["Facades of 11–12-storey buildings", "Hotel and office glass cleaning", "High facade signage", "Working over obstacles"],
      },
      {
        tagline: "For high-rise buildings",
        uses: ["Residential complex facades", "Business centre glass facades", "Large-format signage and mesh", "High-level construction installs"],
      },
      {
        tagline: "For hotels and towers",
        uses: ["Hotel facades and glazing", "Tower buildings", "High-level brand signage", "Facade inspection and repair"],
      },
      {
        tagline: "The top of the fleet — for the tallest sites",
        uses: ["Skyscraper facades", "The highest glazing", "Installs on major projects", "High work without scaffolding"],
      },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "For every job at height",
    lead: "From facades to signage — the right height, the right machine and an experienced operator for every job.",
    recommended: "Recommended height",
    ctaTitle: "Get a price",
    ctaText: "Send a request — we'll work out the cost",
    items: [
      { title: "Facade works", short: "Cladding, repairs, painting and facade installation — at any height." },
      { title: "Window & glass cleaning", short: "Cleaning curtain walls, glass facades and windows at height." },
      { title: "Signage installation", short: "Installing shop signs, billboards, banners and illuminated signage." },
      { title: "Technical maintenance", short: "Lighting, air conditioning, CCTV and building systems at height." },
      { title: "Work at height", short: "Aerial platforms for construction, installation and any other job at height." },
    ],
  },
  process: {
    eyebrow: "How it works",
    title: "On site in three steps",
    steps: [
      { title: "Send a request", text: "Mark the height, the date and the type of work in the form. A short description is enough." },
      { title: "We pick the machine", text: "We match the right platform to your job and confirm the price upfront." },
      { title: "We arrive on time", text: "Platform and experienced operator on site — work starts safely." },
    ],
    whyEyebrow: "Why us",
    whyTitle: "Reliability at height comes from experience",
    why: [
      { title: "Experienced operators", text: "Every platform comes with its own operator — for both safety and speed." },
      { title: "Safety first", text: "Inspected machines, protective equipment and a clear work plan." },
      { title: "From 15 to 65 metres", text: "From a small shop sign to a high-rise facade — the right height." },
      { title: "Transparent pricing", text: "We confirm the exact price before work begins." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    more: "Still have a question? Add it to your request.",
    cta: "Send a request",
    items: [
      {
        q: "What does aerial platform rental cost?",
        a: "The price depends on the platform height, the length of the job and where the site is. Describe the job in the request form and we'll work out an exact quote.",
      },
      {
        q: "Is an operator included?",
        a: "Yes. Every platform is rented with an experienced operator — essential for both safety and speed.",
      },
      {
        q: "Which height do I need?",
        a: "Simple rule: one floor is about 3 metres, plus 2–3 metres of margin. For a 10-storey building, choose 30–35 metres. Not sure? Use the height finder above or tick “Not sure” in the form.",
      },
      {
        q: "How many people fit in the basket?",
        a: "Usually two, including the operator. The maximum load depends on the machine and is listed on each fleet card.",
      },
      {
        q: "Scaffolding or an aerial platform?",
        a: "For short and medium-length spot work, a platform is faster and more cost-effective: no assembly, and you can cover several zones in a day.",
      },
    ],
  },
  order: {
    eyebrow: "Booking request",
    title: "Got a job at height?",
    lead: "Pick a platform and a date, describe the job — we'll work out the price and get back to you.",
    tipsTitle: "For a fast quote, mention",
    tips: ["The site address or area", "Type of work (facade, glass, signage…)", "Number of floors or approximate height", "Expected duration"],
    contactTitle: "Contacts",
    contacts: [
      { label: "Phone", value: "demo number" },
      { label: "Address", value: "demo address" },
      { label: "Hours", value: "demo schedule" },
    ],
  },
  form: {
    title: "Request form",
    height: "Platform / working height",
    unsure: "Not sure — help me choose",
    date: "Date of work",
    duration: "Duration",
    durations: ["A few hours", "1 day", "2–3 days", "A week or more"],
    description: "Short job description",
    descriptionHint: "E.g. panel installation on a 9-storey facade, 2 days.",
    name: "Your name",
    phone: "Phone",
    phonePlaceholder: "0XX XXX XX XX",
    submit: "Send request",
    demoNote: "Demo form — nothing is sent anywhere.",
    errors: {
      height: "Choose a platform or tick “Not sure”.",
      date: "Choose a date.",
      datePast: "The date can't be in the past.",
      description: "Describe the job in a few words (at least 10 characters).",
      name: "Enter your name.",
      phone: "Enter a valid phone number (at least 7 digits).",
      summary: "Please fix the highlighted fields.",
    },
    success: {
      title: "Request received",
      text: "This is a demo site: the request was not sent anywhere and your details were not saved. On a real site, a manager would contact you to confirm the machine and the price.",
      platform: "Platform",
      date: "Date",
      duration: "Duration",
      name: "Name",
      unsure: "Help choosing",
      again: "New request",
      requestLead: "Want a site like this for your business?",
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    },
  },
  footer: {
    tagline: "Truck-mounted aerial platform rental — 15 to 65 metres, operator included.",
    navTitle: "Navigation",
    fleetTitle: "Fleet",
    contactTitle: "Contacts",
    siteNote: "Equipment Rental — demo site",
  },
};

const ru: Copy = {
  brand: "Аренда спецтехники",
  unit: "м",
  kg: "кг",
  header: {
    nav: [
      { href: "#picker", label: "Высота" },
      { href: "#fleet", label: "Автопарк" },
      { href: "#services", label: "Услуги" },
      { href: "#process", label: "Как работаем" },
      { href: "#faq", label: "Вопросы" },
    ],
    cta: "Оставить заявку",
    menu: "Меню",
    close: "Закрыть",
    navLabel: "Разделы",
    home: "В начало страницы",
  },
  hero: {
    eyebrow: "15–65 м · С оператором",
    titleA: "Точная высота",
    titleB: "для любого",
    titleC: "проекта.",
    lead: "Аренда автовышек от 15 до 65 метров. Фасадные работы, мойка окон, монтаж рекламы и любые высотные работы — с опытным оператором.",
    primary: "Оставить заявку",
    secondary: "Подобрать высоту",
    facts: [
      { value: "65", unit: "м", label: "максимальная рабочая высота" },
      { value: "6", unit: "", label: "классов высоты" },
      { value: "30", unit: "м", label: "максимальный вылет стрелы" },
      { value: "300", unit: "кг", label: "грузоподъёмность корзины" },
    ],
    factsLabel: "Автопарк в цифрах",
  },
  picker: {
    eyebrow: "Подбор высоты",
    title: "Какая высота вам нужна?",
    lead: "Выберите высоту и посмотрите, до какого этажа достанет автовышка. Ориентир: один этаж ≈ 3 метра.",
    group: "Рабочая высота",
    reachBefore: "Достаёт примерно до",
    reachUnit: "этажа",
    reachAfter: "",
    idealFor: "Подходит для",
    order: "Заказать {h} м",
    fleetLink: "Весь автопарк",
    sceneLabel: "Автовышка {h} м достаёт примерно до {n} этажа здания",
  },
  fleet: {
    eyebrow: "Автопарк",
    title: "От 15 до 65 метров",
    lead: "Выберите автовышку под высоту вашего объекта. Каждая работает с опытным оператором.",
    name: "Автовышка {h} м",
    floors: "эт.",
    outreach: "Вылет",
    load: "Корзина",
    order: "Заказать",
    orderAria: "Заказать автовышку {h} м",
    howToChoose: "Как выбрать?",
    howToChooseText:
      "Считайте около 3 метров на этаж и добавьте 2–3 метра запаса. Если между зданием и машиной тротуар, деревья или забор, берите класс выше.",
    included: "В аренду входит",
    includedItems: ["Опытный оператор", "Доставка на объект", "Средства защиты", "Точная цена заранее"],
    items: [
      {
        tagline: "Компактная — для узких улиц и невысоких зданий",
        uses: ["Вывески магазинов и витринная реклама", "Уличное и дворовое освещение", "Монтаж камер и кондиционеров", "Обрезка деревьев"],
      },
      {
        tagline: "Универсальная — для зданий средней этажности",
        uses: ["Ремонт фасадов жилых домов", "Мойка окон офисных зданий", "Билборды и фасадная реклама", "Монтаж наружных блоков кондиционеров"],
      },
      {
        tagline: "С запасом — для 11–12-этажных зданий",
        uses: ["Фасады 11–12-этажных зданий", "Мойка стёкол в отелях и офисах", "Высокая фасадная реклама", "Работа через препятствия"],
      },
      {
        tagline: "Для высотных зданий",
        uses: ["Фасады жилых комплексов", "Стеклянные фасады бизнес-центров", "Широкоформатная реклама и сетки", "Высотный монтаж на стройке"],
      },
      {
        tagline: "Для отелей и башен",
        uses: ["Фасады и остекление отелей", "Башенные здания", "Высотная брендовая реклама", "Осмотр и ремонт фасадов"],
      },
      {
        tagline: "Вершина автопарка — для самых высоких объектов",
        uses: ["Фасады небоскрёбов", "Самые высокие стеклянные поверхности", "Монтаж на крупных проектах", "Высотные работы без лесов"],
      },
    ],
  },
  services: {
    eyebrow: "Услуги",
    title: "Для любых работ на высоте",
    lead: "От фасадов до рекламы — нужная высота, подходящая техника и опытный оператор для каждой задачи.",
    recommended: "Рекомендуемая высота",
    ctaTitle: "Узнать цену",
    ctaText: "Оставьте заявку — рассчитаем стоимость",
    items: [
      { title: "Фасадные работы", short: "Облицовка, ремонт, покраска и монтаж фасадов — на любой высоте." },
      { title: "Мойка окон и фасадов", short: "Мойка витражей, стеклянных фасадов и окон на высоте." },
      { title: "Монтаж рекламы", short: "Установка вывесок, билбордов, баннеров и световой рекламы." },
      { title: "Техобслуживание", short: "Освещение, кондиционеры, камеры и инженерные системы на высоте." },
      { title: "Высотные работы", short: "Автовышка для строительства, монтажа и любых работ на высоте." },
    ],
  },
  process: {
    eyebrow: "Как мы работаем",
    title: "Три шага — и мы на объекте",
    steps: [
      { title: "Оставьте заявку", text: "Укажите в форме высоту, дату и вид работ. Достаточно короткого описания." },
      { title: "Подбираем технику", text: "Определяем подходящую автовышку и заранее называем стоимость." },
      { title: "Приезжаем вовремя", text: "Автовышка и опытный оператор на объекте — работа начинается безопасно." },
    ],
    whyEyebrow: "Почему мы",
    whyTitle: "Надёжность на высоте — это опыт",
    why: [
      { title: "Опытные операторы", text: "Каждая автовышка работает со своим оператором — безопасно и быстро." },
      { title: "Безопасность прежде всего", text: "Проверенная техника, средства защиты, чёткий план работ." },
      { title: "От 15 до 65 метров", text: "От небольшой вывески до фасада небоскрёба — точно по высоте." },
      { title: "Прозрачная цена", text: "Называем точную стоимость до начала работ." },
    ],
  },
  faq: {
    eyebrow: "Вопросы",
    title: "Частые вопросы",
    more: "Остался вопрос? Напишите его в заявке.",
    cta: "Оставить заявку",
    items: [
      {
        q: "От чего зависит стоимость аренды автовышки?",
        a: "Цена зависит от высоты автовышки, длительности работ и расположения объекта. Опишите задачу в форме заявки — рассчитаем точную стоимость.",
      },
      {
        q: "Автовышка предоставляется с оператором?",
        a: "Да. Все автовышки сдаются в аренду только с опытным оператором — это важно и для безопасности, и для скорости работ.",
      },
      {
        q: "Какая высота автовышки мне нужна?",
        a: "Простое правило: один этаж — около 3 метров, плюс 2–3 метра запаса. Например, для 10-этажного здания — 30–35 метров. Не уверены — воспользуйтесь подбором высоты выше или отметьте «Не знаю» в форме.",
      },
      {
        q: "Сколько человек помещается в корзине?",
        a: "Как правило, двое вместе с оператором. Грузоподъёмность зависит от машины и указана в карточке каждой автовышки.",
      },
      {
        q: "Леса или автовышка?",
        a: "Для коротких и средних по длительности точечных работ автовышка быстрее и выгоднее: не нужен монтаж, за день можно отработать несколько зон.",
      },
    ],
  },
  order: {
    eyebrow: "Заявка на заказ",
    title: "Есть работа на высоте?",
    lead: "Выберите автовышку и дату, опишите задачу — рассчитаем стоимость и свяжемся с вами.",
    tipsTitle: "Для быстрого расчёта укажите",
    tips: ["Адрес или район объекта", "Вид работ (фасад, стекло, реклама…)", "Этажность или примерную высоту", "Ориентировочную длительность"],
    contactTitle: "Контакты",
    contacts: [
      { label: "Телефон", value: "демо-номер" },
      { label: "Адрес", value: "демо-адрес" },
      { label: "Часы работы", value: "демо-график" },
    ],
  },
  form: {
    title: "Форма заявки",
    height: "Автовышка / рабочая высота",
    unsure: "Не знаю — помогите выбрать",
    date: "Дата работ",
    duration: "Длительность",
    durations: ["Несколько часов", "1 день", "2–3 дня", "Неделя и больше"],
    description: "Кратко опишите задачу",
    descriptionHint: "Например: монтаж панелей на фасаде 9-этажного дома, 2 дня.",
    name: "Ваше имя",
    phone: "Телефон",
    phonePlaceholder: "0XX XXX XX XX",
    submit: "Отправить заявку",
    demoNote: "Демо-форма — данные никуда не отправляются.",
    errors: {
      height: "Выберите автовышку или отметьте «Не знаю».",
      date: "Выберите дату.",
      datePast: "Дата не может быть в прошлом.",
      description: "Опишите задачу в нескольких словах (не менее 10 символов).",
      name: "Укажите имя.",
      phone: "Укажите корректный номер (не менее 7 цифр).",
      summary: "Исправьте отмеченные поля.",
    },
    success: {
      title: "Заявка принята",
      text: "Это демо-сайт: заявка никуда не отправлена, а ваши данные не сохранены. На настоящем сайте менеджер связался бы с вами, чтобы подтвердить технику и стоимость.",
      platform: "Автовышка",
      date: "Дата",
      duration: "Длительность",
      name: "Имя",
      unsure: "Нужна помощь с выбором",
      again: "Новая заявка",
      requestLead: "Хотите такой сайт для своего бизнеса?",
      months: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
    },
  },
  footer: {
    tagline: "Аренда автовышек от 15 до 65 метров — с опытным оператором.",
    navTitle: "Навигация",
    fleetTitle: "Автопарк",
    contactTitle: "Контакты",
    siteNote: "Аренда спецтехники — демо-сайт",
  },
};

export const content: Record<Locale, Copy> = { az, en, ru };
