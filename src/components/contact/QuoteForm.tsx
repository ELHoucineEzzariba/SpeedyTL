"use client";

// SPEEDY TL – QuoteForm.tsx v3: Formularfelder gemäß Datenmodell
// (types/quoteRequest.ts), Zustände leer/Fokus/Fehler/Erfolg. POST an
// /api/quote-request (Persistierung/E-Mail dort laut Plan Phase 5 weiterhin
// offen – das Formular selbst ist end-to-end nutzbar). Redesign v3: die
// gemeinsamen `.glass`/`.glass-strong`-Klassen (globals.css) statt der
// eigenen ad-hoc bg-navy-900/60-Kombination – Erfolgs-Zustand bewusst in
// `.glass-strong` (etwas mehr visuelles Gewicht für die Bestätigung), Gold
// als primäre CTA-Farbe (konsistent mit Header/Hero), Fehlerfarbe auf
// helleres Rot für Kontrast auf Dunkel. Redesign v12: Labels/Texte kommen
// jetzt aus useLocale() statt fest verdrahtetem Französisch – `fieldErrors`
// vom Server (/api/quote-request) bleiben unverändert Französisch (Server-
// seitige Validierungstexte, außerhalb des Client-i18n-Wörterbuchs).

import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type {
  QuoteFormState,
  QuoteRequestApiResponse,
  QuoteRequestFieldErrors,
  QuoteRequestInput,
} from "@/types/quoteRequest";
import { DEMO } from "@/lib/demo";
import { useLocale } from "@/lib/i18n/LocaleProvider";

const EMPTY_INPUT: QuoteRequestInput = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  transportNeed: "",
  message: "",
};

const INPUT_CLASS =
  "rounded-lg border border-border bg-bg/60 px-4 py-2.5 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20";

// Kundenwunsch: "weg aus dem feld soll ein rote text geschrieben wa
// wichtig und ein muss ist" – Pflichtfelder (alle außer message) werden
// beim Verlassen (onBlur) geprüft und zeigen sofort einen roten Hinweis,
// statt erst nach dem Absenden auf Server-Validierung zu warten.
const REQUIRED_FIELDS = [
  "companyName",
  "contactName",
  "email",
  "phone",
  "transportNeed",
] as const;

export function QuoteForm() {
  const { t } = useLocale();
  const FIELD_LABEL: Record<keyof QuoteRequestInput, string> = {
    companyName: t.contact.form.companyName,
    contactName: t.contact.form.contactName,
    email: t.contact.form.email,
    phone: t.contact.form.phone,
    transportNeed: t.contact.form.transportNeed,
    message: t.contact.form.message,
  };

  const [values, setValues] = useState<QuoteRequestInput>(EMPTY_INPUT);
  const [state, setState] = useState<QuoteFormState>("idle");
  const [fieldErrors, setFieldErrors] = useState<QuoteRequestFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [touched, setTouched] = useState<
    Partial<Record<(typeof REQUIRED_FIELDS)[number], boolean>>
  >({});

  function updateField<K extends keyof QuoteRequestInput>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Alle Pflichtfelder als "berührt" markieren, damit ein leeres Feld
    // auch dann sofort rot markiert wird, wenn direkt auf "Envoyer" geklickt
    // wird, ohne vorher durch die Felder zu tabben.
    setTouched(Object.fromEntries(REQUIRED_FIELDS.map((key) => [key, true])));
    const hasEmptyRequiredField = REQUIRED_FIELDS.some((key) => !values[key].trim());
    if (hasEmptyRequiredField) return;

    if (DEMO) {
      setState("success");
      setValues(EMPTY_INPUT);
      setTouched({});
      return;
    }

    setState("submitting");
    setFormError(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: QuoteRequestApiResponse = await response.json();

      if (!data.ok) {
        setState("error");
        setFormError(data.error);
        setFieldErrors(data.fieldErrors ?? {});
        return;
      }

      setState("success");
      setValues(EMPTY_INPUT);
    } catch {
      setState("error");
      setFormError(t.contact.form.networkError);
    }
  }

  if (state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-strong rounded-card p-8 text-center"
      >
        <h3 className="font-sans text-lg font-semibold tracking-tight text-text-primary">
          {DEMO ? t.demo.successTitle : t.contact.form.successTitle}
        </h3>
        <p className="mt-2 text-sm text-text-secondary">{DEMO ? t.demo.successBody : t.contact.form.successBody}</p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-6 text-sm font-semibold text-gold-400 hover:text-gold-300"
        >
          {t.contact.form.successButton}
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      noValidate
      className="glass grid gap-5 rounded-card p-6 sm:p-8"
    >
      {REQUIRED_FIELDS.map((key) => {
        const isEmptyAfterBlur = touched[key] && !values[key].trim();
        const errorMessage = fieldErrors[key] ?? (isEmptyAfterBlur ? t.contact.form.required : null);
        return (
          <div key={key} className="grid gap-1.5">
            <label htmlFor={key} className="text-sm font-medium text-text-primary">
              {FIELD_LABEL[key]}
              <span className="ml-0.5 text-red-400" aria-hidden>
                *
              </span>
            </label>
            <input
              id={key}
              name={key}
              type={key === "email" ? "email" : "text"}
              value={values[key]}
              onChange={(e: ChangeEvent<HTMLInputElement>) => updateField(key, e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, [key]: true }))}
              className={`${INPUT_CLASS} ${errorMessage ? "border-red-400/60 focus:border-red-400 focus:ring-red-400/20" : ""}`}
              aria-invalid={Boolean(errorMessage)}
            />
            {errorMessage && <p className="text-xs text-red-400">{errorMessage}</p>}
          </div>
        );
      })}

      <div className="grid gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-text-primary">
          {FIELD_LABEL.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => updateField("message", e.target.value)}
          className={`resize-none ${INPUT_CLASS}`}
        />
      </div>

      {formError && <p className="text-sm text-red-400">{formError}</p>}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="group inline-flex items-center justify-center gap-2 rounded-chip bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 shadow-gold-glow transition-all hover:scale-[1.02] hover:bg-gold-400 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
      >
        {state === "submitting" ? t.contact.form.submitting : t.contact.form.submit}
        {state !== "submitting" && (
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        )}
      </button>
    </motion.form>
  );
}
