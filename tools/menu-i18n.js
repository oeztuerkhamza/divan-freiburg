/* Die Speisekarte gibt es in allen 15 Sprachen des Portals; die übrigen SEO-Seiten nur auf Deutsch und Englisch.
   Hier stehen für die 13 weiteren Sprachen die Texte rund um die Karte (Seitentitel, Knöpfe, Fußzeile, Allergene).
   Gerichte und Rubriken kommen übersetzt aus dem Portal (tools/menu.<lang>.json). Nicht genannte Schlüssel
   fallen auf Englisch zurück. Reihenfolge = Sprachwahl auf der Seite. */

const MENU_LANGS = ['de', 'en', 'tr', 'fr', 'es', 'it', 'el', 'ru', 'ar', 'fa', 'ku', 'ur', 'hi', 'ko', 'zh'];
const NATIVE = { de: 'Deutsch', en: 'English', tr: 'Türkçe', fr: 'Français', es: 'Español', it: 'Italiano', el: 'Ελληνικά', ru: 'Русский', ar: 'العربية', fa: 'فارسی', ku: 'Kurdî', ur: 'اردو', hi: 'हिन्दी', ko: '한국어', zh: '中文' };
const RTL = { ar: true, fa: true, ur: true };
const ARABIC = 'Noto+Naskh+Arabic:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;500;600';
/* gleiche Schriften wie auf der Startseite (script.js) */
const FONTS = {
  ar: ARABIC, fa: ARABIC, ur: ARABIC,
  hi: 'Noto+Serif+Devanagari:wght@500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600',
  ko: 'Noto+Serif+KR:wght@500;600;700&family=Noto+Sans+KR:wght@400;500;600',
  zh: 'Noto+Serif+SC:wght@500;600;700&family=Noto+Sans+SC:wght@400;500;600',
  el: 'Noto+Serif:wght@500;600;700'
};

/* Reihenfolge: gluten, krebstiere, eier, fisch, erdnuesse, soja, milch, schalenfruechte, sellerie, senf, sesam, sulfite, lupinen, weichtiere */
const ALG_KEYS = ['gluten', 'krebstiere', 'eier', 'fisch', 'erdnuesse', 'soja', 'milch', 'schalenfruechte', 'sellerie', 'senf', 'sesam', 'sulfite', 'lupinen', 'weichtiere'];
const ALG = {
  tr: ['gluten', 'kabuklular', 'yumurta', 'balık', 'yer fıstığı', 'soya', 'süt', 'sert kabuklu yemişler', 'kereviz', 'hardal', 'susam', 'sülfitler', 'acı bakla', 'yumuşakçalar'],
  fr: ['gluten', 'crustacés', 'œufs', 'poisson', 'arachides', 'soja', 'lait', 'fruits à coque', 'céleri', 'moutarde', 'sésame', 'sulfites', 'lupin', 'mollusques'],
  es: ['gluten', 'crustáceos', 'huevo', 'pescado', 'cacahuetes', 'soja', 'leche', 'frutos de cáscara', 'apio', 'mostaza', 'sésamo', 'sulfitos', 'altramuces', 'moluscos'],
  it: ['glutine', 'crostacei', 'uova', 'pesce', 'arachidi', 'soia', 'latte', 'frutta a guscio', 'sedano', 'senape', 'sesamo', 'solfiti', 'lupini', 'molluschi'],
  el: ['γλουτένη', 'καρκινοειδή', 'αυγά', 'ψάρι', 'αράπικα φιστίκια', 'σόγια', 'γάλα', 'καρποί με κέλυφος', 'σέλινο', 'μουστάρδα', 'σουσάμι', 'θειώδη', 'λούπινο', 'μαλάκια'],
  ru: ['глютен', 'ракообразные', 'яйца', 'рыба', 'арахис', 'соя', 'молоко', 'орехи', 'сельдерей', 'горчица', 'кунжут', 'сульфиты', 'люпин', 'моллюски'],
  ar: ['الغلوتين', 'القشريات', 'البيض', 'السمك', 'الفول السوداني', 'الصويا', 'الحليب', 'المكسرات', 'الكرفس', 'الخردل', 'السمسم', 'الكبريتيت', 'الترمس', 'الرخويات'],
  fa: ['گلوتن', 'سخت‌پوستان', 'تخم‌مرغ', 'ماهی', 'بادام‌زمینی', 'سویا', 'شیر', 'مغزها', 'کرفس', 'خردل', 'کنجد', 'سولفیت‌ها', 'لوپن', 'نرم‌تنان'],
  ku: ['gluten', 'qalikdar', 'hêk', 'masî', 'fistiqê erdê', 'soya', 'şîr', 'gûz û bindeq', 'kerefs', 'xerdel', 'kuncî', 'sulfît', 'lupîn', 'nermik'],
  ur: ['گلوٹن', 'کرسٹیشینز', 'انڈے', 'مچھلی', 'مونگ پھلی', 'سویا', 'دودھ', 'خشک میوے', 'اجوائن', 'رائی', 'تل', 'سلفائٹس', 'لیوپن', 'گھونگھے اور سیپیاں'],
  hi: ['ग्लूटेन', 'क्रस्टेशियन', 'अंडे', 'मछली', 'मूंगफली', 'सोया', 'दूध', 'मेवे', 'अजवाइन', 'सरसों', 'तिल', 'सल्फाइट', 'ल्यूपिन', 'मोलस्क'],
  ko: ['글루텐', '갑각류', '달걀', '생선', '땅콩', '대두', '우유', '견과류', '셀러리', '겨자', '참깨', '아황산염', '루핀', '연체동물'],
  zh: ['麸质', '甲壳类', '蛋', '鱼', '花生', '大豆', '奶', '坚果', '芹菜', '芥末', '芝麻', '亚硫酸盐', '羽扇豆', '软体动物']
};

