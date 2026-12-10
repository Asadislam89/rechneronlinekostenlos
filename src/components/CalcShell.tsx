import Link from "next/link";
import type { ReactNode } from "react";
import { CALCULATORS, SITE, type CalculatorMeta, type FaqItem } from "@/lib/data";
import { calcUrl, relatedCalculators } from "@/lib/data";
import { BookIcon, CalcIcon, CheckIcon, ChevronIcon, FormulaIcon, ShieldIcon } from "./Icons";

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: `${SITE.url}${it.href}` } : {}),
    })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <nav aria-label="Brotkrumen" className="text-xs sm:text-sm">
        <ol className="flex flex-wrap items-center gap-1.5 text-navy-900/60 dark:text-white/60">
          {items.map((it, i) => (
            <li key={i} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">›</span>}
              {it.href ? (
                <Link href={it.href} className="font-medium uppercase tracking-wide hover:text-gold-600 dark:hover:text-gold-300">
                  {it.label}
                </Link>
              ) : (
                <span className="font-medium uppercase tracking-wide text-navy-900 dark:text-white">
                  {it.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function Faq({ items, id = "faq" }: { items: FaqItem[]; id?: string }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section id={id} aria-labelledby={`${id}-titel`}>
      <JsonLd data={ld} />
      <h2 id={`${id}-titel`} className="text-2xl font-bold">
        Häufige Fragen (FAQ)
      </h2>
      <div className="mt-4 space-y-3">
        {items.map((f) => (
          <details
            key={f.q}
            className="group rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-navy-850"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">
              {f.q}
              <span className="shrink-0 text-gold-600 transition-transform group-open:rotate-180 dark:text-gold-400">
                <ChevronIcon />
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function RelatedCalculators({ currentSlug }: { currentSlug: string }) {
  const related = relatedCalculators(currentSlug);
  return (
    <section aria-labelledby="verwandte-titel">
      <h2 id="verwandte-titel" className="text-2xl font-bold">
        Verwandte Rechner
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {related.map((c: CalculatorMeta) => (
          <Link
            key={c.slug}
            href={calcUrl(c.slug)}
            className="group flex items-start gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-navy-850"
          >
            <span className="text-gold-600 dark:text-gold-400">
              <CalcIcon slug={c.slug} className="h-8 w-8" />
            </span>
            <span>
              <span className="block font-semibold group-hover:text-gold-600 dark:group-hover:text-gold-300">
                {c.title}
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-navy-900/65 dark:text-white/65">
                {c.description}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SourcesBlock({
  sources,
  reviewerNote,
}: {
  sources: { label: string; href?: string }[];
  reviewerNote?: string;
}) {
  return (
    <section aria-labelledby="quellen-titel" className="rounded-2xl border border-navy-900/10 bg-white p-5 text-sm dark:border-white/10 dark:bg-navy-850">
      <h2 id="quellen-titel" className="text-base font-bold">
        Quellen & Prüfung
      </h2>
      <ul className="mt-3 space-y-1.5 text-navy-900/75 dark:text-white/75">
        {sources.map((s) => (
          <li key={s.label} className="flex items-start gap-2">
            <span className="mt-0.5 text-gold-600 dark:text-gold-400">
              <CheckIcon className="h-4 w-4" />
            </span>
            {s.href ? (
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-gold-600 dark:hover:text-gold-300">
                {s.label}
              </a>
            ) : (
              <span>{s.label}</span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-navy-900/60 dark:text-white/60">
        Geprüft am {SITE.updated}. {reviewerNote ?? "Alle Angaben ohne Gewähr. Ergebnisse sind unverbindliche Richtwerte."}
      </p>
    </section>
  );
}

export function TrustPoints() {
  const points = [
    { icon: <ShieldIcon className="h-7 w-7" />, title: "Online-Rechner für Alltagsfragen" },
    { icon: <BookIcon className="h-7 w-7" />, title: "Praxistipps von Experten" },
    { icon: <FormulaIcon className="h-7 w-7" />, title: "Rechenwege und Formeln inklusive" },
  ];
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {points.map((p) => (
        <div key={p.title} className="flex items-center gap-3">
          <span className="shrink-0 text-gold-400">{p.icon}</span>
          <span className="text-sm font-semibold leading-snug text-white sm:text-base">{p.title}</span>
        </div>
      ))}
    </div>
  );
}

export function CalculatorCard({ calc }: { calc: CalculatorMeta }) {
  return (
    <Link
      href={calcUrl(calc.slug)}
      className="group flex flex-col rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-navy-850"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-600 dark:text-gold-400">
        <CalcIcon slug={calc.slug} className="h-8 w-8" />
      </span>
      <span className="mt-4 text-lg font-bold leading-snug group-hover:text-gold-600 dark:group-hover:text-gold-300">
        {calc.title}
      </span>
      <span className="mt-1.5 flex-1 text-sm leading-relaxed text-navy-900/65 dark:text-white/65">
        {calc.description}
      </span>
      <span className="mt-4 text-sm font-bold text-gold-600 dark:text-gold-400">
        Rechner öffnen →
      </span>
    </Link>
  );
}

export function AllCalculatorsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {CALCULATORS.map((c) => (
        <CalculatorCard key={c.slug} calc={c} />
      ))}
      <Link
        href="/alle-rechner"
        className="flex flex-col items-start justify-center rounded-2xl border-2 border-dashed border-gold-500/50 bg-gold-500/5 p-5 transition hover:bg-gold-500/10"
      >
        <span className="text-lg font-bold text-gold-600 dark:text-gold-400">Alle Rechner ansehen →</span>
        <span className="mt-1.5 text-sm text-navy-900/65 dark:text-white/65">
          Alle {CALCULATORS.length} kostenlosen Rechner auf einen Blick.
        </span>
      </Link>
    </div>
  );
}

export type { ReactNode };
