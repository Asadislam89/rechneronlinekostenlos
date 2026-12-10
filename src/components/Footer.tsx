import Link from "next/link";
import { CALCULATORS, CATEGORIES, SITE } from "@/lib/data";
import { LogoIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <LogoIcon className="h-8 w-8" />
              <span className="text-base font-bold text-white">
                RechnerOnlineKostenlos<span className="text-gold-400">.com</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed">
              Kostenlose Online-Rechner für Deutschland. Alle Berechnungen laufen
              lokal in Ihrem Browser — Ihre Daten werden nie gesendet.
            </p>
            <p className="mt-4 text-xs text-white/50">
              Datenquellen: BMF · EStG · Destatis · SGB V/VI · UStG · ArbZG
            </p>
          </div>

          <nav aria-label="Kategorien">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400">Kategorien</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.name}>
                  <Link href="/kategorien" className="transition hover:text-gold-300">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/alle-rechner" className="transition hover:text-gold-300">
                  Alle Rechner →
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Beliebte Rechner">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400">
              Beliebte Rechner
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CALCULATORS.map((c) => (
                <li key={c.slug}>
                  <Link href={`/rechner/${c.slug}`} className="transition hover:text-gold-300">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Rechtliches">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400">Rechtliches</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/impressum" className="transition hover:text-gold-300">Impressum</Link>
              </li>
              <li>
                <Link href="/datenschutzerklaerung" className="transition hover:text-gold-300">
                  Datenschutzerklärung
                </Link>
              </li>
              <li>
                <Link href="/ueber-uns" className="transition hover:text-gold-300">Über uns</Link>
              </li>
              <li>
                <Link href="/kontakt" className="transition hover:text-gold-300">Kontakt</Link>
              </li>
              <li>
                <Link href="/ratgeber" className="transition hover:text-gold-300">Ratgeber</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs leading-relaxed text-white/50">
          <p>
            © 2026 {SITE.name} — Alle Rechte vorbehalten. Alle Angaben und
            Berechnungen ohne Gewähr. Ergebnisse sind unverbindliche Richtwerte.
          </p>
          <p className="mt-2">
            <Link href="/impressum" className="hover:text-gold-300">Impressum</Link>
            {" · "}
            <Link href="/datenschutzerklaerung" className="hover:text-gold-300">Datenschutz</Link>
            {" · "}
            <Link href="/kontakt" className="hover:text-gold-300">Kontakt</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
