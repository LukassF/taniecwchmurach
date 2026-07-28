import { Flower2, Heart, PackageCheck, Scale, ShieldCheck, Thermometer } from "lucide-react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

import { SectionHeader } from "./section-header";

export function WhatsInTheBox() {
  const gridRef = useScrollReveal<HTMLDivElement>({ y: 50, selector: ":scope > div" });

  const items = [
    {
      icon: <PackageCheck className="h-5 w-5" strokeWidth={1.5} />,
      title: "Suchy Lód Spożywczy w Termoboksie",
      desc: "Czysty suchy lód odważony dokładnie na Wasz moment, dostarczony w szczelnym, izotermicznym pojemniku.",
      image: "https://dryicesector.pl/wp-content/uploads/2021/08/suchylod-16-of-67-scaled.jpg",
      alt: "Suchy lód spożywczy w termoboksie izotermicznym gotowy na pierwszy taniec weselny",
    },
    {
      icon: <Flower2 className="h-5 w-5" strokeWidth={1.5} />,
      title: "Naturalny Olejek Eteryczny",
      desc: "Zapach wanilii lub delikatnych kwiatów.",
      image: "https://media.recepta.pl/magefan_blog/article/Olejki_eteryczne.jpg",
      alt: "Naturalny olejek eteryczny o zapachu wanilii do pachnącego dymu weselnego",
    },
    {
      icon: <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />,
      title: "Rękawice Ochronne",
      desc: "Grube rękawice chroniące dłonie przed odmrożeniem podczas kontaktu z suchym lodem.",
      image:
        "https://divemarket.pl/userdata/public/gfx/15220/rekawice-docieplajace-fourth-element-do-suchego-skafandra-02.jpg",
      alt: "Grube rękawice ochronne do bezpiecznego przenoszenia suchego lodu",
    },
    {
      icon: <Scale className="h-5 w-5" strokeWidth={1.5} />,
      title: "Łyżka-Miarka Dozująca",
      desc: "Wygodna łyżka do precyzyjnego i bezpiecznego odmierzania porcji suchego lodu — bez zgadywania.",
      image: "https://a.allegroimg.com/original/11f15b/bcb34e03455894e25411ae5f6ece",
      alt: "Łyżka-miarka do precyzyjnego dozowania suchego lodu spożywczego",
    },
    {
      icon: <Thermometer className="h-5 w-5" strokeWidth={1.5} />,
      title: "Termometr do Wody (Naklejany)",
      desc: "Samoprzylepny wskaźnik temperatury — przyklej na wiadro i pilnuj idealnych 80–90°C.",
      image:
        "https://images.unsplash.com/photo-1634029859881-fe1baa100909?w=600&q=70&auto=format&fit=crop",
      alt: "Samoprzylepny termometr do wody wskazujący idealną temperaturę 80–90°C do wytwarzania dymu",
    },
    {
      icon: <Heart className="h-5 w-5" strokeWidth={1.5} />,
      title: "Karta z Instrukcją i Życzeniami",
      desc: "Elegancka kartka krok po kroku dla DJ-a, a na odwrocie ciepłe życzenia dla Pary Młodej.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsf_GNcWLGSjisjy8ynIfA5UT3_BiRcEU3SAJTVHMhcg&s=10",
      alt: "Elegancka karta z instrukcją obsługi suchego lodu i życzeniami dla Pary Młodej",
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
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={it.image}
                  alt={it.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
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
