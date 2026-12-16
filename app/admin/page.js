import PageHero from "@/components/PageHero";
import AdminPanel from "@/components/AdminPanel";

export const metadata = {
  title: "Espace gestion",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <PageHero title="Espace gestion">Demandes de devis et messages reçus.</PageHero>
      <section className="wrap max-w-3xl py-12">
        <AdminPanel />
      </section>
    </>
  );
}
