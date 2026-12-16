import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Contactez MSF Auto par téléphone, WhatsApp, e-mail ou via le formulaire de contact.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const rows = [
    [Phone, "Téléphone", site.phone, `tel:${site.phone.replace(/\s/g, "")}`],
    [MessageCircle, "WhatsApp", "Écrire sur WhatsApp", `https://wa.me/${site.whatsapp}`],
    [Mail, "E-mail", site.email, `mailto:${site.email}`],
    [MapPin, "Adresse", site.address, null],
  ];
  return (
    <>
      <PageHero title="Contact">Une question, une demande ? Choisissez le moyen le plus simple pour vous.</PageHero>
      <section className="wrap grid gap-12 py-14 md:grid-cols-2 md:py-20">
        <ul className="space-y-6 self-start">
          {rows.map(([Icon, label, value, href]) => (
            <li key={label} className="flex items-start gap-4">
              <Icon className="mt-1 h-6 w-6 text-anthracite" aria-hidden="true" />
              <div>
                <p className="font-display text-xl font-bold text-ink">{label}</p>
                {href ? <a href={href} className="underline decoration-accent decoration-2 underline-offset-4 hover:text-ink">{value}</a> : <p>{value}</p>}
              </div>
            </li>
          ))}
        </ul>
        <ContactForm />
      </section>
    </>
  );
}
