export const SITE_NAME = "CarHere";
export const SITE_TAGLINE = "Location de Voitures de Luxe à Marrakech";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.carforfar.com";
export const DEFAULT_LOCALE = "fr_MA";
export const SUPPORTED_LOCALES = ["fr_FR", "en_US", "ar_AE"];

export const SITE_DESCRIPTION = {
  fr: "CarHere – Location de voitures de luxe à Marrakech. Réservez votre véhicule premium avec chauffeur ou en libre-service. Devis gratuit, livraison aéroport.",
  en: "CarHere – Luxury car rental in Marrakech, Morocco. Book your premium vehicle with or without chauffeur. Free quote, airport delivery.",
  ar: "كار هير – تأجير سيارات فاخرة في مراكش، المغرب. احجز سيارتك المميزة مع أو بدون سائق. عرض سعر مجاني، توصيل المطار.",
};

export const PAGE_TITLES: Record<string, { fr: string; en: string; ar: string }> = {
  home: {
    fr: "CarHere – Location de Voitures de Luxe à Marrakech",
    en: "CarHere – Luxury Car Rental in Marrakech, Morocco",
    ar: "كار هير – تأجير سيارات فاخرة في مراكش، المغرب",
  },
  vehicules: {
    fr: "Nos Véhicules de Luxe – Location Marrakech | CarHere",
    en: "Our Luxury Vehicles – Marrakech Rental | CarHere",
    ar: "سياراتنا الفاخرة – تأجير في مراكش | كار هير",
  },
  a_propos: {
    fr: "À Propos de CarHere – Location Voitures Luxe Marrakech",
    en: "About CarHere – Luxury Car Rental Marrakech",
    ar: "عن كار هير – تأجير سيارات فاخرة مراكش",
  },
  contact: {
    fr: "Contactez CarHere – Location Voitures Luxe Marrakech",
    en: "Contact CarHere – Luxury Car Rental Marrakech",
    ar: "اتصل بكار هير – تأجير سيارات فاخرة مراكش",
  },
  faq: {
    fr: "FAQ – Questions Fréquentes | CarHere Marrakech",
    en: "FAQ – Frequently Asked Questions | CarHere Marrakech",
    ar: "الأسئلة الشائعة – تأجير سيارات مراكش | كار هير",
  },
  blog: {
    fr: "Blog – Actualités & Conseils Auto | CarHere Marrakech",
    en: "Blog – News & Car Tips | CarHere Marrakech",
    ar: "المدونة – أخبار ونصائح السيارات | كار هير مراكش",
  },
  press: {
    fr: "Espace Presse – CarHere Marrakech",
    en: "Press Room – CarHere Marrakech",
    ar: "الغرفة الصحفية – كار هير مراكش",
  },
  careers: {
    fr: "Carrières – Rejoignez CarHere Marrakech",
    en: "Careers – Join CarHere Marrakech",
    ar: "الوظائف – انضم إلى كار هير مراكش",
  },
  terms: {
    fr: "Conditions Générales d'Utilisation | CarHere",
    en: "Terms of Use | CarHere",
    ar: "شروط الاستخدام | كار هير",
  },
  privacy: {
    fr: "Politique de Confidentialité | CarHere",
    en: "Privacy Policy | CarHere",
    ar: "سياسة الخصوصية | كار هير",
  },
  insurance: {
    fr: "Assurance & Protection – Location Voiture Marrakech | CarHere",
    en: "Insurance & Protection – Car Rental Marrakech | CarHere",
    ar: "التأمين والحماية – تأجير سيارات مراكش | كار هير",
  },
  regles: {
    fr: "Règles de Location – CarHere Marrakech",
    en: "Rental Rules – CarHere Marrakech",
    ar: "قواعد التأجير – كار هير مراكش",
  },
  support: {
    fr: "Centre d'Aide – CarHere Marrakech",
    en: "Help Center – CarHere Marrakech",
    ar: "مركز المساعدة – كار هير مراكش",
  },
  cancellation: {
    fr: "Annulation – CarHere Marrakech",
    en: "Cancellation – CarHere Marrakech",
    ar: "الإلغاء – كار هير مراكش",
  },
};

export const PAGE_DESCRIPTIONS: Record<string, { fr: string; en: string; ar: string }> = {
  home: {
    fr: "CarHere – Location de voitures de luxe à Marrakech. Réservez votre berline, SUV ou sportive Premium. Livraison aéroport gratuite, chauffeur privé disponible. Devis en 24h.",
    en: "CarHere – Luxury car rental in Marrakech. Book your premium sedan, SUV or sports car. Free airport delivery, private chauffeur available. Quote in 24h.",
    ar: "كار هير – تأجير سيارات فاخرة في مراكش. احجز سيارتك السيدان أو الدفع الرباعي أو الرياضية الفاخرة. توصيل مجاني للمطار، سائق خاص متاح. عرض سعر في 24 ساعة.",
  },
  vehicules: {
    fr: "Découvrez notre flotte de voitures de luxe à Marrakech : BMW, Mercedes, Audi, Range Rover et plus. Location avec ou sans chauffeur. Réservation en ligne facile et sécurisée.",
    en: "Discover our luxury car fleet in Marrakech: BMW, Mercedes, Audi, Range Rover and more. Rent with or without chauffeur. Easy online booking.",
    ar: "اكتشف أسطول سياراتنا الفاخرة في مراكش: بي إم دبليو، مرسيدس، أودي، رينج روفر والمزيد. تأجير مع أو بدون سائق. حجز أونلاين سهل وآمن.",
  },
  a_propos: {
    fr: "CarHere est votre expert en location de voitures de luxe à Marrakech. Plus de 15 ans d'expérience, 200+ véhicules premium, 5000+ clients satisfaits. Découvrez notre histoire.",
    en: "CarHere is your luxury car rental expert in Marrakech. Over 15 years experience, 200+ premium vehicles, 5000+ satisfied clients. Discover our story.",
    ar: "كار هير هو خبيرك في تأجير السيارات الفاخرة في مراكش. أكثر من 15 عامًا من الخبرة، 200+ سيارة فاخرة، 5000+ عميل راضٍ. اكتشف قصتنا.",
  },
  contact: {
    fr: "Contactez CarHere pour réserver votre voiture de luxe à Marrakech. WhatsApp, téléphone ou email. Réponse sous 24h. Devis gratuit personnalisé.",
    en: "Contact CarHere to book your luxury car in Marrakech. WhatsApp, phone or email. Reply within 24h. Free personalized quote.",
    ar: "اتصل بكار هير لحجز سيارتك الفاخرة في مراكش. واتساب، هاتف أو بريد إلكتروني. رد خلال 24 ساعة. عرض سعر مجاني مخصص.",
  },
};

export const SOCIAL = {
  twitter: "@carforfar",
  facebook: "https://facebook.com/carforfar",
  instagram: "https://instagram.com/carforfar",
};
