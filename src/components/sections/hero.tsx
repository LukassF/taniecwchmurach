import { Flower2, Play, Sparkles, ShieldCheck, Truck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/wedding.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/85 to-secondary/85" />

      <DecorativeCorners />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-24 pb-40 text-center lg:pt-32 lg:pb-56">
        <span className="divider-gold">Pachnący ciężki dym na wesele</span>

        <h1 className="mt-6 text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Twój{" "}
          <span className="font-serif italic font-medium text-primary">
            Magiczny Pierwszy Taniec
          </span>
          <br className="hidden md:block" /> w Chmurach Pachnącej Mgły
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Czysty suchy lód odważony dokładnie na Wasz moment, w komplecie z{" "}
          <span className="text-foreground">elegancką kartą z instrukcją i życzeniami</span>. Bez
          myślenia o wadze, bez ciężkich maszyn i bez stresu w Dniu Ślubu.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#kalkulator"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-medium text-background shadow-lg shadow-foreground/10 transition-all hover:shadow-xl hover:shadow-foreground/20"
          >
            Skonfiguruj Zestaw Ślubny
            <Sparkles
              className="h-4 w-4 transition-transform group-hover:rotate-12"
              strokeWidth={1.8}
            />
          </a>
          <a
            href="#wideo"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-white/70 px-7 py-4 text-sm font-medium text-foreground backdrop-blur transition-all hover:border-primary hover:bg-white"
          >
            <Play className="h-4 w-4 text-primary" strokeWidth={1.8} />
            Obejrzyj Wideo (45s)
          </a>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-3">
          <TrustBadge
            icon={<Truck className="h-5 w-5" strokeWidth={1.5} />}
            label="Dostawa Kurierem"
            sub="na Dzień Ślubu"
          />
          <TrustBadge
            icon={<ShieldCheck className="h-5 w-5" strokeWidth={1.5} />}
            label="100% Gwarancja"
            sub="Świeżości Suchego Lodu"
          />
          <TrustBadge
            icon={<Flower2 className="h-5 w-5" strokeWidth={1.5} />}
            label="Bezpieczny"
            sub="i Pachnący Aromat"
          />
        </div>
      </div>
    </section>
  );
}

function TrustBadge({ icon, label, sub }: { icon: React.ReactNode; label: string; sub: string }) {
  return (
    <div className="flex items-center justify-center gap-3 rounded-2xl border border-border bg-white/60 px-5 py-4 backdrop-blur">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
        {icon}
      </span>
      <div className="text-left">
        <div className="text-sm font-semibold text-foreground">{label}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </div>
    </div>
  );
}

function DecorativeCorners() {
  return (
    <>
      <div className="pointer-events-none absolute left-8 top-8 hidden h-24 w-24 border-l border-t border-primary/40 lg:block" />
      <div className="pointer-events-none absolute right-8 top-8 hidden h-24 w-24 border-r border-t border-primary/40 lg:block" />
    </>
  );
}
