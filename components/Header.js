"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  ["/", "Accueil"],
  ["/services", "Nos services"],
  ["/a-propos", "À propos"],
  ["/contact", "Contact"],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const cls = (href) => `font-medium transition hover:text-accent ${path === href ? "text-accent" : "text-white/85"}`;

  return (
    <header className="sticky top-0 z-40 bg-ink">
      <div className="wrap flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={cls(href)}>{label}</Link>
          ))}
          <Link href="/devis" className="btn-accent !py-2">Demander un devis</Link>
        </nav>
        <button className="text-white md:hidden" aria-label="Ouvrir le menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="wrap flex flex-col gap-4 border-t border-white/15 pb-5 pt-4 md:hidden" aria-label="Navigation mobile">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className={`text-lg ${cls(href)}`}>{label}</Link>
          ))}
          <Link href="/devis" onClick={() => setOpen(false)} className="btn-accent">Demander un devis</Link>
        </nav>
      )}
    </header>
  );
}

