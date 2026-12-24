"use client";

import { useState } from "react";
import Link from "next/link";
import { bruttoNetto, fmtEUR } from "@/lib/calc";

/** Startseiten-Rechner: dieselbe Rechenfunktion wie der Brutto-Netto-Rechner,
    Steuerklasse I, ohne Kirchensteuer, Werte 2026. */
export default function LohnzettelHero({ intro }: { intro: string }) {
  const [brutto, setBrutto] = useState(3500);
  const [kinderlos, setKinderlos] = useState(false);
  const r = bruttoNetto({ brutto, steuerklasse: "1", kirchensteuer: 0, kinderlos });

  const zeilen: [string, number][] = [
    ["Lohnsteuer", r.steuerMonat + r.soliMonat],
    ["Rentenversicherung", r.rv],
    ["Krankenversicherung", r.kv],
    ["Pflegeversicherung", r.pv],
    ["Arbeitslosenversicherung", r.av],
  ];

  return (
    <section className="auf-gruen bg-navy-850 text-white dark:bg-navy-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-20 lg:px-8 lg:pb-16">
        <div>
          <h1 className="text-[2.375rem] sm:text-5xl lg:text-[3.75rem]">
            Rechnen Sie Ihr Geld&nbsp;— einfach und genau.
          </h1>
          <p className="mt-4 max-w-[50ch] text-base text-white/90">{intro}</p>

          <div className="mt-7 max-w-lg">
            <label htmlFor="hero-brutto" className="block font-semibold">
              Bruttogehalt im Monat
            </label>
            <output htmlFor="hero-brutto" className="num font-display block text-[2.75rem] font-bold leading-tight">
              {fmtEUR(brutto, 0)} €
            </output>
            <input
              id="hero-brutto"
              type="range"
              min={1000}
              max={8000}
              step={50}
              value={brutto}
              onChange={(e) => setBrutto(Number(e.target.value))}
              aria-valuetext={`${fmtEUR(brutto, 0)} Euro`}
              className="regler"
            />
            <div className="num flex justify-between text-sm text-white/85" aria-hidden="true">
              <span>1.000 €</span>
              <span>8.000 €</span>
            </div>
            <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={kinderlos}
                onChange={(e) => setKinderlos(e.target.checked)}
                className="h-5 w-5 accent-marker"
              />
              Kinderlos und über 23 Jahre
            </label>
          </div>
          <Link
            href="/rechner/brutto-netto-rechner"
            className="mt-4 inline-flex min-h-12 items-center rounded-lg bg-marker px-6 font-bold text-navy-900 transition hover:bg-gold-300"
          >
            Alle Angaben eingeben
          </Link>
        </div>

        <div className="slip self-start text-navy-900 dark:text-white">
          <p className="slip-titel">
            <span>Lohnzettel</span>
            <small>2026, Steuerklasse I</small>
          </p>
          <p className="font-semibold">Das bleibt Ihnen</p>
          <p className="num slip-wert slip-wert-gross">
            <mark>{fmtEUR(r.netto)} €</mark>
          </p>
          <table className="slip-tab num mt-3 w-full text-base">
            <tbody>
              <tr>
                <td className="py-1.5 pr-2 font-semibold">Bruttogehalt</td>
                <td className="whitespace-nowrap py-1.5 text-right font-semibold">{fmtEUR(r.brutto)} €</td>
              </tr>
              {zeilen.map(([name, wert]) => (
                <tr key={name}>
                  <td className="py-1.5 pr-2">{name}</td>
                  <td className="whitespace-nowrap py-1.5 text-right">− {fmtEUR(wert)} €</td>
                </tr>
              ))}
              <tr className="font-bold">
                <td className="py-1.5 pr-2">Nettogehalt</td>
                <td className="whitespace-nowrap py-1.5 text-right">{fmtEUR(r.netto)} €</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 text-sm text-navy-900/75 dark:text-white/75">
            Unverbindlicher Richtwert nach dem amtlichen Programmablaufplan 2026: gesetzlich
            versichert, ohne Kirchensteuer. Bei hohem Gehalt enthält die Lohnsteuer den
            Solidaritätszuschlag.
          </p>
        </div>
      </div>
    </section>
  );
}
