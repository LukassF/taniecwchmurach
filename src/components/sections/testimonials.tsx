import { Star } from "lucide-react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

import { SectionHeader } from "./section-header";

export function Testimonials() {
  const gridRef = useScrollReveal<HTMLDivElement>({ y: 50, selector: ":scope > figure" });

  const items = [
    {
      quote:
        "Dym pachniał obłędnie wanilią, a nasz pierwszy taniec wyglądał jak z bajki. Goście do dziś o tym mówią!",
      names: "Ania & Mateusz",
      date: "Wesele w Krakowie, czerwiec 2024",
    },
    {
      quote:
        "Suchy lód przyjechał odważony co do grama, a dołączona karta z życzeniami wycisnęła nam łzy jeszcze przed weselem.",
      names: "Klaudia & Piotr",
      date: "Sopot, wrzesień 2024",
    },
    {
      quote:
        "Zapach jaśminu, ciężka mgła u stóp i idealna dostawa dzień wcześniej. Absolutny top na naszym weselu.",
      names: "Zosia & Kuba",
      date: "Warszawa, maj 2024",
    },
  ];

  return (
    <section id="opinie" className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Opinie par młodych"
          title={
            <>
              Miłość opowiedziana{" "}
              <span className="font-serif italic text-primary">w obłokach dymu</span>
            </>
          }
        />

        <div ref={gridRef} className="mt-16 grid gap-6 lg:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.names}
              className="relative flex h-full flex-col rounded-3xl border border-border bg-card p-8"
            >
              <div className="absolute -top-4 left-8 font-serif text-6xl italic leading-none text-primary">
                “
              </div>
              <div className="mb-4 flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="flex-1 text-base leading-relaxed text-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-serif text-lg italic text-primary">{t.names}</div>
                <div className="text-xs text-muted-foreground">{t.date}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
