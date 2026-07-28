import { useMemo, useState } from "react";
import {
  addDays,
  differenceInCalendarDays,
  format,
  isSaturday,
  nextThursday,
  startOfDay,
} from "date-fns";
import { pl } from "date-fns/locale";
import { CalendarDays, CheckCircle2, Clock, Heart, Mail, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

import { PACKAGES } from "./pricing";
import { SectionHeader } from "./section-header";

const MOMENTS = {
  first_dance: {
    label: "Pierwszy Taniec",
    kg: 5,
    setName: "Zestaw Kameralny",
  },
  first_cake: {
    label: "Pierwszy Taniec + Tort",
    kg: 10,
    setName: "Zestaw Ślubny Premium",
  },
  full: {
    label: "Pełna Impreza i Drinki",
    kg: 15,
    setName: "Zestaw Grand VIP",
  },
} as const;

type MomentKey = keyof typeof MOMENTS;

// Minimum days between "today" and the required ship date to source, pack and
// courier the dry ice at all; below this we can no longer promise full weight on arrival.
const MIN_LEAD_DAYS = 2;
// Lead time at which a booking is comfortably safe rather than a rush job.
const COMFORTABLE_LEAD_DAYS = 5;

const STATUS_CONFIG = {
  past: {
    label: "Ta data już minęła",
    desc: "Wybierzcie datę w przyszłości, aby sprawdzić dostępność terminu.",
    icon: XCircle,
    classes: "border-muted-foreground/30 bg-muted text-muted-foreground",
  },
  likely: {
    label: "Zdążymy na pewno",
    desc: "Macie mnóstwo czasu — zarezerwujcie zestaw, a resztą zajmiemy się my.",
    icon: CheckCircle2,
    classes: "border-emerald-600/30 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400",
  },
  unlikely: {
    label: "Termin napięty, ale możliwy",
    desc: "Zdążymy, ale liczy się każdy dzień — po zamówieniu skontaktujemy się, aby przypilnować wysyłki ekspresowej.",
    icon: Clock,
    classes: "border-amber-600/30 bg-amber-600/10 text-amber-700 dark:text-amber-400",
  },
  impossible: {
    label: "Niestety, raczej nie zdążymy",
    desc: "Przy tej dacie nie możemy zagwarantować dostawy w pełnej wadze. Napiszcie do nas — czasem uda się znaleźć rozwiązanie.",
    icon: XCircle,
    classes: "border-destructive/30 bg-destructive/10 text-destructive",
  },
} as const;

type StatusKey = keyof typeof STATUS_CONFIG;

export function Calculator() {
  const [dateStr, setDateStr] = useState("");
  const [moment, setMoment] = useState<MomentKey>("first_cake");
  const cardRef = useScrollReveal<HTMLDivElement>({ y: 50 });

  const result = useMemo(() => {
    if (!dateStr) return null;
    const weddingDate = startOfDay(new Date(dateStr));
    if (Number.isNaN(weddingDate.getTime())) return null;

    const today = startOfDay(new Date());
    const cfg = MOMENTS[moment];

    if (weddingDate < today) {
      return { wedding: weddingDate, ship: null, leadDays: null, status: "past" as StatusKey, cfg };
    }

    // Ship 2 days before wedding, and prefer a Thursday if wedding is Saturday
    // (weekend courier deliveries are unreliable) so the dry ice arrives fresh.
    let shipDate = addDays(weddingDate, -2);
    if (isSaturday(weddingDate)) {
      shipDate = nextThursday(addDays(weddingDate, -7));
    }

    const leadDays = differenceInCalendarDays(shipDate, today);
    const status: StatusKey =
      leadDays < MIN_LEAD_DAYS
        ? "impossible"
        : leadDays < COMFORTABLE_LEAD_DAYS
          ? "unlikely"
          : "likely";

    return { wedding: weddingDate, ship: shipDate, leadDays, status, cfg };
  }, [dateStr, moment]);

  return (
    <section id="kalkulator" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Kalkulator sublimacji"
          title={
            <>
              Zaplanuj <span className="font-serif italic text-primary">idealny moment</span>
            </>
          }
          subtitle="Wybierz datę Waszej imprezy i moment użycia — sprawdzimy, czy zdążymy z wysyłką i kiedy powinniśmy ją nadać, aby suchy lód dotarł w pełnej wadze."
        />

        <div
          ref={cardRef}
          className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_80px_-30px_rgba(140,122,107,0.35)]"
        >
          <div className="border-b border-border bg-secondary/50 px-8 py-5 text-center">
            <span className="font-serif text-lg italic text-primary">
              Czy zdążymy na Waszą imprezę?
            </span>
          </div>

          <div className="grid gap-6 p-8 sm:grid-cols-2 sm:p-10">
            <div className="flex flex-col space-y-4">
              <Label
                htmlFor="date"
                className="text-xs uppercase tracking-widest text-muted-foreground"
              >
                Data imprezy
              </Label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                <Input
                  id="date"
                  type="date"
                  value={dateStr}
                  onChange={(e) => setDateStr(e.target.value)}
                  className="h-12 rounded-full border-border bg-background pl-11 font-medium"
                />
              </div>
            </div>

            <div className="flex flex-col space-y-4">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground">
                Moment Użycia
              </Label>
              <Select value={moment} onValueChange={(v) => setMoment(v as MomentKey)}>
                <SelectTrigger className="h-12 rounded-full border-border bg-background pl-5 font-medium">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(MOMENTS) as MomentKey[]).map((k) => (
                    <SelectItem key={k} value={k}>
                      {MOMENTS[k].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {result && (
            <div className="px-8 pt-8 sm:px-10">
              <StatusBanner status={result.status} leadDays={result.leadDays} />
            </div>
          )}

          <div className="mx-8 border-t border-dashed border-border sm:mx-10" />

          <div className="grid gap-6 p-8 sm:grid-cols-2 sm:p-10">
            <ResultRow
              label="Zestaw dla tego momentu"
              value={
                result ? (
                  <>
                    {result.cfg.setName} <span className="text-primary">{result.cfg.kg} kg</span>
                    <div className="text-xs font-normal text-muted-foreground">
                      suchego lodu + karta z instrukcją i życzeniami
                    </div>
                  </>
                ) : (
                  <span className="text-muted-foreground">Wybierz datę powyżej</span>
                )
              }
            />
            <ResultRow
              label="Wymagana data wysyłki"
              value={
                result?.ship ? (
                  <>
                    <span className="font-serif italic">
                      {format(result.ship, "EEEE, d LLLL", { locale: pl })}
                    </span>
                    <div className="text-xs font-normal text-muted-foreground">
                      aby lód dotarł w pełnej wadze na Wasz taniec w{" "}
                      {format(result.wedding, "EEEE", { locale: pl })}
                    </div>
                  </>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )
              }
            />
          </div>

          <div className="border-t border-border bg-secondary/30 px-8 py-6 text-center sm:px-10">
            {!result ? (
              <Button
                disabled
                className="h-12 rounded-full bg-foreground px-8 text-background shadow-md"
                size="lg"
              >
                Wybierz datę powyżej
                <Heart className="ml-2 h-4 w-4" strokeWidth={2} />
              </Button>
            ) : result.status === "impossible" || result.status === "past" ? (
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-foreground/80 px-8 font-medium hover:bg-foreground hover:text-background"
                size="lg"
              >
                <a href="mailto:lodywdomu.kontakt@gmail.com?subject=Pilny%20termin%20wesela">
                  Napisz do nas — sprawdzimy termin
                  <Mail className="ml-2 h-4 w-4" strokeWidth={2} />
                </a>
              </Button>
            ) : (
              <Button
                asChild
                className="h-12 rounded-full bg-foreground px-8 text-background shadow-md hover:bg-foreground/90 hover:shadow-lg"
                size="lg"
              >
                <a href={PACKAGES.find((p) => p.name === MOMENTS[moment].setName)!.stripeLink}>
                  Przejdź do rezerwacji zestawu
                  <Heart className="ml-2 h-4 w-4" strokeWidth={2} />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ResultRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-2 text-lg font-semibold text-foreground">{value}</div>
    </div>
  );
}

function StatusBanner({ status, leadDays }: { status: StatusKey; leadDays: number | null }) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  return (
    <div className={`flex items-start gap-3 rounded-2xl border px-5 py-4 ${cfg.classes}`}>
      <Icon className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2} />
      <div>
        <div className="font-serif text-base font-medium">{cfg.label}</div>
        <p className="mt-1 text-sm leading-relaxed opacity-90">{cfg.desc}</p>
        {status !== "past" && leadDays !== null && (
          <p className="mt-1 text-xs opacity-70">
            Zostało {leadDays} {leadDays === 1 ? "dzień" : "dni"} do wymaganej wysyłki (minimum{" "}
            {MIN_LEAD_DAYS}).
          </p>
        )}
      </div>
    </div>
  );
}
