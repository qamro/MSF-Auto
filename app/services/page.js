import Link from "next/link";
import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import { services } from "@/lib/site";

export const metadata = {
  title: "Nos services",
  description: "Convoyage automobile, assistance, petits travaux d’entretien et services personnalisés pour particuliers et professionnels.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Nos services">Convoyage, assistance, petits travaux et prestations sur mesure pour votre véhicule.</PageHero>
      <div className="wrap">
        {services.map((s) => (
          <section key={s.slug} id={s.slug} className="grid scroll-mt-24 gap-8 border-b border-gray-200 py-14 last:border-0 md:grid-cols-2">
            <div>
              <s.icon className="h-9 w-9 text-anthracite" aria-hidden="true" />
              <h2 className="mt-3 text-3xl md:text-4xl">{s.title}</h2>
              <p className="mt-3 max-w-md text-lg">{s.intro}</p>
              <Link href={`/devis?service=${s.slug}`} className="btn-accent mt-6">Demander un devis</Link>
            </div>
            <ul className="space-y-3 self-center">
              {s.items.map((i) => (
                <li key={i} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-anthracite" aria-hidden="true" />{i}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
