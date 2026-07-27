import { PackageCheck, ShieldCheck, Sparkles, Thermometer } from "lucide-react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

import { SectionHeader } from "./section-header";

export function HowItWorks() {
  const gridRef = useScrollReveal<HTMLDivElement>({ y: 50, selector: ":scope > div" });

  const steps = [
    {
      icon: <Thermometer className="h-6 w-6" strokeWidth={1.5} />,
      title: "Gorąca Woda i Zapach",
      desc: "Wlej 10 L wrzątku do wiadra i dodaj kilka kropel olejku zapachowego — Słodka Wanilia lub Jaśmin.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6" strokeWidth={1.5} />,
      title: "Dozownik i Rękawice",
      desc: "Załóż rękawice, aby bezpiecznie obsłużyć dym. Możesz też dozownika, aby luźno wsypywać zawartość.",
    },
    {
      icon: <PackageCheck className="h-6 w-6" strokeWidth={1.5} />,
      title: "Porcjowany Woreczek 1 kg",
      desc: "Wrzuć 1-kilogramowy woreczek z uchwytem do wiadra i poczekaj 30 sekund, aż zacznie się wydobywać pachnący dym.",
    },
    {
      icon: <Sparkles className="h-6 w-6" strokeWidth={1.5} />,
      title: "Taniec w Chmurach!",
      desc: "Pachnący dym natychmiast zaściele parkiet. Wyciągnij siatkę, aby zakończyć pokaz.",
    },
  ];

  return (
    <section id="jak" className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Jak to działa"
          title={
            <>
              Pachnący Dym w{" "}
              <span className="font-serif italic text-primary">4 Prostych Krokach</span>
            </>
          }
          subtitle="Zaprojektowaliśmy proces tak, aby każdy — nawet DJ czy świadek — poradził sobie w minutę."
        />

        <div ref={gridRef} className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/5">
                <div className="absolute right-6 top-6 font-serif text-6xl italic text-primary/15 transition-colors group-hover:text-primary/25">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-secondary text-primary">
                  {s.icon}
                </div>
                <h3 className="mt-6 font-serif text-2xl font-medium">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
