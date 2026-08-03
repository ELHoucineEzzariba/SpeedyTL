// SPEEDY TL – POST /api/quote-request (Plan Abschnitt 6/7, Roadmap Phase 5).
// Validiert die Eingabe serverseitig und beantwortet die Anfrage gemäß
// QuoteRequestApiResponse. Die eigentliche Persistierung (Firestore) und der
// E-Mail-Versand (Resend) sind laut Plan Phase 5 an echte Firebase-/
// Resend-Zugangsdaten gebunden, die in dieser Umgebung nicht vorliegen –
// bewusst als TODO markiert statt vorgetäuscht, siehe README "Noch offen".

import { NextResponse } from "next/server";
import type {
  QuoteRequestApiResponse,
  QuoteRequestFieldErrors,
  QuoteRequestInput,
} from "@/types/quoteRequest";

function validate(input: Partial<QuoteRequestInput>): QuoteRequestFieldErrors {
  const errors: QuoteRequestFieldErrors = {};

  if (!input.companyName?.trim()) {
    errors.companyName = "Le nom de l'entreprise est requis.";
  }
  if (!input.contactName?.trim()) {
    errors.contactName = "Le nom du contact est requis.";
  }
  if (!input.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.email = "Une adresse e-mail valide est requise.";
  }
  if (!input.phone?.trim()) {
    errors.phone = "Le numéro de téléphone est requis.";
  }
  if (!input.transportNeed?.trim()) {
    errors.transportNeed = "Merci de préciser votre besoin de transport.";
  }

  return errors;
}

export async function POST(request: Request) {
  let body: Partial<QuoteRequestInput>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<QuoteRequestApiResponse>(
      { ok: false, error: "Corps de requête JSON invalide." },
      { status: 400 }
    );
  }

  const fieldErrors = validate(body);
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json<QuoteRequestApiResponse>(
      { ok: false, error: "Certains champs sont invalides.", fieldErrors },
      { status: 400 }
    );
  }

  // TODO (Plan Phase 5): hier `quoteRequests/{id}` in Firestore anlegen
  // (createdAt: serverTimestamp(), status: "new") und per Resend eine
  // Benachrichtigungs-E-Mail an das Betreiber-Postfach auslösen. Beides
  // braucht echte Firebase-/Resend-Zugangsdaten (.env.local, Plan
  // Abschnitt 8), die hier nicht vorliegen.
  console.info("[SPEEDY TL] Nouvelle demande de devis (non persistée):", body);

  const id = `dev-${Date.now()}`;
  return NextResponse.json<QuoteRequestApiResponse>({ ok: true, id });
}
