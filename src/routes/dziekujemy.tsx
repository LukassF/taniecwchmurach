import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Heart, Mail, PackageCheck, Play, Sparkles, Thermometer } from "lucide-react";

import { Footer } from "@/components/sections/footer";

const TITLE = "Dziękujemy za zamówienie – TaniecWObłokach";
const DESCRIPTION =
  "Zamówienie zestawu suchego lodu na wesele zostało przyjęte. Sprawdź skrzynkę e-mail i przygotuj się na magiczny pierwszy taniec w obłokach.";

export const Route = createFileRoute("/dziekujemy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://taniecwoblokach.pl/dziekujemy" },
    ],
    links: [{ rel: "canonical", href: "https://taniecwoblokach.pl/dziekujemy" }],
  }),
  component: ThankYouPage,
});

const steps = [
  {
    icon: <Thermometer className="h-5 w-5" strokeWidth={1.5} />,
    text: "Wlej odpowiednią ilość wody o temperaturze 80°C do wiadra i dodaj kilka kropel olejku zapachowego.",
  },
  {
    icon: <PackageCheck className="h-5 w-5" strokeWidth={1.5} />,
    text: "Załóż rękawice i wsyp odważoną ilość suchego lodu do wiadra.",
  },
  {
    icon: <Sparkles className="h-5 w-5" strokeWidth={1.5} />,
    text: "Poczekaj 30 sekund, aż wydobędzie się pachnący dym - i tańczcie w obłokach!",
  },
];

function ThankYouPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center px-6">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" strokeWidth={1.5} />
            <span className="font-serif text-2xl font-semibold tracking-wide">
              TaniecW<span className="italic text-primary">Obłokach</span>
            </span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-primary">
            <CheckCircle2 className="h-10 w-10" strokeWidth={1.5} />
          </div>

          <span className="divider-gold mt-8 inline-block">Zamówienie przyjęte</span>

          <h1 className="mt-5 text-3xl leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Dziękujemy za <span className="font-serif italic text-primary">zamówienie!</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            Wszystko poszło pomyślnie. Potwierdzenie zamówienia i szczegóły dostawy wysłaliśmy na
            adres e-mail podany podczas płatności - sprawdź skrzynkę odbiorczą (a jakby co, folder
            spam).
          </p>

          <div className="mx-auto mt-6 flex max-w-xl flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <div className="inline-flex items-center gap-4 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              <Mail className="h-6 w-6 text-primary" strokeWidth={1.8} />
              Potwierdzenie znajdziesz w swojej skrzynce e-mail
            </div>
            <div className="inline-flex items-center gap-4 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              <Heart className="h-6 w-6 text-primary" strokeWidth={1.8} />W paczce czeka karta z
              życzeniami
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-center text-xl font-serif italic text-primary sm:text-2xl">
            Jak przygotować pokaz — krótka instrukcja
          </h2>

          <div className="relative mx-auto mt-8 aspect-video max-w-2xl overflow-hidden rounded-3xl border-2 border-primary/50 shadow-[0_40px_100px_-30px_rgba(197,160,89,0.5)]">
            <video
              className="h-full w-full object-cover"
              controls
              playsInline
              preload="metadata"
              aria-label="Instrukcja: jak przygotować pachnący dym"
            >
              <source src="/wedding.mp4" type="video/mp4" />
            </video>
          </div>

          <ol className="mx-auto mt-10 max-w-xl space-y-4">
            {steps.map((s, i) => (
              <li
                key={i}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-secondary text-primary">
                  {s.icon}
                </span>
                <p className="pt-2 text-sm leading-relaxed text-foreground/90">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
          >
            <Play className="h-4 w-4" strokeWidth={2} />
            Wróć na stronę główną
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
