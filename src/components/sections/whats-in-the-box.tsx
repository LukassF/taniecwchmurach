import { Flower2, Heart, PackageCheck, ShieldCheck, Thermometer, Truck } from "lucide-react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

import { SectionHeader } from "./section-header";

export function WhatsInTheBox() {
  const gridRef = useScrollReveal<HTMLDivElement>({ y: 50, selector: ":scope > div" });

  const items = [
    {
      icon: <PackageCheck className="h-5 w-5" strokeWidth={1.5} />,
      title: "Suchy Lód Spożywczy",
      desc: "Czysty suchy lód odważony dokładnie na Wasz moment — bez woreczków, bez porcji.",
      image:
        "https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?w=600&q=70&auto=format&fit=crop",
    },
    {
      icon: <Flower2 className="h-5 w-5" strokeWidth={1.5} />,
      title: "Naturalny Olejek Eteryczny",
      desc: "Zapach wanilii lub delikatnych kwiatów.",
      image:
        "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=70&auto=format&fit=crop",
    },
    {
      icon: <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />,
      title: "Siatka Dozująca & Rękawice",
      desc: "Bezpieczna obsługa i równomierny efekt.",
      image:
        "https://images.unsplash.com/photo-1748064716276-6fb0fc9da94a?w=600&q=70&auto=format&fit=crop",
    },
    {
      icon: <Thermometer className="h-5 w-5" strokeWidth={1.5} />,
      title: "Termometr do Wody",
      desc: "Wskaźnik idealnej temperatury 80–90°C.",
      image:
        "https://images.unsplash.com/photo-1634029859881-fe1baa100909?w=600&q=70&auto=format&fit=crop",
    },
    {
      icon: <Truck className="h-5 w-5" strokeWidth={1.5} />,
      title: "Termobox Izotermiczny",
      desc: "Gwarancja utrzymania temperatury do 48h.",
      image:
        "https://image.ceneostatic.pl/data/products/137060203/p-styrobox-pojemnik-izotermiczny-lodowka-termo-51l.jpg",
    },
    {
      icon: <Heart className="h-5 w-5" strokeWidth={1.5} />,
      title: "Karta z Instrukcją i Życzeniami",
      desc: "Elegancka kartka krok po kroku dla DJ-a, a na odwrocie ciepłe życzenia dla Pary Młodej.",
      image:
        "https://images.unsplash.com/photo-1646568779353-b9d2b903b3e1?w=600&q=70&auto=format&fit=crop",
    },
  ];
  return (
    <section id="dlaczego" className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Zawartość zestawu"
          title={
            <>
              Co Zawiera Wasz <span className="font-serif italic text-primary">Zestaw Ślubny?</span>
            </>
          }
          subtitle="Każdy zestaw pakowany jest ręcznie w eleganckim białym pudełku z woskową pieczęcią."
        />

        <div ref={gridRef} className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg flex"
            >
              <div className="relative w-[400px] h-50 overflow-hidden rounded-[10px] m-[16px]">
                <img
                  src={it.image}
                  alt={it.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 pt-8">
                <h4 className="font-serif text-xl font-medium">{it.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
