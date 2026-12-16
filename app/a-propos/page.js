import Link from "next/link";
import PageHero from "@/components/PageHero";
import { audiences } from "@/lib/site";

export const metadata = {
  title: "À propos",
  description: "MSF Auto : un interlocuteur unique, sérieux et réactif pour le convoyage, l’assistance et les services automobiles.",
  alternates: { canonical: "/a-propos" },
};

const engagements = [
  ["Sérieux", "Chaque véhicule confié est traité avec le même soin que s’il était le nôtre."],
  ["Réactivité", "Nous répondons vite, pour que votre besoin ne reste pas en attente."],
  ["Clarté", "Un échange précis sur votre demande et sur le tarif avant toute prestation."],
  ["Polyvalence", "Du déplacement d’un véhicule au petit travail pratique, une seule personne à contacter."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="À propos de MSF Auto">Votre véhicule, notre priorité.</PageHero>
      <section className="wrap grid gap-12 py-16 md:grid-cols-2 md:py-24">
        <div className="space-y-4 text-lg">
          {/* Textes à personnaliser avec votre histoire et votre parcours. */}
          <p>MSF Auto propose différents services autour de l’automobile : le déplacement des véhicules, l’assistance aux automobilistes et les petits travaux d’entretien.</p>
          <p>Nous nous occupons des véhicules de nos clients, de leur convoyage jusqu’aux services pratiques liés à leur entretien et à leur utilisation, avec une image sérieuse, réactive et polyvalente.</p>
          <p>Nous travaillons avec : {audiences.join(", ").toLowerCase()}.</p>
          <Link href="/devis" className="btn-accent">Demander un devis</Link>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl">Nos engagements</h2>
          <dl className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
            {engagements.map(([t, d]) => (
              <div key={t} className="py-4">
                <dt className="font-display text-2xl font-bold text-ink">{t}</dt>
                <dd className="mt-1">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
