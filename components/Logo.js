import Link from "next/link";

// Pour utiliser votre propre logo : remplacez public/logo.svg (ou changez le src ci-dessous).
export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="MSF Auto – Accueil">
      <img src="/logo.svg" alt="" width="38" height="38" />
      <span className="font-display text-2xl font-bold tracking-wide text-white">MSF Auto</span>
    </Link>
  );
}

