export type Lang = "en" | "fr";

export interface CategoryMeta {
  key: string;
  apiName: string;
  emoji: string;
  bg: string;
  text: string;
  en: string;
  fr: string;
}

export const SERVICE_CATEGORIES: CategoryMeta[] = [
  { key: "plumbing", apiName: "Plumbing", emoji: "🔧", bg: "bg-blue-100", text: "text-blue-700", en: "Plumbing", fr: "Plomberie" },
  { key: "electrical", apiName: "Electrical", emoji: "⚡", bg: "bg-amber-100", text: "text-amber-700", en: "Electrical", fr: "Électricité" },
  { key: "carpentry", apiName: "Carpentry", emoji: "🔨", bg: "bg-orange-100", text: "text-orange-700", en: "Carpentry", fr: "Menuiserie" },
  { key: "painting", apiName: "Painting", emoji: "🎨", bg: "bg-pink-100", text: "text-pink-700", en: "Painting", fr: "Peinture" },
  { key: "cleaning", apiName: "Cleaning", emoji: "🧹", bg: "bg-emerald-100", text: "text-emerald-700", en: "Cleaning", fr: "Nettoyage" },
  { key: "hairBeauty", apiName: "Hair & Beauty", emoji: "💇", bg: "bg-purple-100", text: "text-purple-700", en: "Hair & Beauty", fr: "Coiffure & Beauté" },
  { key: "mechanic", apiName: "Mechanic", emoji: "🔩", bg: "bg-slate-200", text: "text-slate-700", en: "Mechanic", fr: "Mécanique" },
  { key: "acRepair", apiName: "AC Repair", emoji: "❄️", bg: "bg-cyan-100", text: "text-cyan-700", en: "AC Repair", fr: "Climatisation" },
  { key: "gardening", apiName: "Gardening", emoji: "🌱", bg: "bg-green-100", text: "text-green-700", en: "Gardening", fr: "Jardinage" },
  { key: "moving", apiName: "Moving", emoji: "📦", bg: "bg-indigo-100", text: "text-indigo-700", en: "Moving", fr: "Déménagement" },
  { key: "laundry", apiName: "Laundry", emoji: "👔", bg: "bg-teal-100", text: "text-teal-700", en: "Laundry", fr: "Blanchisserie" },
  { key: "repair", apiName: "Repair", emoji: "🛠️", bg: "bg-rose-100", text: "text-rose-700", en: "Repair", fr: "Réparation" },
];

