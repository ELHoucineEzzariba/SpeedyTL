// SPEEDY TL – Typen für das Kontakt-/Devis-Formular (Plan Abschnitt 5,
// Firestore-Kollektion "quoteRequests/{id}") und die API-Route
// app/api/quote-request/route.ts (Plan Abschnitt 6/7).

/** Status einer eingegangenen Anfrage (Firestore-Feld `status`). */
export type QuoteRequestStatus = "new" | "contacted";

/**
 * Firestore-Dokument unter `quoteRequests/{id}` – 1:1 aus Plan Abschnitt 5.
 * `createdAt` ist ein Firestore Timestamp; hier als eigener Typ modelliert,
 * damit dieses File nicht hart von einer bestimmten Firebase-SDK-Version
 * abhängt (Server- und Client-Code können dann jeweils passend mappen).
 */
export interface QuoteRequest {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  transportNeed: string;
  message: string;
  createdAt: FirestoreTimestampLike;
  status: QuoteRequestStatus;
}

/**
 * Minimal-Interface für einen Firestore-Timestamp, ohne die echte
 * `firebase/firestore`-Typdefinition zu importieren (vermeidet eine harte
 * Abhängigkeit an dieser Stelle; `Timestamp` aus dem Firebase SDK erfüllt
 * diese Form bereits).
 */
export interface FirestoreTimestampLike {
  seconds: number;
  nanoseconds: number;
}

/**
 * Formular-Eingabe (QuoteForm.tsx) – wie QuoteRequest, aber ohne die
 * serverseitig gesetzten Felder `createdAt`/`status`.
 */
export type QuoteRequestInput = Omit<QuoteRequest, "createdAt" | "status">;

/** Client-seitiger Formular-Zustand (leer/Fokus/Fehler/Erfolg, Plan Abschnitt 6). */
export type QuoteFormState = "idle" | "submitting" | "success" | "error";

/** Feldweise Validierungsfehler für QuoteForm.tsx. */
export type QuoteRequestFieldErrors = Partial<
  Record<keyof QuoteRequestInput, string>
>;

/** Erwartetes JSON-Response-Shape von POST /api/quote-request. */
export type QuoteRequestApiResponse =
  | { ok: true; id: string }
  | { ok: false; error: string; fieldErrors?: QuoteRequestFieldErrors };
