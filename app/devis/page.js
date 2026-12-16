import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";

export const metadata = {
  title: "Demander un devis",
  description: "Décrivez votre besoin (convoyage, assistance, petits travaux) et recevez un devis MSF Auto.",
  alternates: { canonical: "/devis" },
};

export default function QuotePage() {
  return (
    <>
      <PageHero title="Demander un devis">Décrivez votre besoin : nous revenons vers vous rapidement.</PageHero>
      <section className="wrap max-w-3xl py-14 md:py-20">
        <Suspense fallback={null}>
          <QuoteForm />
        </Suspense>
      </section>
    </>
  );
}
