/**
 * Azerbaijani UI dictionary — the source of truth for the `Dictionary` type.
 * Words wrapped in *asterisks* are rendered as the italic serif accent.
 *
 * Copy rule: no figures, client names, reviews, ratings, prices, timeframes or
 * contact details that Envo has not confirmed.
 */
const az = {
  meta: {
    siteTitle: "Envo — Veb sayt, mobil tətbiq, AI və CRM/ERP həlləri",
    titleTemplate: "%s | Envo",
    siteDescription:
      "Envo — rəqəmsal agentlik. Veb saytlar, mobil tətbiqlər, süni intellekt həlləri və CRM/ERP sistemləri hazırlayırıq.",
    keywords: [
      "veb sayt hazırlanması",
      "sayt sifarişi",
      "demo sayt",
      "mobil tətbiq hazırlanması",
      "süni intellekt həlləri",
      "AI çatbot",
      "CRM sistemi",
      "ERP sistemi",
      "rəqəmsal agentlik",
    ],
    home: {
      title: "Envo — Veb sayt, mobil tətbiq, AI və CRM/ERP həlləri",
      description:
        "Envo veb saytlar, iOS və Android tətbiqləri, süni intellekt həlləri və fərdi CRM/ERP sistemləri hazırlayan rəqəmsal agentlikdir. Sahənizə uyğun demo saytlara baxın.",
    },
    services: {
      title: "Xidmətlər — veb, mobil, süni intellekt və CRM/ERP",
      description:
        "Veb sayt hazırlanması, mobil tətbiqlər, süni intellekt həlləri və CRM/ERP sistemləri. Strategiyadan dəstəyə qədər rəqəmsal xidmətlər.",
    },
    demos: {
      title: "Demo veb saytlar — kafe, gözəllik salonu, avtoservis, stomatologiya",
      description:
        "Envo-nun müxtəlif sahələr üçün hazırladığı demo saytlar. Saytınızın necə görünə biləcəyinə baxın və biznesiniz üçün demo istəyin.",
    },
    blog: {
      title: "Bloq — texnologiya, dizayn və biznes haqqında",
      description:
        "Veb inkişaf, mobil tətbiqlər, süni intellekt və rəqəmsal transformasiya haqqında praktik məqalələr və bələdçilər.",
    },
    about: {
      title: "Haqqımızda — Envo rəqəmsal agentliyi",
      description:
        "Envo veb saytlar, mobil tətbiqlər, süni intellekt həlləri və CRM/ERP sistemləri hazırlayan rəqəmsal agentlikdir. Xidmətlərimiz və iş yanaşmamız.",
    },
    contact: {
      title: "Əlaqə — layihənizi müzakirə edək",
      description: "Envo ilə əlaqə: layihə müraciəti göndərin və ya biznesiniz üçün demo sayt istəyin.",
    },
  },

  nav: {
    home: "Ana səhifə",
    services: "Xidmətlər",
    demos: "Demolar",
    about: "Haqqımızda",
    blog: "Bloq",
    contact: "Əlaqə",
    menu: "Menyu",
    openMenu: "Menyunu aç",
    closeMenu: "Menyunu bağla",
    language: "Dil",
    skipToContent: "Əsas məzmuna keç",
    allServices: "Bütün xidmətlər",
    megaTitle: "Layihəniz var?",
    megaText: "Bir neçə cümlə ilə yazın — ideyanızı birlikdə aydın plana çevirək.",
    megaCta: "Müraciət et",
    getInTouch: "Bizə yazın",
  },

  cta: {
    startProject: "Layihəyə başla",
    discussProject: "Layihəni müzakirə edək",
    viewAll: "Hamısına bax",
    learnMore: "Ətraflı",
    readArticle: "Məqaləni oxu",
    getQuote: "Təklif al",
    contactUs: "Bizimlə əlaqə",
    allPosts: "Bütün yazılar",
    allServices: "Bütün xidmətlər",
    view: "Bax",
    viewDemo: "Demoya bax",
    viewDemos: "Demo saytlara bax",
    requestDemo: "Biznesim üçün demo istəyirəm",
  },

  common: {
    minRead: "dəq oxu",
    breadcrumb: "Naviqasiya",
    all: "Hamısı",
  },

  form: {
    budgetOptions: [
      { value: "b1", label: "5 000 AZN-dək" },
      { value: "b2", label: "5 000 – 15 000 AZN" },
      { value: "b3", label: "15 000 – 50 000 AZN" },
      { value: "b4", label: "50 000 AZN+" },
    ],
    timelineOptions: [
      { value: "t1", label: "Dərhal" },
      { value: "t2", label: "1 ay ərzində" },
      { value: "t3", label: "1–3 ay" },
      { value: "t4", label: "Sadəcə araşdırıram" },
    ],
    otherService: "Digər",
  },

  home: {
    hero: {
      badge: "2026 üçün yeni layihələr qəbul edirik",
      titleLine1: "Rəqəmsal gələcəyinizi",
      titleLine2: "*ustalıqla* qururuq.",
      subtitle:
        "Envo — rəqəmsal agentlikdir. Veb saytlar, mobil tətbiqlər, süni intellekt həlləri və CRM/ERP sistemləri ilə biznesinizi növbəti səviyyəyə daşıyırıq.",
      demosLink: "Sahənizə uyğun demo saytlara baxın",
    },
    starter: {
      aria: "Layihə planlayıcısı",
      service: "Xidmət",
      servicePlaceholder: "Nə qurmaq istəyirsiniz?",
      budget: "Büdcə",
      budgetPlaceholder: "Təxmini büdcə",
      timeline: "Müddət",
      timelinePlaceholder: "Nə vaxt başlayaq?",
      submit: "Təklif al",
    },
    stage: {
      url: "brendiniz.az",
      shopBrand: "Brendiniz",
      shopTitle: "Payız kolleksiyası",
      shopCta: "Səbətə at",
      chatTitle: "AI asistent",
      chatOnline: "Onlayn",
      chatUser: "Sifarişim nə vaxt çatdırılacaq?",
      chatBot: "Sifarişiniz yoldadır. İzləmə linkini sizə göndərim?",
      chatInput: "Mesaj yazın…",
      crmTitle: "Satış hunisi",
      crmRevenue: "Aylıq gəlir",
      appGreeting: "Sabahınız xeyir",
      appHeading: "Qəbullarım",
      appNext: "Növbəti qəbul",
      appDoctor: "Diş müayinəsi",
      chipLead: "Yeni müraciət",
      chipLeadValue: "Saytdan · indicə",
      chipDemo: "İlkin demo hazırdır",
      chipAi: "AI asistent aktivdir",
    },
    services: {
      eyebrow: "Xidmətlər",
      title: "Biznesiniz üçün *tam dövrəli* rəqəmsal həllər",
      subtitle:
        "Strategiyadan dizayna, proqramlaşdırmadan dəstəyə qədər — bütün məhsul dövrəsi bir tərəfdaşla.",
    },
    demos: {
      eyebrow: "Demo veb saytlar",
      title: "Saytınız *necə görünə bilər*?",
      subtitle:
        "Müxtəlif sahələr üçün Envo-nun hazırladığı nümunə saytlar. Bunlar müştəri işi deyil — istiqaməti seçməyə kömək edən demolardır.",
      moreTitle: "Sahənizi burada görmürsünüz?",
      moreText: "Biznesiniz haqqında yazın — sizin sahəniz üçün ilkin demonun istiqamətini birlikdə müəyyən edək.",
    },
    process: {
      eyebrow: "Proses",
      title: "Necə *işləyirik*?",
      subtitle:
        "Veb sayt layihələrində qərar verməzdən əvvəl istiqaməti görməyiniz üçün ilkin demo ilə işləyirik.",
      serviceLink: "Veb sayt xidməti",
      steps: [
        {
          title: "Tanışlıq",
          text: "Biznesi, saytın məqsədini və əsas ehtiyacları dəqiqləşdiririk.",
        },
        {
          title: "İlkin demo",
          text: "Razılaşdırılmış istiqamət üzrə saytın ilkin görünüşünü təqdim edirik.",
        },
        {
          title: "Rəy və düzəlişlər",
          text: "Demo üzrə rəyi toplayır, məzmunu və tərtibatı dəqiqləşdiririk.",
        },
        {
          title: "Yayıma hazırlıq",
          text: "Razılaşdırılmış işi tamamlayır, yoxlayır və yayıma hazırlayırıq.",
        },
      ],
    },
    why: {
      eyebrow: "Niyə Envo",
      title: "Podratçı yox, *texnoloji tərəfdaş*",
      subtitle:
        "Hər layihəyə biznes məqsədindən başlayır, prosesi şəffaf saxlayır və nəticəni sizinlə birlikdə formalaşdırırıq.",
      items: [
        {
          title: "Biznes məqsədinə fokus",
          text: "Hər layihəni aydın məqsədlə başlayırıq: müraciət, satış və ya vaxt qənaəti. Gözəl dizayn məqsəd deyil, ona çatmaq üçün vasitədir.",
        },
        {
          title: "Şəffaf proses",
          text: "Hər mərhələnin nəticəsini görürsünüz: ilkin demodan yayıma qədər rəyinizlə irəliləyirik.",
        },
        {
          title: "Bir tərəfdaş, dörd istiqamət",
          text: "Veb, mobil, süni intellekt və CRM/ERP həllərini vahid planla qururuq — ayrı-ayrı podratçılar arasında məlumat itkisi olmadan.",
        },
        {
          title: "Müasir standartlar",
          text: "Kod keyfiyyəti, təhlükəsizlik və əlçatanlıq üzrə müasir tövsiyələrə əsaslanırıq.",
        },
        {
          title: "Dəstək və inkişaf",
          text: "Yayımdan sonrakı dəstək və inkişaf işlərinin həcmini və şərtlərini birlikdə razılaşdırırıq.",
        },
      ],
      goalsLabel: "Layihənin məqsədi",
      goals: ["Müraciətlər", "Onlayn satış", "Vaxt qənaəti"],
      flow: ["Demo", "Rəy", "Yayım"],
    },
    blog: {
      eyebrow: "Bloq",
      title: "Texnologiya və biznes haqqında *düşüncələr*",
      subtitle: "Veb, mobil, süni intellekt və biznes sistemləri haqqında praktik məqalələr və bələdçilər.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Tez-tez verilən *suallar*",
      subtitle: "Cavabını tapmadığınız sual var? Müraciət formasından bizə yazın.",
      ask: "Sual göndər",
      items: [
        {
          q: "Layihənin qiyməti necə müəyyən edilir?",
          a: "Qiymət layihənin həcmindən, funksionallığından və müddətindən asılıdır. Tanışlıqdan sonra işin tərkibini, mərhələlərini və qiymətini yazılı təklifdə təqdim edirik.",
        },
        {
          q: "Layihə nə qədər vaxt aparır?",
          a: "Müddət işin həcmindən, inteqrasiyalardan və məzmunun hazır olmasından asılıdır. Tanışlıqdan sonra mərhələlər üzrə planı və müddəti birlikdə razılaşdırırıq.",
        },
        {
          q: "İlkin demo nədir?",
          a: "İlkin demo razılaşdırılmış istiqamət üzrə saytın ilkin görünüşüdür. O, son qərardan əvvəl saytın quruluşunu, üslubunu və əsas bölmələrini görməyə kömək edir. Demonun şərtləri müraciətdən sonra ayrıca razılaşdırılır.",
        },
        {
          q: "Buraxılışdan sonra dəstək verirsiniz?",
          a: "Bəli, buraxılışdan sonra dəstək və inkişaf xidməti təklif edirik. Dəstəyin həcmi və şərtləri layihə təklifində ayrıca razılaşdırılır.",
        },
        {
          q: "Mövcud sistemimizi yeniləyə bilərsiniz?",
          a: "Bəli. Əvvəlcə texniki və UX auditi aparır, sonra mərhələli təkmilləşdirmə və ya yenidən qurma üçün əsaslandırılmış tövsiyə veririk.",
        },
        {
          q: "Məxfilik müqaviləsi (NDA) imzalayırsınız?",
          a: "Bəli, ehtiyac olduqda layihənin detallarını müzakirə etməzdən əvvəl məxfilik müqaviləsi imzalaya bilərik. Kod və əqli mülkiyyət hüquqları ilə bağlı şərtlər müqavilədə razılaşdırılır.",
        },
      ],
    },
  },

  ctaBlock: {
    eyebrow: "Növbəti addım",
    title: "Növbəti *böyük layihənizi* birlikdə quraq",
    text: "Layihəniz haqqında yazın — ideyanızı dinləyir, həll, mərhələlər və növbəti addımlar üzrə təklif hazırlayaq.",
    primary: "Layihəyə başla",
    secondary: "Demo saytlara bax",
    whatsapp: "WhatsApp-da yaz",
  },

  servicesPage: {
    eyebrow: "Xidmətlər",
    title: "Biznesinizi böyüdən *dörd istiqamət*",
    subtitle:
      "Hər xidmət ayrıca güclüdür, birlikdə isə vahid rəqəmsal ekosistem yaradır: sayt müştəri gətirir, tətbiq onu saxlayır, AI prosesləri sürətləndirir, CRM isə hamısını idarə edir.",
    stackEyebrow: "Texnologiyalar",
    stackTitle: "Etibarlı və *müasir* texnologiya yığını",
    demoEyebrow: "Demo saytlar",
    demoTitle: "Veb sayt düşünürsünüz? *Əvvəlcə demoya* baxın",
    demoText:
      "Kafe, gözəllik salonu, avtoservis və stomatologiya üçün hazırladığımız nümunə saytlar saytınızın necə görünə biləcəyini göstərir.",
  },

  serviceDetail: {
    featuresEyebrow: "İmkanlar",
    featuresTitle: "Nə *təklif edirik*",
    processEyebrow: "Proses",
    processTitle: "Addım-addım *necə işləyirik*",
    deliverablesTitle: "Layihənin tərkibinə daxil ola bilər",
    stackTitle: "Texnologiyalar",
    faqTitle: "Tez-tez verilən *suallar*",
    otherServices: "Digər xidmətlər",
    asideTitle: "Layihənizi müzakirə edək",
    pricingNote: "Qiymət və müddət layihənin həcminə görə tanışlıqdan sonra yazılı şəkildə razılaşdırılır.",
    demoEyebrow: "İlkin demo",
    demoTitle: "Qərar verməzdən əvvəl *saytınızı görün*",
    demoText:
      "Veb sayt layihələrində razılaşdırılmış istiqamət üzrə ilkin demo hazırlayırıq. Sahələr üzrə nümunə saytlarımıza baxın və ya biznesiniz üçün demo istəyin.",
  },

  demosPage: {
    eyebrow: "Demolar",
    title: "Sahələr üzrə *demo saytlar*",
    subtitle:
      "Envo-nun müxtəlif sahələr üçün hazırladığı nümunə saytlar. Hər demonu açıb bölmələrinə, funksiyalarına və mobil görünüşünə baxa bilərsiniz.",
    note: "Bu səhifədəki bütün saytlar Envo-nun demo nümunələridir. Onlar müştəri işi deyil; ad, mətn və vizuallar nümunə xarakterlidir.",
    ctaTitle: "Biznesiniz üçün demo istəyirsiniz?",
    ctaText:
      "Müraciətdə biznesinizi və saytdan gözləntilərinizi qısa yazın — demonun istiqamətini birlikdə dəqiqləşdirək.",
  },

  demo: {
    badge: "Demo",
    label: "Nümunə sayt",
    allDemos: "Bütün demolar",
    envoHome: "Envo ana səhifəsi",
    cta: "Biznesim üçün demo istəyirəm",
    ctaShort: "Demo istəyirəm",
    disclaimer:
      "Bu, Envo-nun hazırladığı demo saytdır. Biznes adı, mətnlər və vizuallar nümunə xarakterlidir və real şirkətə aid deyil.",
    bookingNotice:
      "Demo rejimi: bu forma heç bir müraciət göndərmir. Biznesiniz üçün belə funksiyanı real saytda qura bilərik.",
    placeholders: {
      addressLabel: "Ünvan",
      address: "Biznesinizin ünvanı",
      phoneLabel: "Telefon",
      phone: "Telefon nömrəniz",
      hoursLabel: "İş saatları",
      hours: "İş saatlarınız",
    },
    outroEyebrow: "Envo demo",
    outroTitle: "Belə bir sayt *biznesiniz üçün* də hazırlana bilər",
    outroText: "Müraciətdə biznesinizi qısa təsvir edin — ilkin demonun istiqamətini birlikdə müəyyən edək.",
    otherDemos: "Digər demolar",
  },

  blogPage: {
    eyebrow: "Bloq",
    title: "Bilik, təcrübə və *ilham*",
    subtitle: "Veb, mobil, süni intellekt və rəqəmsal strategiya haqqında praktik yazılar.",
    featured: "Seçilmiş yazı",
    latest: "Son yazılar",
    filterLabel: "Kateqoriyaya görə süz",
  },

  blogPost: {
    toc: "Mündəricat",
    share: "Paylaş",
    copyLink: "Linki kopyala",
    copied: "Kopyalandı!",
    relatedTitle: "Oxşar *yazılar*",
    back: "Bütün yazılar",
    ctaTitle: "Bu mövzuda layihəniz var?",
    ctaText: "Layihəniz haqqında yazın — növbəti addımları birlikdə müəyyən edək.",
  },

  about: {
    hero: {
      eyebrow: "Haqqımızda",
      title: "Bizneslər üçün *rəqəmsal həllər* hazırlayırıq",
      subtitle:
        "Envo veb saytlar, mobil tətbiqlər, süni intellekt həlləri və CRM/ERP sistemləri hazırlayan rəqəmsal agentlikdir.",
    },
    intro: {
      eyebrow: "Biz kimik",
      title: "Texnologiyanı biznesin *məqsədinə* bağlayırıq",
      paragraphs: [
        "Envo bizneslərin rəqəmsal ehtiyaclarını bir yerdə həll edir: müştəri cəlb edən saytdan, hər gün istifadə olunan mobil tətbiqdən, prosesləri sürətləndirən süni intellektdən və işi vahid sistemdə toplayan CRM/ERP-dən.",
        "Hər layihəyə texnologiya seçimi ilə deyil, biznesin məqsədini anlamaqla başlayırıq. Sonra həlli mərhələlərlə, sizin rəyinizlə birlikdə qururuq.",
        "Veb sayt layihələrində qərar verməzdən əvvəl istiqaməti görməyiniz üçün ilkin demo hazırlayırıq — beləcə gözləntilər əvvəldən aydın olur.",
      ],
    },
    directions: {
      eyebrow: "İstiqamətlər",
      title: "Bizneslərə *dörd istiqamətdə* xidmət göstəririk",
      subtitle: "Hər istiqamət ayrıca işləyir, birlikdə isə vahid rəqəmsal sistem yaradır.",
    },
    approach: {
      eyebrow: "Yanaşma",
      title: "Layihəyə *necə yanaşırıq*",
      items: [
        {
          title: "Məqsəddən başlayırıq",
          text: "İlk sual “hansı texnologiya?” deyil, “biznes nəyə nail olmalıdır?” sualıdır. Həlli bu məqsədə görə seçirik.",
        },
        {
          title: "Əvvəlcə göstəririk",
          text: "Mümkün olduqda erkən mərhələdə ilkin görünüş və ya prototip təqdim edirik ki, qərarlar real nümunə üzərində verilsin.",
        },
        {
          title: "Aydın ünsiyyət",
          text: "Hər mərhələnin məqsədini, nəticəsini və növbəti addımı sadə dillə izah edirik.",
        },
        {
          title: "Davamlı həll",
          text: "Sonradan genişləndirilə bilən, idarəsi rahat və müasir texnologiyalara əsaslanan həllər qururuq.",
        },
      ],
    },
    demo: {
      title: "Veb sayt layihələrində ilkin demo ilə başlayırıq",
      text: "Kafe, gözəllik salonu, avtoservis və stomatologiya üçün nümunə saytlarımıza baxın və ya biznesiniz üçün demo istəyin.",
    },
  },

  contact: {
    hero: {
      eyebrow: "Əlaqə",
      title: "Gəlin *tanış olaq*",
      subtitle:
        "Layihəniz haqqında bir neçə cümlə yazın — müraciətinizi nəzərdən keçirib tanışlıq üçün sizinlə əlaqə saxlayaq.",
    },
    channels: {
      title: "Birbaşa əlaqə",
      email: "E-poçt",
      phone: "Telefon",
      whatsapp: "WhatsApp",
      whatsappText: "Mesaj yazın",
      office: "Ofis",
      map: "Xəritədə aç",
    },
    form: {
      title: "Layihə müraciəti",
      subtitle: "Bütün sahələri doldurmaq vacib deyil — ən əsası, ideyanızı bizimlə bölüşün.",
      name: "Adınız",
      namePlaceholder: "Ad və soyad",
      email: "E-poçt",
      emailPlaceholder: "ad@sirket.az",
      phone: "Telefon",
      phonePlaceholder: "+994 50 000 00 00",
      company: "Şirkət",
      companyPlaceholder: "Şirkətin adı",
      topic: "Müraciətin növü",
      topicOptions: [
        { value: "project", label: "Layihə müraciəti" },
        { value: "demo", label: "Biznesim üçün demo" },
      ],
      industry: "Biznesinizin sahəsi",
      industryOther: "Digər sahə",
      service: "Sizi maraqlandıran xidmət",
      budget: "Təxmini büdcə",
      timeline: "Nə vaxt başlamaq istəyirsiniz?",
      message: "Layihə haqqında",
      messagePlaceholder: "Məqsədləriniz, auditoriyanız və gözləntiləriniz haqqında qısa yazın…",
      consent: "Məlumatlarımın müraciətə cavab vermək məqsədilə emal edilməsinə razıyam.",
      submit: "Müraciəti göndər",
      sending: "Göndərilir…",
      successTitle: "Təşəkkür edirik!",
      successText: "Müraciətiniz qəbul edildi. Tezliklə sizinlə əlaqə saxlayacağıq.",
      again: "Yeni müraciət",
      disabled: "Onlayn müraciət qəbulu hazırda aktiv deyil.",
      errors: {
        required: "Bu sahəni doldurun",
        email: "Düzgün e-poçt ünvanı daxil edin",
        phone: "Düzgün telefon nömrəsi daxil edin",
        consent: "Davam etmək üçün razılıq verin",
        generic: "Müraciəti göndərmək mümkün olmadı. Zəhmət olmasa bir az sonra yenidən cəhd edin.",
      },
      privacy: "Məlumatlarınız yalnız müraciətinizə cavab vermək üçün istifadə olunur.",
    },
    next: {
      title: "Müraciətdən sonra nə baş verir?",
      steps: [
        "Müraciətinizi nəzərdən keçiririk",
        "Tanışlıq üçün sizinlə əlaqə saxlayırıq",
        "Növbəti addımları birlikdə razılaşdırırıq",
      ],
    },
    demoCard: {
      title: "Veb sayt düşünürsünüz?",
      text: "Müraciətdən əvvəl sahənizə uyğun demo saytlara baxın.",
    },
  },

  footer: {
    tagline: "Veb saytlar, mobil tətbiqlər, süni intellekt həlləri və CRM/ERP sistemləri hazırlayan rəqəmsal agentlik.",
    services: "Xidmətlər",
    company: "Şirkət",
    contact: "Əlaqə",
    contactText: "Layihəniz və ya demo istəyiniz üçün müraciət formasından istifadə edin.",
    briefLink: "Müraciət forması",
    follow: "Bizi izləyin",
    rights: "Bütün hüquqlar qorunur.",
    disciplines: "Veb · Mobil · AI · CRM/ERP",
    backToTop: "Yuxarı qayıt",
  },

  notFound: {
    eyebrow: "Xəta 404",
    title: "Bu səhifə *tapılmadı*",
    text: "Axtardığınız səhifə köçürülüb, silinib və ya heç vaxt mövcud olmayıb.",
    home: "Ana səhifəyə qayıt",
    contact: "Bizimlə əlaqə",
  },
};

export default az;

export type Dictionary = typeof az;
