import { Car, LifeBuoy, Wrench, UserCheck } from "lucide-react";

export const site = {
  name: "MSF Auto",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://msf-auto.vercel.app",
  tagline: "Votre véhicule, notre priorité",
  description:
    "MSF Auto : convoyage automobile, assistance et petits services pratiques pour particuliers et professionnels. Un seul interlocuteur pour vos besoins automobiles.",
  phone: process.env.NEXT_PUBLIC_PHONE || "+33 6 00 00 00 00",
  email: process.env.NEXT_PUBLIC_EMAIL || "contact@msf-auto.fr",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "33600000000",
  address: process.env.NEXT_PUBLIC_ADDRESS || "Votre ville, France",
};

export const services = [
  {
    slug: "convoyage",
    icon: Car,
    title: "Convoyage automobile",
    intro: "Un conducteur déplace votre véhicule d’un point A à un point B, en toute sécurité.",
    items: [
      "Transport et déplacement de véhicules d’un point A à un point B",
      "Récupération et livraison de véhicules",
      "Convoyage pour garages, concessions, entreprises et particuliers",
      "Mise à disposition d’un conducteur selon vos besoins",
    ],
  },
  {
    slug: "assistance",
    icon: LifeBuoy,
    title: "Assistance automobile",
    intro: "Un accompagnement concret quand votre véhicule pose problème ou demande du temps.",
    items: [
      "Assistance et accompagnement des automobilistes",
      "Aide en cas de problème avec un véhicule",
      "Déplacement pour récupérer ou déposer un véhicule",
      "Accompagnement dans la gestion de vos véhicules",
    ],
  },
  {
    slug: "entretien",
    icon: Wrench,
    title: "Entretien et petits travaux",
    intro: "Les petites interventions du quotidien, sans passer par un atelier spécialisé.",
    items: [
      "Petites interventions et travaux simples",
      "Petites réparations et ajustements",
      "Montage de petits accessoires automobiles",
      "Vérifications et entretien courant",
    ],
  },
  {
    slug: "personnalise",
    icon: UserCheck,
    title: "Services personnalisés",
    intro: "Une demande particulière ? Nous l’adaptons à votre situation.",
    items: [
      "Prise en charge de votre véhicule selon votre demande",
      "Gestion des déplacements et des rendez-vous automobiles",
      "Services ponctuels pour particuliers et professionnels",
      "Prestations adaptées aux besoins de chaque client",
    ],
  },
];

export const audiences = [
  "Particuliers",
  "Garages automobiles",
  "Concessionnaires",
  "Agences de location",
  "Professionnels de l’automobile",
  "Entreprises avec une flotte à gérer",
];
