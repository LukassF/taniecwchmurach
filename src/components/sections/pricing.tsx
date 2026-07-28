import { Check, Package, ShieldCheck, Truck } from "lucide-react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

import { SectionHeader } from "./section-header";
export const STRIPE_PAYMENT_LINK = "https://buy.stripe.com/";
// Each package is a Stripe Payment Link (Dashboard → Payment links). Stripe hosts
// the checkout page and sends the automatic payment-receipt email — no backend needed.
export const PACKAGES = [
  {
    name: "Zestaw Kameralny",
    kg: "5 kg",
    price: "120",
    perKg: "~24 zł/kg",
    desc: "Na mniejsze przyjęcia i efektowne drinki weselne.",
    features: [
      "5 kg suchego lodu spożywczego",
      "Olejek zapachowy (1 zapach)",
      "Rękawice ochronne i łyżka-miarka",
      "Elegancka karta z instrukcją i życzeniami",
      "Termobox izotermiczny",
      "10 minut efektownego dymu na parkiecie",
    ],
    highlight: false,
    stripeLink: "https://buy.stripe.com/9B67sLdoO2ph8RldFndby03?locale=pl",
  },
  {
    name: "Zestaw Ślubny Premium",
    kg: "10 kg",
    price: "160",
    perKg: "~16 zł/kg",
    desc: "Najczęściej zamawiany — pierwszy taniec plus tort.",
    features: [
      "10 kg suchego lodu spożywczego",
      "Olejek zapachowy (2 zapachy do wyboru)",
      "Pełen komplet akcesoriów",
      "Elegancka karta z instrukcją i życzeniami",
      "Termometr do wody",
      "Dedykowane wsparcie WhatsApp",
      "25 minut efektownego dymu na parkiecie",
    ],
    highlight: true,
    stripeLink: "https://buy.stripe.com/4gMbJ10C2bZRd7B30Jdby04?locale=pl",
  },
  {
    name: "Zestaw Grand VIP",
    kg: "15 kg",
    price: "225",
    perKg: "~15 zł/kg",
    desc: "Taniec, tort i sesja zdjęciowa w obłokach.",
    features: [
      "15 kg suchego lodu spożywczego",
      "Olejek zapachowy (2 zapachy do wyboru)",
      "Pełen komplet akcesoriów",
      "Elegancka karta z instrukcją i życzeniami",
      "Dedykowane wsparcie WhatsApp",
      "40 minut efektownego dymu na parkiecie",
    ],
    highlight: false,
    stripeLink: "https://buy.stripe.com/7sYdR9acC9RJ1oTfNvdby05?locale=pl",
  },
] as const;

export function Pricing() {
  const gridRef = useScrollReveal<HTMLDivElement>({ y: 50, selector: ":scope > div" });

  return (
    <section id="zestawy" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Zestawy ślubne — zamówienie jednorazowe"
          title={
            <>
              Wybierzcie swój <span className="font-serif italic text-primary">idealny zestaw</span>
            </>
          }
          subtitle="Płacicie raz, za konkretny zestaw suchego lodu — bez abonamentu, bez cyklicznych opłat i bez ukrytych kosztów. Cena obejmuje jednorazową dostawę na wskazany adres w Dniu Ślubu."
        />

        <div ref={gridRef} className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((p) => (
            <div key={p.name} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border bg-card p-8 transition-all",
                  p.highlight
                    ? "border-primary shadow-[0_30px_80px_-30px_rgba(197,160,89,0.6)] lg:-translate-y-4"
                    : "border-border hover:shadow-lg",
                )}
              >
                {p.highlight && (
                  <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground shadow-md">
                    <Package className="h-3.5 w-3.5" strokeWidth={2} /> Bestseller
                  </div>
                )}

                <div className="text-center">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
                    <Package className="h-3.5 w-3.5" strokeWidth={1.8} />
                    {p.kg} suchego lodu
                  </div>
                  <h3 className="mt-3 font-serif text-3xl italic text-foreground">{p.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
                  <div className="mt-6 flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-semibold text-foreground">{p.price}</span>
                    <span className="text-sm text-muted-foreground">zł jednorazowo</span>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{p.perKg}</div>
                </div>

                <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

                <ul className="flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-foreground/90">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          p.highlight
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-primary",
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={p.stripeLink}
                  className={cn(
                    "mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition-all",
                    p.highlight
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border border-foreground/80 bg-transparent text-foreground hover:bg-foreground hover:text-background",
                  )}
                >
                  Zamów ten zestaw
                </a>
                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5" strokeWidth={1.8} /> Wysyłka 1×
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.8} /> Bez zobowiązań
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