export const COPY = {
  en: {
    brand: "Allo Rapido",
    nav: {
      services: "Services",
      directory: "Professionals",
      howItWorks: "How It Works",
      becomePro: "Become a Pro",
      download: "Get the App",
    },
    hero: {
      badge: "Verified Local Artisans & Pros",
      title: "Trusted professionals at your doorstep, fast.",
      subtitle:
        "Find vetted plumbers, electricians, mechanics, cleaners, and more near you. Book in seconds and verify every job with QR-code sign-in.",
      searchPlaceholder: "Search plumbing, electrical, AC repair...",
      searchCta: "Find Pros",
      trust1: "NIN & Identity Verified",
      trust2: "QR-Verified Job Start & End",
      trust3: "Bilingual EN / FR Support",
    },
    categories: {
      title: "Services for every need",
      subtitle: "Pick a category to filter verified professionals ready to help.",
      all: "All Categories",
    },
    directory: {
      title: "Featured Professionals",
      subtitle: "Live directory connected directly to the Allo Rapido platform.",
      loading: "Loading professionals...",
      empty: "No professionals registered in this category yet. Check back soon or join as our first verified pro!",
      jobs: "jobs",
      years: "yrs exp",
      verified: "Verified",
      available: "Available",
      bookCta: "Book in App",
      apiStatusOnline: "Live API Connected",
      apiStatusFallback: "Directory Preview",
    },
    how: {
      title: "How Allo Rapido works",
      subtitle: "Built for safety, speed, and transparent local service.",
      steps: [
        {
          title: "1. Choose a verified pro",
          desc: "Browse professionals by specialty, ratings, experience, and work photos.",
        },
        {
          title: "2. Confirm & chat securely",
          desc: "Pay the small matching fee to unlock direct chat and receive your unique booking security code.",
        },
        {
          title: "3. QR-verified start & completion",
          desc: "Scan the professional's QR code on arrival and completion for GPS-logged accountability.",
        },
      ],
    },
    pro: {
      badge: "For Skilled Trades & Service Providers",
      title: "Grow your business with Allo Rapido",
      desc: "Create your verified profile, showcase up to 5 project photos, set your work hours, and receive direct bookings from clients in your area.",
      bullets: [
        "Verified trust badge to stand out to local clients",
        "Direct in-app messaging and instant booking alerts",
        "Track completed jobs and build your 5-star reputation",
      ],
      cta: "Join as a Service Provider",
    },
    app: {
      title: "Take Allo Rapido everywhere",
      subtitle: "Available on iOS & Android via Expo / Allo Pro mobile app.",
      ios: "Download for iOS",
      android: "Download for Android",
      note: "Mobile app releases coming to App Store & Google Play.",
    },
    footer: {
      tagline: "Find trusted professionals near you.",
      rights: "All rights reserved.",
      apiLink: "API Status",
    },
  },
  fr: {
    brand: "Allo Rapido",
    nav: {
      services: "Services",
      directory: "Prestataires",
      howItWorks: "Fonctionnement",
      becomePro: "Devenir Pro",
      download: "Télécharger",
    },
    hero: {
      badge: "Artisans & Professionnels Vérifiés",
      title: "Des professionnels de confiance chez vous, rapidement.",
      subtitle:
        "Trouvez des plombiers, électriciens, mécaniciens et agents d'entretien vérifiés près de chez vous. Réservez en quelques secondes avec suivi QR.",
      searchPlaceholder: "Rechercher plomberie, électricité, climatisation...",
      searchCta: "Rechercher",
      trust1: "Identité & NIN Vérifiés",
      trust2: "Début & Fin par QR Code",
      trust3: "Support Bilingue FR / EN",
    },
    categories: {
      title: "Des services pour chaque besoin",
      subtitle: "Choisissez une catégorie pour filtrer les prestataires disponibles.",
      all: "Toutes les catégories",
    },
    directory: {
      title: "Prestataires en vedette",
      subtitle: "Annuaire en direct connecté à la plateforme Allo Rapido.",
      loading: "Chargement des prestataires...",
      empty: "Aucun prestataire inscrit dans cette catégorie pour le moment. Revenez bientôt ou inscrivez-vous comme premier pro !",
      jobs: "missions",
      years: "ans d'exp.",
      verified: "Vérifié",
      available: "Disponible",
      bookCta: "Réserver sur l'app",
      apiStatusOnline: "API En Direct",
      apiStatusFallback: "Aperçu Annuaire",
    },
    how: {
      title: "Comment fonctionne Allo Rapido",
      subtitle: "Conçu pour la sécurité, la rapidité et la transparence.",
      steps: [
        {
          title: "1. Choisissez un pro vérifié",
          desc: "Parcourez les prestataires par spécialité, notes, expérience et photos de réalisations.",
        },
        {
          title: "2. Confirmez et discutez",
          desc: "Réglez les frais de mise en relation pour débloquer le chat direct et votre code de sécurité.",
        },
        {
          title: "3. Suivi par QR Code",
          desc: "Scannez le QR code du prestataire au début et à la fin de la mission avec horodatage GPS.",
        },
      ],
    },
    pro: {
      badge: "Pour les artisans et prestataires",
      title: "Développez votre activité avec Allo Rapido",
      desc: "Créez votre profil vérifié, ajoutez jusqu'à 5 photos de réalisations, définissez vos horaires et recevez des réservations directes.",
      bullets: [
        "Badge vérifié pour inspirer confiance aux clients",
        "Messagerie directe et notifications de réservation",
        "Suivi des missions terminées et avis clients 5 étoiles",
      ],
      cta: "Devenir prestataire",
    },
    app: {
      title: "Emmenez Allo Rapido partout",
      subtitle: "Disponible sur iOS & Android via l'application mobile Allo Pro.",
      ios: "Télécharger sur iOS",
      android: "Télécharger sur Android",
      note: "Bientôt disponible sur App Store et Google Play.",
    },
    footer: {
      tagline: "Trouvez des professionnels de confiance près de chez vous.",
      rights: "Tous droits réservés.",
      apiLink: "Statut API",
    },
  },
} as const;
