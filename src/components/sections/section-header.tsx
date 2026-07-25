import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  const ref = useScrollReveal<HTMLDivElement>({ y: 28 });

  return (
    <div ref={ref} className="mx-auto max-w-3xl text-center">
      <span className="divider-gold">{eyebrow}</span>
      <h2 className="mt-5 text-3xl leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  );
}