/* UI-Texte je Sprache (Schlüssel wie T in seo-content.js) und der Seiteninhalt der Speisekarte */
const UI = {
  tr: {
    t: { locale: 'tr_TR', skip: 'İçeriğe geç', navHome: 'Ana sayfa', navLunch: 'Öğle yemeği', navMenu: 'Menü', navFaq: 'SSS',
      reserve: 'Masa ayırt', call: 'Ara: 0761 2927151', routeBtn: 'Yol tarifi', menuJump: 'Bölümler', menuContains: 'İçerir',
      menuVegan: 'vegan', menuVeggie: 'vejetaryen', ctaTitle: 'Masa ayırtın ya da eve sipariş verin',
      ctaText: 'Bizi arayın ya da yemeklerimizi eve getirtin (teslimat bölgesini ilgili uygulamada kontrol edin).',
      orderLead: 'Online sipariş:', footerHours: 'Her gün 11:30–23:30 arası açığız', made: 'Web sitesi ve dijital menü:',
      menuAllergenNote: 'Alerjenler restoranın beyanına göredir, garanti verilmez. Bir bilginin olmaması yemeğin o maddeyi içermediği anlamına gelmez. Alerjiniz varsa lütfen servise sorun.',
      menuQr: '15 dilde dijital menü', menuAsOf: 'Menü tarihi', menuPriceNote: 'Tüm fiyatlar Euro cinsindendir, KDV dahildir.', langLabel: 'Dil' },
    c: { title: 'Menü Divan Ocakbaşı Freiburg: Izgara, Meze, Pide ve Öğle Menüsü',
      desc: 'Freiburg’daki Divan Ocakbaşı’nın fiyatlı tam menüsü: ızgaralar, mezeler, pide, börek, 10,90 € öğle menüsü, tatlılar ve içecekler.',
      eyebrow: 'Menü', h1: '<em>Menümüz</em>',
      lead: 'Izgaradan, taş fırından ve saç tavadan: Divan’ın tüm yemek ve içecekleri fiyatlarıyla. 11:30–16:00 arası ayrıca yemek başına 10,90 € öğle menüsü var.' }
  },
  fr: {
    t: { locale: 'fr_FR', skip: 'Aller au contenu', navHome: 'Accueil', navLunch: 'Déjeuner', navMenu: 'Carte', navFaq: 'FAQ',
      reserve: 'Réserver une table', call: 'Appeler : 0761 2927151', routeBtn: 'Itinéraire', menuJump: 'Rubriques', menuContains: 'Contient',
      menuVegan: 'végan', menuVeggie: 'végétarien', ctaTitle: 'Réserver une table ou commander à domicile',
      ctaText: 'Appelez-nous – ou faites-vous livrer nos plats (vérifiez la zone de livraison dans l’application).',
      orderLead: 'Commander en ligne :', footerHours: 'Ouvert tous les jours de 11h30 à 23h30', made: 'Site web et carte numérique :',
      menuAllergenNote: 'Allergènes selon les indications du restaurant, sans garantie. L’absence d’indication ne signifie pas que le plat en est exempt. En cas d’allergie, demandez au personnel.',
      menuQr: 'Carte numérique en 15 langues', menuAsOf: 'Carte du', menuPriceNote: 'Tous les prix en euros, TVA comprise.', langLabel: 'Langue' },
    c: { title: 'Carte Divan Ocakbaşı Fribourg : grillades, mezze, pide et menu du midi',
      desc: 'La carte complète du Divan Ocakbaşı à Fribourg avec les prix : grillades, mezze, pide, börek, menu du midi à 10,90 €, desserts et boissons.',
      eyebrow: 'Carte', h1: 'Notre <em>carte</em>',
      lead: 'Du grill, du four à pierre et de la poêle saç : tous les plats et boissons du Divan avec leurs prix. De 11h30 à 16h, il y a aussi le menu du midi à 10,90 € le plat.' }
  },
  es: {
    t: { locale: 'es_ES', skip: 'Ir al contenido', navHome: 'Inicio', navLunch: 'Almuerzo', navMenu: 'Carta', navFaq: 'Preguntas',
      reserve: 'Reservar mesa', call: 'Llamar: 0761 2927151', routeBtn: 'Cómo llegar', menuJump: 'Secciones', menuContains: 'Contiene',
      menuVegan: 'vegano', menuVeggie: 'vegetariano', ctaTitle: 'Reserve una mesa o pida a domicilio',
      ctaText: 'Llámenos o pida nuestros platos a domicilio (compruebe la zona de entrega en la app).',
      orderLead: 'Pedir online:', footerHours: 'Abierto todos los días de 11:30 a 23:30', made: 'Web y carta digital:',
      menuAllergenNote: 'Alérgenos según la información del restaurante, sin garantía. Que falte un dato no significa que el plato no los contenga. Si tiene alergias, pregunte al personal.',
      menuQr: 'Carta digital en 15 idiomas', menuAsOf: 'Carta del', menuPriceNote: 'Todos los precios en euros, IVA incluido.', langLabel: 'Idioma' },
    c: { title: 'Carta Divan Ocakbaşı Friburgo: parrilla, meze, pide y menú del mediodía',
      desc: 'La carta completa del Divan Ocakbaşı en Friburgo con precios: parrilla, meze, pide, börek, menú del mediodía a 10,90 €, postres y bebidas.',
      eyebrow: 'Carta', h1: 'Nuestra <em>carta</em>',
      lead: 'De la parrilla, del horno de piedra y de la sartén saç: todos los platos y bebidas del Divan con precios. De 11:30 a 16:00 también hay menú del mediodía a 10,90 € por plato.' }
  },
  it: {
    t: { locale: 'it_IT', skip: 'Vai al contenuto', navHome: 'Home', navLunch: 'Pranzo', navMenu: 'Menù', navFaq: 'FAQ',
      reserve: 'Prenota un tavolo', call: 'Chiama: 0761 2927151', routeBtn: 'Indicazioni', menuJump: 'Sezioni', menuContains: 'Contiene',
      menuVegan: 'vegano', menuVeggie: 'vegetariano', ctaTitle: 'Prenota un tavolo o ordina a domicilio',
      ctaText: 'Chiamaci – oppure fatti consegnare i nostri piatti (controlla la zona di consegna nell’app).',
      orderLead: 'Ordina online:', footerHours: 'Aperto tutti i giorni dalle 11:30 alle 23:30', made: 'Sito web e menù digitale:',
      menuAllergenNote: 'Allergeni secondo le indicazioni del ristorante, senza garanzia. L’assenza di un’indicazione non significa che il piatto ne sia privo. In caso di allergie chiedi al personale.',
      menuQr: 'Menù digitale in 15 lingue', menuAsOf: 'Menù aggiornato al', menuPriceNote: 'Tutti i prezzi in euro, IVA inclusa.', langLabel: 'Lingua' },
    c: { title: 'Menù Divan Ocakbaşı Friburgo: griglia, meze, pide e menù pranzo',
      desc: 'Il menù completo del Divan Ocakbaşı a Friburgo con i prezzi: grigliate, meze, pide, börek, menù pranzo a 10,90 €, dolci e bevande.',
      eyebrow: 'Menù', h1: 'Il nostro <em>menù</em>',
      lead: 'Dalla griglia, dal forno a pietra e dalla padella saç: tutti i piatti e le bevande del Divan con i prezzi. Dalle 11:30 alle 16:00 c’è anche il menù pranzo a 10,90 € a piatto.' }
  },
  el: {
    t: { locale: 'el_GR', skip: 'Μετάβαση στο περιεχόμενο', navHome: 'Αρχική', navLunch: 'Μεσημεριανό', navMenu: 'Μενού', navFaq: 'Ερωτήσεις',
      reserve: 'Κράτηση τραπεζιού', call: 'Κλήση: 0761 2927151', routeBtn: 'Οδηγίες', menuJump: 'Ενότητες', menuContains: 'Περιέχει',
      menuVegan: 'vegan', menuVeggie: 'χορτοφαγικό', ctaTitle: 'Κλείστε τραπέζι ή παραγγείλτε στο σπίτι',
      ctaText: 'Τηλεφωνήστε μας – ή παραγγείλτε τα πιάτα μας με delivery (ελέγξτε την περιοχή παράδοσης στην εφαρμογή).',
      orderLead: 'Online παραγγελία:', footerHours: 'Ανοιχτά καθημερινά 11:30–23:30', made: 'Ιστότοπος και ψηφιακό μενού:',
      menuAllergenNote: 'Αλλεργιογόνα σύμφωνα με το εστιατόριο, χωρίς εγγύηση. Αν λείπει μια ένδειξη, δεν σημαίνει ότι το πιάτο δεν το περιέχει. Αν έχετε αλλεργίες, ρωτήστε το προσωπικό.',
      menuQr: 'Ψηφιακό μενού σε 15 γλώσσες', menuAsOf: 'Μενού της', menuPriceNote: 'Όλες οι τιμές σε ευρώ, με ΦΠΑ.', langLabel: 'Γλώσσα' },
    c: { title: 'Μενού Divan Ocakbaşı Φράιμπουργκ: ψητά, μεζέδες, πιντέ και μεσημεριανό',
      desc: 'Το πλήρες μενού του Divan Ocakbaşı στο Φράιμπουργκ με τιμές: ψητά, μεζέδες, πιντέ, μπορέκ, μεσημεριανό μενού 10,90 €, γλυκά και ποτά.',
      eyebrow: 'Μενού', h1: 'Το <em>μενού</em> μας',
      lead: 'Από την ψησταριά, τον πέτρινο φούρνο και το τηγάνι σατς: όλα τα πιάτα και τα ποτά του Divan με τιμές. Από 11:30 έως 16:00 υπάρχει επίσης μεσημεριανό μενού στα 10,90 € το πιάτο.' }
  },
  ru: {
    t: { locale: 'ru_RU', skip: 'Перейти к содержанию', navHome: 'Главная', navLunch: 'Обед', navMenu: 'Меню', navFaq: 'Вопросы',
      reserve: 'Забронировать стол', call: 'Позвонить: 0761 2927151', routeBtn: 'Маршрут', menuJump: 'Разделы', menuContains: 'Содержит',
      menuVegan: 'веган', menuVeggie: 'вегетарианское', ctaTitle: 'Забронируйте стол или закажите доставку',
      ctaText: 'Позвоните нам – или закажите наши блюда с доставкой (зону доставки проверьте в приложении).',
      orderLead: 'Заказать онлайн:', footerHours: 'Открыто ежедневно с 11:30 до 23:30', made: 'Сайт и цифровое меню:',
      menuAllergenNote: 'Аллергены по данным ресторана, без гарантии. Отсутствие отметки не означает, что блюдо их не содержит. При аллергии спросите персонал.',
      menuQr: 'Цифровое меню на 15 языках', menuAsOf: 'Меню от', menuPriceNote: 'Все цены в евро, включая НДС.', langLabel: 'Язык' },
    c: { title: 'Меню Divan Ocakbaşı Фрайбург: гриль, мезе, пиде и обеденное меню',
      desc: 'Полное меню Divan Ocakbaşı во Фрайбурге с ценами: гриль, мезе, пиде, бёрек, обеденное меню за 10,90 €, десерты и напитки.',
      eyebrow: 'Меню', h1: 'Наше <em>меню</em>',
      lead: 'С гриля, из каменной печи и со сковороды садж: все блюда и напитки Divan с ценами. С 11:30 до 16:00 также действует обеденное меню – 10,90 € за блюдо.' }
  },
  ar: {
    t: { locale: 'ar', skip: 'انتقل إلى المحتوى', navHome: 'الرئيسية', navLunch: 'الغداء', navMenu: 'قائمة الطعام', navFaq: 'الأسئلة',
      reserve: 'احجز طاولة', call: 'اتصل: 0761 2927151', routeBtn: 'الاتجاهات', menuJump: 'الأقسام', menuContains: 'يحتوي على',
      menuVegan: 'نباتي صرف', menuVeggie: 'نباتي', ctaTitle: 'احجز طاولة أو اطلب إلى منزلك',
      ctaText: 'اتصل بنا – أو اطلب أطباقنا مع التوصيل (تحقّق من منطقة التوصيل في التطبيق).',
      orderLead: 'اطلب عبر الإنترنت:', footerHours: 'مفتوح يومياً من 11:30 حتى 23:30', made: 'الموقع وقائمة الطعام الرقمية:',
      menuAllergenNote: 'مسببات الحساسية وفق بيانات المطعم ودون ضمان. عدم ذكرها لا يعني خلوّ الطبق منها. إذا كانت لديك حساسية فاسأل فريق الخدمة.',
      menuQr: 'قائمة رقمية بـ 15 لغة', menuAsOf: 'تاريخ القائمة', menuPriceNote: 'جميع الأسعار باليورو وتشمل ضريبة القيمة المضافة.', langLabel: 'اللغة' },
    c: { title: 'قائمة طعام ديفان أوجاق باشي فرايبورغ: مشاوي ومازة وبيدا وقائمة الغداء',
      desc: 'قائمة طعام ديفان أوجاق باشي الكاملة في فرايبورغ مع الأسعار: مشاوي، مازة، بيدا، بوريك، قائمة غداء بـ 10,90 €، حلويات ومشروبات.',
      eyebrow: 'قائمة الطعام', h1: '<em>قائمة طعامنا</em>',
      lead: 'من الشواية والفرن الحجري ومقلاة الصاج: جميع أطباق ومشروبات ديفان مع الأسعار. ومن 11:30 حتى 16:00 تتوفر أيضاً قائمة الغداء بسعر 10,90 € للطبق.' }
  },
  fa: {
    t: { locale: 'fa_IR', skip: 'رفتن به محتوا', navHome: 'صفحهٔ اصلی', navLunch: 'ناهار', navMenu: 'منو', navFaq: 'پرسش‌ها',
      reserve: 'رزرو میز', call: 'تماس: 0761 2927151', routeBtn: 'مسیریابی', menuJump: 'بخش‌ها', menuContains: 'حاوی',
      menuVegan: 'وگان', menuVeggie: 'گیاهی', ctaTitle: 'میز رزرو کنید یا به خانه سفارش دهید',
      ctaText: 'با ما تماس بگیرید – یا غذاهای ما را با پیک سفارش دهید (منطقهٔ ارسال را در اپلیکیشن ببینید).',
      orderLead: 'سفارش آنلاین:', footerHours: 'هر روز از ۱۱:۳۰ تا ۲۳:۳۰ باز است', made: 'وب‌سایت و منوی دیجیتال:',
      menuAllergenNote: 'آلرژن‌ها طبق اطلاعات رستوران و بدون ضمانت. نبودِ یک مورد به این معنا نیست که غذا فاقد آن است. اگر آلرژی دارید از کارکنان بپرسید.',
      menuQr: 'منوی دیجیتال به ۱۵ زبان', menuAsOf: 'تاریخ منو', menuPriceNote: 'همهٔ قیمت‌ها به یورو و با مالیات بر ارزش افزوده.', langLabel: 'زبان' },
    c: { title: 'منوی دیوان اوجاق‌باشی فرایبورگ: کباب، مزه، پیده و منوی ناهار',
      desc: 'منوی کامل دیوان اوجاق‌باشی در فرایبورگ با قیمت: کباب، مزه، پیده، بورک، منوی ناهار ۱۰٫۹۰ €، دسر و نوشیدنی.',
      eyebrow: 'منو', h1: '<em>منوی</em> ما',
      lead: 'از منقل، تنور سنگی و تابهٔ ساج: همهٔ غذاها و نوشیدنی‌های دیوان با قیمت. از ۱۱:۳۰ تا ۱۶:۰۰ منوی ناهار هم با قیمت ۱۰٫۹۰ € برای هر غذا هست.' }
  },
  ku: {
    t: { locale: 'ku_TR', skip: 'Here naverokê', navHome: 'Destpêk', navLunch: 'Firavîn', navMenu: 'Menû', navFaq: 'Pirs',
      reserve: 'Masê veqetîne', call: 'Bigere: 0761 2927151', routeBtn: 'Rê', menuJump: 'Beş', menuContains: 'Tê de heye',
      menuVegan: 'vegan', menuVeggie: 'vejetaryen', ctaTitle: 'Masê veqetînin an jî bo malê siparîş bidin',
      ctaText: 'Telefonî me bikin – an jî xwarinên me bi gihandinê bixwazin (herêma gihandinê di sepanê de kontrol bikin).',
      orderLead: 'Siparîşa online:', footerHours: 'Her roj ji 11:30 heta 23:30 vekirî ye', made: 'Malper û menûya dîjîtal:',
      menuAllergenNote: 'Alerjen li gorî agahiyên xwaringehê ne, bê garantî. Ger agahiyek tune be, ev nayê wê wateyê ku xwarin bê wî ye. Ger alerjiya we hebe, ji karmendan bipirsin.',
      menuQr: 'Menûya dîjîtal bi 15 zimanan', menuAsOf: 'Dîroka menûyê', menuPriceNote: 'Hemû biha bi euro ne, bi bacê.', langLabel: 'Ziman' },
    c: { title: 'Menûya Divan Ocakbaşı Freiburg: Izgara, Meze, Pide û Menûya Firavînê',
      desc: 'Menûya temam a Divan Ocakbaşı li Freiburgê bi biha: izgara, meze, pide, börek, menûya firavînê 10,90 €, şîranî û vexwarin.',
      eyebrow: 'Menû', h1: '<em>Menûya</em> me',
      lead: 'Ji izgarayê, ji tenûra kevirî û ji tawa saçê: hemû xwarin û vexwarinên Divanê bi biha. Ji 11:30 heta 16:00 menûya firavînê jî heye, her xwarin 10,90 €.' }
  },
  ur: {
    t: { locale: 'ur_PK', skip: 'مواد پر جائیں', navHome: 'ہوم', navLunch: 'دوپہر کا کھانا', navMenu: 'مینو', navFaq: 'سوالات',
      reserve: 'میز بک کریں', call: 'کال کریں: 0761 2927151', routeBtn: 'راستہ', menuJump: 'حصے', menuContains: 'شامل ہے',
      menuVegan: 'ویگن', menuVeggie: 'سبزی خور', ctaTitle: 'میز بک کریں یا گھر پر آرڈر کریں',
      ctaText: 'ہمیں کال کریں – یا ہمارے کھانے ڈیلیوری سے منگوائیں (ڈیلیوری کا علاقہ ایپ میں دیکھیں)۔',
      orderLead: 'آن لائن آرڈر:', footerHours: 'روزانہ 11:30 سے 23:30 تک کھلا ہے', made: 'ویب سائٹ اور ڈیجیٹل مینو:',
      menuAllergenNote: 'الرجی کے اجزا ریسٹورنٹ کی معلومات کے مطابق ہیں، بغیر ضمانت۔ کسی معلومات کا نہ ہونا یہ مطلب نہیں کہ کھانا اس سے پاک ہے۔ الرجی ہو تو عملے سے پوچھیں۔',
      menuQr: '15 زبانوں میں ڈیجیٹل مینو', menuAsOf: 'مینو کی تاریخ', menuPriceNote: 'تمام قیمتیں یورو میں، ٹیکس سمیت۔', langLabel: 'زبان' },
    c: { title: 'دیوان اوجاق باشی فرائبرگ کا مینو: گرل، میزے، پیدے اور دوپہر کا مینو',
      desc: 'فرائبرگ میں دیوان اوجاق باشی کا مکمل مینو قیمتوں کے ساتھ: گرل، میزے، پیدے، بورک، 10,90 € کا دوپہر کا مینو، میٹھے اور مشروبات۔',
      eyebrow: 'مینو', h1: 'ہمارا <em>مینو</em>',
      lead: 'گرل، پتھر کے تندور اور ساچ پین سے: دیوان کے تمام کھانے اور مشروبات قیمتوں کے ساتھ۔ 11:30 سے 16:00 تک دوپہر کا مینو بھی ہے، فی ڈش 10,90 €۔' }
  },
  hi: {
    t: { locale: 'hi_IN', skip: 'सामग्री पर जाएँ', navHome: 'होम', navLunch: 'दोपहर का भोजन', navMenu: 'मेन्यू', navFaq: 'सवाल',
      reserve: 'टेबल बुक करें', call: 'कॉल करें: 0761 2927151', routeBtn: 'रास्ता', menuJump: 'खंड', menuContains: 'इसमें है',
      menuVegan: 'वीगन', menuVeggie: 'शाकाहारी', ctaTitle: 'टेबल बुक करें या घर पर ऑर्डर करें',
      ctaText: 'हमें कॉल करें – या हमारे व्यंजन डिलीवरी से मँगाएँ (डिलीवरी क्षेत्र ऐप में देखें)।',
      orderLead: 'ऑनलाइन ऑर्डर:', footerHours: 'रोज़ 11:30 से 23:30 तक खुला', made: 'वेबसाइट और डिजिटल मेन्यू:',
      menuAllergenNote: 'एलर्जन रेस्टोरेंट की जानकारी के अनुसार हैं, बिना गारंटी के। किसी जानकारी का न होना यह नहीं दर्शाता कि व्यंजन उससे मुक्त है। एलर्जी हो तो स्टाफ़ से पूछें।',
      menuQr: '15 भाषाओं में डिजिटल मेन्यू', menuAsOf: 'मेन्यू की तारीख', menuPriceNote: 'सभी कीमतें यूरो में, कर सहित।', langLabel: 'भाषा' },
    c: { title: 'दिवान ओजाकबाशी फ़्राइबुर्ग का मेन्यू: ग्रिल, मेज़े, पिडे और दोपहर का मेन्यू',
      desc: 'फ़्राइबुर्ग में दिवान ओजाकबाशी का पूरा मेन्यू कीमतों के साथ: ग्रिल, मेज़े, पिडे, बोरेक, 10,90 € का दोपहर का मेन्यू, मिठाइयाँ और पेय।',
      eyebrow: 'मेन्यू', h1: 'हमारा <em>मेन्यू</em>',
      lead: 'ग्रिल, पत्थर के तंदूर और साच पैन से: दिवान के सभी व्यंजन और पेय कीमतों के साथ। 11:30 से 16:00 तक दोपहर का मेन्यू भी है, हर व्यंजन 10,90 €।' }
  },
  ko: {
    t: { locale: 'ko_KR', skip: '본문으로 건너뛰기', navHome: '홈', navLunch: '점심', navMenu: '메뉴', navFaq: '자주 묻는 질문',
      reserve: '테이블 예약', call: '전화: 0761 2927151', routeBtn: '길찾기', menuJump: '분류', menuContains: '함유',
      menuVegan: '비건', menuVeggie: '채식', ctaTitle: '테이블을 예약하거나 배달을 주문하세요',
      ctaText: '전화 주시거나 배달로 주문하세요(배달 지역은 각 앱에서 확인하세요).',
      orderLead: '온라인 주문:', footerHours: '매일 11:30–23:30 영업', made: '웹사이트 및 디지털 메뉴:',
      menuAllergenNote: '알레르기 정보는 식당이 제공한 내용이며 보증하지 않습니다. 표시가 없다고 해서 해당 성분이 없다는 뜻은 아닙니다. 알레르기가 있으면 직원에게 문의하세요.',
      menuQr: '15개 언어 디지털 메뉴', menuAsOf: '메뉴 기준일', menuPriceNote: '모든 가격은 유로이며 부가세 포함입니다.', langLabel: '언어' },
    c: { title: '디반 오작바시 프라이부르크 메뉴: 그릴, 메제, 피데, 점심 메뉴',
      desc: '프라이부르크 디반 오작바시의 전체 메뉴와 가격: 그릴 요리, 메제, 피데, 뵈렉, 10.90유로 점심 메뉴, 디저트와 음료.',
      eyebrow: '메뉴', h1: '디반 <em>메뉴</em>',
      lead: '그릴, 돌 오븐, 사치 팬에서: 디반의 모든 요리와 음료를 가격과 함께 소개합니다. 11:30부터 16:00까지는 한 접시 10.90유로의 점심 메뉴도 있습니다.' }
  },
  zh: {
    t: { locale: 'zh_CN', skip: '跳到内容', navHome: '首页', navLunch: '午餐', navMenu: '菜单', navFaq: '常见问题',
      reserve: '预订餐桌', call: '致电：0761 2927151', routeBtn: '路线', menuJump: '分类', menuContains: '含有',
      menuVegan: '纯素', menuVeggie: '素食', ctaTitle: '预订餐桌或外卖到家',
      ctaText: '欢迎致电——或通过外卖平台点餐（配送范围请在相应 App 中查看）。',
      orderLead: '在线点餐：', footerHours: '每天 11:30–23:30 营业', made: '网站与电子菜单：',
      menuAllergenNote: '过敏原信息由餐厅提供，不作保证。未标注并不代表菜品不含该成分。如有过敏，请咨询服务人员。',
      menuQr: '15 种语言电子菜单', menuAsOf: '菜单日期', menuPriceNote: '所有价格以欧元计，含增值税。', langLabel: '语言' },
    c: { title: '弗莱堡 Divan Ocakbaşı 菜单：烧烤、开胃菜、皮德饼和午餐套餐',
      desc: '弗莱堡 Divan Ocakbaşı 完整菜单及价格：烧烤、开胃菜、皮德饼、酥皮饼、10.90 欧元午餐套餐、甜点和饮品。',
      eyebrow: '菜单', h1: '我们的<em>菜单</em>',
      lead: '来自烤炉、石窑和萨奇平底锅：Divan 的全部菜品和饮品及价格。11:30 至 16:00 另有午餐套餐，每份 10.90 欧元。' }
  }
};

module.exports = { MENU_LANGS, NATIVE, RTL, FONTS, ALG_KEYS, ALG, UI };
