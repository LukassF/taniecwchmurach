import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

import { SectionHeader } from "./section-header";

export const FAQS = [
  {
    q: "Czym jest sublimacja suchego lodu?",
    a: "Sublimacja to proces, w którym suchy lód (stały CO₂) w kontakcie z gorącą wodą zmienia się bezpośrednio w gęstą, ciężką mgłę opadającą przy podłodze. To całkowicie naturalny efekt — bez chemii i bez rozświetlania powietrza.",
  },
  {
    q: "Czy dym jest bezpieczny dla gości i sali?",
    a: "Tak. Nasze zestawy są w pełni bezpieczne przy odpowiedniej wentylacji sali. W komplecie znajdziecie rękawice ochronne oraz szczegółową instrukcję postępowania.",
  },
  {
    q: "Czy suchy lód można wrzucić do drinków?",
    a: "Suchy lód świetnie wygląda przy drinkach, ale nigdy nie powinien trafić do ust ani zostać połknięty. Podawajcie go gościom na tacy jako element dekoracyjny obok szklanki, a jeśli koniecznie chcecie umieścić go w napoju — zamknijcie go w bezpiecznej osłonie (np. łyżce cedzakowej), która nie pozwoli mu dostać się do buzi.",
  },
  {
    q: "Kiedy dotrze zamówienie?",
    a: "Wysyłkę planujemy indywidualnie — zwykle 1–2 dni przed weselem, w termoboxie izotermicznym. Nasz kalkulator wylicza optymalną datę wysyłki.",
  },
  {
    q: "Jaki zapach wybrać?",
    a: "Najczęściej wybieranym zapachem jest Słodka Wanilia — subtelna, romantyczna, uwielbiana przez gości. Alternatywnie polecamy Jaśmin lub Białą Piwonię.",
  },
  {
    q: "Co jeśli plany się zmienią?",
    a: "Rezerwację możecie bezpłatnie przenieść na inny termin do 14 dni przed weselem. Rozumiemy, jak dynamiczne bywa planowanie ślubu.",
  },
] as const;

export function Faq() {
  const listRef = useScrollReveal<HTMLDivElement>({
    y: 24,
    x: 0,
    stagger: 0.08,
    selector: ":scope > div",
  });

  const faqs = FAQS;

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeader
          eyebrow="Pytania i odpowiedzi"
          title={
            <>
              Najczęstsze <span className="font-serif italic text-primary">wątpliwości</span>
            </>
          }
        />

        <Accordion ref={listRef} type="single" collapsible className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="overflow-hidden rounded-2xl border border-border bg-card px-6"
            >
              <AccordionTrigger className="py-5 text-left font-serif text-lg font-medium hover:no-underline [&[data-state=open]>svg]:text-primary">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
