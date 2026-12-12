export type Lang = "en" | "fr";

export interface CategoryMeta {
  key: string;
  apiName: string;
  en: string;
  fr: string;
  descEn: string;
  descFr: string;
  illustration?: string;
}

export const SERVICE_CATEGORIES: CategoryMeta[] = [
  {
    key: "plumbing",
    apiName: "Plumbing",
    en: "Plumbing",
    fr: "Plomberie",
    descEn: "Leak repairs, pipe installations, faucets, and bathroom maintenance.",
    descFr: "Réparation de fuites, tuyauterie, robinetterie et sanitaires.",
    illustration: "/illustrations/trade-plumbing.png",
  },
  {
    key: "electrical",
    apiName: "Electrical",
    en: "Electrical",
    fr: "Électricité",
    descEn: "Certified wiring, breaker panels, lighting, and electrical troubleshooting.",
    descFr: "Câblage certifié, tableaux électriques, éclairage et dépannage.",
    illustration: "/illustrations/trade-electrical.png",
  },
  {
    key: "carpentry",
    apiName: "Carpentry",
    en: "Carpentry",
    fr: "Menuiserie",
    descEn: "Custom woodwork, door repairs, cabinetry, and furniture assembly.",
    descFr: "Menuiserie sur mesure, réparation de portes et montage de meubles.",
    illustration: "/illustrations/trade-carpentry.png",
  },
  {
    key: "painting",
    apiName: "Painting",
    en: "Painting",
    fr: "Peinture",
    descEn: "Interior and exterior wall painting, priming, and clean surface finishes.",
    descFr: "Peinture intérieure et extérieure avec finitions soignées.",
    illustration: "/illustrations/trade-painting.png",
  },
  {
    key: "cleaning",
    apiName: "Cleaning",
    en: "Cleaning",
    fr: "Nettoyage",
    descEn: "Deep home cleaning, regular housekeeping, and post-renovation cleanup.",
    descFr: "Ménage complet, entretien régulier et nettoyage après travaux.",
  },
  {
    key: "hairBeauty",
    apiName: "Hair & Beauty",
    en: "Hair & Beauty",
    fr: "Coiffure & Beauté",
    descEn: "Mobile stylists, grooming, and personal care services at your doorstep.",
    descFr: "Coiffeurs et soins esthétiques professionnels à domicile.",
  },
  {
    key: "mechanic",
    apiName: "Mechanic",
    en: "Mechanic",
    fr: "Mécanique",
    descEn: "On-site vehicle diagnostics, battery checks, and routine car repairs.",
    descFr: "Diagnostic auto sur place, batterie et entretien mécanique.",
  },
  {
    key: "acRepair",
    apiName: "AC Repair",
    en: "AC Repair",
    fr: "Climatisation",
    descEn: "HVAC maintenance, AC servicing, refrigerant recharge, and cooling fixes.",
    descFr: "Entretien climatisation, recharge de gaz et dépannage froid.",
  },
  {
    key: "gardening",
    apiName: "Gardening",
    en: "Gardening",
    fr: "Jardinage",
    descEn: "Lawn care, hedge trimming, landscaping, and outdoor yard upkeep.",
    descFr: "Tonte de pelouse, taille de haies et entretien d'espaces verts.",
  },
  {
    key: "moving",
    apiName: "Moving",
    en: "Moving",
    fr: "Déménagement",
    descEn: "Reliable packing, loading, and local home or office relocation help.",
    descFr: "Emballage, chargement et transport sécurisé pour vos déménagements.",
  },
  {
    key: "laundry",
    apiName: "Laundry",
    en: "Laundry",
    fr: "Blanchisserie",
    descEn: "Washing, ironing, and garment pickup and delivery on your schedule.",
    descFr: "Lavage, repassage et collecte/livraison de linge à domicile.",
  },
  {
    key: "repair",
    apiName: "Repair",
    en: "Repair",
    fr: "Réparation",
    descEn: "General handyman fixes, hardware mounting, and household appliances.",
    descFr: "Petit bricolage, fixation murale et dépannage d'appareils.",
  },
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
      kicker: "VERIFIED LOCAL ARTISANS & PROS",
      title: "Trusted professionals at your doorstep, fast.",
      subtitle:
        "Find vetted plumbers, electricians, mechanics, cleaners, and more near you. Book in seconds and verify every job with QR-code sign-in.",
      searchPlaceholder: "Search plumbing, electrical, AC repair...",
      searchCta: "Find Pros",
      browseServices: "Explore Services",
      glassTag: "Verified Artisans • QR Check-In",
      trust1Title: "NIN & Identity Verified",
      trust1Desc: "Every provider profile is vetted for safety and reliability.",
      trust2Title: "QR-Verified Job Start & End",
      trust2Desc: "Scan arrival and completion codes for GPS-logged accountability.",
      trust3Title: "Bilingual EN / FR Support",
      trust3Desc: "Full English and French service matching across mobile and web.",
    },
    services: {
      kicker: "OUR SERVICES",
      title: "Services for every need",
      subtitle:
        "Browse our core handyman trades or select any service below to filter verified professionals ready to help.",
      featuredLabel: "Featured Trades",
      catalogLabel: "All Available Services",
      filterBtn: "View Pros",
    },
    directory: {
      kicker: "PROFESSIONALS",
      title: "Featured Professionals",
      subtitle: "Browse vetted specialists ready for home and business bookings.",
      allCategories: "All Services",
      clearSearch: "Clear filter",
      loading: "Loading professionals...",
      emptyTitle: "No professionals in this category yet",
      empty:
        "No professionals registered in this category yet. Check back soon or join as our first verified pro.",
      jobs: "jobs",
      years: "yrs exp",
      verified: "Verified",
      available: "Available",
      bookCta: "Book in App",
      sidebar: {
        servicesTitle: "Services",
        ratingTitle: "Minimum Rating",
        allRatings: "All Ratings",
        rating4: "4.0 & up",
        rating45: "4.5 & up",
        verifiedTitle: "Verification",
        verifiedOnly: "Verified Pros Only",
        reset: "Reset",
        showing: "Showing",
        results: "professionals",
      },
    },
    how: {
      kicker: "WHY ALLO RAPIDO",
      title: "How Allo Rapido works",
      subtitle: "Built for safety, speed, and transparent local service.",
      steps: [
        {
          title: "Choose a verified pro",
          desc: "Browse professionals by specialty, ratings, experience, and work photos.",
        },
        {
          title: "Confirm & chat securely",
          desc: "Pay the small matching fee to unlock direct chat and receive your unique booking security code.",
        },
        {
          title: "QR-verified start & completion",
          desc: "Scan the professional's QR code on arrival and completion for GPS-logged accountability.",
        },
      ],
      cta: "Browse Professionals",
    },
    pro: {
      kicker: "FOR SKILLED TRADES & SERVICE PROVIDERS",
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
      kicker: "MOBILE APP",
      title: "Take Allo Rapido everywhere",
      subtitle: "Available on iOS & Android via the Allo Pro mobile app.",
      ios: "Download for iOS",
      android: "Download for Android",
      note: "Mobile app releases coming to App Store & Google Play.",
      highlights: [
        {
          title: "Instant Booking",
          desc: "Request a skilled tradesperson in seconds with transparent matching fees.",
        },
        {
          title: "Direct In-App Chat",
          desc: "Coordinate arrival times and job details securely inside the app.",
        },
        {
          title: "QR Job Check-In",
          desc: "Verify job start and completion on site with one quick QR scan.",
        },
      ],
    },
    footer: {
      tagline: "Find trusted professionals near you.",
      rights: "All rights reserved.",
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
      kicker: "ARTISANS & PROFESSIONNELS VÉRIFIÉS",
      title: "Des professionnels de confiance chez vous, rapidement.",
      subtitle:
        "Trouvez des plombiers, électriciens, mécaniciens et agents d'entretien vérifiés près de chez vous. Réservez en quelques secondes avec suivi QR.",
      searchPlaceholder: "Rechercher plomberie, électricité, climatisation...",
      searchCta: "Rechercher",
      browseServices: "Voir les services",
      glassTag: "Artisans Vérifiés • Suivi QR",
      trust1Title: "Identité & NIN Vérifiés",
      trust1Desc: "Chaque profil prestataire est contrôlé pour votre tranquillité.",
      trust2Title: "Début & Fin par QR Code",
      trust2Desc: "Scannez le QR code à l'arrivée et à la fin avec suivi GPS.",
      trust3Title: "Support Bilingue FR / EN",
      trust3Desc: "Plateforme complète en français et en anglais sur mobile et web.",
    },
    services: {
      kicker: "NOS SERVICES",
      title: "Des services pour chaque besoin",
      subtitle:
        "Parcourez nos corps de métier ou sélectionnez un service pour filtrer les prestataires disponibles.",
      featuredLabel: "Métiers principaux",
      catalogLabel: "Tous les services disponibles",
      filterBtn: "Voir les pros",
    },
    directory: {
      kicker: "PRESTATAIRES",
      title: "Prestataires en vedette",
      subtitle: "Parcourez nos spécialistes vérifiés prêts pour vos interventions.",
      allCategories: "Tous les services",
      clearSearch: "Effacer le filtre",
      loading: "Chargement des prestataires...",
      emptyTitle: "Aucun prestataire dans cette catégorie",
      empty:
        "Aucun prestataire inscrit dans cette catégorie pour le moment. Revenez bientôt ou inscrivez-vous comme premier pro.",
      jobs: "missions",
      years: "ans d'exp.",
      verified: "Vérifié",
      available: "Disponible",
      bookCta: "Réserver sur l'app",
      sidebar: {
        servicesTitle: "Services",
        ratingTitle: "Note minimum",
        allRatings: "Toutes les notes",
        rating4: "4.0 et plus",
        rating45: "4.5 et plus",
        verifiedTitle: "Vérification",
        verifiedOnly: "Pros vérifiés uniquement",
        reset: "Réinitialiser",
        showing: "Affichage de",
        results: "prestataires",
      },
    },
    how: {
      kicker: "POURQUOI ALLO RAPIDO",
      title: "Comment fonctionne Allo Rapido",
      subtitle: "Conçu pour la sécurité, la rapidité et la transparence.",
      steps: [
        {
          title: "Choisissez un pro vérifié",
          desc: "Parcourez les prestataires par spécialité, notes, expérience et photos de réalisations.",
        },
        {
          title: "Confirmez et discutez",
          desc: "Réglez les frais de mise en relation pour débloquer le chat direct et votre code de sécurité.",
        },
        {
          title: "Suivi par QR Code",
          desc: "Scannez le QR code du prestataire au début et à la fin de la mission avec horodatage GPS.",
        },
      ],
      cta: "Parcourir les prestataires",
    },
    pro: {
      kicker: "POUR LES ARTISANS ET PRESTATAIRES",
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
      kicker: "APPLICATION MOBILE",
      title: "Emmenez Allo Rapido partout",
      subtitle: "Disponible sur iOS & Android via l'application mobile Allo Pro.",
      ios: "Télécharger sur iOS",
      android: "Télécharger sur Android",
      note: "Bientôt disponible sur App Store et Google Play.",
      highlights: [
        {
          title: "Réservation instantanée",
          desc: "Trouvez et réservez un artisan qualifié en quelques secondes.",
        },
        {
          title: "Messagerie directe",
          desc: "Échangez avec votre prestataire en toute sécurité dans l'application.",
        },
        {
          title: "Suivi par QR Code",
          desc: "Validez l'arrivée et la fin de mission sur place en un scan.",
        },
      ],
    },
    footer: {
      tagline: "Trouvez des professionnels de confiance près de chez vous.",
      rights: "Tous droits réservés.",
    },
  },
} as const;
