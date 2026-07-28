import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

import { SectionHeader } from "./section-header";

const CONTACT_EMAIL = "lodywdomu.kontakt@gmail.com";

const contactSchema = z.object({
  name: z.string().min(2, "Podaj imię i nazwisko"),
  email: z.string().email("Podaj poprawny adres e-mail"),
  weddingDate: z.string().optional(),
  message: z.string().min(10, "Napisz kilka słów więcej, abyśmy mogli pomóc"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const cardRef = useScrollReveal<HTMLFormElement>({ y: 50 });
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    const subject = `Zapytanie ze strony${data.weddingDate ? ` — ślub ${data.weddingDate}` : ""}`;
    const body = [
      `Imię i nazwisko: ${data.name}`,
      `E-mail: ${data.email}`,
      `Data imprezy: ${data.weddingDate || "—"}`,
      "",
      "Wiadomość:",
      data.message,
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSent(true);
    reset();
  };

  return (
    <section id="kontakt" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Napisz do nas"
          title={
            <>
              Zostały Wam <span className="font-serif italic text-primary">pytania?</span>
            </>
          }
          subtitle="Wypełnijcie krótki formularz — otworzymy dla Was gotową wiadomość e-mail, wystarczy ją wysłać."
        />

        <form
          ref={cardRef}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-[0_30px_80px_-30px_rgba(140,122,107,0.35)] sm:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col space-y-2">
              <Label
                htmlFor="name"
                className="text-xs uppercase tracking-widest text-muted-foreground"
              >
                Imię i nazwisko
              </Label>
              <Input
                id="name"
                autoComplete="name"
                placeholder="Anna i Piotr"
                className="h-12 rounded-full border-border bg-background px-5 font-medium"
                {...register("name")}
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>

            <div className="flex flex-col space-y-2">
              <Label
                htmlFor="email"
                className="text-xs uppercase tracking-widest text-muted-foreground"
              >
                Adres e-mail
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="wy@przyklad.pl"
                className="h-12 rounded-full border-border bg-background px-5 font-medium"
                {...register("email")}
              />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
          </div>

          <div className="mt-6 flex flex-col space-y-2">
            <Label
              htmlFor="weddingDate"
              className="text-xs uppercase tracking-widest text-muted-foreground"
            >
              Data imprezy (opcjonalnie)
            </Label>
            <Input
              id="weddingDate"
              type="date"
              className="h-12 rounded-full border-border bg-background px-5 font-medium"
              {...register("weddingDate")}
            />
          </div>

          <div className="mt-6 flex flex-col space-y-2">
            <Label
              htmlFor="message"
              className="text-xs uppercase tracking-widest text-muted-foreground"
            >
              Wiadomość
            </Label>
            <Textarea
              id="message"
              rows={5}
              placeholder="Napiszcie, w czym możemy pomóc..."
              className="rounded-2xl border-border bg-background px-5 py-4 font-medium"
              {...register("message")}
            />
            {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 text-center">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 rounded-full bg-foreground px-8 text-background shadow-md hover:bg-foreground/90 hover:shadow-lg"
              size="lg"
            >
              Wyślij wiadomość
              <Send className="ml-2 h-4 w-4" strokeWidth={2} />
            </Button>
            <p className="text-xs text-muted-foreground">
              Otworzy się Wasz program pocztowy z gotową wiadomością do {CONTACT_EMAIL}.
            </p>
            {sent && (
              <p className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                <Mail className="h-4 w-4" strokeWidth={2} />
                Sprawdźcie program pocztowy i kliknijcie „wyślij".
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
