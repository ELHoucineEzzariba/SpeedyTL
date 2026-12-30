// SPEEDY TL – Redesign v12: vollständiges Übersetzungswörterbuch
// (Kundenwunsch: "sprach switscher zwischen arabisch englisch und
// francais und mache die überstzung für die 3"). Französisch ist die
// bestehende, vom Kunden freigegebene Ausgangssprache (Quelle aller
// bisherigen Texte in den Komponenten) – Englisch/Arabisch sind Neu-
// Übersetzungen. `fr` definiert die Struktur (per `typeof`), `en`/`ar`
// müssen exakt dieselbe Form erfüllen – ein fehlendes Feld ist dadurch ein
// TypeScript-Fehler statt eines still fehlenden Textes zur Laufzeit.
// Firmenname "SPEEDY TL", Stadtnamen und Telefonnummern/E-Mail werden
// NICHT übersetzt (Eigennamen/Kontaktdaten).

export type Locale = "fr" | "en" | "ar";

const fr = {
  nav: {
    about: "À propos",
    expertise: "Expertise",
    process: "Fonctionnement",
    contact: "Contact",
    cta: "Demander un devis",
  },
  hero: {
    badge: "Expert logistique — Royaume du Maroc",
    headingLine1: "La logistique,",
    headingLine2: "avec exigence.",
    paragraph:
      "SPEEDY TL conçoit et opère des chaînes de transport fiables pour les entreprises marocaines. Flotte dédiée, suivi permanent, livraison engagée.",
    ctaPrimary: "Demander un devis",
    ctaSecondary: "Découvrir notre expertise",
    trustedBy: "Ils nous font confiance",
  },
  stats: {
    years: "Années d'expérience",
    deliveries: "Livraisons par mois",
    cities: "Villes couvertes",
    clients: "Clients satisfaits",
  },
  about: {
    badge: "À propos",
    heading: "À propos de SPEEDY TL",
    items: [
      {
        title: "Qui sommes-nous ?",
        description:
          "Speedy Transport et Logistique est un acteur national de référence dans le domaine du transport et de la logistique au Maroc. Spécialisés dans le secteur automobile, nous offrons des solutions sur mesure, alliant efficacité, sécurité et rapidité.",
      },
      {
        title: "Notre Histoire",
        description:
          "Fondée en 2018, Speedy Transport et Logistique s'est imposée comme un leader du transport national. Nous sommes spécialisés dans le transport de marchandises, offrant une logistique fiable et personnalisée.",
      },
      {
        title: "Notre Engagement",
        description:
          "Notre engagement envers la qualité, la ponctualité et la sécurité fait de nous un partenaire de confiance pour de nombreuses entreprises automobiles. Nous assurons un service rapide et efficace, tout en respectant l'environnement et les normes en vigueur.",
      },
    ],
  },
  expertise: {
    badge: "Notre expertise",
    headingPrefix: "Spécialistes du transport routier",
    headingHighlight: "national",
    paragraphPrefix:
      "SPEEDY TL vous accompagne partout au Maroc avec des solutions de transport fiables, rapides",
    paragraphHighlight: "et adaptées à vos besoins.",
    mapAlt:
      "Carte du réseau SPEEDY TL au Maroc : Tanger, Kénitra, Rabat, Casablanca",
    items: [
      { title: "Transport spécialisé", description: "Le transport routier est notre cœur de métier." },
      { title: "Livraison rapide", description: "Des délais optimisés grâce à une organisation flexible." },
      { title: "Relation directe", description: "Un interlocuteur unique du départ jusqu'à la livraison." },
      { title: "Réseau stratégique", description: "Présence sur les principaux axes industriels du Maroc." },
      { title: "Fiabilité", description: "Des livraisons sécurisées et ponctuelles, en toute confiance." },
      { title: "Flexibilité", description: "Nous adaptons chaque mission aux besoins de nos clients." },
    ],
    ctaTitle: "Une question ou un besoin spécifique ?",
    ctaSubtitle: "Notre équipe est à votre écoute pour vous proposer la meilleure solution.",
    ctaButton: "Demander un devis",
  },
  process: {
    badge: "Notre processus",
    heading: "Comment ça marche",
    paragraph:
      "Un processus simple et transparent, de la demande de devis jusqu'à la livraison confirmée.",
    stepLabel: "Étape",
    steps: [
      {
        title: "Demande de devis",
        description:
          "Vous décrivez votre besoin de transport via le formulaire — nous revenons vers vous rapidement avec une offre.",
      },
      {
        title: "Enlèvement",
        description: "Nos équipes récupèrent votre marchandise à l'adresse convenue, dans le créneau prévu.",
      },
      {
        title: "Transport",
        description: "Votre envoi est acheminé et suivi en temps réel jusqu'à sa destination.",
      },
      {
        title: "Livraison confirmée",
        description: "Réception signée et confirmation de livraison, avec preuve disponible sur demande.",
      },
    ],
  },
  contact: {
    badge: "Contact",
    heading: "Demander un devis",
    paragraph:
      "Décrivez votre besoin de transport, notre équipe revient vers vous rapidement avec une offre adaptée.",
    coordonneesLabel: "Nos coordonnées",
    form: {
      companyName: "Entreprise",
      contactName: "Nom du contact",
      email: "E-mail",
      phone: "Téléphone",
      transportNeed: "Besoin de transport",
      message: "Message (optionnel)",
      required: "Ce champ est requis.",
      submit: "Envoyer la demande",
      submitting: "Envoi en cours…",
      successTitle: "Demande envoyée",
      successBody:
        "Merci, votre demande de devis a bien été reçue. Notre équipe vous recontactera rapidement.",
      successButton: "Envoyer une nouvelle demande",
      networkError: "Une erreur réseau est survenue. Merci de réessayer.",
    },
  },
  footer: {
    tagline:
      "Transport et logistique premium au Maroc — fiabilité, ponctualité et un service à la hauteur de vos exigences.",
    navLabel: "Navigation",
    contactLabel: "Contact",
    copyright: "SPEEDY TL — Transport & Logistique. Tous droits réservés.",
  },
  theme: {
    toLight: "Passer au thème clair",
    toDark: "Passer au thème sombre",
  },
  demo: {
    notice: "Projet de portfolio : maquette du site, pas le site officiel de l'entreprise.",
    cities: "Villes desservies",
    successTitle: "Démo : aucune donnée envoyée",
    successBody: "Vos données sont restées dans votre navigateur. Sur le vrai site, la demande partirait maintenant à l'entreprise.",
    formNote: "Dans cette démo, le formulaire n'envoie rien.",
  },
  language: {
    label: "Langue",
  },
};

