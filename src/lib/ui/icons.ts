// SPEEDY TL – Icon-System (lucide-react), gleiches Muster wie
// NovaChat/NovaFlow/NovaLearn/NovaVoice: Open Source, MIT-lizenziert, Named
// Imports für sauberes Tree-Shaking in Next.js.

import {
  ClipboardList,
  PackageCheck,
  Route,
  CheckCircle2,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Star,
  Building2,
  Users,
  TrendingUp,
} from "lucide-react";

// Prozess-Schritte (ProcessSteps.tsx): Anfrage → Abholung → Transport → Zustellung
export const PROCESS_ICON = {
  request: ClipboardList,
  pickup: PackageCheck,
  transport: Route,
  delivery: CheckCircle2,
} as const;

// Sonstige UI-/Kontakt-Icons
export const UI_ICON = {
  phone: Phone,
  mail: Mail,
  clock: Clock,
  shield: ShieldCheck,
  star: Star,
  company: Building2,
  clients: Users,
  growth: TrendingUp,
};
