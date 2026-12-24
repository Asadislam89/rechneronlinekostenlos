"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { evalExpr } from "@/lib/calc";
import { useSession } from "@/components/Providers";

const KEYS: { label: string; value: string; kind?: "op" | "fn" | "eq" }[] = [
  { label: "C", value: "C", kind: "fn" },
  { label: "⌫", value: "back", kind: "fn" },
  { label: "%", value: "%", kind: "op" },
  { label: "÷", value: "/", kind: "op" },
  { label: "7", value: "7" },
  { label: "8", value: "8" },
  { label: "9", value: "9" },
  { label: "×", value: "*", kind: "op" },
  { label: "4", value: "4" },
  { label: "5", value: "5" },
  { label: "6", value: "6" },
  { label: "−", value: "-", kind: "op" },
  { label: "1", value: "1" },
  { label: "2", value: "2" },
  { label: "3", value: "3" },
  { label: "+", value: "+", kind: "op" },
  { label: "±", value: "neg", kind: "fn" },
  { label: "0", value: "0" },
  { label: ",", value: "." },
  { label: "=", value: "=", kind: "eq" },
  { label: "√", value: "sqrt", kind: "fn" },
  { label: "x²", value: "sq", kind: "fn" },
  { label: "1/x", value: "inv", kind: "fn" },
  { label: "mod", value: "mod", kind: "op" },
];

function formatDisplay(expr: string): string {
  return expr === ""
    ? "0"
    : expr
        .replace(/\./g, ",")
        .replace(/\*/g, "×")
        .replace(/\//g, "÷");
}

export default function TaschenrechnerTool() {
  const [expr, setExpr] = useState("");
  const [error, setError] = useState(false);
  const { bump } = useSession();
  const firstCalc = useRef(true);
  const boxRef = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);

  const calc = useCallback((e: string): number | null => {
    if (e === "") return null;
    return evalExpr(e);
  }, []);

  const equals = useCallback(() => {
    const v = calc(expr);
    if (v === null) {
      // Eingabe stehen lassen, damit sie korrigiert werden kann
      setError(true);
      return;
    }
    const rounded = Math.round(v * 1e10) / 1e10;
    setExpr(String(rounded));
    setError(false);
    if (firstCalc.current) {
      firstCalc.current = false;
    } else {
      bump();
    }
  }, [calc, expr, bump]);

  const press = useCallback(
    (value: string) => {
      setError(false);
      if (value === "C") return setExpr("");
      if (value === "back") return setExpr((e) => e.slice(0, -1));
      if (value === "=") return equals();
      if (value === "neg" || value === "sqrt" || value === "sq" || value === "inv") {
        const v = calc(expr);
        if (v === null) return;
        let r: number | null = null;
        if (value === "neg") r = -v;
        if (value === "sqrt") r = v >= 0 ? Math.sqrt(v) : null;
        if (value === "sq") r = v * v;
        if (value === "inv") r = v !== 0 ? 1 / v : null;
        if (r === null || !Number.isFinite(r)) {
          setError(true);
          return;
        }
        setExpr(String(Math.round(r * 1e10) / 1e10));
        return;
      }
      if (value === "%") {
        // Prozent (Taste UND Tastatur gleich): aktuellen Wert durch 100
        // teilen. Echtes Modulo gibt es nur über die mod-Taste.
        if (expr === "" || /[+\-*/%]$/.test(expr)) return;
        const v = calc(expr);
        if (v !== null) {
          setExpr(String(Math.round((v / 100) * 1e10) / 1e10));
        }
        return;
      }
      if (value === "mod") {
        // Modulo-Taste: fügt den %-Operator ein (echtes Modulo, z. B. 5 mod 2 = 1).
        // Anders als die %-Taste (Prozent) wird hier nichts durch 100 geteilt.
        if (expr === "") return;
        if (/[+\-*/%]$/.test(expr)) return setExpr((e) => e.slice(0, -1) + "%");
        return setExpr((e) => e + "%");
      }
      if (value === "." && /(^|[+\-*/%])[^+\-*/%]*\./.test(expr)) return;
      if (/[+\-*/%]$/.test(expr) && /[+\-*/%]/.test(value)) {
        setExpr((e) => e.slice(0, -1) + value);
        return;
      }
      if (expr === "" && /[+*/%]/.test(value)) return;
      setExpr((e) => e + value);
    },
    [calc, equals, expr],
  );

  // Tastatur-Support — NUR wenn der Taschenrechner aktiv ist (Fokus
  // darin oder Maus darüber) und nie in Eingabefeldern (z. B. Suche).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      const focusInside = boxRef.current?.contains(document.activeElement);
      if (!focusInside && !hovered.current) return;
      const k = e.key;
      if (/[0-9]/.test(k)) {
        press(k);
        e.preventDefault();
      } else if (k === "," || k === ".") {
        press(".");
        e.preventDefault();
      } else if (k === "+" || k === "-" || k === "*" || k === "/" || k === "%") {
        press(k);
        e.preventDefault();
      } else if (k === "Enter" || k === "=") {
        press("=");
        e.preventDefault();
      } else if (k === "Backspace") {
        press("back");
        e.preventDefault();
      } else if (k === "Escape") {
        press("C");
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [press]);

  return (
    <div
      ref={boxRef}
      onMouseEnter={() => (hovered.current = true)}
      onMouseLeave={() => (hovered.current = false)}
      className="mx-auto max-w-md rounded-xl bg-[#2E3637] p-5 text-white sm:p-6"
    >
      <div
        className="break-all rounded-xl num bg-[#C9DBB2] px-4 py-4 text-right text-3xl font-bold text-navy-900"
        aria-live="polite"
        aria-label="Anzeige"
      >
        {error ? (
          <span className="text-red-800">Fehler</span>
        ) : (
          formatDisplay(expr)
        )}
      </div>
      <p className="mt-2 text-right text-xs text-white/85">
        Tipp: Einmal in den Taschenrechner klicken (oder Maus darüber
        halten), dann geht auch die Tastatur: Ziffern, +, −, *, /, %,
        Komma und Enter für =.
      </p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {KEYS.map((k) => (
          <button
            key={k.label + k.value}
            type="button"
            onClick={() => press(k.value)}
            aria-label={k.label === "⌫" ? "Löschen" : k.label}
            className={`rounded-xl py-3.5 text-lg font-bold transition active:scale-95 ${
              k.kind === "eq"
                ? "bg-[#B8400E] text-white hover:bg-[#9A340A]"
                : k.kind === "op"
                  ? "bg-[#C6CFCB] text-navy-900 hover:bg-white"
                  : k.kind === "fn"
                    ? "bg-[#566163] text-white hover:bg-[#6A7678]"
                    : "bg-[#F7F8F7] text-navy-900 hover:bg-white"
            }`}
          >
            {k.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-white/85">
        Alle Berechnungen laufen ausschließlich in Ihrem Browser.
      </p>
    </div>
  );
}