const en: typeof fr = {
  nav: {
    about: "About",
    expertise: "Expertise",
    process: "How it works",
    contact: "Contact",
    cta: "Request a quote",
  },
  hero: {
    badge: "Logistics Expert — Kingdom of Morocco",
    headingLine1: "Logistics,",
    headingLine2: "done right.",
    paragraph:
      "SPEEDY TL designs and operates reliable transport chains for Moroccan businesses. Dedicated fleet, continuous tracking, committed delivery.",
    ctaPrimary: "Request a quote",
    ctaSecondary: "Discover our expertise",
    trustedBy: "Trusted by",
  },
  stats: {
    years: "Years of experience",
    deliveries: "Deliveries per month",
    cities: "Cities covered",
    clients: "Satisfied clients",
  },
  about: {
    badge: "About",
    heading: "About SPEEDY TL",
    items: [
      {
        title: "Who we are",
        description:
          "Speedy Transport et Logistique is a leading national player in transport and logistics in Morocco. Specialized in the automotive sector, we offer tailored solutions combining efficiency, security and speed.",
      },
      {
        title: "Our Story",
        description:
          "Founded in 2018, Speedy Transport et Logistique has established itself as a leader in national transport. We specialize in freight transport, offering reliable, personalized logistics.",
      },
      {
        title: "Our Commitment",
        description:
          "Our commitment to quality, punctuality and safety makes us a trusted partner for numerous automotive companies. We provide fast, efficient service while respecting the environment and applicable standards.",
      },
    ],
  },
  expertise: {
    badge: "Our expertise",
    headingPrefix: "Specialists in national road",
    headingHighlight: "transport",
    paragraphPrefix:
      "SPEEDY TL supports you across Morocco with transport solutions that are reliable, fast",
    paragraphHighlight: "and tailored to your needs.",
    mapAlt: "Map of the SPEEDY TL network in Morocco: Tangier, Kénitra, Rabat, Casablanca",
    items: [
      { title: "Specialized transport", description: "Road transport is our core business." },
      { title: "Fast delivery", description: "Optimized lead times through flexible organization." },
      { title: "Direct relationship", description: "A single point of contact from pickup to delivery." },
      { title: "Strategic network", description: "Presence across Morocco's main industrial corridors." },
      { title: "Reliability", description: "Secure, on-time deliveries you can count on." },
      { title: "Flexibility", description: "We adapt every assignment to our clients' needs." },
    ],
    ctaTitle: "A question or a specific need?",
    ctaSubtitle: "Our team is on hand to offer you the best solution.",
    ctaButton: "Request a quote",
  },
  process: {
    badge: "Our process",
    heading: "How it works",
    paragraph: "A simple, transparent process, from your quote request to confirmed delivery.",
    stepLabel: "Step",
    steps: [
      {
        title: "Quote request",
        description: "Describe your transport needs via the form — we'll get back to you quickly with an offer.",
      },
      {
        title: "Pickup",
        description: "Our teams collect your goods at the agreed address, within the scheduled window.",
      },
      {
        title: "Transport",
        description: "Your shipment is transported and tracked in real time to its destination.",
      },
      {
        title: "Confirmed delivery",
        description: "Signed receipt and delivery confirmation, with proof available on request.",
      },
    ],
  },
  contact: {
    badge: "Contact",
    heading: "Request a quote",
    paragraph:
      "Describe your transport needs, our team will get back to you quickly with a tailored offer.",
    coordonneesLabel: "Our details",
    form: {
      companyName: "Company",
      contactName: "Contact name",
      email: "Email",
      phone: "Phone",
      transportNeed: "Transport need",
      message: "Message (optional)",
      required: "This field is required.",
      submit: "Send request",
      submitting: "Sending…",
      successTitle: "Request sent",
      successBody: "Thank you, your quote request has been received. Our team will contact you shortly.",
      successButton: "Send another request",
      networkError: "A network error occurred. Please try again.",
    },
  },
  footer: {
    tagline:
      "Premium transport and logistics in Morocco — reliability, punctuality and service that matches your standards.",
    navLabel: "Navigation",
    contactLabel: "Contact",
    copyright: "SPEEDY TL — Transport & Logistics. All rights reserved.",
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  demo: {
    notice: "Portfolio project: a design draft, not the company's official website.",
    cities: "Cities on the route",
    successTitle: "Demo: nothing was sent",
    successBody: "Your details stayed in your browser. On the real site, the request would now go to the company.",
    formNote: "In this demo the form does not send anything.",
  },
  language: {
    label: "Language",
  },
};

const ar: typeof fr = {
  nav: {
    about: "من نحن",
    expertise: "خبراتنا",
    process: "آلية العمل",
    contact: "اتصل بنا",
    cta: "اطلب عرض سعر",
  },
  hero: {
    badge: "خبير لوجستي — المملكة المغربية",
    headingLine1: "اللوجستيك،",
    headingLine2: "بمعايير عالية.",
    paragraph:
      "تصمم SPEEDY TL وتدير سلاسل نقل موثوقة للشركات المغربية. أسطول مخصص، تتبع مستمر، وتسليم ملتزم به.",
    ctaPrimary: "اطلب عرض سعر",
    ctaSecondary: "اكتشف خبراتنا",
    trustedBy: "يثقون بنا",
  },
  stats: {
    years: "سنوات من الخبرة",
    deliveries: "عملية توصيل شهريًا",
    cities: "مدينة مغطاة",
    clients: "عميل راضٍ",
  },
  about: {
    badge: "من نحن",
    heading: "عن SPEEDY TL",
    items: [
      {
        title: "من نحن؟",
        description:
          "سبيدي للنقل واللوجستيك فاعل وطني رائد في مجال النقل واللوجستيك بالمغرب. متخصصون في قطاع صناعة السيارات، نقدم حلولاً مصممة خصيصًا تجمع بين الفعالية والأمان والسرعة.",
      },
      {
        title: "قصتنا",
        description:
          "تأسست سبيدي للنقل واللوجستيك سنة 2018، وفرضت نفسها كرائدة في مجال النقل الوطني. نحن متخصصون في نقل البضائع، ونقدم خدمات لوجستية موثوقة ومخصصة حسب الحاجة.",
      },
      {
        title: "التزامنا",
        description:
          "التزامنا بالجودة والدقة في المواعيد والسلامة يجعل منا شريكًا موثوقًا للعديد من شركات صناعة السيارات. نضمن خدمة سريعة وفعالة، مع احترام البيئة والمعايير المعمول بها.",
      },
    ],
  },
  expertise: {
    badge: "خبراتنا",
    headingPrefix: "متخصصون في النقل البري",
    headingHighlight: "الوطني",
    paragraphPrefix: "ترافقكم SPEEDY TL في جميع أنحاء المغرب بحلول نقل موثوقة وسريعة",
    paragraphHighlight: "ومكيّفة مع احتياجاتكم.",
    mapAlt: "خريطة شبكة SPEEDY TL في المغرب: طنجة، القنيطرة، الرباط، الدار البيضاء",
    items: [
      { title: "نقل متخصص", description: "النقل البري هو صميم عملنا." },
      { title: "توصيل سريع", description: "آجال محسّنة بفضل تنظيم مرن." },
      { title: "علاقة مباشرة", description: "محاور واحد من الانطلاق إلى التسليم." },
      { title: "شبكة استراتيجية", description: "حضور على المحاور الصناعية الرئيسية بالمغرب." },
      { title: "الموثوقية", description: "توصيلات آمنة وفي الوقت المحدد، بكل ثقة." },
      { title: "المرونة", description: "نكيّف كل مهمة مع احتياجات عملائنا." },
    ],
    ctaTitle: "لديكم سؤال أو احتياج خاص؟",
    ctaSubtitle: "فريقنا رهن إشارتكم لاقتراح الحل الأنسب.",
    ctaButton: "اطلب عرض سعر",
  },
  process: {
    badge: "آلية عملنا",
    heading: "كيف تسير العملية",
    paragraph: "عملية بسيطة وشفافة، من طلب عرض السعر إلى تأكيد التسليم.",
    stepLabel: "المرحلة",
    steps: [
      {
        title: "طلب عرض سعر",
        description: "صف احتياجك من النقل عبر الاستمارة — سنعاود الاتصال بك سريعًا بعرض مناسب.",
      },
      {
        title: "الاستلام",
        description: "تقوم فرقنا باستلام بضاعتكم من العنوان المتفق عليه، في الموعد المحدد.",
      },
      {
        title: "النقل",
        description: "يتم نقل شحنتكم وتتبعها في الوقت الفعلي حتى وصولها إلى وجهتها.",
      },
      {
        title: "تأكيد التسليم",
        description: "استلام موقّع وتأكيد للتسليم، مع إمكانية توفير إثبات عند الطلب.",
      },
    ],
  },
  contact: {
    badge: "اتصل بنا",
    heading: "اطلب عرض سعر",
    paragraph: "صف احتياجك من النقل، وسيعاود فريقنا الاتصال بك سريعًا بعرض مناسب.",
    coordonneesLabel: "معلومات الاتصال",
    form: {
      companyName: "الشركة",
      contactName: "اسم جهة الاتصال",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      transportNeed: "احتياج النقل",
      message: "رسالة (اختياري)",
      required: "هذا الحقل إلزامي.",
      submit: "إرسال الطلب",
      submitting: "جارٍ الإرسال…",
      successTitle: "تم إرسال الطلب",
      successBody: "شكرًا لكم، تم استلام طلب عرض السعر الخاص بكم. سيتواصل معكم فريقنا في أقرب وقت.",
      successButton: "إرسال طلب جديد",
      networkError: "حدث خطأ في الشبكة. يرجى المحاولة مرة أخرى.",
    },
  },
  footer: {
    tagline:
      "نقل ولوجستيك بمعايير راقية بالمغرب — موثوقية، دقة في المواعيد، وخدمة ترقى لتطلعاتكم.",
    navLabel: "روابط",
    contactLabel: "اتصل بنا",
    copyright: "SPEEDY TL — النقل واللوجستيك. جميع الحقوق محفوظة.",
  },
  theme: {
    toLight: "التبديل إلى الوضع الفاتح",
    toDark: "التبديل إلى الوضع الداكن",
  },
  demo: {
    notice: "مشروع ضمن معرض أعمال: نموذج تصميم، وليس الموقع الرسمي للشركة.",
    cities: "المدن على المسار",
    successTitle: "عرض تجريبي: لم يُرسل أي شيء",
    successBody: "بقيت بياناتك في متصفحك. في الموقع الحقيقي كان الطلب سيصل الآن إلى الشركة.",
    formNote: "في هذا العرض التجريبي لا يرسل النموذج أي شيء.",
  },
  language: {
    label: "اللغة",
  },
};

export const translations = { fr, en, ar };

export const LOCALE_LABELS: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
};

export const RTL_LOCALES: readonly Locale[] = ["ar"];
