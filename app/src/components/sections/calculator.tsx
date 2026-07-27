import { useMemo, useState } from "react";
import { addDays, format, isSaturday, nextThursday } from "date-fns";
import { pl } from "date-fns/locale";
import { CalendarDays, Heart } from "lucide-react";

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

import { PACKAGES, STRIPE_PAYMENT_LINK } from "./pricing";
import { SectionHeader } from "./section-header";

const MOMENTS = {
  first_dance: {
    label: "Pierwszy Taniec",
    kg: 5,
    portions: 5,
    setName: "Zestaw Kameralny",
  },
  first_cake: {
    label: "Pierwszy Taniec + Tort",
    kg: 10,
    portions: 10,
    setName: "Zestaw Ślubny Premium",
  },
  full: {
    label: "Pełna Impreza i Drinki",
    kg: 15,
    portions: 15,
    setName: "Zestaw Grand VIP",
  },
} as const;

type MomentKey = keyof typeof MOMENTS;

export function Calculator() {
  const [dateStr, setDateStr] = useState("");
  const [moment, setMoment] = useState<MomentKey>("first_cake");
  const cardRef = useScrollReveal<HTMLDivElement>({ y: 50 });

  const result = useMemo(() => {
    if (!dateStr) return null;
    const weddingDate = new Date(dateStr);
    if (Number.isNaN(weddingDate.getTime())) return null;
    // Ship 2 days before wedding, and prefer a Thursday if wedding is Saturday
    let shipDate = addDays(weddingDate, -2);
    if (isSaturday(weddingDate)) {
      shipDate = nextThursday(addDays(weddingDate, -7));
    }
    const cfg = MOMENTS[moment];
    return {
      wedding: weddingDate,
      ship: shipDate,
      cfg,
    };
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
          subtitle="Wybierz datę Waszego ślubu i moment użycia — wyliczymy właściwą ilość i datę wysyłki, aby suchy lód dotarł w idealnym stanie."
        />

        <div
          ref={cardRef}
          className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_80px_-30px_rgba(140,122,107,0.35)]"
        >
          <div className="border-b border-border bg-secondary/50 px-8 py-5 text-center">
            <span className="font-serif text-lg italic text-primary">Wasza Rezerwacja</span>
          </div>

          <div className="grid gap-6 p-8 sm:grid-cols-2 sm:p-10">
            <div className="flex flex-col space-y-4">
              <Label
                htmlFor="date"
                className="text-xs uppercase tracking-widest text-muted-foreground"
              >
                Data Ślubu / Wesela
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

          <div className="mx-8 border-t border-dashed border-border sm:mx-10" />

          <div className="grid gap-6 p-8 sm:grid-cols-2 sm:p-10">
            <ResultRow
              label="Wybrana ilość"
              value={
                result ? (
                  <>
                    {result.cfg.setName} <span className="text-primary">{result.cfg.kg} kg</span>
                    <div className="text-xs font-normal text-muted-foreground">
                      {result.cfg.portions} × wygodny woreczek 1 kg
                    </div>
                  </>
                ) : (
                  <span className="text-muted-foreground">Wybierz datę powyżej</span>
                )
              }
            />
            <ResultRow
              label="Wyliczona wysyłka"
              value={
                result ? (
                  <>
                    <span className="font-serif italic">
                      {format(result.ship, "EEEE, d LLLL", { locale: pl })}
                    </span>
                    <div className="text-xs font-normal text-muted-foreground">
                      aby lód był idealny na Wasz taniec w{" "}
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
            <Button
              asChild
              className="h-12 rounded-full bg-foreground px-8 text-background shadow-md hover:bg-foreground/90 hover:shadow-lg"
              size="lg"
            >
              <a
                href={
                  STRIPE_PAYMENT_LINK +
                  PACKAGES.find((p) => p.name === MOMENTS[moment].setName)!.stripeId
                }
              >
                Przejdź do rezerwacji zestawu
                <Heart className="ml-2 h-4 w-4" strokeWidth={2} />
              </a>
            </Button>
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
