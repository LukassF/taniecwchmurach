import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function Footer() {
  const gridRef = useScrollReveal<HTMLDivElement>({
    y: 24,
    stagger: 0.1,
    selector: ":scope > div",
  });

  return (
    <footer className="relative overflow-hidden border-t border-border bg-secondary/60">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div ref={gridRef} className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <img src="/favicon.png" alt="" className="h-8 w-8" />
              <span className="font-serif text-2xl font-semibold">
                TaniecW<span className="italic text-primary">Obłokach</span>
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Pachnący ciężki dym na wesele w wygodnych, porcjowanych zestawach. Tworzymy magię
              pierwszego tańca dla par w całej Polsce.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialIcon icon={<Instagram className="h-4 w-4" strokeWidth={1.6} />} />
              <SocialIcon icon={<Facebook className="h-4 w-4" strokeWidth={1.6} />} />
              <SocialIcon icon={<Mail className="h-4 w-4" strokeWidth={1.6} />} />
            </div>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Nawigacja
            </h5>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#jak" className="hover:text-primary">
                  Jak to działa
                </a>
              </li>
              <li>
                <a href="#zestawy" className="hover:text-primary">
                  Zestawy ślubne
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-primary">
                  Kalkulator
                </a>
              </li>
              <li>
                <a href="#opinie" className="hover:text-primary">
                  Opinie
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#kontakt" className="hover:text-primary">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Kontakt
            </h5>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" strokeWidth={1.6} /> +48 798 767 199
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" strokeWidth={1.6} />{" "}
                lodywdomu.kontakt@gmail.com
              </li>
              <li className="text-xs text-muted-foreground/80 pt-2">
                Wysyłka na terenie całej Polski.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>© {new Date().getFullYear()} TaniecWObłokach. Wszelkie prawa zastrzeżone.</div>
          <div className="flex gap-6">
            <Link to="/regulamin" className="hover:text-primary">
              Regulamin
            </Link>
            <Link to="/polityka-prywatnosci" className="hover:text-primary">
              Polityka prywatności
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a
      href="#"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {icon}
    </a>
  );
}
