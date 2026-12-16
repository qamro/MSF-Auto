import Link from "next/link";
import { ShieldCheck, Clock, Wrench } from "lucide-react";
import { services, audiences } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const values = [
  { icon: ShieldCheck, title: "Sérieux", text: "Votre véhicule est pris en charge avec soin, du départ jusqu’à la livraison." },
  { icon: Clock, title: "Réactivité", text: "Une réponse rapide à vos demandes de devis et de disponibilité." },
  { icon: Wrench, title: "Polyvalence", text: "Convoyage, assistance, petits travaux : un seul interlocuteur pour tout." },
];

export default function Home() {
  return (
    <>
      <section
        className="bg-ink bg-cover bg-center"
        style={{ backgroundImage: "linear-gradient(90deg, rgba(0,0,0,.92) 25%, rgba(0,0,0,.55)), url('/images/hero.jpg')" }}
      >
        <div className="wrap py-20 md:py-32">
          <h1 className="max-w-3xl text-5xl text-white md:text-7xl">MSF AUTO – Votre véhicule, notre priorité</h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Convoyage automobile, assistance et services pratiques : nous prenons soin de vos véhicules et vous accompagnons dans tous vos besoins automobiles.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/devis" className="btn-accent">Demander un devis</Link>
            <Link href="/services" className="btn-outline">Découvrir nos services</Link>
          </div>
          <div className="mt-14 max-w-xl" aria-hidden="true">
            <svg viewBox="0 0 600 24" className="h-6 w-full" fill="none">
              <circle cx="12" cy="12" r="8" fill="#ffc20e" />
              <path className="route" d="M30 12H570" stroke="#ffc20e" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
              <circle cx="588" cy="12" r="8" stroke="#ffc20e" strokeWidth="3" />
            </svg>
            <div className="mt-2 flex justify-between text-white/60"><span>Départ</span><span>Livraison</span></div>
          </div>
        </div>
      </section>

      <section className="bg-anthracite py-16 md:py-24">
        <div className="wrap">
          <h2 className="text-4xl text-white md:text-5xl">Nos services</h2>
          <ul className="mt-10 divide-y divide-white/15 border-y border-white/15">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="flex items-start gap-5 py-6 transition hover:bg-white/5">
                  <s.icon className="mt-1 h-7 w-7 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <h3 className="text-2xl text-white">{s.title}</h3>
                    <p className="mt-1 max-w-xl text-white/70">{s.intro}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-4xl md:text-5xl">Un seul interlocuteur pour vos besoins automobiles</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title}>
                <v.icon className="h-8 w-8 text-anthracite" aria-hidden="true" />
                <h3 className="mt-3 text-2xl">{v.title}</h3>
                <p className="mt-2">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 md:py-24">
        <div className="wrap grid gap-8 md:grid-cols-2">
          <h2 className="text-4xl md:text-5xl">Pour particuliers et professionnels</h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {audiences.map((a) => (
              <li key={a} className="border-t-2 border-anthracite pt-2 font-semibold text-ink">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-accent py-14">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl md:text-4xl">Un véhicule à déplacer ou à faire contrôler ? Parlez-nous de votre besoin.</h2>
          <Link href="/devis" className="btn-dark">Demander un devis</Link>
        </div>
      </section>
    </>
  );
}

