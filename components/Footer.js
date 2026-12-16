import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs">{site.tagline}. Convoyage automobile, assistance et services pratiques.</p>
        </div>
        <div>
          <h3 className="mb-3 text-xl text-white">Navigation</h3>
          <ul className="space-y-2">
            {[["/services", "Nos services"], ["/a-propos", "À propos"], ["/devis", "Demander un devis"], ["/contact", "Contact"]].map(([h, l]) => (
              <li key={h}><Link href={h} className="hover:text-accent">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-xl text-white">Contact</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2"><Phone size={16} className="text-accent" /><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-accent">{site.phone}</a></li>
            <li className="flex items-center gap-2"><Mail size={16} className="text-accent" /><a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a></li>
            <li className="flex items-center gap-2"><MapPin size={16} className="text-accent" />{site.address}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/15 py-5 text-center text-sm">© {new Date().getFullYear()} {site.name}. Tous droits réservés.<span className="mt-1 block">Développé par Mohamed Qamar Eddine Bakhouche</span></p>
    </footer>
  );
}

