"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "rok-consent";

/**
 * Ehrlicher Hinweis statt Cookie-Banner: Diese Website setzt KEINE
 * Cookies und kein Tracking. Nur zwei Einstellungen werden lokal im
 * Browser gespeichert (localStorage): das Farbschema (rok-theme) und
 * dass dieser Hinweis gesehen wurde (rok-consent). Über den
 * Footer-Link „Einstellungen zurücksetzen" lässt sich das jederzeit
 * löschen; der Hinweis erscheint dann erneut.
 */
export default function CookieBar() {
  const [visible, setVisible] = useState(false);

  // Mount-Lesung von localStorage: muss nach der Hydration passieren
  // (SSR kennt localStorage nicht) — absichtlich im Effekt.
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Browser-Status nach Hydration lesen, sonst SSR-Mismatch
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
    const onReset = () => setVisible(true);
    window.addEventListener("rok-consent-reset", onReset);
    return () => window.removeEventListener("rok-consent-reset", onReset);
  }, []);

  function verstanden() {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ hinweisGesehen: true, datum: new Date().toISOString() }),
      );
    } catch {
      /* ignore */
    }
    setVisible(false);
    window.dispatchEvent(new Event("rok-consent-change"));
  }

  if (!visible) return null;

  return (
    <>
      {/* Platzhalter, damit die feste Leiste keinen Inhalt verdeckt */}
      <div aria-hidden="true" className="nicht-drucken h-20 bg-navy-950 sm:h-14" />
      <div
        role="dialog"
        aria-label="Hinweis zur lokalen Speicherung"
        className="nicht-drucken fixed inset-x-0 bottom-0 z-50 border-t border-navy-900/15 bg-white text-navy-900 dark:border-white/15 dark:bg-navy-800 dark:text-white"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="text-xs leading-snug">
            <strong>Keine Cookies, kein Tracking.</strong>{" "}
            Nur Ihre Einstellungen bleiben lokal im Browser.{" "}
            <Link href="/datenschutzerklaerung" className="underline hover:text-gold-600 dark:hover:text-gold-300">
              Datenschutzerklärung
            </Link>
          </p>
          <button
            type="button"
            onClick={verstanden}
            className="min-h-11 shrink-0 rounded-lg bg-navy-850 px-5 text-sm font-bold text-white transition hover:bg-navy-950"
          >
            Verstanden
          </button>
        </div>
      </div>
    </>
  );
}

/** Footer-Link: gespeicherte Einstellungen löschen, Hinweis erneut zeigen. */
export function ResetSettingsButton() {
  function reset() {
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem("rok-theme");
      document.documentElement.classList.remove("dark");
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event("rok-consent-reset"));
    window.dispatchEvent(new Event("rok-consent-change"));
  }
  return (
    <button
      type="button"
      onClick={reset}
      className="inline-flex min-h-11 items-center hover:text-gold-300"
    >
      Einstellungen zurücksetzen
    </button>
  );
}
