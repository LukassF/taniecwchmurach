import { Heart, Sparkles } from "lucide-react";

export function Navbar() {
  const links = [
    { href: "#jak", label: "Jak to działa" },
    { href: "#dlaczego", label: "Dlaczego my" },
    { href: "#kalkulator", label: "Kalkulator" },
    { href: "#zestawy", label: "Zestawy Ślubne" },
    { href: "#opinie", label: "Opinie" },
    { href: "#faq", label: "FAQ" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" strokeWidth={1.5} />
          <span className="font-serif text-2xl font-semibold tracking-wide">
            TaniecW<span className="italic text-primary">Chmurach</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#kalkulator"
          className="inline-flex items-center gap-2 rounded-full border border-primary bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
        >
          Rezerwuj Termin
          <Heart className="h-3.5 w-3.5" strokeWidth={2} />
        </a>
      </div>
    </header>
  );
}
