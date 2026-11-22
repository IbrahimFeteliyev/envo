import type { PostCategory, PostText } from "../types";

export const postCategories: Record<PostCategory, string> = {
  web: "Veb inkişaf",
  mobile: "Mobil",
  ai: "Süni intellekt",
  crm: "CRM/ERP",
  strategy: "Strategiya",
};

export const posts: PostText[] = [
  {
    id: "website-cost-2026",
    slug: "veb-sayt-qiymeti-2026",
    title: "2026-cı ildə veb saytın qiyməti nədən asılıdır: nələrə diqqət etməli?",
    excerpt:
      "Eyni tapşırıq üçün bir-birindən bir neçə dəfə fərqlənən təkliflər ala bilərsiniz. Fərq haradan gəlir və büdcənizi necə düzgün planlaşdırmalısınız?",
    metaDescription:
      "Veb sayt hazırlanmasının qiyməti 2026-cı ildə nədən asılıdır? Korporativ sayt, e-ticarət və landing səhifə büdcəsini formalaşdıran amillər və gizli xərclər.",
    tags: ["Veb sayt", "Büdcə", "E-ticarət"],
    body: [
      {
        type: "p",
        text: "Veb sayt sifariş etmək qərarına gələn hər şirkət eyni sualla üzləşir: bu, nə qədərə başa gələcək? Bazarda təkliflər bir neçə yüz manatdan on minlərlə manata qədər dəyişir və ilk baxışda bu fərqi izah etmək çətindir. Əslində qiymət saytın özündən çox, onun biznesiniz üçün həll edəcəyi tapşırıqdan asılıdır.",
      },
      { type: "h2", text: "Qiyməti formalaşdıran əsas amillər" },
      {
        type: "p",
        text: "Saytın dəyərini dörd əsas komponent müəyyən edir: strategiya və araşdırma, fərdi dizayn, proqramlaşdırma və inteqrasiyalar, eləcə də buraxılışdan sonrakı dəstək. Şablon əsasında hazırlanan sayt ucuz başa gəlir, lakin brendinizi fərqləndirmir və adətən sürət və SEO baxımından zəif olur.",
      },
      {
        type: "ul",
        items: [
          "Səhifələrin sayı və unikal şablonların miqdarı",
          "Fərdi dizayn və ya hazır şablon",
          "Ödəniş, CRM, 1C kimi inteqrasiyalar",
          "Çoxdillilik və məzmunun idarə olunması",
          "Sürət, təhlükəsizlik və SEO tələbləri",
        ],
      },
      { type: "h2", text: "Sayt növləri və büdcə" },
      {
        type: "p",
        text: "Landing səhifə adətən ən sadə formatdır, korporativ sayt daha çox səhifə və məzmun idarəetməsi tələb edir, e-ticarət platforması isə ödəniş, anbar və çatdırılma inteqrasiyaları ilə daha mürəkkəb olur. Fərdi veb platformalar və SaaS məhsullar üçün büdcə funksionallıqdan asılı olaraq daha da artır. Dəqiq qiyməti yalnız tapşırıq aydınlaşdıqdan sonra müəyyən etmək mümkündür.",
      },
      {
        type: "callout",
        title: "Məsləhət",
        text: "Təklifləri müqayisə edərkən yalnız yekun rəqəmə deyil, nəyin daxil olduğuna baxın: dizayn neçə variantda hazırlanır, admin panel varmı, SEO və analitika qurulurmu, dəstək müddəti nə qədərdir.",
      },
      { type: "h2", text: "Gizli xərclər haqqında unutmayın" },
      {
        type: "p",
        text: "Hosting, domen, SSL sertifikatı, ödənişli plaginlər və lisenziyalar, eləcə də məzmunun hazırlanması çox vaxt ilkin təklifə daxil olmur. Ən böyük gizli xərc isə yavaş və ya səhv qurulmuş saytın itirdiyi müştərilərdir: səhifə nə qədər gec açılırsa, ziyarətçinin onu tərk etmə ehtimalı bir o qədər artır.",
      },
      { type: "h2", text: "Saytı xərc deyil, investisiya kimi qiymətləndirin" },
      {
        type: "p",
        text: "Düzgün qurulmuş sayt zamanla öz xərcini qaytara bilər. Ona görə də əsas sual “nə qədər?” deyil, “bu sayt mənə nə qədər qazandıracaq?” olmalıdır. Layihəyə başlamazdan əvvəl məqsədləri — müraciətlərin sayı, onlayn satış, brend tanınması — rəqəmlərlə müəyyən edin və tərəfdaşınızdan bu məqsədlərə necə çatacağını soruşun.",
      },
      {
        type: "quote",
        text: "Ucuz sayt iki dəfə ödənilir: bir dəfə hazırlananda, bir dəfə də yenidən qurulanda.",
      },
    ],
  },
  {
    id: "azerbaijani-ai-chatbot",
    slug: "azerbaycan-dilinde-ai-chatbot",
    title: "Azərbaycan dilində AI çatbot: biznesiniz üçün praktik bələdçi",
    excerpt:
      "Müasir dil modelləri artıq Azərbaycan dilində təbii danışır. Bəs çatbotu düzgün qurmaq, onu öz məlumatlarınızla işlətmək və nəticəni ölçmək üçün nə lazımdır?",
    metaDescription:
      "Azərbaycan dilində AI çatbot necə qurulur? RAG, bilik bazası, təhlükəsizlik və ROI hesablaması üzrə biznes üçün praktik bələdçi.",
    tags: ["Süni intellekt", "Çatbot", "Avtomatlaşdırma"],
    body: [
      {
        type: "p",
        text: "Hələ bir neçə il əvvəl Azərbaycan dilində işləyən çatbotlar əvvəlcədən yazılmış cavab ssenarilərindən ibarət idi və müştərilər tez bir zamanda onlardan bezirdi. Bu gün böyük dil modelləri sayəsində AI asistentlər sualı anlayır, konteksti yadda saxlayır və cavabı insan kimi formalaşdırır.",
      },
      { type: "h2", text: "Çatbot hansı tapşırıqları həll edə bilər?" },
      {
        type: "ul",
        items: [
          "Tez-tez verilən sualların 7/24 cavablandırılması",
          "Sifariş statusunun və hesab məlumatlarının yoxlanması",
          "Qəbula yazılma və müraciətlərin qeydiyyatı",
          "Satış komandası üçün müştərilərin ilkin seçilməsi",
          "Əməkdaşlar üçün daxili bilik bazası üzrə axtarış",
        ],
      },
      { type: "h2", text: "RAG: çatbotu öz məlumatlarınızla işlətmək" },
      {
        type: "p",
        text: "Dil modeli ümumi biliklərə malikdir, lakin sizin qiymətlərinizi, qaydalarınızı və məhsullarınızı bilmir. RAG (Retrieval-Augmented Generation) yanaşmasında asistent hər sualdan əvvəl şirkətinizin sənədlərində müvafiq məlumatı tapır və cavabı yalnız ona əsaslanaraq hazırlayır. Bu, “uydurma” cavabların qarşısını alır və məlumatın aktual qalmasını təmin edir.",
      },
      {
        type: "callout",
        title: "Vacib",
        text: "Çatbotun keyfiyyəti modeldən çox, bilik bazasının keyfiyyətindən asılıdır. Layihəyə başlamazdan əvvəl sənədlərinizi, FAQ-ları və qaydalarınızı yeniləyin.",
      },
      { type: "h2", text: "Təhlükəsizlik və məxfilik" },
      {
        type: "p",
        text: "Bank, səhiyyə və dövlət sektorunda məlumatların harada saxlanıldığı kritik məsələdir. Belə hallarda həll şirkətin öz infrastrukturunda yerləşdirilir, şəxsi məlumatlar modelə göndərilməzdən əvvəl maskalanır və hər dialoq audit jurnalında qeyd olunur.",
      },
      { type: "h2", text: "Nəticəni necə ölçmək lazımdır?" },
      {
        type: "ol",
        items: [
          "Avtomatik həll olunan sorğuların payı",
          "Operatora ötürülən dialoqların sayı və səbəbləri",
          "Orta cavab və gözləmə müddəti",
          "Müştəri məmnuniyyəti (CSAT)",
        ],
      },
      {
        type: "p",
        text: "Ən yaxşı strategiya kiçik başlamaqdır: bir kanal və ən çox təkrarlanan suallar üzrə qısa pilot. Nəticələr ölçüldükdən sonra asistentin imkanlarını və kanallarını genişləndirmək həm sürətli, həm də risksiz olur.",
      },
    ],
  },
  {
    id: "crm-vs-erp",
    slug: "crm-yoxsa-erp",
    title: "CRM yoxsa ERP? Şirkətiniz üçün düzgün sistemi necə seçmək olar",
    excerpt:
      "İki termin tez-tez qarışdırılır, lakin fərqli problemləri həll edir. Hansı sistemlə başlamalı, nə vaxt hər ikisinə ehtiyac yaranır və fərdi həll nə zaman sərfəlidir?",
    metaDescription:
      "CRM və ERP arasındakı fərq nədir? Şirkətiniz üçün hansı sistemin lazım olduğunu, nədən başlamalı olduğunuzu və fərdi həllin üstünlüklərini öyrənin.",
    tags: ["CRM", "ERP", "Avtomatlaşdırma"],
    body: [
      {
        type: "p",
        text: "Şirkət böyüdükcə Excel cədvəlləri və mesajlaşma qrupları idarəetmə üçün kifayət etmir. Bu mərhələdə adətən iki abbreviatura gündəmə gəlir: CRM və ERP. Hər ikisi biznesi avtomatlaşdırır, lakin fərqli suallara cavab verir.",
      },
      { type: "h2", text: "CRM: müştəri ilə bağlı hər şey" },
      {
        type: "p",
        text: "CRM (Customer Relationship Management) satış və marketinq proseslərinə fokuslanır: müraciətlərin qəbulu, satış hunisi, müştəri ilə ünsiyyət tarixçəsi, tapşırıqlar və satış hesabatları. Əsas məqsəd — daha çox satış etmək və müştərini itirməmək.",
      },
      { type: "h2", text: "ERP: şirkətin daxili mexanizmi" },
      {
        type: "p",
        text: "ERP (Enterprise Resource Planning) isə şirkətin resurslarını idarə edir: anbar, satınalma, istehsal, maliyyə, insan resursları. Əsas məqsəd — xərcləri azaltmaq, prosesləri şəffaflaşdırmaq və vahid məlumat mənbəyi yaratmaq.",
      },
      {
        type: "ul",
        items: [
          "Əsas probleminiz satışdırsa — CRM ilə başlayın",
          "Əsas probleminiz anbar, xərclər və hesabatlardırsa — ERP ilə başlayın",
          "Hər ikisi kritikdirsə — vahid platformanı mərhələlərlə qurun",
        ],
      },
      { type: "h2", text: "Hazır sistem yoxsa fərdi həll?" },
      {
        type: "p",
        text: "Hazır sistemlər sürətli start verir, lakin istifadəçi sayı artdıqca abunə xərcləri yüksəlir, proseslərinizi isə sistemə uyğunlaşdırmalı olursunuz. Fərdi həll ilkin mərhələdə daha çox investisiya tələb edir, lakin tam olaraq sizə məxsus olur və rəqabət üstünlüyünə çevrilir.",
      },
      {
        type: "callout",
        title: "Qısa qayda",
        text: "Prosesləriniz standartdırsa və komanda kiçikdirsə, hazır həll ilə başlayın. Unikal iş axınlarınız, çoxlu inteqrasiyanız və 30-dan çox istifadəçiniz varsa, fərdi sistem uzunmüddətli perspektivdə daha sərfəlidir.",
      },
      { type: "h2", text: "Uğurlu tətbiq üçün üç addım" },
      {
        type: "ol",
        items: [
          "Mövcud prosesləri sənədləşdirin və əsas problemləri prioritetləşdirin",
          "Ən çox dəyər verən moduldan başlayın və ilk nəticəni tez görün",
          "Komandanı erkən mərhələdən cəlb edin və təlimə vaxt ayırın",
        ],
      },
    ],
  },
  {
    id: "react-native-vs-flutter",
    slug: "react-native-yoxsa-flutter",
    title: "React Native yoxsa Flutter: 2026-cı ildə hansını seçməli?",
    excerpt:
      "Hər iki texnologiya yetkinləşib və möhtəşəm tətbiqlər yaratmağa imkan verir. Seçim komandanızdan, məhsulunuzdan və uzunmüddətli planlarınızdan asılıdır.",
    metaDescription:
      "React Native və Flutter müqayisəsi 2026: performans, inkişaf sürəti, ekosistem və xərclər. Mobil tətbiqiniz üçün düzgün texnologiyanı seçin.",
    tags: ["Mobil", "React Native", "Flutter"],
    body: [
      {
        type: "p",
        text: "Cross-platform inkişaf artıq kompromis deyil. Bu gün dünyanın ən populyar tətbiqlərinin bir çoxu React Native və ya Flutter ilə yaradılıb. Bəs sizin layihəniz üçün hansı daha uyğundur?",
      },
      { type: "h2", text: "React Native: veb ekosisteminin gücü" },
      {
        type: "p",
        text: "React Native JavaScript və TypeScript üzərində qurulub və React ilə işləyən komandalar üçün təbii seçimdir. Yeni arxitektura sayəsində performans native səviyyəyə çox yaxınlaşıb, Expo isə inkişaf, test və yayım prosesini xeyli sadələşdirir. Əgər sizin artıq React əsaslı veb saytınız varsa, kodun və biliklərin bir hissəsini təkrar istifadə etmək mümkündür.",
      },
      { type: "h2", text: "Flutter: piksel-dəqiq interfeys" },
      {
        type: "p",
        text: "Flutter Dart dilində yazılır və interfeysi öz render mühərriki ilə çəkir. Bu, mürəkkəb animasiyalar və xüsusi dizayn üçün tam nəzarət verir və bütün cihazlarda eyni görünüşü təmin edir. Flutter həmçinin veb və masaüstü platformalarına genişlənmək üçün güclü seçimdir.",
      },
      {
        type: "ul",
        items: [
          "Komandanız React bilirsə — React Native",
          "İnterfeys çox fərdi və animasiyalıdırsa — Flutter",
          "Veb ilə kod paylaşımı vacibdirsə — React Native",
          "Mobil, veb və masaüstü üçün vahid UI lazımdırsa — Flutter",
        ],
      },
      {
        type: "callout",
        title: "Bizim yanaşmamız",
        text: "Envo-da texnologiyanı əvvəlcədən seçmirik: qərarı məhsulun tələblərinə, komandanızın təcrübəsinə və gələcək planlarınıza əsasən veririk.",
      },
      { type: "h2", text: "Native nə vaxt lazımdır?" },
      {
        type: "p",
        text: "Ağır 3D qrafika, AR, mürəkkəb audio emalı və ya platformanın ən yeni funksiyalarına dərhal çıxış tələb edən tətbiqlər üçün Swift və Kotlin hələ də ən yaxşı seçimdir. Praktikada isə çox vaxt hibrid yanaşma tətbiq olunur: əsas tətbiq cross-platform, kritik modullar isə native yazılır.",
      },
    ],
  },
  {
    id: "core-web-vitals",
    slug: "core-web-vitals-suretli-sayt",
    title: "Core Web Vitals: sürətli sayt niyə daha çox satır?",
    excerpt:
      "Google saytınızın sürətini reytinq amili kimi qiymətləndirir, istifadəçilər isə yavaş saytı saniyələr içində tərk edir. LCP, INP və CLS-i necə yaxşılaşdırmaq olar?",
    metaDescription:
      "Core Web Vitals nədir və saytın sürəti satışlara necə təsir edir? LCP, INP və CLS göstəricilərini yaxşılaşdırmaq üçün praktik addımlar.",
    tags: ["SEO", "Performans", "Veb sayt"],
    body: [
      {
        type: "p",
        text: "Ziyarətçilərin əhəmiyyətli hissəsi gec açılan mobil saytı gözləmədən tərk edir. Google isə Core Web Vitals göstəricilərini axtarış nəticələrində sıralama amillərindən biri kimi nəzərə alır. Başqa sözlə, yavaş sayt həm müştəri, həm də görünürlük itirir.",
      },
      { type: "h2", text: "Üç əsas göstərici" },
      {
        type: "ul",
        items: [
          "LCP (Largest Contentful Paint) — əsas məzmunun görünmə sürəti. Hədəf: 2.5 saniyədən az",
          "INP (Interaction to Next Paint) — klik və toxunuşlara reaksiya. Hədəf: 200 ms-dən az",
          "CLS (Cumulative Layout Shift) — səhifə elementlərinin gözlənilməz sürüşməsi. Hədəf: 0.1-dən az",
        ],
      },
      { type: "h2", text: "LCP-ni necə yaxşılaşdırmaq olar?" },
      {
        type: "p",
        text: "Əsas şəkilləri müasir formatlarda (AVIF, WebP) və düzgün ölçüdə təqdim edin, ilk ekrandakı şəkli prioritetlə yükləyin, şriftləri optimallaşdırın və serverdə əvvəlcədən render edilmiş HTML istifadə edin. Next.js kimi müasir freymvorklar bunların çoxunu avtomatik edir.",
      },
      { type: "h2", text: "INP: interaktivliyin yeni ölçüsü" },
      {
        type: "p",
        text: "Ağır JavaScript paketləri və üçüncü tərəf skriptləri INP-nin əsas düşmənləridir. Lazım olmayan kodu silin, komponentləri tələb olunduqda yükləyin və analitika, çat vidjetləri kimi skriptləri əsas məzmundan sonra işə salın.",
      },
      {
        type: "callout",
        title: "Praktik məsləhət",
        text: "Optimallaşdırmaya ölçməklə başlayın: dəyişikliklərdən əvvəl və sonra real istifadəçi məlumatlarını (Chrome UX Report, analitika) müqayisə edin ki, təsiri təxminlə deyil, rəqəmlə görəsiniz.",
      },
      { type: "h2", text: "CLS: stabil səhifə, rahat istifadəçi" },
      {
        type: "p",
        text: "Şəkillər və reklam blokları üçün ölçüləri əvvəlcədən təyin edin, şriftlərin yüklənməsi zamanı mətnin sürüşməsinin qarşısını alın və məzmunu mövcud elementlərin üstünə dinamik əlavə etməyin. Kiçik görünən bu detallar istifadəçi təcrübəsini kökündən dəyişir.",
      },
      {
        type: "quote",
        text: "Performans dizaynın bir hissəsidir. Ən gözəl interfeys belə, gec açılırsa, heç kim onu görməyəcək.",
      },
    ],
  },
  {
    id: "digital-transformation-roadmap",
    slug: "reqemsal-transformasiya-yol-xeritesi",
    title: "Rəqəmsal transformasiya: KOB-lar üçün 5 addımlıq yol xəritəsi",
    excerpt:
      "Rəqəmsal transformasiya yalnız iri korporasiyalar üçün deyil. Kiçik və orta bizneslər məhdud büdcə ilə də böyük nəticələr əldə edə bilər — əgər düzgün ardıcıllıqla hərəkət etsələr.",
    metaDescription:
      "Kiçik və orta bizneslər üçün rəqəmsal transformasiya yol xəritəsi: audit, prioritetlər, sürətli qələbələr, avtomatlaşdırma və məlumata əsaslanan idarəetmə.",
    tags: ["Strategiya", "KOB", "Rəqəmsallaşma"],
    body: [
      {
        type: "p",
        text: "Rəqəmsal transformasiya dedikdə çoxları bahalı sistemləri və uzun layihələri təsəvvür edir. Əslində bu, texnologiyadan çox düşüncə tərzi ilə bağlıdır: biznes proseslərinə müştəri və məlumat prizmasından baxmaq. Kiçik və orta bizneslər üçün yaxşı xəbər odur ki, onlar daha çevikdir və dəyişikliyi daha sürətlə tətbiq edə bilirlər.",
      },
      { type: "h2", text: "1. Mövcud vəziyyətin auditi" },
      {
        type: "p",
        text: "Müştərilərinizin sizinlə hansı kanallarda əlaqə saxladığını, hansı proseslərin ən çox vaxt apardığını və məlumatların harada saxlandığını müəyyən edin. Ən çox vaxt itkisi olan yerlər transformasiyanın başlanğıc nöqtəsidir.",
      },
      { type: "h2", text: "2. Prioritetlərin müəyyən edilməsi" },
      {
        type: "p",
        text: "Hər şeyi eyni vaxtda dəyişməyə çalışmayın. Təsir və icra çətinliyi matrisindən istifadə edərək ən böyük dəyəri ən az səylə verən 2–3 təşəbbüs seçin.",
      },
      { type: "h2", text: "3. Sürətli qələbələr" },
      {
        type: "ul",
        items: [
          "Onlayn qeydiyyat və ya sifariş forması",
          "Müraciətlərin vahid CRM-də toplanması",
          "Tez-tez verilən suallar üçün AI asistent",
          "Avtomatik hesab-faktura və xatırlatmalar",
        ],
      },
      { type: "h2", text: "4. Proseslərin avtomatlaşdırılması" },
      {
        type: "p",
        text: "İlk nəticələrdən sonra daha dərin avtomatlaşdırmaya keçin: anbar uçotu, maliyyə hesabatları, sistemlər arası inteqrasiyalar. Burada məqsəd əməkdaşları təkrarlanan işlərdən azad edib, onları müştəriyə və inkişafa yönəltməkdir.",
      },
      { type: "h2", text: "5. Məlumata əsaslanan idarəetmə" },
      {
        type: "p",
        text: "Bütün sistemlər birləşdikdən sonra rəhbərlik üçün real vaxt rejimində KPI panelləri qurun. Qərarlar intuisiyaya deyil, rəqəmlərə əsaslananda biznes daha proqnozlaşdırıla bilən və davamlı olur.",
      },
      {
        type: "callout",
        title: "Başlamaq üçün",
        text: "Envo ilə ilkin söhbətdə biznesiniz üçün ilk prioritet addımları birlikdə müəyyən edə bilərik. Müraciət formasından bizə yazın.",
      },
    ],
  },
];
